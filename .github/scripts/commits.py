"""Lists the commits in a range that count as changes, oldest first.

Left out:
  - the automatic "chore: version X.Y.Z" commits;
  - reverted commits together with the commits that revert them. A revert is
    recognised by git's own "This reverts commit <sha>." line, which
    `git revert` and GitHub's "Revert" button on a pull request write. If a
    revert is itself reverted, the original change counts again.

Usage: python3 commits.py RANGE   prints "<sha>\\t<subject>" lines
Also imported by release_notes.py.
"""

import re
import subprocess
import sys

BUMP_RE = re.compile(r"^chore: version \d+\.\d+\.\d+$")
REVERTS_RE = re.compile(r"This reverts commit ([0-9a-f]{7,40})")


def counted(rev_range):
    """[(sha, subject)] of the commits in rev_range that count, oldest first."""
    log = subprocess.run(
        ["git", "log", "--no-merges", "--format=%H%x1f%s%x1f%b%x1e", rev_range],
        check=True, capture_output=True, text=True,
    ).stdout
    commits = []  # newest first
    for record in filter(None, (r.strip("\n") for r in log.split("\x1e"))):
        sha, subject, body = record.split("\x1f", 2)
        commits.append((sha, subject, REVERTS_RE.findall(body)))

    dropped = set()
    # Newest first: a dropped revert no longer cancels the commit it reverted.
    for sha, _subject, reverts in commits:
        if sha in dropped or not reverts:
            continue
        for target in reverts:
            hits = [s for s, _, _ in commits if s.startswith(target)]
            if hits:
                dropped.add(sha)
                dropped.update(hits)

    return [
        (sha, subject) for sha, subject, _ in reversed(commits)
        if sha not in dropped and not BUMP_RE.match(subject)
    ]


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    for sha, subject in counted(sys.argv[1]):
        print(f"{sha}\t{subject}")
