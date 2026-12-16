// The paint trail: a thin ink line that follows the cursor inside an area and fades.
// Mouse and pen only; off on touch screens and with reduce motion (REDESIGN.md › Paint trail).
export function inkTrail(area: HTMLElement, canvas: HTMLCanvasElement, { life = 900, width = 2 } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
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

  const frame = (now: number) => {
    pts = pts.filter((p) => now - p.t < life);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const color = getComputedStyle(canvas).color; // var(--ink), so it follows the theme
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (b.t - a.t > 80) continue; // a lift between strokes
      const k = 1 - (now - b.t) / life;
      ctx.strokeStyle = color;
      ctx.globalAlpha = k * 0.9;
      ctx.lineWidth = width * (0.4 + k * 0.6);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    raf = pts.length ? requestAnimationFrame(frame) : 0;
  };

  area.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    pts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
    if (!raf) raf = requestAnimationFrame(frame);
  });
}
