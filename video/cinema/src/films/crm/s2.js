/**
 * Customer 360, 8 s. The profile is a real three-sided block. The tabs under Priya's name turn it: her orders, her WhatsApp thread, her campaigns,
 * each full size and in focus as its face comes round. A full circle later we are back at the start.
 */
import { film, tapAt, show, image } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { pill, face, line } from './parts.mjs';

const K = 0.00262, W = 580, H = 390, R = (W * K) / (2 * Math.sqrt(3)) + 0.02, TURN = [1.55, 4.05, 6.55];
const TAB = ['Orders', 'WhatsApp', 'Campaigns'];
export default film({
  tone: 'rose', dur: 8, start: 0.1, still: 3.2, bloom: 1, fov: 24, room: silk('rose'),
  cam: [
    [0, { yaw: -0.14, pitch: 0.1, dist: 4.5, at: [0, -0.02, 0.1], open: 0.026, roll: -0.012 }],
    [1.3, { yaw: 0.16, pitch: 0.12, dist: 4.6, at: [0, -0.02, 0.1], open: 0.026, roll: 0.012 }, 1.8],
    [3.8, { yaw: -0.02, pitch: 0.04, dist: 4.45, at: [0, -0.02, 0.1], open: 0.026, roll: 0 }, 1.8],
    [6.2, { yaw: -0.14, pitch: 0.1, dist: 4.5, at: [0, -0.02, 0.1], open: 0.026, roll: -0.012 }, 1.6],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const turn = (t) => TURN.reduce((a, u) => a + spring(t, u, 1.25, 0.1), 0); // 0..3
    const near = (t, i) => clamp(1 - Math.min(Math.abs(turn(t) - i), Math.abs(turn(t) - 3 - i)) * 1.5);
    const head = st.panel({ w: 640, h: 226, r: 40, k: K, d: 0.05, base: (c) => { face(c, art.priya, 30, 26, 88); text(c, 'Priya Sharma', 138, 68, 38, { w: 650, track: -0.04 }); text(c, '+91 98200 12345', 138, 102, 24, { fill: MUTE }); pill(c, '100 VIP', 608, 48, { size: 25, kind: 'violet', align: 'right' }); }, parts: {
      ...Object.fromEntries(TAB.map((n, i) => [`t${i}`, { x: 26 + [0, 178, 392][i], y: 142, w: [166, 202, 196][i], h: 62, r: 31, z: 0.08, d: 0.022, bg: '#f6f3fa', draw: (c, t) => { const o = near(t, i), w = [166, 202, 196][i]; c.globalAlpha = o; box(c, 0, 0, w, 62, 31, VIOLET); c.globalAlpha = 1; text(c, n, w / 2 , 40, 25, { w: 620, align: 'center', fill: o > 0.5 ? '#fff' : '#5d5868', track: -0.03 }); } }])),
    } });
    const row = (c, y, a, b, right, kind) => { text(c, a, 34, y + 42, 32, { w: 640, track: -0.035 }); text(c, b, 34, y + 76, 24, { fill: MUTE }); if (kind) pill(c, right, W - 32, y + 27, { size: 25, kind, align: 'right' }); };
    const faces = [
      (c) => { image(c, art.photo, 30, 30, 100, 100, 22, 0.3); text(c, 'Order #1042', 152, 74, 34, { w: 650, track: -0.035 }); text(c, 'Sky Linen Shirt', 152, 109, 25, { fill: MUTE }); pill(c, '₹2,419', W - 30, 52, { size: 28, kind: 'ok', align: 'right' }); line(c, 30, 160, W - 60);
        text(c, '6x', 34, 262, 74, { w: 650, fill: '#6326cf', track: -0.05 }); text(c, 'orders', 34, 304, 25, { fill: MUTE }); text(c, '₹18,450', 210, 262, 74, { w: 650, fill: '#0b7a45', track: -0.05 }); text(c, 'spent', 214, 304, 25, { fill: MUTE }); },
      (c) => { box(c, 0, 0, W, H, 0, '#efe7dc'); box(c, 176, 34, 374, 74, 22, '#d6f7c6'); text(c, 'Does it run small?', 200, 81, 33); box(c, 30, 128, 430, 116, 22, '#fff'); text(c, 'It is true to size, Priya.', 54, 176, 31); text(c, 'M should fit you.', 54, 216, 31); box(c, 330, 264, 220, 74, 22, '#d6f7c6'); text(c, 'Ordered!', 356, 311, 33); },
      (c) => { row(c, 22, 'New arrivals', 'Tapped Shop now', 'Read', 'cyan'); line(c, 30, 126, W - 60); row(c, 132, 'VIP early access', 'Placed order #1042', 'Ordered', 'ok'); line(c, 30, 240, W - 60); row(c, 246, 'Welcome offer', 'Opted in on the store', 'Read', 'cyan'); },
    ];
    const drum = new s.Group(); s.stage.add(drum);
    faces.forEach((draw, i) => { const a = (i * Math.PI * 2) / 3, g = st.piece({ w: W, h: H, r: 34, k: K, d: 0.03, draw: (c) => draw(c), parent: drum }); g.position.set(Math.sin(a) * R, 0, Math.cos(a) * R); g.rotation.y = a; });
    const f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const k = turn(t), mv = TURN.reduce((a, u) => a + Math.sin(prog(t, u, u + 0.85, E.linear) * Math.PI), 0);
      s.put(head, { y: 0.52, z: 0.42, rx: -0.04, ry: 0.012 * wave(1) }); head.open(0.4); TAB.forEach((_, i) => { head.part[`t${i}`].position.z += 0.05 * near(t, i); });
      s.put(drum, { y: -0.34, z: -0.13 - 0.16 * mv, rx: 0.02 + 0.03 * mv, ry: (-k * Math.PI * 2) / 3, s: 1 });
      const seen = TURN.reduce((a, u) => a + show(t, u - 0.75, u + 0.4, { bounce: 0, dur: 0.5 }), 0), i = TURN.findIndex((u) => t < u + 0.5), n = i < 0 ? 0 : (i + 1) % 3, at = head.at([110, 305, 516][n], 186);
      f.set(at[0], 0.52 + at[1] - 0.25 * (1 - clamp(seen)), 0.6, TURN.reduce((a, u) => Math.max(a, tapAt(t, u - 0.05)), 0), clamp(seen));
    };
  },
});
