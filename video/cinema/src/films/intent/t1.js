/**
 * Training phrases, 7.5 s, on the real Edit intent screen. Green WhatsApp bubbles in shoppers' own words, Hinglish too,
 * fly in one by one, turn over and press into the empty slots as training phrases. Five in, the intent goes Active.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../brain/base.mjs';
import { badge, tick, ticks, WA, PI } from '../brain/parts.mjs';

const SAY = ['Where is my order?', 'Order kab aayega?', 'Mera order kaha hai?', 'Track my shipment', 'Bhaiya, order kab aayega?'];
const AT = [1.2, 1.98, 2.66, 3.24, 3.8], FULL = 4.5, BACK = 6.45, W = 560, H = 640, K = 0.00262, RW = W - 68, RH = 78;
export default film({
  tone: 'rose', dur: 7.5, start: 0.98, still: 5.5, bloom: 1, fov: 24, room: silk('rose'),
  cam: [
    [0, { yaw: 0.36, pitch: 0.16, dist: 3.9, at: [0, 0.22, 0.1], open: 0.026, roll: 0.03 }],
    [1.6, { yaw: 0.16, pitch: -0.06, dist: 3.7, at: [0, -0.14, 0.1], open: 0.028, roll: -0.01 }, 2.8],
    [4.1, { yaw: -0.2, pitch: 0.04, dist: 4.4, at: [0, 0, 0], open: 0.018 }, 1.4],
    [6.0, { yaw: 0.36, pitch: 0.16, dist: 3.9, at: [0, 0.22, 0.1], open: 0.026, roll: 0.03 }, 1.5],
  ],
  build(s) {
    const st = s.studio, off = (t) => prog(t, BACK, BACK + 0.4, E.move), done = (t) => prog(t, FULL, FULL + 0.3) * (1 - off(t));
    const count = (t) => (t > BACK + 0.25 ? 0 : AT.filter((a) => t > a + 0.5).length);
    const p = st.panel({ w: W, h: H, r: 40, k: K, d: 0.055, base: (c, t) => {
      badge(c, 'package', 34, 30, 66); text(c, 'Track My Order', 118, 60, 31, { w: 650, track: -0.035 }); text(c, 'Edit intent', 118, 89, 20, { fill: MUTE });
      text(c, 'Training phrases', 36, 146, 24, { w: 600, track: -0.02 }); text(c, `${count(t)}`, W - 38, 148, 32, { w: 680, fill: VIOLET, align: 'right' });
      SAY.forEach((_, i) => { const y = 166 + i * 90; box(c, 35, y + 1, RW - 2, RH - 2, 20, '#f4f1f8'); c.save(); c.setLineDash([9, 8]); box(c, 36, y + 2, RW - 4, RH - 4, 19, null, '#cbbfe2', 2); c.restore(); });
    }, parts: { live: { x: 402, y: 40, w: 124, h: 46, r: 23, z: 0.16, d: 0.022, bg: '#f1eff5', draw: (c) => text(c, 'Paused', 62, 31, 21, { w: 600, align: 'center', fill: '#6d6878' }), back: (c) => { c.fillStyle = '#16a45c'; c.fillRect(0, 0, 124, 46); text(c, 'Active', 62, 31, 22, { w: 640, align: 'center', fill: '#fff' }); } } } });
    // front: a shopper's bubble. back: the phrase as the product stores it
    const bits = SAY.map((str, i) => st.piece({ w: RW, h: RH, r: 22, k: K, d: 0.026, res: 3, bg: WA, edge: '#f3fbee', parent: p, draw: (c) => { text(c, str, 28, 50, 31, { track: -0.02 }); ticks(c, RW - 40, 56); },
      back: (c) => { field(c, RW, RH, { r: 20 }); text(c, str, 26, 49, 29, { w: 520, track: -0.02 }); icon(c, 'check', RW - 56, 25, 28, OK, 3); } }));
    const spill = st.halo({ size: 3.6, color: '#2fe08e' });
    return (t, wave) => {
      const back = off(t); s.put(p, { y: 0.01 * wave(1), rx: -0.02, ry: 0.01 * wave(1, 1) });
      const hits = AT.reduce((a, x) => a + Math.exp(-Math.max(0, t - x - 0.55) * 9) * (t > x + 0.55 ? 1 : 0), 0); p.position.z = -0.035 * hits * (t < 5 ? 1 : 0);
      p.open(0.4); const f = spring(t, FULL, 0.9, 0.22) + spring(t, BACK, 0.8, 0.05); p.part.live.rotation.x = PI * f; p.part.live.position.z += 0.14 * Math.sin(clamp(prog(t, FULL, FULL + 0.7, E.linear)) * PI);
      bits.forEach((b, i) => {
        // waiting in a loose stack close to the lens, below; then up, over and home. On the way out they lift off to the right.
        const k = prog(t, AT[i] - 0.05, AT[i] + 0.62, E.move), fl = spring(t, AT[i] + 0.12, 0.62, 0.1), home = p.at(W / 2, 166 + i * 90 + RH / 2, 0.02), side = i % 2 ? 1 : -1;
        const wait = spring(t, AT[i] - (i < 2 ? 0.8 : 0.55), 0.7, 0.06), out = prog(t, BACK + i * 0.06, BACK + 0.5 + i * 0.06, E.exit);
        const fx = [0.12, 0.1, 0.05, 0.02, 0][i], fy = [-0.24, -0.34, -0.5, -0.56, -0.56][i], fz = 0.62;
        b.visible = t > AT[i] - (i < 2 ? 0.8 : 0.55) && out < 1;
        b.position.set(lerp(fx + side * 1.6 * (1 - wait), home[0], k) + 2.6 * out, lerp(fy, home[1], k) + 0.1 * Math.sin(k * PI), lerp(fz, home[2], k) + 0.5 * Math.sin(out * PI * 0.5));
        b.rotation.set(-PI * fl, 0, side * -0.05 * (1 - k)); b.scale.setScalar(lerp(0.96, 1, k));
      });
      spill.position.set(0, 0.1, -0.7); spill.set(0.35 * done(t) * (1 - back));
    };
  },
});
