package config

import (
	"os"
	"path/filepath"
	"testing"
)

func testDir(t *testing.T) string {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "config-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	return dir
}

func TestLoadFromEnv(t *testing.T) {
	vals := map[string]string{"PORT": "9098", "SAWANG_DATA_DIR": "/data/sawang"}
	cfg := LoadFrom(func(k string) string { return vals[k] }, func() (string, error) { return "/exe/sawang", nil })
	if cfg.Port != 9098 || cfg.DataDir != "/data/sawang" {
		t.Fatalf("got %+v", cfg)
	}
	if got := cfg.Path("sawang.db"); got != "/data/sawang/sawang.db" {
		t.Fatalf("Path = %q", got)
	}
}

func TestLoadMigratesLegacyDataDir(t *testing.T) {
	dir := testDir(t)
	legacy := filepath.Join(dir, "cctv-data")
	if err := os.MkdirAll(legacy, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(legacy, "sawang.db"), []byte("x"), 0o644); err != nil {
		t.Fatal(err)
	}
	exe := filepath.Join(dir, "sawang")
	cfg := LoadFrom(func(string) string { return "" }, func() (string, error) { return exe, nil })
	want := filepath.Join(dir, "sawang-data")
	if cfg.DataDir != want {
		t.Fatalf("DataDir = %q want %q", cfg.DataDir, want)
	}
	if _, err := os.Stat(filepath.Join(want, "sawang.db")); err != nil {
		t.Fatalf("legacy file not migrated: %v", err)
	}
	if _, err := os.Stat(legacy); !os.IsNotExist(err) {
		t.Fatalf("legacy dir still exists")
	}
	if cfg.Port != 8080 {
		t.Fatalf("default port = %d", cfg.Port)
	}
}
