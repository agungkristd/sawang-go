// Package update implements self-update checks and application for single-binary
// deployments (the STB). Releases are rolling assets on the GitHub "latest" tag:
// version.txt holds the commit sha the binary was built from, the binary asset is
// verified against its .sha256 sidecar before the swap.
package update

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"os"
	"runtime"
	"strings"
	"sync"
	"syscall"
	"time"
)

const repo = "agungkristd/sawang-go"
const tag = "latest"

func assetURL(name string) string {
	return "https://github.com/" + repo + "/releases/download/" + tag + "/" + name
}

// assetName mirrors scripts/build-release.sh naming for the supported target.
func assetName() string {
	if runtime.GOARCH == "arm" {
		return "sawang-linux-armv7"
	}
	return "sawang-linux-" + runtime.GOARCH
}

type Status struct {
	Supported       bool   `json:"supported"`
	Current         string `json:"current"`
	Latest          string `json:"latest"`
	UpdateAvailable bool   `json:"updateAvailable"`
	State           string `json:"state"` // idle, downloading, verifying, restarting, error
	Error           string `json:"error,omitempty"`
	CheckedAt       int64  `json:"checkedAt,omitempty"`
}

type Service struct {
	mu        sync.Mutex
	buildSHA  string
	supported bool
	latest    string
	available bool
	checkedAt int64
	state     string
	err       string
	applying  bool
	client    *http.Client
}

func New(buildSHA string) *Service {
	// Only linux binaries are published; arm (v7) is the STB target.
	supported := runtime.GOOS == "linux" && (runtime.GOARCH == "arm" || runtime.GOARCH == "arm64" || runtime.GOARCH == "amd64")
	return &Service{
		buildSHA:  buildSHA,
		supported: supported,
		state:     "idle",
		client:    &http.Client{Timeout: 30 * time.Second},
	}
}

func (s *Service) Status() Status {
	s.mu.Lock()
	defer s.mu.Unlock()
	return Status{
		Supported:       s.supported,
		Current:         s.buildSHA,
		Latest:          s.latest,
		UpdateAvailable: s.available,
		State:           s.state,
		Error:           s.err,
		CheckedAt:       s.checkedAt,
	}
}

func (s *Service) setErr(err error) {
	s.mu.Lock()
	s.state = "error"
	s.err = err.Error()
	s.applying = false
	s.mu.Unlock()
}

// Check downloads version.txt and records whether the published sha differs
// from the running build.
func (s *Service) Check() error {
	if !s.supported {
		return fmt.Errorf("pembaruan mandiri tidak didukung di platform ini")
	}
	res, err := s.client.Get(assetURL("version.txt"))
	if err != nil {
		return fmt.Errorf("gagal menghubungi server rilis")
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return fmt.Errorf("rilis belum tersedia (HTTP %d)", res.StatusCode)
	}
	body, err := io.ReadAll(io.LimitReader(res.Body, 256))
	if err != nil {
		return fmt.Errorf("gagal membaca info versi")
	}
	latest := strings.TrimSpace(string(body))
	if latest == "" {
		return fmt.Errorf("info versi kosong")
	}
	s.mu.Lock()
	s.latest = latest
	s.available = latest != s.buildSHA
	s.checkedAt = time.Now().Unix()
	s.mu.Unlock()
	return nil
}

// Apply downloads the published binary, verifies its sha256, swaps it over the
// running executable and re-execs. It runs asynchronously; poll Status.
func (s *Service) Apply() {
	s.mu.Lock()
	if s.applying || !s.supported {
		s.mu.Unlock()
		return
	}
	s.applying = true
	s.state = "downloading"
	s.err = ""
	s.mu.Unlock()
	go s.apply()
}

func (s *Service) apply() {
	exe, err := os.Executable()
	if err != nil {
		s.setErr(fmt.Errorf("lokasi binary tidak diketahui"))
		return
	}
	// Resolve symlinks so the rename lands on the real file.
	if resolved, err := os.Readlink(exe); err == nil && strings.HasPrefix(resolved, "/") {
		exe = resolved
	}
	tmp := exe + ".new"
	defer os.Remove(tmp)

	dl, err := s.client.Get(assetURL(assetName()))
	if err != nil || dl.StatusCode != 200 {
		if dl != nil {
			dl.Body.Close()
		}
		s.setErr(fmt.Errorf("gagal mengunduh binary"))
		return
	}
	f, err := os.OpenFile(tmp, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o755)
	if err != nil {
		dl.Body.Close()
		s.setErr(fmt.Errorf("tidak bisa menulis file sementara"))
		return
	}
	h := sha256.New()
	_, copyErr := io.Copy(io.MultiWriter(f, h), dl.Body)
	dl.Body.Close()
	closeErr := f.Close()
	if copyErr != nil || closeErr != nil {
		s.setErr(fmt.Errorf("unduhan tidak lengkap"))
		return
	}

	s.mu.Lock()
	s.state = "verifying"
	s.mu.Unlock()
	want, err := s.fetchSHA256()
	if err != nil {
		s.setErr(err)
		return
	}
	if hex.EncodeToString(h.Sum(nil)) != want {
		s.setErr(fmt.Errorf("checksum binary tidak cocok"))
		return
	}

	if err := os.Rename(tmp, exe); err != nil {
		s.setErr(fmt.Errorf("gagal mengganti binary"))
		return
	}
	s.mu.Lock()
	s.state = "restarting"
	s.mu.Unlock()
	go func() {
		// Let the HTTP response reach the client before the process is replaced.
		time.Sleep(500 * time.Millisecond)
		if err := syscall.Exec(exe, os.Args, os.Environ()); err != nil {
			s.setErr(fmt.Errorf("gagal memulai ulang proses"))
		}
	}()
}

func (s *Service) fetchSHA256() (string, error) {
	res, err := s.client.Get(assetURL(assetName() + ".sha256"))
	if err != nil || res.StatusCode != 200 {
		if res != nil {
			res.Body.Close()
		}
		return "", fmt.Errorf("gagal mengunduh checksum")
	}
	defer res.Body.Close()
	body, err := io.ReadAll(io.LimitReader(res.Body, 256))
	if err != nil {
		return "", fmt.Errorf("gagal membaca checksum")
	}
	// sha256sum format: "<hex>  <name>".
	fields := strings.Fields(string(body))
	if len(fields) == 0 || len(fields[0]) != 64 {
		return "", fmt.Errorf("format checksum tidak valid")
	}
	return fields[0], nil
}

// StartAuto checks once shortly after boot and then daily, so the UI can badge
// available updates without the user opening the update page.
func (s *Service) StartAuto() {
	if !s.supported {
		return
	}
	go func() {
		time.Sleep(30 * time.Second)
		for {
			_ = s.Check()
			time.Sleep(24 * time.Hour)
		}
	}()
}
