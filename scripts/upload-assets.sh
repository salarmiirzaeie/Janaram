#!/usr/bin/env bash
# Upload every audio/image file the app needs to a GitHub Release (free, no card).
#
# Usage:
#   scripts/upload-assets.sh <folder-with-downloaded-files> [--compress]
#
# <folder> is the copy of your Backblaze bucket, i.e. it contains meditations/, breathings/, brathings/, images/.
# --compress re-encodes audio to mono 96 kbps first (needs ffmpeg); this cuts the size by ~3x.
#
# Prerequisites: gh CLI logged in (gh auth login) and an empty PUBLIC repo, default salarmiirzaeie/janaram-assets.
# Override with REPO=owner/name TAG=v1.
#
# Each path "/meditations/abc.mp3" is uploaded as the flat asset name "meditations_abc.mp3"
# (same rule as audioUrl in constants/audio.ts).
set -euo pipefail
SRC="${1:?folder with downloaded files}"; COMPRESS="${2:-}"
REPO="${REPO:-salarmiirzaeie/janaram-assets}"; TAG="${TAG:-v1}"
LIST="$(dirname "$0")/../content/required-files.txt"
STAGE="$(mktemp -d)"; trap 'rm -rf "$STAGE"' EXIT

gh release view "$TAG" -R "$REPO" >/dev/null 2>&1 || gh release create "$TAG" -R "$REPO" -t "assets" -n "audio and images"
existing="$(gh release view "$TAG" -R "$REPO" --json assets -q '.assets[].name')"

while IFS= read -r p; do
  [ -z "$p" ] && continue
  name="$(echo "${p#/}" | tr '/' '_')"
  if grep -qxF "$name" <<<"$existing"; then echo "skip  $name"; continue; fi
  f="$SRC$p"
  if [ ! -f "$f" ]; then echo "MISSING $p" >&2; continue; fi
  up="$f"
  if [ "$COMPRESS" = "--compress" ] && [[ "$p" =~ \.(mp3|m4a)$ ]]; then
    up="$STAGE/$name"; ffmpeg -loglevel error -y -i "$f" -vn -ac 1 -b:a 96k "$up"
  fi
  # gh uses the local file name as the asset name, so upload through a correctly named path
  [ "$up" = "$STAGE/$name" ] || { cp "$up" "$STAGE/$name"; up="$STAGE/$name"; }
  gh release upload "$TAG" "$up" -R "$REPO" --clobber && echo "ok    $name"
  rm -f "$STAGE/$name"
done < "$LIST"
