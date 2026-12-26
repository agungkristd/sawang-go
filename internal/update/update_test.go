package update

import (
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

type assets map[string]string

func (a assets) RoundTrip(r *http.Request) (*http.Response, error) {
	body, ok := a[filepath.Base(r.URL.Path)]
	status := 200
	if !ok {
		status = 404
	}
	return &http.Response{StatusCode: status, ContentLength: int64(len(body)), Body: io.NopCloser(strings.NewReader(body))}, nil
}

func newFake(t *testing.T, a assets) (*Service, string) {
	t.Helper()
	// The parent directory does not exist yet, as on a freshly deployed device.
	target := filepath.Join(t.TempDir(), "bin", "sawang")
	s := New("v0.1", target, func() {})
	s.client = &http.Client{Transport: a}
	s.download = &http.Client{Transport: a}
	return s, target
}

func TestApplyInstallsVerifiedBinaryAtTarget(t *testing.T) {
	// Not an executable, so the final re-exec fails and the test process survives.
	payload := "new binary"
	s, target := newFake(t, assets{
		assetName():             payload,
		assetName() + ".sha256": fmt.Sprintf("%x  %s", sha256.Sum256([]byte(payload)), assetName()),
	})
	stopped := make(chan struct{})
	s.beforeRestart = func() { close(stopped) }
	s.apply()
	select {
	case <-stopped: // recordings are closed before the process is replaced
	case <-time.After(5 * time.Second):
		t.Fatal("restarted without closing the recordings")
	}
	got, err := os.ReadFile(target)
	if err != nil || string(got) != payload {
		t.Fatalf("installed = %q, %v; want %q", got, err, payload)
	}
	if st := s.Status(); st.Progress != int64(len(payload)) || st.Total != int64(len(payload)) {
		t.Fatalf("progress = %d/%d, want %d/%d", st.Progress, st.Total, len(payload), len(payload))
	}
}

func TestApplyRejectsChecksumMismatch(t *testing.T) {
	s, target := newFake(t, assets{
		assetName():             "tampered",
		assetName() + ".sha256": fmt.Sprintf("%x  %s", sha256.Sum256([]byte("original")), assetName()),
	})
	s.apply()
	if s.Status().State != "error" {
		t.Fatalf("state = %q, want error", s.Status().State)
	}
	for _, p := range []string{target, target + ".new"} {
		if _, err := os.Stat(p); !os.IsNotExist(err) {
			t.Fatalf("%s must not exist after a rejected download", p)
		}
	}
}
