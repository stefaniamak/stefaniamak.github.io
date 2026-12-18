// Counts every <Num> up from about a third of its value the first time it enters the screen
// (900 ms, ease-out). Off with reduce motion. Each number's box is sized to its widest value
// before it starts, so nothing around it moves, and it stays hidden until then, so the final
// value never flashes and then drops.
export async function countUp(root: ParentNode = document) {
  const els = [...root.querySelectorAll<HTMLElement>('.num[data-count]')];
  const show = (el: HTMLElement) => { el.style.visibility = 'visible'; };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(show); return; }
  await document.fonts.ready;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      run(e.target as HTMLElement);
    }
  }, { threshold: 0.6 });
  for (const el of els) {
    el.style.display = 'inline-block';
    el.style.fontVariantNumeric = 'tabular-nums';
    const final = el.textContent ?? '';
    let widest = 0;
    for (const k of [0, 0.2, 0.4, 0.6, 0.8, 0.95, 1]) { el.textContent = text(el, k); widest = Math.max(widest, el.getBoundingClientRect().width); }
    el.textContent = final;
    el.style.minWidth = `${Math.ceil(widest)}px`;
    io.observe(el);
  }
}

function text(el: HTMLElement, k: number) {
  const to = Number(el.dataset.count);
  const from = Math.floor(to * 0.3);
  const pre = el.dataset.prefix ?? '', suf = el.dataset.suffix ?? '';
  const n = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
  const shown = el.dataset.compact !== undefined ? new Intl.NumberFormat('en', { notation: 'compact' }).format(n) : String(n);
  return `${pre}${shown}${suf}`;
}

function run(el: HTMLElement) {
  const start = performance.now(), dur = 900;
  el.textContent = text(el, 0);
  el.style.visibility = 'visible';
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / dur);
    el.textContent = text(el, k);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Animates a number already on screen from one value to another (500 ms, ease-out), e.g. a
 *  result count when filters change. With reduce motion it just sets the new text. */
export function animateNumber(el: HTMLElement, from: number, to: number, format: (n: number) => string, dur = 500) {
  const prev = Number(el.dataset.animId ?? 0) + 1;
  el.dataset.animId = String(prev);
  if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = format(to); return; }
  const start = performance.now();
  const step = (now: number) => {
    if (el.dataset.animId !== String(prev)) return; // a newer change took over
    const k = Math.min(1, (now - start) / dur);
    el.textContent = format(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
