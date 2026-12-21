#!/bin/sh
# Copy tokens.css and the shared logos from a published @silsilalabs/ui release.
# Usage: scripts/sync-ui.sh [version]   (defaults to the "beta" tag)
set -eu
VERSION="${1:-beta}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
(cd "$TMP" && npm pack "@silsilalabs/ui@$VERSION" >/dev/null && tar -xzf silsilalabs-ui-*.tgz)
cp "$TMP/package/dist/tokens.css" "$ROOT/tokens.css"
cp "$TMP/package/logos/"*.svg "$ROOT/assets/logos/"
echo "Synced @silsilalabs/ui $(node -p "require('$TMP/package/package.json').version")"
