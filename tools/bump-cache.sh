#!/bin/sh
# Stamps a fresh ?v= token onto the site's own CSS/JS references in every HTML file.
# A new token means a new URL, so browsers must download the file instead of
# reusing the copy in their cache. Run it whenever content.js, main.js or
# style.css changes; the pre-commit hook does this automatically.
set -e
cd "$(dirname "$0")/.."
TOKEN=$(date -u +%Y%m%d%H%M%S)
for f in *.html; do
  sed -i '' -E "s#(assets/css/style\.css|assets/js/main\.js|content\.js)(\?v=[0-9]+)?\"#\1?v=$TOKEN\"#g" "$f"
done
echo "cache token: $TOKEN"
