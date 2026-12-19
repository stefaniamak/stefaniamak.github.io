// Gentle entrances as you scroll: each section's parts rise in once, a few at a time, and its
// title types itself in after a blinking "/" cursor (DESIGN.md › Motion).
//
// Readable by everyone first: nothing is hidden in the HTML. Only this script hides things, and
// only below the fold, only for people (not with reduce motion, not for crawlers, AI readers or
// headless browsers), and everything shows before printing or if the observer never fires.
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|fetch|gpt|claude|anthropic|perplexity|bingpreview|facebookexternalhit|embedly|whatsapp|telegram|discord|slack/i;

export function reveal() {
  // ?motion forces it on, to check the motion in an automated browser.
  const forced = new URLSearchParams(location.search).has('motion');
  const skip = !forced && (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.webdriver || BOT.test(navigator.userAgent) || !('IntersectionObserver' in window));
  if (skip) return;

  const sections = [...document.querySelectorAll<HTMLElement>('main .section, main .block')];
  const showAll = () => document.querySelectorAll('.rv:not(.in)').forEach((el) => el.classList.add('in'));
  addEventListener('beforeprint', showAll);

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      const parts = [...e.target.querySelectorAll<HTMLElement>('.rv:not(.in)')];
      // Uneven gaps read as one motion; the list stops staggering after six so nothing waits long.
      parts.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i, 6) * 55 + (i > 0 ? 40 : 0)}ms`; el.classList.add('in'); });
    }
  }, { rootMargin: '0px 0px -12% 0px' });

  // Read every position first, then change classes: alternating the two forces a layout per section.
  const below = sections.filter((s) => s.getBoundingClientRect().top >= innerHeight); // on screen: leave it be
  for (const s of below) {
    const title = s.querySelector<HTMLElement>('.section-title');
    if (title) { title.classList.add('rv', 'rv-title'); title.style.setProperty('--chars', String(title.querySelector('.word')?.textContent?.length ?? 8)); }
    for (const block of [...s.children] as HTMLElement[]) {
      if (title && block.contains(title)) continue;
      // Card grids come in card by card; everything else as one block.
      const cards = block.matches('.grid-pinned, .offers') ? [...block.children] as HTMLElement[] : [block];
      cards.forEach((c) => c.classList.add('rv'));
    }
    io.observe(s);
  }
  // Reaching the end of the page shows anything still waiting.
  addEventListener('scroll', () => { if (scrollY + innerHeight >= document.body.scrollHeight - 4) showAll(); }, { passive: true });
}
