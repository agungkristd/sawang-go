// Package v380 reads V380 cameras that have no RTSP. They send H.264 over their
// own TCP protocol on port 8800.
package v380

import (
	"bufio"
	"bytes"
	"context"
	"crypto/aes"
	"crypto/rand"
	"encoding/binary"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"net"
	"net/url"
	"slices"
	"strconv"
	"strings"
	"sync"
	"time"

	"sawang/internal/rtsp"
)

const (
	// Port is the video port of the camera.
	Port = 8800
	// The homeserver version stores V380 cameras as the address of its local
	// bridge. This version connects by itself, but keeps the shared format.
	bridgeHost = "127.0.0.1:1986"
	pathPrefix = "/v380/"

	readTimeout = 8 * time.Second
)

type Camera struct {
	IP   string
	ID   uint32
	Pass string
	Port int // 0 means Port
}

func URL(cam Camera) string {
	u := url.URL{
		Scheme: "http", Host: bridgeHost, Path: pathPrefix + cam.IP,
		User: url.UserPassword(strconv.FormatUint(uint64(cam.ID), 10), cam.Pass),
	}
	return u.String()
}

func ParseURL(raw string) (Camera, bool) {
	u, err := url.Parse(raw)
	if err != nil || u.Scheme != "http" || u.Host != bridgeHost || u.User == nil {
		return Camera{}, false
	}
	ip, ok := strings.CutPrefix(u.Path, pathPrefix)
	if !ok || net.ParseIP(ip) == nil {
		return Camera{}, false
	}
	id, ok := ParseID(u.User.Username())
	if !ok {
		return Camera{}, false
	}
	pass, _ := u.User.Password()
	return Camera{IP: ip, ID: id, Pass: pass}, true
}

// ParseID reads a camera ID, which is also its username.
func ParseID(user string) (uint32, bool) {
	id, err := strconv.ParseUint(user, 10, 32)
	return uint32(id), err == nil && len(user) >= 4
}

func encrypt(key, text []byte) {
	c, err := aes.NewCipher(key)
	if err != nil {
		panic(err) // keys are always 16 bytes
	}
	for i := 0; i < len(text); i += aes.BlockSize {
		c.Encrypt(text[i:], text[i:])
	}
}

func loginRequest(id uint32, pass string) []byte {
	b := make([]byte, 520)
	binary.LittleEndian.PutUint32(b, 1167)
	binary.LittleEndian.PutUint32(b[4:], 120)
	b[8] = 31
	binary.LittleEndian.PutUint32(b[9:], 1)
	binary.LittleEndian.PutUint32(b[13:], id)
	copy(b[49:81], strconv.FormatUint(uint64(id), 10))
	seed := make([]byte, 8)
	_, _ = rand.Read(seed)
	key := []byte(hex.EncodeToString(seed))
	copy(b[81:], key)
	text := b[97:145]
	copy(text, pass)
	encrypt([]byte("macrovideo+*#!^@"), text)
	encrypt(key, text)
	return b
}

func parseLoginReply(r []byte) (ticket uint32, err error) {
	if binary.LittleEndian.Uint32(r) != 1168 {
		return 0, errors.New("invalid response")
	}
	switch result := binary.LittleEndian.Uint32(r[4:]); result {
	case 1001:
	case 1011, 1012, 1018:
		return 0, errors.New("wrong user/pass")
	case 1002:
		return 0, errors.New("Kamera V380 sedang sibuk. Coba lagi sebentar lagi.")
	default:
		return 0, fmt.Errorf("Kamera V380 menolak login (kode %d).", result)
	}
	if r[12] > 30 {
		return 0, errors.New("Kamera V380 ini memakai enkripsi yang belum didukung.")
	}
	return binary.LittleEndian.Uint32(r[13:]), nil
}

func (cam Camera) connect(deadline time.Time) (net.Conn, error) {
	port := cam.Port
	if port == 0 {
		port = Port
	}
	d := net.Dialer{Deadline: deadline}
	conn, err := d.Dial("tcp", net.JoinHostPort(cam.IP, strconv.Itoa(port)))
	if err != nil {
		return nil, err
	}
	_ = conn.SetDeadline(deadline)
	return conn, nil
}

func (cam Camera) login(deadline time.Time) (uint32, error) {
	conn, err := cam.connect(deadline)
	if err != nil {
		return 0, err
	}
	defer conn.Close()
	if _, err := conn.Write(loginRequest(cam.ID, cam.Pass)); err != nil {
		return 0, err
	}
	reply := make([]byte, 256)
	if _, err := io.ReadFull(conn, reply); err != nil {
		return 0, err
	}
	return parseLoginReply(reply)
}

// startVideo asks for the HD stream without audio.
func (cam Camera) startVideo(conn net.Conn, ticket uint32, deadline time.Time) error {
	b := make([]byte, 256)
	binary.LittleEndian.PutUint32(b, 301)
	binary.LittleEndian.PutUint32(b[4:], cam.ID)
	binary.LittleEndian.PutUint16(b[12:], 20)
	binary.LittleEndian.PutUint32(b[14:], ticket)
	binary.LittleEndian.PutUint32(b[22:], 4096) // no audio
	binary.LittleEndian.PutUint32(b[26:], 1)    // HD
	b[30], b[31], b[32] = 1, 1, 1
	if _, err := conn.Write(b); err != nil {
		return err
	}
	reply := make([]byte, 8)
	if _, err := io.ReadFull(conn, reply); err != nil {
		return err
	}
	if binary.LittleEndian.Uint32(reply) != 401 || int32(binary.LittleEndian.Uint32(reply[4:])) < 0 {
		return errors.New("invalid response")
	}
	// The rest of the reply has no fixed size. Video starts only after the next request.
	_ = conn.SetReadDeadline(time.Now().Add(300 * time.Millisecond))
	_, _ = io.Copy(io.Discard, conn)
	_ = conn.SetDeadline(deadline)
	start := make([]byte, 256)
	binary.LittleEndian.PutUint32(start, 303)
	binary.LittleEndian.PutUint16(start[4:], 0x3001)
	_, err := conn.Write(start)
	return err
}

type Client struct {
	ip    string
	conn  net.Conn
	r     *bufio.Reader
	first rtsp.Sample

	pts    uint32
	lastMS uint64
	begun  bool

	mu       sync.Mutex
	sps, pps []byte
}

// Dial logs in and waits for the first keyframe.
func Dial(cam Camera, timeout time.Duration) (*Client, error) {
	deadline := time.Now().Add(timeout)
	ticket, err := cam.login(deadline)
	if err != nil {
		return nil, err
	}
	conn, err := cam.connect(deadline)
	if err != nil {
		return nil, err
	}
	c := &Client{ip: cam.IP, conn: conn, r: bufio.NewReaderSize(conn, 64<<10)}
	if err := cam.startVideo(conn, ticket, deadline); err != nil {
		_ = conn.Close()
		return nil, err
	}
	for {
		s, err := c.next()
		if err != nil {
			_ = conn.Close()
			return nil, err
		}
		if s.Keyframe && c.SPS() != nil && c.PPS() != nil {
			c.first = s
			return c, nil
		}
	}
}

// Probe returns nil when the camera accepts the login and sends video.
func Probe(cam Camera, timeout time.Duration) error {
	c, err := Dial(cam, timeout)
	if err != nil {
		return err
	}
	return c.Close()
}

func (c *Client) SPS() []byte {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.sps
}

func (c *Client) PPS() []byte {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.pps
}

// Audio returns nil: V380 audio is not supported yet.
func (c *Client) Audio() *rtsp.AudioInfo { return nil }

func (c *Client) Close() error { return c.conn.Close() }

// running holds the video connections per camera address.
var (
	runningMu sync.Mutex
	running   = map[string][]*Client{}
)

func (c *Client) setRunning(on bool) {
	runningMu.Lock()
	defer runningMu.Unlock()
	list := slices.DeleteFunc(running[c.ip], func(o *Client) bool { return o == c })
	if on {
		list = append(list, c)
	}
	running[c.ip] = list
}

// Move turns the camera through its running video connection. x and y are above
// zero for right and up. The camera moves until it gets a zero move.
func Move(ip string, x, y float64) error {
	runningMu.Lock()
	var conn net.Conn
	if list := running[ip]; len(list) > 0 {
		conn = list[len(list)-1].conn
	}
	runningMu.Unlock()
	if conn == nil {
		return errors.New("Video kamera belum tersambung. Coba lagi sebentar lagi.")
	}
	step := func(v float64, plus, minus uint16) uint16 {
		if v > 0 {
			return plus
		} else if v < 0 {
			return minus
		}
		return 1000
	}
	b := make([]byte, 16)
	b[0], b[14] = 0xaa, 1
	binary.LittleEndian.PutUint16(b[4:], 1000)
	binary.LittleEndian.PutUint16(b[6:], 1000)
	binary.LittleEndian.PutUint16(b[8:], step(x, 1001, 1002))
	binary.LittleEndian.PutUint16(b[10:], step(y, 1003, 1004))
	_ = conn.SetWriteDeadline(time.Now().Add(readTimeout))
	_, err := conn.Write(b)
	return err
}

// ReadSamples emits video frames until ctx is cancelled or the connection ends.
func (c *Client) ReadSamples(ctx context.Context, emit func(rtsp.Sample)) error {
	stop := context.AfterFunc(ctx, func() { _ = c.conn.Close() })
	defer stop()
	c.setRunning(true)
	defer c.setRunning(false)
	emit(c.first)
	for {
		_ = c.conn.SetReadDeadline(time.Now().Add(readTimeout))
		s, err := c.next()
		if ctx.Err() != nil {
			return ctx.Err()
		}
		if err != nil {
			return err
		}
		emit(s)
	}
}

// next joins fragments until a video frame is complete.
func (c *Client) next() (rtsp.Sample, error) {
	var frame []byte
	kind, want := -1, 0
	head := make([]byte, 12)
	for {
		if _, err := io.ReadFull(c.r, head); err != nil {
			return rtsp.Sample{}, err
		}
		total := int(binary.LittleEndian.Uint16(head[3:]))
		index := int(binary.LittleEndian.Uint16(head[5:]))
		size := int(binary.LittleEndian.Uint16(head[7:]))
		if head[0] != 0x7f || size == 0 || size > 20000 || index >= total {
			return rtsp.Sample{}, errors.New("invalid response")
		}
		typ := int(head[1])
		if typ == 0x28 || typ == 0x29 {
			return rtsp.Sample{}, errors.New("Kamera V380 ini memakai H.265 yang belum didukung.")
		}
		if index == 0 && typ <= 1 {
			frame, kind, want = nil, typ, 0
		}
		// Skip audio and status packets, and the rest of a frame with a lost fragment.
		if typ != kind || index != want {
			if typ <= 1 {
				kind = -1
			}
			if _, err := c.r.Discard(size); err != nil {
				return rtsp.Sample{}, err
			}
			continue
		}
		at := len(frame)
		frame = append(frame, make([]byte, size)...)
		if _, err := io.ReadFull(c.r, frame[at:]); err != nil {
			return rtsp.Sample{}, err
		}
		if want++; want < total {
			continue
		}
		if s, ok := c.sample(frame, kind == 0); ok {
			return s, nil
		}
		kind = -1
	}
}

// sample converts a camera frame: a 16-byte header, then Annex B video.
func (c *Client) sample(frame []byte, key bool) (rtsp.Sample, bool) {
	if len(frame) <= 16 {
		return rtsp.Sample{}, false
	}
	ms := binary.LittleEndian.Uint64(frame[8:])
	data := make([]byte, 0, len(frame))
	startCode := []byte{0, 0, 1}
	rest := frame[16:]
	at := bytes.Index(rest, startCode)
	for at >= 0 {
		rest = rest[at+3:]
		at = bytes.Index(rest, startCode)
		nal := rest
		if at >= 0 {
			nal = rest[:at]
		}
		nal = bytes.TrimRight(nal, "\x00")
		if len(nal) == 0 {
			continue
		}
		switch nal[0] & 0x1f {
		case 7:
			c.mu.Lock()
			c.sps = nal
			c.mu.Unlock()
		case 8:
			c.mu.Lock()
			c.pps = nal
			c.mu.Unlock()
		case 9:
		default:
			data = binary.BigEndian.AppendUint32(data, uint32(len(nal)))
			data = append(data, nal...)
		}
	}
	if len(data) == 0 {
		return rtsp.Sample{}, false
	}
	if c.begun {
		step := int64(ms - c.lastMS)
		// The camera corrects its clock now and then; the video must not jump along.
		if step <= 0 || step >= 10_000 {
			step = 50
		}
		c.pts += uint32(step) * 90
	}
	c.begun, c.lastMS = true, ms
	return rtsp.Sample{PTS: c.pts, Data: data, Keyframe: key}, true
}

func parseSearchReply(text string) (id uint32, ok bool) {
	p := strings.Split(text, "^")
	if len(p) < 13 || p[0] != "NVDEVRESULT" {
		return 0, false
	}
	return ParseID(p[12])
}

// FindIDs asks the devices at these addresses for their V380 camera ID. It maps
// IP to ID. Each one is asked directly: broadcasts get lost on Wi-Fi when a
// camera is busy. Once a camera has answered, the probe stops after a short
// quiet period instead of waiting for the full timeout. The quiet period is
// twice the retry interval, so one more retry round always fits inside it.
func FindIDs(ips []string, timeout time.Duration) map[string]uint32 {
	found := map[string]uint32{}
	if len(ips) == 0 {
		return found
	}
	// Cameras always answer to port 10009.
	conn, err := net.ListenUDP("udp4", &net.UDPAddr{Port: 10009})
	if err != nil {
		return found
	}
	defer conn.Close()
	const retry = 400 * time.Millisecond
	const quietAfter = 2 * retry
	end := time.Now().Add(timeout)
	quietEnd := end
	buf := make([]byte, 1024)
	now := time.Now
	for len(found) < len(ips) && now().Before(end) && now().Before(quietEnd) {
		for _, ip := range ips {
			if _, ok := found[ip]; !ok {
				_, _ = conn.WriteToUDP([]byte("NVDEVSEARCH^100"), &net.UDPAddr{IP: net.ParseIP(ip), Port: 10008})
			}
		}
		_ = conn.SetReadDeadline(time.Now().Add(retry))
		for len(found) < len(ips) {
			n, from, err := conn.ReadFromUDP(buf)
			if err != nil {
				break
			}
			if id, ok := parseSearchReply(string(buf[:n])); ok && slices.Contains(ips, from.IP.String()) {
				if _, dup := found[from.IP.String()]; !dup {
					found[from.IP.String()] = id
					if q := time.Now().Add(quietAfter); q.Before(quietEnd) {
						quietEnd = q
					}
				}
			}
		}
	}
	return found
}
