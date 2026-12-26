package adb

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"testing"
	"time"
)

// fakeBox acts as the app: the port opens once the request file appears.
func fakeBox(t *testing.T, ready, opens bool) (*Service, string) {
	dir := t.TempDir()
	if ready {
		if err := os.WriteFile(filepath.Join(dir, readyFile), nil, 0o600); err != nil {
			t.Fatal(err)
		}
	}
	s := New(filepath.Join(dir, "sawang-data"))
	s.pause = time.Millisecond
	request := filepath.Join(dir, requestFile)
	open := false
	s.isOpen = func() bool {
		if _, err := os.Stat(request); err == nil && opens {
			open = true
		}
		return open
	}
	return s, request
}

func TestOpenAsksTheAppAndWaitsForThePort(t *testing.T) {
	s, request := fakeBox(t, true, true)
	if err := s.Open(context.Background()); err != nil {
		t.Fatal(err)
	}
	if err := os.Remove(request); err != nil {
		t.Fatalf("the app was not asked: %v", err)
	}
	// A second request must not restart a session that is in use.
	if err := s.Open(context.Background()); err != nil {
		t.Fatal(err)
	}
	if _, err := os.Stat(request); err == nil {
		t.Fatal("asked again although ADB is open")
	}
}

func TestOpenFailures(t *testing.T) {
	s, request := fakeBox(t, false, true)
	if err := s.Open(context.Background()); !errors.Is(err, ErrMissing) {
		t.Fatalf("app not enabled: err = %v", err)
	}
	if _, err := os.Stat(request); err == nil {
		t.Fatal("wrote a request nobody reads")
	}
	s, _ = fakeBox(t, true, false)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Millisecond)
	defer cancel()
	if err := s.Open(ctx); !errors.Is(err, ErrFailed) {
		t.Fatalf("port stays closed: err = %v", err)
	}
}
