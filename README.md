# Stefania Makrygiannaki - Personal Portfolio Website

A fully responsive personal website for a Senior Flutter Software Engineer, built with vanilla HTML, CSS, and JavaScript.

## Features

- **Fully Responsive**: Optimized for mobile, tablet, and desktop screens
- **Three Theme Modes**: Light, Dark, and System (defaults to system preference)
- **Work Experience Accordion**: Expandable/collapsible experience items
- **Project Showcase**: Filterable project grid with detailed modal views
- **Clean, Minimal Design**: Editorial-leaning aesthetic with black/white/gray palette
- **Accessible**: Semantic HTML, keyboard navigation, proper ARIA labels
- **Typography**: Uses Jacquarda Bastarda for display text and Roboto Slab for body text

## File Structure

```
stefania-portfolio/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # Interactive functionality
└── README.md       # This file
```

## Getting Started

Simply open `index.html` in a web browser. No build process or dependencies required.

## Branches and Deployment

| Branch | Purpose | Deploys to |
|---|---|---|
| `release` | The live site | GitHub Pages: https://stefaniamak.github.io |
| `main` | Default branch; what the next release will contain | Firebase staging preview |
| `versions/site-vN` | Where the current site version (now `versions/site-v3`) is worked on | Firebase staging preview |
| any other branch | Work in progress | Firebase staging preview |

**Flow:** `versions/site-v3` → `main` → **Release** button → `release`.

- Work on the site in the current version branch (directly, or through feature/fix branches merged into it), then merge it into `main`.
- **Staging:** every push to a branch other than `release` runs the `Staging preview` workflow (`.github/workflows/staging-preview.yml`), which deploys the branch to its own Firebase Hosting preview channel in the `stefania-mak-portfolio` project. The URL appears in the workflow run's summary and stays up for 30 days after the last push. To redeploy a preview without pushing, run the workflow from the Actions tab. It needs the `FIREBASE_SERVICE_ACCOUNT_STEFANIA_MAK_PORTFOLIO` repository secret (a key for the `github-actions-deploy` service account).
- **Releasing:** see below. GitHub Pages serves the root of the `release` branch.
- Never delete the `versions/site-vN` branches after merging them. They (and the older `master`, `site`, `develop`) hold the versions of the site and are meant to be served later as archive pages, e.g. `/version-2026`.

## Releasing, Versions and Commit Messages

To ship `main` to the live site, go to **Actions → Release → Run workflow** (branch `main`). The `Release` workflow (`.github/workflows/release.yml`):

1. bumps the project version in `version.json` for the `feat:`/`fix:` commits since the last release, and commits it to `main` as `chore: version X.Y.Z` (pull `main` afterwards);
2. moves `release` forward to `main`, never with a force push (it stops, changing nothing, if `release` has commits `main` doesn't) and rebuilds the live site;
3. creates the tag and GitHub Release `vX.Y.Z`. Its notes list the feature/fix pull requests merged since the previous release as bullet points under Features, Fixes and Other (by PR title type), plus the commits that came from no such PR (a PR from a version branch into `main` counts as no PR, so its commits are listed one by one), followed by screenshots of the site at that commit (desktop and mobile, with a full-page desktop shot attached). If the screenshots fail, the release is still made without them.

If nothing changed since the last release, nothing happens. If only docs or chores changed, the live site is updated but no new release is made, since the version stays the same.

The version is not shown on the site, and nobody edits `version.json` by hand. Each commit since the last release counts once:

| Number | Changes when |
|---|---|
| MAJOR | A new `versions/site-vN` branch exists (the highest N is used). Creating `versions/site-v4` makes the next release `4.0.0` |
| MINOR | Each `feat:` commit (resets PATCH to 0) |
| PATCH | Each `fix:` commit |
| — | Any other commit (`docs:`, `style:`, `chore:`, `ci:`, …) leaves the version as it is |

Start commit messages and PR titles with a type, optionally with a scope. Commit types decide the version bump; PR titles (or commit messages, for commits without a PR) appear in the release notes, without the type.

```
feat: adds pacman game
feat(projects): adds platform filter
fix: gap between bookmark sides
docs: updates README
```

**Undoing a change:** use `git revert <commit>` (or the **Revert** button on a merged pull request on GitHub), not a hand-written "revert:" commit. Git then writes "This reverts commit …" into the new commit, so the release notes and the version bump leave out both the change and its revert. Reverting the revert brings the change back.

The logic lives in `.github/scripts/`: `ship.sh` and `bump-version.sh` (version bump and moving `release`), `commits.py` (which commits count, leaving out reverted ones), `release-notes.sh` and `release_notes.py` (release decision and notes) and `screenshot.mjs` (screenshots, with Playwright).

## Customization

### Update Contact Information
Edit the contact links in `index.html` (lines 177-197) with your actual URLs and email.

### Update Work Experience
Modify the work experience items in `index.html` (lines 50-115) with your actual experience.

### Update Projects
Edit the `projectsData` array in `script.js` (lines 2-70) to add or modify your projects.

### Update Personal Information
Modify the hero section in `index.html` (lines 30-46) with your personal introduction.

## Browser Support

Works in all modern browsers that support:
- CSS Grid
- CSS Custom Properties (CSS Variables)
- ES6 JavaScript
- localStorage API

## License

This is a personal portfolio website. Feel free to use as inspiration for your own portfolio.
