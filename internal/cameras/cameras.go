// Package cameras ports camera discovery, probing, CRUD and metadata management.
package cameras

import (
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"net/url"
	"regexp"
	"strings"
	"sync"
	"time"

	"sawang/internal/config"
	"sawang/internal/configrepo"
	"sawang/internal/domain"
	"sawang/internal/onvif"
	"sawang/internal/rtsp"
	"sawang/internal/scan"
	"sawang/internal/store"
	"sawang/internal/v380"
)

type Error struct {
	Status  int
	Message string
}

func (e *Error) Error() string { return e.Message }

func errf(status int, msg string) *Error { return &Error{Status: status, Message: msg} }

type Resolved struct {
	URL     string
	Brand   string
	Model   string
	Xaddr   string
	Profile string
	PTZ     *bool
}

type previewEntry struct {
	Resolved Resolved
	At       time.Time
}

type Service struct {
	cfg      *configrepo.Repo
	st       *store.Store
	mu       sync.Mutex
	previews map[string]previewEntry
	// Probe is injectable for tests; defaults to the RTSP DESCRIBE probe.
	Probe func(string) error
}

func New(cfg *configrepo.Repo, st *store.Store) *Service {
	return &Service{
		cfg:      cfg,
		st:       st,
		previews: make(map[string]previewEntry),
		Probe: func(u string) error {
			return rtsp.Probe(u, 8*time.Second)
		},
	}
}

func randomPreviewName() string {
	b := make([]byte, 4)
	_, _ = rand.Read(b)
	return "__test_" + hex.EncodeToString(b)
}

var previewNameRE = regexp.MustCompile(`^__test_[a-z0-9]{8}$`)

// EnsureSubstreams adds missing `<name>_sub` streams for saved cameras (older
// installs lack them). Probes run one camera at a time in the background.
func (s *Service) EnsureSubstreams() {
	streams, _, err := s.cfg.Streams()
	if err != nil {
		return
	}
	for name, sources := range streams {
		if !domain.IsCameraStream(name) || len(sources) == 0 || len(streams[name+"_sub"]) > 0 {
			continue
		}
		sub, ok := domain.SubStreamURL(sources[0])
		if !ok {
			continue
		}
		if _, ok := s.probeMapped(sub); ok {
			_ = s.cfg.PutStream(name+"_sub", sub)
		}
	}
}

func (s *Service) probeMapped(u string) (string, bool) {
	err := s.Probe(u)
	if err == nil {
		return "", true
	}
	return domain.StreamError(err.Error()), false
}

func (s *Service) detectOnvifMeta(target, user, pass string) *Resolved {
	host := ""
	if strings.HasPrefix(strings.ToLower(target), "rtsp://") || strings.HasPrefix(strings.ToLower(target), "rtsps://") {
		u, err := url.Parse(target)
		if err == nil {
			host = u.Hostname()
		}
	} else {
		u, err := url.Parse("rtsp://" + target)
		if err == nil {
			host = u.Hostname()
		}
	}
	if host == "" {
		return nil
	}
	for _, port := range []int{80, 8899} {
		if !scan.TCPOpen(host, port, 300*time.Millisecond) {
			continue
		}
		xaddr := "http://" + host
		if port != 80 {
			xaddr += fmt.Sprintf(":%d", port)
		}
		xaddr += "/onvif/device_service"
		info, err := onvif.ResolveStream(xaddr, onvif.Creds{User: user, Pass: pass})
		if err != nil {
			continue
		}
		ptz := info.PTZ
		return &Resolved{
			URL: info.URL, Brand: info.Brand, Model: info.Model, Xaddr: xaddr, Profile: info.Token, PTZ: &ptz,
		}
	}
	return nil
}

func resolveV380(v domain.CameraForm) (Resolved, error) {
	id, ok := v380.ParseID(strings.TrimSpace(v.User))
	if !ok {
		if id, ok = v380.FindIDs([]string{v.IP}, 3*time.Second)[v.IP]; !ok {
			return Resolved{}, errors.New("Isi nama pengguna dengan ID kamera V380.")
		}
	}
	cam := v380.Camera{IP: v.IP, ID: id, Pass: v.Pass}
	if err := v380.Probe(cam, 8*time.Second); err != nil {
		return Resolved{}, errors.New(domain.StreamError(err.Error()))
	}
	ptz := true
	return Resolved{URL: v380.URL(cam), Brand: "V380", PTZ: &ptz}, nil
}

func (s *Service) resolve(v domain.CameraForm) (Resolved, error) {
	if v.Mode == "url" {
		target := domain.WithCreds(v.URL, v.User, v.Pass)
		if mapped, ok := s.probeMapped(target); !ok {
			return Resolved{}, errors.New(mapped)
		}
		if extra := s.detectOnvifMeta(target, v.User, v.Pass); extra != nil {
			extra.URL = target
			return *extra, nil
		}
		return Resolved{URL: target}, nil
	}
	if v.Mode == "onvif" {
		xaddr := v.Xaddr
		if xaddr == "" {
			xaddr = "http://" + v.IP + "/onvif/device_service"
		}
		info, err := onvif.ResolveStream(xaddr, onvif.Creds{User: v.User, Pass: v.Pass})
		if err != nil {
			return Resolved{}, errors.New(domain.StreamError(err.Error()))
		}
		target := domain.WithCreds(info.URL, v.User, v.Pass)
		if mapped, ok := s.probeMapped(target); !ok {
			return Resolved{}, errors.New(mapped)
		}
		ptz := info.PTZ
		return Resolved{URL: target, Brand: info.Brand, Model: info.Model, Xaddr: xaddr, Profile: info.Token, PTZ: &ptz}, nil
	}
	if v.Path == "" && (v.Vendor == "" || v.Vendor == "v380") &&
		!scan.TCPOpen(v.IP, 554, 1500*time.Millisecond) && scan.TCPOpen(v.IP, v380.Port, 1500*time.Millisecond) {
		return resolveV380(v)
	}
	if v.Path != "" {
		target := domain.RtspURL(v, v.Path)
		if mapped, ok := s.probeMapped(target); ok {
			if extra := s.detectOnvifMeta(v.IP, v.User, v.Pass); extra != nil {
				extra.URL = target
				return *extra, nil
			}
			return Resolved{URL: target}, nil
		} else if strings.HasPrefix(mapped, "Nama pengguna atau kata sandi") {
			return Resolved{}, errors.New(mapped)
		}
	}
	// ONVIF first: resolving the exact stream URL avoids blind RTSP path guessing.
	onvifMeta := s.detectOnvifMeta(v.IP, v.User, v.Pass)
	if onvifMeta != nil {
		target := domain.WithCreds(onvifMeta.URL, v.User, v.Pass)
		if _, ok := s.probeMapped(target); ok {
			r := *onvifMeta
			r.URL = target
			return r, nil
		}
	}
	if v.Path != "" {
		return Resolved{}, errors.New("path RTSP tidak ditemukan")
	}
	// Blind candidates are probed in parallel batches so worst-case resolution
	// stays within tunnel-friendly request times.
	const batchSize = 6
	type probeResult struct {
		url    string
		ok     bool
		errMsg string
	}
	lastError := "path RTSP tidak ditemukan"
	for start := 0; start < len(config.Candidates); start += batchSize {
		end := start + batchSize
		if end > len(config.Candidates) {
			end = len(config.Candidates)
		}
		part := config.Candidates[start:end]
		results := make([]probeResult, len(part))
		var wg sync.WaitGroup
		for j, p := range part {
			wg.Add(1)
			go func(j int, p string) {
				defer wg.Done()
				target := domain.RtspURL(v, p)
				mapped, ok := s.probeMapped(target)
				results[j] = probeResult{url: target, ok: ok, errMsg: mapped}
			}(j, p)
		}
		wg.Wait()
		authErr := ""
		for _, r := range results {
			if !r.ok && strings.HasPrefix(r.errMsg, "Nama pengguna atau kata sandi") {
				authErr = r.errMsg
				break
			}
		}
		if authErr != "" {
			return Resolved{}, errors.New(authErr)
		}
		hit := -1
		for j := range results {
			if results[j].ok {
				hit = j
				break
			}
		}
		if hit >= 0 {
			target := results[hit].url
			if onvifMeta != nil {
				r := *onvifMeta
				r.URL = target
				return r, nil
			}
			if extra := s.detectOnvifMeta(v.IP, v.User, v.Pass); extra != nil {
				extra.URL = target
				return *extra, nil
			}
			return Resolved{URL: target}, nil
		}
		if n := len(results); n > 0 {
			lastError = results[n-1].errMsg
		}
	}
	return Resolved{}, errors.New(lastError)
}

// ParseCamera validates a raw JSON object as a camera.
func ParseCamera(raw map[string]any) (domain.CameraForm, error) {
	v, err := domain.ValidateCamera(raw)
	if err != nil {
		return v, errf(400, err.Error())
	}
	return v, nil
}

type PreviewResponse struct {
	OK      bool   `json:"ok"`
	Preview string `json:"preview"`
	Brand   string `json:"brand"`
	Model   string `json:"model"`
	URL     string `json:"url"`
}

func (s *Service) TestCamera(raw map[string]any) (PreviewResponse, error) {
	v, err := ParseCamera(raw)
	if err != nil {
		return PreviewResponse{}, err
	}
	s.mu.Lock()
	s.prunePreviewsLocked()
	s.mu.Unlock()

	// Network probes can take seconds. Keep them outside the service mutex so
	// one slow camera does not block previews, renames, deletes, or other tests.
	resolved, err := s.resolve(v)
	if err != nil {
		return PreviewResponse{}, errf(422, err.Error())
	}
	name := randomPreviewName()
	s.mu.Lock()
	s.previews[name] = previewEntry{Resolved: resolved, At: time.Now()}
	s.mu.Unlock()
	return PreviewResponse{
		OK: true, Preview: name, Brand: resolved.Brand, Model: resolved.Model,
		URL: domain.MaskURL(resolved.URL),
	}, nil
}

func (s *Service) prunePreviewsLocked() {
	cutoff := time.Now().Add(-10 * time.Minute)
	for name, p := range s.previews {
		if p.At.Before(cutoff) {
			delete(s.previews, name)
		}
	}
}

// PreviewURL returns the resolved RTSP URL for a live temporary preview.
func (s *Service) PreviewURL(name string) string {
	if !previewNameRE.MatchString(name) {
		return ""
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	s.prunePreviewsLocked()
	p, ok := s.previews[name]
	if !ok {
		return ""
	}
	return p.Resolved.URL
}

func (s *Service) DeletePreview(name string) error {
	if !previewNameRE.MatchString(name) {
		return errf(400, "Nama preview tidak valid.")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	delete(s.previews, name)
	return nil
}

func (s *Service) PutStream(name, src string) error {
	if name == "" || len(name) > 32 || strings.HasSuffix(name, "_sub") {
		return errf(400, "Nama kamera tidak valid.")
	}
	return s.cfg.PutStream(name, src)
}

type AddResponse struct {
	OK    bool   `json:"ok"`
	Name  string `json:"name"`
	Brand string `json:"brand"`
	Model string `json:"model"`
}

func (s *Service) AddCamera(raw map[string]any) (AddResponse, error) {
	v, err := ParseCamera(raw)
	if err != nil {
		return AddResponse{}, err
	}
	if strings.HasSuffix(v.Name, "_sub") {
		return AddResponse{}, errf(400, "Nama kamera tidak boleh berakhiran _sub.")
	}
	streams, _, err := s.cfg.Streams()
	if err != nil {
		return AddResponse{}, errf(500, "Konfigurasi kamera tidak bisa dibaca.")
	}
	if _, exists := streams[v.Name]; exists {
		return AddResponse{}, errf(409, "Nama kamera sudah dipakai.")
	}
	previewName := ""
	if p, ok := raw["preview"].(string); ok {
		previewName = p
	}
	var resolved Resolved
	if previewName != "" {
		s.mu.Lock()
		if p, ok := s.previews[previewName]; ok {
			resolved = p.Resolved
		}
		s.mu.Unlock()
	}
	if resolved.URL == "" {
		resolved, err = s.resolve(v)
		if err != nil {
			return AddResponse{}, errf(422, err.Error())
		}
	}
	subURL := ""
	if sub, ok := domain.SubStreamURL(resolved.URL); ok {
		if _, exists := streams[v.Name+"_sub"]; !exists {
			if _, okProbe := s.probeMapped(sub); okProbe {
				subURL = sub
			}
		}
	}

	// Only config/metadata writes are serialized. Slow RTSP probes above remain
	// concurrent instead of blocking every other camera operation.
	s.mu.Lock()
	defer s.mu.Unlock()
	latest, _, err := s.cfg.Streams()
	if err != nil {
		return AddResponse{}, errf(500, "Konfigurasi kamera tidak bisa dibaca.")
	}
	if _, exists := latest[v.Name]; exists {
		return AddResponse{}, errf(409, "Nama kamera sudah dipakai.")
	}
	if err := s.cfg.PutStream(v.Name, resolved.URL); err != nil {
		return AddResponse{}, errf(500, "Gagal menyimpan kamera.")
	}
	if previewName != "" {
		delete(s.previews, previewName)
	}
	if subURL != "" {
		if _, exists := latest[v.Name+"_sub"]; !exists {
			_ = s.cfg.PutStream(v.Name+"_sub", subURL)
		}
	}
	meta := s.st.ReadMeta()
	entry := meta[v.Name]
	entry.Brand = resolved.Brand
	entry.Model = resolved.Model
	if resolved.Xaddr != "" {
		entry.Xaddr = resolved.Xaddr
	}
	if resolved.Profile != "" {
		entry.Profile = resolved.Profile
	}
	if resolved.PTZ != nil {
		entry.PTZ = resolved.PTZ
	}
	if v.Vendor != "" {
		entry.Vendor = v.Vendor
	}
	if v.Serial != "" {
		entry.Serial = v.Serial
	}
	meta[v.Name] = entry
	if err := s.st.WriteMeta(meta); err != nil {
		return AddResponse{}, errf(500, "Gagal menyimpan metadata kamera.")
	}
	return AddResponse{OK: true, Name: v.Name, Brand: resolved.Brand, Model: resolved.Model}, nil
}

type CameraListItem struct {
	Name   string `json:"name"`
	URL    string `json:"url"`
	Brand  string `json:"brand"`
	Model  string `json:"model"`
	Vendor string `json:"vendor"`
	Serial string `json:"serial"`
}

func (s *Service) ListCameras() ([]CameraListItem, error) {
	streams, order, err := s.cfg.Streams()
	if err != nil {
		return nil, err
	}
	meta := s.st.ReadMeta()
	out := make([]CameraListItem, 0)
	for _, name := range order {
		if !domain.IsCameraStream(name) {
			continue
		}
		first := ""
		if sources := streams[name]; len(sources) > 0 {
			first = sources[0]
		}
		m := meta[name]
		out = append(out, CameraListItem{
			Name: name, URL: domain.MaskURL(first), Brand: m.Brand, Model: m.Model, Vendor: m.Vendor, Serial: m.Serial,
		})
	}
	return out, nil
}

// StreamsMap returns the go2rtc-style map consumed by the current UI.
func (s *Service) StreamsMap() (map[string]map[string]any, error) {
	streams, _, err := s.cfg.Streams()
	if err != nil {
		return nil, err
	}
	out := make(map[string]map[string]any, len(streams))
	for name, sources := range streams {
		producers := make([]map[string]string, 0, len(sources))
		for _, src := range sources {
			producers = append(producers, map[string]string{"url": src})
		}
		out[name] = map[string]any{"producers": producers}
	}
	return out, nil
}

func (s *Service) RenameCamera(raw map[string]any) (map[string]any, error) {
	oldName := ""
	newNameRaw := ""
	if s, ok := raw["name"].(string); ok {
		oldName = strings.TrimSpace(s)
	}
	if s, ok := raw["newName"].(string); ok {
		newNameRaw = strings.TrimSpace(s)
	}
	newName := newNameRaw
	if newName == "" {
		newName = oldName
	}
	if !config.NameRE.MatchString(oldName) || !config.NameRE.MatchString(newName) {
		return nil, errf(400, "Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.")
	}
	if strings.HasSuffix(newName, "_sub") {
		return nil, errf(400, "Nama kamera tidak boleh berakhiran _sub.")
	}
	_, hasVendor := raw["vendor"]
	_, hasSerial := raw["serial"]
	vendorRaw := ""
	if hasVendor {
		if s, ok := raw["vendor"].(string); ok {
			vendorRaw = strings.ToLower(strings.TrimSpace(s))
		}
	}
	serialRaw := ""
	if hasSerial {
		if s, ok := raw["serial"].(string); ok {
			serialRaw = strings.TrimSpace(s)
		}
	}
	if vendorRaw != "" && !config.VendorRE.MatchString(vendorRaw) {
		return nil, errf(400, "Merek kamera tidak valid.")
	}
	if serialRaw != "" && !config.SerialRE.MatchString(serialRaw) {
		return nil, errf(400, "Nomor seri tidak valid.")
	}
	if serialRaw != "" && hasVendor && vendorRaw == "" {
		return nil, errf(400, "Pilih merek kamera kalau ingin mengisi nomor seri.")
	}
	if oldName == newName && !hasVendor && !hasSerial {
		return map[string]any{"ok": true, "name": newName}, nil
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if oldName != newName {
		streams, _, err := s.cfg.Streams()
		if err != nil {
			return nil, errf(500, "Konfigurasi kamera tidak bisa dibaca.")
		}
		if _, exists := streams[oldName]; !exists {
			return nil, errf(404, "Kamera tidak ditemukan.")
		}
		if _, exists := streams[newName]; exists {
			return nil, errf(409, "Nama kamera sudah dipakai.")
		}
		if _, exists := streams[newName+"_sub"]; exists {
			return nil, errf(409, "Nama kamera sudah dipakai.")
		}
		sources := streams[oldName]
		if len(sources) == 0 {
			return nil, errf(400, "Sumber kamera tidak ditemukan.")
		}
		sub := ""
		if subs := streams[oldName+"_sub"]; len(subs) > 0 {
			sub = subs[0]
		} else if derived, ok := domain.SubStreamURL(sources[0]); ok {
			sub = derived
		}
		if err := s.cfg.PutStream(newName, sources[0]); err != nil {
			return nil, errf(500, "Gagal mengubah kamera.")
		}
		if sub != "" {
			_ = s.cfg.PutStream(newName+"_sub", sub)
		}
		_ = s.cfg.DeleteStream(oldName + "_sub")
		_ = s.cfg.DeleteStream(oldName)
	}
	meta := s.st.ReadMeta()
	metaChanged := false
	if oldName != newName {
		if entry, exists := meta[oldName]; exists {
			meta[newName] = entry
			delete(meta, oldName)
			metaChanged = true
		}
		_ = s.st.RenamePtzSerial(oldName, newName)
		_ = s.st.RenameCameraSegments(oldName, newName)
		settings := s.st.GetSettings()
		if settings.Cameras != nil {
			changed := false
			for i, n := range settings.Cameras {
				if n == oldName {
					settings.Cameras[i] = newName
					changed = true
				}
			}
			if changed {
				_ = s.st.SaveSettings(settings)
			}
		}
	}
	if hasVendor || hasSerial {
		entry := meta[newName]
		if hasVendor {
			entry.Vendor = vendorRaw
		}
		if hasSerial {
			entry.Serial = serialRaw
		}
		meta[newName] = entry
		metaChanged = true
	}
	if metaChanged {
		if err := s.st.WriteMeta(meta); err != nil {
			return nil, errf(500, "Gagal menyimpan metadata kamera.")
		}
	}
	return map[string]any{"ok": true, "name": newName}, nil
}

func (s *Service) DeleteCamera(name string) error {
	if !config.NameRE.MatchString(name) {
		return errf(400, "Nama kamera tidak valid.")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	_ = s.cfg.DeleteStream(name + "_sub")
	if err := s.cfg.DeleteStream(name); err != nil {
		return errf(500, "Konfigurasi kamera tidak bisa diubah.")
	}
	meta := s.st.ReadMeta()
	delete(meta, name)
	if err := s.st.WriteMeta(meta); err != nil {
		return errf(500, "Gagal menyimpan metadata kamera.")
	}
	return nil
}

func (s *Service) Meta() map[string]any {
	ptz := make(map[string]bool)
	diag := make(map[string]bool)
	vendor := make(map[string]string)
	serial := make(map[string]string)
	meta := s.st.ReadMeta()
	legacy := s.st.ReadPtzSerials()
	for name, m := range meta {
		hasAdapter := m.Serial != "" || legacy[name] != ""
		hasOnvifPtz := (m.PTZ != nil && *m.PTZ) || (m.PTZ == nil && (m.Xaddr != "" || m.Brand != ""))
		if hasAdapter || hasOnvifPtz {
			ptz[name] = true
		}
		// Vendor adapters can only move in cardinal directions; continuous
		// diagonal moves require ONVIF PTZ.
		if hasOnvifPtz && !hasAdapter {
			diag[name] = true
		}
		if m.Vendor != "" {
			vendor[name] = m.Vendor
		}
		if m.Serial != "" {
			serial[name] = m.Serial
		}
	}
	for name := range legacy {
		ptz[name] = true
	}
	ptzList := make([]string, 0, len(ptz))
	for name := range ptz {
		ptzList = append(ptzList, name)
	}
	diagList := make([]string, 0, len(diag))
	for name := range diag {
		diagList = append(diagList, name)
	}
	return map[string]any{"ptz": ptzList, "ptzDiag": diagList, "vendor": vendor, "serial": serial}
}
