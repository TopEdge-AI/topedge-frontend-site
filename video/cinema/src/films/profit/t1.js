/** The price tag on a shirt turns over: on the back is what the shirt and its box cost you. */
import { film, prog, spring, tapAt, show, text, icon, box, clamp, lerp, E, INK } from '../../kit';

export default film({
  tone: 'emerald', dur: 6, start: 0.3, still: 3.6,
  cam: [[0, { yaw: -0.1, dist: 4.3 }], [1.2, { yaw: 0.1, dist: 3.9 }, 2], [4.6, { yaw: -0.1, dist: 4.3 }, 1.4]],
  build(s) {
    const shirt = s.shirt({ size: 1.55 });
    const row = (c, ic, y, k) => { icon(c, ic, 34, y, 56, '#fff', 1.9); box(c, 112, y + 17, 176 * k, 24, 12, '#8fe0b5'); };
    const tag = s.card({ w: 320, h: 220, r: 30, d: 0.035, k: 0.0036,
      draw: (c) => { c.beginPath(); c.arc(160, 32, 11, 0, 7); c.fillStyle = '#c9c4d0'; c.fill(); text(c, '₹2,419', 160, 143, 78, { w: 600, align: 'center', track: -0.045 }); },
      back: (c, t) => { box(c, 0, 0, 320, 220, 0, '#0b5a39'); row(c, 'shirt', 36, prog(t, 2.3, 2.9)); row(c, 'package', 126, prog(t, 2.75, 3.25) * 0.42); } });
    const f = s.finger();
    return (t, wave) => {
      const turn = spring(t, 1.6, 1.0, 0.12) - prog(t, 4.7, 5.6, E.move), press = tapAt(t, 1.5);
      s.put(shirt, { y: 0.1 + 0.012 * wave(1), z: 0.0, ry: 0.1 * wave(1), rz: 0.015 * wave(1, 1) });
      s.put(tag, { x: 0.02, y: -0.42, z: 0.56 + 0.12 * Math.sin(clamp(turn) * Math.PI) - 0.02 * press, ry: turn * Math.PI, rz: -0.05 * Math.cos(turn * Math.PI) });
      const seen = show(t, 0.75, 2.0, { bounce: 0, leave: 0.35 });
      f.set(0.3 + (1 - clamp(seen)) * 0.3, -0.56 - (1 - clamp(seen)) * 0.35, 0.62, press, seen);
    };
  },
});
