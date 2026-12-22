/**
 * Lead scoring, 8 s. The real Waterfall tiers list. Priya's score card starts at 20, and every signal carries it up a tier:
 * added to cart, 60; placed an order, 80; five orders, 100. The camera climbs with her.
 */
import { film, show } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { face, TIER } from './parts.mjs';

const PK = 0.00228, W = 600, RH = 138, GAP = 16, H = 116 + 4 * (RH + GAP) + 14;
const T = [[100, 'VIP / Direct Buyer', 'Has placed 5+ orders', TIER.violet, 'package', '5 orders placed'], [80, 'Repeat Buyer', 'Has placed an order', TIER.violet, 'package', 'Order placed'], [60, 'Warm Lead', 'Added to cart', TIER.amber, 'shopping-cart', 'Added to cart'], [20, 'New Visitor', 'Sent a message', TIER.grey, 'message-circle', '']];
const UP = [0, 1.35, 2.85, 4.35], DOWN = 6.55, RY = (i) => 116 + i * (RH + GAP);
export default film({
  tone: 'violet', dur: 8, start: 0.2, still: 5.6, bloom: 1, fov: 24, room: silk('violet'),
  cam: [
    [0, { yaw: -0.3, pitch: 0.04, dist: 3.4, at: [0.02, -0.42, 0.1], open: 0.032, roll: -0.03 }],
    [1.1, { yaw: 0.02, pitch: 0.05, dist: 3.4, at: [0, -0.2, 0.1], open: 0.032, roll: 0 }, 1.4],
    [2.6, { yaw: 0.26, pitch: 0.05, dist: 3.4, at: [0, 0.08, 0.1], open: 0.032, roll: 0.025 }, 1.4],
    [4.15, { yaw: -0.16, pitch: 0.0, dist: 3.25, at: [0.07, 0.32, 0.12], open: 0.034, roll: -0.015 }, 1.6],
    [6.45, { yaw: -0.3, pitch: 0.04, dist: 3.4, at: [0.02, -0.42, 0.1], open: 0.032, roll: -0.03 }, 1.4],
  ],
  build(s) {
    const { art } = s, st = s.studio;
    const lvl = (t) => UP.slice(1).reduce((a, u) => a + spring(t, u, 1.0, 0.14), 0) * (1 - prog(t, DOWN, DOWN + 1.1, E.move)); // 0..3 from the bottom
    const p = st.panel({ w: W, h: H, r: 42, k: PK, d: 0.055, base: (c) => text(c, 'Lead score', 36, 78, 40, { w: 650, track: -0.04 }), parts: Object.fromEntries(T.map(([n, name, rule, col], i) => [`r${i}`, { x: 22, y: RY(i), w: W - 44, h: RH, r: 30, z: 0.05, draw: (c, t) => {
      const on = clamp(1 - Math.abs(lvl(t) - (3 - i)) * 1.6);
      box(c, 1.5, 1.5, W - 47, RH - 3, 29, '#fff', HAIR, 2); if (on > 0) { c.globalAlpha = on * 0.1; box(c, 0, 0, W - 44, RH, 30, col); c.globalAlpha = on; box(c, 2.5, 2.5, W - 49, RH - 5, 28, null, col, 4); c.globalAlpha = 1; }
      text(c, `${n}`, 28, 66, 40, { w: 640, fill: col, track: -0.03 }); text(c, name, n === 100 ? 108 : 92, 64, 29, { w: 640, track: -0.035 }); text(c, rule, 28, 108, 24, { fill: MUTE });
    } }])) });
    // Priya's score card
    const card = st.piece({ w: 226, h: 176, r: 34, k: PK, d: 0.034, draw: (c, t) => {
      const l = clamp(lvl(t), 0, 3), i = Math.min(2, Math.floor(l)), n = lerp([20, 60, 80, 100][i], [20, 60, 80, 100][i + 1], l - i), col = n > 70 ? TIER.violet : n > 45 ? TIER.amber : TIER.grey;
      box(c, 1.5, 1.5, 223, 173, 33, '#fff', HAIR, 2); face(c, art.priya, 20, 28, 66); text(c, `${Math.round(n)}`, 148, 84, n > 99.4 ? 58 : 66, { w: 650, align: 'center', track: -0.05 });
      box(c, 22, 130, 182, 16, 8, '#ece9f1'); box(c, 22, 130, 1.82 * n, 16, 8, col);
    } });
    const sig = T.slice(0, 3).map(([, , , col, ic, label]) => st.piece({ w: 318, h: 84, r: 42, k: PK, d: 0.03, bg: '#17131f', draw: (c) => { icon(c, ic, 28, 26, 32, '#fff', 2.1); text(c, label, 76, 53, 28, { w: 600, fill: '#fff', track: -0.025 }); } }));
    const spill = st.halo({ size: 2.6, color: '#9a5cff' });
    return (t, wave) => {
      s.put(p, { y: 0.0, z: -0.1, ry: 0.01 * wave(1) }); p.open(0.4);
      const l = lvl(t), y = (n) => p.at(0, RY(3 - n) + RH / 2)[1], yy = lerp(y(0), y(3), l / 3), mv = UP.slice(1).reduce((a, u) => a + Math.sin(prog(t, u, u + 0.75, E.linear) * Math.PI), 0) + Math.sin(prog(t, DOWN, DOWN + 1.1, E.linear) * Math.PI);
      T.forEach((_, i) => { p.part[`r${i}`].position.z += 0.07 * clamp(1 - Math.abs(l - (3 - i)) * 1.6); });
      s.put(card, { x: 0.44, y: yy, z: 0.2 + 0.16 * mv, ry: -0.12, rx: -0.12 * mv, s: 1 });
      // each signal drops into the card and pushes it up
      sig.forEach((g, i) => { const u = UP[3 - i], k = show(t, u - 0.95, 1e9, { dur: 0.8, bounce: 0.15 }), hit = prog(t, u - 0.12, u + 0.22, E.exit); const n = 2 - i;
        s.put(g, { x: lerp(0.16 + 1.2 * (1 - k), 0.44, hit), y: y(n) + lerp(i === 2 ? -0.27 : -0.34, -0.05, hit), z: lerp(0.5, 0.24, hit), ry: -0.5 * (1 - clamp(k)) , s: t > u - 0.95 && hit < 1 ? 1 - 0.75 * hit : 0 }); });
      spill.position.set(0.3, y(3), -0.5); spill.set(0.8 * prog(t, UP[3] + 0.2, UP[3] + 0.9) * (1 - prog(t, DOWN - 0.2, DOWN + 0.5)));
    };
  },
});
