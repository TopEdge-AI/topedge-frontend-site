/** The chat button floats on the store page. One tap and WhatsApp opens. */
import { film, show, prog, spring, tapAt, thread, onPhone, text, image, icon, box, clamp, lerp, E } from '../../kit';

export default film({
  tone: 'amber', dur: 6, start: 0.7, still: 3.9,
  cam: [[0, { yaw: -0.14, dist: 4.0 }]],
  build(s) {
    const phone = s.phone((c, t) => {
      box(c, 0, 0, 393, 852, 0, '#ffffff'); text(c, 'Urban Thread', 196, 100, 30, { w: 600, align: 'center', track: -0.035 }); box(c, 134, 12, 125, 36, 18, '#000');
      image(c, s.art.photo, 20, 130, 353, 430, 28, 0.3); text(c, '₹2,419', 24, 626, 46, { w: 600, track: -0.045 }); box(c, 24, 654, 200, 18, 9, '#ebe5da'); box(c, 24, 748, 345, 66, 33, '#0b0a10');
      const k = prog(t, 1.85, 2.45, E.move) - prog(t, 4.85, 5.4, E.move);
      if (k > 0) { c.save(); c.translate(0, 852 * (1 - k)); thread(c, t, [{ at: 2.75, me: true, text: 'Is M in stock?' }, { at: 3.6, typing: 0.5, photo: s.art.photo, text: 'Yes, M is in stock.' }], { time: '4:52', size: 28 }); c.restore(); }
    });
    const wa = s.tile('whatsapp', { size: 0.3, pad: 0.1, d: 0.08 }), f = s.finger({ size: 0.1 });
    return (t, wave) => {
      s.put(phone, { x: 0, y: 0, z: 0.05, ry: -0.05 + 0.02 * wave(1), rx: -0.02 - 0.01 * tapAt(t, 1.6), s: 1.14 });
      const p = tapAt(t, 1.6), open = prog(t, 1.75, 2.3, E.move) - spring(t, 5.38, 0.45, 0.16), nudge = Math.sin(prog(t, 0.35, 0.95, E.linear) * Math.PI * 3) * (1 - prog(t, 0.35, 0.95));
      s.put(wa, { x: 0.3, y: -0.38, z: 0.24 - 0.06 * p, rz: nudge * 0.14, s: open > 0.95 ? 0 : (1 - open) * (1 - 0.06 * p) });
      const g = show(t, 0.75, 2.25, { bounce: 0, leave: 0.45 });
      f.set(0.33 + (1 - clamp(g)) * 0.25, -0.41 - (1 - clamp(g)) * 0.35, 0.3 - 0.06 * p, p, g);
    };
  },
});
