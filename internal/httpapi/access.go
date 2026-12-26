package httpapi

import (
	"net"
	"net/http"
	"regexp"
	"strings"
)

func hostName(host string) string {
	if h, _, err := net.SplitHostPort(host); err == nil {
		host = h
	}
	return strings.TrimSuffix(strings.ToLower(strings.Trim(host, "[]")), ".")
}

// parseAllowedHosts reads SAWANG_ALLOWED_HOSTS, a comma separated list.
func parseAllowedHosts(list string) map[string]bool {
	out := map[string]bool{}
	for _, h := range strings.Split(list, ",") {
		h = strings.TrimSpace(h)
		if _, rest, ok := strings.Cut(h, "://"); ok {
			h = rest
		}
		h, _, _ = strings.Cut(h, "/")
		if name := hostName(h); name != "" {
			out[name] = true
		}
	}
	return out
}

var localName = regexp.MustCompile(`^([a-z0-9_-]+|.+\.(local|localhost|lan|internal|home\.arpa))$`)

// isLocalHost reports whether nobody on the internet can own this name. A
// website can point its own domain at a local address (DNS rebinding), and the
// browser then treats Sawang as part of that site. Such requests still carry
// the site's domain.
func isLocalHost(host string, allowed map[string]bool) bool {
	if host == "" { // not from a browser
		return true
	}
	name := hostName(host)
	return net.ParseIP(name) != nil || localName.MatchString(name) || allowed[name]
}

// fromOtherSite reports whether another website sent this request through the
// user's browser. Local requests need no login, so such a page could otherwise
// watch the cameras.
func fromOtherSite(r *http.Request) bool {
	origin := r.Header.Get("Origin")
	if origin == "" {
		return false
	}
	_, host, ok := strings.Cut(origin, "://")
	return !ok || (host != r.Host && host != r.Header.Get("X-Forwarded-Host"))
}
