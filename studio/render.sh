#!/usr/bin/env bash
# Usage: ./render.sh [composition-id ...]   (default: all short-* )
# On Linux sandboxes with a preinstalled headless Chromium, that browser is used.
# Elsewhere (e.g. macOS), Remotion downloads and manages its own browser.
set -e
cd "$(dirname "$0")"
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
browser_flag=()
[ -x "$B" ] && browser_flag=(--browser-executable="$B")
ids=("$@"); [ ${#ids[@]} -eq 0 ] && ids=(short-latte short-iphone short-spotify short-movie)
for id in "${ids[@]}"; do npx remotion render src/index.ts "$id" "out/$id.mp4" "${browser_flag[@]}" --log=error; echo "rendered out/$id.mp4"; done
