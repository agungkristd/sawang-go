package httpapi

import (
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

// loginLimiter tracks failed password attempts per client IP inside a fixed
// window. Memory is bounded: at most limiterMaxEntries IPs are tracked; when
// full, expired entries are swept first, then the oldest entry is evicted.
type loginLimiter struct {
	mu       sync.Mutex
	failures map[string]*failEntry
	now      func() time.Time
}

type failEntry struct {
	count int
	since time.Time
}

const (
	loginMaxFailures   = 5
	loginFailWindow    = 5 * time.Minute
	limiterMaxEntries  = 1024
	rateLimitedMessage = "Terlalu banyak percobaan. Coba lagi nanti."
)

func newLoginLimiter() *loginLimiter {
	return &loginLimiter{failures: map[string]*failEntry{}, now: time.Now}
}

// clientIP extracts the best-effort client IP, preferring tunnel/forwarded
// headers since direct connections all share the proxy's remote address.
func clientIP(r *http.Request) string {
	if cf := strings.TrimSpace(r.Header.Get("CF-Connecting-IP")); cf != "" {
		return cf
	}
	if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
		if i := strings.IndexByte(xff, ','); i >= 0 {
			xff = xff[:i]
		}
		if ip := strings.TrimSpace(xff); ip != "" {
			return ip
		}
	}
	if host, _, err := net.SplitHostPort(r.RemoteAddr); err == nil {
		return host
	}
	return r.RemoteAddr
}

// limited reports whether the IP is currently blocked.
func (l *loginLimiter) limited(ip string) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	e, ok := l.failures[ip]
	if !ok {
		return false
	}
	if l.now().Sub(e.since) >= loginFailWindow {
		delete(l.failures, ip)
		return false
	}
	return e.count >= loginMaxFailures
}

// fail records one failed attempt for the IP.
func (l *loginLimiter) fail(ip string) {
	l.mu.Lock()
	defer l.mu.Unlock()
	now := l.now()
	e, ok := l.failures[ip]
	if ok && now.Sub(e.since) >= loginFailWindow {
		ok = false
	}
	if ok {
		e.count++
		return
	}
	if len(l.failures) >= limiterMaxEntries {
		l.sweepLocked(now)
	}
	if len(l.failures) >= limiterMaxEntries {
		// Still full: evict the oldest entry to keep memory bounded.
		oldest, oldestIP := now, ""
		for k, v := range l.failures {
			if v.since.Before(oldest) || oldestIP == "" {
				oldest, oldestIP = v.since, k
			}
		}
		delete(l.failures, oldestIP)
	}
	l.failures[ip] = &failEntry{count: 1, since: now}
}

// clear resets the failure count after a successful attempt.
func (l *loginLimiter) clear(ip string) {
	l.mu.Lock()
	defer l.mu.Unlock()
	delete(l.failures, ip)
}

func (l *loginLimiter) sweepLocked(now time.Time) {
	for k, v := range l.failures {
		if now.Sub(v.since) >= loginFailWindow {
			delete(l.failures, k)
		}
	}
}
