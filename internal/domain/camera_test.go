package domain

import (
	"slices"
	"strings"
	"testing"

	"sawang/internal/config"
)

func TestCandidatePathsIncludeV380(t *testing.T) {
	for _, p := range []string{"/live/ch00_1", "/live/ch00_0", "/live/ch0"} {
		if !slices.Contains(config.Candidates, p) {
			t.Fatalf("missing candidate %q", p)
		}
	}
}

func TestValidateCameraAcceptedForms(t *testing.T) {
	v, err := ValidateCamera(map[string]any{"name": "teras", "ip": "192.168.110.170", "user": "admin", "pass": "rahasia"})
	if err != nil {
		t.Fatal(err)
	}
	if v.Mode != "probe" || v.Port != 554 {
		t.Fatalf("got mode=%q port=%d", v.Mode, v.Port)
	}
	v, err = ValidateCamera(map[string]any{"name": "garasi", "url": "rtsp://192.168.110.20:554/stream1", "user": "a", "pass": "b"})
	if err != nil || v.Mode != "url" {
		t.Fatalf("url mode: %v %+v", err, v)
	}
	v, err = ValidateCamera(map[string]any{"name": "depan", "xaddr": "http://192.168.110.169/onvif/device_service", "user": "admin", "pass": "x"})
	if err != nil || v.Mode != "onvif" || v.IP != "192.168.110.169" {
		t.Fatalf("onvif mode: %v %+v", err, v)
	}
	if _, err := ValidateCamera(map[string]any{"name": "cam1", "ip": "192.168.110.169", "port": 70000.0}); err == nil {
		t.Fatal("port 70000 should fail")
	}
	if _, err := ValidateCamera(map[string]any{"name": "cam1", "ip": "192.168.110.169", "pass": "b\nc"}); err == nil {
		t.Fatal("newline in password should fail")
	}
	if _, err := ValidateCamera(map[string]any{"name": "cam1", "ip": "192.168.110.169", "path": "live/ch0"}); err == nil {
		t.Fatal("relative path should fail")
	}
	if _, err := ValidateCamera(map[string]any{"name": "cam1", "ip": "192.168.110.169", "path": "/live/ch0"}); err != nil {
		t.Fatal(err)
	}
}

func TestRtspURLAndCreds(t *testing.T) {
	c, err := ValidateCamera(map[string]any{
		"name": "cam1", "ip": "192.168.110.169", "port": 8554.0,
		"user": "ad@min", "pass": "p:a/ss", "path": "/live/ch0",
	})
	if err != nil {
		t.Fatal(err)
	}
	if got := RtspURL(c, "/live/ch0"); got != "rtsp://ad%40min:p%3Aa%2Fss@192.168.110.169:8554/live/ch0" {
		t.Fatalf("rtspUrl = %q", got)
	}
	if got := MaskURL("rtsp://admin:secret@192.168.110.170:554/x"); got != "rtsp://***@192.168.110.170:554/x" {
		t.Fatalf("maskUrl = %q", got)
	}
	if got := MaskURL("http://12345678:secret@127.0.0.1:1986/v380/192.168.110.121"); got != "http://***@127.0.0.1:1986/v380/192.168.110.121" {
		t.Fatalf("maskUrl v380 = %q", got)
	}
	if got := MaskURL("rtsp://192.168.110.170:554/x"); got != "rtsp://192.168.110.170:554/x" {
		t.Fatalf("maskUrl plain = %q", got)
	}
	if got := WithCreds("rtsp://192.168.110.169:554/a", "admin", "p@ss"); got != "rtsp://admin:p%40ss@192.168.110.169:554/a" {
		t.Fatalf("withCreds = %q", got)
	}
	if got := WithCreds("rtsp://u:p@192.168.110.169:554/a", "admin", "x"); got != "rtsp://u:p@192.168.110.169:554/a" {
		t.Fatalf("withCreds existing = %q", got)
	}
}

func TestStreamErrorMapping(t *testing.T) {
	if got := StreamError("streams: wrong user/pass"); got != "Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit." {
		t.Fatalf("auth = %q", got)
	}
	if got := StreamError("dial tcp 192.168.110.9:554: i/o timeout"); got != "Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan." {
		t.Fatalf("network = %q", got)
	}
	if got := StreamError("streams: custom failure"); !strings.Contains(got, "custom failure") {
		t.Fatalf("fallback = %q", got)
	}
}

func TestVendorSerialRules(t *testing.T) {
	v, err := ValidateCamera(map[string]any{"name": "cam1", "ip": "192.168.110.170", "vendor": "ezviz"})
	if err != nil || v.Vendor != "ezviz" || v.Serial != "" {
		t.Fatalf("vendor optional: %v %+v", err, v)
	}
	if _, err := ValidateCamera(map[string]any{"name": "cam1", "ip": "192.168.110.170", "vendor": "ezviz", "serial": "!!"}); err == nil || err.Error() != "Nomor seri tidak valid." {
		t.Fatalf("bad serial = %v", err)
	}
	if _, err := ValidateCamera(map[string]any{"name": "cam1", "ip": "192.168.110.170", "serial": "E38485058"}); err == nil || err.Error() != "Pilih merek kamera kalau ingin mengisi nomor seri." {
		t.Fatalf("serial without vendor = %v", err)
	}
	v, err = ValidateCamera(map[string]any{"name": "cam1", "ip": "192.168.110.170", "vendor": "ezviz", "serial": "E38485058"})
	if err != nil || v.Serial != "E38485058" {
		t.Fatalf("serial ok: %v %+v", err, v)
	}
}
