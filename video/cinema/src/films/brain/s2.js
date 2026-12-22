/**
 * The answer comes out of the page, 8 s. A shopper asks. The store's documents pass by in front of the question until the
 * right one stops. One sentence lights up, peels off the policy, turns over and lands under the question as the reply.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, image, tag, INK, VIOLET, BODY, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from './base.mjs';
import { badge, ticks, lines, PI, WA } from './parts.mjs';

const LOOK = 0.75, STEP = 0.78, READ = 2.95, PEEL = 3.85, LAND = 4.8, BACK = 6.85, K = 0.0027, W = 640, H = 330, SX = 34, SY = 226, SW = 480, SH = 66;
const DOCS = [['ruler', 'Size guide', 'M fits chest 38 to 40 inches.', 'Between sizes? Take the larger one.'], ['truck', 'Shipping and COD', 'Cash on delivery is available.', 'Orders ship from Pune.'], ['undo-2', 'Returns policy', 'Exchanges within 7 days of delivery', 'for unused items with tags.']];
export default film({
  tone: 'violet', dur: 8, start: 3.65, still: 3.65, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: 0.1, pitch: 0.03, dist: 3.5, at: [0, -0.18, 0.2], open: 0.022, roll: 0 }],
    [0.6, { yaw: 0.36, pitch: 0.12, dist: 4.3, at: [0, 0.06, 0], open: 0.024, roll: 0.02 }, 1.3],
    [2.35, { yaw: -0.16, pitch: 0.05, dist: 3.1, at: [0, 0.2, 0.1], open: 0.03, roll: -0.01 }, 1.2],
    [4.1, { yaw: 0.1, pitch: 0.03, dist: 3.5, at: [0, -0.18, 0.2], open: 0.022, roll: 0 }, 1.4],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const docs = DOCS.map(([ic, a, b, d], i) => {
      const g = st.piece({ w: W, h: H, r: 34, k: K, d: 0.034, res: 2.8, draw: (c) => {
        badge(c, ic, 34, 30, 64); text(c, a, 118, 74, 33, { w: 650, track: -0.035 }); tag(c, 'Active', W - 32, 42, { size: 20, align: 'right', bg: '#e0f6ea', fg: '#0c7a45', dot: OK });
        text(c, b, 50, 154, 29, { fill: BODY }); text(c, d, 50, 197, 29, { fill: BODY });
        if (i === 2) { c.globalAlpha = 0.3; text(c, 'Sale items are exchange-only.', 50, 270, 29, { fill: BODY }); c.globalAlpha = 1; }
      } });
      st.shade({ w: W * K, h: H * K, r: 0.08, soft: 0.2, o: 0.3, parent: g }); return g;
    });
    const strip = st.piece({ w: SW, h: SH, r: 20, k: K, d: 0.022, res: 3, bg: '#ffffff', draw: (c, t) => {
      const k = prog(t, READ, READ + 0.7, E.move) * (t < BACK ? 1 : 0); c.fillStyle = '#e4d6ff'; c.beginPath(); c.roundRect(4, 5, (SW - 8) * k, SH - 10, 16); c.fill(); text(c, 'Sale items are exchange-only.', 16, 44, 29, { w: 550, fill: k > 0.6 ? '#5a1cc9' : BODY });
    }, back: (c) => { c.fillStyle = WA; c.fillRect(0, 0, SW, SH); text(c, 'Sale items are exchange-only.', 18, 43, 28, { w: 450, track: -0.02 }); ticks(c, SW - 36, 46); } });
    const ask = st.piece({ w: 480, h: 96, r: 30, k: K, d: 0.034, res: 3, draw: (c) => { image(c, art.priya, 16, 18, 60, 60, 30, 0.4); text(c, 'Can I return a sale item?', 92, 59, 30, { w: 520, track: -0.03 }); } });
    st.shade({ w: 480 * K, h: 96 * K, r: 0.08, soft: 0.16, o: 0.35, parent: ask }); const sh = st.shade({ w: SW * K, h: SH * K, r: 0.05, soft: 0.13, o: 0, parent: strip });
    const from = st.piece({ w: 236, h: 48, r: 24, k: K * 0.9, d: 0.02, res: 3, draw: (c) => { icon(c, 'undo-2', 20, 13, 22, VIOLET, 2.4); text(c, 'From Returns policy', 50, 31, 19.5, { w: 550, fill: '#5d5868' }); } });
    const spill = st.halo({ size: 3.4, color: '#c9a2ff' });
    return (t, wave) => {
      const end = prog(t, BACK, BACK + 0.8, E.move), look = spring(t, LOOK - 0.3, 1.1, 0.06) * (1 - end);
      const settle = prog(t, PEEL + 0.1, LAND + 0.2, E.move) * (1 - end);
      // question: centre stage, then steps down to make room for the documents, then rises for the reply
      s.put(ask, { x: lerp(-0.02, lerp(-0.12, -0.2, settle), look), y: lerp(-0.12, lerp(-0.62, -0.24, settle), look) + 0.006 * wave(1), z: lerp(0.35, 0.45, look), ry: 0.05 * look });
      docs.forEach((d, i) => {
        const at = LOOK + i * STEP, inn = spring(t, at - 0.35, 0.8, i === 2 ? 0.12 : 0.02), out = i < 2 ? prog(t, at + 0.52, at + 1.0, E.move) : 0;
        const x = lerp(2.6, 0, inn) - 2.9 * out, up = i === 2 ? settle : 0, leave = i === 2 ? end : 0;
        s.put(d, { x: x * 1.05, y: 0.24 + 0.1 * up + 1.5 * leave, z: lerp(0.05, -0.32, up) - i * 0.02, ry: -0.5 * (1 - clamp(inn)) - 0.45 * out, rx: -0.02, s: t > at - 0.35 && out < 1 && leave < 1 ? 1 : 0 });
      });
      const d = docs[2], pk = prog(t, PEEL, LAND, E.move), kk = 0.12 * Math.sin(prog(t, READ, READ + 0.8, E.linear) * PI);
      const hx = d.position.x + (SX + SW / 2 - W / 2) * K, hy = d.position.y + (H / 2 - SY - SH / 2) * K, hz = d.position.z + 0.035;
      const arc = Math.sin(pk * PI), gone = prog(t, BACK, BACK + 0.45, E.move);
      s.put(strip, { x: lerp(hx, 0.16, pk) + 2.4 * gone, y: lerp(hy, -0.55, pk) - 0.0 * arc, z: lerp(hz, 0.42, pk) + 0.28 * arc, rx: PI * spring(t, PEEL + 0.2, 0.95, 0.12), ry: d.rotation.y * (1 - pk) + 0.5 * gone, s: d.visible && gone < 1 ? 1 + 0.12 * pk + 0.02 * kk : 0 });
      sh.set(0); 
      const src = spring(t, LAND + 0.15, 0.8, 0.15); s.put(from, { x: 0.52 + 2.4 * gone, y: -0.74 - 0.05 * (1 - src), z: 0.36, rx: -1.3 * (1 - clamp(src)), s: t > LAND + 0.15 && gone < 1 ? 1 : 0 });
      spill.position.set(0, 0.1, -0.6); spill.set(0.4 * prog(t, READ, READ + 0.7) * (1 - end));
    };
  },
});
