// Package rtsp provides the RTSP DESCRIBE probe used by the Go camera service.
package rtsp

import (
	"bufio"
	"crypto/md5"
	"crypto/rand"
	"crypto/tls"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"net"
	"net/url"
	"regexp"
	"strings"
	"time"
)

func md5Hex(s string) string {
	sum := md5.Sum([]byte(s))
	return hex.EncodeToString(sum[:])
}

func randomHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

var digestItemRE = regexp.MustCompile(`(?i)([a-z0-9_-]+)=(?:"([^"]*)"|([^,\s]+))`)

func parseDigest(header string) map[string]string {
	idx := strings.Index(strings.ToLower(header), "digest")
	if idx < 0 {
		return nil
	}
	rest := strings.TrimSpace(header[idx+len("digest"):])
	out := map[string]string{}
	for _, m := range digestItemRE.FindAllStringSubmatch(rest, -1) {
		val := m[2]
		if val == "" {
			val = m[3]
		}
		out[strings.ToLower(m[1])] = val
	}
	if out["realm"] == "" || out["nonce"] == "" {
		return nil
	}
	return out
}

func authHeader(challenge, method, uri, user, pass string) string {
	lower := strings.ToLower(strings.TrimSpace(challenge))
	if strings.HasPrefix(lower, "basic") {
		return "Basic " + base64.StdEncoding.EncodeToString([]byte(user+":"+pass))
	}
	c := parseDigest(challenge)
	if c == nil {
		return ""
	}
	cnonce := randomHex(8)
	nc := "00000001"
	ha1 := md5Hex(user + ":" + c["realm"] + ":" + pass)
	ha2 := md5Hex(method + ":" + uri)
	qop := ""
	for _, q := range strings.Split(c["qop"], ",") {
		if strings.TrimSpace(q) == "auth" {
			qop = "auth"
			break
		}
	}
	var response string
	if qop != "" {
		response = md5Hex(ha1 + ":" + c["nonce"] + ":" + nc + ":" + cnonce + ":" + qop + ":" + ha2)
	} else {
		response = md5Hex(ha1 + ":" + c["nonce"] + ":" + ha2)
	}
	alg := c["algorithm"]
	if alg == "" {
		alg = "MD5"
	}
	parts := []string{
		`username="` + user + `"`,
		`realm="` + c["realm"] + `"`,
		`nonce="` + c["nonce"] + `"`,
		`uri="` + uri + `"`,
		`response="` + response + `"`,
		"algorithm=" + alg,
	}
	if qop != "" {
		parts = append(parts, "qop="+qop, "nc="+nc, `cnonce="`+cnonce+`"`)
	}
	if c["opaque"] != "" {
		parts = append(parts, `opaque="`+c["opaque"]+`"`)
	}
	return "Digest " + strings.Join(parts, ", ")
}

type response struct {
	status  int
	reason  string
	headers map[string]string
}

func readResponse(r *bufio.Reader) (response, error) {
	line, err := r.ReadString('\n')
	if err != nil {
		return response{}, err
	}
	line = strings.TrimRight(line, "\r\n")
	parts := strings.SplitN(line, " ", 3)
	if len(parts) < 2 || !strings.HasPrefix(parts[0], "RTSP/") {
		return response{}, fmt.Errorf("jawaban RTSP tidak dikenali: %s", line)
	}
	var code int
	if _, err := fmt.Sscanf(parts[1], "%d", &code); err != nil {
		return response{}, fmt.Errorf("jawaban RTSP tidak dikenali: %s", line)
	}
	reason := ""
	if len(parts) == 3 {
		reason = parts[2]
	}
	headers := map[string]string{}
	for {
		h, err := r.ReadString('\n')
		if err != nil {
			return response{}, err
		}
		h = strings.TrimRight(h, "\r\n")
		if h == "" {
			break
		}
		i := strings.IndexByte(h, ':')
		if i > 0 {
			headers[strings.ToLower(strings.TrimSpace(h[:i]))] = strings.TrimSpace(h[i+1:])
		}
	}
	return response{status: code, reason: reason, headers: headers}, nil
}

func describe(conn net.Conn, r *bufio.Reader, rawURL, auth string) (response, error) {
	req := "DESCRIBE " + rawURL + " RTSP/1.0\r\nCSeq: 1\r\nAccept: application/sdp\r\nUser-Agent: Sawang/1\r\n"
	if auth != "" {
		req += "Authorization: " + auth + "\r\n"
	}
	req += "\r\n"
	if _, err := conn.Write([]byte(req)); err != nil {
		return response{}, err
	}
	return readResponse(r)
}

// Probe checks that an RTSP server accepts DESCRIBE for rawURL.
func Probe(rawURL string, timeout time.Duration) error {
	u, err := url.Parse(rawURL)
	if err != nil || (u.Scheme != "rtsp" && u.Scheme != "rtsps") {
		return errors.New("URL harus dimulai dengan rtsp:// atau rtsps://.")
	}
	if timeout <= 0 {
		timeout = 8 * time.Second
	}
	host := u.Host
	if !strings.Contains(host, ":") {
		if u.Scheme == "rtsps" {
			host += ":322"
		} else {
			host += ":554"
		}
	}
	user, pass := "", ""
	if u.User != nil {
		user = u.User.Username()
		pass, _ = u.User.Password()
	}
	clean := *u
	clean.User = nil
	target := clean.String()

	dialer := &net.Dialer{Timeout: timeout}
	dial := func() (net.Conn, error) {
		if u.Scheme == "rtsps" {
			return tls.DialWithDialer(dialer, "tcp", host, &tls.Config{ServerName: u.Hostname()})
		}
		return dialer.Dial("tcp", host)
	}
	conn, err := dial()
	if err != nil {
		return err
	}
	defer func() { _ = conn.Close() }()
	_ = conn.SetDeadline(time.Now().Add(timeout))
	reader := bufio.NewReader(conn)
	res, err := describe(conn, reader, target, "")
	if err != nil {
		return err
	}
	if res.status == 401 {
		wa := res.headers["www-authenticate"]
		if user == "" {
			return errors.New("wrong user/pass")
		}
		auth := authHeader(wa, "DESCRIBE", target, user, pass)
		if auth == "" {
			return errors.New("wrong user/pass")
		}
		_ = conn.Close()
		conn, err = dial()
		if err != nil {
			return err
		}
		_ = conn.SetDeadline(time.Now().Add(timeout))
		reader = bufio.NewReader(conn)
		res, err = describe(conn, reader, target, auth)
		if err != nil {
			return err
		}
	}
	switch res.status {
	case 200:
		return nil
	case 401, 403:
		return errors.New("wrong user/pass")
	case 404:
		return errors.New("not found")
	default:
		return fmt.Errorf("%d %s", res.status, res.reason)
	}
}
