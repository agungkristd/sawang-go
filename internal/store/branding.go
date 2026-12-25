package store

import (
	"errors"
	"os"
	"path/filepath"
	"strconv"
	"time"

	"sawang/internal/domain"
)

const (
	brandNameKey      = "brand_name"
	brandLabelKey     = "brand_label"
	brandBGColorKey   = "brand_bg_color"
	brandBGTypeKey    = "brand_bg_type"
	brandBGVersionKey = "brand_bg_version"
)

func (s *Store) BrandingDir() string {
	return filepath.Join(s.dataDir, "branding")
}

func (s *Store) BrandingImagePath() string {
	return filepath.Join(s.BrandingDir(), "background")
}

// GetBranding reads the persisted brand profile with defaults.
func (s *Store) GetBranding() domain.Branding {
	b := domain.DefaultBranding()
	rows, err := s.db.Query(
		"SELECT key, value FROM settings WHERE key IN (?, ?, ?, ?, ?)",
		brandNameKey, brandLabelKey, brandBGColorKey, brandBGTypeKey, brandBGVersionKey,
	)
	if err != nil {
		return b
	}
	defer rows.Close()
	values := make(map[string]string, 5)
	for rows.Next() {
		var k, v string
		if err := rows.Scan(&k, &v); err != nil {
			return b
		}
		values[k] = v
	}
	if rows.Err() != nil {
		return b
	}
	if v := values[brandNameKey]; v != "" {
		b.Name = v
	}
	if v, ok := values[brandLabelKey]; ok {
		b.Label = v
	}
	if v := values[brandBGColorKey]; v != "" {
		b.BackgroundColor = v
	}
	if ver := values[brandBGVersionKey]; ver != "" {
		if st, err := os.Stat(s.BrandingImagePath()); err == nil && !st.IsDir() {
			b.HasImage = true
			b.ImageVersion = ver
		}
	}
	return b
}

func (s *Store) SaveBranding(b domain.Branding) error {
	tx, err := s.db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	const q = "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
	for _, kv := range [][2]string{
		{brandNameKey, b.Name},
		{brandLabelKey, b.Label},
		{brandBGColorKey, b.BackgroundColor},
	} {
		if _, err := tx.Exec(q, kv[0], kv[1]); err != nil {
			return err
		}
	}
	return tx.Commit()
}

func (s *Store) SaveBrandingImage(data []byte, contentType string) (domain.Branding, error) {
	dir := s.BrandingDir()
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return domain.Branding{}, err
	}
	tmp, err := os.CreateTemp(dir, "background-*.tmp")
	if err != nil {
		return domain.Branding{}, err
	}
	tmpName := tmp.Name()
	cleanup := true
	defer func() {
		if cleanup {
			_ = os.Remove(tmpName)
		}
	}()
	if _, err := tmp.Write(data); err != nil {
		_ = tmp.Close()
		return domain.Branding{}, err
	}
	if err := tmp.Close(); err != nil {
		return domain.Branding{}, err
	}
	if err := os.Chmod(tmpName, 0o644); err != nil {
		return domain.Branding{}, err
	}
	if err := os.Rename(tmpName, s.BrandingImagePath()); err != nil {
		return domain.Branding{}, err
	}
	cleanup = false
	version := strconv.FormatInt(time.Now().UnixNano(), 36)
	tx, err := s.db.Begin()
	if err != nil {
		return domain.Branding{}, err
	}
	defer tx.Rollback()
	const q = "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
	if _, err := tx.Exec(q, brandBGTypeKey, contentType); err != nil {
		return domain.Branding{}, err
	}
	if _, err := tx.Exec(q, brandBGVersionKey, version); err != nil {
		return domain.Branding{}, err
	}
	if err := tx.Commit(); err != nil {
		return domain.Branding{}, err
	}
	return s.GetBranding(), nil
}

func (s *Store) DeleteBrandingImage() (domain.Branding, error) {
	if err := os.Remove(s.BrandingImagePath()); err != nil && !errors.Is(err, os.ErrNotExist) {
		return domain.Branding{}, err
	}
	tx, err := s.db.Begin()
	if err != nil {
		return domain.Branding{}, err
	}
	defer tx.Rollback()
	const q = "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
	for _, key := range []string{brandBGTypeKey, brandBGVersionKey} {
		if _, err := tx.Exec(q, key, ""); err != nil {
			return domain.Branding{}, err
		}
	}
	if err := tx.Commit(); err != nil {
		return domain.Branding{}, err
	}
	return s.GetBranding(), nil
}

func (s *Store) ResetBranding() (domain.Branding, error) {
	if err := s.SaveBranding(domain.DefaultBranding()); err != nil {
		return domain.Branding{}, err
	}
	return s.DeleteBrandingImage()
}

// BrandingImage returns metadata for the active background image; the file is
// stored under a fixed path so GET cannot traverse arbitrary files.
func (s *Store) BrandingImage() (path, contentType, version string, ok bool) {
	b := s.GetBranding()
	if !b.HasImage {
		return "", "", "", false
	}
	rows, err := s.db.Query("SELECT key, value FROM settings WHERE key IN (?, ?)", brandBGTypeKey, brandBGVersionKey)
	if err != nil {
		return "", "", "", false
	}
	defer rows.Close()
	vals := make(map[string]string, 2)
	for rows.Next() {
		var k, v string
		if err := rows.Scan(&k, &v); err != nil {
			return "", "", "", false
		}
		vals[k] = v
	}
	if rows.Err() != nil || vals[brandBGVersionKey] == "" {
		return "", "", "", false
	}
	ct := vals[brandBGTypeKey]
	if ct == "" {
		return "", "", "", false
	}
	return s.BrandingImagePath(), ct, vals[brandBGVersionKey], true
}
