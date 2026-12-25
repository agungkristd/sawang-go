package rtsp

import (
	"bufio"
	"net"
	"strings"
	"testing"
	"time"
)

func fakeRTSP(t *testing.T, requireBasic bool) (string, func()) {
	t.Helper()
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	go func() {
		for {
			conn, err := ln.Accept()
			if err != nil {
				return
			}
			go func(c net.Conn) {
				defer c.Close()
				r := bufio.NewReader(c)
				reqLine, _ := r.ReadString('\n')
				auth := ""
				for {
					line, err := r.ReadString('\n')
					if err != nil || strings.TrimSpace(line) == "" {
						break
					}
					if strings.HasPrefix(strings.ToLower(line), "authorization:") {
						auth = strings.TrimSpace(line[len("authorization:"):])
					}
				}
				if requireBasic && auth == "" {
					c.Write([]byte("RTSP/1.0 401 Unauthorized\r\nCSeq: 1\r\nWWW-Authenticate: Basic realm=\"cam\"\r\n\r\n"))
					return
				}
				if requireBasic && auth != "Basic YWRtaW46cGFzcw==" {
					c.Write([]byte("RTSP/1.0 401 Unauthorized\r\nCSeq: 1\r\nWWW-Authenticate: Basic realm=\"cam\"\r\n\r\n"))
					return
				}
				_ = reqLine
				c.Write([]byte("RTSP/1.0 200 OK\r\nCSeq: 1\r\nContent-Type: application/sdp\r\n\r\nv=0\r\n"))
			}(conn)
		}
	}()
	return "rtsp://" + ln.Addr().String() + "/live", func() { _ = ln.Close() }
}

func TestProbe(t *testing.T) {
	target, closeFn := fakeRTSP(t, false)
	defer closeFn()
	if err := Probe(target, 2*time.Second); err != nil {
		t.Fatalf("plain probe: %v", err)
	}

	authTarget, closeAuth := fakeRTSP(t, true)
	defer closeAuth()
	withCreds := strings.Replace(authTarget, "rtsp://", "rtsp://admin:pass@", 1)
	if err := Probe(withCreds, 2*time.Second); err != nil {
		t.Fatalf("basic auth probe: %v", err)
	}
	bad := strings.Replace(authTarget, "rtsp://", "rtsp://admin:salah@", 1)
	if err := Probe(bad, 2*time.Second); err == nil || err.Error() != "wrong user/pass" {
		t.Fatalf("wrong pass = %v", err)
	}
}

func TestParseSDPAudioAndAACDepacketize(t *testing.T) {
	sdp := "v=0\r\nm=video 0 RTP/AVP 96\r\na=rtpmap:96 H264/90000\r\na=fmtp:96 sprop-parameter-sets=Z0LAH9oBQBboQAAAAwBAAAAPDeMLAA==,aM48gA==\r\na=control:trackID=1\r\nm=audio 0 RTP/AVP 97\r\na=rtpmap:97 MPEG4-GENERIC/16000/1\r\na=fmtp:97 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1408\r\na=control:trackID=2\r\n"
	info := parseSDP(sdp, "rtsp://192.168.1.10/live")
	if info.audio == nil || !info.audio.Present || info.audio.Clock != 16000 || info.audio.Channels != 1 {
		t.Fatalf("audio info = %+v", info.audio)
	}
	if string(info.audio.ASC) != "\x14\x08" {
		t.Fatalf("ASC = %x", info.audio.ASC)
	}
	if info.audioControl != "rtsp://192.168.1.10/live/trackID=2" {
		t.Fatalf("audio control = %q", info.audioControl)
	}
	// RFC 3640 payload: AU-headers-length=16 bits, one AU header (size 3 << 3), 3-byte AAC frame.
	payload := []byte{0x00, 0x10, 0x00, 0x18, 0x21, 0x10, 0x05}
	var got []Sample
	emitAAC(payload, 8000, func(s Sample) { got = append(got, s) })
	if len(got) != 1 || got[0].Track != 1 || got[0].PTS != 8000 || string(got[0].Data) != "\x21\x10\x05" {
		t.Fatalf("aac samples = %+v", got)
	}
	// Two AUs in one packet.
	payload2 := []byte{0x00, 0x20, 0x00, 0x10, 0x00, 0x10, 0xAA, 0xBB, 0xCC, 0xDD}
	got = nil
	emitAAC(payload2, 100, func(s Sample) { got = append(got, s) })
	if len(got) != 2 || got[0].PTS != 100 || got[1].PTS != 1124 || string(got[1].Data) != "\xCC\xDD" {
		t.Fatalf("two AUs = %+v", got)
	}
}
