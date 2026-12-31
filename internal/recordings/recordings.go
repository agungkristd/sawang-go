// Package recordings ports settings validation, date listing and MP4 file lookup.
package recordings

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"sawang/internal/config"
	"sawang/internal/domain"
	"sawang/internal/store"
)

type Error struct {
	Status  int
	Message string
}

func (e *Error) Error() string { return e.Message }

type Service struct {
	st *store.Store
}

func New(st *store.Store) *Service { return &Service{st: st} }

func (s *Service) Settings() domain.RecordingSettings { return s.st.GetSettings() }

func (s *Service) UpdateSettings(raw any) (domain.RecordingSettings, error) {
	cur := s.st.GetSettings()
	next, err := domain.ValidateSettings(raw, cur)
	if err != nil {
		return cur, &Error{400, err.Error()}
	}
	// When recording is off the folder may be missing or read-only, so settings
	// can still be saved (for example after the USB drive was unplugged).
	if next.Enabled {
		if err := os.MkdirAll(next.Dir, 0o755); err != nil {
			return cur, &Error{400, "Folder tidak bisa ditulis."}
		}
		probe := filepath.Join(next.Dir, ".sawang-write-test")
		if err := os.WriteFile(probe, nil, 0o644); err != nil {
			return cur, &Error{400, "Folder tidak bisa ditulis."}
		}
		_ = os.Remove(probe)
	}
	if err := s.st.SaveSettings(next); err != nil {
		return cur, &Error{500, "Gagal menyimpan pengaturan."}
	}
	return next, nil
}

type SegmentDTO struct {
	ID        int64  `json:"id"`
	Camera    string `json:"camera"`
	StartedAt int64  `json:"startedAt"`
	EndedAt   int64  `json:"endedAt"`
	Bytes     int64  `json:"bytes"`
}

// Days lists the days that have recordings, on the viewer's clock.
func (s *Service) Days(camera string, offsetMinutes int) ([]string, error) {
	if camera != "" && !config.NameRE.MatchString(camera) {
		return nil, &Error{400, "Nama kamera tidak valid."}
	}
	if offsetMinutes < -14*60 || offsetMinutes > 14*60 {
		return nil, &Error{400, "Zona waktu tidak valid."}
	}
	days, err := s.st.RecordingDays(camera, offsetMinutes)
	if err != nil {
		return nil, &Error{500, "Gagal memuat rekaman."}
	}
	return days, nil
}

// List returns recordings that started from "from" up to, not including, "to"
// (Unix ms). The browser sends the bounds, so a day follows the viewer's clock.
func (s *Service) List(camera string, from, to int64) (map[string]any, error) {
	// Two days is more than any calendar day, also when the clocks change.
	if from <= 0 || to <= from || to-from > 2*86_400_000 {
		return nil, &Error{400, "Tanggal tidak valid."}
	}
	if camera != "" && !config.NameRE.MatchString(camera) {
		return nil, &Error{400, "Nama kamera tidak valid."}
	}
	rows, err := s.st.ListSegments(camera, from, to)
	if err != nil {
		return nil, &Error{500, "Gagal memuat rekaman."}
	}
	segments := make([]SegmentDTO, 0, len(rows))
	for _, r := range rows {
		segments = append(segments, SegmentDTO{
			ID: r.ID, Camera: r.Camera, StartedAt: r.StartedAt, EndedAt: r.EndedAt, Bytes: r.Bytes,
		})
	}
	return map[string]any{"segments": segments}, nil
}

// ResolveFile returns the absolute path for a recording row after path safety checks.
func (s *Service) ResolveFile(id int64) (store.SegmentRow, string, error) {
	if id <= 0 {
		return store.SegmentRow{}, "", &Error{400, "ID rekaman tidak valid."}
	}
	row, err := s.st.GetSegment(id)
	if err != nil {
		return store.SegmentRow{}, "", &Error{500, "Gagal memuat rekaman."}
	}
	if row == nil {
		return store.SegmentRow{}, "", &Error{404, "Rekaman tidak ditemukan."}
	}
	if !domain.IsSafeRelPath(row.Path) {
		return store.SegmentRow{}, "", &Error{400, "Path rekaman tidak valid."}
	}
	root, err := filepath.Abs(row.Dir)
	if err != nil {
		return store.SegmentRow{}, "", &Error{400, "Path rekaman tidak valid."}
	}
	abs, err := filepath.Abs(filepath.Join(root, row.Path))
	if err != nil || !strings.HasPrefix(abs, root+string(filepath.Separator)) {
		return store.SegmentRow{}, "", &Error{400, "Path rekaman tidak valid."}
	}
	st, err := os.Stat(abs)
	if err != nil || st.IsDir() {
		return store.SegmentRow{}, "", &Error{404, "File rekaman tidak ada."}
	}
	return *row, abs, nil
}

// DownloadName builds the same filename as the TS recorder-service.
func DownloadName(row store.SegmentRow) string {
	d := time.UnixMilli(row.StartedAt)
	p := func(n int) string { return fmt.Sprintf("%02d", n) }
	date := fmt.Sprintf("%d-%s-%s", d.Year(), p(int(d.Month())), p(d.Day()))
	clock := fmt.Sprintf("%s-%s-%s", p(d.Hour()), p(d.Minute()), p(d.Second()))
	return fmt.Sprintf("%s-%s-%s.mp4", row.Camera, date, clock)
}
