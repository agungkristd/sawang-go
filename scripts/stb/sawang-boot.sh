#!/system/bin/sh
# Sawang boot launcher + guardian for the STB.
# BootReceiver runs this as the app UID, which can read /data/local/tmp but not
# write there. Everything written at runtime therefore lives in the app's own
# directory. Do not run this from adb: files owned by "shell" lock the app out.
BASE=/data/local/tmp
RUN=/data/data/com.sawang.boot/files
DATA=$RUN/sawang-data
LOG=$RUN/sawang.log
CACERTS=$RUN/cacerts.pem
TOKENFILE=$RUN/tunnel.env
CFLOG=/tmp/cloudflared.log
GUARDLOG=/tmp/sawang-guard.log
BUSY=/system/bin/busybox
SELF=$BASE/sawang-boot.sh

log() {
  echo "$($BUSY date '+%Y-%m-%d %H:%M:%S' 2>/dev/null) $*" >> "$GUARDLOG"
}

if ! mkdir -p "$RUN" 2>/dev/null || [ ! -w "$RUN" ]; then
  echo "sawang-boot: cannot write $RUN; must run as the com.sawang.boot app" >&2
  exit 1
fi

mkdir -p "$DATA"
# Android starts this with umask 0. Other apps could then read the camera
# passwords and replace the program.
umask 077
chmod 700 "$RUN"

write_resolv() {
  # Android 4.4 has no /etc/resolv.conf. cloudflared is patched to read
  # /tmp/resolv.conf (same-length path) so Go's resolver can find DNS.
  echo 'nameserver 1.1.1.1' > /tmp/resolv.conf
  echo 'nameserver 8.8.8.8' >> /tmp/resolv.conf
}

setup_certs() {
  [ -s "$CACERTS" ] || cat /system/etc/security/cacerts/*.0 > "$CACERTS" 2>/dev/null
  export SSL_CERT_FILE="$CACERTS"
}

# Keep a private copy so the pushed token can be deleted from /data/local/tmp.
import_token() {
  if [ -r "$BASE/tunnel.env" ]; then
    cat "$BASE/tunnel.env" > "$TOKENFILE"
    chmod 600 "$TOKENFILE"
    log "tunnel token stored"
  fi
}

start_sawang() {
  if ! $BUSY pidof sawang >/dev/null 2>&1; then
    BIN=$BASE/sawang
    # Self-update installs here; a newer adb push still wins.
    [ "$DATA/bin/sawang" -nt "$BIN" ] && BIN=$DATA/bin/sawang
    log "starting $BIN"
    SAWANG_DATA_DIR="$DATA" PORT=8090 $BUSY nohup "$BIN" >> "$LOG" 2>&1 < /dev/null &
  fi
}

start_cloudflared() {
  token=$(cat "$TOKENFILE" 2>/dev/null)
  token=${token#TUNNEL_TOKEN=}
  if [ -z "$token" ]; then
    return
  fi
  write_resolv
  log "starting cloudflared"
  # Passed by environment: arguments are visible to every user in ps.
  TUNNEL_TOKEN="$token" $BUSY nohup "$BASE/cloudflared" tunnel --no-autoupdate --protocol http2 run > "$CFLOG" 2>&1 < /dev/null &
  $BUSY sleep 1
  chmod 644 "$CFLOG"
}

stop_cloudflared() {
  pids=$($BUSY pidof cloudflared 2>/dev/null)
  if [ -n "$pids" ]; then
    log "stopping cloudflared [$pids]"
    kill $pids 2>/dev/null
  fi
}

guard_alive() {
  gpid=$(cat "$RUN/guard.pid" 2>/dev/null)
  [ -n "$gpid" ] || return 1
  kill -0 "$gpid" 2>/dev/null || return 1
  $BUSY tr '\000' ' ' < "/proc/$gpid/cmdline" 2>/dev/null | $BUSY grep -q 'sawang-boot.sh'
}

network_up() {
  /system/bin/ip route 2>/dev/null | $BUSY grep -q '^default'
}

cf_ready() {
  $BUSY wget -q -O /dev/null http://127.0.0.1:20241/ready >/dev/null 2>&1
}

# The clock starts in 2014 until NTP syncs; TLS fails before that.
clock_ok() {
  year=$($BUSY date +%Y 2>/dev/null)
  [ -n "$year" ] && [ "$year" -ge 2024 ]
}

if [ "$1" = "guard" ]; then
  echo $$ > "$RUN/guard.pid"
  log "guard started pid=$$"
  setup_certs
  cf_bad=0
  while true; do
    start_sawang
    if network_up && clock_ok; then
      if ! $BUSY pidof cloudflared >/dev/null 2>&1; then
        cf_bad=0
        start_cloudflared
      elif cf_ready; then
        cf_bad=0
      else
        cf_bad=$((cf_bad + 1))
        if [ "$cf_bad" -ge 3 ]; then
          log "cloudflared not ready; restarting"
          stop_cloudflared
          cf_bad=0
        fi
      fi
    fi
    $BUSY sleep 10
  done
fi

import_token
if guard_alive; then
  kill "$gpid" 2>/dev/null
  log "stopped old guard pid=$gpid"
fi
stop_cloudflared
log "launching guard"
chmod 644 "$GUARDLOG"
# busybox prints a notice on every call here; sent to a log in /tmp it would
# slowly fill RAM. log() writes what matters.
$BUSY nohup /system/bin/sh "$SELF" guard > /dev/null 2>&1 < /dev/null &
