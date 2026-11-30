#!/usr/bin/env bash
# Usage: ./render.sh [composition-id ...]   (default: all short-* )
set -e
cd "$(dirname "$0")"
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
ids=("$@"); [ ${#ids[@]} -eq 0 ] && ids=(short-latte short-iphone short-spotify short-movie)
for id in "${ids[@]}"; do npx remotion render src/index.ts "$id" "out/$id.mp4" --browser-executable="$B" --log=error; echo "rendered out/$id.mp4"; done
