/** Ready made: one deck deals itself out into the four journeys that come pre-built. */
import { film, prog, lerp, clamp, spring, icon, text, box, E } from '../../kit';

const DECK = [['truck', 'Shipping', '#2b74c9', '#dfecfb'], ['banknote', 'COD', '#a35a00', '#fdeccd'], ['shopping-bag', 'Order', '#128a58', '#dff4e7'], ['shopping-cart', 'Cart', '#6d28d9', '#efe7fd']];
const AT = [[0.39, -0.4], [-0.39, -0.4], [0.39, 0.42], [-0.39, 0.42]];
export default film({
  tone: 'violet', dur: 6, start: 0.35, still: 3,
  cam: [[0, { yaw: -0.24, pitch: 0.08, dist: 4.1 }], [0.5, { yaw: 0.08, pitch: 0.04, dist: 4.4 }, 2.4], [4.4, { yaw: -0.24, pitch: 0.08, dist: 4.1 }, 1.5]],
  build(s) {
    const cards = DECK.map(([ic, name, fg, bg]) => s.card({ w: 172, h: 188, r: 28, d: 0.035, draw: (c) => {
      box(c, 11, 11, 150, 118, 19, bg); icon(c, ic, 48, 32, 76, fg, 1.9);
      text(c, name, 86, 167, 30, { w: 600, align: 'center' });
    } }));
    return (t) => cards.forEach((c, i) => {
      const n = 3 - i, out = spring(t, 0.7 + n * 0.32, 0.85, 0.14), back = prog(t, 4.55 + i * 0.12, 5.35 + i * 0.12, E.move), k = out * (1 - back);
      const arc = Math.sin(clamp(k) * Math.PI);
      s.put(c, { x: AT[i][0] * k + 0.012 * (1 - k) * (i - 1.5), y: AT[i][1] * k + 0.012 * (1 - k) * (i - 1.5), z: lerp(0.1 + i * 0.045, 0.1, clamp(k)) + arc * 0.2, rz: arc * 0.16 * Math.sign(-AT[i][0]) + (1 - k) * 0.03 * (i - 1.5), s: lerp(1.25, 1, clamp(k)) });
    });
  },
});
