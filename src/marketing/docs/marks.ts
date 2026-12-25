import type { ShotSize } from './shots';
import type { DocMark } from './types';
import { plainText } from './inline';

/**
 * Decides which side of its ring each label goes on, so labels stay inside the
 * picture, sit over its empty parts and never cover another label or ring.
 * Worked out from what was measured when the picture was taken, at the width a
 * picture is usually shown at. A mark can
 * still ask for a side with `place` and `align`.
 */
export type Side = 'top' | 'top-end' | 'bottom' | 'bottom-end' | 'left' | 'right';
type Box = { x: number; y: number; r: number; b: number };

const SHOWN = 640;
const TAG_H = 30;
const GAP = 8;
const ORDER: Side[] = ['top', 'bottom', 'top-end', 'bottom-end', 'right', 'left'];

const area = (a: Box, b: Box) =>
  Math.max(0, Math.min(a.r, b.r) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.y, b.y));

export function labelSides(marks: DocMark[], size: ShotSize): Side[] {
  const W = Math.min(size.w / 2, SHOWN);
  const H = (W * size.h) / size.w;
  const rings: Box[] = marks.map((_, i) => {
    const [x, y, w, h] = size.marks?.[i] || [0, 0, 0, 0];
    return { x: (x * W) / 100, y: (y * H) / 100, r: ((x + w) * W) / 100, b: ((y + h) * H) / 100 };
  });
  const placed: Box[] = [];
  return marks.map((m, i) => {
    const ring = rings[i];
    const w = plainText(m.label).length * 7.4 + 40;
    const at = (side: Side): Box => {
      const mid = (ring.y + ring.b) / 2 - TAG_H / 2;
      const y = side.startsWith('top') ? ring.y - GAP - TAG_H : side.startsWith('bottom') ? ring.b + GAP : mid;
      const x =
        side === 'left' ? ring.x - GAP - w : side === 'right' ? ring.r + GAP : side.endsWith('end') ? ring.r - w : ring.x;
      return { x, y, r: x + w, b: y + TAG_H };
    };
    const asked = m.place ? ((m.align === 'right' ? `${m.place}-end` : m.place) as Side) : null;
    let best: Side = asked || 'top';
    if (!asked) {
      let low = Infinity;
      const busy = size.marks?.[i]?.[4];
      ORDER.forEach((side, k) => {
        const box = at(side);
        // Leaving the picture is worst, then covering a label, then a ring.
        const out = Math.max(0, -box.x) + Math.max(0, box.r - W) + Math.max(0, -box.y) * 3 + Math.max(0, box.b - H) * 3;
        const cost =
          out * 100 +
          placed.reduce((n, p) => n + area(box, p), 0) * 10 +
          rings.reduce((n, r, j) => n + (j === i ? 0 : area(box, r)), 0) * 12 +
          Number(busy?.[k] || 0) * 400;
        if (cost < low - 0.5) {
          low = cost;
          best = side;
        }
      });
    }
    placed.push(at(best));
    return best;
  });
}
