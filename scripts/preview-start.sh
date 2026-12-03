#!/usr/bin/env bash
# Wrapper for launching the local preview dev server.
# The trailing `|| true` makes the shell exit 0 when the dev server is killed,
# so stopping it does NOT emit a scary "failed" background-task notification.
#
# Usage (from the privacy-first project directory):
#   NEXT_PUBLIC_APP_URL=http://localhost:3030 bash scripts/preview-start.sh 3030
PORT="${1:-3030}"
cd "$(dirname "$0")/.." || exit 0
NEXT_PUBLIC_APP_URL="http://localhost:${PORT}" \
    node node_modules/next/dist/bin/next dev -p "${PORT}" || true
