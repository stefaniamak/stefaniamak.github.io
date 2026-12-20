// What Stefania offers as a speaker: talks she gives, workshops she runs, what people said and
// her speaker bios ({apps} and {live} are filled in from the projects section). Past talks are in talks.yaml. Never add a claim she hasn't confirmed.

export interface Offer {
  id: string;
  kind: 'talk' | 'workshop';
  title: string;
  subtitle?: string;
  formats: string[];          // e.g. "Talk · 25–30 min"
  audience: string;
  description: string[];      // paragraphs
  takeaways: string[];
  note?: string;
  givenAt?: string;           // id of a past talk in talks.yaml
}

export const intro =
  "I'm Stefania Makrygiannaki, a Senior Flutter engineer. I talk about what I learned building Flutter apps, and about how it feels to be a developer right now. I also run hands-on workshops for people who want to build and publish their own website.";

export const offers: Offer[] = [
  {
    id: 'nine-minutes-to-two-seconds',
    kind: 'talk',
    title: 'From 9 minutes to 2 seconds',
    subtitle: 'What a frozen puzzle solver taught me about Flutter Web performance',
    formats: ['Talk · 25–30 min'],
    audience: 'Flutter developers of any level, and anyone building heavy apps for the web.',
    description: [
      "I'll tell you how a nonogram solver that froze the screen for 9 minutes ended up solving the same puzzle in under 2 seconds, with live progress. Along the way: 2,025 widgets that became one CustomPainter, isolates on the web (kinda), and a bug that only showed up on iPhones.",
    ],
    takeaways: [
      'When a screen has too many widgets, and what one CustomPainter can do instead',
      'How to keep the UI moving while heavy work runs, on the web too',
      'Why you test on the browsers your users actually have',
    ],
    givenAt: 'painting-puzzles',
  },
  {
    id: 'ai-made-me-hate-coding',
    kind: 'talk',
    title: 'AI Made Me Hate Coding',
    formats: ['Lightning talk · 5–7 min', 'Talk + open conversation · about 45 min'],
    audience: 'Developers of any level, and anyone whose craft is changing with AI.',
    description: [
      "I tried to build a small app with 0% AI: no agent, no autocomplete. Just a few boxes, a few buttons and one or two custom features. It would be relaxing. Instead, with every keystroke I heard the same voice: just ask the AI. The app was DartDad, DartPad's little cousin, built for a TikTok joke that needed an editor showing wrong code as right.",
      'A short, honest talk about the moment my hobby started to feel like a punishment, and what happens to an artist when the brush frays.',
    ],
    takeaways: [
      'A developer’s story of writing code without AI, because how hard could it be',
      'An open conversation about that feeling: wanting to ask the AI with every line, and how it feels to solve it yourself again',
      'Not a talk against AI: a talk for everyone who loved writing code by hand',
    ],
    note: 'The longer format adds a guided conversation with the room after the story.',
  },
  {
    id: 'website-with-ai',
    kind: 'workshop',
    title: 'Build and publish your website with AI',
    formats: ['Workshop · 2 hours'],
    audience: 'People with some coding experience.',
    description: [
      'We build a personal website with Claude and a few skills, test it properly, put the code on GitHub and publish it for free on Firebase Hosting or GitHub Pages.',
    ],
    takeaways: [
      'A live website on a free address',
      'A way to build with AI and check what it made',
      'Your code on GitHub, ready to change',
    ],
    note: 'Bring a laptop.',
  },
  {
    id: 'first-website-no-code',
    kind: 'workshop',
    title: 'Your first website, free and no code',
    formats: ['Workshop · 2 hours'],
    audience: 'Complete beginners.',
    description: [
      'We describe a site to Bolt.new, a free online builder, shape it until it feels like yours, then export it to GitHub and publish it for free on GitHub Pages or Firebase.',
    ],
    takeaways: [
      'A published website, made without writing code',
      'Your site’s files on GitHub, so it isn’t locked into one tool',
      'How to update it later on your own',
    ],
    note: 'Bring a laptop and a free Bolt.new account, made before the day.',
  },
];

// Comments from the event chat. Unnamed: they weren't written as testimonials.
export const quotes = [
  {
    text: 'Beautiful project. So many practical lessons. For example don’t block the UI with expensive calculations in single threaded languages, do not load many widgets but one. Coming from a full-stack background these are very interesting lessons.',
    source: 'From the event chat, #01 Flutter Athens online meetup',
  },
  { text: 'Very interesting presentation Stefania!', source: 'From the event chat, #01 Flutter Athens online meetup' },
];

export const bios = {
  short:
    'Stefania Makrygiannaki is a senior Flutter engineer based in Lyngby, Denmark, and often back in Thessaloniki, Greece. Since 2020 she has built {apps} production apps, {live} of them live in the app stores, with more than a million downloads. She speaks about Flutter, performance, and how it feels to be a developer right now.',
  long:
    'Stefania Makrygiannaki is a senior Flutter engineer based in Lyngby, Denmark, and often back in Thessaloniki, Greece. Since 2020 she has built {apps} production apps, {live} of them live in the app stores, with more than a million downloads, and she works across design and code. Her thesis, a nonogram puzzle solver and designer built with Flutter Web, became her first talk, at the first Flutter Athens meetup in December 2026. She shares her work online as @stefcoded, and from February 2027 she studies for an MSc at DTU.',
};
