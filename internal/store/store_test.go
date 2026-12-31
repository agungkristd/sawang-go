package store

import (
	"database/sql"
	"os"
	"path/filepath"
	"reflect"
	"testing"

	"sawang/internal/domain"
)

func testDir(t *testing.T) string {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "store-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	return dir
}

func openTest(t *testing.T) (*Store, string) {
	t.Helper()
	dir := testDir(t)
	st, err := Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = st.Close() })
	return st, dir
}

func TestOpenCreatesSchemaAndMigratesLegacy(t *testing.T) {
	st, dir := openTest(t)
	for _, table := range []string{"settings", "recordings"} {
		var name string
		err := st.DB().QueryRow("SELECT name FROM sqlite_master WHERE type='table' AND name=?", table).Scan(&name)
		if err != nil || name != table {
			t.Fatalf("table %s missing: %v", table, err)
		}
	}
	_ = st.Close()
	for _, suffix := range []string{"", "-wal", "-shm"} {
		_ = os.Remove(filepath.Join(dir, "sawang.db"+suffix))
	}
	legacy := filepath.Join(dir, "cctv.db")
	legacyDB, err := sql.Open("sqlite", legacy)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := legacyDB.Exec("CREATE TABLE old_data (v TEXT); INSERT INTO old_data VALUES ('keep')"); err != nil {
		t.Fatal(err)
	}
	if err := legacyDB.Close(); err != nil {
		t.Fatal(err)
	}
	st2, err := Open(dir)
	if err != nil {
		t.Fatalf("open migrated legacy db: %v", err)
	}
	var v string
	if err := st2.DB().QueryRow("SELECT v FROM old_data").Scan(&v); err != nil || v != "keep" {
		t.Fatalf("legacy data lost: v=%q err=%v", v, err)
	}
	_ = st2.Close()
	if _, err := os.Stat(legacy); !os.IsNotExist(err) {
		t.Fatalf("legacy cctv.db still present")
	}
	if _, err := os.Stat(filepath.Join(dir, "sawang.db")); err != nil {
		t.Fatalf("migrated sawang.db missing: %v", err)
	}
}

func TestSettingsRoundTripAndFallback(t *testing.T) {
	st, dir := openTest(t)
	def := domain.DefaultSettings(filepath.Join(dir, "recordings"))
	if got := st.GetSettings(); !reflect.DeepEqual(got, def) {
		t.Fatalf("defaults: got %+v want %+v", got, def)
	}
	want := domain.RecordingSettings{
		Enabled: true, Dir: "/data/recordings", MaxDays: 14, MaxGB: 5, SegmentMinutes: 7,
		Cameras: []string{"teras", "tengah"},
	}
	if err := st.SaveSettings(want); err != nil {
		t.Fatal(err)
	}
	if got := st.GetSettings(); !reflect.DeepEqual(got, want) {
		t.Fatalf("roundtrip: got %+v want %+v", got, want)
	}
	if err := st.SetSetting("record_max_days", "-1"); err != nil {
		t.Fatal(err)
	}
	if got := st.GetSettings(); !reflect.DeepEqual(got, def) {
		t.Fatalf("invalid value should fall back to defaults: got %+v want %+v", got, def)
	}
	if err := st.SaveSettings(want); err != nil {
		t.Fatal(err)
	}
	if err := st.SetSetting("record_cameras", "{bad json"); err != nil {
		t.Fatal(err)
	}
	if got := st.GetSettings(); !reflect.DeepEqual(got, def) {
		t.Fatalf("bad cameras JSON should fall back to defaults: got %+v", got)
	}
}

func TestRecordingsCRUD(t *testing.T) {
	st, _ := openTest(t)
	seg := func(camera, path string, started, ended, bytes int64) SegmentInput {
		return SegmentInput{Camera: camera, Dir: "/rec", Path: path, StartedAt: started, EndedAt: ended, Bytes: bytes}
	}
	if err := st.InsertSegment(seg("teras", "a.mp4", 1000, 61000, 100)); err != nil {
		t.Fatal(err)
	}
	if err := st.InsertSegment(seg("teras", "b.mp4", 2000, 62000, 200)); err != nil {
		t.Fatal(err)
	}
	if err := st.InsertSegment(seg("tengah", "c.mp4", 3000, 63000, 300)); err != nil {
		t.Fatal(err)
	}
	list, err := st.ListSegments("teras", 0, 10000)
	if err != nil {
		t.Fatal(err)
	}
	if len(list) != 2 || list[0].Path != "b.mp4" || list[1].Path != "a.mp4" {
		t.Fatalf("list desc = %+v", list)
	}
	all, err := st.ListSegments("", 0, 10000)
	if err != nil || len(all) != 3 || all[0].Path != "c.mp4" {
		t.Fatalf("all desc = %+v err=%v", all, err)
	}
	asc, err := st.ListAllSegments()
	if err != nil || len(asc) != 3 || asc[0].Path != "a.mp4" || asc[2].Path != "c.mp4" {
		t.Fatalf("all asc = %+v err=%v", asc, err)
	}
	id := list[1].ID
	got, err := st.GetSegment(id)
	if err != nil || got == nil || got.Path != "a.mp4" {
		t.Fatalf("get = %+v err=%v", got, err)
	}
	if missing, err := st.GetSegment(9999); err != nil || missing != nil {
		t.Fatalf("missing get = %+v err=%v", missing, err)
	}
	if err := st.UpdateSegmentBytes(id, 150); err != nil {
		t.Fatal(err)
	}
	got, _ = st.GetSegment(id)
	if got.Bytes != 150 {
		t.Fatalf("bytes = %d", got.Bytes)
	}
	if err := st.RenameCameraSegments("teras", "belakang"); err != nil {
		t.Fatal(err)
	}
	list, _ = st.ListSegments("belakang", 0, 10000)
	if len(list) != 2 {
		t.Fatalf("rename segments = %+v", list)
	}
	// INSERT OR REPLACE on the same (dir, path) updates the row.
	if err := st.InsertSegment(seg("belakang", "a.mp4", 1000, 61500, 175)); err != nil {
		t.Fatal(err)
	}
	list, _ = st.ListSegments("belakang", 0, 10000)
	if len(list) != 2 {
		t.Fatalf("replace created duplicate: %+v", list)
	}
	if err := st.DeleteSegment(id); err != nil {
		t.Fatal(err)
	}
	if missing, _ := st.GetSegment(id); missing != nil {
		t.Fatalf("deleted segment still present")
	}
}

func TestMetaAndPtzFiles(t *testing.T) {
	st, dir := openTest(t)
	if meta := st.ReadMeta(); len(meta) != 0 {
		t.Fatalf("missing meta should be empty, got %+v", meta)
	}
	ptz := true
	meta := map[string]domain.CameraMeta{
		"teras": {Brand: "EZVIZ", Model: "CS-H8c", Xaddr: "http://192.168.110.169/onvif/PTZ", Profile: "main", PTZ: &ptz, Vendor: "ezviz", Serial: "SN1234"},
	}
	if err := st.WriteMeta(meta); err != nil {
		t.Fatal(err)
	}
	got := st.ReadMeta()
	if got["teras"].Brand != "EZVIZ" || got["teras"].PTZ == nil || !*got["teras"].PTZ || got["teras"].Serial != "SN1234" {
		t.Fatalf("meta roundtrip = %+v", got)
	}
	if _, err := os.Stat(filepath.Join(dir, "cameras.meta.json")); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, "ptz.json"), []byte(`{"lama":"E38485058"}`), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := st.RenamePtzSerial("lama", "baru"); err != nil {
		t.Fatal(err)
	}
	serials := st.ReadPtzSerials()
	if serials["baru"] != "E38485058" || serials["lama"] != "" {
		t.Fatalf("ptz rename = %+v", serials)
	}
	if err := st.RenamePtzSerial("tidak-ada", "x"); err != nil {
		t.Fatal(err)
	}
}
