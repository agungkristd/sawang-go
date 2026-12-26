//go:build unix

// Package disk reports filesystem space and access for recording folders.
package disk

import "golang.org/x/sys/unix"

// Space returns the bytes available to unprivileged users and the size of the
// filesystem holding dir. ok is false when it cannot be read.
func Space(dir string) (free, total uint64, ok bool) {
	var st unix.Statfs_t
	if err := unix.Statfs(dir, &st); err != nil {
		return 0, 0, false
	}
	size := uint64(st.Bsize)
	return uint64(st.Bavail) * size, uint64(st.Blocks) * size, true
}

// Writable reports whether this process may write to dir.
func Writable(dir string) bool { return unix.Access(dir, unix.W_OK) == nil }
