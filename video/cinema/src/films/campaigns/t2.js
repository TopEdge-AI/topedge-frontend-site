/**
 * Lead score, 8 s. The send list. Priya sits last. Three real signals fall into her row one after another,
 * viewed, added to cart, bought before. Each one fills her score and lifts her past somebody. She is first in line.
 */
import { film, image } from '../../kit';
import { silk, text, icon, box, MUTE, OK, VIOLET, clamp, lerp, prog, spring, E } from '../../studio';
import { rim, tick, LILAC, DEEP } from '../journeys/parts.mjs';

const K = 0.0029, AT = [0.9, 2.35, 3.8], BACK = 6.75, W = 510, H = 122;
const SIG = [['eye', 'Viewed Sky Linen Shirt'], ['shopping-cart', 'Added to cart'], ['package-check', 'Bought before']];
export default film({
  tone: 'violet', dur: 8, start: 0.2, still: 5.6, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: -0.28, pitch: 0.12, dist: 4.1, at: [0, -0.02, 0], open: 0.026, roll: -0.02 }],
    [0.7, { yaw: 0.16, pitch: 0.08, dist: 3.9, at: [0, -0.06, 0.05], open: 0.03, roll: 0.01 }, 1.9],
    [2.9, { yaw: 0.28, pitch: 0.05, dist: 3.9, at: [0, 0.0, 0.05], open: 0.03, roll: 0.02 }, 1.8],
    [4.7, { yaw: -0.1, pitch: 0.06, dist: 3.8, at: [0, 0.07, 0.05], open: 0.026 }, 1.5],
    [6.6, { yaw: -0.28, pitch: 0.12, dist: 4.1, at: [0, -0.02, 0], open: 0.026, roll: -0.02 }, 1.3],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => prog(t, BACK, BACK + 0.8, E.move);
    const p = st.panel({ w: 570, h: 590, r: 40, k: K, d: 0.05, base: (c) => { text(c, 'Send order', 32, 60, 32, { w: 650, track: -0.035 }); text(c, 'Lead score', 538, 59, 23, { align: 'right', fill: MUTE }); }, parts: {} });
    const gauge = (c, x, y, v, color) => { for (let i = 0; i < 5; i++) { const h = 22 + i * 9; box(c, x + i * 20, y - h, 14, h, 5, '#e6e1ee'); const k = clamp(v - i); if (k > 0) box(c, x + i * 20, y - h * k, 14, h * k, 5, color); } };
    const row = (me, name, sub, score) => st.piece({ w: W, h: H, r: 30, k: K, d: 0.028, res: 2.8, draw: (c, t) => {
      const v = me ? 1 + AT.reduce((a, x, i) => a + [1.4, 1.3, 1.3][i] * prog(t, x + 0.6, x + 1.1), 0) * (1 - home(t)) : score, glow = me ? AT.reduce((a, x) => Math.max(a, prog(t, x + 0.45, x + 0.65) * (1 - prog(t, x + 1.0, x + 1.5))), 0) : 0, top = me ? prog(t, 4.9, 5.2) * (1 - home(t)) : 0;
      rim(c, W, H, 30, Math.max(glow, top), top > 0.5 ? OK : VIOLET);
      if (me) image(c, art.priya, 18, 22, 78, 78, 39, 0.4); else { c.beginPath(); c.arc(57, 61, 39, 0, 7); c.fillStyle = '#efecf4'; c.fill(); icon(c, 'user', 39, 42, 36, '#a19aae', 1.9); }
      text(c, name, 114, 57, me ? 29 : 25, { w: me ? 650 : 540, track: -0.03, fill: me ? '#0b0a10' : '#4a4554' });
      const n = AT.filter((x) => t > x + 0.55).length, label = me ? (top > 0.5 ? 'First to receive it' : home(t) > 0.5 || !n ? 'New contact' : SIG[n - 1][1].replace(' Sky Linen Shirt', ' a shirt')) : sub; text(c, label, 114, 89, 22, { fill: top > 0.5 ? '#0c7a45' : '#6d6878', w: top > 0.5 ? 600 : 400 });
      gauge(c, 392, 92, v, me ? (top > 0.5 ? '#16a45c' : '#7430e8') : '#b7a9d6');
    } });
    const rows = [row(0, '+91 98••• ••264', 'Checkout started', 4), row(0, '+91 98••• ••183', 'Opened a message', 3), row(0, '+91 98••• ••021', 'Browsed once', 2), row(1, 'Priya Sharma')];
    const chips = SIG.map(([ic, name], i) => { const w = [386, 268, 282][i]; return st.piece({ w, h: 82, r: 41, k: K, d: 0.034, res: 3, bg: '#7430e8', draw: (c) => { const g = c.createLinearGradient(0, 0, 0, 82); g.addColorStop(0, '#9560ff'); g.addColorStop(1, '#6421d8'); c.fillStyle = g; c.fillRect(0, 0, w, 82); icon(c, ic, 28, 25, 32, '#fff', 2.2); text(c, name, 74, 51, 26, { w: 620, fill: '#fff', track: -0.025 }); } }); });
    const spill = st.halo({ size: 3.2, color: '#22e08a' });
    return (t, wave) => {
      s.put(p, { y: 0.005 * wave(1), z: -0.03 }); const g = home(t);
      const seatY = (n) => (295 - 88 - H / 2 - n * 131) * K * 0.93 + 0.02;
      // she starts on seat 3 of four visible rows and passes one row per signal
      const past = AT.map((x) => spring(t, x + 0.75, 0.95, 0.1) * (1 - g)), up = past[0] + past[1] + past[2], hopz = AT.reduce((a, x) => a + Math.sin(prog(t, x + 0.6, x + 1.45, E.linear) * Math.PI), 0) + Math.sin(g * Math.PI);
      rows.forEach((r, i) => { const me = i === 3, seat = me ? 3 - up : i + past[2 - i]; s.put(r, { y: seatY(seat) + p.position.y, z: 0.03 + (me ? 0.26 * hopz + 0.04 : 0), rx: me ? -0.1 * hopz : 0, s: 0.95 * (1 + (me ? 0.035 * hopz : 0)) }); });
      const me = rows[3].position;
      chips.forEach((c, i) => { const k = spring(t, AT[i] - 0.55, 0.75, 0.1), into = prog(t, AT[i] + 0.2, AT[i] + 0.65, E.exit); s.put(c, { x: lerp(1.6, 0.12, k) + 0.28 * into, y: me.y + lerp(0.34, 0.0, into) + (1 - clamp(k)) * 0.3, z: lerp(0.62, 0.12, into), ry: -0.8 * (1 - clamp(k)), rz: -0.04 * (1 - into), s: t > AT[i] - 0.55 && into < 0.99 ? lerp(1, 0.22, into) : 0 }); });
      spill.position.set(0, 0.5, -0.75); spill.set(0.7 * prog(t, 4.9, 5.4) * (1 - g));
    };
  },
});
