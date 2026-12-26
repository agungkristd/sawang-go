#!/bin/bash
# Reinstall Sawang on the STB, for example after a factory reset.
# Before running: connect the STB to Wi-Fi and open ADB from its settings menu.
# Usage: scripts/stb/restore.sh [stb-ip]
set -euo pipefail

IP="${1:-192.168.110.155}"
PUBLIC_URL="${PUBLIC_URL:-https://tpq.sawang.dpdns.org}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
DEST=/data/local/tmp

BIN="$ROOT/dist/sawang-linux-armv7"
BOOT="$ROOT/scripts/stb/sawang-boot.sh"
CLOUDFLARED="$ROOT/tmp/cf/cloudflared-stb-arm"
TOKEN="$ROOT/tmp/tunnel-token"
APK="$ROOT/tmp/boot-apk/SawangBoot.apk"

die() { echo "ERROR: $*" >&2; exit 1; }
stb() { adb -s "$IP:5555" shell "$@" < /dev/null | tr -d '\r'; }

for f in "$BIN" "$BOOT" "$CLOUDFLARED" "$TOKEN" "$APK"; do
  [ -s "$f" ] || die "missing $f (scripts/build-release.sh builds the binary, scripts/stb/build-apk.sh the APK)"
done

adb connect "$IP:5555" > /dev/null
[ "$(stb echo ready)" = ready ] || die "ADB is closed on $IP. Open it on the STB, then run this again."

# Android 4.4 adb does not report remote exit codes, so compare checksums.
push() {
  local want got
  want="$(md5 -q "$1")"
  got="$(stb "/system/bin/busybox md5sum $DEST/$2 2>/dev/null" | awk 'length($1) == 32 { print $1 }')"
  if [ "$got" != "$want" ]; then
    adb -s "$IP:5555" push "$1" "$DEST/$2" > /dev/null
    got="$(stb "/system/bin/busybox md5sum $DEST/$2 2>/dev/null" | awk 'length($1) == 32 { print $1 }')"
    [ "$got" = "$want" ] || die "$2 was not copied correctly"
  fi
  stb "chmod $3 $DEST/$2"
  echo "ok: $2"
}
push "$BIN" sawang 755
push "$CLOUDFLARED" cloudflared 755
push "$BOOT" sawang-boot.sh 755

installed="$(adb -s "$IP:5555" install -r "$APK" 2>&1 || true)"
case "$installed" in
  *Success*) echo "ok: SawangBoot.apk" ;;
  *) die "SawangBoot.apk was not installed: $installed" ;;
esac

stb "settings put global wifi_sleep_policy 2; settings put global auto_time 1"

# Lets the "Buka ADB" button in Sawang enter the code in the settings app.
stb "settings put secure enabled_accessibility_services com.sawang.boot/com.sawang.boot.AdbOpener; settings put secure accessibility_enabled 1"

# Android skips boot broadcasts for an app that was never opened.
stb "am start -n com.sawang.boot/.BootActivity" > /dev/null
sleep 2

# The app keeps a private copy of the token; remove the pushed one afterwards.
push "$TOKEN" tunnel.env 644
stored_count() { stb "cat /tmp/sawang-guard.log 2>/dev/null" | grep -c "tunnel token stored" || true; }
before="$(stored_count)"
stb "am broadcast -a android.intent.action.BOOT_COMPLETED -n com.sawang.boot/.BootReceiver" > /dev/null
after="$before"
for _ in $(seq 1 20); do
  sleep 3
  after="$(stored_count)"
  [ "$after" -gt "$before" ] && break
done
stb "rm -f $DEST/tunnel.env"
[ "$after" -gt "$before" ] || die "the app did not run the boot script"
echo "ok: boot script ran as the app"

# Android saves the "app was opened" flag with a delay of about 10 seconds.
sleep 15
echo "Rebooting to test autostart..."
adb -s "$IP:5555" reboot || true
sleep 30

wait_for() {
  for _ in $(seq 1 30); do
    if [ "$(curl -s -m 5 "$2" || true)" = '{"ok":true}' ]; then echo "ok: $1"; return; fi
    sleep 7
  done
  die "$1 did not come up after the reboot"
}
wait_for "Sawang on the LAN" "http://$IP:8090/api/health"
wait_for "public tunnel" "$PUBLIC_URL/api/health"
case "$(curl -s -m 10 "http://$IP:8090/api/adb" || true)" in
  *'"supported":true'*) echo "ok: Buka ADB button" ;;
  *) echo "WARNING: the Buka ADB button is not available; open ADB by hand if you need it" >&2 ;;
esac
echo "Restore complete: Sawang and the tunnel start by themselves."
