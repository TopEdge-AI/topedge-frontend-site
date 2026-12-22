/**
 * Flow Builder, 13 s. 0 words. 2.1 she asks on WhatsApp, the question runs to Shopify, the answer runs back.
 * 8.0 words. 9.5 the parcel arrives as promised.
 */
import { film, show, prog, spring, thread, text, clamp, lerp, E } from '../kit';

export default film({
  tone: 'emerald', dur: 13, start: 0.85, still: 6.9,
  words: [{ at: 0, to: 2.1, lines: ['Where is', 'my order?'] }, { at: 8.0, to: 9.6, lines: ['Nobody had', 'to type that.'] }],
  cam: [[0, { yaw: 0.12, dist: 4.3 }], [2.7, { yaw: -0.1, dist: 3.8, at: [0, 0.08, 0] }, 2.4], [5.6, { yaw: 0.08, dist: 3.25, at: [0.06, 0.2, 0] }, 1.9], [7.3, { yaw: 0.0, dist: 4.3 }, 0.7], [10, { yaw: 0.12, dist: 4.3 }, 2.4]],
  build(s) {
    const phone = s.phone((c, t) => thread(c, t, [
      { at: 2.95, me: true, text: 'Where is my order?' },
      { at: 5.95, typing: 1.1, title: '#1042 has shipped', text: 'It is due on Saturday.', buttons: ['Track order'] },
    ], { time: '1:15', size: 27 }));
    const shop = s.tile('shopify', { size: 0.44 });
    const wire = s.cable([[-0.51, 0.1, 0.12], [-0.51, -0.18, 0.13], [-0.38, -0.36, 0.14], [-0.18, -0.32, 0.13], [0.0, -0.26, 0.1]], { r: 0.015, bead: 0.055 });
    const box = s.parcel({ size: 0.86 });
    const day = s.card({ w: 210, h: 64, r: 32, edge: 0x0a4227, draw: (c) => text(c, 'Saturday', 105, 43, 33, { w: 600, align: 'center', fill: '#fff' }) });
    const ok = s.medal('check', { size: 0.36 });
    return (t, wave) => {
      const up = show(t, 2.05, 7.95, { dur: 1.1, bounce: 0.12, leave: 0.85 });
      s.put(phone, { x: lerp(0, 0.3, prog(t, 3.4, 4.3, E.move)), y: -(1 - up) * 1.9, z: 0.1, ry: 0.0 + (1 - clamp(up)) * 0.6, rx: -0.02, s: up > 0.002 ? 1.12 : 0 });
      const sh = show(t, 3.6, 7.75, { bounce: 0.22, leave: 0.6 }), read = Math.sin(prog(t, 4.85, 5.35, E.linear) * Math.PI);
      s.put(shop, { x: -0.51, y: 0.26 + 0.05 * read, z: 0.12, ry: 0.16 + (1 - clamp(sh)) * -1.6, s: sh < 0.12 ? 0 : sh * (1 + 0.08 * read) });
      wire.visible = t > 4.05 && t < 7.4; wire.set(prog(t, 4.0, 4.5, E.move) * (1 - prog(t, 7.1, 7.65, E.move)));
      wire.ball(t < 5.05 ? 1 - prog(t, 4.4, 4.95, E.move) : prog(t, 5.25, 5.9, E.move), 1);
      const b = show(t, 9.6, 12.95, { dur: 1, bounce: 0.2, leave: 0.75 }), gone = prog(t, 12.2, 12.95, E.exit);
      s.put(box, { x: 0, y: 0.0 + (1 - clamp(b)) * 0.9 * (t < 11 ? 1 : 0), z: 0.1 + gone * 0.2, ry: -0.42 + (1 - clamp(b)) * -0.8, rx: 0.16, s: b < 0.12 ? 0 : b });
      const d = show(t, 10.3, 12.75, { bounce: 0.24, leave: 0.6 });
      s.put(day, { x: 0, y: -0.62, z: 0.5, rx: (1 - clamp(d)) * 1.2, s: d < 0.12 ? 0 : d });
      const k = show(t, 10.85, 12.65, { bounce: 0.34, leave: 0.55 });
      s.put(ok, { x: 0.42, y: 0.36, z: 0.5, ry: (1 - clamp(k)) * -2, s: k < 0.12 ? 0 : k });
    };
  },
});
