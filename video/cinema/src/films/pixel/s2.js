/**
 * Number matching, 8 s. Her visit is already recorded, but behind frosted glass: Anonymous. She types her WhatsApp number at checkout,
 * the number flies up onto the glass, the frost clears, and we can read who it was and what she looked at.
 */
import { film, show, image } from '../../kit';
import { silk, field, label, caret, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { pill, face, line, violet, carry } from '../crm/parts.mjs';

const K = 0.00262, W = 620, H = 366, TYPE = 1.05, TYPED = 2.15, FLY = 2.45, CLEAR = 3.2, BACK = 6.7, NUM = '+91 98200 12345';
export default film({
  tone: 'amber', dur: 8, start: 0.1, still: 5.2, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: 0.24, pitch: 0.1, dist: 4.5, at: [0, 0, 0], open: 0.022, roll: 0.018 }],
    [0.35, { yaw: 0.34, pitch: 0.06, dist: 3.2, at: [0, -0.4, 0.15], open: 0.034, roll: 0.03 }, 1.3],
    [2.35, { yaw: -0.22, pitch: 0.06, dist: 3.6, at: [0, 0.2, 0.05], open: 0.026, roll: -0.015 }, 1.4],
    [4.4, { yaw: -0.06, pitch: 0.04, dist: 4.5, at: [0, -0.02, 0], open: 0.022, roll: 0 }, 1.9],
    [6.5, { yaw: 0.24, pitch: 0.1, dist: 4.5, at: [0, 0, 0], open: 0.022, roll: 0.018 }, 1.4],
  ],
  build(s) {
    const { art } = s, st = s.studio, off = (t) => 1 - prog(t, BACK, BACK + 0.7, E.move);
    const p = st.panel({ w: W, h: H, r: 40, k: K, d: 0.055, base: (c) => { face(c, art.priya, 32, 28, 92); text(c, 'Priya Sharma', 146, 64, 38, { w: 650, track: -0.045 }); line(c, 32, 148, W - 64); }, parts: {
      a: { x: 24, y: 168, w: 278, h: 174, r: 28, z: 0.07, draw: (c) => { image(c, art.photo, 0, 0, 104, 174, 0, 0.3); text(c, 'Viewed', 124, 66, 25, { fill: MUTE }); text(c, '3 times', 124, 106, 36, { w: 650, track: -0.04 }); } },
      b: { x: 318, y: 168, w: 278, h: 174, r: 28, z: 0.1, draw: (c) => { box(c, 0, 0, 278, 174, 0, '#fff6e2'); icon(c, 'shopping-cart', 24, 24, 40, '#96540a', 2.2); text(c, 'In cart', 24, 100, 25, { fill: '#96540a' }); text(c, '₹2,419', 24, 146, 44, { w: 660, track: -0.045 }); } },
    } });
    const veil = new s.Group(); s.stage.add(veil);
    const glass = st.pane({ w: W * K + 0.1, h: H * K + 0.1, r: 0.14, d: 0.06, frost: 5, tint: '#f7efe4', wash: 0.34, parent: veil });
    const anon = st.piece({ w: 336, h: 100, r: 50, k: K, d: 0.034, bg: '#f4f2f7', draw: (c) => { icon(c, 'user-2', 32, 30, 40, '#a09aae', 2.1); text(c, 'Anonymous', 90, 62, 35, { w: 600, fill: '#6d6878', track: -0.03 }); } });
    const typed = (t) => (t > BACK + 0.4 ? '' : NUM.slice(0, Math.floor(clamp((t - TYPE) / (TYPED - TYPE)) * NUM.length)));
    const form = st.panel({ w: W, h: 214, r: 38, k: K, d: 0.05, base: (c) => { label(c, 'WhatsApp number', 36, 52, 27); c.drawImage(art.whatsapp, W - 74, 22, 42, 42); }, parts: { num: { x: 28, y: 78, w: W - 56, h: 106, r: 28, z: 0.16, draw: (c, t) => { field(c, W - 56, 106, { r: 28, on: prog(t, 0.6, 0.9) * (1 - prog(t, FLY + 0.4, FLY + 0.8)) }); const q = typed(t); if (!q) text(c, 'Your number', 32, 68, 42, { w: 500, fill: '#b9b3c4', track: -0.03 }); else text(c, q, 32, 68, 45, { w: 620, track: -0.02 }); c.font = '620 45px Geist'; c.letterSpacing = '-0.9px'; if (t > 0.7 && t < FLY) caret(c, 36 + c.measureText(q).width, 29, 49, t); } } } });
    const num = st.piece({ w: 360, h: 84, r: 42, k: K, d: 0.034, bg: '#7430e8', draw: (c) => { violet(c, 360, 84); text(c, NUM, 180, 56, 39, { w: 640, align: 'center', fill: '#fff', track: -0.02 }); } });
    const dock = new s.Group(); dock.position.set(0, 0.32, 0.3);
    const spill = st.halo({ size: 4, color: '#24e08c' });
    return (t, wave) => {
      const o = off(t), clear = prog(t, CLEAR, CLEAR + 1.1, E.move) * o, up = prog(t, CLEAR + 0.75, CLEAR + 1.75, E.move) * o;
      s.put(p, { y: 0.32, z: -0.08, ry: 0.01 * wave(1) }); p.open(0.2 + 0.5 * clear);
      s.put(veil, { y: 0.32 + 1.55 * up, z: 0.2 + 0.12 * up, rx: -0.3 * up, s: up < 0.99 ? 1 : 0 }); glass.children[0].visible = veil.visible;
      glass.mat.uniforms.frost.value = lerp(5, 0, clear); glass.mat.uniforms.wash.value = lerp(0.34, 0.02, clear);
      const gone = prog(t, FLY + 0.55, FLY + 0.95, E.exit) * o; s.put(anon, { y: 0.32, z: 0.3 + 0.0 * gone, ry: 0.01 * wave(1), rx: gone * 1.7, s: gone < 0.98 ? 1 : 0 });
      s.put(form, { y: -0.52, z: 0.12, rx: -0.03, ry: 0.01 * wave(1, 1) }); form.open(0.35);
      // the number leaves the form, lands on the glass, then settles under her name
      const k = prog(t, FLY, FLY + 0.8, E.move), m = prog(t, CLEAR + 0.1, CLEAR + 1.0, E.move), bk = prog(t, BACK - 0.1, BACK + 0.35, E.exit), name = p.at(146 + 180, 121, 0.12);
      if (t < FLY || bk >= 1) num.visible = false; else {
        carry(num, form, form.at(222, 131, 0.1), dock, [0, 0, 0.05], k, { arc: 0.35, s0: 1.1, s1: 1.15 });
        num.position.set(lerp(num.position.x, name[0] - 0.1, m), lerp(num.position.y, 0.32 + name[1] + 0.02, m), lerp(num.position.z, 0.06, m)); num.scale.multiplyScalar(lerp(1, 0.68, m) * (1 - bk));
      }
      spill.position.set(0, 0.3, -0.5); spill.set(0.75 * clear);
    };
  },
});
