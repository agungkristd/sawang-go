package disk

import (
	"os"
	"strings"
)

type Mount struct {
	Path  string
	Total uint64
}

// minDriveBytes hides boot partitions that come with formatted USB drives.
const minDriveBytes = 1_000_000_000

// Drives lists mounted external drives. It is empty where /proc is missing.
func Drives() []Mount {
	raw, err := os.ReadFile("/proc/mounts")
	if err != nil {
		return nil
	}
	var out []Mount
	for _, path := range drivePaths(string(raw)) {
		if _, total, ok := Space(path); ok && total >= minDriveBytes {
			out = append(out, Mount{Path: path, Total: total})
		}
	}
	return out
}

func drivePaths(mounts string) []string {
	var out []string
	for _, line := range strings.Split(mounts, "\n") {
		f := strings.Fields(line)
		if len(f) < 2 || !(strings.HasPrefix(f[0], "/dev/block/vold/") || strings.HasPrefix(f[0], "/dev/sd")) {
			continue
		}
		for _, root := range []string{"/mnt/", "/media/", "/run/media/", "/storage/"} {
			if strings.HasPrefix(f[1], root) {
				// /proc/mounts escapes spaces in paths.
				out = append(out, strings.ReplaceAll(f[1], `\040`, " "))
				break
			}
		}
	}
	return out
}
