/**
 * Theme app embed, 8 s. Shopify's theme settings, App embeds, one switch. It is flipped, a line of light runs down the store page below,
 * and the page's own photo and button wake up as tracked: Pixel online. No code anywhere.
 */
import { film, show, tapAt, image } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { violet, line } from '../crm/parts.mjs';

const K = 0.0026, W = 580, ON = 1.75, SWEEP = 2.35, BACK = 6.8;
export default film({
  tone: 'teal', dur: 8, start: 0.1, still: 5, bloom: 1, fov: 24, room: silk('teal'),
  cam: [
    [0, { yaw: 0.22, pitch: 0.1, dist: 4.1, at: [0, 0, 0], open: 0.026, roll: 0.02 }],
    [0.4, { yaw: 0.36, pitch: 0.16, dist: 2.75, at: [0.18, 0.46, 0.1], open: 0.036, roll: 0.04 }, 1.3],
    [2.2, { yaw: -0.24, pitch: 0.08, dist: 3.7, at: [0, -0.12, 0.05], open: 0.028, roll: -0.02 }, 1.7],
    [4.3, { yaw: -0.08, pitch: 0.04, dist: 4.2, at: [0, 0, 0], open: 0.024 }, 1.6],
    [6.6, { yaw: 0.22, pitch: 0.1, dist: 4.1, at: [0, 0, 0], open: 0.026, roll: 0.02 }, 1.3],
  ],
  build(s) {
    const { art } = s, st = s.studio, off = (t) => 1 - prog(t, BACK, BACK + 0.5, E.move);
    const set = st.panel({ w: W, h: 252, r: 38, k: K, d: 0.055, base: (c) => { c.drawImage(art.shopify, 32, 26, 50, 50); text(c, 'Theme settings', 98, 61, 31, { w: 640, track: -0.035 }); }, parts: {
      row: { x: 22, y: 100, w: W - 44, h: 128, r: 30, z: 0.1, draw: (c) => { box(c, 1.5, 1.5, W - 47, 125, 29, '#fff', HAIR, 2); c.save(); c.beginPath(); c.roundRect(22, 26, 76, 76, 22); c.clip(); c.translate(22, 26); violet(c, 76, 76); c.restore(); c.drawImage(art.wave, 32, 36, 56, 56); text(c, 'TopEdge AI', 118, 60, 32, { w: 650, track: -0.035 }); text(c, 'App embed', 118, 94, 25, { fill: MUTE }); } },
    } });
    const tog = s.toggle({ size: 0.5, parent: set });
    const shop = st.panel({ w: W, h: 400, r: 38, k: K, d: 0.055, base: (c) => { text(c, 'Urban Thread', 32, 54, 27, { w: 650, track: -0.03 }); line(c, 0, 84, W); text(c, 'Sky Linen', 312, 156, 38, { w: 640, track: -0.045 }); text(c, 'Shirt', 312, 198, 38, { w: 640, track: -0.045 }); text(c, '₹2,419', 312, 248, 33, { fill: '#4a4554', w: 500 }); }, parts: {
      photo: { x: 24, y: 106, w: 264, h: 272, r: 26, z: 0.1, draw: (c, t) => { image(c, art.photo, 0, 0, 264, 272, 0, 0.25); const k = prog(t, SWEEP + 0.35, SWEEP + 0.75) * off(t); if (k > 0) { c.globalAlpha = k; box(c, 3, 3, 258, 266, 24, null, VIOLET, 6); c.globalAlpha = 1; } } },
      add: { x: 310, y: 296, w: 246, h: 82, r: 41, z: 0.1, d: 0.03, bg: '#17131f', draw: (c, t) => { const k = prog(t, SWEEP + 0.75, SWEEP + 1.1) * off(t); c.globalAlpha = k; violet(c, 246, 82); c.globalAlpha = 1; text(c, 'Add to cart', 123, 52, 29, { w: 620, align: 'center', fill: '#fff', track: -0.025 }); } },
    } });
    const pil = st.piece({ w: 230, h: 66, r: 33, k: K, d: 0.03, bg: '#f3f1f6', draw: (c) => { c.beginPath(); c.arc(34, 33, 7, 0, 7); c.fillStyle = '#9b95a7'; c.fill(); text(c, 'Pixel off', 56, 43, 27, { w: 600, fill: '#5d5868' }); }, back: (c) => { box(c, 0, 0, 230, 66, 0, '#16a45c'); c.beginPath(); c.arc(30, 33, 7, 0, 7); c.fillStyle = '#d5ffe6'; c.fill(); text(c, 'Pixel online', 50, 43, 27, { w: 640, fill: '#fff', track: -0.02 }); } });
    const mark = ['eye', 'shopping-cart'].map((ic) => st.piece({ w: 84, h: 84, r: 28, k: K, d: 0.034, draw: (c) => { box(c, 2, 2, 80, 80, 26, '#fff', '#d6c4ff', 3); icon(c, ic, 21, 21, 42, VIOLET, 2.2); } }));
    const beam = st.decal({ w: 600, h: 90, k: K * 1.05, res: 2, light: 1.5, draw: (c) => { const g = c.createLinearGradient(0, 0, 0, 90); g.addColorStop(0, 'rgba(150,100,255,0)'); g.addColorStop(0.85, 'rgba(150,100,255,.55)'); g.addColorStop(0.9, 'rgba(120,60,255,1)'); g.addColorStop(1, 'rgba(120,60,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 600, 90); } });
    const spill = st.halo({ size: 3.6, color: '#24e08c' }), f = s.finger({ size: 0.12 });
    return (t, wave) => {
      const k = prog(t, ON, ON + 0.28, E.move) * off(t), press = tapAt(t, ON);
      s.put(set, { y: 0.53, z: 0.06, ry: 0.01 * wave(1) }); set.open(0.35); tog.set(k);
      const a = set.at(W - 100, 164); tog.position.set(a[0], a[1], set.part.row.position.z + 0.03 - 0.01 * press); set.updateMatrixWorld();
      s.put(shop, { y: -0.36, z: -0.03, rx: -0.02, ry: 0.01 * wave(1, 1) }); shop.open(0.35 + 0.5 * prog(t, SWEEP + 0.3, SWEEP + 1.2, E.move) * off(t));
      const sw = prog(t, SWEEP, SWEEP + 1.15, E.move); s.put(beam, { x: 0, y: lerp(0.12, -0.84, sw), z: 0.2, s: sw > 0 && sw < 1 ? 1 : 0 }); beam.mat.uniforms.o.value = Math.sin(sw * Math.PI) ** 0.5;
      const o = (i) => spring(t, SWEEP + 0.55 + i * 0.45, 0.8, 0.25) * off(t);
      mark.forEach((m, i) => { const q = o(i), at = i ? shop.at(526, 270) : shop.at(72, 330); s.put(m, { x: at[0], y: -0.36 + at[1], z: lerp(0.02, 0.24, q), ry: (1 - clamp(q)) * 1.3, s: q }); });
      const fl = spring(t, SWEEP + 1.15, 0.85, 0.22) * off(t), at = shop.at(W - 134, 42); s.put(pil, { x: at[0], y: -0.36 + at[1], z: 0.06 + 0.2 * Math.sin(prog(t, SWEEP + 1.15, SWEEP + 1.8, E.linear) * Math.PI), rx: Math.PI * fl });
      spill.position.set(0.2, -0.1, -0.5); spill.set(0.65 * prog(t, SWEEP + 1.2, SWEEP + 1.8) * off(t));
      const seen = show(t, 0.75, 2.5, { bounce: 0, dur: 0.6 }); f.set(a[0] + 0.05 + 0.3 * (1 - clamp(seen)), 0.53 + a[1] - 0.05 - 0.3 * (1 - clamp(seen)), 0.24, press, clamp(seen));
    };
  },
});
