/** A journey cannot go live with an unapproved template: the switch refuses until Meta approves. */
import { film, show, prog, tapAt, tag, text, box, icon, image, lerp, clamp, spring, E, INK } from '../../kit';

export default film({
  tone: 'violet', dur: 6, start: 2.2, still: 5,
  cam: [[0, { yaw: -0.12, pitch: 0.06 }]],
  build(s) {
    const card = s.card({ w: 300, h: 330, draw: (c, t) => {
      image(c, s.art.photo, 14, 14, 272, 190, 14, 0.3);
      box(c, 22, 226, 190, 13, 6, '#0b0a10'); box(c, 22, 250, 240, 11, 5, '#dcd8e2'); box(c, 22, 270, 160, 11, 5, '#dcd8e2');
      const ok = prog(t, 3.0, 3.35);
      c.globalAlpha = 1 - ok; tag(c, 'Pending', 22, 288, { size: 17, bg: '#fff0d9', fg: '#8f5405', dot: '#e08a12' });
      c.globalAlpha = ok; tag(c, 'Approved', 22, 288, { size: 17, bg: '#dff6e8', fg: '#0c6f3d', dot: '#16a45c' });
      c.globalAlpha = 1;
    } });
    const sw = s.toggle({ size: 1.05 }), meta = s.tile('meta', { size: 0.34 }), f = s.finger();
    return (t, wave) => {
      const refuse = Math.sin(prog(t, 1.15, 1.75, E.linear) * Math.PI * 5) * (1 - prog(t, 1.15, 1.75));
      const try1 = prog(t, 0.95, 1.12, E.move) * 0.45 * (1 - prog(t, 1.12, 1.4)), on = spring(t, 4.05, 0.5, 0.15) * (1 - prog(t, 5.55, 5.9, E.move));
      s.put(card, { x: -0.02, y: 0.2 + 0.012 * wave(1), z: 0.1, ry: 0.06, rx: -0.03 });
      s.put(sw, { x: 0.02 + refuse * 0.05, y: -0.72, z: 0.16, rz: refuse * 0.06 });
      sw.set(t < 3 ? try1 : on);
      const m = show(t, 2.35, 5.7, { bounce: 0.3 });
      s.put(meta, { x: 0.56, y: 0.72 + (1 - m) * 0.5, z: 0.32, ry: -0.2 + (1 - clamp(m)) * 2.4, s: m });
      const seen = show(t, 0.45, 1.75, { bounce: 0 }) + show(t, 3.5, 4.6, { bounce: 0 });
      f.set(lerp(-0.13, 0.14, t < 2 ? prog(t, 0.95, 1.15, E.move) * 0.35 : prog(t, 4.0, 4.25, E.move)) + 0.02, -0.72 - (1 - clamp(seen)) * 0.3, 0.29, t < 2 ? tapAt(t, 1.0) : tapAt(t, 4.02), seen);
    };
  },
});
