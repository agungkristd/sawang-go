package auth

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"testing"
	"time"

	"golang.org/x/crypto/argon2"

	"sawang/internal/store"
)

func testStore(t *testing.T) *store.Store {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "auth-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = st.Close() })
	return st
}

func TestHashPasswordRoundTrip(t *testing.T) {
	hash, err := HashPassword("rahasia123")
	if err != nil {
		t.Fatal(err)
	}
	if ok, err := VerifyPassword("rahasia123", hash); err != nil || !ok {
		t.Fatalf("verify correct = %v err=%v", ok, err)
	}
	if ok, err := VerifyPassword("salah", hash); err != nil || ok {
		t.Fatalf("verify wrong = %v err=%v", ok, err)
	}
	if _, err := VerifyPassword("x", "not-a-hash"); err == nil {
		t.Fatal("invalid hash accepted")
	}
}

// Bun's default argon2id hash uses m=65536,t=2,p=1 and 32-byte salt/key in raw std base64.
func TestVerifyLegacyBunParams(t *testing.T) {
	salt := []byte("0123456789abcdef0123456789abcdef")
	key := argon2.IDKey([]byte("test-pass"), salt, 2, 65536, 1, 32)
	encoded := "$argon2id$v=19$m=65536,t=2,p=1$" +
		base64.RawStdEncoding.EncodeToString(salt) + "$" +
		base64.RawStdEncoding.EncodeToString(key)
	if ok, err := VerifyPassword("test-pass", encoded); err != nil || !ok {
		t.Fatalf("legacy params verify = %v err=%v", ok, err)
	}
}

func TestSessionTokenAndCookie(t *testing.T) {
	st := testStore(t)
	now := time.Date(2026, 12, 25, 12, 0, 0, 0, time.UTC)
	svc := NewWith(st, func(string) string { return "" }, func() time.Time { return now })
	token, err := svc.IssueToken()
	if err != nil {
		t.Fatal(err)
	}
	if !svc.CheckToken(token) {
		t.Fatal("fresh token rejected")
	}
	if svc.CheckToken(token+"x") || svc.CheckToken("abc.def") || svc.CheckToken("") {
		t.Fatal("tampered token accepted")
	}
	exp := strconv.FormatInt(now.UnixMilli()+SessionMS, 10)
	secret, ok, err := st.GetSetting("auth_secret")
	if err != nil || !ok || len(secret) != 64 {
		t.Fatalf("auth_secret = %q ok=%v err=%v", secret, ok, err)
	}
	if _, err := svc.IssueToken(); err != nil {
		t.Fatal(err)
	}
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(exp))
	want := exp + "." + hex.EncodeToString(mac.Sum(nil))
	if !svc.CheckToken(want) {
		t.Fatal("token does not match TS HMAC format")
	}
	later := NewWith(st, func(string) string { return "" }, func() time.Time { return now.Add(31 * 24 * time.Hour) })
	if later.CheckToken(token) {
		t.Fatal("expired token accepted")
	}
}

func TestCookieHelpers(t *testing.T) {
	v, ok := CookieValue("a=1; sawang_session=abc.def; b=2", SessionCookieName)
	if !ok || v != "abc.def" {
		t.Fatalf("cookie value = %q ok=%v", v, ok)
	}
	if _, ok := CookieValue("", SessionCookieName); ok {
		t.Fatal("empty header returned cookie")
	}
	req, _ := http.NewRequest("GET", "http://localhost/", nil)
	if c := SessionCookie(req, "t"); c != "sawang_session=t; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000" {
		t.Fatalf("local cookie = %q", c)
	}
	req.Header.Set("CF-Connecting-IP", "1.2.3.4")
	if c := SessionCookie(req, "t"); c != "sawang_session=t; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000; Secure" {
		t.Fatalf("tunnel cookie = %q", c)
	}
	if c := ClearSessionCookie(req); c != "sawang_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure" {
		t.Fatalf("clear cookie = %q", c)
	}
}

func TestChangePasswordAndEnvPassword(t *testing.T) {
	st := testStore(t)
	env := ""
	svc := NewWith(st, func(k string) string {
		if k == "SAWANG_PASSWORD" {
			return env
		}
		return ""
	}, time.Now)
	if svc.HasPassword() {
		t.Fatal("fresh store has password")
	}
	if r := svc.ChangePassword("", "123", false); r.OK || r.Status != 400 {
		t.Fatalf("short password = %+v", r)
	}
	if r := svc.ChangePassword("", "rahasia1", false); !r.OK {
		t.Fatalf("create password = %+v", r)
	}
	if !svc.HasPassword() || !svc.VerifyPassword("rahasia1") {
		t.Fatal("created password not usable")
	}
	if r := svc.ChangePassword("salah", "rahasia2", false); r.OK || r.Status != 401 {
		t.Fatalf("wrong current = %+v", r)
	}
	if r := svc.ChangePassword("", "rahasia2", false); r.OK || r.Status != 400 {
		t.Fatalf("missing current without reset = %+v", r)
	}
	if r := svc.ChangePassword("rahasia1", "rahasia2", false); !r.OK {
		t.Fatalf("change password = %+v", r)
	}
	if svc.VerifyPassword("rahasia1") || !svc.VerifyPassword("rahasia2") {
		t.Fatal("password was not replaced")
	}
	if r := svc.ChangePassword("", "rahasia3", true); !r.OK {
		t.Fatalf("reset password = %+v", r)
	}
	if svc.VerifyPassword("rahasia2") || !svc.VerifyPassword("rahasia3") {
		t.Fatal("password was not replaced by reset")
	}
	env = "dari-env"
	envSvc := NewWith(st, func(k string) string {
		if k == "SAWANG_PASSWORD" {
			return env
		}
		return ""
	}, time.Now)
	if !envSvc.EnvPasswordSet() || !envSvc.VerifyPassword("dari-env") || envSvc.VerifyPassword("rahasia2") {
		t.Fatal("env password verify mismatch")
	}
	if r := envSvc.ChangePassword("dari-env", "rahasia3", false); r.OK || r.Status != 409 {
		t.Fatalf("env change = %+v", r)
	}
	if r := envSvc.ChangePassword("", "rahasia3", true); r.OK || r.Status != 409 {
		t.Fatalf("env reset = %+v", r)
	}
	if envSvc.CreatePassword("x") == nil {
		t.Fatal("CreatePassword should fail when env password is set")
	}
}

func TestChangePasswordEndsSessions(t *testing.T) {
	s := NewWith(testStore(t), func(string) string { return "" }, time.Now)
	if err := s.CreatePassword("rahasia1"); err != nil {
		t.Fatal(err)
	}
	old, err := s.IssueToken()
	if err != nil || !s.CheckToken(old) {
		t.Fatalf("new token rejected: %v", err)
	}
	if r := s.ChangePassword("salah", "rahasia2", false); r.OK || !s.CheckToken(old) {
		t.Fatal("a failed change must keep sessions")
	}
	if r := s.ChangePassword("rahasia1", "rahasia2", false); !r.OK {
		t.Fatalf("change failed: %+v", r)
	}
	if s.CheckToken(old) {
		t.Fatal("old session still works")
	}
	if token, err := s.IssueToken(); err != nil || !s.CheckToken(token) {
		t.Fatalf("cannot sign in after the change: %v", err)
	}
}
