"""Prints release notes (Markdown) for the commits in RANGE, e.g. v3.1.0..HEAD.

Each commit is traced back to the merged pull request it came from, and the
notes list those PRs under Features, Fixes and Other, sorted by their title's
type (feat:/fix:/other). Commits that came from no PR are listed by subject.
The automatic "chore: version X.Y.Z" commits are left out, and so are PRs that
only move work between the long-lived branches: PRs into `release`, and PRs
from a `versions/site-vN` branch (e.g. into main). Their commits are listed
one by one instead, or under the feature/fix PRs they came from.

Usage: python3 release_notes.py RANGE
Needs git history and the `gh` CLI with a token (GH_TOKEN) for this repo.
"""

import json
import os
import re
import subprocess
import sys

REPO = os.environ.get("GITHUB_REPOSITORY", "stefaniamak/stefaniamak.github.io")
TYPE_RE = re.compile(r"^(?P<type>[a-z]+)(\([^)]*\))?!?:\s*(?P<text>.+)$")
BUMP_RE = re.compile(r"^chore: version \d+\.\d+\.\d+$")
SECTIONS = [("feat", "Features"), ("fix", "Fixes"), ("other", "Other")]


def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


def split_title(title):
    """'feat(nav): adds menu' -> ('feat', 'Adds menu')."""
    match = TYPE_RE.match(title.strip())
    if match:
        kind = match["type"] if match["type"] in ("feat", "fix") else "other"
        text = match["text"].strip()
    else:
        kind, text = "other", title.strip()
    return kind, text[:1].upper() + text[1:]


def pulls_for(sha):
    out = run("gh", "api", f"repos/{REPO}/commits/{sha}/pulls")
    return [
        pr for pr in json.loads(out)
        if pr.get("merged_at")
        and pr["base"]["ref"] != "release"
        and not pr["head"]["ref"].startswith("versions/")
    ]


def main(rev_range):
    log = run("git", "log", "--reverse", "--no-merges", "--format=%H%x09%s", rev_range)
    groups = {kind: [] for kind, _ in SECTIONS}
    seen_prs = set()

    for line in filter(None, log.splitlines()):
        sha, subject = line.split("\t", 1)
        if BUMP_RE.match(subject):
            continue
        prs = pulls_for(sha)
        if prs:
            for pr in prs:
                if pr["number"] in seen_prs:
                    continue
                seen_prs.add(pr["number"])
                kind, text = split_title(pr["title"])
                groups[kind].append(f"- {text} (#{pr['number']})")
        else:
            kind, text = split_title(subject)
            groups[kind].append(f"- {text} ({sha[:7]})")

    parts = []
    for kind, heading in SECTIONS:
        if groups[kind]:
            parts.append(f"### {heading}\n\n" + "\n".join(groups[kind]))
    print("\n\n".join(parts) if parts else "No listed changes.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
