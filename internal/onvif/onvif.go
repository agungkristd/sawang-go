// Package onvif ports the TypeScript ONVIF SOAP client used for discovery/probing and PTZ.
package onvif

import (
	"crypto/md5"
	"crypto/rand"
	"crypto/sha1"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"time"

	"sawang/internal/domain"
)

type Creds struct {
	User string
	Pass string
}

type Profile struct {
	Token    string `json:"token"`
	Name     string `json:"name"`
	Encoding string `json:"encoding"`
	Width    int    `json:"width"`
	Height   int    `json:"height"`
}

type Result struct {
	URL     string `json:"url"`
	Brand   string `json:"brand"`
	Model   string `json:"model"`
	Profile string `json:"profile"`
	Token   string `json:"token"`
	PTZ     bool   `json:"ptz"`
}

const envelopeNS = `xmlns:s="http://www.w3.org/2003/05/soap-envelope" xmlns:tds="http://www.onvif.org/ver10/device/wsdl" xmlns:trt="http://www.onvif.org/ver10/media/wsdl" xmlns:tt="http://www.onvif.org/ver10/schema"`

var xmlEscaper = strings.NewReplacer("<", "&lt;", ">", "&gt;", "&", "&amp;", `"`, "&quot;", "'", "&apos;")

func escapeXML(s string) string { return xmlEscaper.Replace(s) }

func decodeXML(s string) string {
	r := strings.NewReplacer("&lt;", "<", "&gt;", ">", "&quot;", `"`, "&apos;", "'", "&amp;", "&")
	return r.Replace(s)
}

func wsSecurity(user, pass string, nonce []byte, created string) string {
	if nonce == nil {
		nonce = make([]byte, 16)
		_, _ = rand.Read(nonce)
	}
	if created == "" {
		created = time.Now().UTC().Format("2006-01-02T15:04:05Z")
	}
	h := sha1.New()
	h.Write(nonce)
	h.Write([]byte(created))
	h.Write([]byte(pass))
	digest := base64.StdEncoding.EncodeToString(h.Sum(nil))
	return `<Security s:mustUnderstand="1" xmlns="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"><UsernameToken><Username>` +
		escapeXML(user) + `</Username><Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordDigest">` +
		digest + `</Password><Nonce EncodingType="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-soap-message-security-1.0#Base64Binary">` +
		base64.StdEncoding.EncodeToString(nonce) + `</Nonce><Created>` + created + `</Created></UsernameToken></Security>`
}

func Envelope(body string, creds Creds) string {
	return `<?xml version="1.0" encoding="UTF-8"?><s:Envelope ` + envelopeNS + `><s:Header>` + wsSecurity(creds.User, creds.Pass, nil, "") + `</s:Header><s:Body>` + body + `</s:Body></s:Envelope>`
}

var digestItemRE = regexp.MustCompile(`(?i)([a-z0-9_-]+)=(?:"([^"]*)"|([^,\s]+))`)

func ParseDigestChallenge(header string) map[string]string {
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

func md5Hex(s string) string {
	sum := md5.Sum([]byte(s))
	return hex.EncodeToString(sum[:])
}

func randomHex(n int) string {
	b := make([]byte, n)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

func DigestAuthHeader(challenge, method, uri string, creds Creds, cnonce, nc string) string {
	c := ParseDigestChallenge(challenge)
	if c == nil {
		return ""
	}
	if cnonce == "" {
		cnonce = randomHex(8)
	}
	if nc == "" {
		nc = "00000001"
	}
	ha1 := md5Hex(creds.User + ":" + c["realm"] + ":" + creds.Pass)
	ha2 := md5Hex(method + ":" + uri)
	qop := ""
	for _, q := range strings.Split(c["qop"], ",") {
		if strings.TrimSpace(q) == "auth" {
			qop = "auth"
			break
		}
	}
	response := ""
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
		`username="` + creds.User + `"`,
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

var soapClient = &http.Client{Timeout: 8 * time.Second}

func postSoap(target, xml, authorization string) (*http.Response, error) {
	req, err := http.NewRequest("POST", target, strings.NewReader(xml))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/soap+xml; charset=utf-8")
	if authorization != "" {
		req.Header.Set("Authorization", authorization)
	}
	return soapClient.Do(req)
}

var (
	notAuthRE   = regexp.MustCompile(`(?i)NotAuthorized|NotAuthorised|FailedAuthentication`)
	faultRE     = regexp.MustCompile(`(?i)<(?:[\w-]+:)?Fault[\s>]`)
	faultTextRE = regexp.MustCompile(`(?is)<(?:[\w-]+:)?Text[^>]*>([\s\S]*?)</(?:[\w-]+:)?Text>`)
)

var ErrAuth = errors.New("auth")

func Call(target, body string, creds Creds) (string, error) {
	xml := Envelope(body, creds)
	res, err := postSoap(target, xml, "")
	if err != nil {
		return "", err
	}
	if res.StatusCode == 401 {
		wa := res.Header.Get("WWW-Authenticate")
		_ = res.Body.Close()
		u, parseErr := url.Parse(target)
		if parseErr != nil {
			return "", ErrAuth
		}
		uri := u.EscapedPath()
		if u.RawQuery != "" {
			uri += "?" + u.RawQuery
		}
		auth := DigestAuthHeader(wa, "POST", uri, creds, "", "")
		if auth == "" {
			return "", ErrAuth
		}
		res, err = postSoap(target, xml, auth)
		if err != nil {
			return "", err
		}
	}
	defer res.Body.Close()
	raw, _ := io.ReadAll(res.Body)
	text := string(raw)
	if res.StatusCode == 401 {
		return "", ErrAuth
	}
	if faultRE.MatchString(text) && notAuthRE.MatchString(text) {
		return "", ErrAuth
	}
	reason := ""
	if m := faultTextRE.FindStringSubmatch(text); m != nil {
		reason = decodeXML(strings.TrimSpace(m[1]))
	}
	if res.StatusCode < 200 || res.StatusCode >= 300 {
		return "", errors.New(HTTPMessage(res.StatusCode, reason))
	}
	if faultRE.MatchString(text) {
		if reason != "" {
			return "", errors.New("Kamera menolak permintaan ONVIF: " + reason)
		}
		return "", errors.New("Kamera menolak permintaan ONVIF.")
	}
	return text, nil
}

func HTTPMessage(status int, reason string) string {
	detail := ""
	if reason != "" {
		detail = ": " + reason
	}
	switch {
	case status == 400:
		return "Permintaan ONVIF ditolak kamera (HTTP 400" + detail + "). Periksa alamat ONVIF, nama pengguna, dan kata sandi."
	case status == 401 || status == 403:
		return "Nama pengguna atau kata sandi ONVIF salah. Coba lagi dalam beberapa menit."
	case status == 404:
		return "Alamat ONVIF tidak ditemukan (HTTP 404). Periksa lagi alamatnya."
	case status == 405 || status == 415:
		return fmt.Sprintf("Alamat itu bukan layanan ONVIF (HTTP %d). Periksa lagi alamatnya.", status)
	case status >= 500:
		return fmt.Sprintf("Kamera bermasalah saat menjawab ONVIF (HTTP %d%s).", status, detail)
	default:
		return fmt.Sprintf("Kamera menjawab HTTP %d untuk permintaan ONVIF%s.", status, detail)
	}
}

func xmlTag(xml, name string) string {
	re := regexp.MustCompile(`(?is)<(?:[\w-]+:)?` + regexp.QuoteMeta(name) + `[^>]*>([\s\S]*?)</(?:[\w-]+:)?` + regexp.QuoteMeta(name) + `>`)
	m := re.FindStringSubmatch(xml)
	if m == nil {
		return ""
	}
	return decodeXML(strings.TrimSpace(m[1]))
}

func ParseDeviceInfo(xml string) (brand, model string) {
	return xmlTag(xml, "Manufacturer"), xmlTag(xml, "Model")
}

var profilesRE = regexp.MustCompile(`(?is)<(?:[\w-]+:)?Profiles\b([^>]*)>([\s\S]*?)</(?:[\w-]+:)?Profiles>`)
var tokenAttrRE = regexp.MustCompile(`token="([^"]+)"`)

func ParseProfiles(xml string) []Profile {
	out := make([]Profile, 0)
	for _, m := range profilesRE.FindAllStringSubmatch(xml, -1) {
		tm := tokenAttrRE.FindStringSubmatch(m[1])
		if tm == nil {
			continue
		}
		inner := m[2]
		w, _ := strconv.Atoi(xmlTag(inner, "Width"))
		h, _ := strconv.Atoi(xmlTag(inner, "Height"))
		out = append(out, Profile{
			Token:    tm[1],
			Name:     xmlTag(inner, "Name"),
			Encoding: strings.ToUpper(xmlTag(inner, "Encoding")),
			Width:    w,
			Height:   h,
		})
	}
	return out
}

func PickProfile(profiles []Profile) *Profile {
	if len(profiles) == 0 {
		return nil
	}
	h264 := make([]Profile, 0, len(profiles))
	for _, p := range profiles {
		if p.Encoding == "H264" {
			h264 = append(h264, p)
		}
	}
	pool := h264
	if len(pool) == 0 {
		pool = profiles
	}
	sort.SliceStable(pool, func(i, j int) bool {
		return pool[i].Width*pool[i].Height > pool[j].Width*pool[j].Height
	})
	return &pool[0]
}

var uriRE = regexp.MustCompile(`(?is)<(?:[\w-]+:)?Uri[^>]*>([\s\S]*?)</(?:[\w-]+:)?Uri>`)
var mediaURLRE = regexp.MustCompile(`(?is)<(?:[\w-]+:)?Media>[\s\S]*?<(?:[\w-]+:)?XAddr[^>]*>([\s\S]*?)</(?:[\w-]+:)?XAddr>`)
var ptzURLRE = regexp.MustCompile(`(?is)<(?:[\w-]+:)?PTZ>[\s\S]*?<(?:[\w-]+:)?XAddr[^>]*>([\s\S]*?)</(?:[\w-]+:)?XAddr>`)

func ParseURI(xml string) string {
	if m := uriRE.FindStringSubmatch(xml); m != nil {
		return decodeXML(strings.TrimSpace(m[1]))
	}
	return ""
}

func ParseMediaURL(xml string) string {
	if m := mediaURLRE.FindStringSubmatch(xml); m != nil {
		return decodeXML(strings.TrimSpace(m[1]))
	}
	return ""
}

func ParsePtzURL(xml string) string {
	if m := ptzURLRE.FindStringSubmatch(xml); m != nil {
		return decodeXML(strings.TrimSpace(m[1]))
	}
	return ""
}

var httpURLRE = regexp.MustCompile(`(?i)^https?://`)

func MediaURL(deviceURL string, creds Creds) string {
	xml, err := Call(deviceURL, "<tds:GetCapabilities><tds:Category>All</tds:Category></tds:GetCapabilities>", creds)
	if err == nil {
		if m := ParseMediaURL(xml); httpURLRE.MatchString(m) {
			return m
		}
	}
	return deviceURL
}

func StreamURIBody(token string) string {
	return `<trt:GetStreamUri><trt:StreamSetup><tt:Stream>RTP-Unicast</tt:Stream><tt:Transport><tt:Protocol>RTSP</tt:Protocol></tt:Transport></trt:StreamSetup><trt:ProfileToken>` + escapeXML(token) + `</trt:ProfileToken></trt:GetStreamUri>`
}

func PtzURL(deviceURL string, creds Creds) string {
	xml, err := Call(deviceURL, "<tds:GetCapabilities><tds:Category>All</tds:Category></tds:GetCapabilities>", creds)
	if err == nil {
		if m := ParsePtzURL(xml); httpURLRE.MatchString(m) {
			return m
		}
	}
	return deviceURL
}

func Capabilities(deviceURL string, creds Creds) (media, ptz string) {
	xml, err := Call(deviceURL, "<tds:GetCapabilities><tds:Category>All</tds:Category></tds:GetCapabilities>", creds)
	if err != nil {
		return "", ""
	}
	m := ParseMediaURL(xml)
	p := ParsePtzURL(xml)
	if httpURLRE.MatchString(m) {
		media = m
	}
	if httpURLRE.MatchString(p) {
		ptz = p
	}
	return media, ptz
}

func PtzMove(deviceURL string, creds Creds, dir, action string) error {
	mediaURL := MediaURL(deviceURL, creds)
	profilesXML, err := Call(mediaURL, "<trt:GetProfiles/>", creds)
	if err != nil {
		return err
	}
	profile := PickProfile(ParseProfiles(profilesXML))
	if profile == nil {
		return errors.New("ONVIF tersambung, tetapi kamera tidak punya profil video.")
	}
	ptzURL := PtzURL(deviceURL, creds)
	var body string
	if action == "stop" {
		body = domain.StopBody(profile.Token)
	} else {
		x, y := domain.VelocityFor(dir)
		body = domain.ContinuousMoveBody(profile.Token, x, y)
	}
	_, err = Call(ptzURL, body, creds)
	return err
}

func ResolveStream(deviceURL string, creds Creds) (Result, error) {
	brand, model := "", ""
	xml, err := Call(deviceURL, "<tds:GetDeviceInformation/>", creds)
	if err != nil {
		if errors.Is(err, ErrAuth) {
			return Result{}, err
		}
	} else {
		brand, model = ParseDeviceInfo(xml)
	}
	mediaURL, ptzURL := Capabilities(deviceURL, creds)
	if mediaURL == "" {
		mediaURL = deviceURL
	}
	profilesXML, err := Call(mediaURL, "<trt:GetProfiles/>", creds)
	if err != nil {
		return Result{}, err
	}
	profile := PickProfile(ParseProfiles(profilesXML))
	if profile == nil {
		return Result{}, errors.New("ONVIF tersambung, tetapi kamera tidak punya profil video.")
	}
	uriXML, err := Call(mediaURL, StreamURIBody(profile.Token), creds)
	if err != nil {
		return Result{}, err
	}
	uri := ParseURI(uriXML)
	if uri == "" {
		return Result{}, errors.New("ONVIF tersambung, tetapi URL video tidak ditemukan.")
	}
	profileName := profile.Name
	if profileName == "" {
		profileName = profile.Token
	}
	return Result{
		URL:     uri,
		Brand:   brand,
		Model:   model,
		Profile: profileName,
		Token:   profile.Token,
		PTZ:     ptzURL != "",
	}, nil
}
