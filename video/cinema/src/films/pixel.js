/** From nobody to Priya, 12.5 s. words. A faceless visitor looks at a shirt; a number docks and the face appears. words. Her phone gets the shirt. */
import { film, show, prog, spring, tapAt, thread, onPhone, lerp, clamp, E } from '../kit';
import { ghost, coinFlip, number, NUM1 } from './crm/parts.mjs';

export default film({
  tone: 'teal', dur: 12.5, start: 0.85, still: 6,
  words: [{ at: 0, to: 2.1, lines: ['Who just looked', 'at your shirt?'], size: 98 }, { at: 6.8, to: 8.4, lines: ['Now you can', 'say hello.'] }],
  cam: [[0, { yaw: -0.12 }], [2.5, { yaw: 0.12, dist: 4.1 }, 2.4], [6.8, { yaw: 0.16, dist: 4 }, 0.2], [8.5, { yaw: -0.02, dist: 3.7 }, 2], [10.9, { yaw: -0.12 }, 1.5]],
  build(s) {
    const shirt = s.shirt({ size: 1.2 }), who = coinFlip(s, (g) => ghost(s, { size: 0.42, parent: g, bg: '#d3dedd', fg: '#839694' }), (g) => s.person('priya', { size: 0.42, parent: g }));
    const num = number(s, NUM1), f = s.finger();
    const phone = s.phone((c, t) => thread(c, t, [{ at: 9.35, photo: s.art.photo, title: 'Hi Priya', text: 'Sky Linen Shirt, ₹2,419', buttons: ['View product'], tap: { i: 0, at: 10.6 } }]));
    return (t, wave) => {
      const inn = show(t, 2.05, 99, { dur: 1.1, bounce: 0.18 }), away = prog(t, 4.0, 4.75, E.exit);
      s.put(shirt, { x: 0, y: 0.1 + away * 1.9, z: 0.15 + (1 - inn) * 0.5, ry: (1 - inn) * 1.5 + 0.1 * Math.sin((t - 2) * 1.6), s: away < 1 && t < 6 ? inn : 0 });
      const g = show(t, 2.5, 99, { dur: 0.9, bounce: 0.2 }), mid = spring(t, 4.45, 1.1, 0.14), out = prog(t, 6.15, 6.8, E.exit), look = prog(t, 3.0, 4.2, E.move);
      const flip = spring(t, 5.2, 1.0, 0.2);
      s.put(who, { x: lerp(lerp(-0.42, 0.4, look), 0, mid), y: lerp(-0.5 - 0.06 * Math.sin(look * Math.PI), 0.16, mid) + out * 1.8, z: 0.55 - 0.2 * mid, ry: Math.PI * flip + (1 - mid) * 0.25 * (0.5 - look), s: t < 6.8 ? g * lerp(0.95, 2.05, mid) : 0 });
      const n = spring(t, 4.75, 0.85, 0.16);
      s.put(num, { x: (1 - n) * 1.7, y: -0.52 + out * 1.8, z: 0.42, s: t > 4.75 && out < 1 ? 1.06 : 0 });
      const up = show(t, 8.35, 12.45, { dur: 1.1, bounce: 0.12, leave: 0.85 }), press = tapAt(t, 10.6), shown = show(t, 9.95, 11.3, { bounce: 0 });
      s.put(phone, { y: -0.02 - (1 - up) * 1.95, z: 0.1 - 0.012 * press, ry: -0.08 + (1 - clamp(up)) * 0.7, rx: -0.03, s: up > 0.002 && t > 8 ? 1.12 : 0 });
      const [bx, by, bz] = onPhone(164, 418);
      f.set(bx * 1.12 + (1 - clamp(shown)) * 0.35, phone.position.y + by * 1.12 - (1 - clamp(shown)) * 0.45, 0.12 + bz * 1.12, press, shown);
    };
  },
});
