package main

import (
	"os"
	"os/exec"
	"strings"
	"time"
	_ "time/tzdata" // Android keeps its zone data where Go does not look.
)

// useAndroidTimezone applies the timezone set on an Android device. Go would
// use UTC there, which files night recordings under the wrong day.
func useAndroidTimezone() {
	if os.Getenv("TZ") != "" {
		return
	}
	out, err := exec.Command("/system/bin/getprop", "persist.sys.timezone").Output()
	if err != nil {
		return
	}
	if name := strings.TrimSpace(string(out)); name != "" {
		if loc, err := time.LoadLocation(name); err == nil {
			time.Local = loc
		}
	}
}
