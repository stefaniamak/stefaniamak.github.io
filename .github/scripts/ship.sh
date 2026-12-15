#!/usr/bin/env bash
# Ships main to release:
#  1. bumps version.json for the feat:/fix: commits since the last bump
#     (bump-version.sh) and commits it to main as "chore: version X.Y.Z";
#  2. moves `release` forward to that commit (never a force push; refuses if
#     `release` has commits that `main` doesn't).
#
# Writes to $GITHUB_OUTPUT (or stdout): sha=<commit now on release>,
# version=X.Y.Z, moved=true|false. Needs a full clone with push access and a
# git identity. Run a copy of the scripts folder, not the checkout's own
# files, because this script resets the checkout to the latest main.
set -euo pipefail

out=${GITHUB_OUTPUT:-/dev/stdout}
here=$(cd "$(dirname "$0")" && pwd)

refuse_diverged() {
  echo "release has commits that main doesn't, so it can't simply move to main:" >&2
  git log --oneline origin/main..origin/release >&2
  echo "Bring those commits into main first (or remove them from release)." >&2
  exit 1
}

pushed=false
for attempt in 1 2 3 4 5; do
  git fetch -q origin main release
  # Check before bumping, so a refused ship leaves main untouched.
  git merge-base --is-ancestor origin/release origin/main || refuse_diverged
  git checkout -q --detach origin/main
  new=$("$here/bump-version.sh")
  if [ -z "$new" ]; then
    pushed=true
    break
  fi
  git commit -q -am "chore: version ${new}"
  if git push -q origin HEAD:refs/heads/main; then
    echo "Bumped main to ${new}."
    pushed=true
    break
  fi
  echo "main moved on while bumping; retrying (attempt ${attempt})."
done
if [ "$pushed" != true ]; then
  echo "Could not push the version commit to main." >&2
  exit 1
fi

sha=$(git rev-parse HEAD)
release=$(git rev-parse origin/release)
version=$(python3 -I -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' version.json)

if [ "$sha" = "$release" ]; then
  echo "release is already at main; nothing to move."
  moved=false
elif git merge-base --is-ancestor "$release" "$sha"; then
  echo "Moving release forward by $(git rev-list --count "${release}..${sha}") commit(s):"
  git log --oneline "${release}..${sha}"
  git push -q origin "${sha}:refs/heads/release"
  moved=true
else
  refuse_diverged
fi

{
  echo "sha=${sha}"
  echo "version=${version}"
  echo "moved=${moved}"
} >> "$out"
