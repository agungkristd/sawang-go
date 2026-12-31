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
	brandNameKey        = "brand_name"
	brandLabelKey       = "brand_label"
	brandBGColorKey     = "brand_bg_color"
	brandBGTypeKey      = "brand_bg_type"
	brandBGVersionKey   = "brand_bg_version"
	brandLogoTypeKey    = "brand_logo_type"
	brandLogoVersionKey = "brand_logo_version"
)

func (s *Store) BrandingDir() string {
	return filepath.Join(s.dataDir, "branding")
}

func (s *Store) BrandingImagePath() string {
	return filepath.Join(s.BrandingDir(), "background")
}

func (s *Store) BrandingLogoPath() string {
	return filepath.Join(s.BrandingDir(), "logo")
}

// GetBranding reads the persisted brand profile with defaults.
func (s *Store) GetBranding() domain.Branding {
	b := domain.DefaultBranding()
	rows, err := s.db.Query(
		"SELECT key, value FROM settings WHERE key IN (?, ?, ?, ?, ?, ?, ?)",
		brandNameKey, brandLabelKey, brandBGColorKey, brandBGTypeKey, brandBGVersionKey, brandLogoTypeKey, brandLogoVersionKey,
	)
	if err != nil {
		return b
	}
	defer rows.Close()
	values := make(map[string]string, 7)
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
	if ver := values[brandLogoVersionKey]; ver != "" {
		if st, err := os.Stat(s.BrandingLogoPath()); err == nil && !st.IsDir() {
			b.HasLogo = true
			b.LogoVersion = ver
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

// writeBrandingFile atomically replaces one branding asset.
func (s *Store) writeBrandingFile(data []byte, path string) error {
	dir := s.BrandingDir()
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	tmp, err := os.CreateTemp(dir, "upload-*.tmp")
	if err != nil {
		return err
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
		return err
	}
	if err := tmp.Close(); err != nil {
		return err
	}
	if err := os.Chmod(tmpName, 0o644); err != nil {
		return err
	}
	if err := os.Rename(tmpName, path); err != nil {
		return err
	}
	cleanup = false
	return nil
}

func (s *Store) setKeys(pairs ...[2]string) error {
	tx, err := s.db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	const q = "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
	for _, p := range pairs {
		if _, err := tx.Exec(q, p[0], p[1]); err != nil {
			return err
		}
	}
	return tx.Commit()
}

func (s *Store) saveBrandingAsset(data []byte, contentType, path, typeKey, versionKey string) (domain.Branding, error) {
	if err := s.writeBrandingFile(data, path); err != nil {
		return domain.Branding{}, err
	}
	version := strconv.FormatInt(time.Now().UnixNano(), 36)
	if err := s.setKeys([2]string{typeKey, contentType}, [2]string{versionKey, version}); err != nil {
		return domain.Branding{}, err
	}
	return s.GetBranding(), nil
}

func (s *Store) deleteBrandingAsset(path, typeKey, versionKey string) (domain.Branding, error) {
	if err := os.Remove(path); err != nil && !errors.Is(err, os.ErrNotExist) {
		return domain.Branding{}, err
	}
	if err := s.setKeys([2]string{typeKey, ""}, [2]string{versionKey, ""}); err != nil {
		return domain.Branding{}, err
	}
	return s.GetBranding(), nil
}

func (s *Store) SaveBrandingImage(data []byte, contentType string) (domain.Branding, error) {
	return s.saveBrandingAsset(data, contentType, s.BrandingImagePath(), brandBGTypeKey, brandBGVersionKey)
}

func (s *Store) SaveBrandingLogo(data []byte, contentType string) (domain.Branding, error) {
	return s.saveBrandingAsset(data, contentType, s.BrandingLogoPath(), brandLogoTypeKey, brandLogoVersionKey)
}

func (s *Store) DeleteBrandingLogo() (domain.Branding, error) {
	return s.deleteBrandingAsset(s.BrandingLogoPath(), brandLogoTypeKey, brandLogoVersionKey)
}

func (s *Store) DeleteBrandingImage() (domain.Branding, error) {
	return s.deleteBrandingAsset(s.BrandingImagePath(), brandBGTypeKey, brandBGVersionKey)
}

func (s *Store) ResetBranding() (domain.Branding, error) {
	if err := s.SaveBranding(domain.DefaultBranding()); err != nil {
		return domain.Branding{}, err
	}
	if _, err := s.DeleteBrandingLogo(); err != nil {
		return domain.Branding{}, err
	}
	return s.DeleteBrandingImage()
}

// brandingAsset returns metadata for one active branding asset; the file is
// stored under a fixed path so GET cannot traverse arbitrary files.
func (s *Store) brandingAsset(has bool, path, typeKey, versionKey string) (string, string, string, bool) {
	if !has {
		return "", "", "", false
	}
	rows, err := s.db.Query("SELECT key, value FROM settings WHERE key IN (?, ?)", typeKey, versionKey)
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
	if rows.Err() != nil || vals[versionKey] == "" {
		return "", "", "", false
	}
	ct := vals[typeKey]
	if ct == "" {
		return "", "", "", false
	}
	return path, ct, vals[versionKey], true
}

// BrandingImage returns metadata for the active background image.
func (s *Store) BrandingImage() (path, contentType, version string, ok bool) {
	return s.brandingAsset(s.GetBranding().HasImage, s.BrandingImagePath(), brandBGTypeKey, brandBGVersionKey)
}

// BrandingLogo returns metadata for the active logo image.
func (s *Store) BrandingLogo() (path, contentType, version string, ok bool) {
	return s.brandingAsset(s.GetBranding().HasLogo, s.BrandingLogoPath(), brandLogoTypeKey, brandLogoVersionKey)
}
