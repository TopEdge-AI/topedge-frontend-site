import { useEffect, useRef, type CSSProperties } from 'react';
import { RAMPS, type DitherTone } from './fieldTones';
import { canDraw, join, leave, resize, ring, still, stir, wake, type FieldShape, type Surface } from './silkField';

type DitherCanvasProps = {
  tone: DitherTone;
  /** corner: deep colour bottom-left. rise: dissolves towards the top. crown: rise, plus folds from the top corners around a light centre. side: black on the left, light on the right (top to bottom on phones). */
  shape?: FieldShape;
  /** The pointer drags the light with it. On unless switched off. */
  interactive?: boolean;
};

const toRgb = (tone: DitherTone) =>
  new Float32Array(RAMPS[tone].flatMap((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)));

/** What shows before the first frame, and in a browser without WebGL2. */
function resting(tone: DitherTone, shape: FieldShape): CSSProperties {
  const [a, b, c, d, e] = RAMPS[tone];
  if (shape === 'rise') return { background: `linear-gradient(180deg, transparent 8%, ${b} 45%, ${c} 72%, ${d})` };
  if (shape === 'crown') {
    return {
      background: `radial-gradient(60% 34% at 50% 28%, transparent 45%, ${b}88), linear-gradient(180deg, transparent 20%, ${b} 52%, ${c} 76%, ${d})`,
    };
  }
  if (shape === 'side') return { background: `linear-gradient(90deg, ${a} 30%, ${c} 70%, ${d})` };
  return { background: `linear-gradient(35deg, ${e}, ${d} 30%, ${c} 68%, ${b})` };
}

export type { DitherTone };

let count = 0;

/**
 * Living backdrop (see silkField.ts). Fills its positioned parent, draws only while on screen,
 * and holds a still frame for reduced motion.
 */
export default function DitherCanvas({ tone, shape = 'corner', interactive = true }: DitherCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const field = useRef<Surface>();
  const toneRef = useRef(tone);
  const calm = useRef(false);

  useEffect(() => {
    toneRef.current = tone;
    const s = field.current;
    if (!s) return;
    s.goal = toRgb(tone);
    if (calm.current) still(s);
    else wake();
  }, [tone]);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const pen = canvas?.getContext('2d');
    if (!canvas || !host || !pen || !canDraw()) return undefined;
    calm.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    count += 1;
    const goal = toRgb(toneRef.current);
    const s: Surface = {
      canvas, pen, shape, goal, ramp: goal.slice(), seed: (count * 0.618) % 1,
      w: 0, h: 0, gw: 0, gh: 0, heat: 0, visible: false, dirty: true,
      vel: new Float32Array(0), next: new Float32Array(0), bytes: new Uint8Array(0),
    };
    field.current = s;
    join(s);

    const ro = new ResizeObserver(() => {
      if (!host.clientWidth || !host.clientHeight) return;
      if (host.clientWidth === s.w && host.clientHeight === s.h) return;
      resize(s, host.clientWidth, host.clientHeight);
      if (calm.current) still(s);
      else if (s.visible) wake();
    });
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting && !calm.current;
      if (s.visible) wake();
    }, { rootMargin: '80px' });
    io.observe(host);

    // The backdrop sits under the content, so listen on the section around it.
    const area = interactive && !calm.current ? host.parentElement : null;
    let from: { x: number; y: number } | null = null;
    const at = (e: PointerEvent) => {
      const box = host.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const onMove = (e: PointerEvent) => {
      const to = at(e);
      if (from && s.w) stir(s, from.x, from.y, to.x, to.y);
      from = to;
    };
    const onDown = (e: PointerEvent) => {
      const p = at(e);
      if (s.w) ring(s, p.x, p.y);
      from = p;
    };
    const onLeave = () => {
      from = null;
    };
    area?.addEventListener('pointermove', onMove, { passive: true });
    area?.addEventListener('pointerdown', onDown, { passive: true });
    area?.addEventListener('pointerleave', onLeave);

    return () => {
      leave(s);
      field.current = undefined;
      io.disconnect();
      ro.disconnect();
      area?.removeEventListener('pointermove', onMove);
      area?.removeEventListener('pointerdown', onDown);
      area?.removeEventListener('pointerleave', onLeave);
    };
  }, [shape, interactive]);

  return <canvas ref={ref} className="hp-dither" style={resting(tone, shape)} aria-hidden />;
}
