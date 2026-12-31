// Package stream runs one connection per camera and fans out fMP4/HLS/sample data.
package stream

import (
	"context"
	"sync"
	"time"

	"sawang/internal/configrepo"
	"sawang/internal/mp4"
	"sawang/internal/rtsp"
	"sawang/internal/v380"
)

const (
	maxRingBytes = 3 << 20
	maxRingItems = 120
	// hlsActiveWindow is how long after the last HLS request segments keep being packed.
	hlsActiveWindow = 10 * time.Second
)

type Packet struct {
	Init  bool
	Data  []byte
	Codec string
	SPS   []byte
	PPS   []byte
}

type fragment struct {
	data  []byte
	key   bool
	audio bool
}

type hlsSegment struct {
	seq  uint64
	dur  float64
	data []byte
}

type subscriber struct {
	ch chan Packet
}

type sampleSub struct {
	ch chan rtsp.Sample
}

type CameraStream struct {
	name        string
	m           *Manager
	explicitURL string

	mu             sync.Mutex
	init           []byte
	codec          string
	sps, pps       []byte
	audio          *mp4.AudioConfig
	audioConv      *streamAudioConverter
	audioSourceKey string
	ring           []fragment
	ringBytes      int
	ringVideoItems int
	ringDrop       bool
	subs           map[*subscriber]struct{}
	samples        map[*sampleSub]struct{}
	frag           *mp4.Fragmenter
	started        bool
	cancel         context.CancelFunc
	stopped        bool
	lastAccess     time.Time
	idleTimer      *time.Timer

	hlsMu      sync.Mutex
	hlsInit    []byte
	hlsCur     []byte
	hlsCurDur  float64
	hlsSegs    []hlsSegment
	hlsNextSeq uint64
	hlsLastUse time.Time
}

type Manager struct {
	repo    *configrepo.Repo
	mu      sync.Mutex
	streams map[string]*CameraStream
}

func NewManager(repo *configrepo.Repo) *Manager {
	return &Manager{repo: repo, streams: map[string]*CameraStream{}}
}

func (m *Manager) Get(name string) *CameraStream {
	return m.get(name, "")
}

// GetURL returns or creates a stream backed by an explicit URL instead of go2rtc.yaml.
func (m *Manager) GetURL(name, rawURL string) *CameraStream {
	if rawURL == "" {
		return nil
	}
	return m.get(name, rawURL)
}

func (m *Manager) get(name, rawURL string) *CameraStream {
	m.mu.Lock()
	defer m.mu.Unlock()
	if s, ok := m.streams[name]; ok {
		s.touch()
		return s
	}
	if !validName(name) {
		return nil
	}
	if rawURL == "" && len(m.repo.Sources(name)) == 0 {
		return nil
	}
	ctx, cancel := context.WithCancel(context.Background())
	s := &CameraStream{
		name: name, m: m, cancel: cancel, explicitURL: rawURL,
		subs: map[*subscriber]struct{}{}, samples: map[*sampleSub]struct{}{},
		lastAccess: time.Now(),
	}
	m.streams[name] = s
	go s.run(ctx)
	return s
}

// Remove stops and unregisters a stream, even when it has no configured source.
func (m *Manager) Remove(name string) {
	m.mu.Lock()
	s := m.streams[name]
	if s != nil {
		delete(m.streams, name)
	}
	m.mu.Unlock()
	if s != nil {
		s.stop()
	}
}

func (s *CameraStream) touch() {
	s.mu.Lock()
	s.lastAccess = time.Now()
	s.mu.Unlock()
}

func (s *CameraStream) stop() {
	s.mu.Lock()
	if s.stopped {
		s.mu.Unlock()
		return
	}
	s.stopped = true
	cancel := s.cancel
	s.mu.Unlock()
	if cancel != nil {
		cancel()
	}
}

func (s *CameraStream) dropIfIdle() {
	s.mu.Lock()
	if s.stopped || len(s.subs) > 0 || len(s.samples) > 0 || time.Since(s.lastAccess) < 15*time.Second {
		s.mu.Unlock()
		return
	}
	s.stopped = true
	cancel := s.cancel
	s.mu.Unlock()
	cancel()
	s.m.mu.Lock()
	if s.m.streams[s.name] == s {
		delete(s.m.streams, s.name)
	}
	s.m.mu.Unlock()
}

func (s *CameraStream) scheduleIdle() {
	s.mu.Lock()
	if s.idleTimer != nil {
		s.idleTimer.Stop()
	}
	s.idleTimer = time.AfterFunc(16*time.Second, s.dropIfIdle)
	s.mu.Unlock()
}

func validName(name string) bool {
	if len(name) == 0 || len(name) > 32 {
		return false
	}
	for i := range len(name) {
		c := name[i]
		if !(c >= 'a' && c <= 'z' || c >= '0' && c <= '9' || c == '_' || c == '-') {
			return false
		}
	}
	return true
}

// source is an open camera connection.
type source interface {
	SPS() []byte
	PPS() []byte
	Audio() *rtsp.AudioInfo
	ReadSamples(ctx context.Context, emit func(rtsp.Sample)) error
	Close() error
}

func dial(rawURL string, timeout time.Duration) (source, error) {
	if cam, ok := v380.ParseURL(rawURL); ok {
		return v380.Dial(cam, timeout)
	}
	return rtsp.Dial(rawURL, timeout)
}

func (s *CameraStream) run(ctx context.Context) {
	for {
		select {
		case <-ctx.Done():
			s.closeSubs()
			return
		default:
		}
		rawURL := s.explicitURL
		if rawURL == "" {
			sources := s.m.repo.Sources(s.name)
			if len(sources) == 0 {
				time.Sleep(2 * time.Second)
				continue
			}
			rawURL = sources[0]
		}
		client, err := dial(rawURL, 8*time.Second)
		if err != nil {
			time.Sleep(2 * time.Second)
			continue
		}
		s.UpdateCodecs(client.SPS(), client.PPS())
		s.UpdateAudio(client.Audio())
		err = client.ReadSamples(ctx, func(sample rtsp.Sample) {
			s.UpdateCodecs(client.SPS(), client.PPS())
			s.UpdateAudio(client.Audio())
			s.handleSample(sample)
		})
		_ = client.Close()
		if ctx.Err() != nil {
			s.flushPending()
			s.closeSubs()
			return
		}
		s.flushPending()
		s.mu.Lock()
		s.started = false
		s.mu.Unlock()
		_ = err
		time.Sleep(1500 * time.Millisecond)
	}
}

func (s *CameraStream) closeSubs() {
	s.mu.Lock()
	for sub := range s.subs {
		close(sub.ch)
		delete(s.subs, sub)
	}
	for sub := range s.samples {
		close(sub.ch)
		delete(s.samples, sub)
	}
	s.mu.Unlock()
}

func (s *CameraStream) flushPending() {
	s.mu.Lock()
	f := s.frag
	s.mu.Unlock()
	if f == nil {
		return
	}
	if data := f.Flush(); len(data) > 0 {
		s.handleFragment(data, f.LastDurationSec, f.LastKey)
	}
}

func (s *CameraStream) handleSample(sample rtsp.Sample) {
	if sample.Track == 1 {
		s.mu.Lock()
		conv := s.audioConv
		s.mu.Unlock()
		if conv != nil {
			encoded := conv.Convert(sample.Data)
			if len(encoded) == 0 {
				return
			}
			sample.Data = encoded
		}
	}

	// Recorders consume raw samples.
	s.mu.Lock()
	for sub := range s.samples {
		select {
		case sub.ch <- sample:
		default:
			close(sub.ch)
			delete(s.samples, sub)
		}
	}
	s.mu.Unlock()

	if len(sample.Data) == 0 {
		return
	}
	if sample.Track == 1 {
		s.mu.Lock()
		f := s.frag
		started := s.started
		s.mu.Unlock()
		if !started || f == nil {
			return
		}
		out := f.AddAudio(sample.PTS, sample.Data)
		if len(out) > 0 {
			s.handleAudioFragment(out, f.LastDurationSec)
		}
		return
	}
	s.mu.Lock()
	if s.sps == nil || s.pps == nil {
		s.mu.Unlock()
		return
	}
	if !s.started {
		if !sample.Keyframe {
			s.mu.Unlock()
			return
		}
		s.started = true
	}
	if s.frag == nil {
		f, codec, err := mp4.NewMuxer(s.sps, s.pps, s.audio)
		if err != nil {
			s.mu.Unlock()
			return
		}
		s.frag = f
		s.init = f.Init()
		s.codec = codec
		initPkt := Packet{Init: true, Data: s.init, Codec: codec, SPS: s.sps, PPS: s.pps}
		s.hlsMu.Lock()
		s.hlsInit = s.init
		s.hlsMu.Unlock()
		for sub := range s.subs {
			select {
			case sub.ch <- initPkt:
			default:
				close(sub.ch)
				delete(s.subs, sub)
			}
		}
	}
	f := s.frag
	s.mu.Unlock()
	out := f.Add(sample.PTS, sample.Data, sample.Keyframe)
	if len(out) > 0 {
		s.handleFragment(out, f.LastDurationSec, f.LastKey)
	}
}

func (s *CameraStream) handleFragment(data []byte, durSec float64, key bool) {
	s.handleFragmentKind(data, durSec, key, false)
}

func (s *CameraStream) handleAudioFragment(data []byte, durSec float64) {
	s.handleFragmentKind(data, durSec, false, true)
}

func (s *CameraStream) handleFragmentKind(data []byte, durSec float64, key, audio bool) {
	if durSec <= 0 {
		durSec = 0.04
	}
	pkt := Packet{Data: data}
	s.mu.Lock()
	if key {
		s.ring = nil
		s.ringBytes = 0
		s.ringVideoItems = 0
		s.ringDrop = false
	}
	fits := s.ringVideoItems < maxRingItems && s.ringBytes+len(data) <= maxRingBytes
	switch {
	case s.ringDrop:
		// This GOP already overflowed the ring: wait for the next keyframe.
	case fits:
		s.ring = append(s.ring, fragment{data: data, key: key, audio: audio})
		s.ringBytes += len(data)
		if !audio {
			s.ringVideoItems++
		}
	default:
		// Ring cannot hold a whole GOP: reset so new viewers wait for the next keyframe.
		s.ring = nil
		s.ringBytes = 0
		s.ringVideoItems = 0
		s.ringDrop = true
	}
	for sub := range s.subs {
		select {
		case sub.ch <- pkt:
		default:
			close(sub.ch)
			delete(s.subs, sub)
		}
	}
	s.mu.Unlock()

	// HLS packer: segments aligned to keyframes; only video duration advances them.
	s.hlsMu.Lock()
	defer s.hlsMu.Unlock()
	if s.hlsInit == nil {
		return
	}
	if time.Since(s.hlsLastUse) >= hlsActiveWindow {
		// No recent HLS viewer: drop buffered data instead of accumulating segments.
		if len(s.hlsSegs) > 0 || len(s.hlsCur) > 0 {
			s.hlsSegs = nil
			s.hlsCur = nil
			s.hlsCurDur = 0
		}
		return
	}
	if len(s.hlsCur) == 0 && !key {
		// Segments must start on a keyframe.
		return
	}
	if key && len(s.hlsCur) > 0 && s.hlsCurDur >= 1.5 {
		s.hlsNextSeq++
		if s.hlsNextSeq == 0 {
			s.hlsNextSeq = 1
		}
		seg := hlsSegment{seq: s.hlsNextSeq, dur: s.hlsCurDur, data: s.hlsCur}
		s.hlsSegs = append(s.hlsSegs, seg)
		if len(s.hlsSegs) > 6 {
			s.hlsSegs = s.hlsSegs[len(s.hlsSegs)-6:]
		}
		s.hlsCur = nil
		s.hlsCurDur = 0
	}
	s.hlsCur = append(s.hlsCur, data...)
	if !audio {
		s.hlsCurDur += durSec
	}
}

func (s *CameraStream) UpdateAudio(info *rtsp.AudioInfo) {
	cfg := streamAudioConfig(info)
	if cfg == nil {
		return
	}
	key := info.Codec + "/" + itoa(info.Clock) + "/" + itoa(info.Channels)
	s.mu.Lock()
	if s.audio == nil {
		s.audio = cfg
	}
	if s.audioSourceKey != key {
		s.audioSourceKey = key
		s.audioConv = newStreamAudioConverter(info)
	}
	s.mu.Unlock()
}

func (s *CameraStream) Audio() *mp4.AudioConfig {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.audio == nil {
		return nil
	}
	cp := *s.audio
	cp.ASC = append([]byte(nil), s.audio.ASC...)
	cp.Config = append([]byte(nil), s.audio.Config...)
	return &cp
}

func (s *CameraStream) setSPSPPS(sps, pps []byte) {
	if len(sps) == 0 || len(pps) == 0 {
		return
	}
	s.mu.Lock()
	changed := len(s.sps) == 0 || !bytesEqual(s.sps, sps) || !bytesEqual(s.pps, pps)
	s.sps = append([]byte(nil), sps...)
	s.pps = append([]byte(nil), pps...)
	s.mu.Unlock()
	_ = changed
}

func bytesEqual(a, b []byte) bool {
	if len(a) != len(b) {
		return false
	}
	for i := range a {
		if a[i] != b[i] {
			return false
		}
	}
	return true
}

// UpdateCodecs is called after a fresh RTSP session reports SPS/PPS.
func (s *CameraStream) UpdateCodecs(sps, pps []byte) { s.setSPSPPS(sps, pps) }

// Subscribe returns a channel of init + fMP4 fragments starting at the last keyframe.
func (s *CameraStream) Subscribe() chan Packet {
	s.touch()
	sub := &subscriber{ch: make(chan Packet, 512)}
	s.mu.Lock()
	if s.stopped {
		close(sub.ch)
		s.mu.Unlock()
		return sub.ch
	}
	if s.init != nil {
		sub.ch <- Packet{Init: true, Data: s.init, Codec: s.codec, SPS: s.sps, PPS: s.pps}
		for _, f := range s.ring {
			sub.ch <- Packet{Data: f.data}
		}
	}
	s.subs[sub] = struct{}{}
	s.mu.Unlock()
	return sub.ch
}

func (s *CameraStream) Unsubscribe(ch chan Packet) {
	s.mu.Lock()
	for sub := range s.subs {
		if sub.ch == ch {
			delete(s.subs, sub)
			break
		}
	}
	s.mu.Unlock()
	s.scheduleIdle()
}

// SubscribeSamples returns a channel of raw H264 access units for recording.
func (s *CameraStream) SubscribeSamples() chan rtsp.Sample {
	s.touch()
	sub := &sampleSub{ch: make(chan rtsp.Sample, 512)}
	s.mu.Lock()
	if s.stopped {
		close(sub.ch)
		s.mu.Unlock()
		return sub.ch
	}
	s.samples[sub] = struct{}{}
	s.mu.Unlock()
	return sub.ch
}

func (s *CameraStream) UnsubscribeSamples(ch chan rtsp.Sample) {
	s.mu.Lock()
	for sub := range s.samples {
		if sub.ch == ch {
			delete(s.samples, sub)
			break
		}
	}
	s.mu.Unlock()
	s.scheduleIdle()
}

func (s *CameraStream) SPS() []byte {
	s.mu.Lock()
	defer s.mu.Unlock()
	return append([]byte(nil), s.sps...)
}

func (s *CameraStream) PPS() []byte {
	s.mu.Lock()
	defer s.mu.Unlock()
	return append([]byte(nil), s.pps...)
}

// markHLSActive keeps HLS segment packing alive for a short window.
func (s *CameraStream) markHLSActive() {
	s.hlsMu.Lock()
	s.hlsLastUse = time.Now()
	s.hlsMu.Unlock()
}

// HLSPlaylist returns the m3u8 body, waiting briefly for the first segment.
func (s *CameraStream) HLSPlaylist(ctx context.Context, srcQuery string) (string, bool) {
	s.touch()
	s.markHLSActive()
	// Two keyframe intervals can be needed before the first independent segment
	// exists. Keep this below the frontend's 15 second HLS timeout.
	deadline := time.Now().Add(12 * time.Second)
	for {
		s.hlsMu.Lock()
		hasInit := len(s.hlsInit) > 0
		segs := append([]hlsSegment(nil), s.hlsSegs...)
		s.hlsMu.Unlock()
		if hasInit && len(segs) > 0 {
			maxDur := 2.0
			for _, seg := range segs {
				if seg.dur > maxDur {
					maxDur = seg.dur
				}
			}
			target := int(maxDur + 0.999)
			var b string
			b = "#EXTM3U\n#EXT-X-VERSION:7\n#EXT-X-TARGETDURATION:" + itoa(target) + "\n"
			b += "#EXT-X-MEDIA-SEQUENCE:" + utoa(segs[0].seq) + "\n"
			b += "#EXT-X-INDEPENDENT-SEGMENTS\n"
			b += `#EXT-X-MAP:URI="/api/stream-init.mp4?src=` + srcQuery + `"` + "\n"
			for _, seg := range segs {
				b += "#EXTINF:" + ftoa(seg.dur) + ",\n"
				b += "/api/stream-seg.m4s?src=" + srcQuery + "&seq=" + utoa(seg.seq) + "\n"
			}
			return b, true
		}
		if time.Now().After(deadline) || ctx.Err() != nil {
			return "", false
		}
		select {
		case <-ctx.Done():
			return "", false
		case <-time.After(100 * time.Millisecond):
		}
	}
}

func itoa(n int) string {
	if n == 0 {
		return "0"
	}
	var b [20]byte
	i := len(b)
	neg := n < 0
	if neg {
		n = -n
	}
	for n > 0 {
		i--
		b[i] = byte('0' + n%10)
		n /= 10
	}
	if neg {
		i--
		b[i] = '-'
	}
	return string(b[i:])
}

func utoa(n uint64) string {
	if n == 0 {
		return "0"
	}
	var b [20]byte
	i := len(b)
	for n > 0 {
		i--
		b[i] = byte('0' + n%10)
		n /= 10
	}
	return string(b[i:])
}

func ftoa(f float64) string {
	whole := int64(f)
	frac := int64((f - float64(whole)) * 1000)
	if frac < 0 {
		frac = -frac
	}
	s := itoa(int(whole)) + "."
	for _, div := range []int64{100, 10, 1} {
		d := frac / div
		frac %= div
		// stop trailing zeros after first decimal if exact
		s += itoa(int(d))
	}
	return trimTrailingZeros(s)
}

func trimTrailingZeros(s string) string {
	for len(s) > 0 && s[len(s)-1] == '0' {
		s = s[:len(s)-1]
	}
	if len(s) > 0 && s[len(s)-1] == '.' {
		s += "0"
	}
	return s
}

// HLSInit returns the fMP4 init segment when ready.
func (s *CameraStream) HLSInit() []byte {
	s.touch()
	s.markHLSActive()
	s.hlsMu.Lock()
	defer s.hlsMu.Unlock()
	return s.hlsInit
}

// HLSSegment returns a media segment by sequence number.
func (s *CameraStream) HLSSegment(seq uint64) []byte {
	s.touch()
	s.markHLSActive()
	s.hlsMu.Lock()
	defer s.hlsMu.Unlock()
	for _, seg := range s.hlsSegs {
		if seg.seq == seq {
			return seg.data
		}
	}
	return nil
}

// StopAll cancels all active stream loops.
func (m *Manager) StopAll() {
	m.mu.Lock()
	streams := make([]*CameraStream, 0, len(m.streams))
	for _, s := range m.streams {
		streams = append(streams, s)
	}
	m.streams = map[string]*CameraStream{}
	m.mu.Unlock()
	for _, s := range streams {
		s.stop()
	}
}
