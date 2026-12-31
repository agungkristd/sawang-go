# Sawang Go

Sawang is a self-hosted CCTV web server. This repository contains the Go backend with the built web assets embedded in the binary.

## Build and run locally

Use the project-local Go toolchain:

```sh
./scripts/go test ./...
./scripts/go run ./cmd/sawang
```

The server listens on port `8080` by default. Open `http://localhost:8080`.

Configuration is controlled with environment variables:

- `PORT`: HTTP port, default `8080`.
- `TZ`: timezone for recording folder and file names. The default is the system timezone; on Android, the timezone set on the device.
- `SAWANG_ALLOWED_HOSTS`: own domains, comma separated, that open Sawang on the home network without the tunnel. IP addresses and local names always work.
- `SAWANG_PASSWORD`: login password for tunnel access. If it is not set, the first visitor through the tunnel creates one.
- `SAWANG_PTZ_HELPER`: optional PTZ helper program.
- `SAWANG_DATA_DIR`: data directory. By default Sawang uses `sawang-data` next to the executable.

The data directory contains `go2rtc.yaml`, recordings, snapshots, and the local database. Camera stream sources are stored in the `streams:` section of `go2rtc.yaml` and can also be edited through the web UI.

## Restore the STB

After a factory reset, connect the STB to Wi-Fi, open ADB from its settings menu, then run:

```sh
./scripts/build-release.sh
./scripts/stb/restore.sh 192.168.110.155
```

The script installs everything, reboots the STB, and checks that Sawang and the tunnel come back by themselves. It also enables the **Buka ADB** button. It needs three files that are not in git: `tmp/cf/cloudflared-stb-arm`, `tmp/tunnel-token` and `tmp/boot-apk/SawangBoot.apk`. Back up `tmp/boot-apk/` and the token.

To record to a USB drive, open **Setelan > Rekaman** afterwards, choose **Ganti folder**, and pick the drive's shortcut. Turn **Rekam kamera** off to stop recording; while it is off, settings can be saved even when the drive is missing. On touch screens live video uses the camera's `<name>_sub` substream when present; **Setelan > Tampilan > Kualitas video live** can force high or low quality.

### Open ADB again

The STB closes ADB every time it restarts. On the home network, open **Setelan > ADB** in Sawang and select **Buka ADB**. The TV shows the settings menu for a few seconds while the Sawang Boot app enters the code. The button does not work through the tunnel.

After a factory reset the app is gone, so enter the code by hand: **Pengaturan > Tambah > Pengaturan Lanjutan**, enter `80038828`, and select OK four times.

The app's source is in `scripts/stb/apk`. `scripts/stb/build-apk.sh` builds it with the JDK and Android build tools in `.toolchain/`. Keep `tmp/boot-apk/sawang.keystore` and `tmp/boot-apk/keystore-password.txt`: Android accepts an update only if it has the same signature.

## Access

- The local network needs no login. Requests through a Cloudflare Tunnel need the password. Five attempts per address are allowed in five minutes, and a password change ends all sessions.
- API requests sent by other websites are refused. A proxy in front of Sawang must keep the `Host` header or send `X-Forwarded-Host`.
- Requests without the tunnel must use an IP address, a local name, or a domain in `SAWANG_ALLOWED_HOSTS`. This stops websites that point their own domain at a local address (DNS rebinding).

## Release binaries

Build all release artifacts into `dist/` without Docker:

```sh
./scripts/build-release.sh
```

The script uses the project-local Go toolchain, disables CGO, embeds the web assets, and builds:

- `sawang-linux-armv7`
- `sawang-linux-arm64`
- `sawang-linux-amd64`
- `sawang-darwin-arm64`
- `sawang-windows-amd64.exe`

Copy the appropriate binary to the target host. No runtime Go installation is required.

### Publish a release

Versions use `MAJOR.MINOR.PATCH`: raise PATCH for fixes, MINOR for new features, and MAJOR for incompatible changes. Push the tag, and GitHub Actions builds the ARMv7 binary that the STB installs from **Setelan > Pembaruan**:

```sh
git tag v0.8.0
git push origin v0.8.0
```

If the frontend changed, first run `scripts/build-web.sh` in the `cctv` repository, then `scripts/sync-web.sh` here.

## Docker

Build and run with Docker Compose:

```sh
docker compose up -d --build
```

Or without Compose:

```sh
docker build -t sawang-go .
docker run -d --name sawang \
  -p 8080:8080 \
  -v sawang-data:/data \
  sawang-go
```

The image is multi-stage, does not use Bun, runs as a non-root user, and stores data in `/data`. It includes CA certificates and a healthcheck against `GET /api/health`.

## systemd deployment

Example installation for a Linux host:

```sh
sudo useradd --system --home /var/lib/sawang --shell /usr/sbin/nologin sawang
sudo mkdir -p /opt/sawang /var/lib/sawang
sudo cp dist/sawang-linux-amd64 /opt/sawang/sawang
sudo chmod 0755 /opt/sawang/sawang
sudo chown -R sawang:sawang /var/lib/sawang
sudo cp deploy/sawang.service /etc/systemd/system/sawang.service
sudo systemctl daemon-reload
sudo systemctl enable --now sawang
```

Adjust the binary name for the target architecture. Edit `/etc/systemd/system/sawang.service` if a different port or data directory is needed. Check logs with:

```sh
journalctl -u sawang -f
```

## V380 cameras

V380 cameras without RTSP or ONVIF are read directly on port 8800, with live video, recording, and PTZ. The scan finds them and fills in the camera ID, which is also the username. Audio, H.265, and encrypted (newer) models are not supported. Let only one server read a V380 camera: two at the same time slow it down.

## EZVIZ PTZ helper

`scripts/adapters/ezviz.py` is included as an optional EZVIZ PTZ adapter. Python dependencies are intentionally not vendored. To use it, copy the adapter beside the deployed binary and install its dependencies in `/opt/sawang/.venv`, or set `SAWANG_PYTHON` to the Python executable:

```sh
sudo mkdir -p /opt/sawang/scripts/adapters
sudo cp scripts/adapters/ezviz.py /opt/sawang/scripts/adapters/ezviz.py
```

Cameras that cannot use the adapter continue to use the ONVIF PTZ path when available.
