package httpapi

import (
	"encoding/json"
	"errors"
	"html"
	"io"
	"io/fs"
	"net/http"
	"os"
	"strings"

	"sawang/internal/domain"
)

func detectBrandingImageType(data []byte) (string, bool) {
	switch {
	case len(data) >= 3 && data[0] == 0xFF && data[1] == 0xD8 && data[2] == 0xFF:
		return "image/jpeg", true
	case len(data) >= 8 && string(data[:8]) == "\x89PNG\r\n\x1a\n":
		return "image/png", true
	case len(data) >= 12 && string(data[:4]) == "RIFF" && string(data[8:12]) == "WEBP":
		return "image/webp", true
	default:
		return "", false
	}
}

// handleBrandingPublic serves branding data that must be visible on the login
// screen before a tunnel session exists.
func (s *Server) handleBrandingPublic(w http.ResponseWriter, r *http.Request) {
	switch r.URL.Path {
	case "/api/branding":
		if r.Method != http.MethodGet {
			writeError(w, http.StatusMethodNotAllowed, "Metode tidak didukung.")
			return
		}
		writeJSON(w, http.StatusOK, s.store.GetBranding())
	case "/api/branding/background":
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			writeError(w, http.StatusMethodNotAllowed, "Metode tidak didukung.")
			return
		}
		s.serveBrandingImage(w, r, false)
	case "/api/branding/logo":
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			writeError(w, http.StatusMethodNotAllowed, "Metode tidak didukung.")
			return
		}
		s.serveBrandingImage(w, r, true)
	default:
		writeError(w, http.StatusNotFound, "Tidak ditemukan.")
	}
}

func (s *Server) serveBrandingImage(w http.ResponseWriter, r *http.Request, logo bool) {
	var file, contentType, version string
	var ok bool
	if logo {
		file, contentType, version, ok = s.store.BrandingLogo()
	} else {
		file, contentType, version, ok = s.store.BrandingImage()
	}
	missing := "Belum ada gambar latar."
	if logo {
		missing = "Belum ada logo."
	}
	if !ok {
		writeError(w, http.StatusNotFound, missing)
		return
	}
	f, err := os.Open(file)
	if err != nil {
		writeError(w, http.StatusNotFound, missing)
		return
	}
	defer f.Close()
	w.Header().Set("Content-Type", contentType)
	w.Header().Set("Cache-Control", "no-cache")
	w.Header().Set("ETag", `"`+version+`"`)
	if r.Header.Get("If-None-Match") == `"`+version+`"` {
		w.WriteHeader(http.StatusNotModified)
		return
	}
	st, err := f.Stat()
	if err != nil {
		writeError(w, http.StatusNotFound, missing)
		return
	}
	http.ServeContent(w, r, "branding", st.ModTime(), f)
}

func (s *Server) handleBrandingWrite(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPut:
		body, err := readJSON(r)
		if err != nil {
			writeError(w, http.StatusBadRequest, err.Error())
			return
		}
		m := asObject(body)
		if m == nil {
			writeError(w, http.StatusBadRequest, "Data tidak valid.")
			return
		}
		name, _ := m["name"].(string)
		label, _ := m["label"].(string)
		color, _ := m["backgroundColor"].(string)
		next, err := domain.ValidateBranding(name, label, color)
		if err != nil {
			msg := err.Error()
			if _, detail, ok := strings.Cut(msg, ": "); ok {
				msg = detail
			}
			writeError(w, http.StatusBadRequest, msg)
			return
		}
		if err := s.store.SaveBranding(next); err != nil {
			writeError(w, http.StatusInternalServerError, "Gagal menyimpan tampilan.")
			return
		}
		writeJSON(w, http.StatusOK, s.store.GetBranding())
	case http.MethodDelete:
		b, err := s.store.ResetBranding()
		if err != nil {
			writeError(w, http.StatusInternalServerError, "Gagal mengembalikan tampilan.")
			return
		}
		writeJSON(w, http.StatusOK, b)
	default:
		writeError(w, http.StatusMethodNotAllowed, "Metode tidak didukung.")
	}
}

func (s *Server) handleBrandingImageWrite(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodPut:
		r.Body = http.MaxBytesReader(w, r.Body, domain.MaxBrandingImageSize+1)
		data, err := io.ReadAll(r.Body)
		if err != nil {
			var mbe *http.MaxBytesError
			if errors.As(err, &mbe) {
				writeError(w, http.StatusRequestEntityTooLarge, "Ukuran gambar maksimal 2 MB.")
				return
			}
			writeError(w, http.StatusBadRequest, "Gambar gagal dibaca.")
			return
		}
		if len(data) == 0 {
			writeError(w, http.StatusBadRequest, "Gambar belum dipilih.")
			return
		}
		if len(data) > domain.MaxBrandingImageSize {
			writeError(w, http.StatusRequestEntityTooLarge, "Ukuran gambar maksimal 2 MB.")
			return
		}
		contentType, ok := detectBrandingImageType(data)
		if !ok {
			writeError(w, http.StatusUnsupportedMediaType, "Format gambar harus JPG, PNG, atau WebP.")
			return
		}
		logo := r.URL.Path == "/api/branding/logo"
		var b domain.Branding
		if logo {
			b, err = s.store.SaveBrandingLogo(data, contentType)
		} else {
			b, err = s.store.SaveBrandingImage(data, contentType)
		}
		if err != nil {
			writeError(w, http.StatusInternalServerError, "Gagal menyimpan gambar.")
			return
		}
		writeJSON(w, http.StatusOK, b)
	case http.MethodDelete:
		var b domain.Branding
		var err error
		if r.URL.Path == "/api/branding/logo" {
			b, err = s.store.DeleteBrandingLogo()
		} else {
			b, err = s.store.DeleteBrandingImage()
		}
		if err != nil {
			writeError(w, http.StatusInternalServerError, "Gagal menghapus gambar.")
			return
		}
		writeJSON(w, http.StatusOK, b)
	default:
		writeError(w, http.StatusMethodNotAllowed, "Metode tidak didukung.")
	}
}

func (s *Server) renderIndexHTML(data []byte, publicURL string) string {
	doc := strings.ReplaceAll(string(data), "__PUBLIC_URL__", publicURL)
	b := s.store.GetBranding()
	name := html.EscapeString(b.Name)
	title := html.EscapeString(domain.BrandingTitle(b))
	doc = strings.Replace(doc, "<title>Sawang</title>", "<title>"+title+"</title>", 1)
	doc = strings.Replace(doc, `<meta name="apple-mobile-web-app-title" content="Sawang">`, `<meta name="apple-mobile-web-app-title" content="`+name+`">`, 1)
	doc = strings.Replace(doc, `<meta property="og:site_name" content="Sawang">`, `<meta property="og:site_name" content="`+name+`">`, 1)
	doc = strings.Replace(doc, `<meta property="og:title" content="Sawang — Pantau kamera rumah">`, `<meta property="og:title" content="`+title+` — Pantau kamera rumah">`, 1)
	doc = strings.Replace(doc, `<meta name="twitter:title" content="Sawang — Pantau kamera rumah">`, `<meta name="twitter:title" content="`+title+` — Pantau kamera rumah">`, 1)
	return doc
}

func (s *Server) manifestJSON() []byte {
	data, err := fs.ReadFile(s.assets, "manifest.json")
	if err != nil {
		return []byte("{}")
	}
	var m map[string]any
	if err := json.Unmarshal(data, &m); err != nil || m == nil {
		return data
	}
	b := s.store.GetBranding()
	m["name"] = domain.BrandingTitle(b)
	m["short_name"] = b.Name
	if b.BackgroundColor != "" {
		m["background_color"] = b.BackgroundColor
		m["theme_color"] = b.BackgroundColor
	}
	out, err := json.Marshal(m)
	if err != nil {
		return data
	}
	return out
}
