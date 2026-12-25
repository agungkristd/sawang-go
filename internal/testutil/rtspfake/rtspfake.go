// Package rtspfake provides a small RTSP server for integration tests.
package rtspfake

import (
	"bufio"
	"bytes"
	"encoding/base64"
	"encoding/binary"
	"fmt"
	"io"
	"net"
	"strconv"
	"strings"
	"sync"
	"testing"
)

var (
	SPS = []byte{0x67, 0x42, 0xc0, 0x1f, 0xda, 0x01, 0x40, 0x16, 0xe8, 0x40, 0x00, 0x00, 0x03, 0x00, 0x40, 0x00, 0x00, 0x0f, 0x03, 0xc6, 0x0c, 0x80}
	PPS = []byte{0x68, 0xce, 0x3c, 0x80}
)

type AudioCodec string

const (
	AudioAAC  AudioCodec = "aac"
	AudioPCMA AudioCodec = "pcma"
	AudioPCMU AudioCodec = "pcmu"
)

type Server struct {
	URL string

	audioCodec  AudioCodec
	ln          net.Listener
	release     chan struct{}
	releaseOnce sync.Once
	mu          sync.Mutex
	conns       map[net.Conn]struct{}
	closed      bool
}

func Start(t testing.TB) *Server {
	t.Helper()
	return StartWithAudio(t, AudioAAC)
}

func StartWithAudio(t testing.TB, codec AudioCodec) *Server {
	t.Helper()
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	s := &Server{
		URL:        "rtsp://" + ln.Addr().String() + "/live",
		audioCodec: codec,
		ln:         ln,
		release:    make(chan struct{}),
		conns:      map[net.Conn]struct{}{},
	}
	go func() {
		for {
			conn, err := ln.Accept()
			if err != nil {
				return
			}
			s.mu.Lock()
			if s.closed {
				s.mu.Unlock()
				_ = conn.Close()
				continue
			}
			s.conns[conn] = struct{}{}
			s.mu.Unlock()
			go s.handle(conn)
		}
	}()
	t.Cleanup(s.Close)
	return s
}

// Release starts media playback for every current and future PLAY request.
func (s *Server) Release() {
	s.releaseOnce.Do(func() { close(s.release) })
}

func (s *Server) Close() {
	s.mu.Lock()
	if s.closed {
		s.mu.Unlock()
		return
	}
	s.closed = true
	conns := make([]net.Conn, 0, len(s.conns))
	for conn := range s.conns {
		conns = append(conns, conn)
	}
	s.mu.Unlock()
	_ = s.ln.Close()
	for _, conn := range conns {
		_ = conn.Close()
	}
}

func readRequest(r *bufio.Reader) (method, target string, headers map[string]string, err error) {
	line, err := r.ReadString('\n')
	if err != nil {
		return "", "", nil, err
	}
	parts := strings.Fields(strings.TrimSpace(line))
	if len(parts) < 3 {
		return "", "", nil, fmt.Errorf("bad request line %q", line)
	}
	method, target = parts[0], parts[1]
	headers = map[string]string{}
	for {
		line, err = r.ReadString('\n')
		if err != nil {
			return "", "", nil, err
		}
		line = strings.TrimRight(line, "\r\n")
		if line == "" {
			return method, target, headers, nil
		}
		if i := strings.IndexByte(line, ':'); i > 0 {
			headers[strings.ToLower(strings.TrimSpace(line[:i]))] = strings.TrimSpace(line[i+1:])
		}
	}
}

func writeResponse(w io.Writer, cseq, status, reason string, headers map[string]string, body []byte) error {
	var b strings.Builder
	b.WriteString("RTSP/1.0 " + status + " " + reason + "\r\n")
	b.WriteString("CSeq: " + cseq + "\r\n")
	for k, v := range headers {
		b.WriteString(k + ": " + v + "\r\n")
	}
	if body != nil {
		b.WriteString("Content-Length: " + strconv.Itoa(len(body)) + "\r\n")
	}
	b.WriteString("\r\n")
	if _, err := io.WriteString(w, b.String()); err != nil {
		return err
	}
	if len(body) > 0 {
		_, err := w.Write(body)
		return err
	}
	return nil
}

func sdp(codec AudioCodec) string {
	sps := base64.StdEncoding.EncodeToString(SPS)
	pps := base64.StdEncoding.EncodeToString(PPS)
	video := "v=0\r\n" +
		"o=- 0 0 IN IP4 127.0.0.1\r\n" +
		"s=Sawang fake camera\r\n" +
		"c=IN IP4 0.0.0.0\r\n" +
		"t=0 0\r\n" +
		"m=video 0 RTP/AVP 96\r\n" +
		"a=rtpmap:96 H264/90000\r\n" +
		"a=fmtp:96 packetization-mode=1;sprop-parameter-sets=" + sps + "," + pps + "\r\n" +
		"a=control:trackID=0\r\n"
	switch codec {
	case AudioPCMA:
		return video + "m=audio 0 RTP/AVP 8\r\n" +
			"a=control:trackID=1\r\n"
	case AudioPCMU:
		return video + "m=audio 0 RTP/AVP 0\r\n" +
			"a=control:trackID=1\r\n"
	default:
		return video + "m=audio 0 RTP/AVP 97\r\n" +
			"a=rtpmap:97 MPEG4-GENERIC/16000/1\r\n" +
			"a=fmtp:97 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1408\r\n" +
			"a=control:trackID=1\r\n"
	}
}

func writeInterleavedRTP(w io.Writer, channel byte, payloadType byte, seq uint16, ts uint32, payload []byte, marker bool) error {
	rtp := make([]byte, 12+len(payload))
	rtp[0] = 0x80
	rtp[1] = payloadType
	if marker {
		rtp[1] |= 0x80
	}
	binary.BigEndian.PutUint16(rtp[2:4], seq)
	binary.BigEndian.PutUint32(rtp[4:8], ts)
	binary.BigEndian.PutUint32(rtp[8:12], 0x1530)
	copy(rtp[12:], payload)

	frame := make([]byte, 4+len(rtp))
	frame[0] = '$'
	frame[1] = channel
	binary.BigEndian.PutUint16(frame[2:4], uint16(len(rtp)))
	copy(frame[4:], rtp)
	_, err := w.Write(frame)
	return err
}

func streamMedia(w io.Writer, codec AudioCodec) error {
	keyNAL := []byte{0x65, 0x88, 0x84, 0x21, 0xa0}
	deltaNAL := []byte{0x41, 0x9a, 0x22, 0x11, 0x34}
	aacFrame := []byte{0x21, 0x10, 0x05, 0x00}
	audioPT := byte(97)
	audioStep := uint32(1024)
	audioPayload := func() []byte {
		sizeHeader := uint16(len(aacFrame) << 3)
		payload := []byte{0x00, 0x10, byte(sizeHeader >> 8), byte(sizeHeader)}
		return append(payload, aacFrame...)
	}
	if codec == AudioPCMA {
		audioPT = 8
		audioStep = 160
		audioPayload = func() []byte { return bytes.Repeat([]byte{0xd5}, 160) }
	} else if codec == AudioPCMU {
		audioPT = 0
		audioStep = 160
		audioPayload = func() []byte { return bytes.Repeat([]byte{0xff}, 160) }
	}
	var videoSeq, audioSeq uint16
	var audioTS uint32
	for frame := range 76 {
		videoTS := uint32(90000 + frame*3000)
		nal := deltaNAL
		if frame%60 == 0 {
			nal = keyNAL
		}
		if err := writeInterleavedRTP(w, 0, 96, videoSeq, videoTS, nal, true); err != nil {
			return err
		}
		videoSeq++
		if frame%2 == 0 {
			if err := writeInterleavedRTP(w, 2, audioPT, audioSeq, audioTS, audioPayload(), true); err != nil {
				return err
			}
			audioSeq++
			audioTS += audioStep
		}
	}
	return nil
}

func (s *Server) handle(conn net.Conn) {
	defer func() {
		s.mu.Lock()
		delete(s.conns, conn)
		s.mu.Unlock()
		_ = conn.Close()
	}()
	r := bufio.NewReader(conn)
	for {
		method, target, headers, err := readRequest(r)
		if err != nil {
			return
		}
		cseq := headers["cseq"]
		if cseq == "" {
			cseq = "1"
		}
		switch method {
		case "DESCRIBE":
			body := []byte(sdp(s.audioCodec))
			if err := writeResponse(conn, cseq, "200", "OK", map[string]string{
				"Content-Type": "application/sdp",
				"Content-Base": target,
			}, body); err != nil {
				return
			}
		case "SETUP":
			transport := headers["transport"]
			if err := writeResponse(conn, cseq, "200", "OK", map[string]string{
				"Session":   "sawang-e2e",
				"Transport": transport,
			}, nil); err != nil {
				return
			}
		case "PLAY":
			if err := writeResponse(conn, cseq, "200", "OK", map[string]string{"Session": "sawang-e2e"}, nil); err != nil {
				return
			}
			<-s.release
			if err := streamMedia(conn, s.audioCodec); err != nil {
				return
			}
			for {
				if _, err := r.ReadByte(); err != nil {
					return
				}
			}
		default:
			if err := writeResponse(conn, cseq, "405", "Method Not Allowed", nil, nil); err != nil {
				return
			}
		}
	}
}
