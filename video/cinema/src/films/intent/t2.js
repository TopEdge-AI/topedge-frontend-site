/**
 * Matched, so the flow answers, 7.5 s. The shopper's message is the top fold of a leaflet. It drops open by itself:
 * the intent it matched, the flow that starts, and last the AI bill, zero. The camera falls with it, then takes it all in.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, tag, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../brain/base.mjs';
import { badge, grad, tick, ticks, PI, WA, SOFT } from '../brain/parts.mjs';

const AT = [1.0, 1.85, 2.75], BACK = 6.3, K = 0.0028, W = 520, H = [112, 142, 142, 168];
export default film({
  tone: 'rose', dur: 7.5, start: 0.2, still: 4.9, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: -0.18, pitch: 0.06, dist: 3.75, at: [0, 0.42, 0.05], open: 0.024 }],
    [0.9, { yaw: 0.36, pitch: 0.16, dist: 3.75, at: [0, 0.24, 0.1], open: 0.028, roll: 0.03 }, 1.3],
    [2.2, { yaw: 0.2, pitch: -0.04, dist: 3.75, at: [0, -0.3, 0.1], open: 0.026, roll: 0.01 }, 1.4],
    [3.9, { yaw: -0.14, pitch: 0.04, dist: 4.55, at: [0, 0, 0], open: 0.018 }, 1.5],
    [6.05, { yaw: -0.18, pitch: 0.06, dist: 3.75, at: [0, 0.42, 0.05], open: 0.024 }, 1.4],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const paint = [
      (c) => { c.drawImage(art.whatsapp, 26, 27, 58, 58); text(c, 'Where is my order?', 104, 68, 37, { w: 560, track: -0.035 }); ticks(c, W - 48, 84); },
      (c) => { badge(c, 'target', 26, 34, 74); text(c, 'Intent matched', 122, 58, 23, { fill: MUTE }); text(c, 'Shipping', 121, 102, 39, { w: 650, track: -0.04 }); tag(c, '94%', W - 26, 45, { size: 27, align: 'right', bg: '#7430e8', fg: '#fff' }); },
      (c) => { badge(c, 'git-branch', 26, 34, 74); text(c, 'Flow started', 122, 58, 23, { fill: MUTE }); text(c, 'Order status', 121, 102, 39, { w: 650, track: -0.04 }); box(c, W - 88, 41, 60, 60, 30, '#16a45c'); tick(c, W - 58, 71, 34); },
      (c, t) => { grad(c, W, H[3], '#8a4dff', '#5a1cc9'); text(c, '₹0', 30, 122, 112, { w: 690, fill: '#fff', track: -0.06 }); text(c, 'AI tokens', 206, 78, 34, { w: 620, fill: '#fff', track: -0.03 }); text(c, 'not used', 206, 118, 34, { w: 500, fill: '#dccbff', track: -0.03 }); },
    ];
    const root = new s.Group(); s.stage.add(root);
    const seg = []; let parent = root;
    H.forEach((h, i) => { // each fold hangs from the bottom edge of the one above
      const g = new s.Group(); parent.add(g); const m = st.piece({ w: W, h, r: 26, k: K, d: 0.03, res: 3, bg: i ? '#ffffff' : WA, edge: i === 3 ? '#6421d8' : i ? '#ffffff' : '#eefbe6', parent: g, draw: paint[i], back: (c) => { c.fillStyle = i === 3 ? '#6421d8' : '#f4eefc'; c.fillRect(0, 0, W, h); } });
      m.position.y = (-h * K) / 2; seg.push({ g, m }); parent = g;
    });
    const total = H.reduce((a, b) => a + b + 5, 0) * K, spill = st.halo({ size: 3.4, color: '#a678ff' });
    return (t, wave) => {
      s.put(root, { y: total / 2 + 0.008 * wave(1), z: 0.02, rx: -0.02, ry: 0.015 * wave(1, 1) });
      const open = AT.map((a, i) => clamp(spring(t, a, 1.15, 0.22), 0, 1.3) * (1 - prog(t, BACK + (2 - i) * 0.16, BACK + 0.55 + (2 - i) * 0.16, E.move)));
      seg.forEach(({ g, m }, i) => {
        if (!i) return; const k = open[i - 1], dir = i % 2 ? 1 : -1; // folds back, forward, back: an accordion behind the message
        g.position.set(0, -H[i - 1] * K - 0.014 * clamp(k), dir * -0.034 * (1 - clamp(k))); g.rotation.x = dir * PI * (1 - k);
        g.visible = k > 0.004;
      });
      spill.position.set(0, -0.5, -0.6); spill.set(0.35 * open[2]);
    };
  },
});
