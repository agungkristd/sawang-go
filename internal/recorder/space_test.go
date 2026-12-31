package recorder

import (
	"fmt"
	"os"
	"path/filepath"
	"testing"
	"time"

	"sawang/internal/configrepo"
	"sawang/internal/domain"
	"sawang/internal/rtsp"
	"sawang/internal/store"
)

var (
	testSPS = []byte{0x67, 0x42, 0xc0, 0x1f, 0xda, 0x01, 0x40, 0x16, 0xe8, 0x40, 0x00, 0x00, 0x03, 0x00, 0x40, 0x00, 0x00, 0x0f, 0x03, 0xc6, 0x0c, 0x80}
	testPPS = []byte{0x68, 0xce, 0x3c, 0x80}
	testKey = rtsp.Sample{PTS: 90000, Data: []byte{0, 0, 0, 2, 0x65, 0x88}, Keyframe: true}
)

// newDrive returns a service that records to a folder standing in for a USB
// drive, with a disk that has the given free bytes plus what gets deleted.
func newDrive(t *testing.T, free uint64) (*Service, string) {
	t.Helper()
	dir := testDir(t)
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	usb := filepath.Join(dir, "usb")
	if err := os.Mkdir(usb, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := st.SaveSettings(domain.RecordingSettings{Enabled: true, Dir: usb, MaxDays: 7, MaxGB: 30, SegmentMinutes: 1, Cameras: []string{}}); err != nil {
		t.Fatal(err)
	}
	orig := diskSpace
	diskSpace = func(string) (uint64, uint64, bool) { return free, 128_000_000_000, true }
	svc := New(st, configrepo.New(dir), nil)
	t.Cleanup(func() { svc.Stop(); diskSpace = orig; _ = st.Close() })
	return svc, usb
}

func addSegment(t *testing.T, s *Service, dir, cam string, minutesAgo int, size int64) string {
	t.Helper()
	rel := fmt.Sprintf("%s/%d.mp4", cam, minutesAgo)
	path := filepath.Join(dir, rel)
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		t.Fatal(err)
	}
	f, err := os.Create(path)
	if err != nil {
		t.Fatal(err)
	}
	// Sparse, so large sizes cost nothing.
	if err := f.Truncate(size); err != nil {
		t.Fatal(err)
	}
	_ = f.Close()
	at := time.Now().Add(-time.Duration(minutesAgo) * time.Minute).UnixMilli()
	if err := s.st.InsertSegment(store.SegmentInput{Camera: cam, Dir: dir, Path: rel, StartedAt: at, EndedAt: at + 1, Bytes: size}); err != nil {
		t.Fatal(err)
	}
	return path
}

func exists(path string) bool { _, err := os.Stat(path); return err == nil }

func (s *Service) testWriter(cam string) *segmentWriter {
	return &segmentWriter{cam: cam, st: s.st, repo: s.repo, prepare: s.prepare}
}

func TestNearlyFullDiskDeletesOnlyTheOldestRecordingsNeeded(t *testing.T) {
	svc, usb := newDrive(t, minFreeBytes-150)
	oldest := addSegment(t, svc, usb, "teras", 30, 100)
	older := addSegment(t, svc, usb, "garasi", 20, 100)
	newest := addSegment(t, svc, usb, "teras", 10, 100)
	w := svc.testWriter("teras")
	if err := w.Write(testKey, testSPS, testPPS, nil); err != nil || !w.active {
		t.Fatalf("recording must continue, active=%v err=%v", w.active, err)
	}
	if exists(oldest) || exists(older) || !exists(newest) {
		t.Fatalf("kept: oldest=%v older=%v newest=%v", exists(oldest), exists(older), exists(newest))
	}
	if rows, _ := svc.st.ListAllSegments(); len(rows) != 1 {
		t.Fatalf("rows = %d, want 1", len(rows))
	}
	_ = w.finalize()
}

func TestDiskFilledByOtherFilesKeepsAllRecordings(t *testing.T) {
	svc, usb := newDrive(t, minFreeBytes-1000)
	path := addSegment(t, svc, usb, "teras", 10, 100)
	w := svc.testWriter("teras")
	if err := w.Write(testKey, testSPS, testPPS, nil); err != errDiskFull || w.active {
		t.Fatalf("err = %v, active = %v", err, w.active)
	}
	if !exists(path) {
		t.Fatal("deleted a recording although that could not free enough space")
	}
}

func TestRemovedDriveIsReportedAndRecordingResumes(t *testing.T) {
	svc, usb := newDrive(t, minFreeBytes*2)
	addSegment(t, svc, usb, "teras", 60*24*30, 100) // past the 7 day limit
	addSegment(t, svc, usb, "teras", 5, 100)
	away := usb + "-unplugged"
	if err := os.Rename(usb, away); err != nil {
		t.Fatal(err)
	}
	w := svc.testWriter("teras")
	if err := w.Write(testKey, testSPS, testPPS, nil); err != errNoFolder {
		t.Fatalf("err = %v, want %v", err, errNoFolder)
	}
	if exists(usb) {
		t.Fatal("must not recreate the folder of a removed drive")
	}
	svc.Sweep()
	if rows, _ := svc.st.ListAllSegments(); len(rows) != 2 {
		t.Fatalf("rows = %d: recordings on a removed drive must stay listed", len(rows))
	}
	if u, err := svc.Usage(); err != nil || u.FolderOK || u.Disk != nil || u.TotalBytes != 0 {
		t.Fatalf("usage without the drive = %+v, %v", u, err)
	}
	if err := os.Rename(away, usb); err != nil {
		t.Fatal(err)
	}
	if err := w.Write(testKey, testSPS, testPPS, nil); err != nil || !w.active {
		t.Fatalf("recording must resume, err = %v", err)
	}
	_ = w.finalize()
	svc.Sweep()
	if rows, _ := svc.st.ListAllSegments(); len(rows) != 2 {
		t.Fatalf("rows = %d, want the recent one and the new one", len(rows))
	}
}

func TestWriterRecoversAfterAFailedWrite(t *testing.T) {
	svc, _ := newDrive(t, minFreeBytes*2)
	w := svc.testWriter("teras")
	if err := w.Write(testKey, testSPS, testPPS, nil); err != nil {
		t.Fatal(err)
	}
	_ = w.f.Close() // the drive went away under the open file
	next := testKey
	next.PTS += 3000
	if err := w.Write(next, testSPS, testPPS, nil); err == nil {
		t.Fatal("expected a write error")
	}
	_ = w.finalize()
	if err := w.Write(testKey, testSPS, testPPS, nil); err != nil || !w.active {
		t.Fatalf("writer did not recover: %v", err)
	}
	_ = w.finalize()
}

func TestUsageSumsPerCameraAcrossFolders(t *testing.T) {
	svc, usb := newDrive(t, 100_000_000_000)
	other := filepath.Join(filepath.Dir(usb), "old-folder")
	addSegment(t, svc, usb, "teras", 10, 300)
	addSegment(t, svc, other, "teras", 20, 200)
	addSegment(t, svc, usb, "garasi", 5, 700)
	u, err := svc.Usage()
	if err != nil {
		t.Fatal(err)
	}
	want := []CameraUsage{{"garasi", 700}, {"teras", 500}}
	if u.TotalBytes != 1200 || u.LimitBytes != 30_000_000_000 || !u.FolderOK || u.Disk == nil || u.Disk.Total != 128_000_000_000 ||
		len(u.Cameras) != 2 || u.Cameras[0] != want[0] || u.Cameras[1] != want[1] {
		t.Fatalf("usage = %+v", u)
	}
}

func TestDeleteRecordingsOnlyForDeletedCameras(t *testing.T) {
	svc, usb := newDrive(t, 100_000_000_000)
	if err := os.WriteFile(svc.repo.Path(), []byte("streams:\n  teras:\n    - rtsp://192.168.1.2/live\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	keep := addSegment(t, svc, usb, "teras", 10, 100)
	gone := addSegment(t, svc, usb, "probe1", 5, 100)
	addSegment(t, svc, usb, "probe1", 6, 100)
	away := addSegment(t, svc, filepath.Join(filepath.Dir(usb), "other"), "probe1", 7, 100)
	if err := os.Rename(filepath.Dir(filepath.Dir(away)), filepath.Join(filepath.Dir(usb), "unplugged")); err != nil {
		t.Fatal(err)
	}
	if err := svc.DeleteRecordings("teras"); err != ErrCameraExists || !exists(keep) {
		t.Fatalf("existing camera: err = %v, file kept = %v", err, exists(keep))
	}
	if err := svc.DeleteRecordings("probe1"); err != nil {
		t.Fatal(err)
	}
	if exists(gone) || exists(filepath.Dir(gone)) || !exists(usb) || !exists(keep) {
		t.Fatal("must remove the files and folder of the deleted camera only")
	}
	if rows, _ := svc.st.ListAllSegments(); len(rows) != 2 {
		t.Fatalf("rows = %d, want the kept camera and the one on the removed drive", len(rows))
	}
}

func TestDeleteRecordingsReportsFilesItCannotDelete(t *testing.T) {
	svc, usb := newDrive(t, 100_000_000_000)
	path := addSegment(t, svc, usb, "probe1", 5, 100)
	dir := filepath.Dir(path)
	if err := os.Chmod(dir, 0o555); err != nil {
		t.Fatal(err)
	}
	defer os.Chmod(dir, 0o755)
	if err := svc.DeleteRecordings("probe1"); err != ErrNotDeleted {
		t.Skipf("filesystem or user ignores permissions: %v", err)
	}
	if rows, _ := svc.st.ListAllSegments(); len(rows) != 1 {
		t.Fatal("a file that still exists must stay listed")
	}
}

func TestForgetMissingKeepsAnUnpluggedDrive(t *testing.T) {
	s, usb := newDrive(t, 100_000_000_000)
	gone := addSegment(t, s, usb, "teras", 3, 10)
	addSegment(t, s, usb, "teras", 2, 10)
	addSegment(t, s, usb, "tengah", 1, 10)
	if err := os.Remove(gone); err != nil {
		t.Fatal(err)
	}
	s.forgetMissing()
	if rows, _ := s.st.ListAllSegments(); len(rows) != 2 {
		t.Fatalf("rows after deleting one file = %d, want 2", len(rows))
	}
	// An unplugged drive leaves an empty mount point behind.
	if err := os.Rename(usb, usb+"-unplugged"); err != nil {
		t.Fatal(err)
	}
	if err := os.Mkdir(usb, 0o755); err != nil {
		t.Fatal(err)
	}
	s.forgetMissing()
	if rows, _ := s.st.ListAllSegments(); len(rows) != 2 {
		t.Fatalf("rows with the drive unplugged = %d, want 2", len(rows))
	}
}
