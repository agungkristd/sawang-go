// Package fsrepo ports local folder browsing for the recording directory picker.
package fsrepo

import (
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"sort"
	"strings"

	"sawang/internal/disk"
)

type DirEntry struct {
	Name     string `json:"name"`
	Path     string `json:"path"`
	Writable bool   `json:"writable"`
}

type Shortcut struct {
	Name string `json:"name"`
	Path string `json:"path"`
}

type Listing struct {
	Path      string      `json:"path"`
	Parent    *string     `json:"parent"`
	Writable  bool        `json:"writable"`
	Dirs      []DirEntry  `json:"dirs"`
	Shortcuts []Shortcut  `json:"shortcuts"`
}

type Error struct {
	Status  int
	Message string
}

func (e *Error) Error() string { return e.Message }

func isWritable(p string) bool {
	return disk.Writable(p)
}

func homeDir() string {
	if h, err := os.UserHomeDir(); err == nil {
		return h
	}
	if runtime.GOOS == "windows" {
		if p := os.Getenv("USERPROFILE"); p != "" {
			return p
		}
	}
	return "/"
}

// ListDirs mirrors fs-service.ts listDirs.
func ListDirs(input string) (Listing, error) {
	target := strings.TrimSpace(input)
	if target == "" {
		// /recordings is the documented docker bind mount, /Volumes covers macOS dev.
		target = "/"
		for _, p := range []string{"/recordings", "/Volumes"} {
			if st, err := os.Stat(p); err == nil && st.IsDir() {
				target = p
				break
			}
		}
	}
	if !strings.HasPrefix(target, "/") {
		return Listing{}, &Error{400, "Path harus absolut."}
	}
	target, err := filepath.Abs(target)
	if err != nil {
		return Listing{}, &Error{400, "Path harus absolut."}
	}
	st, err := os.Stat(target)
	if err != nil {
		return Listing{}, &Error{404, "Folder tidak ditemukan."}
	}
	if !st.IsDir() {
		return Listing{}, &Error{400, "Path bukan folder."}
	}
	entries, err := os.ReadDir(target)
	if err != nil {
		return Listing{}, &Error{403, "Folder tidak bisa dibaca."}
	}
	dirs := make([]DirEntry, 0, len(entries))
	for _, e := range entries {
		if !e.IsDir() || strings.HasPrefix(e.Name(), ".") {
			continue
		}
		p := filepath.Join(target, e.Name())
		dirs = append(dirs, DirEntry{Name: e.Name(), Path: p, Writable: isWritable(p)})
	}
	sort.Slice(dirs, func(i, j int) bool { return dirs[i].Name < dirs[j].Name })
	shortcuts := make([]Shortcut, 0, 3)
	candidates := make([]Shortcut, 0, 4)
	for _, m := range disk.Drives() {
		candidates = append(candidates, Shortcut{Name: fmt.Sprintf("USB %d GB", m.Total/1_000_000_000), Path: m.Path})
	}
	candidates = append(candidates, Shortcut{Name: "Root", Path: "/"}, Shortcut{Name: "Volumes", Path: "/Volumes"}, Shortcut{Name: "Home", Path: homeDir()})
	for _, s := range candidates {
		if st, err := os.Stat(s.Path); err != nil || !st.IsDir() {
			continue
		}
		dup := false
		for _, x := range shortcuts {
			if x.Path == s.Path {
				dup = true
				break
			}
		}
		if !dup {
			shortcuts = append(shortcuts, s)
		}
	}
	var parent *string
	if target != "/" {
		p := filepath.Dir(target)
		parent = &p
	}
	return Listing{
		Path:      target,
		Parent:    parent,
		Writable:  isWritable(target),
		Dirs:      dirs,
		Shortcuts: shortcuts,
	}, nil
}

// MakeDir creates a child folder inside parent and returns its absolute path.
func MakeDir(parentRaw, nameRaw string) (string, error) {
	parent := strings.TrimSpace(parentRaw)
	name := strings.TrimSpace(nameRaw)
	if !strings.HasPrefix(parent, "/") {
		return "", &Error{400, "Path harus absolut."}
	}
	if name == "" || name == "." || name == ".." || strings.ContainsAny(name, "/\\\x00") {
		return "", &Error{400, "Nama folder tidak valid."}
	}
	root, err := filepath.Abs(parent)
	if err != nil {
		return "", &Error{400, "Path harus absolut."}
	}
	target := filepath.Join(root, name)
	if filepath.Dir(target) != root {
		return "", &Error{400, "Nama folder tidak valid."}
	}
	if err := os.MkdirAll(target, 0o755); err != nil {
		return "", &Error{500, "Gagal membuat folder."}
	}
	return target, nil
}
