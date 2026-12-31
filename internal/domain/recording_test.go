package domain

import (
	"reflect"
	"slices"
	"testing"
)

func TestValidateSettings(t *testing.T) {
	def := DefaultSettings("/rec")
	if _, err := ValidateSettings(map[string]any{"dir": "relative/path"}, def); err == nil || err.Error() != "Folder harus path absolut." {
		t.Fatalf("relative dir = %v", err)
	}
	if _, err := ValidateSettings(map[string]any{"maxDays": -1.0}, def); err == nil {
		t.Fatal("maxDays -1 accepted")
	}
	if _, err := ValidateSettings(map[string]any{"maxGB": 99999.0}, def); err == nil {
		t.Fatal("maxGB 99999 accepted")
	}
	if _, err := ValidateSettings(map[string]any{"cameras": []any{"Bad Name"}}, def); err == nil {
		t.Fatal("bad camera name accepted")
	}
	if _, err := ValidateSettings(map[string]any{"segmentMinutes": 0.0}, def); err == nil || err.Error() != "Durasi rekaman harus 1–15 menit." {
		t.Fatalf("segment 0 = %v", err)
	}
	if _, err := ValidateSettings(map[string]any{"maxDays": "abc"}, def); err == nil || err.Error() != "Umur simpan harus 0–365 hari." {
		t.Fatalf("nan days = %v", err)
	}
	got, err := ValidateSettings(map[string]any{
		"dir": "/rec", "maxDays": 2.6, "maxGB": 10.4, "segmentMinutes": 5.4,
		"cameras": []any{"a", "b", "a"},
	}, def)
	if err != nil {
		t.Fatal(err)
	}
	want := RecordingSettings{Enabled: true, Dir: "/rec", MaxDays: 3, MaxGB: 10, SegmentMinutes: 5, Cameras: []string{"a", "b"}}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("got %+v want %+v", got, want)
	}
	got, err = ValidateSettings(map[string]any{"cameras": nil}, def)
	if err != nil || got.Cameras != nil {
		t.Fatalf("null cameras: %v %+v", err, got)
	}
	if _, err := ValidateSettings(map[string]any{"enabled": "no"}, def); err == nil || err.Error() != "Data tidak valid." {
		t.Fatalf("bad enabled = %v", err)
	}
	got, err = ValidateSettings(map[string]any{"enabled": false}, def)
	if err != nil || got.Enabled {
		t.Fatalf("enabled false: %v %+v", err, got)
	}
	got, err = ValidateSettings(map[string]any{}, def)
	if err != nil || !reflect.DeepEqual(got, def) {
		t.Fatalf("fallback: %v %+v", err, got)
	}
}

func TestIsSafeRelPath(t *testing.T) {
	for _, ok := range []string{"2026-01-01/cam.mp4", "a/b-c.mp4"} {
		if !IsSafeRelPath(ok) {
			t.Fatalf("%q should be safe", ok)
		}
	}
	for _, bad := range []string{"", "/abs", "a/../b", "a//b", "a/./b", `a\b`, "a/\x00b"} {
		if IsSafeRelPath(bad) {
			t.Fatalf("%q should be unsafe", bad)
		}
	}
}

func TestRetentionVictims(t *testing.T) {
	const day = int64(86_400_000)
	now := 100 * day
	segs := []SegmentMeta{
		{ID: 1, StartedAt: now - 10*day, Bytes: 1_000_000_000},
		{ID: 2, StartedAt: now - 2*day, Bytes: 2_000_000_000},
		{ID: 3, StartedAt: now - 1*day, Bytes: 2_000_000_000},
	}
	check := func(maxDays, maxGB int, want []int64) {
		t.Helper()
		got := RetentionVictims(segs, now, maxDays, maxGB)
		slices.Sort(got)
		if !slices.Equal(got, want) {
			t.Fatalf("maxDays=%d maxGB=%d got %v want %v", maxDays, maxGB, got, want)
		}
	}
	check(7, 100, []int64{1})
	check(30, 3, []int64{1, 2})
	check(30, 10, []int64{})
	// Zero turns a limit off: the other one still applies on its own.
	check(0, 10, []int64{})
	check(0, 3, []int64{1, 2})
	check(7, 0, []int64{1})
	check(0, 0, []int64{})
}
