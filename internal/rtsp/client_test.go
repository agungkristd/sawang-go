package rtsp

import "testing"

func TestParseSDPAudioStaticG711Payloads(t *testing.T) {
	for _, tc := range []struct {
		name    string
		payload string
		codec   string
	}{
		{"pcmu", "0", AudioCodecPCMU},
		{"pcma", "8", AudioCodecPCMA},
	} {
		t.Run(tc.name, func(t *testing.T) {
			sdp := "v=0\r\n" +
				"m=video 0 RTP/AVP 96\r\n" +
				"a=rtpmap:96 H264/90000\r\n" +
				"a=control:trackID=0\r\n" +
				"m=audio 0 RTP/AVP " + tc.payload + "\r\n" +
				"a=control:trackID=1\r\n"
			info := parseSDP(sdp, "rtsp://example.test/live")
			if info.audio == nil {
				t.Fatal("G.711 audio not detected")
			}
			if info.audio.Codec != tc.codec {
				t.Fatalf("codec = %q, want %q", info.audio.Codec, tc.codec)
			}
			if info.audio.Clock != 8000 || info.audio.Channels != 1 {
				t.Fatalf("clock/channels = %d/%d", info.audio.Clock, info.audio.Channels)
			}
		})
	}
}

func TestParseSDPAudioDynamicG711Payload(t *testing.T) {
	sdp := "v=0\r\n" +
		"m=video 0 RTP/AVP 96\r\n" +
		"a=rtpmap:96 H264/90000\r\n" +
		"a=control:trackID=0\r\n" +
		"m=audio 0 RTP/AVP 101\r\n" +
		"a=rtpmap:101 PCMA/8000/1\r\n" +
		"a=control:trackID=1\r\n"
	info := parseSDP(sdp, "rtsp://example.test/live")
	if info.audio == nil {
		t.Fatal("dynamic PCMA audio not detected")
	}
	if info.audio.Payload != 101 || info.audio.Codec != AudioCodecPCMA || info.audio.Clock != 8000 {
		t.Fatalf("audio = %+v", info.audio)
	}
}

func TestEmitAudioPassesG711PayloadUntouched(t *testing.T) {
	payload := []byte{0xd5, 0xd5, 0xd5}
	var got []Sample
	emitAudio(&AudioInfo{Codec: AudioCodecPCMA}, payload, 12345, func(s Sample) {
		got = append(got, s)
	})
	if len(got) != 1 {
		t.Fatalf("emitted %d samples, want 1", len(got))
	}
	if got[0].PTS != 12345 || string(got[0].Data) != string(payload) || got[0].Track != 1 {
		t.Fatalf("sample = %+v", got[0])
	}
}

func TestParseSDPPrefersFirstSupportedAudioPayload(t *testing.T) {
	sdp := "v=0\r\n" +
		"m=video 0 RTP/AVP 96\r\n" +
		"a=rtpmap:96 H264/90000\r\n" +
		"a=control:trackID=0\r\n" +
		"m=audio 0 RTP/AVP 98 101\r\n" +
		"a=rtpmap:98 MPEG4-GENERIC/16000/1\r\n" +
		"a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1408\r\n" +
		"a=rtpmap:101 PCMU/8000/1\r\n" +
		"a=control:trackID=1\r\n"
	info := parseSDP(sdp, "rtsp://example.test/live")
	if info.audio == nil {
		t.Fatal("audio not detected")
	}
	if info.audio.Payload != 98 || info.audio.Codec != AudioCodecAAC || info.audio.Clock != 16000 {
		t.Fatalf("audio = %+v", info.audio)
	}
}
