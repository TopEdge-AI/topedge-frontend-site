/**
 * Segments in-product, 8 s. The three dots on "Repeat buyers" open the real row menu, Launch campaign is tapped,
 * and the row itself lifts off the Segments list, splits in two and plugs into a campaign and a journey. No file ever leaves.
 */
import { film, show, tapAt } from '../../kit';
import { silk, label, box, text, icon, INK, VIOLET, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { pill, line, violet, carry, tick } from './parts.mjs';

const PK = 0.0027, W = 560, H = 560, RW = 516, RH = 96, DOTS = 1.0, PICK = 2.35, FLY = 2.6, DOCK = 3.75, BACK = 6.5;
const SEG = [['Purchased at least once', '2,290'], ['Exactly 1 order', '1,514'], ['Repeat buyers', '776'], ['Abandoned cart', '331']];
const row = (c, [n, k], on = 0) => { box(c, 1.5, 1.5, RW - 3, RH - 3, 24, '#fff', on ? VIOLET : HAIR, on ? 3 : 2); text(c, n, 26, 58, 28, { w: 620, track: -0.03 }); pill(c, k, RW - 80, 27, { size: 22, kind: 'ok', align: 'right' }); };
export default film({
  tone: 'amber', dur: 8, start: 0.1, still: 5.3, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.1, dist: 3.9, at: [0, 0, 0], open: 0.028, roll: 0.02 }],
    [0.35, { yaw: 0.34, pitch: 0.12, dist: 3.15, at: [0.2, -0.27, 0.1], open: 0.036, roll: 0.03 }, 1.5],
    [2.5, { yaw: -0.2, pitch: 0.06, dist: 4.0, at: [0, 0, 0], open: 0.026, roll: -0.01 }, 1.5],
    [4.2, { yaw: -0.3, pitch: 0.05, dist: 3.6, at: [0, 0, 0.05], open: 0.026, roll: -0.015 }, 2.2],
    [6.5, { yaw: 0.26, pitch: 0.1, dist: 3.9, at: [0, 0, 0], open: 0.028, roll: 0.02 }, 1.4],
  ],
  build(s) {
    const st = s.studio, RY = (i) => 122 + i * 106;
    const p = st.panel({ w: W, h: H, r: 40, k: PK, d: 0.055, base: (c) => { text(c, 'Segments', 34, 76, 40, { w: 640, track: -0.04, fill: VIOLET }); }, parts: {
      ...Object.fromEntries([0, 1, 3].map((i) => [`r${i}`, { x: 22, y: RY(i), w: RW, h: RH, r: 25, z: 0.07 + 0.03 * i, draw: (c) => { row(c, SEG[i]); icon(c, 'more-horizontal', RW - 56, 34, 30, '#a49dae', 2.4); } }])),
      sync: { x: 392, y: 34, w: 146, h: 58, r: 29, z: 0.14, d: 0.024, bg: '#7430e8', draw: (c) => { violet(c, 146, 58); text(c, 'New', 88, 38, 24, { w: 620, align: 'center', fill: '#fff' }); icon(c, 'plus', 34, 17, 24, '#fff', 2.6); } },
    } });
    const mine = [0, 1].map((n) => st.piece({ w: RW, h: RH, r: 25, k: PK, d: 0.03, draw: (c, t) => { const o = prog(t, DOTS, DOTS + 0.2) * (1 - prog(t, BACK, BACK + 0.5)), g = prog(t, FLY, FLY + 0.3) * (1 - prog(t, BACK, BACK + 0.5)); row(c, SEG[2], o); c.globalAlpha = 1 - g; icon(c, 'more-horizontal', RW - 56, 34, 30, o > 0.5 ? VIOLET : '#a49dae', 2.6); c.globalAlpha = g; if (g > 0) { c.beginPath(); c.arc(RW - 42, RH / 2, 19, 0, 7); c.fillStyle = OK; c.fill(); tick(c, RW - 55, RH / 2 - 13, 26, g); } c.globalAlpha = 1; } }));
    const menu = st.piece({ w: 330, h: 168, r: 26, k: PK, d: 0.03, draw: (c, t) => {
      const on = prog(t, PICK - 0.3, PICK - 0.1); box(c, 12, 88, 306, 68, 18, `rgba(124,58,237,${0.13 * on})`);
      icon(c, 'pencil', 30, 32, 28, MUTE, 2); text(c, 'Edit', 76, 56, 27, { w: 550 }); icon(c, 'rocket', 30, 108, 28, VIOLET, 2); text(c, 'Launch campaign', 76, 132, 27, { w: 620, fill: '#6326cf', track: -0.025 });
    } });
    // where the row goes
    const DEST = [['Campaign', 'Send to', 'megaphone', '#f0e8ff', VIOLET], ['Journey', 'Starts for', 'git-branch', '#e3f9ec', OK]];
    const dest = DEST.map(([n, sub, ic, bg, fg]) => st.panel({ w: W, h: 276, r: 38, k: PK, d: 0.05, base: (c, t) => {
      box(c, 28, 28, 72, 72, 22, bg); icon(c, ic, 46, 46, 36, fg, 2.1); text(c, n, 120, 76, 36, { w: 650, track: -0.04 });
      label(c, sub, 30, 146, 25); c.setLineDash([12, 10]); box(c, 22, 158, RW, RH, 25, '#faf8fd', '#cfc6e0', 2.5); c.setLineDash([]);
    }, parts: { live: { x: 414, y: 38, w: 122, h: 54, r: 27, z: 0.14, d: 0.022, bg: '#f3f1f6', draw: (c) => text(c, 'Draft', 61, 36, 24, { w: 600, align: 'center', fill: MUTE }), back: (c) => { box(c, 0, 0, 122, 54, 0, '#16a45c'); text(c, 'Ready', 61, 36, 24, { w: 640, align: 'center', fill: '#fff' }); } } } }));
    const rest = new s.Group(); rest.position.z = -0.1; rest.rotation.x = -0.02;
    const spill = st.halo({ size: 3.6, color: '#24e08c' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const go = prog(t, FLY + 0.1, FLY + 1.1, E.move) * (1 - prog(t, BACK, BACK + 0.95, E.move));
      s.put(p, { y: 0.006 * wave(1) - 1.75 * go, z: -0.1 - 0.35 * go, rx: -0.02 - 0.7 * go, s: go < 0.98 ? 1 : 1 }); p.visible = go < 0.97; p.open(0.35 + 0.35 * prog(t, 0.4, 1.4, E.move) * (1 - go));
      dest.forEach((d, i) => {
        const k = show(t, FLY + 0.15 + i * 0.14, BACK + 0.75 - i * 0.1, { dur: 1.2, bounce: 0.07, leave: 0.65 });
        s.put(d, { x: 0, y: (i ? -0.405 : 0.405) + (1 - k) * 1.7, z: -0.05, rx: (1 - clamp(k)) * 0.9, ry: 0.01 * wave(1, i), s: 1 }); d.visible = k > 0.01;
        const ok = spring(t, DOCK + 0.1 + i * 0.35, 0.8, 0.2); d.open(0.4); d.part.live.rotation.x = Math.PI * ok; d.part.live.position.z += 0.16 * Math.sin(prog(t, DOCK + 0.1 + i * 0.35, DOCK + 0.7 + i * 0.35, E.linear) * Math.PI);
      });
      const lift = prog(t, DOTS - 0.1, DOTS + 0.35, E.move) * 0.1;
      mine.forEach((m, i) => {
        const back = prog(t, BACK + 0.25 - i * 0.25, BACK + 1.1 - i * 0.2, E.move), k = prog(t, FLY + 0.1 + i * 0.12, DOCK + i * 0.35, E.move) * (1 - back);
        carry(m, rest, p.at(W / 2, RY(2) + RH / 2, 0.05 + lift * (1 - back) + 0.004 * (1 - i)), dest[i], dest[i].at(W / 2, 158 + RH / 2, 0.03), k, { arc: 0.5 }); m.visible = i === 0 || k > 0.02;
      });
      const mk = show(t, DOTS + 0.08, PICK + 0.55, { dur: 0.7, bounce: 0.14, leave: 0.3 }), at = p.at(W - 175, RY(2) + RH + 60, 0.3);
      s.put(menu, { x: at[0], y: at[1] + 0.12 * (1 - clamp(mk)), z: at[2], rx: -0.9 * (1 - clamp(mk)), s: mk > 0.01 ? lerp(0.7, 1, mk) * clamp(mk * 3) : 0 });
      const seen = show(t, 0.35, PICK + 0.45, { bounce: 0, dur: 0.6 }), a = p.at(W - 60, RY(2) + RH / 2), b = p.at(W - 130, RY(2) + RH + 96), g = prog(t, DOTS + 0.4, PICK - 0.25, E.move);
      f.set(lerp(a[0], b[0], g) + (1 - clamp(seen)) * 0.3, lerp(a[1], b[1], g) - (1 - clamp(seen)) * 0.4, lerp(0.16, 0.36, g), Math.max(tapAt(t, DOTS), tapAt(t, PICK)), clamp(seen));
      spill.position.set(0, 0, -0.6); spill.set(0.6 * prog(t, DOCK + 0.2, DOCK + 0.8) * (1 - prog(t, BACK - 0.2, BACK + 0.5)));
    };
  },
});
