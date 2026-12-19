#!/usr/bin/env node
// Reads the built site in dist/ and checks that everything is in the HTML without JavaScript
// (REDESIGN.md › Platform): every page has a title, description, canonical link and social image,
// and every project's name and summary is in /work and on its own page.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const problems = [];
const read = (p) => readFileSync(join(DIST, p), 'utf8');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');

function pages(dir = '') {
  return readdirSync(join(DIST, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? (['_astro', 'lab'].includes(e.name) ? [] : pages(join(dir, e.name))) : e.name.endsWith('.html') ? [join(dir, e.name)] : []);
}

for (const p of pages()) {
  const html = read(p);
  for (const [what, re] of [
    ['title', /<title>[^<]{5,}<\/title>/],
    ['meta description', /<meta name="description" content="[^"]{30,}"/],
    ['canonical link', /<link rel="canonical" href="https:\/\/stefaniamak\.github\.io/],
    ['social image', /<meta property="og:image" content="https:/],
    ['one h1', /<h1[\s>]/],
  ]) if (!re.test(html)) problems.push(`${p}: no ${what}`);
  if ((html.match(/<h1[\s>]/g) ?? []).length > 1) problems.push(`${p}: more than one h1`);
}

const projectDir = 'src/content/projects';
const work = text(read('work.html'));
for (const f of readdirSync(projectDir)) {
  const slug = f.replace(/\.yaml$/, '');
  const src = readFileSync(join(projectDir, f), 'utf8');
  const name = JSON.parse(src.match(/^name: (".*")$/m)[1]);
  const summary = JSON.parse(src.match(/^summary: (".*")$/m)[1]);
  if (!work.includes(name)) problems.push(`work.html: "${name}" missing`);
  const page = join('work', `${slug}.html`);
  if (!existsSync(join(DIST, page))) { problems.push(`${page}: missing`); continue; }
  const t = text(read(page));
  if (!t.includes(name)) problems.push(`${page}: name missing`);
  if (!read(page).includes(summary.replace(/&/g, '&amp;').replace(/"/g, '&quot;').slice(0, 40)) && !t.includes(summary.slice(0, 40))) problems.push(`${page}: summary missing`);
}

const home = text(read('index.html'));
for (const must of ['Stefania Makrygiannaki', 'I build Flutter apps for iOS, Android and the web.', 'apps live in the stores', 'Made a 1M+ download app feel smoother', 'Rebuilt the HUD of an open-source game', 'May the paint never fade.', 'Painting Puzzles']) {
  if (!home.includes(must)) problems.push(`index.html: "${must}" missing`);
}

if (problems.length) {
  console.error(`check-html: ${problems.length} problem(s)\n` + problems.map((p) => '  - ' + p).join('\n'));
  process.exit(1);
}
console.log(`check-html: ${pages().length} pages, every text in the HTML.`);
