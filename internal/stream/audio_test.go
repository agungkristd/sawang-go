package stream

import (
	"bytes"
	"testing"
	"time"

	"sawang/internal/configrepo"
	"sawang/internal/mp4"
	"sawang/internal/rtsp"
	"sawang/internal/testutil/rtspfake"
)

func TestStreamAudioConfigKeepsAACPassthrough(t *testing.T) {
	cfg := streamAudioConfig(&rtsp.AudioInfo{Codec: rtsp.AudioCodecAAC, Clock: 16000, Channels: 1, ASC: []byte{0x14, 0x08}})
	if cfg == nil {
		t.Fatal("AAC config is nil")
	}
	if cfg.Codec != mp4.AudioCodecAAC || cfg.SampleRate != 16000 || !bytes.Equal(cfg.ASC, []byte{0x14, 0x08}) {
		t.Fatalf("AAC config = %+v", cfg)
	}
}

func TestStreamAudioConfigConvertsG711ToFLAC(t *testing.T) {
	for _, codec := range []string{rtsp.AudioCodecPCMU, rtsp.AudioCodecPCMA} {
		cfg := streamAudioConfig(&rtsp.AudioInfo{Codec: codec, Clock: 8000, Channels: 1})
		if cfg == nil {
			t.Fatalf("%s config is nil", codec)
		}
		if cfg.Codec != mp4.AudioCodecFLAC || cfg.SampleRate != 8000 || cfg.Channels != 1 {
			t.Fatalf("%s config = %+v", codec, cfg)
		}
		if len(cfg.Config) != 38 || cfg.Config[0] != 0x80 {
			t.Fatalf("%s FLAC config len/header = %d/%02x", codec, len(cfg.Config), cfg.Config[0])
		}
	}
}

func TestStreamAudioConverterEmitsFLACFrame(t *testing.T) {
	conv := newStreamAudioConverter(&rtsp.AudioInfo{Codec: rtsp.AudioCodecPCMU, Clock: 8000, Channels: 1})
	if conv == nil {
		t.Fatal("converter is nil")
	}
	frame := conv.Convert(bytes.Repeat([]byte{0xff}, 160))
	if len(frame) == 0 {
		t.Fatal("converter returned no frame")
	}
	if frame[0] != 0xff || frame[1] != 0xf9 {
		t.Fatalf("frame sync = %x%x", frame[0], frame[1])
	}
}

func TestStreamAudioConverterRejectsUnsupportedCodec(t *testing.T) {
	if newStreamAudioConverter(&rtsp.AudioInfo{Codec: rtsp.AudioCodecAAC, Clock: 16000, Channels: 1}) != nil {
		t.Fatal("AAC must stay passthrough, not transcoded")
	}
}

func TestUpdateAudioConvertsG711SamplesBeforeFanout(t *testing.T) {
	s := newTestStream()
	s.UpdateAudio(&rtsp.AudioInfo{Codec: rtsp.AudioCodecPCMU, Clock: 8000, Channels: 1})
	cfg := s.Audio()
	if cfg == nil {
		t.Fatal("audio config is nil")
	}
	if cfg.Codec != mp4.AudioCodecFLAC || len(cfg.Config) != 38 {
		t.Fatalf("audio config = %+v", cfg)
	}
	ch := s.SubscribeSamples()
	s.handleSample(rtsp.Sample{Track: 1, PTS: 0, Data: bytes.Repeat([]byte{0xff}, 160)})
	select {
	case got := <-ch:
		if len(got.Data) == 0 || got.Data[0] != 0xff || got.Data[1] != 0xf9 {
			t.Fatalf("fanned-out audio is not a FLAC frame: %x", got.Data[:min(len(got.Data), 8)])
		}
	default:
		t.Fatal("no audio sample fanned out")
	}
}

func TestG711EndToEndConvertsToFLACBeforeFanout(t *testing.T) {
	fake := rtspfake.StartWithAudio(t, rtspfake.AudioPCMA)
	repo := configrepo.New(streamTestDataDir(t))
	if err := repo.EnsureDefault(); err != nil {
		t.Fatal(err)
	}
	manager := NewManager(repo)
	defer manager.StopAll()
	cs := manager.GetURL("preview", fake.URL)
	if cs == nil {
		t.Fatal("preview stream is nil")
	}
	ch := cs.SubscribeSamples()
	pktCh := cs.Subscribe()
	fake.Release()
	deadline := time.After(2 * time.Second)
	for {
		select {
		case sample := <-ch:
			if sample.Track != 1 {
				continue
			}
			if len(sample.Data) < 2 || sample.Data[0] != 0xff || sample.Data[1] != 0xf9 {
				t.Fatalf("audio sample is not FLAC: %x", sample.Data[:min(len(sample.Data), 8)])
			}
			cfg := cs.Audio()
			if cfg == nil || cfg.Codec != mp4.AudioCodecFLAC || cfg.SampleRate != 8000 {
				t.Fatalf("audio config = %+v", cfg)
			}
			pkt := <-pktCh
			if !pkt.Init || !bytes.Contains([]byte(pkt.Codec), []byte("flac")) {
				t.Fatalf("init packet codec = %q init=%v", pkt.Codec, pkt.Init)
			}
			return
		case <-deadline:
			t.Fatal("timed out waiting for converted PCMA audio")
		}
	}
}

func TestUpdateAudioKeepsAACSamplesPassthrough(t *testing.T) {
	s := newTestStream()
	s.UpdateAudio(&rtsp.AudioInfo{Codec: rtsp.AudioCodecAAC, Clock: 16000, Channels: 1, ASC: []byte{0x14, 0x08}})
	ch := s.SubscribeSamples()
	raw := []byte{0x21, 0x10, 0x05}
	s.handleSample(rtsp.Sample{Track: 1, PTS: 0, Data: raw})
	select {
	case got := <-ch:
		if !bytes.Equal(got.Data, raw) {
			t.Fatalf("AAC sample changed: %x", got.Data)
		}
	default:
		t.Fatal("no audio sample fanned out")
	}
}
