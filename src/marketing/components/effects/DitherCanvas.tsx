import { useEffect, useRef } from 'react';

type DitherCanvasProps = {
  tone: DitherTone;
  /** corner: deep colour bottom-left. rise: dissolves towards the top. side: black on the left, light on the right (top to bottom on phones). */
  shape?: 'corner' | 'rise' | 'side';
  /** Colour swells under the pointer. */
  interactive?: boolean;
};

/** Pale to deep, one per film colour. `ink` runs the other way, black to light. */
const RAMPS = {
  violet: ['#f4ecff', '#d3bcff', '#a07bf8', '#7135e0', '#4519a3'],
  coral: ['#fff0e6', '#ffc9ab', '#ff9870', '#ee5f3c', '#b3371b'],
  sand: ['#fdf5e4', '#eed8a9', '#d5ab68', '#ab763a', '#73491c'],
  emerald: ['#eafbef', '#aeeac2', '#5fcb8f', '#17966a', '#0a6149'],
  amber: ['#fff8d9', '#ffe588', '#fbc83f', '#e89a12', '#a8650a'],
  teal: ['#e4faf5', '#a4ebdf', '#51cbbd', '#15948c', '#0b5f5e'],
  sky: ['#eaf4ff', '#b5d8ff', '#6fb0fb', '#2f72e6', '#1f479f'],
  rose: ['#fff0f4', '#ffc4d5', '#f98fb0', '#dd4579', '#99264f'],
  indigo: ['#eef0ff', '#c3caff', '#8f98fb', '#5650e0', '#34309a'],
  lime: ['#f7fbe0', '#dcecA0', '#b5d355', '#7da324', '#4d6b13'],
  stone: ['#f8f4ec', '#e2d8c5', '#bfae92', '#8c7857', '#574a36'],
  navy: ['#e3ecfb', '#8fb0e8', '#3f6cc0', '#1d3f86', '#0e2250'],
  forest: ['#e2f8ea', '#8bdcab', '#2fa36c', '#0e6643', '#063a27'],
  ink: ['#0b0910', '#1f1145', '#5626b8', '#9a62f5', '#e3c8ff'],
};

export type DitherTone = keyof typeof RAMPS;

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16 - 0.5);

/** One dither square, in CSS pixels. */
const CELL = 2;
/** The colour field is sampled every STEP cells and interpolated between. */
const STEP = 16;
const FRAME_MS = 50;
/** How far one dither square can move along the ramp. */
const GRAIN = 0.13;
const LEVELS = 256;

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

function buildRamp(stops: string[]): Float32Array {
  const rgb = stops.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
  const out = new Float32Array(LEVELS * 3);
  for (let i = 0; i < LEVELS; i += 1) {
    const at = (i / (LEVELS - 1)) * (rgb.length - 1);
    const lo = Math.min(Math.floor(at), rgb.length - 2);
    for (let c = 0; c < 3; c += 1) out[i * 3 + c] = rgb[lo][c] + (rgb[lo + 1][c] - rgb[lo][c]) * (at - lo);
  }
  return out;
}

/**
 * Animated gradient broken into a fine square grid (ordered dithering).
 * Fills its positioned parent. Draws only while on screen, and holds a still frame for reduced motion.
 */
export default function DitherCanvas({ tone, shape = 'corner', interactive = false }: DitherCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const toneRef = useRef(tone);
  const redrawRef = useRef<() => void>();

  useEffect(() => {
    toneRef.current = tone;
    redrawRef.current?.();
  }, [tone]);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return undefined;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ramp = buildRamp(RAMPS[toneRef.current]);
    let target = ramp.slice();
    let shownTone = toneRef.current;
    const lut = new Uint32Array(LEVELS);
    const pointer = { x: 0, y: 0, power: 0, goal: 0 };

    let cols = 0;
    let rows = 0;
    let gridW = 0;
    let field = new Float32Array(0);
    let image: ImageData | undefined;
    let pixels = new Uint32Array(0);
    let frame = 0;
    let last = 0;
    let visible = false;

    const mixRamp = (amount: number) => {
      for (let i = 0; i < ramp.length; i += 1) ramp[i] += (target[i] - ramp[i]) * amount;
      for (let i = 0; i < LEVELS; i += 1) {
        // Little-endian RGBA.
        lut[i] = (255 << 24) | (ramp[i * 3 + 2] << 16) | (ramp[i * 3 + 1] << 8) | ramp[i * 3];
      }
    };

    const sampleField = (t: number) => {
      const narrow = cols * CELL < 640;
      for (let j = 0, k = 0; j * STEP < rows + STEP; j += 1) {
        const py = j * STEP * CELL;
        const ny = py / (rows * CELL);
        for (let i = 0; i < gridW; i += 1, k += 1) {
          const px = i * STEP * CELL;
          const nx = px / (cols * CELL);
          const x = px / 420;
          const y = py / 420;
          const u = x + 0.55 * Math.sin(y * 1.9 + t * 0.5);
          const w = y + 0.55 * Math.sin(x * 1.6 - t * 0.42);
          const swirl =
            (Math.sin(u * 1.7 + t * 0.4) + Math.sin(w * 2.1 - t * 0.34) + Math.sin((u + w) * 1.2 + t * 0.26)) / 3;

          let v: number;
          if (shape === 'rise') v = 0.16 + ny * 0.5 + swirl * 0.34;
          else if (shape === 'side') v = clamp01(narrow ? (ny - 0.3) / 0.3 : (nx - 0.3) / 0.5) * (0.62 + swirl * 0.42);
          else v = 0.44 + (ny - nx) * 0.34 + swirl * 0.3;

          if (pointer.power > 0.01) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            v += pointer.power * 0.34 * Math.exp(-(dx * dx + dy * dy) / 26000);
          }
          field[k] = v;
        }
      }
    };

    const paint = (now: number) => {
      if (!image) return;
      sampleField(now / 1000);
      const dissolve = shape === 'rise';
      for (let y = 0, p = 0; y < rows; y += 1) {
        const gy = Math.floor(y / STEP);
        const fy = (y - gy * STEP) / STEP;
        const top = gy * gridW;
        const height = y / rows;
        const bayerRow = (y & 3) * 4;
        for (let x = 0; x < cols; x += 1, p += 1) {
          const threshold = BAYER[bayerRow + (x & 3)];
          const gx = (x / STEP) | 0;
          const fx = (x - gx * STEP) / STEP;
          const k = top + gx;
          const a = field[k] + (field[k + 1] - field[k]) * fx;
          const b = field[k + gridW] + (field[k + gridW + 1] - field[k + gridW]) * fx;
          const v = a + (b - a) * fy;
          const colour = lut[(clamp01(v + threshold * GRAIN) * (LEVELS - 1)) | 0];
          if (!dissolve) {
            pixels[p] = colour;
            continue;
          }
          // Fades out towards a drifting top edge; the grid gives the fade its grain.
          const cover = clamp01(height * 2.1 + (v - 0.45) * 0.9 * (1 - height) + threshold * 0.22 * (1 - height));
          pixels[p] = (colour & 0xffffff) | (((cover * cover * (3 - 2 * cover) * 255) | 0) << 24);
        }
      }
      ctx.putImageData(image, 0, 0);
      canvas.dataset.ready = '';
    };

    const syncTone = () => {
      if (shownTone === toneRef.current) return;
      shownTone = toneRef.current;
      target = buildRamp(RAMPS[shownTone]);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;
      syncTone();
      mixRamp(0.14);
      pointer.power += (pointer.goal - pointer.power) * 0.12;
      paint(now);
    };

    const drawStill = () => {
      syncTone();
      mixRamp(1);
      paint(0);
    };

    const resize = () => {
      cols = Math.ceil(host.clientWidth / CELL);
      rows = Math.ceil(host.clientHeight / CELL);
      if (!cols || !rows) return;
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = `${cols * CELL}px`;
      canvas.style.height = `${rows * CELL}px`;
      gridW = Math.ceil(cols / STEP) + 1;
      field = new Float32Array(gridW * (Math.ceil(rows / STEP) + 2));
      image = ctx.createImageData(cols, rows);
      pixels = new Uint32Array(image.data.buffer);
      mixRamp(0);
      paint(still ? 0 : performance.now());
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(tick);
    });
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    if (still) redrawRef.current = drawStill;
    else io.observe(host);

    // The backdrop sits under the content, so listen on the section around it.
    const area = interactive && !still ? host.parentElement : null;
    const onMove = (e: PointerEvent) => {
      const box = host.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      pointer.goal = 1;
    };
    const onLeave = () => {
      pointer.goal = 0;
    };
    area?.addEventListener('pointermove', onMove, { passive: true });
    area?.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      redrawRef.current = undefined;
      area?.removeEventListener('pointermove', onMove);
      area?.removeEventListener('pointerleave', onLeave);
    };
  }, [shape, interactive]);

  return <canvas ref={ref} className="hp-dither" aria-hidden />;
}
