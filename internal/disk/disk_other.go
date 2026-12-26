//go:build !unix

// Package disk reports filesystem space and access for recording folders.
package disk

import "os"

// Space is unsupported on this platform; recording runs without a space check.
func Space(dir string) (free, total uint64, ok bool) { return 0, 0, false }

func Writable(dir string) bool {
	st, err := os.Stat(dir)
	return err == nil && st.Mode().Perm()&0o200 != 0
}
