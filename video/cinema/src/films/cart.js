/**
 * Abandoned cart recovery, 12 s. One idea at a time.
 * 0.0 words. 1.9 a shirt goes into a cart, and is left there. 5.0 words. 6.4 WhatsApp brings it back, one tap. 10.2 Paid.
 */
import { film, show, prog, spring, tapAt, thread, onPhone, tag, text, image, inr, lerp, clamp, E, INK, MUTED } from '../kit';

export default film({
  tone: 'coral', dur: 12, start: 0.85, still: 7.9,
  words: [{ at: 0, to: 2.1, lines: ['She almost', 'bought it.'] }, { at: 4.9, to: 6.5, lines: ['So her cart', 'finds her.'] }],
  cam: [[0, { yaw: -0.14, dist: 4.4 }], [2.6, { yaw: 0.1, dist: 3.9 }, 2.2], [4.9, { yaw: -0.2, dist: 4.1 }, 0.2], [7.2, { yaw: 0.1, dist: 3.5, at: [0, -0.06, 0] }, 2.4], [9.9, { yaw: -0.14, dist: 4.4 }, 1.4]],
  dusk: (t) => prog(t, 3.5, 4.8, E.move) * (1 - prog(t, 8.9, 10.3, E.move)),
  build(s) {
    const shirt = s.shirt({ size: 1.15 });
    const price = s.card({ w: 170, h: 62, r: 31, edge: 0x0b0a10, draw: (c) => text(c, '₹2,419', 85, 42, 32, { w: 600, align: 'center', fill: '#fff' }) });
    const phone = s.phone((c, t) => thread(c, t, [
      { at: 7.0, photo: s.art.photo, title: 'Your cart is saved, Priya', text: 'Sky Linen Shirt, size M.', buttons: ['Complete checkout'], tap: { i: 0, at: 8.7 } },
    ]));
    const f = s.finger();
    const paid = s.card({ w: 330, h: 330, r: 44, d: 0.035, draw: (c, t) => {
      const k = spring(t, 10.25, 0.6, 0.3);
      c.save(); c.translate(165, 128); c.scale(k, k);
      c.beginPath(); c.arc(0, 0, 62, 0, 7); c.fillStyle = '#16a45c'; c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 10; c.lineCap = c.lineJoin = 'round'; c.setLineDash([90]); c.lineDashOffset = 90 * (1 - prog(t, 10.4, 10.8));
      c.beginPath(); c.moveTo(-26, 2); c.lineTo(-8, 20); c.lineTo(28, -18); c.stroke(); c.restore();
      text(c, inr(2419 * prog(t, 10.35, 11.1)), 165, 256, 58, { w: 600, align: 'center', track: -0.045 });
      text(c, 'Paid', 165, 293, 23, { w: 500, align: 'center', fill: '#0c6f3d' });
    } });
    return (t, wave) => {
      const inn = show(t, 2.05, 4.75, { dur: 1.1, bounce: 0.2, leave: 0.7 }), fall = prog(t, 3.9, 4.75, E.exit);
      s.put(shirt, { x: 0, y: 0.06 + 0.02 * wave(5) - (1 - clamp(inn)) * 0.0 - 0.0, z: 0.25 + (1 - inn) * 0.6, ry: (1 - inn) * 1.6 + 0.12 * Math.sin((t - 2) * 1.5), rz: 0.05 * Math.sin(t * 2.2) + fall * 0.15, s: clamp(inn, 0, 1.1) });
      const p = show(t, 2.55, 4.4, { bounce: 0.3 });
      s.put(price, { x: 0.36, y: -0.42 - 0.02 * wave(5, 1), z: 0.62, rz: -0.08, ry: -0.15, s: p });
      const up = show(t, 6.45, 10.1, { dur: 1.1, bounce: 0.12, leave: 0.9 });
      const press = tapAt(t, 8.7);
      s.put(phone, { x: 0, y: -0.02 - (1 - up) * 1.9, z: 0.1 - 0.012 * press, ry: -0.1 + (1 - clamp(up)) * 0.7 + 0.03 * wave(3), rx: -0.03 + 0.012 * press, s: up > 0.002 ? 1.16 : 0 });
      const [bx, by, bz] = onPhone(164, 426);
      const seen = show(t, 7.9, 9.35, { bounce: 0 });
      f.set(phone.position.x + bx * 1.16 + (1 - clamp(seen)) * 0.35, phone.position.y + by * 1.16 - (1 - clamp(seen)) * 0.45, 0.1 + bz * 1.16 + 0.02, press, seen);
      const done = show(t, 9.95, 11.9, { dur: 1, bounce: 0.18, leave: 0.5 });
      s.put(paid, { y: 0.02 * wave(4), z: 0.3, ry: (1 - clamp(done)) * -1.5 + 0.06 * wave(2), s: done * 1.0 });
    };
  },
});
