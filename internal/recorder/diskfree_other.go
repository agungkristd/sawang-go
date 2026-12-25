//go:build !unix

package recorder

// diskFreeBytesImpl is unsupported on this platform; recording proceeds
// without a free-space precheck.
func diskFreeBytesImpl(dir string) (free uint64, ok bool) {
	return 0, false
}
