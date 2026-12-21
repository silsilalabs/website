#!/bin/sh
# Copy the stylesheet and the shared logos from a published @silsilalabs/ui release.
# Usage: scripts/sync-ui.sh [version]   (defaults to the "beta" tag)
set -eu
VERSION="${1:-beta}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
(cd "$TMP" && npm pack --silent "@silsilalabs/ui@$VERSION" >/dev/null 2>&1 && tar -xzf silsilalabs-ui-*.tgz)
mkdir -p "$ROOT/ui"
cp "$TMP/package/dist/styles.css" "$ROOT/ui/styles.css"
cp "$TMP/package/logos/"*.svg "$ROOT/assets/logos/"
node -p "require('$TMP/package/package.json').version" > "$ROOT/ui/VERSION"
echo "Synced @silsilalabs/ui $(cat "$ROOT/ui/VERSION")"
