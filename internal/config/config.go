// Package config holds runtime paths and validation constants for the Go port.
package config

import (
	"os"
	"path/filepath"
	"regexp"
	"strconv"
)

var NameRE = regexp.MustCompile(`^[a-z0-9_-]{1,32}$`)
var IPv4RE = regexp.MustCompile(`^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$`)
var VendorRE = regexp.MustCompile(`^[a-z0-9_-]{1,24}$`)
var SerialRE = regexp.MustCompile(`^[A-Za-z0-9_-]{4,64}$`)

// Candidates are the common RTSP paths probed when the user does not provide one.
var Candidates = []string{
	"/Streaming/Channels/101",
	"/Streaming/Channels/102",
	"/ch1/main",
	"/ch1/sub",
	"/H.264",
	"/cam/realmonitor?channel=1&subtype=0",
	"/cam/realmonitor?channel=1&subtype=1",
	"/h264Preview_01_main",
	"/h264Preview_01_sub",
	"/stream1",
	"/stream2",
	"/live/ch0",
	"/live/ch00_1",
	"/live/ch00_0",
	"/live/ch1",
	"/live/av0",
	"/ch0",
	"/11",
	"/onvif1",
	"/1",
	"/0",
	"/h264/ch1/main/av_stream",
}

type Config struct {
	Port    int
	DataDir string
}

// Load reads PORT and SAWANG_DATA_DIR. Without SAWANG_DATA_DIR it uses
// sawang-data next to the executable and renames a legacy cctv-data directory.
func Load() Config {
	return LoadFrom(os.Getenv, os.Executable)
}

func LoadFrom(getenv func(string) string, executable func() (string, error)) Config {
	port := 8080
	if s := getenv("PORT"); s != "" {
		if n, err := strconv.Atoi(s); err == nil && n > 0 && n < 65536 {
			port = n
		}
	}
	dataDir := getenv("SAWANG_DATA_DIR")
	if dataDir == "" {
		base := ""
		if exe, err := executable(); err == nil && exe != "" {
			base = filepath.Dir(exe)
		}
		if base == "" {
			base, _ = os.Getwd()
		}
		dataDir = filepath.Join(base, "sawang-data")
		legacy := filepath.Join(base, "cctv-data")
		if _, err := os.Stat(dataDir); os.IsNotExist(err) {
			if _, err := os.Stat(legacy); err == nil {
				_ = os.Rename(legacy, dataDir)
			}
		}
	}
	return Config{Port: port, DataDir: dataDir}
}

// Path joins a file name inside the data directory.
func (c Config) Path(name string) string {
	return filepath.Join(c.DataDir, name)
}
