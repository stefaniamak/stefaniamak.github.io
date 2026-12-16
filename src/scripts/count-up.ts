// Counts every [data-count] number up from about a third of its value when it first enters the
// screen (900 ms, ease-out). Off with reduce motion. Width is reserved so nothing shifts.
export function countUp(root: ParentNode = document) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = [...root.querySelectorAll<HTMLElement>('[data-count]')];
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      run(e.target as HTMLElement);
    }
  }, { threshold: 0.6 });
  for (const el of els) {
    el.style.display = 'inline-block';
    el.style.minWidth = `${el.getBoundingClientRect().width}px`;
    el.style.fontVariantNumeric = 'tabular-nums';
    io.observe(el);
  }
}

function run(el: HTMLElement) {
  const to = Number(el.dataset.count);
  const from = Math.floor(to * 0.3);
  const pre = el.dataset.prefix ?? '', suf = el.dataset.suffix ?? '';
  const fmt = el.dataset.compact !== undefined ? new Intl.NumberFormat('en', { notation: 'compact' }).format : (n: number) => String(n);
  const start = performance.now(), dur = 900;
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = `${pre}${fmt(Math.round(from + (to - from) * eased))}${suf}`;
    if (k < 1) requestAnimationFrame(step);
  };
  el.textContent = `${pre}${fmt(from)}${suf}`;
  requestAnimationFrame(step);
}
