package stream

import (
	"bytes"
	"context"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
	"time"

	"sawang/internal/configrepo"
	"sawang/internal/rtsp"
	"sawang/internal/testutil/rtspfake"
)

func streamTestDataDir(t *testing.T) string {
	t.Helper()
	base := filepath.Join("..", "..", "tmp", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "stream-e2e-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	return dir
}

type fakeSampleStats struct {
	video     int
	audio     int
	keyframes int
	lastVideo uint32
	lastAudio uint32
}

func collectFakeSamples(t *testing.T, ch chan rtsp.Sample, wantVideo, wantAudio int) fakeSampleStats {
	t.Helper()
	var stats fakeSampleStats
	deadline := time.After(2 * time.Second)
	for stats.video < wantVideo || stats.audio < wantAudio {
		select {
		case sample, ok := <-ch:
			if !ok {
				t.Fatalf("sample subscription closed after %d video and %d audio samples", stats.video, stats.audio)
			}
			if sample.Track == 1 {
				stats.audio++
				stats.lastAudio = sample.PTS
			} else {
				stats.video++
				stats.lastVideo = sample.PTS
				if sample.Keyframe {
					stats.keyframes++
				}
			}
		case <-deadline:
			t.Fatalf("timed out after %d video and %d audio samples", stats.video, stats.audio)
		}
	}
	return stats
}

func waitForStreamPackets(t *testing.T, ch chan Packet) (init Packet, fragment Packet) {
	t.Helper()
	deadline := time.After(4 * time.Second)
	for !init.Init || len(fragment.Data) == 0 {
		select {
		case pkt, ok := <-ch:
			if !ok {
				t.Fatal("stream subscription closed before init and fragment arrived")
			}
			if pkt.Init {
				init = pkt
			} else if len(pkt.Data) > 0 && len(fragment.Data) == 0 {
				fragment = pkt
			}
		case <-deadline:
			t.Fatal("timed out waiting for fake RTSP stream packets")
		}
	}
	return init, fragment
}

func waitForHLSActive(t *testing.T, camera *CameraStream) {
	t.Helper()
	deadline := time.Now().Add(time.Second)
	for {
		camera.hlsMu.Lock()
		active := !camera.hlsLastUse.IsZero()
		camera.hlsMu.Unlock()
		if active {
			return
		}
		if time.Now().After(deadline) {
			t.Fatal("HLS playlist request did not become active")
		}
		time.Sleep(5 * time.Millisecond)
	}
}

func firstHLSSequence(t *testing.T, playlist string) uint64 {
	t.Helper()
	for _, line := range strings.Split(playlist, "\n") {
		if !strings.Contains(line, "/api/stream-seg.m4s?") {
			continue
		}
		idx := strings.Index(line, "seq=")
		if idx < 0 {
			continue
		}
		seq, err := strconv.ParseUint(strings.TrimSpace(line[idx+4:]), 10, 64)
		if err != nil {
			t.Fatalf("bad HLS sequence in %q: %v", line, err)
		}
		return seq
	}
	t.Fatalf("playlist has no media segment:\n%s", playlist)
	return 0
}

func TestFakeRTSPToStreamManagerHLS(t *testing.T) {
	server := rtspfake.Start(t)
	dir := streamTestDataDir(t)
	repo := configrepo.New(dir)
	if err := repo.EnsureDefault(); err != nil {
		t.Fatal(err)
	}
	if err := repo.PutStream("fakecam", server.URL); err != nil {
		t.Fatal(err)
	}

	manager := NewManager(repo)
	t.Cleanup(manager.StopAll)
	camera := manager.Get("fakecam")
	if camera == nil {
		t.Fatal("stream manager did not create fakecam")
	}
	packets := camera.Subscribe()
	t.Cleanup(func() { camera.Unsubscribe(packets) })
	samples := camera.SubscribeSamples()
	t.Cleanup(func() { camera.UnsubscribeSamples(samples) })

	type hlsResult struct {
		playlist string
		ok       bool
	}
	hlsCtx, hlsCancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer hlsCancel()
	hlsCh := make(chan hlsResult, 1)
	go func() {
		playlist, ok := camera.HLSPlaylist(hlsCtx, "fakecam")
		hlsCh <- hlsResult{playlist: playlist, ok: ok}
	}()
	waitForHLSActive(t, camera)
	server.Release()

	sampleStats := collectFakeSamples(t, samples, 76, 38)
	if sampleStats.keyframes != 2 || sampleStats.lastVideo != uint32(90000+75*3000) || sampleStats.lastAudio != 37*1024 {
		t.Fatalf("unexpected fake stream samples: %+v", sampleStats)
	}

	init, fragment := waitForStreamPackets(t, packets)
	if !bytes.Contains(init.Data, []byte("ftyp")) || !bytes.Contains(init.Data, []byte("moov")) {
		t.Fatal("init packet is not an fMP4 init segment")
	}
	if !bytes.Contains(init.Data, []byte("avc1")) || !bytes.Contains(init.Data, []byte("mp4a")) {
		t.Fatal("init packet does not contain both H264 and AAC tracks")
	}
	if !strings.HasPrefix(init.Codec, "avc1.") {
		t.Fatalf("unexpected codec %q", init.Codec)
	}
	if !bytes.Contains(fragment.Data, []byte("moof")) || !bytes.Contains(fragment.Data, []byte("mdat")) {
		t.Fatal("fragment packet is not an fMP4 media fragment")
	}
	if audio := camera.Audio(); audio == nil || audio.SampleRate != 16000 || audio.Channels != 1 {
		t.Fatalf("audio config = %+v", audio)
	}

	var hls hlsResult
	select {
	case hls = <-hlsCh:
	case <-time.After(5 * time.Second):
		t.Fatal("timed out waiting for HLS playlist request")
	}
	playlist, ok := hls.playlist, hls.ok
	if !ok {
		camera.hlsMu.Lock()
		initLen, segCount, curLen, curDur := len(camera.hlsInit), len(camera.hlsSegs), len(camera.hlsCur), camera.hlsCurDur
		camera.hlsMu.Unlock()
		t.Fatalf("HLS playlist was not produced (init=%d segments=%d current=%d currentDur=%v)", initLen, segCount, curLen, curDur)
	}
	for _, want := range []string{"#EXTM3U", "#EXT-X-MAP:URI=\"/api/stream-init.mp4?src=fakecam\"", "/api/stream-seg.m4s?src=fakecam&seq="} {
		if !strings.Contains(playlist, want) {
			t.Fatalf("playlist missing %q:\n%s", want, playlist)
		}
	}
	if init := camera.HLSInit(); len(init) == 0 || !bytes.Contains(init, []byte("moov")) {
		t.Fatal("HLS init segment missing or invalid")
	}
	seq := firstHLSSequence(t, playlist)
	segment := camera.HLSSegment(seq)
	if len(segment) == 0 {
		t.Fatalf("HLS segment %d missing", seq)
	}
	if !bytes.Contains(segment, []byte("moof")) || !bytes.Contains(segment, []byte("mdat")) {
		t.Fatalf("HLS segment %d is not fragmented MP4", seq)
	}
}

func TestManagerGetURLStreamsAndRemove(t *testing.T) {
	server := rtspfake.Start(t)
	dir := streamTestDataDir(t)
	repo := configrepo.New(dir)
	if err := repo.EnsureDefault(); err != nil {
		t.Fatal(err)
	}

	manager := NewManager(repo)
	t.Cleanup(manager.StopAll)
	name := "__test_ab12cd34"
	camera := manager.GetURL(name, server.URL)
	if camera == nil {
		t.Fatal("stream manager did not create an explicit-URL stream")
	}
	packets := camera.Subscribe()
	server.Release()
	init, fragment := waitForStreamPackets(t, packets)
	if !bytes.Contains(init.Data, []byte("moov")) {
		t.Fatal("explicit-URL stream did not produce an init segment")
	}
	if !bytes.Contains(fragment.Data, []byte("moof")) || !bytes.Contains(fragment.Data, []byte("mdat")) {
		t.Fatal("explicit-URL stream did not produce a media fragment")
	}

	manager.Remove(name)
	if got := manager.Get(name); got != nil {
		t.Fatal("removed explicit-URL stream was still resolvable")
	}
	deadline := time.After(time.Second)
	for {
		select {
		case _, ok := <-packets:
			if !ok {
				return
			}
		case <-deadline:
			t.Fatal("removed explicit-URL stream did not close its subscriptions")
		}
	}
}
