package recorder

import (
	"errors"
	"os"
	"path/filepath"
	"sort"
	"strings"

	"sawang/internal/disk"
	"sawang/internal/domain"
	"sawang/internal/store"
)

// minFreeBytes is the free disk space required before opening a new segment.
const minFreeBytes = 512 << 20

// diskSpace is indirected so tests can simulate a full disk.
var diskSpace = disk.Space

var (
	errNoFolder = errors.New("Folder rekaman tidak ditemukan. Periksa apakah USB terpasang.")
	errDiskFull = errors.New("Ruang penyimpanan hampir penuh.")
)

func isDir(path string) bool {
	st, err := os.Stat(path)
	return err == nil && st.IsDir()
}

// checkFolder fails when a chosen folder is gone, for example because its USB
// drive was removed. Creating it again would write to the empty mount point.
func (s *Service) checkFolder(dir string) error {
	if dir != recordingsDir(s.repo, "") && !isDir(dir) {
		return errNoFolder
	}
	return nil
}

// makeRoom deletes the oldest recordings in dir when its disk is nearly full.
// It deletes nothing when that could not free enough space.
func (s *Service) makeRoom(dir string) error {
	s.spaceMu.Lock()
	defer s.spaceMu.Unlock()
	free, _, ok := diskSpace(dir)
	if !ok || free >= minFreeBytes {
		return nil
	}
	rows, err := s.st.ListAllSegments()
	if err != nil {
		return errDiskFull
	}
	var metas []domain.SegmentMeta
	byID := make(map[int64]store.SegmentRow)
	for _, r := range rows {
		if r.Dir != dir {
			continue
		}
		// Only files that are really there give space back.
		path, ok := segmentPath(r)
		if !ok {
			continue
		}
		if st, err := os.Stat(path); err == nil {
			metas = append(metas, domain.SegmentMeta{ID: r.ID, StartedAt: r.StartedAt, Bytes: st.Size()})
			byID[r.ID] = r
		}
	}
	victims := domain.OldestToFree(metas, int64(minFreeBytes-free))
	if len(victims) == 0 {
		return errDiskFull
	}
	for _, id := range victims {
		if path, ok := segmentPath(byID[id]); ok {
			if err := os.Remove(path); err != nil {
				return errDiskFull
			}
		}
		_ = s.st.DeleteSegment(id)
	}
	s.notifySegment()
	return nil
}

// segmentPath returns the file of a row, refusing paths outside its folder.
func segmentPath(r store.SegmentRow) (string, bool) {
	if !domain.IsSafeRelPath(r.Path) {
		return "", false
	}
	root, err := filepath.Abs(r.Dir)
	if err != nil {
		return "", false
	}
	abs := filepath.Join(root, r.Path)
	return abs, strings.HasPrefix(abs, root+string(filepath.Separator))
}

// forgetMissing drops the rows of recordings whose files were deleted by hand.
// Without the camera's folder nothing is dropped: the drive may only be
// unplugged.
func (s *Service) forgetMissing() {
	rows, err := s.st.ListAllSegments()
	if err != nil {
		return
	}
	for _, r := range rows {
		path, ok := segmentPath(r)
		if !ok {
			continue
		}
		if _, err := os.Stat(path); !os.IsNotExist(err) {
			continue
		}
		folder, _, _ := strings.Cut(filepath.ToSlash(r.Path), "/")
		if isDir(filepath.Join(r.Dir, folder)) {
			_ = s.st.DeleteSegment(r.ID)
		}
	}
}

var (
	ErrCameraExists = errors.New("Kamera ini masih ada. Hapus kameranya dulu.")
	ErrNotDeleted   = errors.New("Sebagian rekaman tidak bisa dihapus. Periksa izin folder rekaman.")
)

// DeleteRecordings removes all reachable recordings of a camera that was
// deleted. Recordings on a removed drive are kept.
func (s *Service) DeleteRecordings(camera string) error {
	streams, _, err := s.repo.Streams()
	if err != nil {
		return errors.New("Konfigurasi kamera tidak bisa dibaca.")
	}
	if _, ok := streams[camera]; ok {
		return ErrCameraExists
	}
	s.spaceMu.Lock()
	defer s.spaceMu.Unlock()
	rows, err := s.st.ListAllSegments()
	if err != nil {
		return errors.New("Gagal memuat rekaman.")
	}
	failed := false
	for _, r := range rows {
		if r.Camera != camera || !isDir(r.Dir) {
			continue
		}
		if path, ok := segmentPath(r); ok {
			if err := os.Remove(path); err != nil && !os.IsNotExist(err) {
				failed = true
				continue
			}
			// Removes the day and camera folders once they are empty.
			_ = os.Remove(filepath.Dir(path))
			_ = os.Remove(filepath.Dir(filepath.Dir(path)))
		}
		if s.st.DeleteSegment(r.ID) != nil {
			failed = true
		}
	}
	s.notifySegment()
	if failed {
		return ErrNotDeleted
	}
	return nil
}

type CameraUsage struct {
	Name  string `json:"name"`
	Bytes int64  `json:"bytes"`
}

type DiskUsage struct {
	Free  uint64 `json:"free"`
	Total uint64 `json:"total"`
}

type Usage struct {
	TotalBytes int64         `json:"totalBytes"`
	LimitBytes int64         `json:"limitBytes"`
	Cameras    []CameraUsage `json:"cameras"`
	FolderOK   bool          `json:"folderOk"`
	Disk       *DiskUsage    `json:"disk,omitempty"`
}

// Usage sums the recordings that are reachable now, largest camera first.
func (s *Service) Usage() (Usage, error) {
	settings := s.st.GetSettings()
	out := Usage{LimitBytes: int64(settings.MaxGB) * 1_000_000_000, Cameras: []CameraUsage{}}
	sums, err := s.st.UsageByCamera()
	if err != nil {
		return out, err
	}
	index := make(map[string]int)
	for _, u := range sums {
		if !isDir(u.Dir) {
			continue
		}
		i, ok := index[u.Camera]
		if !ok {
			i = len(out.Cameras)
			index[u.Camera] = i
			out.Cameras = append(out.Cameras, CameraUsage{Name: u.Camera})
		}
		out.Cameras[i].Bytes += u.Bytes
		out.TotalBytes += u.Bytes
	}
	sort.Slice(out.Cameras, func(i, j int) bool {
		a, b := out.Cameras[i], out.Cameras[j]
		return a.Bytes > b.Bytes || (a.Bytes == b.Bytes && a.Name < b.Name)
	})
	dir := recordingsDir(s.repo, settings.Dir)
	if s.checkFolder(dir) != nil {
		return out, nil
	}
	out.FolderOK = true
	if !isDir(dir) {
		// The default folder is created with the first recording.
		dir = filepath.Dir(dir)
	}
	if free, total, ok := diskSpace(dir); ok {
		out.Disk = &DiskUsage{Free: free, Total: total}
	}
	return out, nil
}
