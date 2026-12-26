#!/bin/sh
# Cross-build Sawang release binaries with the project-local Go toolchain.
set -eu

ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"
GO="$ROOT/scripts/go"

mkdir -p "$DIST"

build_target() {
  goos="$1"
  goarch="$2"
  goarm="$3"
  name="$4"
  out="$DIST/$name"

  if [ -n "$goarm" ]; then
      env GOOS="$goos" GOARCH="$goarch" GOARM="$goarm" CGO_ENABLED=0 \
      "$GO" build -buildvcs=false -trimpath -ldflags="$LDFLAGS" -o "$out" ./cmd/sawang
  else
    env GOOS="$goos" GOARCH="$goarch" CGO_ENABLED=0 \
      "$GO" build -buildvcs=false -trimpath -ldflags="$LDFLAGS" -o "$out" ./cmd/sawang
  fi
  printf '%s %s bytes\n' "$name" "$(wc -c < "$out" | tr -d ' ')"
}

cd "$ROOT"
VERSION="$(git describe --tags --always 2>/dev/null || echo dev)"
export LDFLAGS="-s -w -X sawang/internal/httpapi.Version=$VERSION"
build_target linux arm 7 sawang-linux-armv7
build_target linux arm64 "" sawang-linux-arm64
build_target linux amd64 "" sawang-linux-amd64
build_target darwin arm64 "" sawang-darwin-arm64
build_target windows amd64 "" sawang-windows-amd64.exe
