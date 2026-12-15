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

**Flow:** `versions/site-vN` → `main` → release (by hand, when asked) → `release`.

- Work on the site in the current version branch (directly, or through feature/fix branches merged into it), then merge it into `main`.
- **Staging:** every push to a branch other than `release` runs the `Staging preview` workflow (`.github/workflows/staging-preview.yml`), which deploys the branch to its own Firebase Hosting preview channel in the `stefania-mak-portfolio` project. The URL appears in the workflow run's summary and stays up for 30 days after the last push. To redeploy a preview without pushing, run the workflow from the Actions tab. It needs the `FIREBASE_SERVICE_ACCOUNT_STEFANIA_MAK_PORTFOLIO` repository secret (a key for the `github-actions-deploy` service account). This is the only workflow.
- GitHub Pages serves the root of the `release` branch.
- Never delete the `versions/site-vN` branches after merging them. They (and the older `master`, `site`, `develop`) hold the versions of the site and are meant to be served later as archive pages, e.g. `/version-2026`.

## Versions, Releasing and Commit Messages

`version.json` holds the project version. It is bumped by hand **in the same change** that earns it, so `main` always carries the version it will be released as. The version is not shown on the site.

| Number | Changes when |
|---|---|
| MAJOR | A new site version is merged into `main` (for example `versions/site-v4` makes it `4.0.0`) |
| MINOR | Each `feat:` change (resets PATCH to 0) |
| PATCH | Each `fix:` change |
| — | Any other change (`docs:`, `style:`, `chore:`, `ci:`, …) leaves the version as it is |

Start commit messages and PR titles with a type, optionally with a scope:

```
feat: adds pacman game
feat(projects): adds platform filter
fix: gap between bookmark sides
docs: updates README
```

**Releasing** happens by hand, only when asked:

1. move `release` forward to `main` (a fast-forward, never a force push); GitHub Pages then rebuilds the live site;
2. tag the commit `vX.Y.Z` (from `version.json`) and create a GitHub Release with that name. Its notes list the pull requests since the previous release under Features, Fixes and Other, followed by screenshots of the site (desktop and mobile, with a full-page shot attached), taken with `.github/scripts/screenshot.mjs` (needs Playwright).

**Undoing a change:** use `git revert <commit>` (or the **Revert** button on a merged pull request on GitHub), and undo its version bump in the same change.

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
