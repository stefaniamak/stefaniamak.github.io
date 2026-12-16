// Ink trail: the pointer paints a hard-edged stroke that shows `photo`
// through the canvas, then fades ("dries") back. Mouse and pen only;
// off with reduced motion.
export function inkTrail(canvas, photo, { dryMs = 1400, width = 28 } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const ctx = canvas.getContext('2d');
  const mask = document.createElement('canvas');
  const mctx = mask.getContext('2d');
  let last = null, lastMove = 0, raf = 0, w = 0, h = 0, dpr = 1;

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    for (const c of [canvas, mask]) { c.width = w * dpr; c.height = h * dpr; }
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  function stamp(x0, y0, x1, y1, speed) {
    const r = Math.max(6, width - speed * 0.6) * dpr;
    mctx.globalCompositeOperation = 'source-over';
    mctx.strokeStyle = '#000';
    mctx.lineCap = 'round';
    mctx.lineWidth = r;
    mctx.beginPath();
    mctx.moveTo(x0 * dpr, y0 * dpr);
    mctx.lineTo(x1 * dpr, y1 * dpr);
    mctx.stroke();
  }

  function frame(t) {
    // Dry the ink a little each frame.
    mctx.globalCompositeOperation = 'destination-out';
    mctx.fillStyle = `rgba(0,0,0,${16 / dryMs})`;
    mctx.fillRect(0, 0, mask.width, mask.height);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(photo, 0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0);
    raf = t - lastMove < dryMs * 2.5 ? requestAnimationFrame(frame) : 0;
  }

  canvas.parentElement.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') last = null; });
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const b = canvas.getBoundingClientRect();
    const p = { x: e.clientX - b.left, y: e.clientY - b.top };
    if (last) stamp(last.x, last.y, p.x, p.y, Math.hypot(p.x - last.x, p.y - last.y));
    last = p;
    lastMove = performance.now();
    if (!raf) raf = requestAnimationFrame(frame);
  });
  canvas.parentElement.addEventListener('pointerleave', () => { last = null; });
}

export function loadImage(src) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}
