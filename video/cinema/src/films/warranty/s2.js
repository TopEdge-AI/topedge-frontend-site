/**
 * Unassigned queue, 8 s. The queue is a deck standing in depth: orders wait in line and none of them leaves on its own.
 * Assign is tapped, the badge turns green, that one card goes to its owner, and the next steps up to the front. The line closes behind it.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, BODY, MUTE, clamp, lerp, prog, spring, E } from '../../studio';
import { violet } from './parts.mjs';

const TAP = 2.35, OUT = 3.75, W = 600, H = 300, K1 = 0.00262;
const IDS = [['#1041', '13/09/2026'], ['#1040', '11/09/2026'], ['#1039', '11/09/2026'], ['#1038', '11/09/2026']];
export default film({
  tone: 'emerald', dur: 8, start: 0, still: 3.2, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: 0.4, pitch: 0.17, dist: 4.7, at: [0, 0.06, -0.1], open: 0.024, roll: 0.02 }],
    [0.6, { yaw: 0.16, pitch: 0.12, dist: 3.1, at: [0.04, -0.1, 0.1], open: 0.034, roll: 0.01 }, 1.7],
    [3.5, { yaw: 0.46, pitch: 0.19, dist: 4.5, at: [0.02, 0.06, -0.15], open: 0.024, roll: 0.02 }, 1.5],
    [5.9, { yaw: 0.4, pitch: 0.17, dist: 4.7, at: [0, 0.06, -0.1], open: 0.024, roll: 0.02 }, 2.0],
  ],
  build(s) {
    const st = s.studio;
    const cards = IDS.map((_, i) => st.panel({ w: W, h: H, r: 34, k: K1, d: 0.045, base: (c) => {
      const [id, day] = IDS[i];
      text(c, id, 32, 76, 48, { w: 660, track: -0.045 }); text(c, 'Warranty, no owner yet', 32, 116, 23, { fill: BODY });
      text(c, 'Placed', 32, 212, 20, { fill: MUTE }); text(c, day, 32, 246, 26, { w: 560 });
    }, parts: {
      pill: { x: 384, y: 34, w: 188, h: 54, r: 27, z: 0.14, d: 0.028, bg: '#fde9ee', draw: (c) => text(c, 'Unassigned', 94, 36, 24, { w: 620, align: 'center', fill: '#c21f45' }), back: (c) => { box(c, 0, 0, 188, 54, 0, '#16a45c'); icon(c, 'check', 24, 15, 25, '#fff', 3.2); text(c, 'Assigned', 58, 36, 24, { w: 620, fill: '#fff' }); } },
      go: { x: 372, y: 192, w: 200, h: 74, r: 37, z: 0.16, d: 0.036, bg: '#7430e8', draw: (c) => { violet(c, 200, 74); text(c, 'Assign', 100, 47, 28, { w: 640, align: 'center', fill: '#fff' }); } },
    } }));
    const head = st.piece({ w: 330, h: 78, r: 39, k: K1, d: 0.03, draw: (c, t) => {
      text(c, 'Unassigned', 34, 49, 28, { w: 640, track: -0.02 }); box(c, 214, 13, 92, 52, 26, '#7430e8');
      const k = prog(t, OUT + 0.15, OUT + 0.65, E.move) - prog(t, 6.6, 7.2, E.move); c.save(); c.beginPath(); c.rect(214, 13, 92, 52); c.clip(); text(c, '4', 260, 49 - 50 * k, 30, { w: 660, align: 'center', fill: '#fff' }); text(c, '3', 260, 99 - 50 * k, 30, { w: 660, align: 'center', fill: '#fff' }); c.restore();
    } });
    const spill = st.halo({ size: 3.4, color: '#2fe594' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const press = tapAt(t, TAP), flip = spring(t, TAP + 0.12, 0.85, 0.22), gone = prog(t, OUT, OUT + 1.0, E.move), step = spring(t, OUT + 0.3, 1.3, 0.06) - prog(t, 6.3, 7.5, E.move), late = t > 5.6;
      const back = late ? 1 - prog(t, 6.3, 7.5, E.move) : 0;
      cards.forEach((c, i) => {
        const slot = i === 0 ? 0 : i - step, x = slot * 0.055, y = -0.26 + slot * 0.185, z = 0.27 - slot * 0.29;
        // the first card returns from above as the next order into the line, and the line opens up for it
        if (i === 0 && !late) s.put(c, { x: -2.9 * gone, y: y + 0.12 * Math.sin(gone * Math.PI), z: z + 0.5 * Math.sin(gone * Math.PI * 0.6), ry: 0.9 * gone, rz: 0.06 * gone, s: gone < 0.995 ? 1 : 0 });
        else if (i === 0) s.put(c, { x, y: y + 1.7 * back, z: z + 0.35 * back, rx: -0.5 * back, s: 1 });
        else s.put(c, { x, y, z });
        c.open(i === 0 ? 0.5 : lerp(0.1, 0.5, i === 1 ? clamp(step) : 0), { go: i === 0 ? -0.05 * press : 0 });
        if (i === 0) { c.part.pill.rotation.x = late ? 0 : Math.PI * flip; if (!late) c.part.pill.position.z += 0.22 * Math.sin(prog(t, TAP + 0.12, TAP + 0.85, E.linear) * Math.PI); }
      });
      s.put(head, { x: -0.36, y: 0.83, z: 0.1, rx: 0.02 + 0.01 * wave(1) });
      spill.position.set(-0.2, -0.2, -0.8); spill.set(0.45 * prog(t, TAP + 0.15, TAP + 0.6) * (1 - prog(t, OUT + 0.1, OUT + 0.9, E.move)));
      const seen = clamp(show(t, 1.55, 3.0, { bounce: 0, dur: 0.7 })), a = cards[0].at(500, 236);
      f.set(a[0] + (1 - seen) * 0.35, -0.26 + a[1] - (1 - seen) * 0.4, 0.41, press, seen);
    };
  },
});
