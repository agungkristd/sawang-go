// Package adb opens network ADB on the set-top box through the Sawang Boot
// app, which enters the vendor's code in the settings app. The two talk through
// files in the app's private directory: Sawang runs under the app's user, which
// may not use Android's "settings" command.
package adb

import (
	"context"
	"errors"
	"net"
	"os"
	"path/filepath"
	"sync"
	"time"
)

const (
	port         = "127.0.0.1:5555"
	readyFile    = "adb-opener" // exists while the app can open ADB
	requestFile  = "open-adb"   // asks the app to open it
	openDeadline = 45 * time.Second
)

var (
	ErrBusy    = errors.New("ADB sedang dibuka. Tunggu sebentar.")
	ErrFailed  = errors.New("ADB tidak terbuka. Coba lagi, atau buka lewat menu Pengaturan di TV.")
	ErrMissing = errors.New("Perangkat ini tidak mendukung pembukaan ADB dari aplikasi.")
)

type Status struct {
	Supported bool `json:"supported"`
	Open      bool `json:"open"`
}

type Service struct {
	dir  string
	busy sync.Mutex
	// Replaced in tests.
	isOpen func() bool
	pause  time.Duration
}

// New takes Sawang's data directory, which lies inside the app's directory.
func New(dataDir string) *Service {
	return &Service{
		dir: filepath.Dir(filepath.Clean(dataDir)),
		isOpen: func() bool {
			c, err := net.DialTimeout("tcp", port, time.Second)
			if err != nil {
				return false
			}
			_ = c.Close()
			return true
		},
		pause: time.Second,
	}
}

func (s *Service) Status() Status {
	if _, err := os.Stat(filepath.Join(s.dir, readyFile)); err != nil {
		return Status{}
	}
	return Status{Supported: true, Open: s.isOpen()}
}

// Open returns once ADB accepts connections.
func (s *Service) Open(ctx context.Context) error {
	if !s.busy.TryLock() {
		return ErrBusy
	}
	defer s.busy.Unlock()
	st := s.Status()
	if !st.Supported {
		return ErrMissing
	}
	// Entering the code stops ADB first, which would cut a running session.
	if st.Open {
		return nil
	}
	if err := os.WriteFile(filepath.Join(s.dir, requestFile), nil, 0o600); err != nil {
		return ErrFailed
	}
	ctx, cancel := context.WithTimeout(ctx, openDeadline)
	defer cancel()
	t := time.NewTicker(s.pause)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return ErrFailed
		case <-t.C:
			if s.isOpen() {
				return nil
			}
		}
	}
}
