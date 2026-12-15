# Baseline: site v3 as it is today

Step 2 of the v4 plan (see REDESIGN.md). Reviewed on 2026-12-15:
- **Code:** `index.html`, `styles.css` and `script.js`, checked against Vercel's Web Interface Guidelines (the `web-design-guidelines` skill).
- **Live site:** https://stefaniamak.github.io, on a desktop screen and a 375px phone screen.

Followed by Impeccable's `critique` (dual-agent: design review, plus the detector at 390 and 1440 px in light and dark): see the end of this file.

## What to keep

- The art direction is distinctive and memorable: pure black and white, the Jacquarda Bastarda 9 pixel-blackletter headings next to clean Inter, the "Painting with code." typing line, and ✎ᝰ.
- The bookmark tabs on project cards (store and GitHub links as little ribbons) are a charming, recognizable detail.
- The experience timeline has a clear structure: role, company, place, dates and duration.
- Light and dark themes that follow the system setting.

## The biggest problems (ranked)

1. **Search engines and AI assistants see almost nothing.** Without JavaScript the HTML has 183 words. No experience entry, no project, and no company name (such as WeAre8 or Smartup) is in it: everything is drawn by `script.js`. There is also no `robots.txt`, no sitemap, no social preview tags, no canonical link and no structured data.
2. **The page reads like a CV, not a portfolio.** In order, a visitor gets: hero → About → Work Experience → Teaching → Education → Projects. The work comes after three timelines, about 6,000 px down a page that is 10,800 px tall. Nothing says what Stefania offers or how to hire her, apart from "Contact me".
3. **Projects are text-only.** The 28 cards have no images, so a mobile developer's work can't be seen.
4. **The filters take over the phone.** The four filter rows (Type, Language, Platform, Role) fill more than a whole 375px phone screen before the first project.
5. **The project cards can't be used with a keyboard.** They are `<div>`s with a click handler but no `tabindex`, role or key handling (`script.js:2851-2995`). The 28 main items of the site can't be reached with Tab. The compact cards in the timelines do handle the keyboard (`script.js:1181-1184`).
6. **Content stays invisible until it animates in.** Jumping down the page (with an anchor link or fast scrolling) showed large empty black areas until the reveal animation caught up.

## Interface guideline findings

### index.html

- index.html:67 - no skip link to the main content; no `<main>` element
- index.html:5 - no `<meta name="theme-color">` for the light and dark themes
- index.html:2 - no `color-scheme` set for the dark theme (scrollbars and inputs stay light)
- index.html:100 - typing line: the text lives only in `aria-label` on a `<p>`; put the real text in the HTML and animate on top of it
- index.html:126,136,146,163,168,199 - lists and project grid are empty in the HTML and filled by JavaScript (see problem 1)
- index.html:175 - modal: missing `aria-modal="true"`; nothing moves focus into the modal or back to the card on close (`script.js:3383`)
- index.html:189 - "×" close button: decorative glyph, fine with `aria-label`; the nav arrows at 178/183 need `aria-hidden` on the "‹ ›" spans
- index.html:6 - meta description is the name and title only; it doesn't say what she offers

### styles.css

- styles.css:207,233,442,466,484,582,641,716,880,964,1055,1834,1922,2068,2658,2827 - `transition: all` 16 times → list the properties
- styles.css:446,470,1500,2668,2838 - `:focus` → `:focus-visible`
- styles.css:158-180 - `.nav-link` has a hover style but no focus style
- styles.css:35 - reduced motion handled only by a global "make it instant" rule; the reveal-on-scroll and the blinking caret (404) need real reduced variants (show content, no blink)
- no `touch-action: manipulation`, `-webkit-tap-highlight-color`, `overscroll-behavior: contain` on the modal sheet, or `text-wrap: balance` on headings
- no `scroll-margin-top` for anchors under the sticky header

### script.js

- script.js:2851-2995 - project card is a `<div>` with a click handler and no keyboard support (see problem 5)
- script.js:2626 - the filter's "×" remove icon is a `<span>` with `aria-label` inside a `<button>`: a nested control that can't be reached
- script.js:2635 - filters don't update the URL, so a filtered view can't be shared or bookmarked
- script.js (25 uses) - `innerHTML` used to build content from data: fine for trusted data, but it's why nothing is in the HTML
- script.js (21 places) - layout reads (`getBoundingClientRect`, `offsetHeight`, …) mixed with writes
- 4,535 lines in one file: data, rendering, filters, modal, analytics and animation together

## What this means for v4

- Static HTML first is the single biggest gain (decided: Astro).
- Lead with the work, with real screenshots; fold Teaching and Education into About (as the brief says).
- One compact filter on /work, kept in the URL.
- Every interactive item is a real `<a>` or `<button>`, with `:focus-visible` styles.
- Content is visible by default, and animations only add to it.
- Keep the art direction; the problems are structure, visibility and access, not taste.

## Impeccable critique (2026-12-15)

**Score: 18/32 (56%), Acceptable (low end).** Heuristics 7 and 10 are n/a for a one-page portfolio.

| # | Heuristic | Score |
|---|---|---|
| 1 | System status | 2 |
| 2 | Real world | 2 |
| 3 | Control | 3 |
| 4 | Consistency | 3 |
| 5 | Error prevention | 2 |
| 6 | Recognition | 2 |
| 8 | Minimalism | 2 |
| 9 | Error recovery | 2 |

**Verdict:** the decoration is authored (blackletter titles, typing line, bookmark ribbons); the structure is a generic developer-CV template. The first screen has no offer and no proof, and the hero name is in Inter, so the signature font shows only at 15px.

**P1 findings:**
- **F1:** no offer or proof in the first 10 seconds.
- **F2:** CV order.
- **F3:** no images.
- **F4:** best work mixed in with student work, sorted by date.
- **F5:** keyboard can't open projects.
- **F6:** popup focus is never managed.
- **F7:** "May the paint never fade" at 15px and about 2.8:1.
- **F8:** content exists only after JavaScript runs.
- **F11:** 23-chip filter wall with no Flutter filter.

**Detector only:**
- **D1:** project tags at 3.0:1 contrast (72 tags).
- **D2:** footer links at 3.6:1.
- **D3:** type labels at 10px on phones (`styles.css:1191`).
- **D4:** a single-word last line in About.

**False positives:**
- "Overused font: Inter": the brief fixes Inter.
- "Wide tracking" on the hero button: it's a short label.

**Kept as good ideas for v4:**
- The "Related projects" link from each role to its projects.
- Deep links to each item.
- The phone bottom sheet with a drag handle.
- Arrow-key browsing between projects.

The full findings table (F1–F25, D1–D4) is in the local snapshot `.impeccable/critique/2026-12-15T19-02-00Z__index-html.md` (not in git).
