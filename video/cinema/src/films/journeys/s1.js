/**
 * Abandoned carts, 8 s, on the real table. "Cart value" is tapped and the rows re-order: the biggest cart climbs to the top.
 * It comes forward, its three messages go out one by one, the badge turns from Abandoned to Purchased and the rupees land in "Recovered".
 */
import { film, show, tapAt, inr, image } from '../../kit';
import { silk, text, icon, box, INK, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { rim, tick, okBack, front, turn, hop, LILAC, DEEP, GREENFG } from './parts.mjs';

const K = 0.0029, W = 520, H = 112, TAP = 1.0, SORT = 1.2, OUT = 2.35, PAID = 4.75, BACK = 6.9;
// product, icon, value, seat before and after the sort
const ROWS = [['Kolhapuri Leather', 'footprints', 899, 0, 2], ['Handblock Cotton', 'shirt', 1499, 1, 1], ['Sky Linen Shirt', '', 2419, 2, 0]];
export default film({
  tone: 'violet', dur: 8, start: 0.1, still: 5.7, bloom: 1, fov: 24, room: silk('indigo'),
  cam: [
    [0, { yaw: 0.28, pitch: 0.1, dist: 3.95, at: [0, 0, 0], open: 0.024, roll: 0.015 }],
    [0.9, { yaw: 0.1, pitch: 0.1, dist: 3.6, at: [0, 0.02, 0.05], open: 0.028 }, 1.5],
    [2.4, { yaw: -0.26, pitch: 0.06, dist: 3.1, at: [0, 0.16, 0.35], open: 0.036, roll: -0.02 }, 1.7],
    [4.9, { yaw: -0.08, pitch: 0.08, dist: 3.45, at: [0, 0.1, 0.1], open: 0.024 }, 1.5],
    [6.8, { yaw: 0.28, pitch: 0.1, dist: 3.95, at: [0, 0, 0], open: 0.024, roll: 0.015 }, 1.2],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => prog(t, BACK, BACK + 0.75, E.move);
    const paid = (t) => prog(t, PAID + 0.35, PAID + 1.2) * (1 - home(t));
    const p = st.panel({ w: 580, h: 528, r: 40, k: K, d: 0.05, base: (c) => {
      text(c, 'Abandoned carts', 32, 58, 31, { w: 650, track: -0.035 });
      c.fillStyle = HAIR; c.fillRect(0, 144, 580, 2);
    }, parts: {
      sort: { x: 32, y: 80, w: 196, h: 48, r: 24, z: 0.14, d: 0.024, draw: (c, t) => { const on = prog(t, TAP, TAP + 0.2) * (1 - home(t)); box(c, 0, 0, 196, 48, 0, on > 0.5 ? LILAC : '#fff'); rim(c, 196, 48, 24, on); text(c, 'Cart value', 24, 32, 22, { w: 600, fill: on > 0.5 ? DEEP : INK }); icon(c, on > 0.5 ? 'arrow-down' : 'chevrons-up-down', 150, 13, 22, on > 0.5 ? DEEP : MUTE, 2.4); } },
      sum: { x: 334, y: 24, w: 216, h: 104, r: 24, z: 0.2, d: 0.03, draw: (c, t) => { const v = paid(t); box(c, 0, 0, 216, 104, 0, v > 0.02 ? '#effaf3' : '#faf8ff'); rim(c, 216, 104, 24, v, OK); text(c, 'Recovered', 24, 36, 21, { w: 550, fill: '#6d6878' }); text(c, inr(2419 * v), 24, 84, 44, { w: 640, track: -0.04, fill: v > 0.02 ? GREENFG : INK }); } },
    } });
    const rows = ROWS.map(([name, ic, val], i) => {
      const me = i === 2, g = st.piece({ w: W, h: H, r: 24, k: K, d: 0.022, res: 2.6, draw: (c, t) => {
        rim(c, W, H, 24, me ? prog(t, OUT, OUT + 0.4) * (1 - home(t)) : 0, t > PAID ? OK : '#7c3aed');
        if (me) image(c, art.photo, 16, 14, 84, 84, 18, 0.25); else { box(c, 16, 14, 84, 84, 18, ['#fff3d8', '#e3ecfd'][i]); icon(c, ic, 40, 38, 36, ['#a9722f', '#3b67c4'][i], 1.9); }
        text(c, name, 118, 44, 26.5, { w: 640, track: -0.03 }); text(c, inr(val), W - 24, 68, 36, { w: 650, align: 'right', track: -0.035 });
      } });
      const b = st.piece({ w: 148, h: 46, r: 23, k: K, d: 0.024, bg: '#fff1d8', parent: g, draw: front('Abandoned', 148, 46, 19.5, '#8a5200', '#e08a12'), back: okBack('Purchased', 148, 46, 19.5) });
      b.position.set((118 + 74 - W / 2) * K, (H / 2 - 77) * K, 0.026); g.userData.badge = b; return g;
    });
    const msg = ['25m', '4h', '36h'].map((when, i) => st.piece({ w: 172, h: 80, r: 26, k: K, d: 0.026, draw: (c, t) => { const k = prog(t, OUT + 1.1 + i * 0.4, OUT + 1.45 + i * 0.4); rim(c, 172, 80, 26, k, '#25b06a'); c.drawImage(art.whatsapp, 16, 18, 44, 44); text(c, when, 68, 49, 25, { w: 640, track: -0.03 }); tick(c, 137, 33, 19, k, OK, 4.5); } }));
    const spill = st.halo({ size: 3.4, color: '#22e08a' }), f = s.finger({ size: 0.12 });
    return (t, wave) => {
      const g = home(t), out = prog(t, OUT, OUT + 0.9, E.move) * (1 - prog(t, PAID + 1.3, PAID + 2.1, E.move)), press = tapAt(t, TAP);
      s.put(p, { y: 0.005 * wave(1) }); p.open(0.35, { sort: -0.02 * press, sum: 0.12 * paid(t) });
      const back = -0.22 * out; p.position.z = back;
      rows.forEach((r, i) => {
        const [, , , a, b] = ROWS[i], k = spring(t, SORT + i * 0.05, 0.95, 0.12) * (1 - g), seat = lerp(a, b, k), mid = Math.sin(clamp(k) * Math.PI), me = i === 2;
        const y = (264 - 160 - H / 2 - seat * 120) * K, z = 0.045 + back + mid * (me ? 0.28 : 0.03 * i) + (me ? 0.5 * out : 0);
        s.put(r, { x: 0, y: y + (me ? 0.06 : -0.31) * out, z, rx: me ? -0.16 * mid : 0 });
        if (me) { r.userData.badge.position.z = 0.026; turn(r.userData.badge, spring(t, PAID, 0.85, 0.22) * (1 - g), hop(t, PAID), 0.14); }
      });
      const me = rows[2].position;
      msg.forEach((m, i) => { const k = spring(t, OUT + 0.65 + i * 0.4, 0.9, 0.16) * (1 - prog(t, PAID + 1.05 + i * 0.07, PAID + 1.6 + i * 0.07, E.move)); s.put(m, { x: (i - 1) * 0.512, y: me.y - lerp(0.02, 0.3, k), z: me.z - 0.04 + 0.05 * clamp(k), rx: -0.9 * (1 - clamp(k)), s: k > 0.01 ? lerp(0.8, 1, clamp(k)) : 0 }); });
      spill.position.set(0.1, 0.2, -0.75); spill.set(0.7 * prog(t, PAID + 0.1, PAID + 0.6) * (1 - g));
      const seen = show(t, 0.3, 1.65, { bounce: 0, dur: 0.55 }), at = p.at(150, 108);
      f.set(at[0] + (1 - clamp(seen)) * 0.35, at[1] - 0.02 - (1 - clamp(seen)) * 0.3, 0.13, press, clamp(seen));
    };
  },
});
