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
# PUBLISH=1: the crawler commits and pushes graph.json after every round
GH_TOKEN=$(gh auth token) PUBLISH=1 GROW=${GROW:-200} RESERVE=${RESERVE:-1500} "$PY" -u tools/crawl.py
echo "$(date) run finished"
