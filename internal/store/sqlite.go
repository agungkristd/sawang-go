// Package store persists settings and recordings with the same SQLite schema as the TS server.
package store

import (
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strconv"

	_ "modernc.org/sqlite"

	"sawang/internal/domain"
)

type Store struct {
	db      *sql.DB
	dataDir string
}

// Open opens sawang.db inside dataDir, migrates a legacy cctv.db if present,
// and creates the schema used by the TypeScript server.
func Open(dataDir string) (*Store, error) {
	if err := os.MkdirAll(dataDir, 0o755); err != nil {
		return nil, err
	}
	dbFile := filepath.Join(dataDir, "sawang.db")
	legacy := filepath.Join(dataDir, "cctv.db")
	if _, err := os.Stat(dbFile); os.IsNotExist(err) {
		if _, err := os.Stat(legacy); err == nil {
			for _, suffix := range []string{"", "-wal", "-shm"} {
				if _, err := os.Stat(legacy + suffix); err == nil {
					_ = os.Rename(legacy+suffix, dbFile+suffix)
				}
			}
		}
	}
	db, err := sql.Open("sqlite", dbFile)
	if err != nil {
		return nil, err
	}
	// One connection keeps memory bounded and avoids SQLITE_BUSY on writes.
	db.SetMaxOpenConns(1)
	if _, err := db.Exec("PRAGMA journal_mode = WAL;"); err != nil {
		db.Close()
		return nil, err
	}
	if _, err := db.Exec(`
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS recordings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  camera TEXT NOT NULL,
  dir TEXT NOT NULL,
  path TEXT NOT NULL,
  started_at INTEGER NOT NULL,
  ended_at INTEGER NOT NULL,
  bytes INTEGER NOT NULL,
  UNIQUE(dir, path)
);
CREATE INDEX IF NOT EXISTS idx_recordings_camera_started ON recordings(camera, started_at);
`); err != nil {
		db.Close()
		return nil, err
	}
	return &Store{db: db, dataDir: dataDir}, nil
}

func (s *Store) Close() error { return s.db.Close() }

func (s *Store) DB() *sql.DB { return s.db }

func (s *Store) DataDir() string { return s.dataDir }

func (s *Store) GetSetting(key string) (string, bool, error) {
	var value string
	err := s.db.QueryRow("SELECT value FROM settings WHERE key = ?", key).Scan(&value)
	if errors.Is(err, sql.ErrNoRows) {
		return "", false, nil
	}
	if err != nil {
		return "", false, err
	}
	return value, true, nil
}

func (s *Store) SetSetting(key, value string) error {
	_, err := s.db.Exec(
		"INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
		key, value,
	)
	return err
}

// GetSettings returns recording settings with the same defaults and validation
// fallback as src/repositories/recording-repo.ts.
func (s *Store) GetSettings() domain.RecordingSettings {
	// docker-compose bind-mounts the host recordings folder at /recordings.
	defDir := filepath.Join(s.dataDir, "recordings")
	if st, err := os.Stat("/recordings"); err == nil && st.IsDir() {
		defDir = "/recordings"
	}
	def := domain.DefaultSettings(defDir)
	raw := make(map[string]any)
	rows, err := s.db.Query("SELECT key, value FROM settings")
	if err != nil {
		return def
	}
	defer rows.Close()
	values := make(map[string]string)
	for rows.Next() {
		var k, v string
		if err := rows.Scan(&k, &v); err != nil {
			return def
		}
		values[k] = v
	}
	if rows.Err() != nil {
		return def
	}
	if v, ok := values["record_enabled"]; ok {
		raw["enabled"] = v == "1"
	}
	if v, ok := values["record_dir"]; ok {
		raw["dir"] = v
	} else {
		raw["dir"] = def.Dir
	}
	// A stored dir equal to the volume-internal default was never a deliberate
	// choice (it got pinned by saving settings before /recordings was mounted);
	// treat it as unset so the docker mount wins.
	if raw["dir"] == filepath.Join(s.dataDir, "recordings") && def.Dir != raw["dir"] {
		raw["dir"] = def.Dir
	}
	if v, ok := values["record_max_days"]; ok {
		raw["maxDays"] = v
	}
	if v, ok := values["record_max_gb"]; ok {
		raw["maxGB"] = v
	}
	if v, ok := values["record_segment_minutes"]; ok {
		raw["segmentMinutes"] = v
	}
	if v, ok := values["record_cameras"]; ok {
		var cameras any
		if err := json.Unmarshal([]byte(v), &cameras); err != nil {
			return def
		}
		raw["cameras"] = cameras
	}
	out, err := domain.ValidateSettings(raw, def)
	if err != nil {
		return def
	}
	return out
}

func (s *Store) SaveSettings(v domain.RecordingSettings) error {
	cams, err := json.Marshal(v.Cameras)
	if err != nil {
		return err
	}
	tx, err := s.db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	const q = "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
	enabled := "0"
	if v.Enabled {
		enabled = "1"
	}
	for _, kv := range [][2]string{
		{"record_enabled", enabled},
		{"record_dir", v.Dir},
		{"record_max_days", strconv.Itoa(v.MaxDays)},
		{"record_max_gb", strconv.Itoa(v.MaxGB)},
		{"record_segment_minutes", strconv.Itoa(v.SegmentMinutes)},
		{"record_cameras", string(cams)},
	} {
		if _, err := tx.Exec(q, kv[0], kv[1]); err != nil {
			return err
		}
	}
	return tx.Commit()
}

type SegmentRow struct {
	ID        int64  `json:"id"`
	Camera    string `json:"camera"`
	Dir       string `json:"dir"`
	Path      string `json:"path"`
	StartedAt int64  `json:"startedAt"`
	EndedAt   int64  `json:"endedAt"`
	Bytes     int64  `json:"bytes"`
}

type SegmentInput struct {
	Camera    string
	Dir       string
	Path      string
	StartedAt int64
	EndedAt   int64
	Bytes     int64
}

const segmentCols = "id, camera, dir, path, started_at, ended_at, bytes"

func scanSegment(sc interface{ Scan(...any) error }) (SegmentRow, error) {
	var r SegmentRow
	err := sc.Scan(&r.ID, &r.Camera, &r.Dir, &r.Path, &r.StartedAt, &r.EndedAt, &r.Bytes)
	return r, err
}

func (s *Store) InsertSegment(in SegmentInput) error {
	_, err := s.db.Exec(
		"INSERT OR REPLACE INTO recordings (camera, dir, path, started_at, ended_at, bytes) VALUES (?, ?, ?, ?, ?, ?)",
		in.Camera, in.Dir, in.Path, in.StartedAt, in.EndedAt, in.Bytes,
	)
	return err
}

func (s *Store) ListSegments(camera string, fromMs, toMs int64) ([]SegmentRow, error) {
	var rows *sql.Rows
	var err error
	if camera != "" {
		rows, err = s.db.Query(
			"SELECT "+segmentCols+" FROM recordings WHERE camera = ? AND started_at >= ? AND started_at < ? ORDER BY started_at DESC",
			camera, fromMs, toMs,
		)
	} else {
		rows, err = s.db.Query(
			"SELECT "+segmentCols+" FROM recordings WHERE started_at >= ? AND started_at < ? ORDER BY started_at DESC",
			fromMs, toMs,
		)
	}
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := make([]SegmentRow, 0)
	for rows.Next() {
		r, err := scanSegment(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, r)
	}
	return out, rows.Err()
}

func (s *Store) ListAllSegments() ([]SegmentRow, error) {
	rows, err := s.db.Query("SELECT " + segmentCols + " FROM recordings ORDER BY started_at")
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := make([]SegmentRow, 0)
	for rows.Next() {
		r, err := scanSegment(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, r)
	}
	return out, rows.Err()
}

type CameraBytes struct {
	Dir    string
	Camera string
	Bytes  int64
}

// UsageByCamera sums recording sizes per folder and camera.
// RecordingDays lists the days (YYYY-MM-DD) with recordings, on a clock
// offsetMinutes ahead of UTC. An empty camera means all cameras.
func (s *Store) RecordingDays(camera string, offsetMinutes int) ([]string, error) {
	rows, err := s.db.Query(
		"SELECT DISTINCT date(started_at / 1000 + ?1, 'unixepoch') AS day FROM recordings WHERE ?2 = '' OR camera = ?2 ORDER BY day",
		offsetMinutes*60, camera,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	days := []string{}
	for rows.Next() {
		var day string
		if err := rows.Scan(&day); err != nil {
			return nil, err
		}
		days = append(days, day)
	}
	return days, rows.Err()
}

func (s *Store) UsageByCamera() ([]CameraBytes, error) {
	rows, err := s.db.Query("SELECT dir, camera, SUM(bytes) FROM recordings GROUP BY dir, camera")
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []CameraBytes
	for rows.Next() {
		var u CameraBytes
		if err := rows.Scan(&u.Dir, &u.Camera, &u.Bytes); err != nil {
			return nil, err
		}
		out = append(out, u)
	}
	return out, rows.Err()
}

func (s *Store) GetSegment(id int64) (*SegmentRow, error) {
	row, err := scanSegment(s.db.QueryRow("SELECT "+segmentCols+" FROM recordings WHERE id = ?", id))
	if errors.Is(err, sql.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("get segment %d: %w", id, err)
	}
	return &row, nil
}

func (s *Store) UpdateSegmentBytes(id, bytes int64) error {
	_, err := s.db.Exec("UPDATE recordings SET bytes = ? WHERE id = ?", bytes, id)
	return err
}

func (s *Store) DeleteSegment(id int64) error {
	_, err := s.db.Exec("DELETE FROM recordings WHERE id = ?", id)
	return err
}

func (s *Store) RenameCameraSegments(oldName, newName string) error {
	_, err := s.db.Exec("UPDATE recordings SET camera = ? WHERE camera = ?", newName, oldName)
	return err
}
