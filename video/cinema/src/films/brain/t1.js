/**
 * Import the store, 7.5 s. The address goes in, one tap, and the store's own policies unfold out of the button
 * like a leaflet. Each one is read (Processing) and turns over to Embedded.
 */
import { film } from '../../kit';
import { silk, field, caret, text, icon, tag, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from './base.mjs';
import { headline, both, grad, badge, hand, hinge, turn, typed } from './parts.mjs';

const TAP = 1.75, ROW = [2.1, 2.45, 2.8], DONE = [3.75, 4.1, 4.45], BACK = 6.45, W = 560, H = 660;
const DOCS = [['undo-2', 'Returns policy', '7 days, unused, with tags'], ['banknote', 'Refunds policy', 'To the original method'], ['truck', 'Shipping policy', 'COD is available']];
export default film({
  tone: 'violet', dur: 7.5, start: 0.95, still: 5.4, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: 0.24, pitch: 0.12, dist: 3.5, at: [0, 0.3, 0.05], open: 0.03, roll: 0.02 }],
    [1.85, { yaw: -0.3, pitch: 0.02, dist: 3.6, at: [0.02, -0.2, 0.05], open: 0.03, roll: -0.02 }, 2.1],
    [4.1, { yaw: -0.1, pitch: 0.05, dist: 4.45, at: [0, 0, 0], open: 0.018 }, 1.5],
    [6.1, { yaw: 0.24, pitch: 0.12, dist: 3.5, at: [0, 0.3, 0.05], open: 0.03, roll: 0.02 }, 1.4],
  ],
  build(s) {
    const st = s.studio, off = (t) => prog(t, BACK, BACK + 0.6, E.move), RW = W - 68;
    const p = st.panel({ w: W, h: H, r: 40, k: 0.00262, base: (c, t) => {
      headline(c, 'globe', 'Import your store', 'Pages, docs and policies');
      const k = prog(t, ROW[0] - 0.1, ROW[0] + 0.3) * (1 - off(t)); c.globalAlpha = k; text(c, 'Knowledge documents', 36, 328, 21, { w: 550, fill: '#6d6878' }); c.globalAlpha = 1;
    }, parts: {
      url: { x: 34, y: 118, w: RW, h: 78, r: 20, z: 0.16, draw: (c, t) => {
        const str = t > 7 || t < 0.12 ? '' : typed(t, 0.12, 'urbanthread.in', 22), on = prog(t, 0.05, 0.3) * (1 - prog(t, TAP, TAP + 0.3));
        field(c, RW, 78, { r: 20, on: Math.max(on, prog(t, TAP, TAP + 0.3) * (1 - off(t))), color: t > TAP ? OK : VIOLET }); icon(c, 'link-2', 26, 26, 27, VIOLET, 2.1);
        text(c, str || 'yourstore.com', 70, 49, 30, { w: str ? 550 : 400, fill: str ? INK : '#b7b1c1', track: -0.02 }); c.font = '550 30px Geist'; if (str && t < TAP) caret(c, 74 + c.measureText(str).width, 22, 35, t);
      } },
      go: { x: 34, y: 212, w: RW, h: 76, r: 38, z: 0.28, d: 0.034, bg: '#7430e8', draw: (c, t) => {
        grad(c, RW, 76); const k = prog(t, TAP + 0.05, ROW[2] + 0.4, E.linear) * (1 - off(t)), full = prog(t, ROW[2] + 0.4, ROW[2] + 0.6) * (1 - off(t));
        c.fillStyle = OK; c.fillRect(0, 0, RW * k, 76); if (full > 0.5) both(c, RW, 76, 'check', 'Store imported', { size: 28 }); else both(c, RW, 76, 'globe', k > 0.02 ? 'Reading pages' : 'Import my store', { size: 28 });
      } },
      ...Object.fromEntries(DOCS.map(([ic, a, b], i) => [`d${i}`, { x: 34, y: 346 + i * 97, w: RW, h: 88, r: 20, z: 0.14 + i * 0.05, d: 0.02, draw: (c) => { field(c, RW, 88, { r: 20 }); badge(c, ic, 14, 14, 60); text(c, a, 90, 40, 27, { w: 640, track: -0.03 }); text(c, b, 90, 68, 20, { fill: MUTE }); } }])),
    } });
    const chips = DOCS.map((_, i) => st.piece({ w: 134, h: 42, r: 21, k: 0.00262, d: 0.02, res: 2.6, bg: '#fff1d8', parent: p.part[`d${i}`], draw: (c) => text(c, 'Processing', 67, 28, 19, { w: 600, align: 'center', fill: '#94590a' }), back: (c) => { c.fillStyle = '#16a45c'; c.fillRect(0, 0, 134, 42); text(c, 'Embedded', 67, 28, 20, { w: 620, align: 'center', fill: '#fff' }); } }));
    const spill = st.halo({ size: 3.6, color: '#2fe08e' }), finger = hand(s);
    return (t, wave) => {
      const press = clamp(1 - Math.abs(t - TAP) / 0.16);
      s.put(p, { y: 0.01 * wave(1), rx: -0.03, ry: 0.01 * wave(1, 1) });
      const o = lerp(0.75, 0.4, prog(t, 3.9, 5, E.move)) + 0.35 * off(t); p.open(o, { go: -0.05 * press });
      DOCS.forEach((_, i) => {
        const m = p.part[`d${i}`], k = spring(t, ROW[i], 1.0, 0.24) * (1 - prog(t, BACK + (2 - i) * 0.12, BACK + 0.4 + (2 - i) * 0.12, E.move)); hinge(m, k);
        const c = chips[i]; c.position.set(0.44, 0, 0.026); c.rotation.x = 0; turn(c, t, DONE[i], 1, 0.12);
      });
      spill.position.set(0, -0.35, -0.7); spill.set(0.5 * prog(t, DONE[0], DONE[2] + 0.3) * (1 - off(t)));
      finger(p, t, [[1.15, 330, 330, 0.3], [TAP, 330, 256, 0.26]], [TAP], 2.7);
    };
  },
});
