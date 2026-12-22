/** Spin to win: slices of different weight, and the winning one becomes a coupon with its own code. */
import { film, show, prog, spring, clamp, lerp, E } from '../../kit';
import { wheel, ticket, coupon } from './parts.mjs';

export default film({
  tone: 'amber', dur: 8, start: 4.9, still: 5.2,
  cam: [[0, { yaw: 0.3, pitch: 0.06, dist: 4.1 }], [2.2, { yaw: -0.16, pitch: 0.02, dist: 3.9 }, 2.4], [6.2, { yaw: 0.3, pitch: 0.06, dist: 4.1 }, 1.7]],
  build(s) {
    const w = wheel(s, [
      { share: 0.32, bg: '#ffffff', fg: '#573600', label: '5%', sub: 'off' }, { share: 0.12, bg: '#e8682c', fg: '#ffffff', icon: 'gift' },
      { share: 0.24, bg: '#ffd58c', fg: '#573600', label: '10%', sub: 'off' }, { share: 0.2, bg: '#ffffff', fg: '#573600', icon: 'truck' }, { share: 0.12, bg: '#573600', fg: '#ffd58c', icon: 'shirt' },
    ], { R: 0.7, stand: false });
    const c = ticket(s, coupon('10% off', 'WELCOME10'), null, { k: 0.0036 }), ok = s.medal('check', { size: 0.27 });
    const A = w.angleTo(2), angle = (t) => A + Math.PI * 6 * prog(t, 0.55, 3.4, (x) => { const e = 0.12; return x < e ? (x * x) / (2 * e) * 1.0 * 1.9 : lerp(0.5 * e * 1.9, 1, 1 - Math.pow(1 - (x - e) / (1 - e), 2.35)); }) - 0.16 * Math.sin(prog(t, 0.1, 0.6, E.linear) * Math.PI);
    return (t, wave) => {
      const back = prog(t, 3.75, 4.5, E.move) * (1 - prog(t, 6.6, 7.4, E.move));
      s.put(w, { y: -0.03 - 0.0 * back, z: -0.1 - 0.35 * back, s: 1 });
      const a = angle(t); w.turn(a); w.flap(w.bend(a, Math.abs(angle(t + 0.01) - angle(t - 0.01)) / 0.02));
      const win = prog(t, 3.4, 3.85, E.enter) * (1 - prog(t, 6.8, 7.5, E.move)); w.pull(2, 0.16 * win, 0.05 * win, 1 + 0.06 * win);
      const k = spring(t, 3.95, 1.0, 0.16) * (1 - prog(t, 6.1, 6.95, E.move));
      s.put(c, { y: lerp(0.4, -0.12, k), z: lerp(0.1, 0.62, k), rx: (1 - clamp(k)) * 1.4, ry: 0.02 * wave(2), s: k < 0.05 ? 0 : lerp(0.3, 1.0, k) });
      const m = show(t, 4.75, 6.35, { bounce: 0.32, leave: 0.55 });
      s.put(ok, { x: 0.52, y: 0.14, z: 0.72, ry: (1 - clamp(m)) * -2, s: m < 0.05 ? 0 : m });
    };
  },
});
