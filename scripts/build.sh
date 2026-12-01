#!/usr/bin/env bash
set -eu
root=$(cd -- "$(dirname -- "$0")/.." && pwd)
out=$(realpath -m -- "${1:?usage: bash scripts/build.sh <new-output-directory>}")
name=com.ulanzi.opencode.ulanziPlugin
src="$root/plugin/$name"
version=$(node -p 'require(process.argv[1]).Version' "$src/manifest.json")
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]
archive="Ulanzi_opencode-$version.zip"
mkdir -- "$out"
mkdir -- "$out/$name"
cp -R -- "$src"/{app.js,manifest.json,package.json,package-lock.json,assets,sdk} "$out/$name/"
npm --prefix "$out/$name" ci --omit=dev --ignore-scripts --no-audit --no-fund
export TZ=UTC LC_ALL=C
find "$out/$name" -exec touch -t 202601010000.00 {} +
(
  cd "$out"
  find "$name" -type f -print | sort | zip -X -q "$archive" -@
  sha256sum "$archive" > SHA256SUMS
)
