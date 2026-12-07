#!/bin/bash
# Grow the galaxy by a batch of accounts, then publish graph.json.
# Run on a timer by launchd (see tools/README in the main README). Safe to run by hand.
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH=/opt/homebrew/bin:/usr/bin:/bin:$PATH
PY=${PY:-/Users/bg/.pyenv/versions/3.12.12/bin/python3}

# one crawl at a time
if pgrep -f "tools/crawl.py" >/dev/null; then echo "$(date) crawl already running, skipping"; exit 0; fi

echo "$(date) growing galaxy"
GH_TOKEN=$(gh auth token) GROW=${GROW:-200} RESERVE=${RESERVE:-1500} "$PY" -u tools/crawl.py

if ! git diff --quiet -- graph.json; then
  n=$("$PY" -c "import json;print(len(json.load(open('graph.json'))['accounts']))")
  git pull -q --rebase --autostash origin main
  git add graph.json
  git commit -q -m "Galaxy grows to $n systems" -- graph.json
  git push -q origin main
  echo "$(date) published $n systems"
fi
