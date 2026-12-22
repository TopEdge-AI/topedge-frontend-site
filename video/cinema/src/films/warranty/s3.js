/** You match it yourself: a finger drags the claim onto the order it belongs to, and it clicks in. */
import { film, show, prog, spring, tapAt, text, clamp, lerp, E } from '../../kit';
import { box, icon } from './parts.mjs';

export default film({
  tone: 'emerald', dur: 8, start: 0.5, still: 4.5,
  cam: [[0, { yaw: -0.14, pitch: 0.05, dist: 4.4 }], [1.2, { yaw: 0.12, pitch: 0.05, dist: 4.1 }, 2.6], [6, { yaw: -0.14, pitch: 0.05, dist: 4.4 }, 1.8]],
  build(s) {
    const order = (ic, no, hit) => s.card({ w: 200, h: 200, r: 30, d: 0.04, draw: (c, t) => {
      const on = hit ? prog(t, 2.95, 3.2) * (1 - prog(t, 6.1, 6.6)) : 0;
      if (on) { c.globalAlpha = on; box(c, 0, 0, 200, 200, 0, '#dff6e8'); c.globalAlpha = 1; }
      icon(c, ic, 58, 26, 84, '#0b0a10', 1.6); text(c, no, 100, 168, 36, { w: 600, align: 'center', track: -0.03 });
    } });
    const a = order('headphones', '#1041'), b = order('lamp-desk', '#1042', true);
    const claim = s.card({ w: 170, h: 170, r: 30, d: 0.05, edge: 0x128a58, draw: (c) => { icon(c, 'shield', 21, 18, 128, '#ffffff', 1.3); icon(c, 'lamp-desk', 58, 52, 54, '#ffffff', 2); } });
    const f = s.finger({ size: 0.11 }), tick = s.medal('check', { size: 0.34 });
    return (t, wave) => {
      const reset = prog(t, 6.2, 7.5, E.move), carry = prog(t, 1.35, 2.85, E.move) * (1 - reset), drop = spring(t, 2.95, 0.6, 0.25) * (1 - prog(t, 6.2, 6.6)), hold = prog(t, 1.1, 1.35) * (1 - prog(t, 2.9, 3.1)) + Math.sin(reset * Math.PI) * 0.8;
      const bump = t > 3 ? Math.exp(-(t - 3) * 7) * Math.sin((t - 3) * 24) : 0;
      s.put(a, { x: 0.4, y: 0.44, z: 0.05, ry: -0.05 });
      s.put(b, { x: 0.4, y: -0.44, z: 0.05 - bump * 0.05, ry: -0.05 });
      const x = lerp(-0.45, 0.0, carry), y = lerp(0.12, -0.44, carry) + Math.sin(carry * Math.PI) * 0.12;
      s.put(claim, { x, y, z: lerp(0.12, 0.2, clamp(drop)) + hold * 0.2, rz: -0.12 * Math.sin(carry * Math.PI) - 0.04 * (1 - carry), s: 1.05 - 0.41 * carry });
      const seen = show(t, 0.55, 3.45, { bounce: 0, leave: 0.4 }), press = prog(t, 1.0, 1.2, E.move) * (1 - prog(t, 2.85, 3.05));
      f.set(x + 0.12 - 0.05 * carry + (1 - clamp(seen)) * 0.3, y - 0.14 + 0.06 * carry - (1 - clamp(seen)) * 0.35, claim.position.z + 0.03, press, seen);
      const k = show(t, 3.3, 6.2, { bounce: 0.3, leave: 0.5 });
      s.put(tick, { x: 0.74, y: -0.1, z: 0.4, ry: (1 - clamp(k)) * 2.6, s: k });
    };
  },
});
