// The hero's glyph portrait (REDESIGN.md › Hero). Stefania's photo as coarse ASCII art: her shape
// as a field of dots, with a few characters where the photo has tone. Dark mode: the face climbs
// the ramp and brightens. Light mode: the dark parts (hair, eyes, top) climb it and darken. It paints itself in once (about 0.6 s), then the cursor or a finger is a pen that
// darkens the code where it draws, drying back over 1.4 s. A vertical swipe still scrolls.
// With reduce motion on: no intro and no pen. The real <img> stays in the HTML underneath.

const CODE = `class InkPainter extends CustomPainter { InkPainter(this.strokes, this.dry); final List<Offset> strokes; final double dry; @override void paint(Canvas canvas, Size size) { final paint = Paint()..color = const Color(0xFF111111)..strokeCap = StrokeCap.round..strokeWidth = 4.0; for (var i = 1; i < strokes.length; i++) { canvas.drawLine(strokes[i - 1], strokes[i], paint); } } @override bool shouldRepaint(InkPainter old) => old.dry != dry; } Future<Solution> solve(Nonogram puzzle) => Isolate.run(() => Solver(puzzle).run()); void main() => runApp(const MaterialApp(home: Portfolio()));`
  .replace(/\s+/g, '');

import { isDark, onThemeChange } from './theme';

const ASPECT = 1.75;                 // cell height / cell width
const PAINT_MS = 600, STROKES = 6;   // painted intro
const DRY_S = 1.4;                   // pen ink dries back

type Pointer = { x: number; y: number; down: boolean; type: string };

const ASCII = '.:-=+*#';                                  // lightest to densest
const asciiCols = (size: number) => (size < 420 ? 40 : 50);

export async function glyphPortrait(stage: HTMLElement, canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!img.complete) await new Promise((r) => img.addEventListener('load', r, { once: true }));
  await Promise.all([document.fonts.load('500 10px "JetBrains Mono"'), document.fonts.load('700 10px "JetBrains Mono"')]);

  let COLS = 0, cw = 0, ch = 0, rows = 0, n = 0, dpr = 1, start = 0, raf = 0, prev = 0, endAt = 0, builtFor = 0;
  let lum = new Float32Array(0), bg = new Uint8Array(0), shape = new Uint8Array(0), boost = new Float32Array(0);
  let appearAt = new Float32Array(0), settleAt = new Float32Array(0);
  let pointer: Pointer | null = null;
  let dark = isDark();

  const cellX = (i: number) => (i % COLS) * cw + cw / 2;
  const cellY = (i: number) => ((i / COLS) | 0) * ch + ch / 2;

  function setup() {
    const size = canvas.clientWidth;
    if (!size || size === builtFor) return;   // nothing to rebuild (only the height changed)
    builtFor = size;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(size * dpr);
    COLS = asciiCols(size);
    cw = size / COLS; ch = cw * ASPECT; rows = Math.floor(size / ch); n = COLS * rows;
    const s = document.createElement('canvas'); s.width = COLS; s.height = rows;
    const sctx = s.getContext('2d', { willReadFrequently: true })!;
    sctx.drawImage(img, 0, 0, COLS, rows);
    const d = sctx.getImageData(0, 0, COLS, rows).data;
    lum = new Float32Array(n); boost = new Float32Array(n);
    for (let i = 0; i < n; i++) lum[i] = Math.min(1, Math.max(0, (d[i * 4] / 255 - 0.08) / 0.72));
    // Background: flood fill of near-white cells from the edges, plus the pale rim where her hair
    // meets it (it would draw a stray outline).
    bg = fill(0.9);
    shape = bg.slice();
    const rim = grow(bg, 2);
    for (let i = 0; i < n; i++) if (rim[i] && lum[i] > 0.55) shape[i] = 1;
    // Painted intro: wide zig-zag brush passes; the code is "wet" for a moment.
    appearAt = new Float32Array(n); settleAt = new Float32Array(n);
    const per = PAINT_MS / STROKES;
    for (let i = 0; i < n; i++) {
      const x = i % COLS, y = (i / COLS) | 0;
      const band = Math.min(STROKES - 1, Math.floor((y / rows) * STROKES));
      const along = band % 2 === 0 ? x / COLS : 1 - x / COLS;
      appearAt[i] = band * per + along * per + Math.random() * 40;
      settleAt[i] = appearAt[i] + 100 + Math.random() * 120;
    }
    endAt = Math.max(...settleAt);
    // The intro plays once; a resize redraws at the new size, right away (no blank frame).
    if (!start) start = reduce ? -Infinity : performance.now();
    draw(performance.now() - start);
    kick();
  }

  function grow(mask: Uint8Array, steps: number) {
    let cur = mask;
    for (let s = 0; s < steps; s++) {
      const next = cur.slice();
      for (let i = 0; i < n; i++) {
        if (cur[i]) continue;
        const x = i % COLS, y = (i / COLS) | 0;
        if ((x > 0 && cur[i - 1]) || (x < COLS - 1 && cur[i + 1]) || (y > 0 && cur[i - COLS]) || (y < rows - 1 && cur[i + COLS])) next[i] = 1;
      }
      cur = next;
    }
    return cur;
  }

  function fill(threshold: number) {
    const out = new Uint8Array(n);
    const stack: number[] = [];
    for (let x = 0; x < COLS; x++) stack.push(x, (rows - 1) * COLS + x);
    for (let y = 0; y < rows; y++) stack.push(y * COLS, y * COLS + COLS - 1);
    while (stack.length) {
      const i = stack.pop()!;
      if (out[i] || lum[i] < threshold) continue;
      out[i] = 1;
      const x = i % COLS, y = (i / COLS) | 0;
      if (x > 0) stack.push(i - 1);
      if (x < COLS - 1) stack.push(i + 1);
      if (y > 0) stack.push(i - COLS);
      if (y < rows - 1) stack.push(i + COLS);
    }
    return out;
  }

  function draw(t: number) {
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.clearRect(0, 0, canvas.width, canvas.height);
    ctx!.textBaseline = 'middle';
    ctx!.textAlign = 'center';
    const regular = `500 ${cw * 1.6}px "JetBrains Mono", monospace`;
    const bold = `700 ${cw * 1.6}px "JetBrains Mono", monospace`;
    let font = '';
    for (let i = 0; i < n; i++) {
      if (t < appearAt[i] || shape[i]) continue;
      const l = lum[i];
      let g: string, shade: number, f = regular;
      if (t < settleAt[i]) {
        if (l > 0.97) continue;
        g = CODE[i % CODE.length];
        shade = dark ? 170 : 90;
      } else if (dark) {
        // Dark: the hair and top stay dots; only the bright face climbs the ramp and brightens.
        const k = Math.min(1, Math.pow(Math.min(1, Math.max(0, (l - 0.4) / 0.55)), 1.2) + boost[i] * 0.7);
        g = ASCII[Math.min(ASCII.length - 1, Math.floor(k * ASCII.length))];
        shade = Math.round(105 + 132 * k);
        if (boost[i] > 0.5) f = bold;
      } else {
        // Light: the light face stays dots; the dark parts climb the ramp and darken.
        // It stops one step short of '#' so the black hair and top read as texture, not a solid block.
        const k = Math.min(1, Math.min(1, Math.max(0, (0.85 - l) / 0.75)) * 0.8 + boost[i] * 0.7);
        g = ASCII[Math.min(ASCII.length - 1, Math.floor(k * ASCII.length))];
        shade = Math.round(160 - 105 * k);
        if (boost[i] > 0.5) f = bold;
      }
      if (f !== font) { ctx!.font = f; font = f; }
      ctx!.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
      ctx!.fillText(g, cellX(i), cellY(i));
    }
  }

  function frame(now: number) {
    const dt = Math.min(0.033, (now - (prev || now)) / 1000); prev = now;
    const t = now - start;
    let active = t < endAt;
    for (let i = 0; i < n; i++) if (boost[i] > 0) { boost[i] = Math.max(0, boost[i] - dt / DRY_S); active = true; }
    draw(t);
    raf = active ? requestAnimationFrame(frame) : 0;
    if (!raf) prev = 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function penAt(a: Pointer, b: Pointer) {
    const r = b.type === 'touch' ? 16 : 12;
    const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 4));
    for (let s = 0; s <= steps; s++) {
      const x = a.x + ((b.x - a.x) * s) / steps, y = a.y + ((b.y - a.y) * s) / steps;
      const c0 = Math.max(0, Math.floor((x - r) / cw)), c1 = Math.min(COLS - 1, Math.ceil((x + r) / cw));
      const r0 = Math.max(0, Math.floor((y - r) / ch)), r1 = Math.min(rows - 1, Math.ceil((y + r) / ch));
      for (let yy = r0; yy <= r1; yy++) for (let xx = c0; xx <= c1; xx++) {
        const i = yy * COLS + xx;
        if (bg[i]) continue;
        const d = Math.hypot(cellX(i) - x, cellY(i) - y);
        if (d < r) boost[i] = Math.max(boost[i], 1 - (d / r) * 0.5);
      }
    }
  }

  const local = (e: PointerEvent): Pointer => {
    const b = canvas.getBoundingClientRect();
    return { x: e.clientX - b.left, y: e.clientY - b.top, down: false, type: e.pointerType };
  };

  if (!reduce) {
    stage.style.touchAction = 'pan-y';
    stage.addEventListener('pointerdown', (e) => { pointer = { ...local(e), down: true }; kick(); });
    stage.addEventListener('pointermove', (e) => {
      const p = { ...local(e), down: pointer?.down ?? false };
      const last = pointer;
      pointer = p;
      if (last && (e.pointerType !== 'touch' || last.down)) { penAt(last, p); kick(); }
    });
    const end = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || e.type === 'pointerleave') pointer = null;
      else if (pointer) pointer.down = false;
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('pointerleave', end);
  }

  onThemeChange(() => {
    const was = dark; dark = isDark();
    if (was !== dark) draw(performance.now() - start);
  });
  stage.classList.add('is-live');
  setup();
  new ResizeObserver(() => setup()).observe(canvas);
}
