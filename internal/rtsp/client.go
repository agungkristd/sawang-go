package rtsp

import (
	"bufio"
	"context"
	"crypto/tls"
	"encoding/base64"
	"encoding/binary"
	"errors"
	"fmt"
	"io"
	"net"
	"net/url"
	"strconv"
	"strings"
	"sync"
	"time"
)

type Sample struct {
	Track    int // 0 = video (AVCC), 1 = audio (raw AAC frame)
	PTS      uint32
	Data     []byte
	Keyframe bool
}

const (
	AudioCodecAAC  = "aac"
	AudioCodecPCMU = "pcmu"
	AudioCodecPCMA = "pcma"
)

type AudioInfo struct {
	Present  bool
	Codec    string
	Payload  int
	Clock    int
	Channels int
	ASC      []byte
}

type Client struct {
	conn    net.Conn
	reader  *bufio.Reader
	writeMu sync.Mutex
	auth    string
	cseq    int
	session string
	user    string
	pass    string
	baseURL string
	control string
	payload int
	clock   int

	mu     sync.Mutex
	sps    []byte
	pps    []byte
	closed bool
	audio  *AudioInfo
}

func (c *Client) nextCSeq() int {
	c.cseq++
	return c.cseq
}

type rtspResponse struct {
	status  int
	reason  string
	headers map[string]string
	body    []byte
}

func (c *Client) readResponse(wantBody bool) (rtspResponse, error) {
	line, err := c.reader.ReadString('\n')
	if err != nil {
		return rtspResponse{}, err
	}
	line = strings.TrimRight(line, "\r\n")
	parts := strings.SplitN(line, " ", 3)
	if len(parts) < 2 || !strings.HasPrefix(parts[0], "RTSP/") {
		return rtspResponse{}, fmt.Errorf("jawaban RTSP tidak dikenali: %s", line)
	}
	code, _ := strconv.Atoi(parts[1])
	reason := ""
	if len(parts) == 3 {
		reason = parts[2]
	}
	headers := map[string]string{}
	for {
		h, err := c.reader.ReadString('\n')
		if err != nil {
			return rtspResponse{}, err
		}
		h = strings.TrimRight(h, "\r\n")
		if h == "" {
			break
		}
		if i := strings.IndexByte(h, ':'); i > 0 {
			headers[strings.ToLower(strings.TrimSpace(h[:i]))] = strings.TrimSpace(h[i+1:])
		}
	}
	var body []byte
	if wantBody {
		if n, err := strconv.Atoi(headers["content-length"]); err == nil && n > 0 {
			body = make([]byte, n)
			if _, err := io.ReadFull(c.reader, body); err != nil {
				return rtspResponse{}, err
			}
		}
	}
	return rtspResponse{status: code, reason: reason, headers: headers, body: body}, nil
}

func (c *Client) send(method, target string, extra map[string]string) error {
	cseq := c.nextCSeq()
	req := fmt.Sprintf("%s %s RTSP/1.0\r\nCSeq: %d\r\nUser-Agent: Sawang-Go/1\r\n", method, target, cseq)
	if c.session != "" {
		req += "Session: " + c.session + "\r\n"
	}
	if c.auth != "" {
		req += "Authorization: " + c.auth + "\r\n"
	}
	for k, v := range extra {
		req += k + ": " + v + "\r\n"
	}
	req += "\r\n"
	c.writeMu.Lock()
	_, err := c.conn.Write([]byte(req))
	c.writeMu.Unlock()
	return err
}

func (c *Client) request(method, target string, extra map[string]string, wantBody bool) (rtspResponse, error) {
	if err := c.send(method, target, extra); err != nil {
		return rtspResponse{}, err
	}
	res, err := c.readResponse(wantBody)
	if err != nil {
		return rtspResponse{}, err
	}
	if res.status == 401 {
		wa := res.headers["www-authenticate"]
		uri := target
		if u, err := url.Parse(target); err == nil && u.Path != "" {
			uri = u.Path
			if u.RawQuery != "" {
				uri += "?" + u.RawQuery
			}
		}
		auth := authHeader(wa, method, uri, c.user, c.pass)
		if auth == "" {
			return res, errors.New("wrong user/pass")
		}
		c.auth = auth
		if err := c.send(method, target, extra); err != nil {
			return rtspResponse{}, err
		}
		return c.readResponse(wantBody)
	}
	return res, nil
}

func decodeParamSet(s string) []byte {
	raw, err := base64.StdEncoding.DecodeString(s)
	if err != nil {
		raw, err = base64.RawStdEncoding.DecodeString(s)
		if err != nil {
			return nil
		}
	}
	return raw
}

func resolveControlURL(control, base string) string {
	if control == "" {
		return base
	}
	if strings.HasPrefix(control, "rtsp://") || strings.HasPrefix(control, "rtsps://") {
		return control
	}
	return strings.TrimRight(base, "/") + "/" + strings.TrimLeft(control, "/")
}

func ascFor(rate, channels int) []byte {
	if channels <= 0 {
		channels = 1
	}
	rates := []int{96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350}
	idx := 8
	for i, r := range rates {
		if r == rate {
			idx = i
			break
		}
	}
	bits := uint16(2)<<11 | uint16(idx)<<7 | uint16(channels)<<3
	return []byte{byte(bits >> 8), byte(bits)}
}

type sdpInfo struct {
	videoControl string
	videoPayload int
	videoClock   int
	sps, pps     []byte
	audio        *AudioInfo
	audioControl string
}

func parseSDP(body, base string) sdpInfo {
	info := sdpInfo{videoClock: 90000}
	section := ""
	audioPayloads := []int{}
	type audioFormat struct {
		codec    string
		clock    int
		channels int
	}
	formats := map[int]audioFormat{}
	fmtpASC := map[int][]byte{}
	for _, line := range strings.Split(strings.ReplaceAll(body, "\r\n", "\n"), "\n") {
		line = strings.TrimSpace(line)
		if strings.HasPrefix(line, "m=") {
			if strings.HasPrefix(line, "m=video ") {
				section = "video"
				parts := strings.Fields(line)
				if len(parts) >= 4 {
					info.videoPayload, _ = strconv.Atoi(parts[3])
				}
			} else if strings.HasPrefix(line, "m=audio ") {
				section = "audio"
				parts := strings.Fields(line)
				for _, raw := range parts[3:] {
					if pt, err := strconv.Atoi(raw); err == nil {
						audioPayloads = append(audioPayloads, pt)
					}
				}
			} else {
				section = ""
			}
			continue
		}
		if section == "" {
			continue
		}
		if strings.HasPrefix(line, "a=control:") {
			ctl := strings.TrimPrefix(line, "a=control:")
			if section == "video" {
				info.videoControl = ctl
			} else {
				info.audioControl = ctl
			}
			continue
		}
		if strings.HasPrefix(line, "a=rtpmap:") {
			rest := strings.TrimPrefix(line, "a=rtpmap:")
			parts := strings.Fields(rest)
			if len(parts) < 2 {
				continue
			}
			payloadID, _ := strconv.Atoi(parts[0])
			enc := parts[1]
			upper := strings.ToUpper(enc)
			if section == "video" && strings.HasPrefix(upper, "H264/") {
				if i := strings.Index(enc, "/"); i >= 0 {
					clk, _ := strconv.Atoi(strings.Split(enc[i+1:], "/")[0])
					if clk > 0 {
						info.videoClock = clk
					}
				}
			} else if section == "audio" {
				segs := strings.Split(enc, "/")
				if len(segs) < 2 {
					continue
				}
				format := audioFormat{clock: 8000, channels: 1}
				switch {
				case strings.HasPrefix(upper, "MPEG4-GENERIC/") || strings.HasPrefix(upper, "AAC/"):
					format.codec = AudioCodecAAC
				case strings.HasPrefix(upper, "PCMU/"):
					format.codec = AudioCodecPCMU
				case strings.HasPrefix(upper, "PCMA/"):
					format.codec = AudioCodecPCMA
				default:
					continue
				}
				if clk, err := strconv.Atoi(segs[1]); err == nil && clk > 0 {
					format.clock = clk
				}
				if len(segs) >= 3 {
					if ch, err := strconv.Atoi(segs[2]); err == nil && ch > 0 {
						format.channels = ch
					}
				}
				formats[payloadID] = format
			}
			continue
		}
		if strings.HasPrefix(line, "a=fmtp:") {
			rest := strings.TrimPrefix(line, "a=fmtp:")
			if section == "video" {
				idx := strings.Index(rest, "sprop-parameter-sets=")
				if idx < 0 {
					continue
				}
				val := rest[idx+len("sprop-parameter-sets="):]
				if j := strings.IndexAny(val, " \t;"); j >= 0 {
					val = val[:j]
				}
				for i, s := range strings.Split(strings.TrimSpace(val), ",") {
					raw := decodeParamSet(s)
					if raw == nil {
						continue
					}
					if i == 0 {
						info.sps = raw
					} else if i == 1 {
						info.pps = raw
					}
				}
			} else if section == "audio" {
				fields := strings.Fields(rest)
				if len(fields) == 0 {
					continue
				}
				payloadID, _ := strconv.Atoi(fields[0])
				if idx := strings.Index(rest, "config="); idx >= 0 {
					val := rest[idx+len("config="):]
					if j := strings.IndexAny(val, " \t;"); j >= 0 {
						val = val[:j]
					}
					if raw := hexDecode(strings.TrimSpace(val)); len(raw) > 0 {
						fmtpASC[payloadID] = raw
					}
				}
			}
		}
	}
	for _, pt := range audioPayloads {
		format, ok := formats[pt]
		if !ok {
			switch pt {
			case 0:
				format = audioFormat{codec: AudioCodecPCMU, clock: 8000, channels: 1}
			case 8:
				format = audioFormat{codec: AudioCodecPCMA, clock: 8000, channels: 1}
			default:
				continue
			}
		}
		audio := &AudioInfo{
			Present: true, Codec: format.codec, Payload: pt,
			Clock: format.clock, Channels: format.channels,
		}
		if format.codec == AudioCodecAAC {
			audio.ASC = fmtpASC[pt]
			if len(audio.ASC) == 0 {
				audio.ASC = ascFor(audio.Clock, audio.Channels)
			}
		}
		info.audio = audio
		break
	}
	info.videoControl = resolveControlURL(info.videoControl, base)
	info.audioControl = resolveControlURL(info.audioControl, base)
	return info
}

func hexDecode(s string) []byte {
	if len(s)%2 != 0 || len(s) == 0 {
		return nil
	}
	out := make([]byte, len(s)/2)
	for i := range out {
		hi := hexVal(s[i*2])
		lo := hexVal(s[i*2+1])
		if hi < 0 || lo < 0 {
			return nil
		}
		out[i] = byte(hi<<4 | lo)
	}
	return out
}

func hexVal(c byte) int {
	switch {
	case c >= '0' && c <= '9':
		return int(c - '0')
	case c >= 'a' && c <= 'f':
		return int(c-'a') + 10
	case c >= 'A' && c <= 'F':
		return int(c-'A') + 10
	}
	return -1
}

// Dial connects, describes, sets up and starts playing an RTSP H264 stream over TCP.
func Dial(rawURL string, timeout time.Duration) (*Client, error) {
	if timeout <= 0 {
		timeout = 8 * time.Second
	}
	u, err := url.Parse(rawURL)
	if err != nil || (u.Scheme != "rtsp" && u.Scheme != "rtsps") {
		return nil, errors.New("URL harus dimulai dengan rtsp:// atau rtsps://.")
	}
	user, pass := "", ""
	if u.User != nil {
		user = u.User.Username()
		pass, _ = u.User.Password()
	}
	clean := *u
	clean.User = nil
	target := clean.String()
	host := u.Host
	if !strings.Contains(host, ":") {
		if u.Scheme == "rtsps" {
			host += ":322"
		} else {
			host += ":554"
		}
	}
	dialer := &net.Dialer{Timeout: timeout}
	var conn net.Conn
	if u.Scheme == "rtsps" {
		conn, err = tls.DialWithDialer(dialer, "tcp", host, &tls.Config{ServerName: u.Hostname()})
	} else {
		conn, err = dialer.Dial("tcp", host)
	}
	if err != nil {
		return nil, err
	}
	c := &Client{conn: conn, reader: bufio.NewReader(conn), payload: 96, clock: 90000, user: user, pass: pass}
	_ = conn.SetDeadline(time.Now().Add(timeout))
	res, err := c.request("DESCRIBE", target, map[string]string{"Accept": "application/sdp"}, true)
	if err != nil {
		_ = conn.Close()
		return nil, err
	}
	if res.status != 200 {
		_ = conn.Close()
		if res.status == 401 || res.status == 403 {
			return nil, errors.New("wrong user/pass")
		}
		if res.status == 404 {
			return nil, errors.New("not found")
		}
		return nil, fmt.Errorf("%d %s", res.status, res.reason)
	}
	base := res.headers["content-base"]
	if base == "" {
		base = target
		if i := strings.Index(base, "://"); i >= 0 {
			rest := base[i+3:]
			if j := strings.IndexByte(rest, '/'); j >= 0 {
				base = base[:i+3+j]
			} else {
				base += "/"
			}
		}
	}
	sdp := parseSDP(string(res.body), base)
	control := sdp.videoControl
	if sdp.videoPayload > 0 {
		c.payload = sdp.videoPayload
	}
	if sdp.videoClock > 0 {
		c.clock = sdp.videoClock
	}
	c.sps = sdp.sps
	c.pps = sdp.pps
	c.baseURL = base
	setup, err := c.request("SETUP", control, map[string]string{"Transport": "RTP/AVP/TCP;unicast;interleaved=0-1"}, false)
	if err != nil {
		_ = conn.Close()
		return nil, err
	}
	if setup.status != 200 {
		_ = conn.Close()
		if setup.status == 401 || setup.status == 403 {
			return nil, errors.New("wrong user/pass")
		}
		return nil, fmt.Errorf("SETUP gagal: %d %s", setup.status, setup.reason)
	}
	ctrlURL := control
	sess := setup.headers["session"]
	if i := strings.IndexByte(sess, ';'); i >= 0 {
		sess = sess[:i]
	}
	c.session = strings.TrimSpace(sess)
	_ = ctrlURL
	if sdp.audio != nil {
		audioSetup, aerr := c.request("SETUP", sdp.audioControl, map[string]string{"Transport": "RTP/AVP/TCP;unicast;interleaved=2-3"}, false)
		if aerr == nil && audioSetup.status == 200 {
			c.audio = sdp.audio
		}
	}
	play, err := c.request("PLAY", target, map[string]string{"Range": "npt=0.000-"}, false)
	if err != nil {
		_ = conn.Close()
		return nil, err
	}
	if play.status != 200 {
		_ = conn.Close()
		if play.status == 401 || play.status == 403 {
			return nil, errors.New("wrong user/pass")
		}
		return nil, fmt.Errorf("PLAY gagal: %d %s", play.status, play.reason)
	}
	_ = conn.SetDeadline(time.Time{})
	return c, nil
}

func (c *Client) SPS() []byte {
	c.mu.Lock()
	defer c.mu.Unlock()
	return append([]byte(nil), c.sps...)
}

func (c *Client) PPS() []byte {
	c.mu.Lock()
	defer c.mu.Unlock()
	return append([]byte(nil), c.pps...)
}

func (c *Client) Audio() *AudioInfo {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.audio == nil {
		return nil
	}
	cp := *c.audio
	cp.ASC = append([]byte(nil), c.audio.ASC...)
	return &cp
}

func (c *Client) Close() error {
	c.mu.Lock()
	if c.closed {
		c.mu.Unlock()
		return nil
	}
	c.closed = true
	c.mu.Unlock()
	return c.conn.Close()
}

type h264AU struct {
	ts    uint32
	nals  [][]byte
	key   bool
	bytes int
}

// ReadSamples depacketizes RTP/H264 into access units until ctx is cancelled or the connection ends.
func (c *Client) ReadSamples(ctx context.Context, emit func(Sample)) error {
	stop := make(chan struct{})
	defer close(stop)
	go func() {
		select {
		case <-ctx.Done():
			_ = c.Close()
		case <-stop:
		}
	}()
	var au h264AU
	active := false
	var fu []byte
	flush := func() {
		if !active || len(au.nals) == 0 {
			active = false
			return
		}
		buf := make([]byte, 0, au.bytes)
		for _, nal := range au.nals {
			buf = binary.BigEndian.AppendUint32(buf, uint32(len(nal)))
			buf = append(buf, nal...)
		}
		if len(buf) > 0 {
			emit(Sample{PTS: au.ts, Data: buf, Keyframe: au.key})
		}
		active = false
	}
	addNAL := func(nal []byte) {
		if len(nal) == 0 {
			return
		}
		t := nal[0] & 0x1f
		if t == 7 {
			c.mu.Lock()
			if len(c.sps) == 0 || !bytesEqual(c.sps, nal) {
				c.sps = append([]byte(nil), nal...)
			}
			c.mu.Unlock()
			return
		}
		if t == 8 {
			c.mu.Lock()
			if len(c.pps) == 0 || !bytesEqual(c.pps, nal) {
				c.pps = append([]byte(nil), nal...)
			}
			c.mu.Unlock()
			return
		}
		if t == 9 {
			return
		}
		if t == 5 {
			au.key = true
		}
		au.nals = append(au.nals, nal)
		au.bytes += len(nal) + 4
	}
	buf := make([]byte, 65536)
	readErr := func(err error) error {
		flush()
		select {
		case <-ctx.Done():
			return ctx.Err()
		default:
			return err
		}
	}
	for {
		first, err := c.reader.ReadByte()
		if err != nil {
			return readErr(err)
		}
		if first != '$' {
			if _, err := c.reader.ReadString('\n'); err != nil {
				return readErr(err)
			}
			continue
		}
		hdr := make([]byte, 3)
		if _, err := io.ReadFull(c.reader, hdr); err != nil {
			return readErr(err)
		}
		channel := hdr[0]
		length := int(binary.BigEndian.Uint16(hdr[1:]))
		if length > len(buf) {
			buf = make([]byte, length)
		}
		if _, err := io.ReadFull(c.reader, buf[:length]); err != nil {
			return readErr(err)
		}
		if (channel != 0 && channel != 2) || length < 12 {
			continue
		}
		rtp := buf[:length]
		if rtp[0]>>6 != 2 {
			continue
		}
		marker := rtp[1]&0x80 != 0
		csrc := int(rtp[0] & 0x0f)
		off := 12 + csrc*4
		if rtp[0]&0x10 != 0 {
			if off+4 > len(rtp) {
				continue
			}
			extWords := int(binary.BigEndian.Uint16(rtp[off+2:]))
			off += 4 + extWords*4
		}
		if off >= len(rtp) {
			continue
		}
		ts := binary.BigEndian.Uint32(rtp[4:8])
		payload := rtp[off:]
		if channel == 2 {
			if c.audio != nil {
				emitAudio(c.audio, payload, ts, emit)
			}
			continue
		}
		if !active {
			active = true
			au = h264AU{ts: ts}
		} else if au.ts != ts {
			flush()
			active = true
			au = h264AU{ts: ts}
		}
		switch payload[0] & 0x1f {
		case 24: // STAP-A
			o := 1
			for o+2 <= len(payload) {
				n := int(binary.BigEndian.Uint16(payload[o:]))
				o += 2
				if n <= 0 || o+n > len(payload) {
					break
				}
				addNAL(append([]byte(nil), payload[o:o+n]...))
				o += n
			}
		case 28: // FU-A
			if len(payload) < 2 {
				continue
			}
			fuHdr := payload[1]
			start := fuHdr&0x80 != 0
			end := fuHdr&0x40 != 0
			typ := fuHdr & 0x1f
			if start {
				fu = []byte{payload[0]&0xe0 | typ}
				fu = append(fu, payload[2:]...)
			} else if len(fu) > 0 {
				fu = append(fu, payload[2:]...)
			}
			if end && len(fu) > 0 {
				addNAL(fu)
				fu = nil
			}
		default:
			if payload[0]&0x80 != 0 {
				continue
			}
			addNAL(append([]byte(nil), payload...))
		}
		if marker {
			flush()
		}
	}
}

// emitAudio depacketizes supported audio payloads. AAC uses RFC 3640 framing;
// G.711 payloads are already complete samples and pass through unchanged.
func emitAudio(info *AudioInfo, payload []byte, ts uint32, emit func(Sample)) {
	if info.Codec == AudioCodecPCMU || info.Codec == AudioCodecPCMA {
		if len(payload) > 0 {
			emit(Sample{Track: 1, PTS: ts, Data: append([]byte(nil), payload...), Keyframe: true})
		}
		return
	}
	emitAAC(payload, ts, emit)
}

// emitAAC depacketizes RFC 3640 AAC (MPEG4-GENERIC) RTP payloads into raw AAC frames.
func emitAAC(payload []byte, ts uint32, emit func(Sample)) {
	if len(payload) < 2 {
		return
	}
	bits := int(binary.BigEndian.Uint16(payload[:2]))
	hdrBytes := (bits + 7) / 8
	off := 2 + hdrBytes
	if off > len(payload) {
		return
	}
	if bits == 0 {
		if off < len(payload) {
			emit(Sample{Track: 1, PTS: ts, Data: append([]byte(nil), payload[off:]...), Keyframe: true})
		}
		return
	}
	n := bits / 16
	sizes := make([]int, 0, n)
	for i := 0; i < n && 2+i*2+2 <= len(payload); i++ {
		h := binary.BigEndian.Uint16(payload[2+i*2:])
		sizes = append(sizes, int(h>>3)&0x1fff)
	}
	for i, size := range sizes {
		if size <= 0 || off+size > len(payload) {
			break
		}
		frame := append([]byte(nil), payload[off:off+size]...)
		off += size
		emit(Sample{Track: 1, PTS: ts + uint32(i*1024), Data: frame, Keyframe: true})
	}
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
