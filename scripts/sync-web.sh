#!/bin/sh
# Copy the built frontend from the Bun project into the Go embed directory.
set -e
ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
WEB="${SAWANG_WEB_DIR:-$ROOT/../cctv/web}"
DEST="$ROOT/internal/webapp/assets"
rm -rf "$DEST"
mkdir -p "$DEST/icons"
cp "$WEB/index.html" "$WEB/app.css" "$WEB/app.js" "$WEB/manifest.json" "$WEB/sw.js" "$DEST/"
cp "$WEB/icons/"*.png "$DEST/icons/"
echo "synced web assets from $WEB into $DEST"
