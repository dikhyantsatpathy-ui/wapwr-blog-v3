#!/bin/sh
# Write the API URL into the bundle at container start, so one image can be
# deployed to any host without rebuilding it.
set -eu

target=/usr/share/nginx/html/config.js
api_url="${API_URL:-}"

printf 'window.__APP_CONFIG__ = { API_URL: "%s" };\n' "$api_url" > "$target"
