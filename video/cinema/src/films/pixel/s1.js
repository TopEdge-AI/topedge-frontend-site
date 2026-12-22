/** She scrolls and adds to cart; the tile beside her turns with every move, live. */
import { film, prog, spring, show, tapAt, onPhone, text, box, icon, image, lerp, clamp, E, INK, K } from '../../kit';

export default film({
  tone: 'teal', dur: 8, start: 0.6, still: 4.6,
  cam: [[0, { yaw: 0.14, pitch: 0.04 }], [1.2, { yaw: -0.1, pitch: 0.04, dist: 4 }, 3.4], [5.9, { yaw: 0.14, pitch: 0.04 }, 1.9]],
  build(s) {
    const roll = (t) => 330 * prog(t, 1.75, 2.75, E.move) * (1 - prog(t, 6.6, 7.5, E.move));
    const phone = s.phone((c, t) => {
      box(c, 0, 0, 393, 852, 0, '#fff'); c.save(); c.translate(0, -roll(t));
      image(c, s.art.photo, 0, 118, 393, 560, 0, 0.3);
      text(c, 'Sky Linen Shirt', 26, 738, 34, { w: 600, track: -0.03 }); text(c, '₹2,419', 26, 790, 34, { w: 500 });
      for (let i = 0; i < 3; i++) box(c, 26, 830 + i * 30, 330 - i * 60, 13, 6, '#e3e8e7');
      const on = prog(t, 4.0, 4.2) * (1 - prog(t, 6.5, 7, E.move)), p = 1 - 0.04 * tapAt(t, 3.95);
      c.translate(196.5, 988); c.scale(p, p); box(c, -172, -44, 344, 88, 26, INK); c.globalAlpha = on; box(c, -172, -44, 344, 88, 26, '#16a45c');
      c.globalAlpha = clamp(1 - 2 * on); text(c, 'Add to cart', 0, 11, 31, { w: 600, align: 'center', fill: '#fff' }); c.globalAlpha = clamp(2 * on - 1); icon(c, 'check', -24, -24, 48, '#fff', 3); c.restore();
      box(c, 0, 0, 393, 118, 0, '#fff'); box(c, 134, 12, 125, 36, 18, '#000'); text(c, 'URBAN THREAD', 196.5, 93, 23, { w: 700, align: 'center', track: 0.09 }); box(c, 0, 117, 393, 1, 0, '#e6ebea');
      box(c, 127, 836, 139, 5, 2.5, '#000');
    });
    const faces = ['eye', 'move-vertical', 'shopping-cart'].map((n, i) => s.tile(n, { size: 0.6, d: 0.1, bg: i === 2 ? '#0f857c' : '#ffffff', fg: i === 2 ? '#ffffff' : '#0f857c' }));
    const f = s.finger({ size: 0.1 });
    return (t, wave) => {
      const S = 1.12; s.put(phone, { x: -0.36, y: 0.01 * wave(1), z: 0.1, ry: 0.1, s: S });
      const turns = [2.0, 4.1, 6.6];
      const n = turns.filter((x) => t >= x).length, a = turns[n - 1], b = turns[n];
      const ry = (a ? -1.55 * (1 - spring(t, a, 0.95, 0.24)) : 0) + (b ? 1.55 * prog(t, b - 0.28, b, E.exit) : 0), pop = a ? Math.sin(prog(t, a, a + 0.6, E.linear) * Math.PI) : 0;
      faces.forEach((g, i) => s.put(g, { x: 0.52, y: 0.06, z: 0.25 + pop * 0.12, ry: ry - 0.12, s: i === n % 3 ? 1 : 0 }));
      const drag = prog(t, 1.7, 2.6, E.move), aim = prog(t, 2.9, 3.7, E.move);
      const v = show(t, 1.0, 4.75, { bounce: 0, leave: 0.4 }), press = t < 2.9 ? prog(t, 1.45, 1.65, E.move) * (1 - prog(t, 2.6, 2.85, E.move)) : tapAt(t, 3.95);
      const [x, y, z] = onPhone(lerp(250, 270, aim), lerp(lerp(620, 330, drag), 664, aim));
      const wx = x * S, wz = z * S; // follow the phone's turn
      f.set(phone.position.x + wx * Math.cos(0.1) + wz * Math.sin(0.1) + (1 - clamp(v)) * 0.25, phone.position.y + y * S - (1 - clamp(v)) * 0.3, 0.1 + wz * Math.cos(0.1) - wx * Math.sin(0.1) + 0.01, press, v);
    };
  },
});
