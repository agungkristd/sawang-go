// Package auth ports password hashing and signed session cookies from the TS server.
package auth

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"

	"golang.org/x/crypto/argon2"

	"sawang/internal/store"
)

const (
	SessionCookieName = "sawang_session"
	SessionMS         = int64(30 * 24 * 60 * 60 * 1000)

	// New hashes use 19 MiB (OWASP minimum) so password login fits the 100 MB device budget.
	// Verify parses the parameters from the stored PHC string, so legacy 64 MiB hashes still work.
	hashMemoryKiB = 19 * 1024
	hashTime      = 2
	hashThreads   = 1
	hashSaltLen   = 32
	hashKeyLen    = 32
)

type Service struct {
	st     *store.Store
	getenv func(string) string
	now    func() time.Time
	mu     sync.Mutex
}

func New(st *store.Store) *Service {
	return &Service{st: st, getenv: os.Getenv, now: time.Now}
}

func NewWith(st *store.Store, getenv func(string) string, now func() time.Time) *Service {
	return &Service{st: st, getenv: getenv, now: now}
}

func envPassword(getenv func(string) string) string {
	p := getenv("SAWANG_PASSWORD")
	if len(p) == 0 {
		return ""
	}
	return p
}

func (s *Service) EnvPasswordSet() bool {
	return envPassword(s.getenv) != ""
}

func (s *Service) HasPassword() bool {
	if s.EnvPasswordSet() {
		return true
	}
	_, ok, err := s.st.GetSetting("auth_password_hash")
	return err == nil && ok
}

func sha256Sum(v string) []byte {
	h := sha256.Sum256([]byte(v))
	return h[:]
}

func (s *Service) VerifyPassword(password string) bool {
	if env := envPassword(s.getenv); env != "" {
		a := sha256Sum(password)
		b := sha256Sum(env)
		return subtle.ConstantTimeCompare(a, b) == 1
	}
	hash, ok, err := s.st.GetSetting("auth_password_hash")
	if err != nil || !ok || hash == "" {
		return false
	}
	okPw, err := VerifyPassword(password, hash)
	return err == nil && okPw
}

type PasswordChange struct {
	OK     bool
	Status int
	Error  string
}

func (s *Service) ChangePassword(current, next string, reset bool) PasswordChange {
	if s.EnvPasswordSet() {
		return PasswordChange{Status: 409, Error: "Kata sandi diatur lewat variabel lingkungan SAWANG_PASSWORD."}
	}
	if len(next) < 6 {
		return PasswordChange{Status: 400, Error: "Kata sandi minimal 6 karakter."}
	}
	if s.HasPassword() && !reset {
		if current == "" {
			return PasswordChange{Status: 400, Error: "Kata sandi saat ini belum diisi."}
		}
		if !s.VerifyPassword(current) {
			return PasswordChange{Status: 401, Error: "Kata sandi saat ini salah."}
		}
	}
	hash, err := HashPassword(next)
	if err != nil {
		return PasswordChange{Status: 500, Error: "Kata sandi gagal disimpan."}
	}
	if err := s.st.SetSetting("auth_password_hash", hash); err != nil {
		return PasswordChange{Status: 500, Error: "Kata sandi gagal disimpan."}
	}
	// A new key ends every session, for example on a lost phone.
	if err := s.st.SetSetting("auth_secret", ""); err != nil {
		return PasswordChange{Status: 500, Error: "Kata sandi gagal disimpan."}
	}
	return PasswordChange{OK: true}
}

func (s *Service) CreatePassword(password string) error {
	if s.HasPassword() {
		return errors.New("sudah dibuat")
	}
	hash, err := HashPassword(password)
	if err != nil {
		return err
	}
	return s.st.SetSetting("auth_password_hash", hash)
}

func (s *Service) secret() (string, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	secret, ok, err := s.st.GetSetting("auth_secret")
	if err != nil {
		return "", err
	}
	if ok && secret != "" {
		return secret, nil
	}
	buf := make([]byte, 32)
	if _, err := rand.Read(buf); err != nil {
		return "", err
	}
	secret = hex.EncodeToString(buf)
	if err := s.st.SetSetting("auth_secret", secret); err != nil {
		return "", err
	}
	return secret, nil
}

func (s *Service) sign(exp string) (string, error) {
	secret, err := s.secret()
	if err != nil {
		return "", err
	}
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(exp))
	return hex.EncodeToString(mac.Sum(nil)), nil
}

func (s *Service) IssueToken() (string, error) {
	exp := strconv.FormatInt(s.now().UnixMilli()+SessionMS, 10)
	sig, err := s.sign(exp)
	if err != nil {
		return "", err
	}
	return exp + "." + sig, nil
}

func allDigits(s string) bool {
	if s == "" {
		return false
	}
	for i := range len(s) {
		if s[i] < '0' || s[i] > '9' {
			return false
		}
	}
	return true
}

func (s *Service) CheckToken(token string) bool {
	if token == "" {
		return false
	}
	i := strings.IndexByte(token, '.')
	if i <= 0 {
		return false
	}
	exp := token[:i]
	sig := token[i+1:]
	if !allDigits(exp) {
		return false
	}
	expMs, err := strconv.ParseInt(exp, 10, 64)
	if err != nil || expMs <= s.now().UnixMilli() {
		return false
	}
	expected, err := s.sign(exp)
	if err != nil {
		return false
	}
	a, err1 := hex.DecodeString(sig)
	b, err2 := hex.DecodeString(expected)
	if err1 != nil || err2 != nil || len(a) != len(b) {
		return false
	}
	return subtle.ConstantTimeCompare(a, b) == 1
}

// CookieValue mirrors auth-service.ts cookieValue: split on ';', first '=' wins.
func CookieValue(header, name string) (string, bool) {
	if header == "" {
		return "", false
	}
	for _, part := range strings.Split(header, ";") {
		eq := strings.IndexByte(part, '=')
		if eq < 0 {
			continue
		}
		if strings.TrimSpace(part[:eq]) == name {
			return strings.TrimSpace(part[eq+1:]), true
		}
	}
	return "", false
}

func (s *Service) IsAuthed(cookieHeader string) bool {
	if !s.HasPassword() {
		return false
	}
	token, ok := CookieValue(cookieHeader, SessionCookieName)
	return ok && s.CheckToken(token)
}

func SecureAttr(r *http.Request) string {
	secure := r.Header.Get("CF-Connecting-IP") != "" || r.Header.Get("X-Forwarded-Proto") == "https"
	if secure {
		return "; Secure"
	}
	return ""
}

func SessionCookie(r *http.Request, token string) string {
	return fmt.Sprintf("%s=%s; Path=/; HttpOnly; SameSite=Lax; Max-Age=%d%s",
		SessionCookieName, token, SessionMS/1000, SecureAttr(r))
}

func ClearSessionCookie(r *http.Request) string {
	return fmt.Sprintf("%s=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0%s", SessionCookieName, SecureAttr(r))
}

func HashPassword(password string) (string, error) {
	salt := make([]byte, hashSaltLen)
	if _, err := rand.Read(salt); err != nil {
		return "", err
	}
	key := argon2.IDKey([]byte(password), salt, hashTime, hashMemoryKiB, hashThreads, hashKeyLen)
	return fmt.Sprintf("$argon2id$v=%d$m=%d,t=%d,p=%d$%s$%s",
		argon2.Version, hashMemoryKiB, hashTime, hashThreads,
		base64.RawStdEncoding.EncodeToString(salt),
		base64.RawStdEncoding.EncodeToString(key),
	), nil
}

func decodeB64(s string) ([]byte, error) {
	if b, err := base64.RawStdEncoding.DecodeString(s); err == nil {
		return b, nil
	}
	return base64.StdEncoding.DecodeString(s)
}

// VerifyPassword checks a password against a PHC argon2id string produced by Bun or Go.
func VerifyPassword(password, encoded string) (bool, error) {
	parts := strings.Split(encoded, "$")
	if len(parts) != 6 || parts[0] != "" || parts[1] != "argon2id" {
		return false, errors.New("unsupported password hash")
	}
	version, err := strconv.Atoi(strings.TrimPrefix(parts[2], "v="))
	if err != nil || version != argon2.Version {
		return false, errors.New("unsupported argon2 version")
	}
	var memory uint32
	var timeCost uint32
	var threads uint8
	if _, err := fmt.Sscanf(parts[3], "m=%d,t=%d,p=%d", &memory, &timeCost, &threads); err != nil {
		return false, errors.New("invalid argon2 params")
	}
	if memory == 0 || memory > 1024*1024 || timeCost == 0 || threads == 0 {
		return false, errors.New("invalid argon2 params")
	}
	salt, err := decodeB64(parts[4])
	if err != nil {
		return false, err
	}
	want, err := decodeB64(parts[5])
	if err != nil {
		return false, err
	}
	if len(want) == 0 || len(want) > 512 {
		return false, errors.New("invalid argon2 hash length")
	}
	got := argon2.IDKey([]byte(password), salt, timeCost, memory, threads, uint32(len(want)))
	return subtle.ConstantTimeCompare(got, want) == 1, nil
}
