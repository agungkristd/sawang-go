package main

import (
	"context"
	"net"
	"os"
	"strings"
)

// useFallbackDNS points Go's resolver at public DNS when the system has no
// /etc/resolv.conf (Android), where it would otherwise query localhost and fail.
func useFallbackDNS() {
	if _, err := os.Stat("/etc/resolv.conf"); !os.IsNotExist(err) {
		return
	}
	net.DefaultResolver = &net.Resolver{
		PreferGo: true,
		Dial: func(ctx context.Context, network, address string) (net.Conn, error) {
			// Go asks for 127.0.0.1 and ::1 in turn; map them to two providers.
			server := "8.8.8.8:53"
			if strings.HasPrefix(address, "127.") {
				server = "1.1.1.1:53"
			}
			var d net.Dialer
			return d.DialContext(ctx, network, server)
		},
	}
}
