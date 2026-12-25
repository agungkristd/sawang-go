package recorder

import (
	"bytes"
	"os"
	"path/filepath"
	"testing"
	"time"

	"sawang/internal/audio"
	"sawang/internal/configrepo"
	"sawang/internal/domain"
	"sawang/internal/mp4"
	"sawang/internal/rtsp"
	"sawang/internal/store"
)

func testDir(t *testing.T) string {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "recorder-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	abs, _ := filepath.Abs(dir)
	return abs
}

func TestSegmentWriterWritesPlayableMP4AndRow(t *testing.T) {
	dir := testDir(t)
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()
	repo := configrepo.New(dir)
	recDir := filepath.Join(dir, "recordings")
	if err := st.SaveSettings(domain.RecordingSettings{
		Dir: recDir, MaxDays: 7, MaxGB: 30, SegmentMinutes: 1, Cameras: []string{},
	}); err != nil {
		t.Fatal(err)
	}
	w := &segmentWriter{cam: "teras", st: st, repo: repo}
	// valid baseline SPS/PPS
	sps := []byte{0x67, 0x42, 0xc0, 0x1f, 0xda, 0x01, 0x40, 0x16, 0xe8, 0x40, 0x00, 0x00, 0x03, 0x00, 0x40, 0x00, 0x00, 0x0f, 0x03, 0xc6, 0x0c, 0x80}
	pps := []byte{0x68, 0xce, 0x3c, 0x80}
	key := []byte{0, 0, 0, 2, 0x65, 0x88}
	p := []byte{0, 0, 0, 2, 0x41, 0x9a}
	if err := w.Write(rtsp.Sample{PTS: 0, Data: p, Keyframe: false}, sps, pps, nil); err != nil {
		t.Fatal(err)
	}
	if w.active {
		t.Fatal("non-keyframe should not open a segment")
	}
	if err := w.Write(rtsp.Sample{PTS: 90000, Data: key, Keyframe: true}, sps, pps, nil); err != nil {
		t.Fatal(err)
	}
	if !w.active {
		t.Fatal("keyframe should open a segment")
	}
	abs := w.abs
	if err := w.Write(rtsp.Sample{PTS: 93000, Data: p, Keyframe: false}, sps, pps, nil); err != nil {
		t.Fatal(err)
	}
	if err := w.finalize(); err != nil {
		t.Fatal(err)
	}
	data, err := os.ReadFile(abs)
	if err != nil {
		t.Fatal(err)
	}
	if len(data) < 100 || !bytes.Equal(data[4:8], []byte("ftyp")) {
		t.Fatalf("mp4 header invalid (len=%d)", len(data))
	}
	if !bytes.Contains(data, []byte("moov")) || !bytes.Contains(data, []byte("mdat")) || bytes.Contains(data, []byte("mvex")) {
		t.Fatal("progressive mp4 boxes missing")
	}
	if _, err := os.Stat(abs + ".samples.tmp"); !os.IsNotExist(err) {
		t.Fatal("temp file not removed")
	}
	rows, err := st.ListAllSegments()
	if err != nil || len(rows) != 1 {
		t.Fatalf("rows = %v err=%v", rows, err)
	}
	if rows[0].Camera != "teras" || rows[0].Bytes != int64(len(data)) || rows[0].Path == "" {
		t.Fatalf("row = %+v", rows[0])
	}
	// Validate the header parses as a progressive MP4 with matching durations.
	if _, err := mp4.ProgressiveHeader(sps, pps, []mp4.SampleMeta{{Duration: 3000, Size: 6, Key: true}, {Duration: 3000, Size: 6, Key: false}}); err != nil {
		t.Fatal(err)
	}
}

func TestRecordingEventSubscribersReceiveSegmentNotifications(t *testing.T) {
	dir := testDir(t)
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()
	repo := configrepo.New(dir)
	svc := New(st, repo, nil)
	defer svc.Stop()
	ch := svc.SubscribeEvents()
	defer svc.UnsubscribeEvents(ch)
	svc.notifySegment()
	select {
	case <-ch:
	case <-time.After(100 * time.Millisecond):
		t.Fatal("subscriber did not receive segment notification")
	}
}

func TestSegmentWriterNotifiesWhenSegmentCommitted(t *testing.T) {
	dir := testDir(t)
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()
	repo := configrepo.New(dir)
	if err := st.SaveSettings(domain.RecordingSettings{
		Dir: filepath.Join(dir, "recordings"), MaxDays: 7, MaxGB: 30, SegmentMinutes: 1, Cameras: []string{},
	}); err != nil {
		t.Fatal(err)
	}
	sps := []byte{0x67, 0x42, 0xc0, 0x1f, 0xda, 0x01, 0x40, 0x16, 0xe8, 0x40, 0x00, 0x00, 0x03, 0x00, 0x40, 0x00, 0x00, 0x0f, 0x03, 0xc6, 0x0c, 0x80}
	pps := []byte{0x68, 0xce, 0x3c, 0x80}
	key := []byte{0, 0, 0, 2, 0x65, 0x88}
	notified := 0
	w := &segmentWriter{cam: "teras", st: st, repo: repo, onSegment: func() { notified++ }}
	if err := w.Write(rtsp.Sample{PTS: 90000, Data: key, Keyframe: true}, sps, pps, nil); err != nil {
		t.Fatal(err)
	}
	if err := w.finalize(); err != nil {
		t.Fatal(err)
	}
	if notified != 1 {
		t.Fatalf("segment notifications = %d, want 1", notified)
	}
}

func TestSegmentWriterWritesFLACAudio(t *testing.T) {
	dir := testDir(t)
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()
	repo := configrepo.New(dir)
	if err := st.SaveSettings(domain.RecordingSettings{
		Dir: filepath.Join(dir, "recordings"), MaxDays: 7, MaxGB: 30, SegmentMinutes: 1, Cameras: []string{},
	}); err != nil {
		t.Fatal(err)
	}
	sps := []byte{0x67, 0x42, 0xc0, 0x1f, 0xda, 0x01, 0x40, 0x16, 0xe8, 0x40, 0x00, 0x00, 0x03, 0x00, 0x40, 0x00, 0x00, 0x0f, 0x03, 0xc6, 0x0c, 0x80}
	pps := []byte{0x68, 0xce, 0x3c, 0x80}
	key := []byte{0, 0, 0, 2, 0x65, 0x88}
	audioCfg := &mp4.AudioConfig{Codec: mp4.AudioCodecFLAC, SampleRate: 8000, Channels: 1, Config: audio.FLACStreamInfo(8000, 1)}
	w := &segmentWriter{cam: "teras", st: st, repo: repo}
	if err := w.Write(rtsp.Sample{PTS: 90000, Data: key, Keyframe: true}, sps, pps, audioCfg); err != nil {
		t.Fatal(err)
	}
	if err := w.Write(rtsp.Sample{Track: 1, PTS: 0, Data: []byte{0xff, 0xf9, 0x10, 0x00}}, sps, pps, audioCfg); err != nil {
		t.Fatal(err)
	}
	abs := w.abs
	if err := w.finalize(); err != nil {
		t.Fatal(err)
	}
	data, err := os.ReadFile(abs)
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Contains(data, []byte("fLaC")) || !bytes.Contains(data, []byte("dfLa")) {
		t.Fatal("progressive MP4 does not contain the FLAC audio track")
	}
}

func TestCleanStaleTempsRemovesLeftovers(t *testing.T) {
	dir := testDir(t)
	nested := filepath.Join(dir, "teras", "2026-12-25")
	if err := os.MkdirAll(nested, 0o755); err != nil {
		t.Fatal(err)
	}
	stale := []string{
		filepath.Join(nested, "150405.mp4.part"),
		filepath.Join(nested, "150406.mp4.samples.tmp"),
		filepath.Join(nested, "150406.mp4.audio.tmp"),
	}
	keep := filepath.Join(nested, "150407.mp4")
	for _, p := range append(stale, keep) {
		if err := os.WriteFile(p, []byte("x"), 0o644); err != nil {
			t.Fatal(err)
		}
	}
	cleanStaleTemps(dir)
	for _, p := range stale {
		if _, err := os.Stat(p); !os.IsNotExist(err) {
			t.Fatalf("stale file not removed: %s", p)
		}
	}
	if _, err := os.Stat(keep); err != nil {
		t.Fatal("finished segment must survive cleanup")
	}
}

func TestOpenFailsWhenDiskNearlyFull(t *testing.T) {
	dir := testDir(t)
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	defer st.Close()
	repo := configrepo.New(dir)
	if err := st.SaveSettings(domain.RecordingSettings{
		Dir: filepath.Join(dir, "recordings"), MaxDays: 7, MaxGB: 30, SegmentMinutes: 1, Cameras: []string{},
	}); err != nil {
		t.Fatal(err)
	}
	orig := diskFreeBytes
	diskFreeBytes = func(string) (uint64, bool) { return minFreeBytes - 1, true }
	defer func() { diskFreeBytes = orig }()

	w := &segmentWriter{cam: "teras", st: st, repo: repo}
	sps := []byte{0x67, 0x42, 0xc0, 0x1f, 0xda, 0x01, 0x40, 0x16, 0xe8, 0x40, 0x00, 0x00, 0x03, 0x00, 0x40, 0x00, 0x00, 0x0f, 0x03, 0xc6, 0x0c, 0x80}
	pps := []byte{0x68, 0xce, 0x3c, 0x80}
	key := []byte{0, 0, 0, 2, 0x65, 0x88}
	err = w.Write(rtsp.Sample{PTS: 90000, Data: key, Keyframe: true}, sps, pps, nil)
	if err == nil {
		t.Fatal("expected disk-full error")
	}
	if err.Error() != "Ruang penyimpanan hampir penuh." {
		t.Fatalf("unexpected error: %v", err)
	}
	if w.active {
		t.Fatal("writer must not activate on disk-full")
	}
}

func TestDiskFreeBytesRealFS(t *testing.T) {
	dir := testDir(t)
	free, ok := diskFreeBytesImpl(dir)
	if !ok {
		t.Skip("free-space check unsupported on this platform")
	}
	if free == 0 {
		t.Fatal("real filesystem reported zero free bytes")
	}
	if _, ok := diskFreeBytesImpl(filepath.Join(dir, "does-not-exist")); ok {
		t.Fatal("missing dir should report unsupported, not a fake value")
	}
}
