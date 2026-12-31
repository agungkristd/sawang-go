// Package domain contains pure business rules ported from the TypeScript server.
package domain

import (
	"fmt"
	"net/url"
	"regexp"
	"strings"

	"sawang/internal/config"
)

type CameraForm struct {
	Name   string
	IP     string
	Port   int
	User   string
	Pass   string
	URL    string
	Path   string
	Xaddr  string
	Vendor string
	Serial string
	Mode   string // onvif | probe | url
}

type CameraMeta struct {
	Brand   string `json:"brand"`
	Model   string `json:"model"`
	Xaddr   string `json:"xaddr,omitempty"`
	Profile string `json:"profile,omitempty"`
	PTZ     *bool  `json:"ptz,omitempty"`
	Vendor  string `json:"vendor,omitempty"`
	Serial  string `json:"serial,omitempty"`
}

func stringField(r map[string]any, key string) string {
	if v, ok := r[key].(string); ok {
		return v
	}
	return ""
}

func portField(r map[string]any, fallback int) (int, error) {
	raw, ok := r["port"]
	if !ok || raw == nil || raw == "" {
		return fallback, nil
	}
	var n int
	switch v := raw.(type) {
	case float64:
		if v != float64(int(v)) {
			return 0, fmt.Errorf("Port harus antara 1 dan 65535.")
		}
		n = int(v)
	case int:
		n = v
	case int64:
		n = int(v)
	default:
		return 0, fmt.Errorf("Port harus antara 1 dan 65535.")
	}
	if n < 1 || n > 65535 {
		return 0, fmt.Errorf("Port harus antara 1 dan 65535.")
	}
	return n, nil
}

// ValidateCamera mirrors src/domain/camera.ts validateCamera.
func ValidateCamera(raw map[string]any) (CameraForm, error) {
	if raw == nil {
		return CameraForm{}, fmt.Errorf("Data yang dikirim tidak valid.")
	}
	name := strings.TrimSpace(stringField(raw, "name"))
	if !config.NameRE.MatchString(name) {
		return CameraForm{}, fmt.Errorf("Nama kamera hanya boleh huruf kecil, angka, - atau _, maksimal 32 karakter.")
	}
	user := stringField(raw, "user")
	pass := stringField(raw, "pass")
	u := strings.TrimSpace(stringField(raw, "url"))
	path := strings.TrimSpace(stringField(raw, "path"))
	xaddr := strings.TrimSpace(stringField(raw, "xaddr"))
	vendor := strings.ToLower(strings.TrimSpace(stringField(raw, "vendor")))
	serial := strings.TrimSpace(stringField(raw, "serial"))
	ip := strings.TrimSpace(stringField(raw, "ip"))
	if vendor != "" && !config.VendorRE.MatchString(vendor) {
		return CameraForm{}, fmt.Errorf("Merek kamera tidak valid.")
	}
	if serial != "" && !config.SerialRE.MatchString(serial) {
		return CameraForm{}, fmt.Errorf("Nomor seri tidak valid.")
	}
	if serial != "" && vendor == "" {
		return CameraForm{}, fmt.Errorf("Pilih merek kamera kalau ingin mengisi nomor seri.")
	}
	if strings.ContainsAny(user, "\r\n\x00") {
		return CameraForm{}, fmt.Errorf("Nama pengguna tidak boleh berisi baris baru.")
	}
	if strings.ContainsAny(pass, "\r\n\x00") {
		return CameraForm{}, fmt.Errorf("Kata sandi tidak boleh berisi baris baru.")
	}
	if hasWhitespace(u) || (u != "" && !rtspSchemeRE.MatchString(u)) {
		return CameraForm{}, fmt.Errorf("URL harus dimulai dengan rtsp:// atau rtsps://.")
	}
	if hasWhitespace(path) || (path != "" && !strings.HasPrefix(path, "/")) {
		return CameraForm{}, fmt.Errorf("Path harus dimulai dengan /.")
	}
	if hasWhitespace(xaddr) || (xaddr != "" && !httpSchemeRE.MatchString(xaddr)) {
		return CameraForm{}, fmt.Errorf("Alamat ONVIF harus dimulai dengan http:// atau https://.")
	}
	port, err := portField(raw, 554)
	if err != nil {
		return CameraForm{}, err
	}
	mode := "probe"
	if u != "" {
		mode = "url"
	} else if stringField(raw, "mode") == "onvif" || xaddr != "" {
		mode = "onvif"
	}
	if u == "" && ip == "" && xaddr != "" {
		if parsed, err := url.Parse(xaddr); err == nil {
			ip = parsed.Hostname()
		}
	}
	if mode != "url" && !config.IPv4RE.MatchString(ip) {
		return CameraForm{}, fmt.Errorf("Alamat IP tidak valid.")
	}
	return CameraForm{
		Name: name, IP: ip, Port: port, User: user, Pass: pass,
		URL: u, Path: path, Xaddr: xaddr, Vendor: vendor, Serial: serial, Mode: mode,
	}, nil
}

var (
	rtspSchemeRE = regexp.MustCompile(`(?i)^rtsps?://`)
	httpSchemeRE = regexp.MustCompile(`(?i)^https?://`)
)

func hasWhitespace(s string) bool {
	return strings.IndexFunc(s, func(r rune) bool {
		return r == ' ' || r == '\t' || r == '\n' || r == '\r' || r == '\v' || r == '\f'
	}) >= 0
}

var uriComponentBytes [256]bool

func init() {
	for c := range uriComponentBytes {
		ok := (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') ||
			strings.IndexByte("-_.!~*'()", byte(c)) >= 0
		uriComponentBytes[c] = ok
	}
}

// encodeURIComponent matches the JavaScript function used by the TS server.
func encodeURIComponent(s string) string {
	var b strings.Builder
	for i := range len(s) {
		c := s[i]
		if uriComponentBytes[c] {
			b.WriteByte(c)
			continue
		}
		fmt.Fprintf(&b, "%%%02X", c)
	}
	return b.String()
}

func RtspURL(c CameraForm, path string) string {
	auth := ""
	if c.User != "" {
		auth = encodeURIComponent(c.User)
		if c.Pass != "" {
			auth += ":" + encodeURIComponent(c.Pass)
		}
		auth += "@"
	}
	return fmt.Sprintf("rtsp://%s%s:%d%s", auth, c.IP, c.Port, path)
}

var urlCredsRE = regexp.MustCompile(`(?i)^((?:rtsps?|http)://)[^@/]+@`)
var urlAuthorityRE = regexp.MustCompile(`(?i)^(rtsps?://)([^/]*)`)

func MaskURL(raw string) string {
	return urlCredsRE.ReplaceAllString(raw, "${1}***@")
}

func IsCameraStream(name string) bool {
	return !strings.HasPrefix(name, "__") && !strings.HasSuffix(name, "_sub")
}

var channels101RE = regexp.MustCompile(`^(.*\/Streaming\/Channels\/)101(\?.*)?$`)
var liveCh1RE = regexp.MustCompile(`^(.*\/live\/ch00_)1(\?.*)?$`)

func SubStreamURL(raw string) (string, bool) {
	if m := channels101RE.FindStringSubmatch(raw); m != nil {
		return m[1] + "102" + m[2], true
	}
	if m := liveCh1RE.FindStringSubmatch(raw); m != nil {
		return m[1] + "0" + m[2], true
	}
	return "", false
}

func WithCreds(raw, user, pass string) string {
	if user == "" {
		return raw
	}
	m := urlAuthorityRE.FindStringSubmatch(raw)
	if m == nil || strings.Contains(m[2], "@") {
		return raw
	}
	auth := encodeURIComponent(user)
	if pass != "" {
		auth += ":" + encodeURIComponent(pass)
	}
	return m[1] + auth + "@" + m[2] + raw[len(m[0]):]
}

var (
	streamAuthRE    = regexp.MustCompile(`(?i)wrong user/pass|user/pass not provided|unauthorized|NotAuthorized|FailedAuthentication|^auth$`)
	streamNetworkRE = regexp.MustCompile(`(?i)no route to host|connection refused|dial tcp|timeout|i/o timeout|timed out|fetch failed|unable to connect|network`)
	streamBadRespRE = regexp.MustCompile(`(?i)wrong response on DESCRIBE|invalid response|malformed`)
	streamNotFoundRE = regexp.MustCompile(`(?i)404 not found|not found`)
	streamEOFRE     = regexp.MustCompile(`(?i)EOF|reset by peer|broken pipe`)
	streamPrefixRE  = regexp.MustCompile(`(?i)^streams:\s*`)
)

func StreamError(text string) string {
	switch {
	case streamAuthRE.MatchString(text):
		return "Nama pengguna atau kata sandi salah. Coba lagi dalam beberapa menit."
	case streamNetworkRE.MatchString(text):
		return "Kamera tidak bisa dihubungi. Periksa IP, port, dan koneksi jaringan."
	case streamBadRespRE.MatchString(text):
		return "Kamera memberi jawaban RTSP yang tidak dikenali. Periksa URL RTSP atau path kamera."
	case streamNotFoundRE.MatchString(text):
		return "Path RTSP tidak ditemukan. Periksa path kamera atau URL RTSP."
	case streamEOFRE.MatchString(text):
		return "Koneksi ke kamera terputus."
	}
	cleaned := strings.TrimSpace(streamPrefixRE.ReplaceAllString(text, ""))
	if cleaned == "" {
		return "Video tidak bisa dibuka."
	}
	return cleaned
}
