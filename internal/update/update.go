// Package update implements self-update checks and application for single-binary
// deployments (the STB). It reads the assets of the newest GitHub release:
// version.txt holds the release tag (v0.x), and the binary asset is verified
// against its .sha256 sidecar before the swap.
package update

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"syscall"
	"time"
)

const repo = "agungkristd/sawang-go"

func assetURL(name string) string {
	return "https://github.com/" + repo + "/releases/latest/download/" + name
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
	Progress        int64  `json:"progress,omitempty"` // bytes downloaded
	Total           int64  `json:"total,omitempty"`    // total bytes (Content-Length)
}

type Service struct {
	mu            sync.Mutex
	version       string
	supported     bool
	latest        string
	available     bool
	checkedAt     int64
	state         string
	err           string
	applying      bool
	progress      int64  // bytes downloaded
	total         int64  // total bytes (Content-Length)
	target        string // where the downloaded binary is installed and started from
	beforeRestart func()
	client        *http.Client
	download      *http.Client // longer deadline: the binary is ~13 MB
}

// New takes target separately from the running executable: on the STB the app
// user cannot write next to the binary it was deployed as.
// beforeRestart runs right before the new version replaces this process.
func New(version, target string, beforeRestart func()) *Service {
	// Only linux binaries are published; arm (v7) is the STB target.
	supported := runtime.GOOS == "linux" && (runtime.GOARCH == "arm" || runtime.GOARCH == "arm64" || runtime.GOARCH == "amd64")
	return &Service{
		version:       version,
		target:        target,
		beforeRestart: beforeRestart,
		supported:     supported,
		state:         "idle",
		client:        &http.Client{Timeout: 30 * time.Second},
		download:      &http.Client{Timeout: 10 * time.Minute},
	}
}

func (s *Service) Status() Status {
	s.mu.Lock()
	defer s.mu.Unlock()
	return Status{
		Supported:       s.supported,
		Current:         s.version,
		Latest:          s.latest,
		UpdateAvailable: s.available,
		State:           s.state,
		Error:           s.err,
		CheckedAt:       s.checkedAt,
		Progress:        s.progress,
		Total:           s.total,
	}
}

func (s *Service) setErr(err error) {
	s.mu.Lock()
	s.state = "error"
	s.err = err.Error()
	s.applying = false
	s.mu.Unlock()
}

// Check downloads version.txt and records whether the published version differs
// from the running build.
func (s *Service) Check() error {
	if !s.supported {
		return fmt.Errorf("Perangkat ini tidak mendukung pembaruan dari aplikasi.")
	}
	res, err := s.client.Get(assetURL("version.txt"))
	if err != nil {
		log.Printf("update check: %v", err)
		return fmt.Errorf("Tidak dapat terhubung ke GitHub. Periksa koneksi internet perangkat.")
	}
	defer res.Body.Close()
	if res.StatusCode == 404 {
		return fmt.Errorf("Belum ada rilis di GitHub.")
	}
	if res.StatusCode != 200 {
		return fmt.Errorf("GitHub menolak permintaan (HTTP %d). Coba lagi nanti.", res.StatusCode)
	}
	body, err := io.ReadAll(io.LimitReader(res.Body, 256))
	latest := strings.TrimSpace(string(body))
	if err != nil || latest == "" {
		return fmt.Errorf("Informasi versi tidak terbaca. Coba lagi nanti.")
	}
	s.mu.Lock()
	s.latest = latest
	s.available = latest != s.version
	s.checkedAt = time.Now().Unix()
	s.mu.Unlock()
	return nil
}

// Apply downloads the published binary, verifies its sha256, installs it at
// target and re-execs it. It runs asynchronously; poll Status.
func (s *Service) Apply() {
	s.mu.Lock()
	if s.applying || !s.supported {
		s.mu.Unlock()
		return
	}
	s.applying = true
	s.state = "downloading"
	s.err = ""
	s.progress = 0
	s.total = 0
	s.mu.Unlock()
	go s.apply()
}

// progressReader wraps an io.Reader and updates Service.progress on each read.
type progressReader struct {
	r io.Reader
	s *Service
}

func (p *progressReader) Read(b []byte) (int, error) {
	n, err := p.r.Read(b)
	if n > 0 {
		p.s.mu.Lock()
		p.s.progress += int64(n)
		p.s.mu.Unlock()
	}
	return n, err
}

func (s *Service) apply() {
	if err := os.MkdirAll(filepath.Dir(s.target), 0o755); err != nil {
		log.Printf("update: %v", err)
		s.setErr(fmt.Errorf("Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan."))
		return
	}
	tmp := s.target + ".new"
	defer os.Remove(tmp)

	dl, err := s.download.Get(assetURL(assetName()))
	if err != nil || dl.StatusCode != 200 {
		if dl != nil {
			dl.Body.Close()
		}
		s.setErr(fmt.Errorf("Unduhan gagal. Coba lagi."))
		return
	}
	// Store total size for progress calculation
	s.mu.Lock()
	s.total = dl.ContentLength
	s.mu.Unlock()

	f, err := os.OpenFile(tmp, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o755)
	if err != nil {
		dl.Body.Close()
		log.Printf("update: %v", err)
		s.setErr(fmt.Errorf("Tidak dapat menyimpan pembaruan. Periksa ruang penyimpanan."))
		return
	}
	h := sha256.New()
	pr := &progressReader{r: dl.Body, s: s}
	_, copyErr := io.Copy(io.MultiWriter(f, h), pr)
	dl.Body.Close()
	closeErr := f.Close()
	if copyErr != nil || closeErr != nil {
		s.setErr(fmt.Errorf("Unduhan terputus. Coba lagi."))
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
		s.setErr(fmt.Errorf("Berkas unduhan rusak. Coba lagi."))
		return
	}

	if err := os.Rename(tmp, s.target); err != nil {
		log.Printf("update: %v", err)
		s.setErr(fmt.Errorf("Tidak dapat memasang pembaruan."))
		return
	}
	s.mu.Lock()
	s.state = "restarting"
	s.mu.Unlock()
	go func() {
		// Let the HTTP response reach the client before the process is replaced.
		time.Sleep(500 * time.Millisecond)
		s.beforeRestart()
		if err := syscall.Exec(s.target, os.Args, os.Environ()); err != nil {
			log.Printf("update: %v", err)
			s.setErr(fmt.Errorf("Pembaruan terpasang, tetapi aplikasi gagal dimulai ulang. Cabut lalu sambungkan kembali daya perangkat."))
		}
	}()
}

func (s *Service) fetchSHA256() (string, error) {
	res, err := s.client.Get(assetURL(assetName() + ".sha256"))
	if err != nil || res.StatusCode != 200 {
		if res != nil {
			res.Body.Close()
		}
		return "", fmt.Errorf("Unduhan gagal. Coba lagi.")
	}
	defer res.Body.Close()
	body, err := io.ReadAll(io.LimitReader(res.Body, 256))
	// sha256sum format: "<hex>  <name>".
	fields := strings.Fields(string(body))
	if err != nil || len(fields) == 0 || len(fields[0]) != 64 {
		return "", fmt.Errorf("Berkas unduhan rusak. Coba lagi.")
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
