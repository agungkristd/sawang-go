//go:debug x509usefallbackroots=1

package main

// The STB runs Android 4.4, whose root store predates the CAs GitHub uses.
// The directive above makes TLS use these Mozilla roots instead of the system's.
import _ "golang.org/x/crypto/x509roots/fallback"
