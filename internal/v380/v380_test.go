package v380

import (
	"bytes"
	"context"
	"crypto/aes"
	"encoding/binary"
	"encoding/hex"
	"io"
	"net"
	"strconv"
	"strings"
	"testing"
	"time"

	"sawang/internal/rtsp"
)

const testID = 12345678

func unhex(s string) []byte {
	b, err := hex.DecodeString(s)
	if err != nil {
		panic(err)
	}
	return b
}

var (
	testSPS = unhex("274de0288d6805")
	testPPS = unhex("28ee0134")
)

func mediaFrame(kind byte, ts uint64, nals ...[]byte) []byte {
	full := make([]byte, 16)
	binary.LittleEndian.PutUint64(full[8:], ts)
	for _, n := range nals {
		full = append(append(full, 0, 0, 0, 1), n...)
	}
	const size = 10
	total := (len(full) + size - 1) / size
	var out []byte
	for i := range total {
		part := full[i*size : min(len(full), (i+1)*size)]
		h := make([]byte, 12)
		h[0], h[1] = 0x7f, kind
		binary.LittleEndian.PutUint16(h[3:], uint16(total))
		binary.LittleEndian.PutUint16(h[5:], uint16(i))
		binary.LittleEndian.PutUint16(h[7:], uint16(len(part)))
		out = append(append(out, h...), part...)
	}
	return out
}

func plainPassword(field []byte) string {
	text := append([]byte(nil), field[16:64]...)
	for _, key := range [][]byte{field[:16], []byte("macrovideo+*#!^@")} {
		c, _ := aes.NewCipher(key)
		for i := 0; i < len(text); i += 16 {
			c.Decrypt(text[i:], text[i:])
		}
	}
	return string(bytes.TrimRight(text, "\x00"))
}

var moves = make(chan string, 4)

// fakeCamera checks the login like a V380 camera, then sends four frames.
func fakeCamera(t *testing.T, pass string, version byte) Camera {
	t.Helper()
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = ln.Close() })
	const ticket = 4242
	serve := func(conn net.Conn) {
		defer conn.Close()
		cmd := make([]byte, 256)
		if _, err := io.ReadFull(conn, cmd); err != nil {
			return
		}
		if binary.LittleEndian.Uint32(cmd) == 1167 {
			cmd = append(cmd, make([]byte, 264)...)
			if _, err := io.ReadFull(conn, cmd[256:]); err != nil {
				return
			}
			r := make([]byte, 256)
			binary.LittleEndian.PutUint32(r, 1168)
			result := uint32(1001)
			if string(bytes.TrimRight(cmd[49:81], "\x00")) != strconv.Itoa(testID) {
				result = 1011
			} else if plainPassword(cmd[81:145]) != pass {
				result = 1012
			}
			binary.LittleEndian.PutUint32(r[4:], result)
			r[12] = version
			binary.LittleEndian.PutUint32(r[13:], ticket)
			_, _ = conn.Write(r)
			return
		}
		r := make([]byte, 40)
		binary.LittleEndian.PutUint32(r, 401)
		if binary.LittleEndian.Uint32(cmd[14:]) == ticket {
			binary.LittleEndian.PutUint32(r[4:], 1001)
		} else {
			binary.LittleEndian.PutUint32(r[4:], 0xfffffff5)
		}
		_, _ = conn.Write(r)
		if _, err := io.ReadFull(conn, cmd); err != nil {
			return
		}
		for _, f := range [][]byte{
			mediaFrame(1, 900, unhex("21aa")), // no keyframe yet
			mediaFrame(0, 1000, testSPS, testPPS, unhex("25b80000f03fffeedd")),
			mediaFrame(0x16, 0, []byte("adpcm")),
			mediaFrame(1, 1040, unhex("21e0010203")),
			mediaFrame(1, 500_000, unhex("21e0040506")), // camera clock was corrected
		} {
			_, _ = conn.Write(f)
		}
		for { // until the client leaves
			if _, err := io.ReadFull(conn, cmd[:16]); err != nil {
				return
			}
			if binary.LittleEndian.Uint32(cmd) == 0xaa {
				moves <- hex.EncodeToString(cmd[8:12])
			}
		}
	}
	go func() {
		for {
			conn, err := ln.Accept()
			if err != nil {
				return
			}
			go serve(conn)
		}
	}()
	return Camera{IP: "127.0.0.1", ID: testID, Pass: pass, Port: ln.Addr().(*net.TCPAddr).Port}
}

func TestReadsVideoFrames(t *testing.T) {
	c, err := Dial(fakeCamera(t, "rahasia1", 3), 5*time.Second)
	if err != nil {
		t.Fatal(err)
	}
	defer c.Close()
	if !bytes.Equal(c.SPS(), testSPS) || !bytes.Equal(c.PPS(), testPPS) {
		t.Fatalf("sps %x pps %x", c.SPS(), c.PPS())
	}
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	var got []rtsp.Sample
	_ = c.ReadSamples(ctx, func(s rtsp.Sample) {
		if got = append(got, s); len(got) == 3 {
			cancel()
		}
	})
	if len(got) != 3 {
		t.Fatalf("got %d frames", len(got))
	}
	if !got[0].Keyframe || got[1].Keyframe || !bytes.Equal(got[0].Data, unhex("0000000925b80000f03fffeedd")) ||
		!bytes.Equal(got[1].Data, unhex("0000000521e0010203")) {
		t.Fatalf("frames = %+v", got)
	}
	if d := got[1].PTS - got[0].PTS; d != 40*90 {
		t.Fatalf("frame time = %d", d)
	}
	// A corrected camera clock must not open an 8 minute hole in the recording.
	if d := got[2].PTS - got[1].PTS; d == 0 || d > 90_000 {
		t.Fatalf("frame time after clock change = %d", d)
	}
}

func TestMoveUsesTheRunningVideo(t *testing.T) {
	c, err := Dial(fakeCamera(t, "rahasia1", 3), 5*time.Second)
	if err != nil {
		t.Fatal(err)
	}
	if Move("127.0.0.1", 1, 0) == nil {
		t.Fatal("moved without a running video")
	}
	ctx, cancel := context.WithCancel(context.Background())
	started, done := make(chan struct{}, 8), make(chan struct{})
	go func() {
		_ = c.ReadSamples(ctx, func(rtsp.Sample) { started <- struct{}{} })
		close(done)
	}()
	<-started
	for _, m := range []struct {
		x, y float64
		want string
	}{{0.5, 0.5, "e903eb03"}, {0, 0, "e803e803"}, {-0.5, 0, "ea03e803"}, {0, -0.5, "e803ec03"}} {
		if err := Move("127.0.0.1", m.x, m.y); err != nil {
			t.Fatal(err)
		}
		if got := <-moves; got != m.want {
			t.Fatalf("move %v,%v = %s, want %s", m.x, m.y, got, m.want)
		}
	}
	cancel()
	<-done
	if Move("127.0.0.1", 1, 0) == nil {
		t.Fatal("moved after the video stopped")
	}
}

func TestProbeErrors(t *testing.T) {
	cam := fakeCamera(t, "rahasia1", 3)
	if err := Probe(cam, 5*time.Second); err != nil {
		t.Fatal(err)
	}
	cam.Pass = "salah"
	if err := Probe(cam, 5*time.Second); err == nil || err.Error() != "wrong user/pass" {
		t.Fatalf("wrong password = %v", err)
	}
	if err := Probe(fakeCamera(t, "rahasia1", 31), 5*time.Second); err == nil || !strings.Contains(err.Error(), "enkripsi") {
		t.Fatalf("encrypted camera = %v", err)
	}
}

func TestURLRoundTrip(t *testing.T) {
	raw := URL(Camera{IP: "192.168.110.121", ID: testID, Pass: "p@ss:/#1"})
	cam, ok := ParseURL(raw)
	if !ok || cam.IP != "192.168.110.121" || cam.ID != testID || cam.Pass != "p@ss:/#1" {
		t.Fatalf("%s = %+v, %v", raw, cam, ok)
	}
	// Written by the homeserver version.
	if cam, ok := ParseURL("http://12345678:p%40ss@127.0.0.1:1986/v380/192.168.110.121"); !ok || cam.Pass != "p@ss" {
		t.Fatalf("shared address = %+v, %v", cam, ok)
	}
	for _, other := range []string{"rtsp://12345678:x@192.168.110.121/v380/1.2.3.4", "http://192.168.110.121/video", ""} {
		if _, ok := ParseURL(other); ok {
			t.Fatalf("%q is not a V380 address", other)
		}
	}
}

func TestParseSearchReply(t *testing.T) {
	id, ok := parseSearchReply("NVDEVRESULT^200^1c:bf:ce:00:00:01^192.168.110.121^255.255.255.0^192.168.110.1^5040^5050^5051^8800^7050^5040^12345678^0^1")
	if !ok || id != testID {
		t.Fatalf("reply = %d %v", id, ok)
	}
	if _, ok := parseSearchReply("NVDEVRESULT^200^x"); ok {
		t.Fatal("short reply accepted")
	}
}
