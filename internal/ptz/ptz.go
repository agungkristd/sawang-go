// Package ptz ports ONVIF PTZ control and optional vendor helper execution.
package ptz

import (
	"bufio"
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"

	"sawang/internal/configrepo"
	"sawang/internal/domain"
	"sawang/internal/onvif"
	"sawang/internal/store"
	"sawang/internal/v380"
)

type Result struct {
	OK    bool   `json:"ok"`
	Error string `json:"error,omitempty"`
}

type Service struct {
	cfg     *configrepo.Repo
	st      *store.Store
	dataDir string

	mu         sync.Mutex
	helpers    map[string]*helperProc
	helperIdle time.Duration
	onvifMove  func(string, onvif.Creds, string, string) error
}

func New(cfg *configrepo.Repo, st *store.Store, dataDir string) *Service {
	return &Service{
		cfg: cfg, st: st, dataDir: dataDir,
		helperIdle: 30 * time.Second,
		onvifMove:  onvif.PtzMove,
	}
}

func (s *Service) StopAll() {
	s.mu.Lock()
	helpers := make([]*helperProc, 0, len(s.helpers))
	for _, hp := range s.helpers {
		helpers = append(helpers, hp)
	}
	s.helpers = nil
	s.mu.Unlock()
	for _, hp := range helpers {
		hp.stop()
	}
}

func (s *Service) removeHelper(name string, hp *helperProc) {
	s.mu.Lock()
	if s.helpers[name] == hp {
		delete(s.helpers, name)
	}
	s.mu.Unlock()
}

func (s *Service) stopHelper(name string, hp *helperProc) {
	s.mu.Lock()
	if s.helpers[name] != hp {
		s.mu.Unlock()
		return
	}
	delete(s.helpers, name)
	s.mu.Unlock()
	hp.stop()
}

func (s *Service) findHelper(vendor string) string {
	if env := os.Getenv("SAWANG_PTZ_HELPER"); env != "" {
		if _, err := os.Stat(env); err == nil {
			return env
		}
	}
	exe, _ := os.Executable()
	roots := []string{}
	if cwd, err := os.Getwd(); err == nil {
		roots = append(roots, cwd)
	}
	if exe != "" {
		roots = append(roots, filepath.Dir(exe))
	}
	for _, root := range roots {
		for _, rel := range []string{
			filepath.Join("scripts", "adapters", vendor+".py"),
			filepath.Join("scripts", "adapters", vendor),
		} {
			p := filepath.Join(root, rel)
			if st, err := os.Stat(p); err == nil && !st.IsDir() {
				return p
			}
		}
	}
	return ""
}

func (s *Service) pythonBin() string {
	if env := os.Getenv("SAWANG_PYTHON"); env != "" {
		return env
	}
	exe, _ := os.Executable()
	roots := []string{}
	if cwd, err := os.Getwd(); err == nil {
		roots = append(roots, cwd)
	}
	if exe != "" {
		roots = append(roots, filepath.Dir(exe))
	}
	for _, root := range roots {
		p := filepath.Join(root, ".venv", "bin", "python")
		if _, err := os.Stat(p); err == nil {
			return p
		}
	}
	return ""
}

var pyRE = regexp.MustCompile(`(?i)\.py$`)

const helperStderrLimit = 2048

type cappedBuffer struct {
	mu  sync.Mutex
	buf bytes.Buffer
}

func (b *cappedBuffer) Write(p []byte) (int, error) {
	n := len(p)
	b.mu.Lock()
	if room := helperStderrLimit - b.buf.Len(); room > 0 {
		if len(p) > room {
			p = p[:room]
		}
		_, _ = b.buf.Write(p)
	}
	b.mu.Unlock()
	return n, nil
}

func (b *cappedBuffer) String() string {
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.buf.String()
}

type helperReply struct {
	res     Result
	started bool
}

type helperProc struct {
	cmd    *exec.Cmd
	stdin  io.WriteCloser
	stdout io.ReadCloser
	stderr *cappedBuffer

	mu        sync.Mutex
	pending   []chan helperReply
	served    bool
	closing   bool
	idle      time.Duration
	idleTimer *time.Timer

	done      chan struct{}
	readDone  chan struct{}
	closeOnce sync.Once
}

func helperStartStopMessage(stderr string) string {
	detail := ""
	for _, line := range strings.Split(stderr, "\n") {
		if line = strings.TrimSpace(line); line != "" {
			detail = strings.Join(strings.Fields(line), " ")
		}
	}
	if detail != "" {
		runes := []rune(detail)
		if len(runes) > 160 {
			detail = string(runes[:157]) + "..."
		}
		return "Helper PTZ berhenti sebelum perintah dijalankan: " + detail
	}
	return "Helper PTZ berhenti sebelum perintah dijalankan."
}

func (hp *helperProc) readResponses() {
	scanner := bufio.NewScanner(hp.stdout)
	scanner.Buffer(make([]byte, 1024), 64*1024)
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		if line == "" {
			continue
		}
		var wire struct {
			OK    bool   `json:"ok"`
			Error string `json:"error"`
			Auto  bool   `json:"auto"`
		}
		res := Result{OK: false, Error: "Output helper tidak valid."}
		if err := json.Unmarshal([]byte(line), &wire); err == nil {
			res = Result{OK: wire.OK, Error: wire.Error}
			if !res.OK && res.Error == "" {
				res.Error = "Helper PTZ gagal menjalankan perintah."
			}
		}
		hp.mu.Lock()
		hp.served = true
		var ch chan helperReply
		if !wire.Auto && len(hp.pending) > 0 {
			ch = hp.pending[0]
			hp.pending[0] = nil
			hp.pending = hp.pending[1:]
		}
		hp.mu.Unlock()
		if ch != nil {
			ch <- helperReply{res: res, started: true}
		}
	}
}

func (hp *helperProc) finish() {
	hp.closeOnce.Do(func() {
		hp.mu.Lock()
		pending := hp.pending
		hp.pending = nil
		served := hp.served
		if hp.idleTimer != nil {
			hp.idleTimer.Stop()
		}
		hp.mu.Unlock()
		msg := "Helper berhenti."
		if !served {
			msg = helperStartStopMessage(hp.stderr.String())
		}
		for _, ch := range pending {
			if ch != nil {
				ch <- helperReply{res: Result{OK: false, Error: msg}, started: served}
			}
		}
		close(hp.done)
	})
}

func (hp *helperProc) isDone() bool {
	select {
	case <-hp.done:
		return true
	default:
		return false
	}
}

func (hp *helperProc) isClosing() bool {
	hp.mu.Lock()
	defer hp.mu.Unlock()
	return hp.closing
}

func (hp *helperProc) hasServed() bool {
	hp.mu.Lock()
	defer hp.mu.Unlock()
	return hp.served
}

func waitForDone(done <-chan struct{}, d time.Duration) bool {
	timer := time.NewTimer(d)
	defer timer.Stop()
	select {
	case <-done:
		return true
	case <-timer.C:
		return false
	}
}

func (hp *helperProc) stop() {
	hp.mu.Lock()
	if hp.idleTimer != nil {
		hp.idleTimer.Stop()
	}
	alreadyClosing := hp.closing
	hp.closing = true
	if !alreadyClosing {
		_ = hp.stdin.Close()
	}
	hp.mu.Unlock()
	if !hp.isDone() && !waitForDone(hp.done, 150*time.Millisecond) {
		if hp.cmd.Process != nil {
			_ = hp.cmd.Process.Kill()
		}
		_ = waitForDone(hp.done, time.Second)
	}
	_ = hp.stdout.Close()
	hp.finish()
}

func (hp *helperProc) removePending(ch chan helperReply) {
	hp.mu.Lock()
	for i, pending := range hp.pending {
		if pending == ch {
			copy(hp.pending[i:], hp.pending[i+1:])
			hp.pending[len(hp.pending)-1] = nil
			hp.pending = hp.pending[:len(hp.pending)-1]
			break
		}
	}
	hp.mu.Unlock()
}

func (hp *helperProc) send(dir, action string, speed int) (Result, bool) {
	payload, _ := json.Marshal(map[string]any{"dir": dir, "action": action, "speed": speed})
	payload = append(payload, '\n')
	ch := make(chan helperReply, 1)
	hp.mu.Lock()
	if hp.closing || hp.isDone() {
		served := hp.served
		hp.mu.Unlock()
		return Result{OK: false, Error: "Helper berhenti."}, served
	}
	hp.pending = append(hp.pending, ch)
	if hp.idleTimer != nil && hp.idle > 0 {
		hp.idleTimer.Reset(hp.idle)
	}
	_, writeErr := hp.stdin.Write(payload)
	if writeErr != nil {
		for i, pending := range hp.pending {
			if pending == ch {
				copy(hp.pending[i:], hp.pending[i+1:])
				hp.pending[len(hp.pending)-1] = nil
				hp.pending = hp.pending[:len(hp.pending)-1]
				break
			}
		}
		served := hp.served
		hp.mu.Unlock()
		hp.stop()
		if served {
			return Result{OK: false, Error: "Helper berhenti."}, true
		}
		return Result{OK: false, Error: helperStartStopMessage(hp.stderr.String())}, false
	}
	hp.mu.Unlock()

	timer := time.NewTimer(6 * time.Second)
	defer timer.Stop()
	select {
	case reply := <-ch:
		return reply.res, reply.started
	case <-timer.C:
		hp.removePending(ch)
		served := hp.hasServed()
		hp.stop()
		return Result{OK: false, Error: "PTZ melewati batas waktu."}, served
	}
}

func (s *Service) startHelper(helper, host, serial, pass string) (*helperProc, error) {
	tmp := filepath.Join(s.dataDir, "tmp")
	if err := os.MkdirAll(tmp, 0o700); err != nil {
		return nil, fmt.Errorf("Direktori sementara helper PTZ tidak dapat dibuat: %v", err)
	}
	passFile := filepath.Join(tmp, "ptz-"+filepath.Base(serial)+".pass")
	if err := os.WriteFile(passFile, []byte(pass), 0o600); err != nil {
		return nil, fmt.Errorf("Berkas sandi helper PTZ tidak dapat dibuat: %v", err)
	}
	args := []string{helper, host, serial, passFile}
	command := helper
	cmdArgs := args[1:]
	usePython := pyRE.MatchString(helper)
	if usePython {
		py := s.pythonBin()
		if py == "" {
			return nil, errors.New("Python untuk helper PTZ tidak ditemukan. Atur SAWANG_PYTHON atau sediakan .venv.")
		}
		command = py
		cmdArgs = args
	}
	cmd := exec.Command(command, cmdArgs...)
	stdin, err := cmd.StdinPipe()
	if err != nil {
		return nil, fmt.Errorf("Pipa input helper PTZ tidak dapat dibuat: %v", err)
	}
	stdout, stdoutWriter, err := os.Pipe()
	if err != nil {
		_ = stdin.Close()
		return nil, fmt.Errorf("Pipa output helper PTZ tidak dapat dibuat: %v", err)
	}
	cmd.Stdout = stdoutWriter
	stderr := &cappedBuffer{}
	cmd.Stderr = stderr
	if err := cmd.Start(); err != nil {
		_ = stdin.Close()
		_ = stdout.Close()
		_ = stdoutWriter.Close()
		if usePython {
			return nil, fmt.Errorf("Python untuk helper PTZ tidak dapat dijalankan: %v", err)
		}
		return nil, fmt.Errorf("Helper PTZ tidak dapat dijalankan: %v", err)
	}
	_ = stdoutWriter.Close()
	return &helperProc{
		cmd: cmd, stdin: stdin, stdout: stdout, stderr: stderr,
		done: make(chan struct{}), readDone: make(chan struct{}),
	}, nil
}

func (s *Service) helperFor(name, helper, host, serial, pass string) (*helperProc, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.helpers == nil {
		s.helpers = make(map[string]*helperProc)
	}
	if hp := s.helpers[name]; hp != nil {
		if !hp.isDone() && !hp.isClosing() {
			return hp, nil
		}
		delete(s.helpers, name)
	}
	hp, err := s.startHelper(helper, host, serial, pass)
	if err != nil {
		return nil, err
	}
	hp.idle = s.helperIdle
	if hp.idle > 0 {
		hp.idleTimer = time.AfterFunc(hp.idle, func() { s.stopHelper(name, hp) })
	}
	s.helpers[name] = hp
	go func() {
		hp.readResponses()
		close(hp.readDone)
	}()
	go func() {
		_ = hp.cmd.Wait()
		<-hp.readDone
		hp.finish()
		s.removeHelper(name, hp)
	}()
	return hp, nil
}

// runHelper returns fallback=true when the helper never successfully ran a command.
func (s *Service) runHelper(name, helper, host, serial, pass, dir, action string, speed int) (Result, bool) {
	hp, err := s.helperFor(name, helper, host, serial, pass)
	if err != nil {
		return Result{OK: false, Error: err.Error()}, true
	}
	res, started := hp.send(dir, action, speed)
	return res, !started
}

func onvifSupported(meta domain.CameraMeta) bool {
	if meta.PTZ != nil {
		return *meta.PTZ
	}
	return meta.Xaddr != "" || meta.Brand != ""
}

func (s *Service) Command(name, dir, action string, speed int) Result {
	if !domain.IsValidPtz(dir, action) {
		return Result{OK: false, Error: "Perintah tidak valid."}
	}
	if sources := s.cfg.Sources(name); len(sources) > 0 {
		if cam, ok := v380.ParseURL(sources[0]); ok {
			var x, y float64
			if action == "start" {
				x, y = domain.VelocityFor(dir)
			}
			if err := v380.Move(cam.IP, x, y); err != nil {
				return Result{OK: false, Error: domain.StreamError(err.Error())}
			}
			return Result{OK: true}
		}
	}
	spd := 4
	if speed >= 1 && speed <= 7 {
		spd = speed
	}
	meta := s.st.ReadMeta()[name]
	legacy := s.st.ReadPtzSerials()[name]
	serial := meta.Serial
	if serial == "" {
		serial = legacy
	}
	vendor := meta.Vendor
	if vendor == "" && legacy != "" {
		vendor = "ezviz"
	}
	host, user, pass, hasCreds := s.cfg.CameraCreds(name)
	if serial != "" && vendor != "" && hasCreds {
		helper := s.findHelper(vendor)
		if helper == "" {
			res := Result{OK: false, Error: fmt.Sprintf("Helper PTZ untuk merek %s tidak ditemukan.", vendor)}
			if !onvifSupported(meta) {
				return res
			}
		} else {
			res, fallback := s.runHelper(name, helper, host, serial, pass, dir, action, spd)
			if !fallback {
				return res
			}
			if !onvifSupported(meta) {
				return res
			}
		}
	}
	if !hasCreds {
		return Result{OK: false, Error: "Kredensial kamera tidak ditemukan."}
	}
	xaddr := meta.Xaddr
	if xaddr == "" {
		xaddr = "http://" + host + "/onvif/device_service"
	}
	if err := s.onvifMove(xaddr, onvif.Creds{User: user, Pass: pass}, dir, action); err != nil {
		if errors.Is(err, onvif.ErrAuth) {
			return Result{OK: false, Error: domain.StreamError("auth")}
		}
		return Result{OK: false, Error: domain.StreamError(err.Error())}
	}
	return Result{OK: true}
}
