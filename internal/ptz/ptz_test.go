package ptz

import (
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"sawang/internal/configrepo"
	"sawang/internal/domain"
	"sawang/internal/onvif"
	"sawang/internal/store"
)

func testDir(t *testing.T) string {
	t.Helper()
	base := filepath.Join("..", "..", ".cache", "testtmp")
	if err := os.MkdirAll(base, 0o755); err != nil {
		t.Fatal(err)
	}
	dir, err := os.MkdirTemp(base, "ptz-*")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = os.RemoveAll(dir) })
	return dir
}

func newTestService(t *testing.T, meta domain.CameraMeta) *Service {
	t.Helper()
	dir := testDir(t)
	repo := configrepo.New(dir)
	yaml := `streams:
  teras:
    - rtsp://admin:pass@192.0.2.10/Streaming/Channels/101
`
	if err := os.WriteFile(repo.Path(), []byte(yaml), 0o644); err != nil {
		t.Fatal(err)
	}
	st, err := store.Open(dir)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = st.Close() })
	if err := st.WriteMeta(map[string]domain.CameraMeta{"teras": meta}); err != nil {
		t.Fatal(err)
	}
	svc := New(repo, st, dir)
	t.Cleanup(svc.StopAll)
	return svc
}

func writeHelper(t *testing.T, dir, name, body string, mode os.FileMode) string {
	t.Helper()
	path := filepath.Join(dir, name)
	if err := os.WriteFile(path, []byte(body), mode); err != nil {
		t.Fatal(err)
	}
	return path
}

func onvifMeta() domain.CameraMeta {
	ptz := true
	return domain.CameraMeta{
		Brand: "EZVIZ", Xaddr: "http://onvif.test/onvif/device_service", PTZ: &ptz,
		Vendor: "ezviz", Serial: "E38485058",
	}
}

func TestMissingHelperFallsBackToONVIF(t *testing.T) {
	svc := newTestService(t, onvifMeta())
	t.Setenv("SAWANG_PTZ_HELPER", filepath.Join(testDir(t), "tidak-ada"))
	calls := 0
	svc.onvifMove = func(xaddr string, creds onvif.Creds, dir, action string) error {
		calls++
		if xaddr != "http://onvif.test/onvif/device_service" || creds.User != "admin" || creds.Pass != "pass" || dir != "left" || action != "start" {
			t.Fatalf("onvif call = %q %+v %q %q", xaddr, creds, dir, action)
		}
		return nil
	}
	res := svc.Command("teras", "left", "start", 5)
	if !res.OK || res.Error != "" || calls != 1 {
		t.Fatalf("res=%+v calls=%d", res, calls)
	}
}

func TestHelperStartFailureFallsBackToONVIF(t *testing.T) {
	svc := newTestService(t, onvifMeta())
	dir := testDir(t)
	helper := writeHelper(t, dir, "ezviz.py", "print('never runs')\n", 0o755)
	t.Setenv("SAWANG_PTZ_HELPER", helper)
	t.Setenv("SAWANG_PYTHON", filepath.Join(dir, "python-yang-tidak-ada"))
	calls := 0
	svc.onvifMove = func(string, onvif.Creds, string, string) error {
		calls++
		return nil
	}
	res := svc.Command("teras", "up", "start", 4)
	if !res.OK || calls != 1 {
		t.Fatalf("res=%+v calls=%d", res, calls)
	}
}

func TestHelperStartFailureWithoutONVIFReturnsUsefulError(t *testing.T) {
	svc := newTestService(t, domain.CameraMeta{Vendor: "ezviz", Serial: "E38485058"})
	dir := testDir(t)
	helper := writeHelper(t, dir, "ezviz.py", "print('never runs')\n", 0o755)
	t.Setenv("SAWANG_PTZ_HELPER", helper)
	t.Setenv("SAWANG_PYTHON", filepath.Join(dir, "python-yang-tidak-ada"))
	calls := 0
	svc.onvifMove = func(string, onvif.Creds, string, string) error {
		calls++
		return nil
	}
	res := svc.Command("teras", "up", "start", 4)
	if res.OK || !strings.Contains(res.Error, "Python untuk helper PTZ") || calls != 0 {
		t.Fatalf("res=%+v calls=%d", res, calls)
	}
}

func TestHelperExplicitFailureDoesNotFallBack(t *testing.T) {
	svc := newTestService(t, onvifMeta())
	dir := testDir(t)
	helper := writeHelper(t, dir, "ezviz", `#!/bin/sh
while IFS= read -r line; do
  printf '%s\n' '{"ok":false,"error":"motor macet"}'
done
`, 0o755)
	t.Setenv("SAWANG_PTZ_HELPER", helper)
	calls := 0
	svc.onvifMove = func(string, onvif.Creds, string, string) error {
		calls++
		return nil
	}
	res := svc.Command("teras", "right", "start", 4)
	if res.OK || res.Error != "motor macet" || calls != 0 {
		t.Fatalf("res=%+v calls=%d", res, calls)
	}
}

func TestHelperExitBeforeFirstResponseFallsBack(t *testing.T) {
	svc := newTestService(t, onvifMeta())
	dir := testDir(t)
	helper := writeHelper(t, dir, "ezviz", "#!/bin/sh\nexit 2\n", 0o755)
	t.Setenv("SAWANG_PTZ_HELPER", helper)
	calls := 0
	svc.onvifMove = func(string, onvif.Creds, string, string) error {
		calls++
		return nil
	}
	res := svc.Command("teras", "down", "start", 4)
	if !res.OK || calls != 1 {
		t.Fatalf("res=%+v calls=%d", res, calls)
	}
}

func TestStopAllStopsPersistentHelper(t *testing.T) {
	svc := newTestService(t, onvifMeta())
	dir := testDir(t)
	lifecycleFile := filepath.Join(dir, "lifecycle")
	t.Setenv("PTZ_TEST_LIFECYCLE_FILE", lifecycleFile)
	helper := writeHelper(t, dir, "ezviz", `#!/bin/sh
echo start-$$ >> "$PTZ_TEST_LIFECYCLE_FILE"
while IFS= read -r line; do
  printf '%s\n' '{"ok":true}'
done
echo exit-$$ >> "$PTZ_TEST_LIFECYCLE_FILE"
`, 0o755)
	t.Setenv("SAWANG_PTZ_HELPER", helper)
	if res := svc.Command("teras", "left", "start", 4); !res.OK {
		t.Fatalf("res=%+v", res)
	}
	svc.StopAll()
	data, err := os.ReadFile(lifecycleFile)
	if err != nil {
		t.Fatal(err)
	}
	lines := strings.Fields(string(data))
	if len(lines) != 2 || !strings.HasPrefix(lines[0], "start-") || lines[1] != "exit-"+strings.TrimPrefix(lines[0], "start-") {
		t.Fatalf("helper lifecycle = %v", lines)
	}
}

func TestHelperProcessIsReusedAcrossCommands(t *testing.T) {
	svc := newTestService(t, onvifMeta())
	dir := testDir(t)
	pidFile := filepath.Join(dir, "pids")
	t.Setenv("PTZ_TEST_PID_FILE", pidFile)
	helper := writeHelper(t, dir, "ezviz", `#!/bin/sh
echo $$ >> "$PTZ_TEST_PID_FILE"
while IFS= read -r line; do
  printf '%s\n' '{"ok":true}'
done
`, 0o755)
	t.Setenv("SAWANG_PTZ_HELPER", helper)
	svc.onvifMove = func(string, onvif.Creds, string, string) error {
		return errors.New("ONVIF tidak boleh dipakai")
	}
	for _, dirCmd := range []string{"left", "right"} {
		if res := svc.Command("teras", dirCmd, "start", 4); !res.OK {
			t.Fatalf("%s res=%+v", dirCmd, res)
		}
	}
	data, err := os.ReadFile(pidFile)
	if err != nil {
		t.Fatal(err)
	}
	lines := strings.Fields(string(data))
	if len(lines) != 1 {
		t.Fatalf("helper starts = %d, want 1 (pids %v)", len(lines), lines)
	}
}
