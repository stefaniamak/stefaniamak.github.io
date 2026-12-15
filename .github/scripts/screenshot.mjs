// Takes screenshots of the site as it is in this checkout, for the release notes.
//
// Usage: node screenshot.mjs SITE_DIR OUT_DIR NAME
// Writes OUT_DIR/NAME-desktop.png (1440x900), NAME-mobile.png (390x844) and
// NAME-full.png (the whole desktop page). Needs the `playwright` package.
// Analytics requests are blocked so the screenshots don't count as visits.
// Set PW_CHANNEL=chrome to use an installed Chrome instead of Playwright's.

import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { chromium } from 'playwright';

const [siteDir, outDir, name] = process.argv.slice(2);
if (!siteDir || !outDir || !name) {
  console.error('Usage: node screenshot.mjs SITE_DIR OUT_DIR NAME');
  process.exit(2);
}

const root = resolve(siteDir);
const types = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = normalize(join(root, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const url = `http://127.0.0.1:${server.address().port}/`;

const blocked = /firebasejs|google-analytics\.com|googletagmanager\.com|analytics\.google\.com/;
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
await mkdir(outDir, { recursive: true });

async function shoot(options, file, fullPage = false) {
  const context = await browser.newContext({ colorScheme: 'light', ...options });
  await context.route(blocked, (route) => route.abort());
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(4000); // let the intro animations finish
  if (fullPage) {
    // Scroll through once so sections that animate in on scroll are shown.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1500);
  }
  await page.screenshot({ path: join(outDir, file), fullPage });
  await context.close();
  console.log(`Saved ${file}`);
}

try {
  await shoot({ viewport: { width: 1440, height: 900 } }, `${name}-desktop.png`);
  await shoot(
    { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    `${name}-mobile.png`,
  );
  await shoot({ viewport: { width: 1440, height: 900 } }, `${name}-full.png`, true);
} finally {
  await browser.close();
  server.close();
}
