#!/bin/sh
# Project-local Go toolchain environment for the Sawang Go port.
# Sets HOME to a project-local cache so Go telemetry/config never touches the user dir.
ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
export GOROOT="$ROOT/.toolchain/go"
export HOME="$ROOT/.cache/home"
export GOPATH="$ROOT/.cache/gopath"
export GOCACHE="$ROOT/.cache/go-build"
export GOMODCACHE="$ROOT/.cache/go-mod"
export GOENV="$ROOT/.cache/go/env"
export GOTELEMETRY=off
export PATH="$GOROOT/bin:$GOPATH/bin:$PATH"
mkdir -p "$HOME" "$GOPATH" "$GOCACHE" "$GOMODCACHE" "$ROOT/.cache/go"
if [ ! -f "$HOME/Library/Application Support/go/telemetry/mode" ]; then
  "$GOROOT/bin/go" telemetry off >/dev/null 2>&1 || true
fi
