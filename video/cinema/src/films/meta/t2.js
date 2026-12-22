/**
 * Blueprints, 8 s. "Cart recovery, order confirmation and COD to prepaid templates, prefilled with product headers."
 * The live product header hangs in the air and never moves. The three blueprint messages shuffle through behind it,
 * and each one arrives empty at the top and is completed by the same shirt pressing into it.
 */
import { film, image } from '../../kit';
import { silk, box, text, icon, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, lift as raise } from './parts.mjs';

const PK = 0.00262, W = 560, H = 640, PH = 262, LEG = 8 / 3, GO = 1.75;
const CARDS = [
  ['Cart recovery', null, ['Hi ', 'first_name', ', your cart'], 'is saved. We kept your size.', 'external-link', 'Complete checkout'],
  ['Order confirmation', null, ['Thank you, ', 'first_name', '.'], 'Order #1042 is confirmed.', 'truck', 'Track order'],
  ['COD to prepaid', 'Growth and Scale', ['Hi ', 'first_name', ', pay by UPI'], 'or card, shipping is on us.', 'indian-rupee', 'Pay now'],
];
export default film({
  tone: 'coral', dur: 8, start: 0.6, still: 3.9, bloom: 1, fov: 24, room: silk('coral'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.07, dist: 4.35, at: [0.02, -0.01, 0], open: 0.022, roll: 0.012 }],
    [1.6, { yaw: -0.22, pitch: 0.1, dist: 4.0, at: [0, 0, 0.05], open: 0.026, roll: -0.015 }, 2.6],
    [4.8, { yaw: 0.26, pitch: 0.07, dist: 4.35, at: [0.02, -0.01, 0], open: 0.022, roll: 0.012 }, 3.0],
  ],
  build(s) {
    const st = s.studio, { art } = s;
    const cards = CARDS.map(([title, plan, [a, v, b], l2, ic, cta]) => {
      const x0 = 46, wa = tw(a, 29), wv = tw(v, 26, 600) + 26;
      const p = st.panel({ w: W, h: H, r: 40, k: PK, base: (c) => {
        box(c, 28, 28, 56, 56, 17, '#e5f7ec'); c.drawImage(art.whatsapp, 38, 38, 36, 36);
        text(c, title, 100, 66, 31, { w: 640, track: -0.035 });
        if (plan) { const w = tw(plan, 19, 600) + 30; box(c, W - 28 - w, 36, w, 40, 20, '#efe7ff'); text(c, plan, W - 28 - w / 2, 63, 19, { w: 600, align: 'center', fill: '#6326cf' }); }
        box(c, 28, 104, W - 56, PH, 24, '#f6f4fa'); c.setLineDash([10, 9]); c.strokeStyle = '#b9a6ee'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(30, 106, W - 60, PH - 4, 22); c.stroke(); c.setLineDash([]);
        text(c, 'Live product header', W / 2, 104 + PH / 2 + 9, 25, { w: 560, align: 'center', fill: '#7c5ad0' });
        text(c, a, x0, 432, 29); text(c, b, x0 + wa + wv + 5, 432, 29); text(c, l2, x0, 478, 29);
      }, parts: {
        name: { x: x0 + wa + 4, y: 402, w: wv, h: 42, r: 13, z: 0.04, d: 0.022, bg: '#efe7ff', draw: (c) => text(c, v, wv / 2, 30, 26, { w: 600, align: 'center', fill: '#6326cf' }) },
        cta: { x: 28, y: 524, w: W - 56, h: 84, r: 24, z: 0.05, draw: (c) => { c.strokeStyle = HAIR; c.lineWidth = 2.5; c.beginPath(); c.roundRect(1.5, 1.5, W - 59, 81, 23); c.stroke(); const w = tw(cta, 29, 620) + 42, x = (W - 56 - w) / 2; icon(c, ic, x, 27, 30, '#12894c', 2.3); text(c, cta, x + 42, 52, 29, { w: 620, fill: '#12894c' }); } },
      } });
      return p;
    });
    const head = st.piece({ w: W - 56, h: PH, r: 24, k: PK, d: 0.03, res: 3, draw: (c) => {
      image(c, art.photo, 0, 0, W - 56, PH, 0, 0.13);
      const g = c.createLinearGradient(0, PH - 100, 0, PH); g.addColorStop(0, 'rgba(12,10,20,0)'); g.addColorStop(1, 'rgba(12,10,20,.72)'); c.fillStyle = g; c.fillRect(0, PH - 100, W, 100);
      text(c, 'Sky Linen Shirt', 24, PH - 24, 28, { w: 620, fill: '#fff', track: -0.025 }); text(c, '₹2,419', W - 80, PH - 24, 28, { w: 640, align: 'right', fill: '#fff', track: -0.025 });
    } });
    const hy = (H / 2 - 104 - PH / 2) * PK;
    return (t, wave) => {
      let lift = 0;
      cards.forEach((p, i) => {
        // each card's own clock: front at 0..GO, leaves to the back, then moves up twice
        const u = (((t - i * LEG) % 8) + 8) % 8;
        const away = prog(u, GO, GO + 1.05, E.move), m1 = spring(u, LEG + GO + 0.1, 1.0, 0.06), m2 = spring(u, 2 * LEG + GO + 0.1, 1.0, 0.06), depth = u < GO + 1.05 ? 2 * away : 2 - m1 - m2;
        const side = Math.sin(away * Math.PI);
        s.put(p, { x: -1.28 * side + depth * 0.075, y: depth * 0.095 + 0.005 * wave(1), z: -depth * 0.3 + (u < GO + 1.05 ? 0.18 * side * (1 - away) : 0), ry: -0.75 * side, rz: 0.05 * side });
        raise(p, 0.5 + 0.5 * clamp(1 - depth));
        lift = Math.max(lift, prog(u, GO - 0.35, GO + 0.1, E.move) * (1 - prog(u, GO + 0.75, GO + 1.0, E.exit)));
      });
      s.put(head, { y: hy + 0.03 * lift + 0.005 * wave(1), z: 0.052 + 0.34 * lift, rx: -0.07 * lift, s: 1 + 0.02 * lift });
    };
  },
});
