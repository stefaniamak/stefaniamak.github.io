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
| `main` | Default branch; repo and docs changes | Firebase staging preview |
| any other branch | Work in progress | Firebase staging preview |

- **Release:** merge into `release` and push. GitHub Pages serves the root of that branch.
- **Staging:** every push to a branch other than `release` runs the `Staging preview` workflow (`.github/workflows/staging-preview.yml`), which deploys the branch to its own Firebase Hosting preview channel in the `stefania-mak-portfolio` project. The URL appears in the workflow run's summary and stays up for 30 days after the last push. To redeploy a preview without pushing, run the workflow from the Actions tab.
- The workflow needs the `FIREBASE_SERVICE_ACCOUNT_STEFANIA_MAK_PORTFOLIO` repository secret (a key for the `github-actions-deploy` service account).
- The `versions/site-vN` branches (and the older `master`, `site`, `develop`) hold past versions of the site. Keep them: they're meant to be served later as archive pages, e.g. `/version-2026`.

## Versions, Releases and Commit Messages

The project version lives in `version.json` (it is not shown on the site). Nobody edits it by hand: the workflows keep it up to date.

**Workflow:** feature/fix branch → `main` → `release`.

1. **On `main`** — after every push, the `Version` workflow (`.github/workflows/version.yml`) bumps the version once for each new commit, then commits it back as `chore: version X.Y.Z` (updating `version.json`). **Pull `main` before continuing**, since it gains that commit.
2. **On `release`** — when you update `release` from the latest `main`, the `Release` workflow (`.github/workflows/release.yml`) creates the tag and GitHub Release `vX.Y.Z` for that version. Its notes list the pull requests merged since the previous release, as bullet points under Features, Fixes and Other (by PR title type), plus any commits that came from no PR. Below them are screenshots of the site at that commit (desktop and mobile, with a full-page desktop shot attached); if the screenshots fail, the release is still made without them. If the version hasn't changed (only docs or chores since the last release), no release is made. If `release` gets `feat:`/`fix:` commits without their version commit (main wasn't pulled), the workflow fails and says so.

| Number | Changes when |
|---|---|
| MAJOR | A new `versions/site-vN` branch exists (the highest N is used). Creating `versions/site-v4` resets the version to `4.0.0` on the next push to `main` |
| MINOR | Each `feat:` commit (resets PATCH to 0) |
| PATCH | Each `fix:` commit |
| — | Any other commit (`docs:`, `style:`, `chore:`, `ci:`, …) leaves the version as it is |

Start commit messages and PR titles with a type, optionally with a scope. The PR title is what appears in the release notes (without the type), and with squash merges it also becomes the commit message.

```
feat: adds pacman game
feat(projects): adds platform filter
fix: gap between bookmark sides
docs: updates README
```

The logic lives in `.github/scripts/`: `bump-version.sh` (version bumps), `release-notes.sh` and `release_notes.py` (release decision and notes) and `screenshot.mjs` (screenshots, with Playwright).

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
