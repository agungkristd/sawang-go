package recordings

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"sawang/internal/store"
)

func testStore(t *testing.T) (*store.Store, string) {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "rec-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	abs, err := filepath.Abs(dir)
	if err != nil {
		t.Fatal(err)
	}
	st, err := store.Open(abs)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = st.Close() })
	return st, abs
}

func TestSettingsListAndFile(t *testing.T) {
	st, dir := testStore(t)
	svc := New(st)
	recDir := filepath.Join(dir, "rec")
	if _, err := svc.UpdateSettings(map[string]any{"dir": recDir, "maxDays": 7.0, "maxGB": 30.0, "segmentMinutes": 0.0}); err == nil || err.Error() != "Durasi rekaman harus 1–15 menit." {
		t.Fatalf("bad segment = %v", err)
	}
	got, err := svc.UpdateSettings(map[string]any{
		"dir": recDir, "maxDays": 7.0, "maxGB": 30.0, "segmentMinutes": 5.0, "cameras": []any{"teras"},
	})
	if err != nil {
		t.Fatal(err)
	}
	if got.Dir != recDir || got.SegmentMinutes != 5 || len(got.Cameras) != 1 || got.Cameras[0] != "teras" {
		t.Fatalf("settings = %+v", got)
	}
	if s := svc.Settings(); s.SegmentMinutes != 5 {
		t.Fatalf("persisted = %+v", s)
	}
	day := time.Date(2026, 12, 25, 12, 0, 0, 0, time.Local)
	from := day.UnixMilli()
	if err := os.MkdirAll(filepath.Join(recDir, "2026-12-25"), 0o755); err != nil {
		t.Fatal(err)
	}
	filePath := filepath.Join("2026-12-25", "teras.mp4")
	if err := os.WriteFile(filepath.Join(recDir, filePath), []byte("0123456789"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := st.InsertSegment(store.SegmentInput{
		Camera: "teras", Dir: recDir, Path: filePath, StartedAt: from, EndedAt: from + 60000, Bytes: 10,
	}); err != nil {
		t.Fatal(err)
	}
	res, err := svc.List("teras", from, from+86_400_000)
	if err != nil {
		t.Fatal(err)
	}
	segs := res["segments"].([]SegmentDTO)
	if len(segs) != 1 || segs[0].Camera != "teras" {
		t.Fatalf("segments = %+v", segs)
	}
	// The day ends exactly at "to": a recording that starts then belongs to the next day.
	if res, _ := svc.List("teras", from-86_400_000, from); len(res["segments"].([]SegmentDTO)) != 0 {
		t.Fatal("recording listed under the previous day")
	}
	for _, r := range [][2]int64{{0, 0}, {from, from}, {from, from + 3*86_400_000}} {
		if _, err := svc.List("", r[0], r[1]); err == nil {
			t.Fatalf("bad range %v accepted", r)
		}
	}
	row, abs, err := svc.ResolveFile(segs[0].ID)
	if err != nil {
		t.Fatal(err)
	}
	if abs != filepath.Join(recDir, filePath) {
		t.Fatalf("abs = %q", abs)
	}
	if name := DownloadName(row); name != "teras-2026-12-25-12-00-00.mp4" {
		t.Fatalf("download name = %q", name)
	}
	if _, _, err := svc.ResolveFile(9999); err == nil || err.Error() != "Rekaman tidak ditemukan." {
		t.Fatalf("missing = %v", err)
	}
}

func TestDisabledSettingsSaveWithoutFolder(t *testing.T) {
	st, dir := testStore(t)
	svc := New(st)
	blocked := filepath.Join(dir, "blocked")
	if err := os.WriteFile(blocked, []byte("x"), 0o644); err != nil {
		t.Fatal(err)
	}
	badDir := filepath.Join(blocked, "recordings")
	if _, err := svc.UpdateSettings(map[string]any{"enabled": true, "dir": badDir}); err == nil || err.Error() != "Folder tidak bisa ditulis." {
		t.Fatalf("enabled with bad folder = %v", err)
	}
	off, err := svc.UpdateSettings(map[string]any{"enabled": false, "dir": badDir})
	if err != nil {
		t.Fatalf("disabled settings should save without the folder: %v", err)
	}
	if off.Enabled || off.Dir != badDir {
		t.Fatalf("disabled settings = %+v", off)
	}
	if got := svc.Settings(); got.Enabled || got.Dir != badDir {
		t.Fatalf("persisted = %+v", got)
	}
}

func TestDaysFollowTheViewersClock(t *testing.T) {
	st, err := store.Open(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()
	// 02:00 on 26 December in Jakarta is still 25 December in UTC.
	at := time.Date(2026, 12, 25, 19, 0, 0, 0, time.UTC).UnixMilli()
	for i, cam := range []string{"teras", "teras", "tengah"} {
		seg := store.SegmentInput{Camera: cam, Dir: "/x", Path: fmt.Sprintf("%d.mp4", i), StartedAt: at + int64(i)*86_400_000, EndedAt: at + 1, Bytes: 1}
		if err := st.InsertSegment(seg); err != nil {
			t.Fatal(err)
		}
	}
	svc := &Service{st: st}
	for _, c := range []struct {
		cam    string
		offset int
		want   string
	}{
		{"teras", 7 * 60, "2026-12-26 2026-12-27"},
		{"teras", 0, "2026-12-25 2026-12-26"},
		{"", 7 * 60, "2026-12-26 2026-12-27 2026-12-28"},
		{"none", 0, ""},
	} {
		days, err := svc.Days(c.cam, c.offset)
		if err != nil || days == nil || strings.Join(days, " ") != c.want {
			t.Errorf("Days(%q, %d) = %v, %v; want %q", c.cam, c.offset, days, err, c.want)
		}
	}
	if _, err := svc.Days("", 9999); err == nil {
		t.Error("bad offset accepted")
	}
}
