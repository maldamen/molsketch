#!/bin/bash
# Opens StickerLab in its own app window (Chrome or Edge); otherwise in your default browser.
cd "$(dirname "$0")"
APP="$PWD/StickerLab/index.html"
PROFILE="$HOME/Library/Application Support/StickerLab-app"
if [ -d "/Applications/Google Chrome.app" ]; then
  open -na "Google Chrome" --args --app="file://$APP" --user-data-dir="$PROFILE" --no-first-run
elif [ -d "/Applications/Microsoft Edge.app" ]; then
  open -na "Microsoft Edge" --args --app="file://$APP" --user-data-dir="$PROFILE" --no-first-run
else
  open "$APP"
fi
