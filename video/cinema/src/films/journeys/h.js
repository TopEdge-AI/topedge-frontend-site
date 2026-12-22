/**
 * Journeys, 13 s. A cart is left; a bead of light runs on by itself: wait, message, tap, sale.
 * The rail of props slides through the frame, so one station is centred at a time.
 */
import { film, show, prog, keys, tapAt, thread, onPhone, text, inr, lerp, clamp, THREE, E } from '../../kit';
import { clock } from './parts.mjs';

export default film({
  tone: 'violet', dur: 13, start: 0.85, still: 7.6,
  words: [{ at: 0, to: 2.1, lines: ['She left', 'her cart.'] }, { at: 8.9, to: 10.5, lines: ['It ran', 'by itself.'] }],
  cam: [[0, { yaw: -0.12, dist: 4.4 }], [2.6, { yaw: 0.1, dist: 4.0 }, 2.4], [5.4, { yaw: 0.06, dist: 3.85 }, 1.8], [10.55, { yaw: -0.12, dist: 4.4 }, 1.8]],
  build(s) {
    const rail = s.add(new THREE.Group());
    const cart = s.tile('shopping-cart', { size: 0.74, d: 0.13, parent: rail, lw: 1.7 });
    const wait = clock(s, { size: 0.78, parent: rail });
    const phone = s.phone((c, t) => thread(c, t, [
      { at: 6.35, photo: s.art.photo, title: 'Your cart is saved, Priya', text: 'Sky Linen Shirt, size M.', buttons: ['Complete checkout'], tap: { i: 0, at: 7.75 } },
    ]), rail);
    const wire = [s.cable([[0.36, 0, 0.1], [0.75, -0.1, 0.1], [1.15, 0.1, 0.1], [1.52, 0, 0.1]], { parent: rail, r: 0.018, bead: 0.06 }), s.cable([[2.28, 0, 0.1], [2.6, -0.1, 0.1], [2.95, 0.1, 0.1], [3.4, 0, 0.08]], { parent: rail, r: 0.018, bead: 0.06 })];
    const f = s.finger({ parent: rail }), coin = s.coin({ size: 0.62 });
    const sale = s.card({ w: 330, h: 104, r: 52, d: 0.05, draw: (c, t) => text(c, inr(2419 * prog(t, 10.9, 11.7)), 165, 74, 62, { w: 600, align: 'center', track: -0.045 }) });
    return (t, wave) => {
      const x = keys(t, [[2.75, 0], [4.0, 1.9], [4.95, 1.9], [6.2, 3.8]]), gone = prog(t, 8.1, 8.9, E.exit);
      rail.visible = t > 1.9 && t < 8.92;
      rail.position.set(-x, gone * -2.1, 0);
      const a = show(t, 1.95, 1e9, { bounce: 0.25 });
      s.put(cart, { y: 0.02 * wave(5), z: 0.1, ry: (1 - clamp(a)) * -1.6 - 0.1, s: a * (1 - prog(t, 4.2, 4.5)) });
      const near = prog(t, 2.75, 3.3);
      wire[0].set(prog(t, 2.45, 3.6, E.move) * (t < 5.3)); wire[0].ball(prog(t, 2.7, 3.95, E.move));
      s.put(wait, { x: 1.9, z: 0.1, ry: 0.08, s: near * (t < 6.3) * (1 + 0.05 * tapAt(t, 4.0)) }); wait.set(prog(t, 3.9, 5.1, E.move));
      wire[1].set(prog(t, 4.7, 5.6, E.move)); wire[1].ball(prog(t, 4.95, 6.0, E.move));
      const press = tapAt(t, 7.75), seen = show(t, 7.0, 8.4, { bounce: 0 });
      s.put(phone, { x: 3.8, y: -0.02, z: 0.1 - 0.012 * press, ry: -0.08 + (1 - prog(t, 5.0, 6.5)) * 0.8, rx: -0.03, s: prog(t, 4.9, 5.6) * 1.06 });
      const [bx, by, bz] = onPhone(164, 426), off = 1 - clamp(seen);
      f.set(3.8 + bx * 1.06 + off * 0.35, -0.02 + by * 1.06 - off * 0.45, 0.12 + bz * 1.06, press, seen);
      const d = show(t, 10.4, 12.95, { dur: 1.1, bounce: 0.22, leave: 0.6 });
      s.put(coin, { y: 0.24 + (1 - clamp(d)) * 0.9, z: 0.3, ry: (1 - prog(t, 10.4, 12)) * 9 - 0.18, s: d });
      const n = show(t, 10.7, 12.9, { bounce: 0.18, leave: 0.6 });
      s.put(sale, { y: -0.36 - (1 - clamp(n)) * 0.3, z: 0.32, rx: (1 - clamp(n)) * -0.9, s: n });
    };
  },
});
