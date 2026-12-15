#!/usr/bin/env bash
# Bumps the project version for every feat:/fix: commit added since
# version.json last changed, then writes the new version to version.json.
#
#   feat: ...  -> MINOR + 1, PATCH = 0
#   fix: ...   -> PATCH + 1
#   other      -> no change
# Reverted commits and their reverts don't count (see commits.py).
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
  here=$(cd "$(dirname "$0")" && pwd)
  while IFS=$'\t' read -r _sha subject; do
    if printf '%s\n' "$subject" | grep -qE '^feat(\([^)]*\))?!?:'; then
      minor=$((minor + 1)) patch=0
    elif printf '%s\n' "$subject" | grep -qE '^fix(\([^)]*\))?!?:'; then
      patch=$((patch + 1))
    fi
  done < <(python3 -I "$here/commits.py" "${base}..HEAD")
fi

new="${major}.${minor}.${patch}"
[ "$new" = "$current" ] && exit 0

printf '{\n  "version": "%s"\n}\n' "$new" > version.json
echo "$new"
