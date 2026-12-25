package domain

import (
	"strings"
	"testing"
)

func TestVelocityFor(t *testing.T) {
	cases := []struct {
		dir      string
		x, y     float64
	}{
		{"right", 0.5, 0},
		{"up", 0, 0.5},
		{"up-left", -0.5, 0.5},
		{"down-right", 0.5, -0.5},
	}
	for _, c := range cases {
		x, y := VelocityFor(c.dir)
		if x != c.x || y != c.y {
			t.Fatalf("%s: got (%v,%v) want (%v,%v)", c.dir, x, y, c.x, c.y)
		}
	}
}

func TestIsValidPtz(t *testing.T) {
	if !IsValidPtz("up-left", "start") || !IsValidPtz("down-right", "stop") {
		t.Fatal("valid directions rejected")
	}
	if IsValidPtz("diagonal", "start") || IsValidPtz("up", "move") {
		t.Fatal("invalid commands accepted")
	}
}

func TestOnvifBodies(t *testing.T) {
	move := ContinuousMoveBody("Profile_1", 0.5, 0)
	if !strings.Contains(move, "<tptz:ProfileToken>Profile_1</tptz:ProfileToken>") {
		t.Fatalf("move missing token: %s", move)
	}
	if !strings.Contains(move, `<tt:PanTilt x="0.5" y="0"/>`) {
		t.Fatalf("move missing velocity: %s", move)
	}
	if !strings.Contains(StopBody("Profile_1"), "<tptz:PanTilt>true</tptz:PanTilt>") {
		t.Fatalf("stop missing pan/tilt: %s", StopBody("Profile_1"))
	}
}
