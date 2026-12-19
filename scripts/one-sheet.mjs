// Prints /speaking/one-sheet to public/speaking/stefania-makrygiannaki-one-sheet.pdf with headless
// Chrome. Run after `npm run build` with `npx astro preview` serving on :4321:
//   node scripts/one-sheet.mjs
import { execFileSync } from 'node:child_process';
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const out = new URL('../public/speaking/stefania-makrygiannaki-one-sheet.pdf', import.meta.url).pathname;
execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, 'http://localhost:4321/speaking/one-sheet'], { stdio: 'inherit' });
console.log('one-sheet:', out);
