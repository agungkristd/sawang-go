//go:build unix

package recorder

import "golang.org/x/sys/unix"

// diskFreeBytesImpl reports free bytes available to unprivileged users on the
// filesystem holding dir. ok is false when the check is unsupported.
func diskFreeBytesImpl(dir string) (free uint64, ok bool) {
	var stat unix.Statfs_t
	if err := unix.Statfs(dir, &stat); err != nil {
		return 0, false
	}
	return uint64(stat.Bavail) * uint64(stat.Bsize), true
}
