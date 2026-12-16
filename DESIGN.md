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

- **Every section title starts with `/ `**, followed by the title in Jacquarda Bastarda 9: `/ work`, `/ about`, `/ speaking`. The nav links use the same form (`/work`, `/about`, `/contact`). The slash is wrapped in `aria-hidden="true"` so screen readers read only the word.
  Why: the slash reminds her of code, which fits "painting with code".
  <!-- 2026-12-15: "I also like the "/" it has for the sections, reminds me of coding"; confirmed for the nav too -->

## Spacing and layout

- **From tablet width up (768px), each home-page section is designed to fit in one screen** (about `100svh`). Content that doesn't fit goes into tabs or expanders inside the section (for example, experience as one tab per company), never into a taller section. On phones, sections take the height they need and scroll normally.
  Why: one section per screen is easy to navigate.
  <!-- 2026-12-15: "I also like how each section fits in one full screen kinda, it is easy to navigate"; phones excluded on her OK -->

## Interaction

- **Scrolling is never taken over (checked).** No pinned sections, no scroll-snap, no animation driven by scroll position (no GSAP ScrollTrigger `pin` or `scrub`). Things may appear as they enter the screen, but they never hold the page.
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

## Surfaces

- **Decoration is gothic and pixel:** blackletter, pixel shapes and edges, and sticker-style cut-outs. No soft gradients, blurred glass or glowing blobs.
  Why: her words.
  <!-- 2026-12-15: "I like gothic and pixels, I also like some stickers like a cursor or things like this" -->

- **The footer starts with a large "reach me" block**: big tiles for email and the main socials. Below it comes a compact footer with her link groups (Find me, Writing, CV, Explore more), the sign-off "May the paint never fade." and a small signature line: "painted with code · Thessaloniki".
  Why: she likes both her own footer and a reference site's big contact tiles.
  <!-- 2026-12-15: "I kind of like the footer here … I like mine too"; signature line confirmed -->
