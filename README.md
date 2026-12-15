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

## Releases and Commit Messages

Every push to `release` runs the `Release` workflow (`.github/workflows/release.yml`), which tags the commit and creates a GitHub Release named `vMAJOR.MINOR.PATCH`:

| Number | Changes when |
|---|---|
| MAJOR | A new `versions/site-vN` branch exists (the highest N is used), e.g. creating `versions/site-v4` makes the next release `v4.0.0` |
| MINOR | Any new commit since the last release starts with `feat:` |
| PATCH | Otherwise: `fix:` commits, and anything else (docs, styling, chores) |

The release notes list the new commits grouped into Features, Fixes and Other. A push with no new commits creates no release.

Start commit messages with a type, optionally with a scope:

```
feat: adds pacman game
feat(projects): adds platform filter
fix: gap between bookmark sides
docs: updates README
```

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
