# v4 content

The site structure and copy for v4, confirmed by Stefania on 2026-12-15. Every claim here was checked with her; don't add claims without asking.
Copy keeps the v3 voice (the painting metaphor, "View my creations ✎ᝰ.", "Always curious, always painting.").

## 1. Site structure

```
Home (/)
├── / work (/work)                      all 28 projects, pinned first
│   └── project page (/work/{slug})     every project; the 6 pinned ones are full case studies
├── / about (/about)                    story, experience, education, teaching, speaking
├── / contact (/#contact)               scrolls to the footer's "reach me" block
├── /links (/links)                     link page for the stefcoded bios (not in the nav)
└── 404 (/404)                          doodle canvas with the paint trail
```

URLs: lowercase, hyphens, no trailing slash. Project slugs come from the project name, e.g. `/work/nonogram-solver`, `/work/weare8`, `/work/hertz-connect`.

Old v3 links use hashes (`#projects`, `#about`, project popups). A small script on the home page sends known hashes to their new pages, so old shared links keep working.

### Navigation

- **Header**: name (links home) on the left; `/work /about /contact` on the right.
- **Footer**: "reach me" tiles, then link groups, then the sign-off.
- **Project pages**: "← all work", then "next project →" at the bottom, plus links to the job the project came from.
- **Experience entries**: each lists its "Related projects", linking to their pages.

### Home page sections (each fits one screen from 768px up)

1. Hero
2. / pinned
3. / what I do
4. / speaking & teaching
5. / about (short; links to /about)
6. / playground
7. Footer

## 2. Copy

### Hero

- Eyebrow: Senior Flutter engineer · Lyngby, Denmark
- H1: Stefania Makrygiannaki
- Line: Apps that feel as good to use as they are to maintain.
- Eyebrow cities: Thessaloniki, Greece ⇄ Lyngby, Denmark (she goes back and forth).
- Stats: apps live in the stores (counted from the projects with store links: 14 on 2026-12-16) · 1M+ downloads since 2020. Numbers count up.
- Open line: Open to contract work, collaborations and workshops.
- Handle line: Also @stefcoded on Instagram and TikTok.
- Buttons: **View my creations ✎ᝰ** (to /work) · **Email me** (business email)

### / pinned

Heading: `/ pinned`. Each card has the pixel pin, the name, one line, and the platforms.

| Project | Line |
|---|---|
| Nonogram Solver & Puzzle Designer | My thesis: a solver I took from 9 minutes to 1 second, running off the main thread in Flutter Web. |
| WeAre8 | Built the Communities feature from scratch with a team of three, in an app with 500K+ Google Play installs. |
| Delphi Economic Forum | Led the Flutter build of the app every attendee used during the 4-day forum, offline first. |
| Polikatikia.gr | Led the move from mobile to Flutter Web, with layouts that adapt from phone to desktop. |
| Hertz Connect | Leasing companion app on the App Store, Google Play and Huawei. I built its UI components and server-driven screens. |
| Background Generator | Geometric backgrounds drawn with CustomPainter, built in two evenings with AI as a pair. |

Link under the cards: **All 28 projects →**

### / what I do

1. **Apps from idea to the stores**
   I take Flutter apps from the first screen to a live release on the App Store, Google Play and the web, and keep them running after launch. I've maintained a white-label app with more than a dozen live versions at once.
2. **Technical leadership & mentoring**
   I've led app teams, trained 6 interns, and helped people build with AI tools, from setting up Claude Code, GitHub and Firebase to a live site.
3. **Workshops & talks**
   I teach Flutter and drawing with code to groups. **Invite me to speak →** (business email, subject "Talk or workshop")

### / speaking & teaching

- **Painting Puzzles: Isolates & CustomPainters on Flutter Web** · talk, 25 min · Flutter Athens online meetup #01 · 17 Dec 2026
- UMBRELLA i-Mentor · mentoring · 2019–2022
- Private tutor · 2020

### / about (home summary)

Hey, I'm Stefania, a Senior Flutter engineer from Thessaloniki, now living in Lyngby, Denmark. I've been building apps since 2020: over 20 in production, more than 1 million downloads. **More about me →**

### /about page

Hey, I'm Stefania Makrygiannaki, a Senior Flutter engineer from Thessaloniki, Greece, now living in Lyngby, Denmark.

I've been building mobile apps since 2020 and have worked on over 20 production apps, reaching more than 1 million downloads. I've led teams, trained interns, and worked with designers, product teams and clients to turn ideas into reliable, well-crafted products. I care about clarity, quality, and apps that feel as good to use as they are to maintain.

In February 2027 I start an MSc in Computer Science at DTU.

Outside of code you'll find me behind a camera, cosplaying fictional characters, or writing about development. Always curious, always painting.

Then, in tabs: **Experience** · **Education** · **Speaking & teaching**

Experience (each with "Related projects"):
- WeAre8 · Senior Flutter Developer · Aug–Dec 2025
- ATCOM S.A. · Jan 2024–Jul 2025
- Smartup · Team Lead · Oct 2020–Oct 2023 · 13 projects, 10+ clients, 6 interns trained
- Google Summer of Code 2020 · Terasology
- Google Summer of Code 2019 · Catrobat

Education:
- DTU · MSc in Computer Science · from Feb 2027
- International Hellenic University · Bachelor's in IT · 2016–2025 · thesis commended among the best of 2025
- High school · 2014–2016 · NOESIS 2016, Scratch game presentation

### / playground

Heading: `/ playground`. Line: Things I love. Drag them, throw them.
Objects: phone, socials, camera, ✎, a cosplay piece, a notebook.

### Footer

- **/ reach me** tiles: Email (business) · LinkedIn · GitHub · Behance
- **stefcoded**: Instagram · TikTok · YouTube · hello.stefcoded@gmail.com
- Link groups: Site (/work, /about, /links) · Writing (Medium) · CV (PDF)
- Sign-off: **May the paint never fade.**
- Line: painted with code · Thessaloniki → Lyngby

### /links

1. Portrait, name, "thessaloniki → lyngby", link to the site
2. business: stefania.makrygiannaki@gmail.com · socials: hello.stefcoded@gmail.com
3. Icons: Instagram · TikTok · YouTube · LinkedIn
4. / speaking: latest talk, with a "new" tag
5. / pinned: Nonogram solver · Background Generator · this site
6. Buttons: Email · LinkedIn · GitHub · Behance
7. ← back to stefaniamak.github.io · May the paint never fade.

### Meta

- Home title: Stefania Makrygiannaki · Senior Flutter Engineer
- Home description: Senior Flutter engineer in Lyngby, Denmark. 20+ production apps and 1M+ downloads since 2020, from the first sketch to the App Store.

## 3. Decisions

- /work lists pinned projects first, then the rest newest first.
- /work has two filters only: type (work, personal, academic) and platform (iOS, Android, web).
- The CV link keeps the v3 PDF until Stefania sends a new one.
- Her title is "Senior Flutter engineer" everywhere.
- The hero counts apps live in the stores (from the data) instead of "20+ production apps" (2026-12-16). "1M+ downloads" stays; the about text keeps "over 20 production apps".
- Emails: stefania.makrygiannaki@gmail.com is the business email and the main contact; hello.stefcoded@gmail.com sits only with the stefcoded socials.

## 4. Project data fixes (v4 files only)

- AthletesWeR: title "AthletesWeR (now YesWeR)"; links to athleteswer.app and both stores.
- Surf: title "Surf (now Smart Food)"; Google Play only (the App Store listing is gone).
- Influ: both stores are gone; link the archived site copy only (web.archive.org snapshot of influ.gr from March 2026), labelled "archived".
- Push2Shop (Agora): App Store link moves to the Greek store.
- SmartHR: platforms are phones, Mac and the web, not "Desktop".
- West AZ: the description says West AZ, not "West SA".
- wf100: no links; marked "Not published (development completed)".
- Paymi: GitHub link works again.
