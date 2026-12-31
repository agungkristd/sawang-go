// Package httpapi serves the Sawang REST API, auth gate and embedded web UI in Go.
package httpapi

import (
	"encoding/json"
	"errors"
	"io"
	"io/fs"
	"net"
	"net/http"
	"net/url"
	"os"
	"path"
	"strconv"
	"strings"
	"sync"
	"time"

	"path/filepath"
	"sawang/internal/adb"
	"sawang/internal/auth"
	"sawang/internal/cameras"
	"sawang/internal/config"
	"sawang/internal/configrepo"
	"sawang/internal/domain"
	"sawang/internal/fsrepo"
	"sawang/internal/ptz"
	"sawang/internal/recorder"
	"sawang/internal/recordings"
	"sawang/internal/scan"
	"sawang/internal/store"
	"sawang/internal/stream"
	"sawang/internal/update"
	"sawang/internal/v380"
	"sawang/internal/webapp"
	"sawang/internal/ws"
)

// Version is the release tag, stamped at build time via
// -ldflags "-X sawang/internal/httpapi.Version=v0.x". Dev builds stay "dev".
var Version = "dev"

type Server struct {
	cfg       config.Config
	store     *store.Store
	repo      *configrepo.Repo
	cams      *cameras.Service
	ptz       *ptz.Service
	rec       *recordings.Service
	auth      *auth.Service
	assets    fs.FS
	started   time.Time
	streams   *stream.Manager
	recd      *recorder.Service
	limiter   *loginLimiter
	previewMu sync.Mutex
	upd       *update.Service
	adb       *adb.Service
	allowed   map[string]bool // domains that may reach the login-free local API
}

func New(cfg config.Config) (*Server, error) {
	st, err := store.Open(cfg.DataDir)
	if err != nil {
		return nil, err
	}
	repo := configrepo.New(cfg.DataDir)
	if err := repo.EnsureDefault(); err != nil {
		_ = st.Close()
		return nil, err
	}
	streamMgr := stream.NewManager(repo)
	recSvc := recorder.New(st, repo, streamMgr)
	recSvc.Sync()
	// Replacing the process would lose the segment being recorded.
	upd := update.New(Version, filepath.Join(cfg.DataDir, "bin", "sawang"), recSvc.Stop)
	upd.StartAuto()
	return &Server{
		cfg:     cfg,
		store:   st,
		repo:    repo,
		cams:    cameras.New(repo, st),
		ptz:     ptz.New(repo, st, cfg.DataDir),
		rec:     recordings.New(st),
		auth:    auth.New(st),
		assets:  webapp.FS(),
		started: time.Now(),
		streams: streamMgr,
		recd:    recSvc,
		limiter: newLoginLimiter(),
		upd:     upd,
		adb:     adb.New(cfg.DataDir),
		allowed: parseAllowedHosts(os.Getenv("SAWANG_ALLOWED_HOSTS")),
	}, nil
}

// EnsureSubstreams adds missing `<name>_sub` streams for saved cameras.
func (s *Server) EnsureSubstreams() { s.cams.EnsureSubstreams() }

func (s *Server) Close() error {
	s.recorderStop()
	s.streams.StopAll()
	return s.store.Close()
}

func (s *Server) recorderStop() {
	if s.recd != nil {
		s.recd.Stop()
	}
}

func (s *Server) Handler() http.Handler { return http.HandlerFunc(s.serveHTTP) }

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]any{"error": msg})
}

func readJSON(r *http.Request) (any, error) {
	body, err := io.ReadAll(io.LimitReader(r.Body, 2<<20))
	if err != nil {
		return nil, err
	}
	var v any
	if err := json.Unmarshal(body, &v); err != nil {
		return nil, errors.New("Data JSON tidak valid.")
	}
	return v, nil
}

func asObject(v any) map[string]any {
	if m, ok := v.(map[string]any); ok {
		return m
	}
	return nil
}

func statusError(err error) (int, string) {
	var ce *cameras.Error
	if errors.As(err, &ce) {
		return ce.Status, ce.Message
	}
	var re *recordings.Error
	if errors.As(err, &re) {
		return re.Status, re.Message
	}
	var fe *fsrepo.Error
	if errors.As(err, &fe) {
		return fe.Status, fe.Message
	}
	return 500, err.Error()
}

func isTunnel(r *http.Request) bool {
	return r.Header.Get("CF-Connecting-IP") != ""
}

func (s *Server) authed(r *http.Request) bool {
	return s.auth.IsAuthed(r.Header.Get("Cookie"))
}

func secHeaders(w http.ResponseWriter) {
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.Header().Set("X-Frame-Options", "SAMEORIGIN")
	w.Header().Set("Referrer-Policy", "same-origin")
}

// resolveSrc mirrors resolveStreamSrc in the TS server: tunnel clients and
// clients asking for low quality get the `<name>_sub` stream when both exist.
func (s *Server) resolveSrc(tunnel, low bool, src string) string {
	if (!tunnel && !low) || src == "" || strings.HasPrefix(src, "__") || strings.HasSuffix(src, "_sub") {
		return src
	}
	if len(s.repo.Sources(src)) > 0 && len(s.repo.Sources(src+"_sub")) > 0 {
		return src + "_sub"
	}
	return src
}

func (s *Server) handleRecordingEvents(w http.ResponseWriter, r *http.Request) {
	flusher, ok := w.(http.Flusher)
	if !ok {
		writeError(w, 500, "Server tidak mendukung event realtime.")
		return
	}
	events := s.recd.SubscribeEvents()
	defer s.recd.UnsubscribeEvents(events)

	h := w.Header()
	h.Set("Content-Type", "text/event-stream")
	h.Set("Cache-Control", "no-cache")
	h.Set("Connection", "keep-alive")
	h.Set("X-Accel-Buffering", "no")
	w.WriteHeader(200)
	_, _ = io.WriteString(w, ": connected\n\n")
	flusher.Flush()
	heartbeat := time.NewTicker(25 * time.Second)
	defer heartbeat.Stop()
	for {
		select {
		case <-r.Context().Done():
			return
		case <-events:
			if _, err := io.WriteString(w, "event: refresh\ndata: {}\n\n"); err != nil {
				return
			}
			flusher.Flush()
		case <-heartbeat.C:
			if _, err := io.WriteString(w, ": ping\n\n"); err != nil {
				return
			}
			flusher.Flush()
		}
	}
}

func (s *Server) getStream(src string) *stream.CameraStream {
	if strings.HasPrefix(src, "__") {
		s.previewMu.Lock()
		defer s.previewMu.Unlock()
		rawURL := s.cams.PreviewURL(src)
		if rawURL == "" {
			return nil
		}
		return s.streams.GetURL(src, rawURL)
	}
	return s.streams.Get(src)
}

func (s *Server) serveHTTP(w http.ResponseWriter, r *http.Request) {
	secHeaders(w)
	urlPath := r.URL.Path
	tunnel := isTunnel(r)

	if strings.HasPrefix(urlPath, "/api/") && fromOtherSite(r) {
		writeError(w, 403, "Permintaan ditolak.")
		return
	}
	// Tunnel requests use a public domain, but need a login.
	if strings.HasPrefix(urlPath, "/api/") && !tunnel && !isLocalHost(r.Host, s.allowed) {
		writeError(w, 403, "Alamat ini tidak dikenal. Buka Sawang lewat alamat IP-nya.")
		return
	}
	if urlPath == "/api/health" && r.Method == http.MethodGet {
		writeJSON(w, 200, map[string]any{"ok": true})
		return
	}
	if urlPath == "/api/version" && r.Method == http.MethodGet {
		writeJSON(w, 200, map[string]any{"version": Version})
		return
	}

	if urlPath == "/api/auth/status" {
		writeJSON(w, 200, map[string]any{
			"authed":            !tunnel || s.authed(r),
			"setup":             !s.auth.HasPassword(),
			"hasPassword":       s.auth.HasPassword(),
			"protected":         tunnel,
			"canChangePassword": !tunnel && !s.auth.EnvPasswordSet(),
		})
		return
	}
	if urlPath == "/api/auth/login" && r.Method == http.MethodPost {
		ip := clientIP(r)
		if s.limiter.limited(ip) {
			writeError(w, 429, rateLimitedMessage)
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeError(w, 400, err.Error())
			return
		}
		password := ""
		if m := asObject(body); m != nil {
			if p, ok := m["password"].(string); ok {
				password = p
			}
		}
		if !s.auth.HasPassword() {
			writeError(w, 409, "Kata sandi belum dibuat.")
			return
		}
		// Counted before the slow check, or parallel requests would all pass.
		s.limiter.fail(ip)
		if !s.auth.VerifyPassword(password) {
			time.Sleep(400 * time.Millisecond)
			writeError(w, 401, "Kata sandi salah.")
			return
		}
		token, err := s.auth.IssueToken()
		if err != nil {
			writeError(w, 500, "Gagal membuat sesi.")
			return
		}
		s.limiter.clear(ip)
		w.Header().Set("Set-Cookie", auth.SessionCookie(r, token))
		writeJSON(w, 200, map[string]any{"ok": true})
		return
	}
	if urlPath == "/api/auth/setup" && r.Method == http.MethodPost {
		ip := clientIP(r)
		if s.limiter.limited(ip) {
			writeError(w, 429, rateLimitedMessage)
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeError(w, 400, err.Error())
			return
		}
		password := ""
		if m := asObject(body); m != nil {
			if p, ok := m["password"].(string); ok {
				password = p
			}
		}
		if s.auth.HasPassword() {
			s.limiter.fail(ip)
			writeError(w, 403, "Kata sandi sudah dibuat.")
			return
		}
		if len(password) < 6 {
			s.limiter.fail(ip)
			writeError(w, 400, "Kata sandi minimal 6 karakter.")
			return
		}
		if err := s.auth.CreatePassword(password); err != nil {
			writeError(w, 500, "Gagal menyimpan kata sandi.")
			return
		}
		token, err := s.auth.IssueToken()
		if err != nil {
			writeError(w, 500, "Gagal membuat sesi.")
			return
		}
		s.limiter.clear(ip)
		w.Header().Set("Set-Cookie", auth.SessionCookie(r, token))
		writeJSON(w, 200, map[string]any{"ok": true})
		return
	}
	if urlPath == "/api/auth/logout" && r.Method == http.MethodPost {
		w.Header().Set("Set-Cookie", auth.ClearSessionCookie(r))
		writeJSON(w, 200, map[string]any{"ok": true})
		return
	}
	if (urlPath == "/api/branding" && r.Method == http.MethodGet) ||
		((urlPath == "/api/branding/background" || urlPath == "/api/branding/logo") && (r.Method == http.MethodGet || r.Method == http.MethodHead)) {
		s.handleBrandingPublic(w, r)
		return
	}
	if tunnel && !s.authed(r) && strings.HasPrefix(urlPath, "/api/") {
		writeError(w, 401, "Perlu masuk.")
		return
	}
	if urlPath == "/api/auth/password" && r.Method == http.MethodPost {
		if tunnel {
			writeError(w, 403, "Kata sandi hanya bisa diubah dari jaringan lokal.")
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeError(w, 400, err.Error())
			return
		}
		current, next := "", ""
		reset := false
		if m := asObject(body); m != nil {
			if v, ok := m["current"].(string); ok {
				current = v
			}
			if v, ok := m["password"].(string); ok {
				next = v
			}
			if v, ok := m["reset"].(bool); ok {
				reset = v
			}
		}
		res := s.auth.ChangePassword(current, next, reset)
		if !res.OK {
			writeError(w, res.Status, res.Error)
			return
		}
		writeJSON(w, 200, map[string]any{"ok": true})
		return
	}

	if strings.HasPrefix(urlPath, "/api/") {
		s.serveAPI(w, r, urlPath, tunnel)
		return
	}
	s.serveStatic(w, r, urlPath, tunnel)
}

func (s *Server) serveAPI(w http.ResponseWriter, r *http.Request, urlPath string, tunnel bool) {
	switch {
	case urlPath == "/api/meta":
		writeJSON(w, 200, s.cams.Meta())
	case urlPath == "/api/scan":
		res := scan.ScanNetwork()
		hostToName := map[string]string{}
		if streams, _, err := s.repo.Streams(); err == nil {
			for name, sources := range streams {
				if !domain.IsCameraStream(name) || len(sources) == 0 {
					continue
				}
				if host := cameraHost(sources[0]); host != "" {
					hostToName[host] = name
				}
			}
		}
		for i := range res.Devices {
			if name, ok := hostToName[res.Devices[i].IP]; ok {
				res.Devices[i].Existing = name
			}
		}
		writeJSON(w, 200, res)
	case urlPath == "/api/cameras/test" && r.Method == http.MethodPost:
		body, err := readJSON(r)
		if err != nil {
			writeError(w, 400, err.Error())
			return
		}
		res, err := s.cams.TestCamera(asObject(body))
		if err != nil {
			status, msg := statusError(err)
			writeError(w, status, msg)
			return
		}
		writeJSON(w, 200, res)
	case urlPath == "/api/cameras/test" && r.Method == http.MethodDelete:
		name := r.URL.Query().Get("name")
		s.previewMu.Lock()
		err := s.cams.DeletePreview(name)
		if err == nil {
			s.streams.Remove(name)
		}
		s.previewMu.Unlock()
		if err != nil {
			status, msg := statusError(err)
			writeError(w, status, msg)
			return
		}
		writeJSON(w, 200, map[string]any{"ok": true})
	case urlPath == "/api/cameras":
		switch r.Method {
		case http.MethodGet:
			list, err := s.cams.ListCameras()
			if err != nil {
				writeError(w, 502, "Konfigurasi kamera tidak bisa dibaca.")
				return
			}
			writeJSON(w, 200, list)
		case http.MethodPost:
			body, err := readJSON(r)
			if err != nil {
				writeError(w, 400, err.Error())
				return
			}
			obj := asObject(body)
			previewName := ""
			if obj != nil {
				previewName, _ = obj["preview"].(string)
			}
			lockPreview := strings.HasPrefix(previewName, "__")
			if lockPreview {
				s.previewMu.Lock()
			}
			res, err := s.cams.AddCamera(obj)
			if lockPreview {
				if err == nil {
					s.streams.Remove(previewName)
				}
				s.previewMu.Unlock()
			}
			if err != nil {
				status, msg := statusError(err)
				writeError(w, status, msg)
				return
			}
			s.recd.Sync()
			writeJSON(w, 200, res)
		case http.MethodPatch:
			body, err := readJSON(r)
			if err != nil {
				writeError(w, 400, err.Error())
				return
			}
			res, err := s.cams.RenameCamera(asObject(body))
			if err != nil {
				status, msg := statusError(err)
				writeError(w, status, msg)
				return
			}
			s.ptz.StopAll()
			s.recd.Sync()
			writeJSON(w, 200, res)
		case http.MethodDelete:
			name := r.URL.Query().Get("name")
			if err := s.cams.DeleteCamera(name); err != nil {
				status, msg := statusError(err)
				writeError(w, status, msg)
				return
			}
			s.ptz.StopAll()
			s.recd.Sync()
			writeJSON(w, 200, map[string]any{"ok": true})
		default:
			writeError(w, 405, "Metode tidak didukung.")
		}
	case urlPath == "/api/fs/dirs" && r.Method == http.MethodGet:
		listing, err := fsrepo.ListDirs(r.URL.Query().Get("path"))
		if err != nil {
			status, msg := statusError(err)
			writeError(w, status, msg)
			return
		}
		writeJSON(w, 200, listing)
	case urlPath == "/api/fs/mkdir" && r.Method == http.MethodPost:
		body, err := readJSON(r)
		if err != nil {
			writeError(w, 400, err.Error())
			return
		}
		m := asObject(body)
		if m == nil {
			writeError(w, 400, "Data tidak valid.")
			return
		}
		parent, _ := m["parent"].(string)
		name, _ := m["name"].(string)
		target, err := fsrepo.MakeDir(parent, name)
		if err != nil {
			status, msg := statusError(err)
			writeError(w, status, msg)
			return
		}
		writeJSON(w, 200, map[string]any{"ok": true, "path": target})
	case urlPath == "/api/recordings/events" && r.Method == http.MethodGet:
		s.handleRecordingEvents(w, r)
	case urlPath == "/api/recordings/settings":
		switch r.Method {
		case http.MethodGet:
			writeJSON(w, 200, s.rec.Settings())
		case http.MethodPut:
			body, err := readJSON(r)
			if err != nil {
				writeError(w, 400, err.Error())
				return
			}
			next, err := s.rec.UpdateSettings(body)
			if err != nil {
				status, msg := statusError(err)
				writeError(w, status, msg)
				return
			}
			s.recd.Sync()
			// Apply tighter retention limits immediately instead of waiting for
			// the next hourly sweep.
			s.recd.Sweep()
			writeJSON(w, 200, map[string]any{"ok": true, "settings": next})
		default:
			writeError(w, 405, "Metode tidak didukung.")
		}
	case urlPath == "/api/branding" || urlPath == "/api/branding/background" || urlPath == "/api/branding/logo":
		if urlPath == "/api/branding/background" || urlPath == "/api/branding/logo" {
			s.handleBrandingImageWrite(w, r)
		} else {
			s.handleBrandingWrite(w, r)
		}
	case urlPath == "/api/recordings" && r.Method == http.MethodDelete:
		camera := r.URL.Query().Get("camera")
		if !config.NameRE.MatchString(camera) {
			writeError(w, 400, "Nama kamera tidak valid.")
			return
		}
		if err := s.recd.DeleteRecordings(camera); err != nil {
			status := 500
			if errors.Is(err, recorder.ErrCameraExists) {
				status = 409
			}
			writeError(w, status, err.Error())
			return
		}
		writeJSON(w, 200, map[string]any{"ok": true})
	case urlPath == "/api/recordings/usage" && r.Method == http.MethodGet:
		usage, err := s.recd.Usage()
		if err != nil {
			writeError(w, 500, "Gagal memuat pemakaian penyimpanan.")
			return
		}
		writeJSON(w, 200, usage)
	case urlPath == "/api/recordings/status" && r.Method == http.MethodGet:
		writeJSON(w, 200, map[string]any{"settings": s.rec.Settings(), "cameras": s.recd.Status()})
	case urlPath == "/api/adb" && r.Method == http.MethodGet:
		if tunnel {
			writeJSON(w, 200, adb.Status{})
			return
		}
		writeJSON(w, 200, s.adb.Status())
	case urlPath == "/api/adb/open" && r.Method == http.MethodPost:
		if tunnel {
			writeError(w, 403, "ADB hanya bisa dibuka dari jaringan lokal.")
			return
		}
		if err := s.adb.Open(r.Context()); err != nil {
			writeError(w, 503, err.Error())
			return
		}
		writeJSON(w, 200, map[string]any{"ok": true})
	case urlPath == "/api/update/status" && r.Method == http.MethodGet:
		writeJSON(w, 200, s.upd.Status())
	case urlPath == "/api/update/check" && r.Method == http.MethodPost:
		if err := s.upd.Check(); err != nil {
			writeError(w, 500, err.Error())
			return
		}
		writeJSON(w, 200, s.upd.Status())
	case urlPath == "/api/update/apply" && r.Method == http.MethodPost:
		s.upd.Apply()
		writeJSON(w, 200, s.upd.Status())
	case urlPath == "/api/recordings/days" && r.Method == http.MethodGet:
		offset, err := strconv.Atoi(r.URL.Query().Get("offset"))
		if err != nil {
			writeError(w, 400, "Zona waktu tidak valid.")
			return
		}
		days, err := s.rec.Days(r.URL.Query().Get("camera"), offset)
		if err != nil {
			status, msg := statusError(err)
			writeError(w, status, msg)
			return
		}
		writeJSON(w, 200, map[string]any{"days": days})
	case urlPath == "/api/recordings" && r.Method == http.MethodGet:
		q := r.URL.Query()
		from, _ := strconv.ParseInt(q.Get("from"), 10, 64)
		to, _ := strconv.ParseInt(q.Get("to"), 10, 64)
		res, err := s.rec.List(q.Get("camera"), from, to)
		if err != nil {
			status, msg := statusError(err)
			writeError(w, status, msg)
			return
		}
		writeJSON(w, 200, res)
	case (urlPath == "/api/recordings/file" || strings.HasPrefix(urlPath, "/api/recordings/file/")) &&
		(r.Method == http.MethodGet || r.Method == http.MethodHead):
		s.serveRecordingFile(w, r, urlPath)
	case urlPath == "/api/ptz" && r.Method == http.MethodPost:
		body, err := readJSON(r)
		if err != nil {
			writeError(w, 400, err.Error())
			return
		}
		m := asObject(body)
		if m == nil {
			writeError(w, 400, "Data tidak valid.")
			return
		}
		name, _ := m["name"].(string)
		dir, _ := m["dir"].(string)
		action, _ := m["action"].(string)
		speed := 4
		if f, ok := m["speed"].(float64); ok && f >= 1 && f <= 7 && f == float64(int(f)) {
			speed = int(f)
		}
		writeJSON(w, 200, s.ptz.Command(name, dir, action, speed))
	case urlPath == "/api/streams" && r.Method == http.MethodGet:
		all, err := s.cams.StreamsMap()
		if err != nil {
			writeError(w, 502, "Konfigurasi kamera tidak bisa dibaca.")
			return
		}
		out := map[string]any{}
		for k, v := range all {
			if domain.IsCameraStream(k) {
				out[k] = v
			}
		}
		writeJSON(w, 200, out)
	case urlPath == "/api/ws":
		s.handleWS(w, r, tunnel)
	case urlPath == "/api/stream.m3u8" && r.Method == http.MethodGet:
		s.handleHLSPlaylist(w, r, tunnel)
	case urlPath == "/api/stream-init.mp4" && r.Method == http.MethodGet:
		s.handleHLSInit(w, r, tunnel)
	case urlPath == "/api/stream-seg.m4s" && r.Method == http.MethodGet:
		s.handleHLSSegment(w, r, tunnel)
	case strings.HasPrefix(urlPath, "/api/webrtc") || urlPath == "/api/frame.mp4" || urlPath == "/api/frame.jpeg":
		writeError(w, 501, "Fitur ini belum tersedia di port Go.")
	default:
		writeError(w, 404, "Tidak ditemukan.")
	}
}

func cameraHost(raw string) string {
	if cam, ok := v380.ParseURL(raw); ok {
		return cam.IP
	}
	idx := strings.Index(raw, "://")
	if idx < 0 {
		return ""
	}
	rest := raw[idx+3:]
	authority := rest
	if i := strings.IndexAny(rest, "/?#"); i >= 0 {
		authority = rest[:i]
	}
	if at := strings.LastIndex(authority, "@"); at >= 0 {
		authority = authority[at+1:]
	}
	if host, _, err := net.SplitHostPort(authority); err == nil {
		return host
	}
	return authority
}

func (s *Server) serveRecordingFile(w http.ResponseWriter, r *http.Request, urlPath string) {
	var id int64
	var rawID string
	if strings.HasPrefix(urlPath, "/api/recordings/file/") && strings.HasSuffix(urlPath, ".mp4") {
		rawID = strings.TrimSuffix(strings.TrimPrefix(urlPath, "/api/recordings/file/"), ".mp4")
	} else {
		rawID = r.URL.Query().Get("id")
	}
	n, err := strconv.ParseInt(rawID, 10, 64)
	if err != nil {
		writeError(w, 400, "ID rekaman tidak valid.")
		return
	}
	id = n
	row, abs, err := s.rec.ResolveFile(id)
	if err != nil {
		status, msg := statusError(err)
		writeError(w, status, msg)
		return
	}
	f, err := os.Open(abs)
	if err != nil {
		writeError(w, 404, "File rekaman tidak ada.")
		return
	}
	defer f.Close()
	st, err := f.Stat()
	if err != nil {
		writeError(w, 404, "File rekaman tidak ada.")
		return
	}
	w.Header().Set("Content-Type", "video/mp4")
	w.Header().Set("Accept-Ranges", "bytes")
	w.Header().Set("Cache-Control", "no-store")
	if r.URL.Query().Get("dl") == "1" {
		w.Header().Set("Content-Disposition", `attachment; filename="`+recordings.DownloadName(row)+`"`)
	}
	http.ServeContent(w, r, row.Path, st.ModTime(), f)
}

func (s *Server) serveStatic(w http.ResponseWriter, r *http.Request, urlPath string, tunnel bool) {
	if urlPath == "/" || urlPath == "/index.html" {
		data, err := fs.ReadFile(s.assets, "index.html")
		if err != nil {
			http.NotFound(w, r)
			return
		}
		proto := r.Header.Get("X-Forwarded-Proto")
		if proto == "" {
			if tunnel || r.TLS != nil {
				proto = "https"
			} else {
				proto = "http"
			}
		}
		host := r.Header.Get("X-Forwarded-Host")
		if host == "" {
			host = r.Host
		}
		publicURL := strings.TrimRight(envOr("SAWANG_PUBLIC_URL", proto+"://"+host), "/")
		html := s.renderIndexHTML(data, publicURL)
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		_, _ = io.WriteString(w, html)
		return
	}
	clean := path.Clean("/" + strings.TrimPrefix(urlPath, "/"))
	if strings.Contains(urlPath, "..") || strings.ContainsRune(urlPath, 0) {
		http.NotFound(w, r)
		return
	}
	name := strings.TrimPrefix(clean, "/")
	if name == "" || name == "index.html" {
		http.NotFound(w, r)
		return
	}
	headers := map[string]string{
		"app.js":        "text/javascript; charset=utf-8",
		"app.css":       "text/css; charset=utf-8",
		"manifest.json": "application/manifest+json",
		"sw.js":         "text/javascript; charset=utf-8",
	}
	contentType, known := headers[name]
	if !known && strings.HasPrefix(name, "icons/") && strings.HasSuffix(name, ".png") {
		contentType = "image/png"
		known = true
	}
	if !known {
		http.NotFound(w, r)
		return
	}
	var data []byte
	if name == "manifest.json" {
		data = s.manifestJSON()
	} else {
		var err error
		data, err = fs.ReadFile(s.assets, name)
		if err != nil {
			http.NotFound(w, r)
			return
		}
	}
	w.Header().Set("Content-Type", contentType)
	switch {
	case name == "app.js" || name == "app.css" || name == "sw.js":
		w.Header().Set("Cache-Control", "no-cache")
	case strings.HasPrefix(name, "icons/"):
		w.Header().Set("Cache-Control", "public, max-age=86400")
	default:
		w.Header().Set("Cache-Control", "no-cache")
	}
	if name == "sw.js" {
		w.Header().Set("Service-Worker-Allowed", "/")
	}
	if name == "manifest.json" {
		w.Header().Set("Cache-Control", "no-cache")
	}
	_, _ = w.Write(data)
}

func envOr(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return fallback
}

func (s *Server) handleWS(w http.ResponseWriter, r *http.Request, tunnel bool) {
	low := r.URL.Query().Get("low") == "1"
	src := s.resolveSrc(tunnel, low, r.URL.Query().Get("src"))
	if !config.NameRE.MatchString(src) {
		writeError(w, 400, "Nama kamera tidak valid.")
		return
	}
	cs := s.getStream(src)
	if cs == nil {
		writeError(w, 404, "Kamera tidak ditemukan.")
		return
	}
	conn, err := ws.Upgrade(w, r)
	if err != nil {
		writeError(w, 400, err.Error())
		return
	}
	defer conn.Close()
	_ = conn.SetReadDeadline(time.Now().Add(10 * time.Second))
	op, msg, err := conn.ReadMessage()
	if err != nil || op != 0x1 {
		return
	}
	var req struct {
		Type string `json:"type"`
	}
	if json.Unmarshal(msg, &req) != nil || req.Type != "mse" {
		_ = conn.WriteText(`{"type":"error","value":"Protokol tidak didukung."}`)
		return
	}
	_ = conn.SetReadDeadline(time.Time{})

	ch := cs.Subscribe()
	defer cs.Unsubscribe(ch)
	done := make(chan struct{})
	go func() {
		defer close(done)
		for {
			if _, _, err := conn.ReadMessage(); err != nil {
				return
			}
		}
	}()
	timer := time.NewTimer(12 * time.Second)
	defer timer.Stop()
	initSent := false
	for {
		select {
		case <-done:
			return
		case <-timer.C:
			_ = conn.WriteText(`{"type":"error","value":"Tidak ada video."}`)
			return
		case pkt, ok := <-ch:
			if !ok {
				_ = conn.WriteText(`{"type":"error","value":"Koneksi terputus."}`)
				return
			}
			if !initSent {
				if !pkt.Init {
					continue
				}
				mime := `video/mp4; codecs="` + pkt.Codec + `"`
				payload, _ := json.Marshal(map[string]string{"type": "mse", "value": mime})
				if err := conn.WriteText(string(payload)); err != nil {
					return
				}
				if err := conn.WriteBinary(pkt.Data); err != nil {
					return
				}
				initSent = true
				if !timer.Stop() {
					select {
					case <-timer.C:
					default:
					}
				}
				continue
			}
			if pkt.Init {
				continue
			}
			if err := conn.WriteBinary(pkt.Data); err != nil {
				return
			}
		}
	}
}

func (s *Server) handleHLSPlaylist(w http.ResponseWriter, r *http.Request, tunnel bool) {
	low := r.URL.Query().Get("low") == "1"
	src := s.resolveSrc(tunnel, low, r.URL.Query().Get("src"))
	if !config.NameRE.MatchString(src) {
		writeError(w, 400, "Nama kamera tidak valid.")
		return
	}
	cs := s.getStream(src)
	if cs == nil {
		writeError(w, 404, "Kamera tidak ditemukan.")
		return
	}
	playlist, ok := cs.HLSPlaylist(r.Context(), url.QueryEscape(src))
	if !ok {
		writeError(w, 503, "Video belum siap.")
		return
	}
	w.Header().Set("Content-Type", "application/vnd.apple.mpegurl")
	w.Header().Set("Cache-Control", "no-store")
	_, _ = io.WriteString(w, playlist)
}

func (s *Server) handleHLSInit(w http.ResponseWriter, r *http.Request, tunnel bool) {
	src := s.resolveSrc(tunnel, false, r.URL.Query().Get("src"))
	cs := s.getStream(src)
	if cs == nil {
		writeError(w, 404, "Kamera tidak ditemukan.")
		return
	}
	init := cs.HLSInit()
	if len(init) == 0 {
		writeError(w, 404, "Video belum siap.")
		return
	}
	w.Header().Set("Content-Type", "video/mp4")
	w.Header().Set("Cache-Control", "no-store")
	_, _ = w.Write(init)
}

func (s *Server) handleHLSSegment(w http.ResponseWriter, r *http.Request, tunnel bool) {
	src := s.resolveSrc(tunnel, false, r.URL.Query().Get("src"))
	seq, err := strconv.ParseUint(r.URL.Query().Get("seq"), 10, 64)
	if err != nil {
		writeError(w, 400, "Nomor segmen tidak valid.")
		return
	}
	cs := s.getStream(src)
	if cs == nil {
		writeError(w, 404, "Kamera tidak ditemukan.")
		return
	}
	seg := cs.HLSSegment(seq)
	if len(seg) == 0 {
		writeError(w, 404, "Segmen tidak ditemukan.")
		return
	}
	w.Header().Set("Content-Type", "video/mp4")
	w.Header().Set("Cache-Control", "no-store")
	_, _ = w.Write(seg)
}
