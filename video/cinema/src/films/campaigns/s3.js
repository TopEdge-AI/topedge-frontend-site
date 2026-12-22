/**
 * Performance, 8 s. One row of the campaigns table opens like a drawer. Inside: the last Shopify order this campaign earned.
 * #1042 drops in, its ₹2,419 goes up into Revenue, 45,811 becomes 48,230, and the Meta fee sits beside it.
 */
import { film, show, tapAt, image, inr } from '../../kit';
import { silk, text, icon, box, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { rim, tick, LILAC, DEEP, GREENBG, GREENFG } from '../journeys/parts.mjs';

const K = 0.0028, TAP = 0.95, DROP = 2.0, FLY = 3.15, ADD = 3.75, FEE = 4.6, BACK = 6.75;
export default film({
  tone: 'amber', dur: 8, start: 0.1, still: 5.7, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.14, dist: 3.75, at: [0, 0, 0], open: 0.024, roll: 0.02 }],
    [0.8, { yaw: 0.1, pitch: 0.1, dist: 3.5, at: [0, -0.02, 0], open: 0.028 }, 1.2],
    [2.0, { yaw: -0.3, pitch: 0.12, dist: 3.2, at: [0, -0.1, 0.1], open: 0.034, roll: -0.025 }, 1.5],
    [3.7, { yaw: 0.14, pitch: 0.07, dist: 3.25, at: [0, 0.02, 0.1], open: 0.026, roll: 0.01 }, 1.6],
    [6.4, { yaw: 0.26, pitch: 0.14, dist: 3.75, at: [0, 0, 0], open: 0.024, roll: 0.02 }, 1.5],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => prog(t, BACK, BACK + 0.75, E.move), W = 540;
    const open = (t) => prog(t, TAP + 0.05, TAP + 0.95, E.move) * (1 - home(t)), sum = (t) => prog(t, ADD, ADD + 0.7) * (1 - home(t));
    const row = (name, sub, status, fg, bg) => (c, t) => { c.drawImage(art.whatsapp, 22, 26, 54, 54); text(c, name, 94, 51, 27, { w: 640, track: -0.03 }); text(c, sub, 94, 81, 21, { fill: '#6d6878' }); c.font = '600 20px Geist'; const w = c.measureText(status).width + 52; box(c, W - 22 - w, 32, w, 44, 22, bg); c.beginPath(); c.arc(W - w - 1, 54, 5, 0, 7); c.fillStyle = fg; c.fill(); text(c, status, W - 40, 61, 20, { w: 600, align: 'right', fill: fg }); };
    const top = st.piece({ w: W, h: 108, r: 28, k: K, d: 0.04, res: 2.8, draw: (c, t) => { rim(c, W, 108, 28, open(t)); row('Diwali flash sale', '4,820 sent', 'Completed', GREENFG, GREENBG)(c, t); } });
    const next = st.piece({ w: W, h: 108, r: 28, k: K, d: 0.04, res: 2.8, draw: (c, t) => { rim(c, W, 108, 28); row('Cart recovery nudge (Oct)', '1,200 sent', 'Sending', DEEP, LILAC)(c, t); } });
    const last = st.piece({ w: W, h: 108, r: 28, k: K, d: 0.04, res: 2.8, draw: (c, t) => { rim(c, W, 108, 28); row('New arrivals: festive kurtas', '2 Nov, 4:00 PM', 'Scheduled', DEEP, LILAC)(c, t); } });
    const drawer = st.piece({ w: W - 24, h: 344, r: 30, k: K, d: 0.034, res: 2.8, bg: '#f7f5fa', draw: (c, t) => {
      text(c, 'Attributed orders', 26, 206, 23, { w: 560, fill: '#6d6878' }); c.setLineDash([9, 8]); c.strokeStyle = '#d3c9e4'; c.lineWidth = 2.4; c.beginPath(); c.roundRect(24, 222, W - 72, 98, 24); c.stroke(); c.setLineDash([]);
    } });
    const cell = (label, draw, w) => st.piece({ w, h: 142, r: 26, k: K, d: 0.026, res: 3, parent: drawer, draw: (c, t) => { draw(c, t, w); text(c, label, 22, 42, 23, { w: 540, fill: '#6d6878' }); } });
    const rev = cell('Revenue', (c, t, w) => { const k = sum(t), hit = prog(t, ADD, ADD + 0.2) * (1 - prog(t, ADD + 1.6, ADD + 2.2)); if (k > 0) { c.globalAlpha = k; box(c, 0, 0, w, 142, 0, '#eefaf3'); c.globalAlpha = 1; } rim(c, w, 142, 26, hit, OK); text(c, inr(45811 + 2419 * k), 20, 108, 54, { w: 660, track: -0.05, fill: k > 0.3 ? GREENFG : '#0b0a10' }); }, 274);
    const fee = cell('Meta fees', (c, t, w) => { rim(c, w, 142, 26, prog(t, FEE, FEE + 0.3) * (1 - prog(t, 5.8, 6.4)), '#f0a126'); text(c, '₹4,241', 20, 104, 40, { w: 650, track: -0.045, fill: '#8a5200' }); }, 180);
    const D = [(516 / 2) * K, 172 * K]; rev.position.set(-D[0] + (24 + 137) * K, D[1] - 93 * K, 0.034); fee.position.set(-D[0] + (312 + 90) * K, D[1] - 93 * K, 0.034);
    const order = st.piece({ w: 468, h: 98, r: 24, k: K, d: 0.03, res: 3, draw: (c, t) => { rim(c, 468, 98, 24, prog(t, DROP + 0.7, DROP + 1) * (1 - prog(t, ADD, ADD + 0.6)), OK); c.drawImage(art.shopify, 18, 27, 43, 43); image(c, art.photo, 74, 13, 72, 72, 16, 0.25); text(c, '#1042', 162, 46, 26, { w: 650, track: -0.03 }); text(c, 'Sky Linen Shirt', 162, 76, 21, { fill: '#6d6878' }); text(c, '₹2,419', 446, 60, 31, { w: 650, align: 'right', track: -0.035 }); } });
    const coin = st.piece({ w: 190, h: 70, r: 35, k: K, d: 0.034, res: 3, bg: '#16a45c', draw: (c) => { text(c, '+₹2,419', 95, 47, 33, { w: 650, align: 'center', fill: '#fff', track: -0.035 }); } });
    const spill = st.halo({ size: 3.6, color: '#28e88c' }), f = s.finger({ size: 0.12 });
    return (t, wave) => {
      const o = open(t), g = home(t), press = tapAt(t, TAP), y0 = lerp(0.36, 0.52, o) + 0.005 * wave(1), HH = 108 * K;
      s.put(top, { y: y0, z: 0.08 - 0.03 * press });
      const dh = 344 * K; s.put(drawer, { y: y0 - HH / 2 - lerp(-dh / 2 + 0.02, dh / 2 + 0.014, o), z: lerp(-0.12, 0.05, o), s: o > 0.01 ? 1 : 0 });
      const n = y0 - 0.36 - (dh + 0.05) * o; s.put(next, { y: n, z: 0.08 - 0.1 * o }); s.put(last, { y: n - 0.36, z: 0.08 - 0.1 * o });
      const slotY = drawer.position.y + D[1] - 271 * K, d = spring(t, DROP, 1.0, 0.12), out = prog(t, BACK - 0.05, BACK + 0.4, E.exit);
      s.put(order, { x: lerp(0.3, 0, d) + 1.9 * out, y: lerp(slotY + 1.2, slotY, d), z: lerp(0.7, 0.09, d), rx: -0.5 * (1 - clamp(d)), rz: 0.12 * (1 - d), ry: 0.6 * out, s: t > DROP && out < 0.99 ? 1 : 0 });
      const k = prog(t, FLY, ADD + 0.05, E.move), a = [0.52, slotY, 0.16], b = [rev.position.x, drawer.position.y + rev.position.y - 0.05, 0.16];
      s.put(coin, { x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k) + 0.1 * Math.sin(k * Math.PI), z: 0.14 + 0.3 * Math.sin(k * Math.PI), rz: 0.08 * Math.sin(k * Math.PI), s: t > FLY - 0.25 && k < 0.99 ? prog(t, FLY - 0.25, FLY) * lerp(1, 0.7, prog(k, 0.7, 1)) : 0 });
      rev.position.z = 0.034 + 0.09 * prog(t, ADD, ADD + 0.4) * (1 - prog(t, 6, 6.7)); fee.position.z = 0.034 + 0.08 * prog(t, FEE, FEE + 0.4) * (1 - prog(t, 6, 6.7));
      spill.position.set(-0.2, 0.2, -0.75); spill.set(0.7 * sum(t));
      const seen = show(t, 0.3, 1.6, { bounce: 0, dur: 0.55 }); f.set(0.18 + (1 - clamp(seen)) * 0.35, y0 - 0.03 - (1 - clamp(seen)) * 0.3, 0.12, press, clamp(seen));
    };
  },
});
