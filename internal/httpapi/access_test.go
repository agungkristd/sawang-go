package httpapi

import (
	"net/http"
	"testing"
)

func TestIsLocalHost(t *testing.T) {
	allowed := parseAllowedHosts(" https://Cam.Example.com/ , kamera.rumahku.id:8443,")
	for host, want := range map[string]bool{
		"": true, "192.168.1.5": true, "192.168.1.5:8090": true, "[::1]:8080": true, "[fe80::1]": true,
		"localhost:8080": true, "homeserver:8181": true, "sawang.local": true, "Sawang.LAN:80": true, "nas.home.arpa": true,
		"cam.example.com": true, "kamera.rumahku.id": true,
		"evil.example": false, "evil.example:8090": false, "evil.example.": false, "192.168.1.5.evil.example": false,
		"local.evil.example": false, "evillocal.com": false, "sub.cam.example.com": false,
	} {
		if got := isLocalHost(host, allowed); got != want {
			t.Errorf("isLocalHost(%q) = %v, want %v", host, got, want)
		}
	}
}

func TestReboundDomainIsRefused(t *testing.T) {
	_, ts, _ := newTestServer(t)
	get := func(host, cfIP string) int {
		req, err := http.NewRequest("GET", ts.URL+"/api/streams", nil)
		if err != nil {
			t.Fatal(err)
		}
		req.Host = host
		req.Header.Set("Origin", "http://"+host)
		if cfIP != "" {
			req.Header.Set("CF-Connecting-IP", cfIP)
		}
		res, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		_ = res.Body.Close()
		return res.StatusCode
	}
	if got := get("evil.example:8090", ""); got != 403 {
		t.Errorf("rebound domain = %d, want 403", got)
	}
	if got := get("192.168.1.5:8090", ""); got != 200 {
		t.Errorf("local address = %d, want 200", got)
	}
	// The tunnel uses a public domain and asks for a login instead.
	if got := get("cam.example.com", "1.2.3.4"); got != 401 {
		t.Errorf("tunnel = %d, want 401", got)
	}
}
