package stream

import (
	"bytes"
	"encoding/binary"
	"math"
	"testing"
	"time"

	"sawang/internal/rtsp"
	"sawang/internal/testutil/rtspfake"
)

func newTestStream() *CameraStream {
	return &CameraStream{
		subs:    map[*subscriber]struct{}{},
		samples: map[*sampleSub]struct{}{},
	}
}

func feedKeyGOP(s *CameraStream, frames int, durSec float64) {
	s.handleFragment([]byte("keyframe-frag"), durSec, true)
	for range frames - 1 {
		s.handleFragment([]byte("delta-frag"), durSec, false)
	}
}

func TestHLSNotPackedWithoutViewers(t *testing.T) {
	s := newTestStream()
	s.hlsInit = []byte("init")
	// Simulate a long idle stream: many keyframes, no HLS requests.
	for range 20 {
		feedKeyGOP(s, 10, 0.2)
	}
	s.hlsMu.Lock()
	segs := len(s.hlsSegs)
	cur := len(s.hlsCur)
	s.hlsMu.Unlock()
	if segs != 0 || cur != 0 {
		t.Fatalf("inactive HLS accumulated data: segs=%d cur=%d", segs, cur)
	}
}

func TestHLSPacksAfterRequestAndStopsAfterWindow(t *testing.T) {
	s := newTestStream()
	s.hlsInit = []byte("init")
	// No activity yet: nothing accumulates.
	feedKeyGOP(s, 10, 0.2)
	s.markHLSActive()
	// First GOP after activation must start on a keyframe; feed enough
	// duration so a segment closes at the next keyframe.
	feedKeyGOP(s, 10, 0.2) // 2s of video, closes as segment at next keyframe
	feedKeyGOP(s, 1, 0.2)  // keyframe that closes the first segment
	s.hlsMu.Lock()
	segs := len(s.hlsSegs)
	firstStartsOnKey := true
	if len(s.hlsSegs) > 0 && string(s.hlsSegs[0].data[:13]) != "keyframe-frag" {
		firstStartsOnKey = false
	}
	s.hlsMu.Unlock()
	if segs == 0 {
		t.Fatal("active HLS produced no segments")
	}
	if !firstStartsOnKey {
		t.Fatal("segment does not start on a keyframe")
	}
	// Expire the window: buffered segments must be released.
	s.hlsMu.Lock()
	s.hlsLastUse = time.Now().Add(-hlsActiveWindow - time.Second)
	s.hlsMu.Unlock()
	feedKeyGOP(s, 10, 0.2)
	s.hlsMu.Lock()
	segs = len(s.hlsSegs)
	cur := len(s.hlsCur)
	s.hlsMu.Unlock()
	if segs != 0 || cur != 0 {
		t.Fatalf("expired HLS window kept data: segs=%d cur=%d", segs, cur)
	}
}

func newAudioVideoTestStream() *CameraStream {
	s := newTestStream()
	s.UpdateCodecs(rtspfake.SPS, rtspfake.PPS)
	s.UpdateAudio(&rtsp.AudioInfo{Clock: 16000, Channels: 1, ASC: []byte{0x14, 0x08}})
	return s
}

func videoSample(pts uint32, key bool) rtsp.Sample {
	nal := byte(0x41)
	if key {
		nal = 0x65
	}
	return rtsp.Sample{PTS: pts, Data: []byte{0, 0, 0, 1, nal}, Keyframe: key}
}

func audioSample(pts uint32) rtsp.Sample {
	return rtsp.Sample{Track: 1, PTS: pts, Data: []byte{0x21, 0x10, 0x05, 0x00}}
}

func feedInterleavedSamples(s *CameraStream, videoFrames, audioFrames int) {
	audio := 0
	for video := range videoFrames {
		s.handleSample(videoSample(uint32(video*3000), video == 0))
		if video%2 == 0 && audio < audioFrames {
			s.handleSample(audioSample(uint32(audio * 1024)))
			audio++
		}
	}
}

func fragmentTracks(t *testing.T, data []byte) []uint32 {
	t.Helper()
	var tracks []uint32
	for off := 0; off < len(data); {
		if off+8 > len(data) {
			t.Fatalf("truncated fragment at offset %d", off)
		}
		moofLen := int(binary.BigEndian.Uint32(data[off : off+4]))
		if moofLen < 8 || off+moofLen > len(data) || string(data[off+4:off+8]) != "moof" {
			t.Fatalf("bad moof at offset %d", off)
		}
		moof := data[off : off+moofLen]
		typeAt := bytes.Index(moof, []byte("tfhd"))
		if typeAt < 0 || typeAt+12 > len(moof) {
			t.Fatalf("fragment at offset %d has no tfhd track id", off)
		}
		tracks = append(tracks, binary.BigEndian.Uint32(moof[typeAt+8:typeAt+12]))
		off += moofLen
		if off+8 > len(data) {
			t.Fatalf("missing mdat after moof at offset %d", off)
		}
		mdatLen := int(binary.BigEndian.Uint32(data[off : off+4]))
		if mdatLen < 8 || off+mdatLen > len(data) || string(data[off+4:off+8]) != "mdat" {
			t.Fatalf("bad mdat at offset %d", off)
		}
		off += mdatLen
	}
	return tracks
}

func TestHLSDurationUsesOnlyVideoAndKeepsAudioOrder(t *testing.T) {
	s := newAudioVideoTestStream()
	s.markHLSActive()
	feedInterleavedSamples(s, 31, 16)

	s.hlsMu.Lock()
	dur := s.hlsCurDur
	cur := append([]byte(nil), s.hlsCur...)
	s.hlsMu.Unlock()
	if math.Abs(dur-1.0) > 0.05 {
		t.Fatalf("HLS duration = %v, want video-only duration near 1s", dur)
	}
	tracks := fragmentTracks(t, cur)
	if len(tracks) != 45 {
		t.Fatalf("fragment count = %d, want 30 video + 15 audio", len(tracks))
	}
	wantPrefix := []uint32{1, 1, 2, 1, 1, 2}
	for i, want := range wantPrefix {
		if tracks[i] != want {
			t.Fatalf("fragment track order prefix = %v, want %v", tracks[:len(wantPrefix)], wantPrefix)
		}
	}
	audio := 0
	for _, track := range tracks {
		if track == 2 {
			audio++
		}
	}
	if audio != 15 {
		t.Fatalf("audio fragments in segment = %d, want 15", audio)
	}
}

func TestRingItemCapCountsOnlyVideoFragments(t *testing.T) {
	s := newAudioVideoTestStream()
	feedInterleavedSamples(s, 112, 100)

	s.mu.Lock()
	ringLen := len(s.ring)
	dropped := s.ringDrop
	s.mu.Unlock()
	if dropped || ringLen == 0 {
		t.Fatalf("ring dropped a small GOP: len=%d dropped=%v", ringLen, dropped)
	}
	if ringLen <= maxRingItems {
		t.Fatalf("ring length = %d; audio fragments should be retained even past the video item cap %d", ringLen, maxRingItems)
	}
}

func TestRingDropsOversizedGOP(t *testing.T) {
	s := newTestStream()
	// A non-key fragment stream exceeding maxRingBytes must reset the ring,
	// so a new viewer waits for the next keyframe instead of a partial GOP.
	big := make([]byte, 1<<20)
	s.handleFragment(big, 1, true)
	for range 5 {
		s.handleFragment(big, 1, false)
	}
	s.mu.Lock()
	ringLen := len(s.ring)
	s.mu.Unlock()
	if ringLen != 0 {
		t.Fatalf("ring should reset when GOP exceeds budget, got %d items", ringLen)
	}
	if maxRingBytes > 3<<20 {
		t.Fatalf("ring budget too large: %d", maxRingBytes)
	}
}
