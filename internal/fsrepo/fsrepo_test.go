package fsrepo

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
	dir, err := os.MkdirTemp(base, "fsrepo-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	abs, err := filepath.Abs(dir)
	if err != nil {
		t.Fatal(err)
	}
	return abs
}

func TestListAndMakeDir(t *testing.T) {
	dir := testDir(t)
	sub, err := MakeDir(dir, "rekaman")
	if err != nil {
		t.Fatal(err)
	}
	if sub != filepath.Join(dir, "rekaman") {
		t.Fatalf("sub = %q", sub)
	}
	listing, err := ListDirs(dir)
	if err != nil {
		t.Fatal(err)
	}
	if listing.Path != dir || len(listing.Dirs) != 1 || listing.Dirs[0].Name != "rekaman" || !listing.Dirs[0].Writable {
		t.Fatalf("listing = %+v", listing)
	}
	if listing.Parent == nil || *listing.Parent != filepath.Dir(dir) {
		t.Fatalf("parent = %v", listing.Parent)
	}
	if _, err := ListDirs("relative"); err == nil || err.Error() != "Path harus absolut." {
		t.Fatalf("relative = %v", err)
	}
	if _, err := ListDirs(filepath.Join(dir, "missing")); err == nil || err.Error() != "Folder tidak ditemukan." {
		t.Fatalf("missing = %v", err)
	}
	if _, err := MakeDir(dir, "../escape"); err == nil || err.Error() != "Nama folder tidak valid." {
		t.Fatalf("escape = %v", err)
	}
}
