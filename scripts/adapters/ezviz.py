import json
import select
import sys
import time

from pyezvizapi.streaming.local.hcnetsdk.api import (
    EZVIZ_LAN_PTZ_ACTION_START,
    EZVIZ_LAN_PTZ_ACTION_STOP,
    EzvizPtzCommand,
    HcNetSdkLanEndpoint,
    HcNetSdkPurePythonClient,
)

host, serial, password_file = sys.argv[1], sys.argv[2], sys.argv[3]
with open(password_file, "rb") as f:
    password = f.read()

sdk = HcNetSdkPurePythonClient(HcNetSdkLanEndpoint(serial=serial, host=host), password, timeout=5.0)
DIRS = {
    "up": EzvizPtzCommand.UP,
    "down": EzvizPtzCommand.DOWN,
    "left": EzvizPtzCommand.LEFT,
    "right": EzvizPtzCommand.RIGHT,
    "up-left": EzvizPtzCommand.UP_LEFT,
    "up-right": EzvizPtzCommand.UP_RIGHT,
    "down-left": EzvizPtzCommand.DOWN_LEFT,
    "down-right": EzvizPtzCommand.DOWN_RIGHT,
}
MAX_MOVE = 10.0
active = None
active_until = 0.0


def emit(obj):
    print(json.dumps(obj), flush=True)


def move(direction, action, speed):
    cmd = DIRS[direction]
    stop = action == "stop"
    return sdk.ptz_control(
        cmd,
        action=EZVIZ_LAN_PTZ_ACTION_STOP if stop else EZVIZ_LAN_PTZ_ACTION_START,
        speed=speed,
        ack_timeout=1.0,
        deadline=time.monotonic() + 5.0,
    )


while True:
    ready, _, _ = select.select([sys.stdin], [], [], 0.25)
    if ready:
        line = sys.stdin.readline()
        if not line:
            break
        try:
            msg = json.loads(line)
            direction = msg.get("dir")
            action = msg.get("action")
            speed = int(msg.get("speed", 4))
            if direction not in DIRS or action not in ("start", "stop") or not 1 <= speed <= 7:
                emit({"ok": False, "error": "perintah tidak valid"})
                continue
            move(direction, action, speed)
            if action == "start":
                active = direction
                active_until = time.monotonic() + MAX_MOVE
            elif active == direction:
                active = None
            emit({"ok": True, "dir": direction, "action": action})
        except Exception as e:
            emit({"ok": False, "error": str(e)[:200]})
    if active and time.monotonic() > active_until:
        try:
            move(active, "stop", 4)
        except Exception:
            pass
        emit({"ok": True, "dir": active, "action": "stop", "auto": True})
        active = None

if active:
    try:
        move(active, "stop", 4)
    except Exception:
        pass
