package httpapi

import (
	"bufio"
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"golang.org/x/crypto/argon2"

	"sawang/internal/config"
	"sawang/internal/domain"
	"sawang/internal/store"
	"sawang/internal/testutil/rtspfake"
)

func testDir(t *testing.T) string {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "httpapi-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	abs, err := filepath.Abs(dir)
	if err != nil {
		t.Fatal(err)
	}
	return abs
}

func newTestServer(t *testing.T) (*Server, *httptest.Server, string) {
	t.Helper()
	t.Setenv("SAWANG_PASSWORD", "")
	dir := testDir(t)
	yaml := `api:
  listen: "127.0.0.1:1984"
streams:
  teras:
    - rtsp://admin:pass@192.168.110.169/Streaming/Channels/101
`
	if err := os.WriteFile(filepath.Join(dir, "go2rtc.yaml"), []byte(yaml), 0o644); err != nil {
		t.Fatal(err)
	}
	meta := `{"teras":{"brand":"EZVIZ","model":"CS-H8c","xaddr":"http://192.168.110.169/onvif/PTZ","ptz":true}}`
	if err := os.WriteFile(filepath.Join(dir, "cameras.meta.json"), []byte(meta), 0o644); err != nil {
		t.Fatal(err)
	}
	// Disable recording in API tests so tests never dial real cameras.
	if seed, err := store.Open(dir); err != nil {
		t.Fatal(err)
	} else {
		_ = seed.SaveSettings(domain.RecordingSettings{
			Enabled: true, Dir: filepath.Join(dir, "recordings"), MaxDays: 7, MaxGB: 30, SegmentMinutes: 1, Cameras: []string{},
		})
		_ = seed.Close()
	}
	srv, err := New(config.Config{Port: 0, DataDir: dir})
	if err != nil {
		t.Fatal(err)
	}
	ts := httptest.NewServer(srv.Handler())
	t.Cleanup(func() {
		ts.Close()
		_ = srv.Close()
	})
	return srv, ts, dir
}

func doReq(t *testing.T, method, url string, body any, headers map[string]string) (*http.Response, []byte) {
	t.Helper()
	var reader io.Reader
	if body != nil {
		b, _ := json.Marshal(body)
		reader = bytes.NewReader(b)
	}
	req, err := http.NewRequest(method, url, reader)
	if err != nil {
		t.Fatal(err)
	}
	if body != nil {
		req.Header.Set("Content-Type", "application/json")
	}
	for k, v := range headers {
		req.Header.Set(k, v)
	}
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	data, _ := io.ReadAll(res.Body)
	_ = res.Body.Close()
	return res, data
}

func decode(t *testing.T, data []byte) map[string]any {
	t.Helper()
	var m map[string]any
	if err := json.Unmarshal(data, &m); err != nil {
		t.Fatalf("bad json %q: %v", data, err)
	}
	return m
}

func TestAuthTunnelFlow(t *testing.T) {
	_, ts, _ := newTestServer(t)
	res, data := doReq(t, "GET", ts.URL+"/api/auth/status", nil, nil)
	status := decode(t, data)
	if res.StatusCode != 200 || status["authed"] != true || status["protected"] != false || status["setup"] != true {
		t.Fatalf("local status = %d %v", res.StatusCode, status)
	}
	cf := map[string]string{"CF-Connecting-IP": "1.2.3.4"}
	res, data = doReq(t, "GET", ts.URL+"/api/auth/status", nil, cf)
	status = decode(t, data)
	if status["authed"] != false || status["protected"] != true || status["canChangePassword"] != false {
		t.Fatalf("tunnel status = %v", status)
	}
	res, _ = doReq(t, "GET", ts.URL+"/api/meta", nil, cf)
	if res.StatusCode != 401 {
		t.Fatalf("tunnel unauthed meta = %d", res.StatusCode)
	}
	res, _ = doReq(t, "POST", ts.URL+"/api/auth/setup", map[string]any{"password": "rahasia1"}, cf)
	if res.StatusCode != 200 {
		t.Fatalf("setup = %d", res.StatusCode)
	}
	cookie := res.Header.Get("Set-Cookie")
	if !strings.HasPrefix(cookie, "sawang_session=") || !strings.Contains(cookie, "Secure") {
		t.Fatalf("setup cookie = %q", cookie)
	}
	token := strings.Split(strings.TrimPrefix(cookie, "sawang_session="), ";")[0]
	authHeaders := map[string]string{"CF-Connecting-IP": "1.2.3.4", "Cookie": "sawang_session=" + token}
	res, data = doReq(t, "GET", ts.URL+"/api/meta", nil, authHeaders)
	if res.StatusCode != 200 || !strings.Contains(string(data), "teras") {
		t.Fatalf("authed meta = %d %s", res.StatusCode, data)
	}
	res, _ = doReq(t, "POST", ts.URL+"/api/auth/login", map[string]any{"password": "salah"}, cf)
	if res.StatusCode != 401 {
		t.Fatalf("wrong login = %d", res.StatusCode)
	}
	res, _ = doReq(t, "POST", ts.URL+"/api/auth/login", map[string]any{"password": "rahasia1"}, cf)
	if res.StatusCode != 200 || !strings.Contains(res.Header.Get("Set-Cookie"), "Secure") {
		t.Fatalf("login = %d cookie=%q", res.StatusCode, res.Header.Get("Set-Cookie"))
	}
}

func TestRecordingEventsStreamSendsSSEHeadersAndInitialEvent(t *testing.T) {
	_, ts, _ := newTestServer(t)
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	req, err := http.NewRequestWithContext(ctx, "GET", ts.URL+"/api/recordings/events", nil)
	if err != nil {
		t.Fatal(err)
	}
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		t.Fatalf("events status = %d", res.StatusCode)
	}
	if ct := res.Header.Get("Content-Type"); ct != "text/event-stream" {
		t.Fatalf("events content-type = %q", ct)
	}
	line, err := bufio.NewReader(res.Body).ReadString('\n')
	if err != nil {
		t.Fatalf("initial SSE line: %v", err)
	}
	if !strings.HasPrefix(line, ": connected") {
		t.Fatalf("initial SSE line = %q", line)
	}
}

func TestStaticAndCamerasAndFS(t *testing.T) {
	_, ts, dir := newTestServer(t)
	res, data := doReq(t, "GET", ts.URL+"/", nil, map[string]string{"X-Forwarded-Proto": "https", "X-Forwarded-Host": "cam.example.com"})
	if res.StatusCode != 200 || !strings.Contains(string(data), `<div id="root">`) || strings.Contains(string(data), "__PUBLIC_URL__") {
		t.Fatalf("index = %d %s", res.StatusCode, data[:120])
	}
	if !strings.Contains(string(data), "https://cam.example.com/") {
		t.Fatal("public url not replaced")
	}
	res, _ = doReq(t, "GET", ts.URL+"/app.js", nil, nil)
	if res.StatusCode != 200 || !strings.HasPrefix(res.Header.Get("Content-Type"), "text/javascript") {
		t.Fatalf("app.js = %d %s", res.StatusCode, res.Header.Get("Content-Type"))
	}
	res, _ = doReq(t, "GET", ts.URL+"/sw.js", nil, nil)
	if res.Header.Get("Service-Worker-Allowed") != "/" {
		t.Fatalf("sw header = %q", res.Header.Get("Service-Worker-Allowed"))
	}
	res, data = doReq(t, "GET", ts.URL+"/api/streams", nil, nil)
	streams := decode(t, data)
	if res.StatusCode != 200 || streams["teras"] == nil || streams["teras_sub"] != nil {
		t.Fatalf("streams = %d %v", res.StatusCode, streams)
	}
	res, data = doReq(t, "GET", ts.URL+"/api/meta", nil, nil)
	meta := decode(t, data)
	if len(meta["ptz"].([]any)) != 1 || meta["ptz"].([]any)[0] != "teras" {
		t.Fatalf("meta = %v", meta)
	}
	res, data = doReq(t, "PATCH", ts.URL+"/api/cameras", map[string]any{
		"name": "teras", "newName": "belakang", "vendor": "ezviz", "serial": "E38485058",
	}, nil)
	if res.StatusCode != 200 {
		t.Fatalf("rename = %d %s", res.StatusCode, data)
	}
	cfgText, _ := os.ReadFile(filepath.Join(dir, "go2rtc.yaml"))
	if !strings.Contains(string(cfgText), "belakang:") || strings.Contains(string(cfgText), "teras:") || !strings.Contains(string(cfgText), "belakang_sub:") {
		t.Fatalf("config after rename:\n%s", cfgText)
	}
	res, data = doReq(t, "GET", ts.URL+"/api/streams", nil, nil)
	streams = decode(t, data)
	if streams["belakang"] == nil || streams["belakang_sub"] != nil {
		t.Fatalf("streams after rename = %v", streams)
	}
	res, data = doReq(t, "DELETE", ts.URL+"/api/cameras?name=belakang", nil, nil)
	if res.StatusCode != 200 {
		t.Fatalf("delete = %d %s", res.StatusCode, data)
	}
	res, data = doReq(t, "GET", ts.URL+"/api/streams", nil, nil)
	if len(decode(t, data)) != 0 {
		t.Fatalf("streams after delete = %s", data)
	}

	fsDir := filepath.Join(dir, "files")
	if err := os.MkdirAll(filepath.Join(fsDir, "child"), 0o755); err != nil {
		t.Fatal(err)
	}
	res, data = doReq(t, "GET", ts.URL+"/api/fs/dirs?path="+fsDir, nil, nil)
	listing := decode(t, data)
	if res.StatusCode != 200 || listing["path"] != fsDir {
		t.Fatalf("listDirs = %d %v", res.StatusCode, listing)
	}
	res, data = doReq(t, "POST", ts.URL+"/api/fs/mkdir", map[string]any{"parent": fsDir, "name": "baru"}, nil)
	if res.StatusCode != 200 || decode(t, data)["ok"] != true {
		t.Fatalf("mkdir = %d %s", res.StatusCode, data)
	}
	if _, err := os.Stat(filepath.Join(fsDir, "baru")); err != nil {
		t.Fatalf("mkdir missing: %v", err)
	}
}

func TestSettingsRecordingsFiles(t *testing.T) {
	_, ts, dir := newTestServer(t)
	recDir := filepath.Join(dir, "recordings")
	res, data := doReq(t, "GET", ts.URL+"/api/recordings/settings", nil, nil)
	if res.StatusCode != 200 {
		t.Fatalf("get settings = %d %s", res.StatusCode, data)
	}
	res, data = doReq(t, "PUT", ts.URL+"/api/recordings/settings", map[string]any{
		"dir": recDir, "maxDays": 7, "maxGB": 30, "segmentMinutes": 0,
	}, nil)
	if res.StatusCode != 400 || decode(t, data)["error"] != "Durasi rekaman harus 1–15 menit." {
		t.Fatalf("bad settings = %d %s", res.StatusCode, data)
	}
	res, data = doReq(t, "PUT", ts.URL+"/api/recordings/settings", map[string]any{
		"dir": recDir, "maxDays": 7, "maxGB": 30, "segmentMinutes": 1, "cameras": []any{"teras"},
	}, nil)
	if res.StatusCode != 200 || decode(t, data)["ok"] != true {
		t.Fatalf("put settings = %d %s", res.StatusCode, data)
	}
	if err := os.MkdirAll(filepath.Join(recDir, "2026-12-25"), 0o755); err != nil {
		t.Fatal(err)
	}
	content := []byte("0123456789abcdef")
	rel := filepath.Join("2026-12-25", "teras.mp4")
	if err := os.WriteFile(filepath.Join(recDir, rel), content, 0o644); err != nil {
		t.Fatal(err)
	}
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	start := time.Date(2026, 12, 25, 12, 0, 0, 0, time.Local).UnixMilli()
	if err := st.InsertSegment(store.SegmentInput{
		Camera: "teras", Dir: recDir, Path: rel, StartedAt: start, EndedAt: start + 60000, Bytes: int64(len(content)),
	}); err != nil {
		t.Fatal(err)
	}
	rows, err := st.ListSegments("teras", 0, start+86_400_000)
	if err != nil || len(rows) != 1 {
		t.Fatalf("rows = %v err=%v", rows, err)
	}
	id := rows[0].ID
	_ = st.Close()

	res, data = doReq(t, "GET", fmt.Sprintf("%s/api/recordings?camera=teras&from=%d&to=%d", ts.URL, start-3_600_000, start+3_600_000), nil, nil)
	decoded := decode(t, data)
	segs, _ := decoded["segments"].([]any)
	if res.StatusCode != 200 || len(segs) != 1 {
		t.Fatalf("list recordings = %d %s", res.StatusCode, data)
	}
	fileURL := ts.URL + "/api/recordings/file/" + strconvItoa(id) + ".mp4"
	req, _ := http.NewRequest("GET", fileURL, nil)
	req.Header.Set("Range", "bytes=0-3")
	res2, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	part, _ := io.ReadAll(res2.Body)
	_ = res2.Body.Close()
	if res2.StatusCode != 206 || string(part) != "0123" || res2.Header.Get("Content-Type") != "video/mp4" {
		t.Fatalf("range = %d %q %q", res2.StatusCode, part, res2.Header.Get("Content-Type"))
	}
	res, data = doReq(t, "GET", ts.URL+"/api/recordings/file?id="+strconvItoa(id)+"&dl=1", nil, nil)
	if res.StatusCode != 200 || !strings.Contains(res.Header.Get("Content-Disposition"), "teras-2026-12-25-12-00-00.mp4") {
		t.Fatalf("download = %d %q", res.StatusCode, res.Header.Get("Content-Disposition"))
	}
	res, _ = doReq(t, "GET", ts.URL+"/api/recordings/file/9999.mp4", nil, nil)
	if res.StatusCode != 404 {
		t.Fatalf("missing file = %d", res.StatusCode)
	}
}

func strconvItoa(n int64) string {
	b, _ := json.Marshal(n)
	return string(b)
}

func TestAddCameraViaFakeRTSP(t *testing.T) {
	_, ts, dir := newTestServer(t)
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	defer ln.Close()
	go func() {
		for {
			conn, err := ln.Accept()
			if err != nil {
				return
			}
			go func(c net.Conn) {
				defer c.Close()
				r := bufio.NewReader(c)
				for {
					line, err := r.ReadString('\n')
					if err != nil || strings.TrimSpace(line) == "" {
						break
					}
				}
				_, _ = c.Write([]byte("RTSP/1.0 200 OK\r\nCSeq: 1\r\nContent-Type: application/sdp\r\n\r\nv=0\r\n"))
			}(conn)
		}
	}()
	target := "rtsp://admin:pass@" + ln.Addr().String() + "/live"
	res, data := doReq(t, "POST", ts.URL+"/api/cameras/test", map[string]any{"name": "kamera1", "url": target}, nil)
	if res.StatusCode != 200 {
		t.Fatalf("test camera = %d %s", res.StatusCode, data)
	}
	testRes := decode(t, data)
	preview, _ := testRes["preview"].(string)
	if testRes["ok"] != true || !strings.HasPrefix(preview, "__test_") {
		t.Fatalf("test response = %v", testRes)
	}
	res, data = doReq(t, "POST", ts.URL+"/api/cameras", map[string]any{"name": "kamera1", "url": target, "preview": preview}, nil)
	if res.StatusCode != 200 || decode(t, data)["name"] != "kamera1" {
		t.Fatalf("add camera = %d %s", res.StatusCode, data)
	}
	cfgText, _ := os.ReadFile(filepath.Join(dir, "go2rtc.yaml"))
	if !strings.Contains(string(cfgText), "kamera1:") {
		t.Fatalf("camera not saved:\n%s", cfgText)
	}
	if _, err := os.Stat(filepath.Join(dir, "cameras.meta.json")); err != nil {
		t.Fatal(err)
	}
}

func TestCameraPreviewHLSLifecycle(t *testing.T) {
	_, ts, dir := newTestServer(t)
	fake := rtspfake.Start(t)
	fake.Release()

	res, data := doReq(t, "POST", ts.URL+"/api/cameras/test", map[string]any{"name": "kamera1", "url": fake.URL}, nil)
	if res.StatusCode != 200 {
		t.Fatalf("test camera = %d %s", res.StatusCode, data)
	}
	preview, _ := decode(t, data)["preview"].(string)
	if !strings.HasPrefix(preview, "__test_") {
		t.Fatalf("preview name = %q", preview)
	}
	cfgText, err := os.ReadFile(filepath.Join(dir, "go2rtc.yaml"))
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(cfgText), preview) {
		t.Fatalf("preview stream was written to go2rtc.yaml:\n%s", cfgText)
	}

	res, data = doReq(t, "GET", ts.URL+"/api/stream.m3u8?src="+preview, nil, nil)
	if res.StatusCode != 200 {
		t.Fatalf("preview playlist = %d %s", res.StatusCode, data)
	}
	playlist := string(data)
	if !strings.Contains(playlist, "#EXTM3U") || !strings.Contains(playlist, "/api/stream-seg.m4s?src="+preview+"&seq=") {
		t.Fatalf("preview playlist is not a media playlist:\n%s", playlist)
	}
	segmentPath := ""
	for line := range strings.Lines(playlist) {
		line = strings.TrimSpace(line)
		if strings.HasPrefix(line, "/api/stream-seg.m4s?") {
			segmentPath = line
			break
		}
	}
	if segmentPath == "" {
		t.Fatalf("preview playlist has no segment:\n%s", playlist)
	}
	res, data = doReq(t, "GET", ts.URL+"/api/stream-init.mp4?src="+preview, nil, nil)
	if res.StatusCode != 200 || !bytes.Contains(data, []byte("moov")) {
		t.Fatalf("preview init = %d bytes=%d", res.StatusCode, len(data))
	}
	res, data = doReq(t, "GET", ts.URL+segmentPath, nil, nil)
	if res.StatusCode != 200 || !bytes.Contains(data, []byte("moof")) || !bytes.Contains(data, []byte("mdat")) {
		t.Fatalf("preview segment = %d bytes=%d", res.StatusCode, len(data))
	}

	res, data = doReq(t, "DELETE", ts.URL+"/api/cameras/test?name="+preview, nil, nil)
	if res.StatusCode != 200 {
		t.Fatalf("delete preview = %d %s", res.StatusCode, data)
	}
	res, data = doReq(t, "GET", ts.URL+"/api/stream-init.mp4?src="+preview, nil, nil)
	if res.StatusCode != 404 {
		t.Fatalf("deleted preview init = %d %s", res.StatusCode, data)
	}
}

func TestHealthVersionAndSecurityHeaders(t *testing.T) {
	_, ts, _ := newTestServer(t)
	for _, target := range []string{"/api/health", "/api/version", "/", "/api/meta"} {
		res, data := doReq(t, "GET", ts.URL+target, nil, nil)
		if res.Header.Get("X-Content-Type-Options") != "nosniff" ||
			res.Header.Get("X-Frame-Options") != "SAMEORIGIN" ||
			res.Header.Get("Referrer-Policy") != "same-origin" {
			t.Fatalf("%s missing security headers: %v", target, res.Header)
		}
		if target == "/api/health" && decode(t, data)["ok"] != true {
			t.Fatalf("health = %d %s", res.StatusCode, data)
		}
		if target == "/api/version" && decode(t, data)["version"] != Version {
			t.Fatalf("version = %d %s", res.StatusCode, data)
		}
	}
	// Health/version stay reachable through the tunnel without a session.
	cf := map[string]string{"CF-Connecting-IP": "1.2.3.4"}
	res, data := doReq(t, "GET", ts.URL+"/api/health", nil, cf)
	if res.StatusCode != 200 || decode(t, data)["ok"] != true {
		t.Fatalf("tunnel health = %d %s", res.StatusCode, data)
	}
}

// Seed a legacy Bun-style argon2id hash (m=65536,t=2,p=1) and prove end-to-end
// login verifies it, plus rate limiting locks out repeated failures per IP.
func TestLoginLegacyHashAndRateLimit(t *testing.T) {
	srv, ts, _ := newTestServer(t)
	salt := []byte("0123456789abcdef0123456789abcdef")
	key := argon2.IDKey([]byte("rahasia1"), salt, 2, 65536, 1, 32)
	legacy := "$argon2id$v=19$m=65536,t=2,p=1$" +
		base64.RawStdEncoding.EncodeToString(salt) + "$" +
		base64.RawStdEncoding.EncodeToString(key)
	if err := srv.store.SetSetting("auth_password_hash", legacy); err != nil {
		t.Fatal(err)
	}
	ipA := map[string]string{"CF-Connecting-IP": "10.0.0.1"}
	ipB := map[string]string{"CF-Connecting-IP": "10.0.0.2"}

	// Four failures then a success: success must clear the counter.
	for i := 0; i < 4; i++ {
		res, _ := doReq(t, "POST", ts.URL+"/api/auth/login", map[string]any{"password": "salah"}, ipA)
		if res.StatusCode != 401 {
			t.Fatalf("failure %d = %d", i, res.StatusCode)
		}
	}
	res, _ := doReq(t, "POST", ts.URL+"/api/auth/login", map[string]any{"password": "rahasia1"}, ipA)
	if res.StatusCode != 200 {
		t.Fatalf("legacy hash login = %d", res.StatusCode)
	}
	// Counter cleared: four more failures are still 401, the fifth trips the limit.
	for i := 0; i < 5; i++ {
		res, _ := doReq(t, "POST", ts.URL+"/api/auth/login", map[string]any{"password": "salah"}, ipA)
		if res.StatusCode != 401 {
			t.Fatalf("post-clear failure %d = %d", i, res.StatusCode)
		}
	}
	res, data := doReq(t, "POST", ts.URL+"/api/auth/login", map[string]any{"password": "salah"}, ipA)
	if res.StatusCode != 429 || decode(t, data)["error"] != rateLimitedMessage {
		t.Fatalf("limited = %d %s", res.StatusCode, data)
	}
	// Even the correct password is rejected while limited.
	res, _ = doReq(t, "POST", ts.URL+"/api/auth/login", map[string]any{"password": "rahasia1"}, ipA)
	if res.StatusCode != 429 {
		t.Fatalf("limited correct = %d", res.StatusCode)
	}
	// A different client IP is not affected.
	res, _ = doReq(t, "POST", ts.URL+"/api/auth/login", map[string]any{"password": "rahasia1"}, ipB)
	if res.StatusCode != 200 {
		t.Fatalf("other IP login = %d", res.StatusCode)
	}
}

func TestResolveSrcTunnelSubStream(t *testing.T) {
	srv, _, _ := newTestServer(t)
	if got := srv.resolveSrc(true, false, "teras"); got != "teras" {
		t.Fatalf("no sub stream: %q", got)
	}
	if err := srv.repo.PutStream("teras_sub", "rtsp://admin:pass@192.168.110.169/Streaming/Channels/102"); err != nil {
		t.Fatal(err)
	}
	if got := srv.resolveSrc(true, false, "teras"); got != "teras_sub" {
		t.Fatalf("tunnel sub = %q", got)
	}
	if got := srv.resolveSrc(false, false, "teras"); got != "teras" {
		t.Fatalf("local must stay on main stream: %q", got)
	}
	if got := srv.resolveSrc(false, true, "teras"); got != "teras_sub" {
		t.Fatalf("low quality = %q", got)
	}
	if got := srv.resolveSrc(true, true, "teras_sub"); got != "teras_sub" {
		t.Fatalf("already sub: %q", got)
	}
	if got := srv.resolveSrc(true, false, "tidakada"); got != "tidakada" {
		t.Fatalf("unknown camera: %q", got)
	}
}

func TestTunnelUserCanManageRecordingFolder(t *testing.T) {
	_, ts, dir := newTestServer(t)
	cf := map[string]string{"CF-Connecting-IP": "1.2.3.4"}
	for _, path := range []string{"/api/fs/dirs", "/api/recordings/usage"} {
		if res, _ := doReq(t, "GET", ts.URL+path, nil, cf); res.StatusCode != 401 {
			t.Fatalf("%s without login = %d, want 401", path, res.StatusCode)
		}
	}
	res, _ := doReq(t, "POST", ts.URL+"/api/auth/setup", map[string]any{"password": "rahasia1"}, cf)
	cf["Cookie"] = strings.SplitN(res.Header.Get("Set-Cookie"), ";", 2)[0]
	if res, data := doReq(t, "POST", ts.URL+"/api/fs/mkdir", map[string]any{"parent": dir, "name": "usb"}, cf); res.StatusCode != 200 {
		t.Fatalf("mkdir = %d %s", res.StatusCode, data)
	}
	if res, data := doReq(t, "GET", ts.URL+"/api/fs/dirs?path="+dir, nil, cf); res.StatusCode != 200 || !strings.Contains(string(data), `"name":"usb"`) {
		t.Fatalf("dirs = %d %s", res.StatusCode, data)
	}
	next := map[string]any{"dir": filepath.Join(dir, "usb"), "maxDays": 14, "maxGB": 100, "segmentMinutes": 5, "cameras": []any{}}
	if res, data := doReq(t, "PUT", ts.URL+"/api/recordings/settings", next, cf); res.StatusCode != 200 {
		t.Fatalf("settings = %d %s", res.StatusCode, data)
	}
	_, data := doReq(t, "GET", ts.URL+"/api/recordings/settings", nil, cf)
	if got := decode(t, data); got["dir"] != next["dir"] || got["maxGB"] != 100.0 || got["maxDays"] != 14.0 {
		t.Fatalf("saved settings = %v", got)
	}
	_, data = doReq(t, "GET", ts.URL+"/api/recordings/usage", nil, cf)
	if got := decode(t, data); got["limitBytes"] != 100e9 || got["folderOk"] != true {
		t.Fatalf("usage = %v", got)
	}
}

func TestAdbCannotBeOpenedFromOutside(t *testing.T) {
	_, ts, _ := newTestServer(t)
	cf := map[string]string{"CF-Connecting-IP": "1.2.3.4"}
	res, _ := doReq(t, "POST", ts.URL+"/api/auth/setup", map[string]any{"password": "rahasia1"}, cf)
	cf["Cookie"] = strings.SplitN(res.Header.Get("Set-Cookie"), ";", 2)[0]
	if res, _ := doReq(t, "POST", ts.URL+"/api/adb/open", nil, cf); res.StatusCode != 403 {
		t.Fatalf("tunnel = %d, want 403", res.StatusCode)
	}
	if res, _ := doReq(t, "POST", ts.URL+"/api/adb/open", nil, map[string]string{"Origin": "https://evil.example"}); res.StatusCode != 403 {
		t.Fatalf("other website = %d, want 403", res.StatusCode)
	}
	if res, _ := doReq(t, "POST", ts.URL+"/api/adb/open", nil, map[string]string{"Origin": ts.URL}); res.StatusCode != 503 {
		t.Fatalf("own page without the app = %d, want 503", res.StatusCode)
	}
}

func TestOtherWebsitesAreRefused(t *testing.T) {
	_, ts, _ := newTestServer(t)
	reset := map[string]any{"password": "jahat123", "reset": true}
	for _, origin := range []string{"https://evil.example", "null", "http://x" + strings.TrimPrefix(ts.URL, "http://")} {
		h := map[string]string{"Origin": origin}
		for _, c := range []struct{ method, path string }{
			{"GET", "/api/streams"}, {"GET", "/api/ws?src=teras"}, {"GET", "/api/stream.m3u8?src=teras"}, {"POST", "/api/auth/password"},
		} {
			if res, _ := doReq(t, c.method, ts.URL+c.path, reset, h); res.StatusCode != 403 {
				t.Errorf("%s %s from %q = %d, want 403", c.method, c.path, origin, res.StatusCode)
			}
		}
	}
	if res, _ := doReq(t, "GET", ts.URL+"/api/auth/status", nil, map[string]string{"Origin": "https://evil.example"}); res.StatusCode != 403 {
		t.Errorf("status = %d, want 403", res.StatusCode)
	}
	for _, h := range []map[string]string{nil, {"Origin": ts.URL}, {"Origin": "https://cam.example.com", "X-Forwarded-Host": "cam.example.com"}} {
		if res, _ := doReq(t, "GET", ts.URL+"/api/streams", nil, h); res.StatusCode != 200 {
			t.Errorf("own page %v = %d, want 200", h, res.StatusCode)
		}
	}
}
