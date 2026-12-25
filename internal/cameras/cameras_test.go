package cameras

import (
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"sawang/internal/configrepo"
	"sawang/internal/store"
)

func testDataDir(t *testing.T) string {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "cameras-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	return dir
}

func TestCameraProbesDoNotSerializeBehindGlobalLock(t *testing.T) {
	dir := testDataDir(t)
	repo := configrepo.New(dir)
	if err := repo.EnsureDefault(); err != nil {
		t.Fatal(err)
	}
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()

	svc := New(repo, st)
	started := make(chan string, 2)
	release := make(chan struct{})
	svc.Probe = func(target string) error {
		started <- target
		<-release
		return nil
	}
	var wg sync.WaitGroup
	errs := make(chan error, 2)
	for _, name := range []string{"satu", "dua"} {
		wg.Add(1)
		go func(name string) {
			defer wg.Done()
			_, err := svc.TestCamera(map[string]any{"name": name, "url": "rtsp://127.0.0.1/" + name})
			errs <- err
		}(name)
	}
	<-started
	select {
	case <-started:
	case <-time.After(100 * time.Millisecond):
		close(release)
		wg.Wait()
		t.Fatal("second probe did not start while first probe was blocked")
	}
	close(release)
	wg.Wait()
	close(errs)
	for err := range errs {
		if err != nil {
			t.Fatal(err)
		}
	}
}

func TestPreviewURLLifecycle(t *testing.T) {
	dir := testDataDir(t)
	repo := configrepo.New(dir)
	if err := repo.EnsureDefault(); err != nil {
		t.Fatal(err)
	}
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()

	svc := New(repo, st)
	svc.Probe = func(string) error { return nil }
	target := "rtsp://127.0.0.1:554/live"
	res, err := svc.TestCamera(map[string]any{"name": "kamera1", "url": target})
	if err != nil {
		t.Fatal(err)
	}
	if got := svc.PreviewURL(res.Preview); got != target {
		t.Fatalf("PreviewURL(%q) = %q, want %q", res.Preview, got, target)
	}
	cfgText, err := os.ReadFile(repo.Path())
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(cfgText), res.Preview) {
		t.Fatalf("preview stream was written to go2rtc.yaml:\n%s", cfgText)
	}
	if err := svc.DeletePreview(res.Preview); err != nil {
		t.Fatal(err)
	}
	if got := svc.PreviewURL(res.Preview); got != "" {
		t.Fatalf("deleted PreviewURL = %q, want empty", got)
	}
}
