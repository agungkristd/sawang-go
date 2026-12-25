package domain

import (
	"strconv"
	"strings"
)

var PtzDirs = []string{"up", "down", "left", "right", "up-left", "up-right", "down-left", "down-right"}

func IsValidPtz(dir, action string) bool {
	validDir := false
	for _, d := range PtzDirs {
		if d == dir {
			validDir = true
			break
		}
	}
	return validDir && (action == "start" || action == "stop")
}

func VelocityFor(dir string) (x, y float64) {
	parts := strings.Split(dir, "-")
	for _, p := range parts {
		switch p {
		case "left":
			x = -0.5
		case "right":
			x = 0.5
		case "up":
			y = 0.5
		case "down":
			y = -0.5
		}
	}
	return x, y
}

func escapeXML(s string) string {
	r := strings.NewReplacer("<", "&lt;", ">", "&gt;", "&", "&amp;", `"`, "&quot;", "'", "&apos;")
	return r.Replace(s)
}

func ContinuousMoveBody(token string, x, y float64) string {
	xs := strconv.FormatFloat(x, 'f', -1, 64)
	ys := strconv.FormatFloat(y, 'f', -1, 64)
	return `<tptz:ContinuousMove xmlns:tptz="http://www.onvif.org/ver20/ptz/wsdl"><tptz:ProfileToken>` +
		escapeXML(token) + `</tptz:ProfileToken><tptz:Velocity><tt:PanTilt x="` + xs + `" y="` + ys + `"/></tptz:Velocity></tptz:ContinuousMove>`
}

func StopBody(token string) string {
	return `<tptz:Stop xmlns:tptz="http://www.onvif.org/ver20/ptz/wsdl"><tptz:ProfileToken>` +
		escapeXML(token) + `</tptz:ProfileToken><tptz:PanTilt>true</tptz:PanTilt></tptz:Stop>`
}
