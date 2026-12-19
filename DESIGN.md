# Design rules

Stefania's taste, written as rules for anyone (person or agent) building or changing the site's UI. Every rule comes from something she said. The why is hers unless marked *inferred*. `REDESIGN.md` holds the plan and content decisions; this file holds how things should look and behave.

Run `node scripts/check-design.mjs` before committing UI changes. It enforces the rules marked **(checked)**.

## All

- **References inspire; they are never reproduced.** When an idea comes from another site, change its material (glyphs instead of dots, ink instead of particles) and its look, so nobody would recognize the source.
  Why: she wants the site to be hers. A plain dot portrait was rejected for being too close to the site that inspired it.
  <!-- 2026-12-15: "it is too similar with [a reference site] … I want a twist so it isn't the same, I want it to fit my style" -->

## Color

- **Black, white and greys only (checked).** No accent or brand colour, no tinted backgrounds or tinted greys. There are exactly two exceptions, each marked `design-allow: color` in its code:
  1. one Halftone CMYK moment on the whole site;
  2. the **gold bookmark** on "The Adventures of Pacman" project card, in v3's golds (`#fff8a3`, `#d4af6e`, `#c9a574`, `#957a55`). Gold is used for nothing else.
  Why: her art direction is black and white; she rejected the colour schemes of the reference sites she otherwise liked. The gold bookmark is her own detail from v3, kept by choice.
  <!-- 2026-12-15: "I don't like the colour options"; brief: "Black and white"; gold bookmark: "Keep it gold" -->

## Typography

- **Section titles are big: `--t-title` (44px on phones, 64px on desktop)**, with a small grey mono "/" (half the size). Why: the titles are the site's drama; at 38px they read as labels.
  <!-- 2026-12-19: "I want the titles to be a bit more dramatic? bigger in font" -->
- **Every section title starts with `/ `**, followed by the title in Jacquarda Bastarda 9: `/ work`, `/ about`, `/ speaking`. The nav links use the same form (`/work`, `/about`, `/contact`). The slash is wrapped in `aria-hidden="true"` so screen readers read only the word.
  Why: the slash reminds her of code, which fits "painting with code".
  <!-- 2026-12-15: "I also like the "/" it has for the sections, reminds me of coding"; confirmed for the nav too -->

- **Jacquarda Bastarda 9 is for section titles only** (`/ pinned`, `/ about`, `/ work`). Never for her name, project titles, card or tile labels, body text, buttons, small labels or the sign-off. Everything that must be read is in Inter (Roboto Slab for the hero line, JetBrains Mono for small labels).
  Why: the pixel blackletter is hard to read; it is a decoration for one kind of title, not a text face.
  <!-- 2026-12-16: "I don't like the overuse of the pixel font. it is not that readable … definitely not at my name … nor the project titles" -->

## Spacing and layout

- **The header links are the home sections' titles, in page order** (about, experience, projects, speaking, contact), and each lands on the section with the same name. Why: a link called "work" that lands on "/ pinned" confuses people.
  <!-- 2026-12-19: "Generally header titles don't match the section ones" -->
- **From tablet width up (768px), each home-page section fits within one screen**, taking only the height it needs (no full-screen-height sections with empty space). Content that doesn't fit goes into tabs or expanders inside the section, never into a taller section. On phones, sections take the height they need and scroll normally.
  Why: one section per screen is easy to navigate.
  <!-- 2026-12-15: "I also like how each section fits in one full screen kinda, it is easy to navigate"; phones excluded on her OK -->
  <!-- 2026-12-16: full-height sections felt "too much in your face"; the reference she likes is "clean and compact" -->

- **Calm and compact, never in your face.** Thin 1px grey borders by default (ink only on hover or for the one main button), no large solid black blocks, a small type scale, short text. The hero is a name, one line, three short facts and two buttons.
  Why: the first build felt loud and hard to read; she wants it clean and compact.
  <!-- 2026-12-16: "mine I think is a bit too much in your face"; "The text at the starting page seems a bit too much and hard to read" -->

- **Experience and education are on the home page**, right after the hero, as a compact list linking to `/about`.
  Why: nobody would dig for them at the bottom.
  <!-- 2026-12-16: "Idk if the about me makes sense that low … I want this information to be a bit more accessible" -->

## Interaction

- **Scroll entrances never hide content from readers that aren't people.** Text is always in the HTML; only `src/scripts/reveal.ts` hides anything, only below the fold, and never for reduce motion, crawlers, AI readers or headless browsers. Entrances stay gentle: a 14px rise and fade, a short stagger, and titles typing in after one "/" cursor blink. Why: AI tools that scan the site must see everything, and the motion must not overwhelm.
  <!-- 2026-12-19: "don't make it too overwelming, and make it readable from AIs (because some scan it and the fade in don't load)" -->
- **Scrolling is never taken over (checked).** No pinned sections, no scroll-snap, no animation driven by scroll position (no GSAP ScrollTrigger `pin` or `scrub`). Things may appear as they enter the screen, but they never hold the page.
- **The header is always reachable.** It slides away while you scroll down and slides back as soon as you scroll up, so the nav and "Email me" are one flick away on every page. It is the only element that stays with the page.
  <!-- 2026-12-18: "keep header active or show on scroll so people can click other actions whenever they want" -->
  Why: she doesn't want the screen to stop while scrolling moves a design.
  <!-- 2026-12-15: "I don't want designs that stop the whole screen from scrolling and then the scroll moves a design. i want it to the side being intractable" -->

- **Interactive pieces sit beside the content and respond only to direct input:** hover, drag, tap or device tilt. Reading the page never requires using them.
  Why: same as above. The toys are optional, to the side.

- **Playful elements are physical:** they can be dragged and thrown, and they fall with gravity and bump into each other inside their own area. Stickers (a pixel cursor, ✎, a phone, a camera) follow the same physics. They work with touch, keep a usable still layout when reduce motion is on, and never cover text.
  Why: she likes being able to drag things around and watch them fall.
  <!-- 2026-12-15: "the pills to the right where you can drag them around and they fall with gravity"; stickers draggable confirmed -->

- **Drawing on the page leaves code, never solid black shapes.** When the cursor or a finger draws on something, the mark is made of darker, bolder code characters (or a thin ink line), and it fades back. Touch works the same as the mouse, and a vertical swipe still scrolls.
  Why: solid black blocks from a finger looked ugly; the darker code characters keep the "painting with code" motif.
  <!-- 2026-12-16: "the drawing from the finger looks awful and ugly"; picked "4 pen" from five interactions -->

- **No cursor glow or spotlight, and no custom cursor.** The only cursor effect is the ink trail, used only in the places `REDESIGN.md` lists.
  Why: a glow behind the cursor is "too basic"; the trail is her paint motif.
  <!-- 2026-12-15: "I also kind of like the glow behind the cursor, but it is too basic"; "the cursor don't need to change, it can just be the trail" -->

- **Cards and links move when touched:** a project card lifts (translate -3px with a hard 3px ink shadow), an ink border draws itself around it clockwise from the top-left, and its title underline grows from the left. Text links underline from the left on hover and focus. All of it is off with reduce motion.
  Why: v3's card and underline animations; without them the site felt dead.
  <!-- 2026-12-16: "I liked the animation I had on the cards and underline in my previous site. Now it has nothing." -->

## Surfaces

- **Project cards (v3's structure):** ribbon bookmarks over the top edge, one per link (App Store, Google Play, the web, GitHub), each a real link; stack pills for what it was built with (never platform names, which the bookmarks already show); one meta line (type · dates), the title, one line. The pixel pin of a pinned project sits on the top-left corner. Never show the same fact twice.
  Why: she liked v3's bookmarks and stack pills; "mobile app" plus "iOS"/"Android" repeated the same information.
  <!-- 2026-12-16: "I did like the bookmark I had which went to project links. I also liked the stack pills" -->

- **Speaking and teaching are separate.** Talks list the date, the title linked to the event page, format · event · place, and slides or video once they exist, next to an "invite me to speak" block with topics. Teaching goes with the CV on `/about`.
  Why: the two don't belong together, and a talk without links means nothing to a visitor.
  <!-- 2026-12-16: "Speaking and teaching don't make sense together"; "no links to the event or anything, it doesn't make sense to me" -->

- **Never describe the hero portrait's code as hers.** No caption explaining the portrait; visitors find the pen on their own.
  <!-- 2026-12-16: "the 'it's made of my code' at the hero is misleading, I didn't write that code" -->

- **Decoration is gothic and pixel:** blackletter, pixel shapes and edges, and sticker-style cut-outs. No soft gradients, blurred glass or glowing blobs.
  Why: her words.
  <!-- 2026-12-15: "I like gothic and pixels, I also like some stickers like a cursor or things like this" -->

- **The footer starts with a large "reach me" block**: big tiles for email and the main socials. Below it comes a compact footer with her link groups (Find me, Writing, CV, Explore more), the sign-off "May the paint never fade." and a small signature line: "painted with code · Thessaloniki".
  Why: she likes both her own footer and a reference site's big contact tiles.
  <!-- 2026-12-15: "I kind of like the footer here … I like mine too"; signature line confirmed -->
