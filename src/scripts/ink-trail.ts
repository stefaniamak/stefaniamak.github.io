import { onThemeChange } from './theme';
// The paint trail: follows the cursor inside an area and fades. Two looks:
//  line  - a thin ink line (the 404 doodle);
//  ascii - a soft trail of ASCII characters on a grid, like the hero portrait: each cell is
//          painted with a dense character that dries down the ramp to a dot as it fades.
// Mouse and pen only; off on touch screens and with reduce motion (REDESIGN.md › Paint trail).
const RAMP = '.:-=+*#';
const CELL_W = 9, CELL_H = 16; // px; JetBrains Mono at 13px

export function inkTrail(area: HTMLElement, canvas: HTMLCanvasElement, { life = 900, width = 2, look = 'line' as 'line' | 'ascii', alpha = 0.9 } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  // var(--ink), read once and again when the theme changes (not on every frame).
  let inkColor = getComputedStyle(canvas).color;
  onThemeChange(() => { requestAnimationFrame(() => { inkColor = getComputedStyle(canvas).color; }); });
  type P = { x: number; y: number; t: number };
  let pts: P[] = [];
  let raf = 0;
  let dpr = 1;

  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
  };
  new ResizeObserver(size).observe(canvas);

  // ascii: painted cells, keyed by "col,row".
  type Cell = { t: number; strength: number };
  const cells = new Map<string, Cell>();
  const paint = (x: number, y: number, now: number) => {
    const c = Math.floor(x / CELL_W), r = Math.floor(y / CELL_H);
    // A brush about two cells wide: the centre gets the most paint, a random neighbour a little.
    const spots: [number, number, number][] = [[c, r, 1]];
    if (Math.random() < 0.5) spots.push([c + (Math.random() < 0.5 ? -1 : 1), r, 0.5]);
    if (Math.random() < 0.3) spots.push([c, r + (Math.random() < 0.5 ? -1 : 1), 0.4]);
    for (const [cc, rr, s] of spots) {
      const key = `${cc},${rr}`, old = cells.get(key);
      cells.set(key, { t: now, strength: Math.min(1, Math.max(old ? old.strength * (1 - (now - old.t) / life) : 0, 0) + s * (0.6 + Math.random() * 0.4)) });
    }
  };

  const asciiFrame = (now: number) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = inkColor;
    for (const [key, cell] of cells) {
      const k = 1 - (now - cell.t) / life;
      if (k <= 0) { cells.delete(key); continue; }
      const v = cell.strength * k; // wet and dense at first, drying down to a dot
      const g = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
      const [c, r] = key.split(',').map(Number);
      ctx.globalAlpha = alpha * Math.min(1, k * 1.4);
      ctx.fillText(g, c * CELL_W + CELL_W / 2, r * CELL_H + CELL_H / 2);
    }
    ctx.globalAlpha = 1;
    raf = cells.size ? requestAnimationFrame(asciiFrame) : 0;
  };

  const frame = (now: number) => {
    pts = pts.filter((p) => now - p.t < life);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (b.t - a.t > 80) continue; // a lift between strokes
      const k = 1 - (now - b.t) / life;
      ctx.strokeStyle = inkColor;
      ctx.globalAlpha = k * alpha;
      ctx.lineWidth = width * (0.4 + k * 0.6);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    raf = pts.length ? requestAnimationFrame(frame) : 0;
  };

  let last: { x: number; y: number; t: number } | null = null;
  area.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top, now = performance.now();
    if (look === 'ascii') {
      // Fill the cells between two events too, so a fast stroke stays continuous.
      const from = last && now - last.t < 80 ? last : { x, y, t: now };
      const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (CELL_W * 0.8)));
      for (let i = 1; i <= steps; i++) paint(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps, now);
      last = { x, y, t: now };
      if (!raf) raf = requestAnimationFrame(asciiFrame);
      return;
    }
    pts.push({ x, y, t: now });
    if (!raf) raf = requestAnimationFrame(frame);
  });
}
