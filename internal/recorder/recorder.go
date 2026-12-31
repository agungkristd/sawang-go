// Package recorder records enabled camera streams into progressive MP4 segments.
package recorder

import (
	"context"
	"encoding/binary"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"sawang/internal/config"
	"sawang/internal/configrepo"
	"sawang/internal/domain"
	"sawang/internal/mp4"
	"sawang/internal/rtsp"
	"sawang/internal/store"
	"sawang/internal/stream"
)

type State struct {
	State string `json:"state"`
	Error string `json:"error,omitempty"`
}

type worker struct {
	name   string
	cancel context.CancelFunc
}

type Service struct {
	st      *store.Store
	repo    *configrepo.Repo
	streams *stream.Manager

	mu      sync.Mutex
	workers map[string]*worker
	states  map[string]State

	stopCh   chan struct{}
	wg       sync.WaitGroup
	workerWG sync.WaitGroup
	once     sync.Once

	spaceMu sync.Mutex

	eventMu sync.Mutex
	events  map[chan struct{}]struct{}
}

func New(st *store.Store, repo *configrepo.Repo, streams *stream.Manager) *Service {
	s := &Service{
		st: st, repo: repo, streams: streams,
		workers: map[string]*worker{}, states: map[string]State{},
		stopCh: make(chan struct{}), events: map[chan struct{}]struct{}{},
	}
	cleanStaleTemps(recordingsDir(repo, st.GetSettings().Dir))
	s.wg.Add(1)
	go s.sweepLoop()
	return s
}

// recordingsDir resolves the recordings root, defaulting beside the config file.
func recordingsDir(repo *configrepo.Repo, dir string) string {
	if dir == "" {
		return filepath.Join(filepath.Dir(repo.Path()), "recordings")
	}
	return dir
}

// cleanStaleTemps removes leftover partial and temp recording files, best effort.
func cleanStaleTemps(dir string) {
	_ = filepath.WalkDir(dir, func(path string, d os.DirEntry, err error) error {
		if err != nil || d.IsDir() {
			return nil
		}
		if strings.HasSuffix(path, ".part") || strings.HasSuffix(path, ".samples.tmp") || strings.HasSuffix(path, ".audio.tmp") {
			_ = os.Remove(path)
		}
		return nil
	})
}

// SubscribeEvents returns a buffered channel notified when a recording segment
// becomes visible in the recordings list.
func (s *Service) SubscribeEvents() chan struct{} {
	ch := make(chan struct{}, 1)
	s.eventMu.Lock()
	s.events[ch] = struct{}{}
	s.eventMu.Unlock()
	return ch
}

func (s *Service) UnsubscribeEvents(ch chan struct{}) {
	s.eventMu.Lock()
	delete(s.events, ch)
	s.eventMu.Unlock()
}

func (s *Service) notifySegment() {
	s.eventMu.Lock()
	defer s.eventMu.Unlock()
	for ch := range s.events {
		select {
		case ch <- struct{}{}:
		default:
		}
	}
}

func (s *Service) Stop() {
	s.once.Do(func() { close(s.stopCh) })
	s.mu.Lock()
	workers := make([]*worker, 0, len(s.workers))
	for _, w := range s.workers {
		workers = append(workers, w)
	}
	s.workers = map[string]*worker{}
	s.mu.Unlock()
	for _, w := range workers {
		w.cancel()
	}
	s.workerWG.Wait()
	s.wg.Wait()
}

func (s *Service) setState(name, state, errMsg string) {
	s.mu.Lock()
	if _, exists := s.workers[name]; exists || state == "" {
		s.states[name] = State{State: state, Error: errMsg}
	}
	s.mu.Unlock()
}

func (s *Service) hasError(name string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.states[name].State == "error"
}

func (s *Service) dropState(name string) {
	s.mu.Lock()
	delete(s.states, name)
	s.mu.Unlock()
}

func (s *Service) Status() map[string]State {
	s.mu.Lock()
	defer s.mu.Unlock()
	out := make(map[string]State, len(s.states))
	for k, v := range s.states {
		out[k] = v
	}
	return out
}

// Sync starts/stops workers to match recording settings and existing cameras.
func (s *Service) Sync() {
	streams, _, err := s.repo.Streams()
	if err != nil {
		return
	}
	settings := s.st.GetSettings()
	want := map[string]bool{}
	if settings.Enabled {
		for name := range streams {
			if !domain.IsCameraStream(name) {
				continue
			}
			if settings.Cameras == nil || contains(settings.Cameras, name) {
				want[name] = true
			}
		}
	}
	s.mu.Lock()
	for name, w := range s.workers {
		if !want[name] {
			w.cancel()
			delete(s.workers, name)
			delete(s.states, name)
		}
	}
	for name := range want {
		if _, ok := s.workers[name]; ok {
			continue
		}
		ctx, cancel := context.WithCancel(context.Background())
		w := &worker{name: name, cancel: cancel}
		s.workers[name] = w
		s.states[name] = State{State: "connecting"}
		s.workerWG.Add(1)
		go func(n string) {
			defer s.workerWG.Done()
			s.runWorker(ctx, n)
		}(name)
	}
	s.mu.Unlock()
}

// prepare readies dir for a new segment.
func (s *Service) prepare(dir string) error {
	if err := s.checkFolder(dir); err != nil {
		return err
	}
	return s.makeRoom(dir)
}

func contains(list []string, v string) bool {
	for _, x := range list {
		if x == v {
			return true
		}
	}
	return false
}

func (s *Service) runWorker(ctx context.Context, name string) {
	for {
		select {
		case <-ctx.Done():
			return
		default:
		}
		cs := s.streams.Get(name)
		if cs == nil {
			s.setState(name, "connecting", "")
			sleepCtx(ctx, 2*time.Second)
			continue
		}
		ch := cs.SubscribeSamples()
		s.setState(name, "connecting", "")
		writer := &segmentWriter{cam: name, st: s.st, repo: s.repo, onSegment: s.notifySegment, prepare: s.prepare}
		for {
			select {
			case <-ctx.Done():
				writer.finalize()
				cs.UnsubscribeSamples(ch)
				return
			case sample, ok := <-ch:
				if !ok {
					writer.finalize()
					cs.UnsubscribeSamples(ch)
					sleepCtx(ctx, time.Second)
					goto reconnect
				}
				sps, pps := cs.SPS(), cs.PPS()
				audio := cs.Audio()
				if err := writer.Write(sample, sps, pps, audio); err != nil {
					// Drop the broken file; the next keyframe tries a new one, which
					// works again once the drive is back.
					_ = writer.finalize()
					s.setState(name, "error", err.Error())
				} else if writer.active {
					s.setState(name, "recording", "")
				} else if !s.hasError(name) {
					// Keep an error visible until a segment really opens.
					s.setState(name, "connecting", "")
				}
			}
		}
	reconnect:
	}
}

func sleepCtx(ctx context.Context, d time.Duration) {
	t := time.NewTimer(d)
	defer t.Stop()
	select {
	case <-ctx.Done():
	case <-t.C:
	}
}

type segmentWriter struct {
	cam       string
	st        *store.Store
	repo      *configrepo.Repo
	onSegment func()
	prepare   func(dir string) error // checks the folder and its free space
	active    bool
	dir       string
	rel       string
	abs       string
	tmp       string
	f         *os.File
	metas     []mp4.SampleMeta
	sps       []byte
	pps       []byte

	audio        *mp4.AudioConfig
	audioTmp     string
	af           *os.File
	audioMetas   []mp4.SampleMeta
	audioLastPTS uint32
	audioHasLast bool
	audioBytes   int64

	startedAt  time.Time
	lastPTS    uint32
	hasLast    bool
	totalTicks uint64
	totalBytes int64
}

func stamp(t time.Time) (date, clock string) {
	return t.Format("2006-01-02"), t.Format("150405")
}

func (w *segmentWriter) open(sps, pps []byte, audio *mp4.AudioConfig) error {
	settings := w.st.GetSettings()
	dir := recordingsDir(w.repo, settings.Dir)
	now := time.Now()
	date, clock := stamp(now)
	if w.prepare != nil {
		if err := w.prepare(dir); err != nil {
			return err
		}
	}
	base := filepath.Join(dir, w.cam, date)
	if err := os.MkdirAll(base, 0o755); err != nil {
		return errors.New("Gagal membuat folder rekaman.")
	}
	rel := filepath.Join(w.cam, date, clock+".mp4")
	abs := filepath.Join(dir, rel)
	for n := 1; ; n++ {
		if _, err := os.Stat(abs); os.IsNotExist(err) {
			break
		}
		rel = filepath.Join(w.cam, date, fmt.Sprintf("%s-%d.mp4", clock, n))
		abs = filepath.Join(dir, rel)
	}
	tmp := abs + ".samples.tmp"
	f, err := os.OpenFile(tmp, os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0o644)
	if err != nil {
		return errors.New("Gagal membuka file rekaman.")
	}
	w.active = true
	w.dir = dir
	w.rel = rel
	w.abs = abs
	w.tmp = tmp
	w.f = f
	w.metas = nil
	w.sps = append([]byte(nil), sps...)
	w.pps = append([]byte(nil), pps...)
	w.startedAt = now
	w.hasLast = false
	w.totalTicks = 0
	w.totalBytes = 0
	w.audio = nil
	w.audioTmp = ""
	w.af = nil
	w.audioMetas = nil
	w.audioHasLast = false
	w.audioBytes = 0
	if audio != nil && (len(audio.ASC) > 0 || len(audio.Config) > 0) {
		cp := *audio
		cp.ASC = append([]byte(nil), audio.ASC...)
		cp.Config = append([]byte(nil), audio.Config...)
		w.audio = &cp
		af, err := os.OpenFile(abs+".audio.tmp", os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0o644)
		if err == nil {
			w.af = af
			w.audioTmp = abs + ".audio.tmp"
		} else {
			w.audio = nil
		}
	}
	return nil
}

// Write appends a sample; the first keyframe opens a segment.
func (w *segmentWriter) Write(sample rtsp.Sample, sps, pps []byte, audio *mp4.AudioConfig) error {
	if sample.Track == 1 {
		if !w.active || w.audio == nil || w.af == nil {
			return nil
		}
		if w.audioHasLast {
			dur := sample.PTS - w.audioLastPTS
			if dur == 0 || dur > uint32(w.audio.SampleRate*2) {
				dur = 1024
			}
			w.audioMetas[len(w.audioMetas)-1].Duration = dur
		}
		if _, err := w.af.Write(sample.Data); err != nil {
			return errors.New("Gagal menulis audio rekaman.")
		}
		w.audioMetas = append(w.audioMetas, mp4.SampleMeta{Duration: 1024, Size: uint32(len(sample.Data)), Key: true})
		w.audioBytes += int64(len(sample.Data))
		w.audioLastPTS = sample.PTS
		w.audioHasLast = true
		return nil
	}
	if len(sps) == 0 || len(pps) == 0 {
		return nil
	}
	if !w.active {
		if !sample.Keyframe {
			return nil
		}
		if err := w.open(sps, pps, audio); err != nil {
			return err
		}
	}
	limitMinutes := w.st.GetSettings().SegmentMinutes
	if limitMinutes < 1 || limitMinutes > 15 {
		limitMinutes = 1
	}
	limitTicks := uint64(limitMinutes) * 60 * mp4.VideoTimescale
	if w.hasLast {
		dur := sample.PTS - w.lastPTS
		if dur == 0 || dur > mp4.VideoTimescale*2 {
			dur = 3000
		}
		w.metas[len(w.metas)-1].Duration = dur
		w.totalTicks += uint64(dur)
	}
	if sample.Keyframe && w.hasLast && w.totalTicks >= limitTicks {
		if err := w.finalize(); err != nil {
			return err
		}
		if err := w.open(sps, pps, audio); err != nil {
			return err
		}
	}
	if _, err := w.f.Write(sample.Data); err != nil {
		return errors.New("Gagal menulis rekaman.")
	}
	w.metas = append(w.metas, mp4.SampleMeta{Duration: 3000, Size: uint32(len(sample.Data)), Key: sample.Keyframe})
	w.totalBytes += int64(len(sample.Data))
	w.lastPTS = sample.PTS
	w.hasLast = true
	return nil
}

func (w *segmentWriter) finalize() error {
	if !w.active {
		return nil
	}
	w.active = false
	if len(w.metas) > 0 {
		w.metas[len(w.metas)-1].Duration = 3000
	}
	if w.f != nil {
		_ = w.f.Sync()
		_ = w.f.Close()
		w.f = nil
	}
	if w.af != nil {
		_ = w.af.Sync()
		_ = w.af.Close()
		w.af = nil
	}
	cleanupTmp := func() {
		if w.tmp != "" {
			_ = os.Remove(w.tmp)
		}
		if w.audioTmp != "" {
			_ = os.Remove(w.audioTmp)
		}
	}
	if len(w.metas) == 0 {
		cleanupTmp()
		return nil
	}
	var audioCfg *mp4.AudioConfig
	var audioMetas []mp4.SampleMeta
	if w.audio != nil && len(w.audioMetas) > 0 {
		audioCfg = w.audio
		audioMetas = w.audioMetas
	}
	header, err := mp4.ProgressiveHeaderWithAudio(w.sps, w.pps, audioCfg, w.metas, audioMetas)
	if err != nil {
		cleanupTmp()
		return err
	}
	part := w.abs + ".part"
	out, err := os.OpenFile(part, os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0o644)
	if err != nil {
		cleanupTmp()
		return errors.New("Gagal membuat file rekaman.")
	}
	writeErr := func() error {
		if _, err := out.Write(header); err != nil {
			return err
		}
		mdatSize := uint32(8 + w.totalBytes + w.audioBytes)
		var head [8]byte
		binary.BigEndian.PutUint32(head[:4], mdatSize)
		copy(head[4:], "mdat")
		if _, err := out.Write(head[:]); err != nil {
			return err
		}
		in, err := os.Open(w.tmp)
		if err != nil {
			return err
		}
		// A failed write can leave extra bytes that the header does not describe.
		_, copyErr := io.CopyN(out, in, w.totalBytes)
		_ = in.Close()
		if copyErr != nil {
			return copyErr
		}
		if audioCfg != nil && w.audioTmp != "" {
			ain, err := os.Open(w.audioTmp)
			if err != nil {
				return err
			}
			_, aErr := io.CopyN(out, ain, w.audioBytes)
			_ = ain.Close()
			return aErr
		}
		return nil
	}()
	var syncErr error
	if writeErr == nil {
		syncErr = out.Sync()
	}
	closeErr := out.Close()
	if writeErr != nil || syncErr != nil || closeErr != nil {
		_ = os.Remove(part)
		cleanupTmp()
		return errors.New("Gagal menyimpan file rekaman.")
	}
	cleanupTmp()
	if err := os.Rename(part, w.abs); err != nil {
		_ = os.Remove(part)
		return errors.New("Gagal menyimpan file rekaman.")
	}
	syncDir(filepath.Dir(w.abs))
	st, err := os.Stat(w.abs)
	if err != nil {
		return nil
	}
	if st.Size() > 0 {
		if err := w.st.InsertSegment(store.SegmentInput{
			Camera: w.cam, Dir: w.dir, Path: w.rel,
			StartedAt: w.startedAt.UnixMilli(), EndedAt: time.Now().UnixMilli(), Bytes: st.Size(),
		}); err == nil && w.onSegment != nil {
			w.onSegment()
		}
	}
	return nil
}

// syncDir flushes a directory entry update to disk, best effort.
func syncDir(dir string) {
	d, err := os.Open(dir)
	if err != nil {
		return
	}
	_ = d.Sync()
	_ = d.Close()
}

func (s *Service) sweepLoop() {
	defer s.wg.Done()
	s.forgetMissing()
	s.Sweep()
	t := time.NewTicker(60 * time.Second)
	defer t.Stop()
	for {
		select {
		case <-s.stopCh:
			return
		case <-t.C:
			s.Sweep()
		}
	}
}

// Sweep deletes segments older or over the size cap using the same policy as the TS server.
func (s *Service) Sweep() {
	rows, err := s.st.ListAllSegments()
	if err != nil {
		return
	}
	settings := s.st.GetSettings()
	metas := make([]domain.SegmentMeta, 0, len(rows))
	byID := make(map[int64]store.SegmentRow, len(rows))
	mounted := make(map[string]bool)
	for _, r := range rows {
		// Keep the rows of a removed drive: its files are still on it.
		ok, seen := mounted[r.Dir]
		if !seen {
			ok = isDir(r.Dir)
			mounted[r.Dir] = ok
		}
		if !ok {
			continue
		}
		metas = append(metas, domain.SegmentMeta{ID: r.ID, StartedAt: r.StartedAt, Bytes: r.Bytes})
		byID[r.ID] = r
	}
	victims := domain.RetentionVictims(metas, time.Now().UnixMilli(), settings.MaxDays, settings.MaxGB)
	for _, id := range victims {
		row, ok := byID[id]
		if !ok {
			continue
		}
		if path, ok := segmentPath(row); ok {
			_ = os.Remove(path)
		}
		_ = s.st.DeleteSegment(id)
	}
	_ = config.NameRE
}
