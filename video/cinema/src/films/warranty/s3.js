/**
 * Manual assign, 8 s. Three orders float beside the form. You pick one, not a bot: the tapped order leaves the shelf, swings across and seats itself
 * in the empty Order reference slot. Only then does the coverage bar run from the purchase date to the expiry date.
 */
import { film, show, tapAt, tag } from '../../kit';
import { silk, field, label, box, text, VIOLET, BODY, OK, clamp, lerp, prog, E } from '../../studio';

const TAP = 1.95, SEAT = 2.95, RUN = 3.35, BACK = 6.85, K1 = 0.0025, W = 520, H = 620;
const SHELF = [['#1067', '21 Sept 2026'], ['#1066', '20 Sept 2026'], ['#1065', '19 Sept 2026']];
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 5.0, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: -0.24, pitch: 0.08, dist: 4.5, at: [0, 0, 0], open: 0.022, roll: -0.01 }],
    [0.5, { yaw: 0.3, pitch: 0.06, dist: 3.3, at: [0.28, 0.02, 0.15], open: 0.034, roll: 0.02 }, 1.5],
    [2.2, { yaw: -0.34, pitch: 0.1, dist: 3.15, at: [-0.26, -0.2, 0.1], open: 0.034, roll: -0.025 }, 1.7],
    [5.2, { yaw: -0.24, pitch: 0.08, dist: 4.5, at: [0, 0, 0], open: 0.022, roll: -0.01 }, 1.9],
  ],
  build(s) {
    const { art } = s, st = s.studio, keep = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move), run = (t) => prog(t, RUN, RUN + 1.0, E.move) * keep(t);
    const p = st.panel({ w: W, h: H, r: 38, k: K1, base: (c) => {
      text(c, 'Customer & order', 34, 62, 31, { w: 650, track: -0.035 }); label(c, 'Customer name', 34, 108, 21); label(c, 'Order reference', 34, 234, 21); text(c, 'Coverage period', 34, 402, 31, { w: 650, track: -0.035 });
    }, parts: {
      name: { x: 34, y: 122, w: 452, h: 72, r: 18, z: 0.08, draw: (c) => { field(c, 452, 72); text(c, 'Priya Sharma', 22, 46, 26, { w: 540 }); } },
      slot: { x: 34, y: 248, w: 452, h: 96, r: 22, z: 0.05, draw: (c) => { box(c, 0, 0, 452, 96, 0, '#f6f2fe'); c.strokeStyle = VIOLET; c.lineWidth = 3; c.setLineDash([11, 9]); c.beginPath(); c.roundRect(3, 3, 446, 90, 20); c.stroke(); c.setLineDash([]); text(c, 'Pick the order', 226, 58, 25, { w: 560, align: 'center', fill: '#8c66d6' }); } },
      cover: { x: 34, y: 424, w: 452, h: 164, r: 24, z: 0.1, draw: (c, t) => {
        const k = run(t); box(c, 0, 0, 452, 164, 0, '#f4faf6'); tag(c, '12 months', 24, 20, { size: 21, bg: k > 0.5 ? '#d3f5e1' : '#eceaf0', fg: k > 0.5 ? '#0c7a45' : '#77727f' });
        box(c, 24, 82, 404, 16, 8, '#e0e8e3'); if (k > 0.01) { box(c, 24, 82, Math.max(16, 404 * k), 16, 8, '#16a45c'); c.beginPath(); c.arc(24 + 396 * k, 90, 14, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#16a45c'; c.lineWidth = 6; c.stroke(); }
        c.globalAlpha = clamp(k * 5); text(c, '20 Sept 2026', 24, 138, 23, { w: 560 }); c.globalAlpha = clamp(k * 5 - 4); text(c, '20 Sept 2027', 428, 138, 23, { w: 620, align: 'right', fill: '#0c7a45' }); c.globalAlpha = 1;
      } },
    } });
    const orders = SHELF.map(([id, day], i) => st.piece({ w: 452, h: 96, r: 22, k: K1, d: 0.036, res: 3, draw: (c, t) => {
      const on = i === 1 ? prog(t, TAP, TAP + 0.2) * keep(t) : 0; field(c, 452, 96, { r: 22, on, color: OK });
      c.drawImage(art.shopify, 22, 28, 38, 42); text(c, id, 78, 60, 34, { w: 650, track: -0.035 }); text(c, day, 428, 58, 22, { fill: BODY, align: 'right' });
    } }));
    const spill = st.halo({ size: 3.4, color: '#2fe594' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const px = -0.45, press = tapAt(t, TAP), go = prog(t, TAP + 0.2, SEAT, E.move) - prog(t, BACK, BACK + 0.95, E.move), hit = Math.exp(-Math.max(0, t - SEAT) * 8) * (t > SEAT ? 1 : 0);
      s.put(p, { x: px, ry: 0.05 + 0.01 * wave(1), z: -0.02 * hit }); p.open(0.6);
      const sx = px + p.part.slot.position.x, sy = p.part.slot.position.y;
      orders.forEach((o, i) => {
        const X = 0.84 + 0.03 * (i - 1), Y = 0.34 - i * 0.34, Z = i === 1 ? 0.18 : 0.12, dim = i !== 1 ? go : 0;
        if (i === 1) s.put(o, { x: lerp(X, sx, go), y: lerp(Y, sy, go) + 0.1 * Math.sin(go * Math.PI), z: lerp(Z, 0.1, go) + 0.55 * Math.sin(go * Math.PI) - 0.03 * press - 0.02 * hit, ry: lerp(-0.12, 0.05, go) - 0.75 * Math.sin(go * Math.PI), rz: 0.1 * Math.sin(go * Math.PI), s: lerp(1, 0.985, go) });
        else s.put(o, { x: X + 0.12 * dim, y: Y + 0.008 * wave(2, i), z: Z - 0.45 * dim, ry: -0.12, s: 1 });
      });
      spill.position.set(-0.4, -0.3, -0.5); spill.set(0.45 * run(t));
      const seen = clamp(show(t, 1.15, 2.4, { bounce: 0, dur: 0.7 }));
      f.set(0.98 + (1 - seen) * 0.35, -0.03 - (1 - seen) * 0.4, 0.23, press, seen);
    };
  },
});
