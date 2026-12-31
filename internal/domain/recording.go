package domain

import (
	"fmt"
	"math"
	"sort"
	"strconv"
	"strings"

	"sawang/internal/config"
)

type RecordingSettings struct {
	Enabled        bool     `json:"enabled"`
	Dir            string   `json:"dir"`
	MaxDays        int      `json:"maxDays"`
	MaxGB          int      `json:"maxGB"`
	SegmentMinutes int      `json:"segmentMinutes"`
	Cameras        []string `json:"cameras"`
}

const (
	DefaultMaxDays          = 7
	DefaultMaxGB            = 30
	DefaultSegmentMinutes   = 1
	MinSegmentMinutes       = 1
	MaxSegmentMinutes       = 15
)

func DefaultSettings(dir string) RecordingSettings {
	return RecordingSettings{
		Enabled:        true,
		Dir:            dir,
		MaxDays:        DefaultMaxDays,
		MaxGB:          DefaultMaxGB,
		SegmentMinutes: DefaultSegmentMinutes,
		Cameras:        nil,
	}
}

func toNumber(v any) (float64, bool) {
	switch n := v.(type) {
	case float64:
		return n, true
	case int:
		return float64(n), true
	case int64:
		return float64(n), true
	case string:
		f, err := strconv.ParseFloat(strings.TrimSpace(n), 64)
		if err != nil || math.IsNaN(f) || math.IsInf(f, 0) {
			return 0, false
		}
		return f, true
	default:
		return 0, false
	}
}

// ValidateSettings mirrors src/domain/recording.ts validateSettings.
func ValidateSettings(input any, fallback RecordingSettings) (RecordingSettings, error) {
	o, ok := input.(map[string]any)
	if !ok || o == nil {
		return RecordingSettings{}, fmt.Errorf("Data tidak valid.")
	}
	enabled := fallback.Enabled
	if raw, ok := o["enabled"]; ok {
		b, ok := raw.(bool)
		if !ok {
			return RecordingSettings{}, fmt.Errorf("Data tidak valid.")
		}
		enabled = b
	}
	dir := fallback.Dir
	if s, ok := o["dir"].(string); ok {
		dir = strings.TrimSpace(s)
	}
	if dir == "" || !strings.HasPrefix(dir, "/") || strings.ContainsRune(dir, 0) {
		return RecordingSettings{}, fmt.Errorf("Folder harus path absolut.")
	}
	// Zero turns a limit off: recordings are kept forever or grow past any size
	// cap. The recorder still deletes the oldest when the disk itself is full.
	maxDays := float64(fallback.MaxDays)
	if raw, ok := o["maxDays"]; ok && raw != nil {
		n, ok := toNumber(raw)
		if !ok {
			return RecordingSettings{}, fmt.Errorf("Umur simpan harus 0–365 hari.")
		}
		maxDays = n
	} else if ok && raw == nil {
		return RecordingSettings{}, fmt.Errorf("Umur simpan harus 0–365 hari.")
	}
	if math.IsNaN(maxDays) || math.IsInf(maxDays, 0) || maxDays < 0 || maxDays > 365 {
		return RecordingSettings{}, fmt.Errorf("Umur simpan harus 0–365 hari.")
	}
	maxGB := float64(fallback.MaxGB)
	if raw, ok := o["maxGB"]; ok {
		if raw == nil {
			return RecordingSettings{}, fmt.Errorf("Batas ukuran harus 0–10000 GB.")
		}
		n, ok := toNumber(raw)
		if !ok {
			return RecordingSettings{}, fmt.Errorf("Batas ukuran harus 0–10000 GB.")
		}
		maxGB = n
	}
	if math.IsNaN(maxGB) || math.IsInf(maxGB, 0) || maxGB < 0 || maxGB > 10000 {
		return RecordingSettings{}, fmt.Errorf("Batas ukuran harus 0–10000 GB.")
	}
	segmentMinutes := float64(fallback.SegmentMinutes)
	if raw, ok := o["segmentMinutes"]; ok {
		if raw == nil {
			return RecordingSettings{}, fmt.Errorf("Durasi rekaman harus 1–15 menit.")
		}
		n, ok := toNumber(raw)
		if !ok {
			return RecordingSettings{}, fmt.Errorf("Durasi rekaman harus 1–15 menit.")
		}
		segmentMinutes = n
	}
	if math.IsNaN(segmentMinutes) || math.IsInf(segmentMinutes, 0) ||
		segmentMinutes < MinSegmentMinutes || segmentMinutes > MaxSegmentMinutes {
		return RecordingSettings{}, fmt.Errorf("Durasi rekaman harus 1–15 menit.")
	}
	cameras := fallback.Cameras
	if raw, ok := o["cameras"]; ok {
		if raw == nil {
			cameras = nil
		} else {
			list, ok := raw.([]any)
			if !ok {
				if s, ok2 := raw.([]string); ok2 {
					list = make([]any, len(s))
					for i := range s {
						list[i] = s[i]
					}
				} else {
					return RecordingSettings{}, fmt.Errorf("Daftar kamera tidak valid.")
				}
			}
			seen := make(map[string]struct{}, len(list))
			out := make([]string, 0, len(list))
			for _, item := range list {
				name, ok := item.(string)
				if !ok || !config.NameRE.MatchString(name) {
					return RecordingSettings{}, fmt.Errorf("Daftar kamera tidak valid.")
				}
				if _, dup := seen[name]; dup {
					continue
				}
				seen[name] = struct{}{}
				out = append(out, name)
			}
			cameras = out
		}
	}
	return RecordingSettings{
		Enabled:        enabled,
		Dir:            dir,
		MaxDays:        int(math.Round(maxDays)),
		MaxGB:          int(math.Round(maxGB)),
		SegmentMinutes: int(math.Round(segmentMinutes)),
		Cameras:        cameras,
	}, nil
}

func IsSafeRelPath(rel string) bool {
	if rel == "" || strings.HasPrefix(rel, "/") || strings.ContainsRune(rel, 0) || strings.ContainsRune(rel, '\\') {
		return false
	}
	for _, part := range strings.Split(rel, "/") {
		if part == "" || part == "." || part == ".." {
			return false
		}
	}
	return true
}

type SegmentMeta struct {
	ID        int64
	StartedAt int64
	Bytes     int64
}

// OldestToFree picks the oldest segments that together free at least need bytes.
// It returns nothing when all of them would not be enough.
func OldestToFree(segments []SegmentMeta, need int64) []int64 {
	sorted := make([]SegmentMeta, len(segments))
	copy(sorted, segments)
	sort.SliceStable(sorted, func(i, j int) bool { return sorted[i].StartedAt < sorted[j].StartedAt })
	var out []int64
	for _, s := range sorted {
		if need <= 0 {
			break
		}
		out = append(out, s.ID)
		need -= s.Bytes
	}
	if need > 0 {
		return nil
	}
	return out
}

func RetentionVictims(segments []SegmentMeta, nowMs int64, maxDays, maxGB int) []int64 {
	maxAgeMs := int64(maxDays) * 86_400_000
	maxBytes := int64(maxGB) * 1_000_000_000
	sorted := make([]SegmentMeta, len(segments))
	copy(sorted, segments)
	sort.SliceStable(sorted, func(i, j int) bool { return sorted[i].StartedAt < sorted[j].StartedAt })
	victims := make(map[int64]bool)
	out := make([]int64, 0)
	var total int64
	for _, s := range sorted {
		if maxDays > 0 && nowMs-s.StartedAt > maxAgeMs {
			victims[s.ID] = true
			out = append(out, s.ID)
		} else {
			total += s.Bytes
		}
	}
	if maxGB > 0 {
		for _, s := range sorted {
			if total <= maxBytes {
				break
			}
			if victims[s.ID] {
				continue
			}
			victims[s.ID] = true
			out = append(out, s.ID)
			total -= s.Bytes
		}
	}
	return out
}
