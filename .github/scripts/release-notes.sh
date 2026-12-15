#!/usr/bin/env bash
# Decides whether the current commit needs a release, based on version.json.
#
# Writes to $GITHUB_OUTPUT (or stdout): tag=vX.Y.Z and notes=<file>, or
# skip=true when that version was already released and nothing new needs one.
# Fails when feat:/fix: commits arrived without a version bump, which means
# release was updated by hand instead of through the Release workflow.
#
# Run from the repo root with full history and tags.
set -euo pipefail

out=${GITHUB_OUTPUT:-/dev/stdout}
server=${GITHUB_SERVER_URL:-https://github.com}
repo=${GITHUB_REPOSITORY:-stefaniamak/stefaniamak.github.io}
type_re='^(feat|fix)(\([^)]*\))?!?:'

version=$(python3 -I -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' version.json)
tag="v${version}"
major=${version%%.*}

if git rev-parse -q --verify "refs/tags/${tag}" >/dev/null; then
  if python3 -I "$(dirname "$0")/commits.py" "${tag}..HEAD" | cut -f2 | grep -qE "$type_re"; then
    echo "There are feat:/fix: commits since ${tag}, but version.json is still ${version}." >&2
    echo "Ship with the Release workflow (Actions → Release → Run workflow), which bumps the version first." >&2
    exit 1
  fi
  echo "${tag} is already released and nothing since needs a new version."
  echo "skip=true" >> "$out"
  exit 0
fi

prev=$(git tag --list 'v*.*.*' --sort=-v:refname | head -1)
prev_major=${prev#v}
prev_major=${prev_major%%.*}
notes=$(mktemp)

if [ -z "$prev" ] || [ "$prev_major" != "$major" ]; then
  # First release of this major version: a short note, not the whole history.
  echo "First release of site v${major}, from the \`versions/site-v${major}\` branch." > "$notes"
  if [ -n "$prev" ]; then
    printf '\nAll changes since %s: %s/%s/compare/%s...%s\n' "$prev" "$server" "$repo" "$prev" "$tag" >> "$notes"
  fi
else
  # The merged PRs since the previous release, grouped by type.
  python3 -I "$(dirname "$0")/release_notes.py" "${prev}..HEAD" > "$notes"
fi

echo "tag=${tag}" >> "$out"
echo "notes=${notes}" >> "$out"
