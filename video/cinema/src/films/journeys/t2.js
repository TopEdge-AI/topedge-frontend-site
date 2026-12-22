/** Ready made: one deck fans out into four finished journeys, like a hand of cards. */
import { film, prog, lerp, spring, icon, text, box, E } from '../../kit';

const DECK = [['shopping-cart', 'Cart', '#6d28d9', '#efe7fd'], ['shopping-bag', 'Order', '#128a58', '#dff4e7'], ['banknote', 'COD', '#a35a00', '#fdeccd'], ['truck', 'Shipping', '#2b74c9', '#dfecfb']];
export default film({
  tone: 'violet', dur: 6, start: 0.35, still: 2.8,
  cam: [[0, { yaw: -0.2, dist: 4.3 }], [0.4, { yaw: 0.14, dist: 4.5 }, 2.6], [4.2, { yaw: -0.2, dist: 4.3 }, 1.6]],
  build(s) {
    const cards = DECK.map(([ic, name, fg, bg]) => s.card({ w: 190, h: 270, r: 26, d: 0.03, draw: (c) => {
      box(c, 14, 14, 162, 178, 18, bg); icon(c, ic, 50, 58, 90, fg, 1.8);
      text(c, name, 95, 242, 34, { w: 600, align: 'center' });
    } }));
    return (t) => cards.forEach((c, i) => {
      const j = i - 1.5, k = spring(t, 0.55 + i * 0.07, 1.0, 0.2) * (1 - prog(t, 4.7 + i * 0.05, 5.6 + i * 0.05, E.move));
      const a = lerp(0.015 * j, -j * 0.27, k), R = 1.75, lift = Math.sin(prog(t, 2.0 + i * 0.42, 2.75 + i * 0.42, E.linear) * Math.PI);
      s.put(c, { x: -Math.sin(a) * (R + lift * 0.16), y: Math.cos(a) * (R + lift * 0.16) - R + 0.06, z: 0.1 + i * 0.06 + lift * 0.02, rz: a, s: 1 });
    });
  },
});
