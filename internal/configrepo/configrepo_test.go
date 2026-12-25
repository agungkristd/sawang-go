package configrepo

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func testDir(t *testing.T) string {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "configrepo-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	return dir
}

func TestStreamsEditPreservesOtherSections(t *testing.T) {
	dir := testDir(t)
	repo := New(dir)
	if err := repo.EnsureDefault(); err != nil {
		t.Fatal(err)
	}
	url1 := "rtsp://ad%40min:p%3Aass@192.168.110.170:554/live/ch0"
	if err := repo.PutStream("teras", url1); err != nil {
		t.Fatal(err)
	}
	if err := repo.PutStream("teras_sub", "rtsp://ad%40min:p%3Aass@192.168.110.170:554/live/ch1"); err != nil {
		t.Fatal(err)
	}
	data, _ := os.ReadFile(repo.Path())
	text := string(data)
	if !strings.Contains(text, "api:") || !strings.Contains(text, "127.0.0.1:1984") || !strings.Contains(text, "webrtc:") {
		t.Fatalf("other sections lost:\n%s", text)
	}
	streams, order, err := repo.Streams()
	if err != nil {
		t.Fatal(err)
	}
	if len(order) != 2 || order[0] != "teras" || streams["teras"][0] != url1 {
		t.Fatalf("streams=%v order=%v", streams, order)
	}
	if src := repo.Sources("teras"); len(src) != 1 || src[0] != url1 {
		t.Fatalf("sources = %v", src)
	}
	host, user, pass, ok := repo.CameraCreds("teras")
	if !ok || host != "192.168.110.170" || user != "ad@min" || pass != "p:ass" {
		t.Fatalf("creds = host=%q user=%q pass=%q ok=%v", host, user, pass, ok)
	}
	if err := repo.DeleteStream("teras_sub"); err != nil {
		t.Fatal(err)
	}
	var after string
	afterBytes, _ := os.ReadFile(repo.Path())
	after = string(afterBytes)
	if strings.Contains(after, "teras_sub") || !strings.Contains(after, "teras:") {
		t.Fatalf("delete wrong:\n%s", after)
	}
}

func TestStreamsParsesExistingFile(t *testing.T) {
	dir := testDir(t)
	repo := New(dir)
	yaml := `api:
  listen: "127.0.0.1:1984"
streams:
  tengah:
    - "rtsp://admin:pass@192.168.110.170:554/h264Preview_01_main"
  teras:
    - rtsp://admin:pass@192.168.110.169/Streaming/Channels/101

log:
  level: info
`
	if err := os.WriteFile(repo.Path(), []byte(yaml), 0o644); err != nil {
		t.Fatal(err)
	}
	streams, order, err := repo.Streams()
	if err != nil {
		t.Fatal(err)
	}
	if len(order) != 2 || streams["tengah"][0] != "rtsp://admin:pass@192.168.110.170:554/h264Preview_01_main" {
		t.Fatalf("parsed = %v order=%v", streams, order)
	}
	if err := repo.PutStream("baru", "rtsp://x/y"); err != nil {
		t.Fatal(err)
	}
	data, _ := os.ReadFile(repo.Path())
	if !strings.Contains(string(data), "log:") || !strings.Contains(string(data), "  baru:") {
		t.Fatalf("write lost suffix or stream:\n%s", data)
	}
}
