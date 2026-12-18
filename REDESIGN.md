# Site v4 redesign

This file holds the brief for site version 4 and every decision made about it. **Where "Decisions" and "Brief" disagree, the decisions win.** Add new decisions here as they are made.

## Decisions (agreed 2026-12-15)

### Freedom and limits

- Full creative freedom: "make my site 10 times better in all aspects, even if it means changing everything in the end."
- Keep Stefania's aesthetic: black and white; Jacquarda Bastarda 9 headings, Roboto Slab and Inter; the ✎ᝰ marks; "Painting with code."; "May the paint never fade".
- Keep all her real texts, links and projects. Never invent numbers, clients, quotes or reviews.
- Ask her taste questions as each part comes up, and ask for screenshots and photos when a step needs them.

### Git, previews and releases

- Work happens on `versions/site-v4`, cut from `main`. v3 stays live and fixable until v4 is approved; merge `main` into v4 now and then.
- v4 changes go in smaller branches, each with a PR into `versions/site-v4`, opened only after Stefania OKs it.
- No release automation (decided 2026-12-15): only the staging preview workflow exists. Releases happen by hand, only when Stefania asks. `version.json` is bumped by hand in the same change that earns it (feat → minor, fix → patch). v4 work doesn't bump the version; v4 becomes `4.0.0` when it is merged into `main`.
- At the v4 launch, the live site needs the built Astro output. **To decide then:** either publish the built files to the `release` branch by hand when releasing (no new workflow), or switch the Pages source to "GitHub Actions" with a deploy workflow.
- The archive of old sites (such as `/version-2026`) comes later. v4 should leave room for it.

### Platform

- Production stays on GitHub Pages at stefaniamak.github.io; previews stay on Firebase. Free, no custom domain for now.
- Static HTML first: every text and project is in the built HTML without JavaScript. Flutter web is out for the main site.
- **Astro 7**, TypeScript strict, projects as a content collection with a schema.
- Content lives in Markdown/YAML files in the repo. No CMS.
- Plain CSS with design tokens (CSS variables), scoped per component. No Tailwind.
- npm, with the Node version pinned in `.nvmrc`.
- Interactive parts are plain-JavaScript islands by default: Paper Shaders (`@paper-design/shaders`, pinned to an exact version) and GSAP. Three.js only if a 3D idea wins; no React unless something truly needs it.
- Firebase Analytics stays, but off on previews and for Do Not Track.
- A small script checks the built `dist/` HTML for all text, instead of relying on a skill.

### Content decisions (after the v3 critique, 2026-12-15)

- **Hero offer:** open to both freelance/contract and employment. Stefania lives in Lyngby, Denmark (since Aug 2026) and starts an MSc in Computer Science at DTU in Feb 2027, so she is **open to part-time work now, and full-time after the degree**.
- **Projects:** the home page shows 6 pinned projects with screenshots, picked for how much of the work was hers plus big names: Nonogram, WeAre8, Delphi Economic Forum, Polikatikia.gr, Hertz Connect, Background Generator. /work lists all 28, pinned first, with v3's four filters (type, language, platform, role).
- **CV sections:** fold Teaching and Education into a short About, then one compact, expandable Experience list that keeps v3's "Related projects" links.
- **Sign-off:** "May the paint never fade" becomes the closing moment, set large, with the paint trail around it, beside the main contact action.
- **Full structure and copy:** `docs/content-v4.md` (pages, nav, every section's copy, /links, emails, project data fixes).
- Baseline findings to avoid repeating are in `docs/baseline-v3.md`.

### New sections (from the taste references, 2026-12-15)

- **Speaking:** a "/ speaking & teaching" section for talks, workshops and teaching, each with its title, event, place and date. The list is in `docs/content-v4.md`; never invent entries.
- **Playground:** a place with 3D or sticker objects visitors can play with, showing what she loves, a phone, socials, a camera, ✎, a cosplay piece and a notebook. They follow the physics rules in DESIGN.md (drag, throw, gravity).
- **/links:** a link page for the stefcoded bios, not in the nav. Laid out in `docs/content-v4.md`.
- How things should look and behave is in `DESIGN.md`.

### Interaction and look

- **No scroll-jacking.** Nothing pins the screen while scrolling drives an animation. Interactive pieces sit beside the content and respond to hover, drag or tap; scrolling stays normal scrolling.
- Reduce motion is respected everywhere; every effect has a static fallback; the real `<img>` with alt text is always in the HTML.
- **Hero (picked in step 5, 2026-12-16): the glyph portrait.** Stefania's photo is drawn as a grid of characters of Flutter code, with darker characters where the face is darker. It paints itself in fast (about 0.6 s, in zig-zag brush strokes). Then the cursor or a finger is a **pen**: where it draws, the code goes darker and bolder, then dries back over about 1.4 s. It works with a finger, and an up-and-down swipe on the portrait still scrolls the page. The whole hero, portrait included, fits one phone screen, with the portrait centred above the text. With reduce motion on, the portrait shows still and the pen is off. **Since 2026-12-18 both themes are coarse ASCII art** (62 columns, 50 on phones, `. : - = + * #`, her shape as a field of dots): in dark mode the face climbs the ramp and brightens; in light mode the dark parts (hair, eyes, top) climb it and darken, stopping short of `#` so they read as texture. Stefania picked it from several trials. Prototype: `prototypes/hero/glyph.html` on the `prototype/hero` branch.
  - Not picked: the dither paint-in, the fluted-glass photo ("looks too like a doctor"), solid black ink blocks ("looks awful"), and the scatter, source lens, ripple and pull interactions.
  - The plain dot portrait is out: too close to the reference portfolio that inspired it.
- **Paint trail** (follows the cursor and fades; in the footer, since 2026-12-19, a soft trail of ASCII characters like the hero, drying from dense to a dot; a thin ink line on the 404 doodle): in the contact sign-off, as hand-inked link underlines, and as a doodle canvas on the 404 page. The cursor itself doesn't change. Off on touch screens and with reduce motion. Editor's marks on project cards and drawn section dividers are maybes.
- **Case studies:** a phone you tap or swipe through, showing real screenshots of the published apps, beside the text, plus store links. Text only where a client doesn't allow screenshots. Live Flutter demos are out: most of the work's code belongs to clients.
- **3D and further ideas:** the tilting phone and the glyph relief are current candidates. Let the design and animation skills suggest more. Dropped: the paper stack (scroll-driven), ink in water, the pixel pencil, the design/wireframe toggle.

### Tools and skills

- Installed for this project only and kept out of git, with telemetry off (`DO_NOT_TRACK=1`):
  - From the brief: web-design-guidelines, gsap-skills, the design-engineering and animation skills, threejs-skills and the marketing skills.
  - the web-quality skill pack: `performance`, `core-web-vitals` and `accessibility` only.
  - The Astro docs MCP server.
- Stefania installs Impeccable herself (`npx impeccable install`, then `npx impeccable telemetry off`).
- Not installed: the community Astro skills (the docs MCP is enough), the Paper Shaders "skill" (untrustworthy), Unicorn Studio, Spline and p5.js.

### Order of work

1. Setup: install the skills; Stefania installs Impeccable; restart Claude Code.
2. Baseline: Impeccable `critique` and `web-design-guidelines` on the current v3 site.
3. Taste: `learn-taste`, with references Stefania gives.
4. Content: `copywriting` and `site-architecture` draft the hero line, "What I can do for you", the 6 pinned projects and the section order. Stefania confirms every claim. Done: `docs/content-v4.md`.
5. Hero prototypes on preview URLs. Stefania picks one. Done: the glyph portrait with the pen.
6. Build v4 in Astro.
7. Review loop: Impeccable `audit` and `polish`, `review-animations`, `break-ui`, `performance`, `accessibility`, `seo-audit` and `ai-seo`. Screenshots at desktop and phone width, with reduce motion on.
8. Before/after: v3 and v4 previews side by side before launch.
9. `improve-codebase-architecture` on the first v4 build.

Run the skills one at a time. At `learn-taste`, stop and ask Stefania for references.

---

## Brief (Stefania's original, 2026-12-15)

### Who I am and why

I'm Stefania Makrygiannaki, a Senior Flutter Software Engineer in Thessaloniki, Greece. My current site works like an online CV: Work, Teaching and Education come before Projects, my 28 projects are text-only cards behind four rows of filters, and nothing says what I offer. I want a professional website. Within 10 seconds a visitor should know what I do, see my best work and know how to hire me.

### Keep my art direction

- Black and white, and the current fonts: Inter for text, Jacquarda Bastarda 9 for headings, Roboto Slab where it's used now.
- The "Painting with code." typing line, "May the paint never fade", and the ✎ᝰ details.
- All my real texts, links and projects. Never invent numbers, clients, quotes or reviews.

### New structure

- Home: Hero (who I am, what I offer, one main button) → Selected work (my 6 strongest projects, with screenshots) → What I can do for you → About (short, with teaching and education folded in) → Experience (compact, expandable) → Contact.
- One page per project: the problem, my role, what I built, platforms, screenshots, store links.
- A /work page with all 28 projects and one compact filter that doesn't fill the screen on a phone.
- Draft the "What I can do for you" section from my experience and ask me to confirm it.

### Stack

- Astro, with projects as a content collection, deployed to GitHub Pages with Astro's GitHub Action.
- Use React only where a 3D or shader part needs it, as an island. Use the Astro docs MCP for current APIs.
- Screenshots are in /screenshots (one folder per project). My portrait and photos are in /photos.

### Look and motion

- 3D: one interactive moment in the hero that follows the mouse (and scroll or tilt on phones). Suggest 2–3 options that fit "painting with code", for example a dithered sphere with Paper Shaders, or a 3D phone that shows my app screens as you scroll.
- Paper Shaders (https://shaders.paper.design, pin the exact version):
  - Image Dithering for my portrait, in 2 colours
  - Halftone Dots for project thumbnails, resolving to the real screenshot on hover or when in view
  - Fluted Glass in the hero, over one of my photos
  - Halftone CMYK once, as the site's only colour moment
  - Lens Distortion as a cursor effect on case-study images

  Never run more than 2–3 live shaders at once, pause any that are off screen, and always keep the real `<img>` with alt text in the HTML underneath.
- GSAP ScrollTrigger for scroll reveals. Small, smooth interactions on buttons, cards and the menu.

Portrait effect (inspired by a reference portfolio, but make it my own): Draw my portrait from /photos on a canvas as a grid of small black-and-white dots or tiny pixel glyphs (like ✎), with each dot's size or brightness taken from the photo. When the cursor moves over it, push the dots away like wet paint and let them spring back. On phones, react to touch and scroll. With "reduce motion" on, show a static Image Dithering version instead. Keep the real `<img>` with alt text in the HTML.

Note: the five Paper image filters are static by default. They move only when code changes their settings (for example on hover, scroll or cursor position).

### SEO and AI search

- All text, projects included, must be in the built HTML without JavaScript. Check this by reading the built files.
- A unique title, meta description, canonical link and social preview image on every page.
- A sitemap (@astrojs/sitemap) and a robots.txt that allows OAI-SearchBot, Claude-SearchBot and PerplexityBot and links the sitemap.
- JSON-LD: Person on the home page with sameAs links to my LinkedIn, GitHub, Behance and Medium, and structured data on each project page.
- Clear headings and plain, specific sentences about what I do and what I offer.

### Rules

- Mobile first: fast, easy to read and easy to tap on a phone.
- Respect "reduce motion", and give every 3D and shader part a static fallback.
- Accessible: keyboard navigation, good contrast, alt text.
- Don't use Impeccable's live mode.

### How to work

1. Read the current site first. Then write a plan: the structure, which 6 projects to feature and why, the services draft, the 3D options, and the design tokens (type sizes, spacing, colours). Show it to me and wait for my OK.
2. Build on the v4 branch and commit as you go. Don't push to main or deploy without asking me.
3. When it's built, run Impeccable (critique, audit, polish), the web-design-guidelines skill, and the seo-audit and ai-seo skills. Fix what they find. Show me screenshots at desktop and phone width, and test with "reduce motion" turned on.
4. When I approve, set up the GitHub Pages deploy and tell me which repo setting I need to change.

### After launch

Add the site to Google Search Console and submit the sitemap.
