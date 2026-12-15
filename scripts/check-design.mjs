#!/usr/bin/env node
// Checks the rules in DESIGN.md that code can show:
//   - colour: only greys (red = green = blue), black and white;
//   - scrolling: no scroll-snap, no GSAP ScrollTrigger pin or scrub.
// A line containing `design-allow: color` or `design-allow: scroll` is skipped
// for that check (the site's single Halftone CMYK moment, for example).
//
// Usage: node scripts/check-design.mjs [dir-or-file ...]   (default: src)
// Exits 1 when something breaks a rule.

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const EXTS = new Set(['.css', '.scss', '.astro', '.html', '.js', '.mjs', '.ts', '.tsx', '.jsx', '.svg']);
const SKIP_DIRS = new Set(['node_modules', 'dist', '.astro', '.git']);

function files(path) {
  if (!existsSync(path)) return [];
  if (statSync(path).isFile()) return EXTS.has(extname(path)) ? [path] : [];
  return readdirSync(path).flatMap((name) =>
    SKIP_DIRS.has(name) ? [] : files(join(path, name)));
}

const isGrey = (r, g, b) => r === g && g === b;

function hexColour(hex) {
  let h = hex.slice(1);
  if (h.length === 3 || h.length === 4) h = [...h.slice(0, 3)].map((c) => c + c).join('');
  if (h.length !== 6 && h.length !== 8) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

function colourProblems(line) {
  const found = [];
  for (const m of line.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    const rgb = hexColour(m[0]);
    if (rgb && !isGrey(...rgb)) found.push(m[0]);
  }
  for (const m of line.matchAll(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/g)) {
    if (!isGrey(+m[1], +m[2], +m[3])) found.push(m[0] + ')');
  }
  for (const m of line.matchAll(/hsla?\(\s*[\d.]+(?:deg)?[\s,]+([\d.]+)%/g)) {
    if (+m[1] !== 0) found.push(m[0] + '…)');
  }
  for (const m of line.matchAll(/oklch\(\s*[\d.]+%?\s+([\d.]+)/g)) {
    if (+m[1] !== 0) found.push(m[0] + '…)');
  }
  return found;
}

function scrollProblems(line, ext) {
  const found = [];
  if (/scroll-snap-type\s*:/.test(line)) found.push('scroll-snap-type');
  if (ext !== '.css' && ext !== '.scss') {
    if (/\bpin\s*:\s*(true|['"`.#\w])/.test(line)) found.push('ScrollTrigger pin');
    if (/\bscrub\s*:\s*(true|[\d.])/.test(line)) found.push('ScrollTrigger scrub');
  }
  return found;
}

const targets = process.argv.slice(2);
const list = (targets.length ? targets : ['src']).flatMap(files);
let problems = 0;

for (const file of list) {
  const ext = extname(file);
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const where = `${relative(process.cwd(), file)}:${i + 1}`;
    if (!line.includes('design-allow: color')) {
      for (const c of colourProblems(line)) {
        console.log(`${where}  colour ${c} is not a grey (DESIGN.md › Color)`);
        problems++;
      }
    }
    if (!line.includes('design-allow: scroll')) {
      for (const s of scrollProblems(line, ext)) {
        console.log(`${where}  ${s} takes over scrolling (DESIGN.md › Interaction)`);
        problems++;
      }
    }
  });
}

console.log(`${list.length} file(s) checked, ${problems} problem(s).`);
process.exit(problems ? 1 : 0);
