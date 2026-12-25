// Package configrepo reads and edits the streams section of go2rtc.yaml.
// The Go port keeps the same on-disk camera config so existing data stays valid.
package configrepo

import (
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"sawang/internal/config"
)

const DefaultConfig = `api:
  listen: "127.0.0.1:1984"
  origin: "*"
webrtc:
  listen: ":8555"
  ice_servers: []
streams:
`

type Repo struct {
	path string
}

func New(dataDir string) *Repo {
	return &Repo{path: filepath.Join(dataDir, "go2rtc.yaml")}
}

func (r *Repo) Path() string { return r.path }

// EnsureDefault writes the default config when the file does not exist.
func (r *Repo) EnsureDefault() error {
	if _, err := os.Stat(r.path); err == nil {
		// go2rtc cannot patch an inline empty streams map; rewrite it as a block key.
		data, err := os.ReadFile(r.path)
		if err != nil {
			return err
		}
		fixed := strings.Replace(string(data), "streams: {}", "streams:", 1)
		if fixed != string(data) {
			return os.WriteFile(r.path, []byte(fixed), 0o644)
		}
		return nil
	}
	if err := os.MkdirAll(filepath.Dir(r.path), 0o755); err != nil {
		return err
	}
	return os.WriteFile(r.path, []byte(DefaultConfig), 0o644)
}

// Streams returns all stream names with their source URLs in file order.
func (r *Repo) Streams() (map[string][]string, []string, error) {
	data, err := os.ReadFile(r.path)
	if err != nil {
		if os.IsNotExist(err) {
			return map[string][]string{}, nil, nil
		}
		return nil, nil, err
	}
	out, order := parseStreams(string(data))
	return out, order, nil
}

var listItemRE = regexp.MustCompile(`^\s{4,}-\s*(.+?)\s*$`)
var streamNameRE = regexp.MustCompile(`^\s{2}([a-z0-9_-]{1,32}):\s*$`)

func parseStreams(yaml string) (map[string][]string, []string) {
	streams := make(map[string][]string)
	order := make([]string, 0)
	lines := strings.Split(yaml, "\n")
	inStreams := false
	current := ""
	for _, line := range lines {
		if !inStreams {
			if strings.TrimSpace(line) == "streams:" || strings.TrimSpace(line) == "streams: {}" {
				inStreams = true
			}
			continue
		}
		// A non-indented line ends the streams section.
		if line != "" && line[0] != ' ' && line[0] != '\t' {
			inStreams = false
			current = ""
			continue
		}
		if m := streamNameRE.FindStringSubmatch(line); m != nil {
			current = m[1]
			if _, ok := streams[current]; !ok {
				order = append(order, current)
				streams[current] = nil
			}
			continue
		}
		if current != "" {
			if m := listItemRE.FindStringSubmatch(line); m != nil {
				src := strings.TrimSpace(m[1])
				src = strings.Trim(src, `"'`)
				streams[current] = append(streams[current], src)
			}
		}
	}
	return streams, order
}

// Sources mirrors config-repo.ts streamSources.
func (r *Repo) Sources(name string) []string {
	if !config.NameRE.MatchString(name) {
		return nil
	}
	streams, _, err := r.Streams()
	if err != nil {
		return nil
	}
	return streams[name]
}

// CameraCreds returns the credentials and host from the first RTSP source.
func (r *Repo) CameraCreds(name string) (host, user, pass string, ok bool) {
	sources := r.Sources(name)
	for _, raw := range sources {
		u, err := url.Parse(raw)
		if err != nil || (u.Scheme != "rtsp" && u.Scheme != "rtsps") {
			continue
		}
		h := u.Hostname()
		if h == "" {
			continue
		}
		user = ""
		pass = ""
		if u.User != nil {
			user = u.User.Username()
			pass, _ = u.User.Password()
		}
		return h, user, pass, true
	}
	return "", "", "", false
}

func (r *Repo) PutStream(name, src string) error {
	if !config.NameRE.MatchString(name) {
		return os.ErrInvalid
	}
	streams, order, err := r.Streams()
	if err != nil {
		return err
	}
	if _, exists := streams[name]; !exists {
		order = append(order, name)
	}
	streams[name] = []string{src}
	return r.write(streams, order)
}

func (r *Repo) DeleteStream(name string) error {
	streams, order, err := r.Streams()
	if err != nil {
		return err
	}
	if _, exists := streams[name]; !exists {
		return nil
	}
	delete(streams, name)
	next := order[:0]
	for _, n := range order {
		if n != name {
			next = append(next, n)
		}
	}
	return r.write(streams, next)
}

func (r *Repo) write(streams map[string][]string, order []string) error {
	data, err := os.ReadFile(r.path)
	if err != nil && !os.IsNotExist(err) {
		return err
	}
	base := string(data)
	if strings.TrimSpace(base) == "" {
		base = DefaultConfig
	}
	lines := strings.Split(strings.TrimRight(base, "\n"), "\n")
	start := -1
	end := len(lines)
	for i, line := range lines {
		t := strings.TrimSpace(line)
		if start < 0 {
			if t == "streams:" || t == "streams: {}" {
				start = i
			}
			continue
		}
		if line != "" && line[0] != ' ' && line[0] != '\t' {
			end = i
			break
		}
	}
	if start < 0 {
		lines = append(lines, "streams:")
		start = len(lines) - 1
		end = len(lines)
	}
	block := []string{"streams:"}
	for _, name := range order {
		sources := streams[name]
		if len(sources) == 0 {
			continue
		}
		block = append(block, "  "+name+":")
		for _, src := range sources {
			block = append(block, "    - "+src)
		}
	}
	out := make([]string, 0, len(lines)+len(block))
	out = append(out, lines[:start]...)
	out = append(out, block...)
	out = append(out, lines[end:]...)
	text := strings.Join(out, "\n") + "\n"
	if err := os.MkdirAll(filepath.Dir(r.path), 0o755); err != nil {
		return err
	}
	tmp := r.path + ".tmp"
	if err := os.WriteFile(tmp, []byte(text), 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, r.path)
}
