package store

import (
	"encoding/json"
	"os"
	"path/filepath"

	"sawang/internal/domain"
)

func readJSONMap[T any](path string) map[string]T {
	out := make(map[string]T)
	data, err := os.ReadFile(path)
	if err != nil {
		return out
	}
	if err := json.Unmarshal(data, &out); err != nil || out == nil {
		return make(map[string]T)
	}
	return out
}

func writeJSONFile(path string, v any) error {
	data, err := json.MarshalIndent(v, "", "  ")
	if err != nil {
		return err
	}
	tmp := path + ".tmp"
	if err := os.WriteFile(tmp, data, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, path)
}

func (s *Store) ReadMeta() map[string]domain.CameraMeta {
	return readJSONMap[domain.CameraMeta](filepath.Join(s.dataDir, "cameras.meta.json"))
}

func (s *Store) WriteMeta(meta map[string]domain.CameraMeta) error {
	if meta == nil {
		meta = make(map[string]domain.CameraMeta)
	}
	return writeJSONFile(filepath.Join(s.dataDir, "cameras.meta.json"), meta)
}

func (s *Store) ReadPtzSerials() map[string]string {
	return readJSONMap[string](filepath.Join(s.dataDir, "ptz.json"))
}

func (s *Store) RenamePtzSerial(oldName, newName string) error {
	data := s.ReadPtzSerials()
	serial, ok := data[oldName]
	if !ok {
		return nil
	}
	data[newName] = serial
	delete(data, oldName)
	// Match the TS repo: rename failures are non-fatal for camera rename.
	_ = writeJSONFile(filepath.Join(s.dataDir, "ptz.json"), data)
	return nil
}
