// Package ws is a small WebSocket server implementation (stdlib only) for MSE streaming.
package ws

import (
	"bufio"
	"crypto/sha1"
	"encoding/base64"
	"encoding/binary"
	"errors"
	"io"
	"net"
	"net/http"
	"strings"
	"sync"
)

const guid = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"

type Conn struct {
	net.Conn
	br     *bufio.Reader
	mu     sync.Mutex
	closed bool
}

func Upgrade(w http.ResponseWriter, r *http.Request) (*Conn, error) {
	if !strings.EqualFold(r.Header.Get("Upgrade"), "websocket") || r.Header.Get("Sec-WebSocket-Key") == "" {
		return nil, errors.New("bukan permintaan WebSocket")
	}
	hj, ok := w.(http.Hijacker)
	if !ok {
		return nil, errors.New("hijack tidak didukung")
	}
	conn, rw, err := hj.Hijack()
	if err != nil {
		return nil, err
	}
	key := r.Header.Get("Sec-WebSocket-Key")
	h := sha1.Sum([]byte(key + guid))
	accept := base64.StdEncoding.EncodeToString(h[:])
	resp := "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + accept + "\r\n\r\n"
	if _, err := rw.WriteString(resp); err != nil {
		_ = conn.Close()
		return nil, err
	}
	if err := rw.Flush(); err != nil {
		_ = conn.Close()
		return nil, err
	}
	return &Conn{Conn: conn, br: rw.Reader}, nil
}

func (c *Conn) writeFrame(opcode byte, payload []byte) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.closed {
		return net.ErrClosed
	}
	var head []byte
	head = append(head, 0x80|opcode)
	n := len(payload)
	switch {
	case n < 126:
		head = append(head, byte(n))
	case n <= 0xffff:
		head = append(head, 126)
		head = append(head, byte(n>>8), byte(n))
	default:
		head = append(head, 127)
		var b [8]byte
		binary.BigEndian.PutUint64(b[:], uint64(n))
		head = append(head, b[:]...)
	}
	if _, err := c.Conn.Write(append(head, payload...)); err != nil {
		c.closed = true
		return err
	}
	return nil
}

func (c *Conn) WriteText(s string) error  { return c.writeFrame(0x1, []byte(s)) }
func (c *Conn) WriteBinary(b []byte) error { return c.writeFrame(0x2, b) }

// ReadMessage returns the next complete text/binary message (opcode 1 or 2).
func (c *Conn) ReadMessage() (byte, []byte, error) {
	var msg []byte
	var msgOp byte
	for {
		var hdr [2]byte
		if _, err := io.ReadFull(c.br, hdr[:]); err != nil {
			return 0, nil, err
		}
		fin := hdr[0]&0x80 != 0
		op := hdr[0] & 0x0f
		masked := hdr[1]&0x80 != 0
		length := uint64(hdr[1] & 0x7f)
		switch length {
		case 126:
			var b [2]byte
			if _, err := io.ReadFull(c.br, b[:]); err != nil {
				return 0, nil, err
			}
			length = uint64(binary.BigEndian.Uint16(b[:]))
		case 127:
			var b [8]byte
			if _, err := io.ReadFull(c.br, b[:]); err != nil {
				return 0, nil, err
			}
			length = binary.BigEndian.Uint64(b[:])
		}
		if length > 4<<20 {
			return 0, nil, errors.New("frame terlalu besar")
		}
		var mask [4]byte
		if masked {
			if _, err := io.ReadFull(c.br, mask[:]); err != nil {
				return 0, nil, err
			}
		}
		payload := make([]byte, length)
		if _, err := io.ReadFull(c.br, payload); err != nil {
			return 0, nil, err
		}
		if masked {
			for i := range payload {
				payload[i] ^= mask[i%4]
			}
		}
		switch op {
		case 0x8: // close
			_ = c.writeFrame(0x8, nil)
			return 0, nil, io.EOF
		case 0x9: // ping
			_ = c.writeFrame(0xA, payload)
			continue
		case 0xA: // pong
			continue
		case 0x0: // continuation
			if msgOp == 0 {
				continue
			}
			msg = append(msg, payload...)
		case 0x1, 0x2:
			msgOp = op
			msg = append([]byte(nil), payload...)
		}
		if fin && msgOp != 0 {
			return msgOp, msg, nil
		}
	}
}

func (c *Conn) Close() error {
	_ = c.writeFrame(0x8, nil)
	c.mu.Lock()
	c.closed = true
	c.mu.Unlock()
	return c.Conn.Close()
}
