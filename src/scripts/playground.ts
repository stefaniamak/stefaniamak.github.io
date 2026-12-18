// Sticker physics for "/ playground": gravity, walls, sticker-to-sticker bumps, and drag-and-throw.
// While held, a sticker follows the pointer 1:1; on release it keeps the pointer's velocity.
// Reduce motion: the stickers stay in their still row (DESIGN.md › Interaction).

type Body = { el: HTMLElement; x: number; y: number; vx: number; vy: number; r: number; w: number; h: number; held: boolean; rot: number };

const GRAVITY = 2200;   // px/s²
const BOUNCE = 0.35;    // energy kept on a wall hit
const FRICTION = 0.985; // per frame on the floor

export function playground(box: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = [...box.querySelectorAll<HTMLElement>('[data-sticker]')];
  let W = box.clientWidth, H = box.clientHeight;
  let bodies: Body[] = [];
  let raf = 0, prev = 0, started = false;

  function start() {
    if (started) return;
    started = true;
    box.classList.add('is-live');
    W = box.clientWidth; H = box.clientHeight;
    bodies = els.map((el, i) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const r = Math.min(w, h) / 2;
      return {
        el, w, h, r, held: false, rot: (Math.random() - 0.5) * 16,
        x: (W / (els.length + 1)) * (i + 1), y: -h * (1 + i * 0.6), vx: (Math.random() - 0.5) * 200, vy: 0,
      };
    });
    kick();
  }

  function step(dt: number) {
    let moving = false;
    for (const b of bodies) {
      if (b.held) { moving = true; continue; }
      b.vy += GRAVITY * dt;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx = -b.vx * BOUNCE; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -b.vx * BOUNCE; }
      if (b.y > H - b.r) { b.y = H - b.r; b.vy = -b.vy * BOUNCE; b.vx *= FRICTION; if (Math.abs(b.vy) < 30) b.vy = 0; }
      if (b.y < b.r && b.vy < 0 && b.y > -b.h) { b.y = b.r; b.vy = -b.vy * BOUNCE; }
      if (Math.abs(b.vx) > 5 || Math.abs(b.vy) > 5 || b.y < H - b.r - 1) moving = true;
    }
    // Bumps: push overlapping circles apart and trade some speed.
    for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i], c = bodies[j];
      const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1, min = a.r + c.r;
      if (d >= min) continue;
      const nx = dx / d, ny = dy / d, push = (min - d) / 2;
      const am = a.held ? 0 : 1, cm = c.held ? 0 : 1;
      const share = am + cm || 1;
      a.x -= nx * push * 2 * (am / share); a.y -= ny * push * 2 * (am / share);
      c.x += nx * push * 2 * (cm / share); c.y += ny * push * 2 * (cm / share);
      const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
      if (rel < 0) {
        const k = -(1 + BOUNCE) * rel / 2;
        if (am) { a.vx -= k * nx; a.vy -= k * ny; }
        if (cm) { c.vx += k * nx; c.vy += k * ny; }
      }
      moving = true;
    }
    return moving;
  }

  function render() {
    for (const b of bodies) {
      b.el.style.transform = `translate(${(b.x - b.w / 2).toFixed(1)}px, ${(b.y - b.h / 2).toFixed(1)}px) rotate(${b.held ? 0 : b.rot}deg)`;
    }
  }

  function frame(now: number) {
    const dt = Math.min(1 / 30, (now - (prev || now)) / 1000); prev = now;
    let moving = false;
    for (let s = 0; s < 2; s++) moving = step(dt / 2) || moving;
    render();
    raf = moving ? requestAnimationFrame(frame) : 0;
    if (!raf) prev = 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  // Drag and throw.
  box.addEventListener('pointerdown', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-sticker]');
    const b = bodies.find((x) => x.el === el);
    if (!b || bodies.some((x) => x.held)) return; // one sticker at a time
    e.preventDefault();
    const r = box.getBoundingClientRect();
    const off = { x: e.clientX - r.left - b.x, y: e.clientY - r.top - b.y };
    let last = { x: e.clientX, y: e.clientY, t: performance.now() };
    b.held = true; b.vx = b.vy = 0; b.el.classList.add('is-held');
    b.el.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const now = performance.now(), dt = Math.max(1, now - last.t) / 1000;
      const nx = Math.min(W - b.r, Math.max(b.r, ev.clientX - r.left - off.x));
      const ny = Math.min(H - b.r, Math.max(b.r, ev.clientY - r.top - off.y));
      b.vx = (ev.clientX - last.x) / dt; b.vy = (ev.clientY - last.y) / dt;
      b.x = nx; b.y = ny;
      last = { x: ev.clientX, y: ev.clientY, t: now };
      render(); kick();
    };
    const up = () => {
      b.held = false; b.el.classList.remove('is-held');
      if (performance.now() - last.t > 80) { b.vx = 0; b.vy = 0; } // held still: just drop
      b.vx = Math.max(-3000, Math.min(3000, b.vx)); b.vy = Math.max(-3000, Math.min(3000, b.vy));
      b.rot = (Math.random() - 0.5) * 16;
      b.el.removeEventListener('pointermove', move);
      kick();
    };
    b.el.addEventListener('pointermove', move);
    b.el.addEventListener('pointerup', up, { once: true });
    b.el.addEventListener('pointercancel', up, { once: true });
  });

  new ResizeObserver(() => {
    W = box.clientWidth; H = box.clientHeight;
    for (const b of bodies) { b.x = Math.min(W - b.r, Math.max(b.r, b.x)); b.y = Math.min(H - b.r, b.y); }
    if (started) { render(); kick(); }
  }).observe(box);

  // The stickers drop in the first time the box comes into view.
  new IntersectionObserver((entries, io) => {
    if (entries.some((en) => en.isIntersecting)) { start(); io.disconnect(); }
  }, { threshold: 0.35 }).observe(box);
}
