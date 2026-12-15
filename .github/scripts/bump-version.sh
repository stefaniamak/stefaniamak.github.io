#!/usr/bin/env bash
# Bumps the project version for every feat:/fix: commit added since
# version.json last changed, then writes the new version to version.json and
# to the footer in index.html.
#
#   feat: ...  -> MINOR + 1, PATCH = 0
#   fix: ...   -> PATCH + 1
#   other      -> no change
# MAJOR follows the highest `versions/site-vN` branch on origin; when a higher
# one appears, the version restarts at N.0.0 before the commits are applied.
#
# Run from the repo root with full history. Prints the new version, or nothing
# when the version did not change.
set -euo pipefail

read_version() {
  python3 -I -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' version.json
}

current=$(read_version)
IFS=. read -r major minor patch <<< "$current"

branch_major=$(git ls-remote --heads origin 'refs/heads/versions/site-v*' \
  | sed -n 's|.*refs/heads/versions/site-v\([0-9][0-9]*\)$|\1|p' | sort -n | tail -1)
if [ -n "$branch_major" ] && [ "$branch_major" -gt "$major" ]; then
  # A new site version starts at N.0.0; its commits are that new version.
  major=$branch_major minor=0 patch=0
else
  base=$(git log -1 --format=%H -- version.json)
  while IFS= read -r subject; do
    if printf '%s\n' "$subject" | grep -qE '^feat(\([^)]*\))?!?:'; then
      minor=$((minor + 1)) patch=0
    elif printf '%s\n' "$subject" | grep -qE '^fix(\([^)]*\))?!?:'; then
      patch=$((patch + 1))
    fi
  done < <(git log --reverse --no-merges --format=%s "${base}..HEAD")
fi

new="${major}.${minor}.${patch}"
[ "$new" = "$current" ] && exit 0

printf '{\n  "version": "%s"\n}\n' "$new" > version.json
# The footer line carries the version twice: in the release link and its text.
sed -i.bak -E '/class="footer-version"/ s/v[0-9]+\.[0-9]+\.[0-9]+/v'"$new"'/g' index.html
rm -f index.html.bak
grep -q "class=\"footer-version\".*v${new}<" index.html || {
  echo "Could not update the footer version in index.html" >&2
  exit 1
}
echo "$new"
