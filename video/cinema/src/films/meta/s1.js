/**
 * Statuses and sync, 8 s. "See draft, pending, approved and rejected at a glance. Sync from Meta when templates were
 * created outside." Two templates wait behind frosted glass, in Meta's own manager. One tap on sync and the list opens
 * a gap; they slide out from behind the glass, turn sharp, and land in the list with their real status.
 */
import { film, tapAt, show } from '../../kit';
import { silk, box, text, icon, VIOLET, BODY, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { status, tw, lift } from './parts.mjs';

const PK = 0.0026, W = 680, H = 610, RW = 632, RH = 84, TOP = 122, GAP = 94;
const ROWS = [['Cart Recovery 1', 'Approved', 0, 0], ['Diwali Sale 2026', 'In review', 1, 1], ['Order Confirmation', 'Approved', null, 2], ['Shipping Update', 'Rejected', null, 3], ['Welcome Offer 10', 'Draft', 2, 4]];
const TAP = 1.25, COME = 1.95, BACK = 6.75, PX = -0.16;
export default film({
  tone: 'sky', dur: 8, start: 0.4, still: 5.4, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: 0.3, pitch: 0.08, dist: 4.35, at: [0.12, 0, 0], open: 0.022, roll: 0.012 }],
    [1.5, { yaw: 0.44, pitch: 0.06, dist: 3.55, at: [0.42, -0.1, 0], open: 0.032, roll: 0.02 }, 1.5],
    [3.45, { yaw: -0.16, pitch: 0.05, dist: 4.3, at: [0.0, 0, 0], open: 0.02 }, 1.7],
    [6.5, { yaw: 0.3, pitch: 0.08, dist: 4.35, at: [0.12, 0, 0], open: 0.022, roll: 0.012 }, 1.45],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => 1 - prog(t, BACK, BACK + 0.8, E.move);
    const n = (t) => 3 + Math.round(prog(t, COME + 0.75, COME + 0.76)) + Math.round(prog(t, COME + 1.1, COME + 1.11)) - (t > BACK + 0.35 ? 2 : 0);
    const p = st.panel({ w: W, h: H, r: 40, k: PK, base: (c, t) => {
      text(c, 'WhatsApp', 32, 76, 38, { w: 560, track: -0.04 }); text(c, 'templates', 32 + tw('WhatsApp ', 38, 560, -0.04), 76, 38, { w: 560, fill: VIOLET, track: -0.04 });
      box(c, 384, 40, 54, 54, 27, '#f3f1f6'); text(c, String(n(t)), 411, 76, 25, { w: 600, align: 'center', fill: BODY });
    }, parts: { sync: { x: W - 208, y: 34, w: 184, h: 66, r: 33, z: 0.09, d: 0.03, bg: '#f4eeff', draw: (c, t) => {
      c.strokeStyle = '#d6c5fb'; c.lineWidth = 3; c.beginPath(); c.roundRect(1.5, 1.5, 181, 63, 32); c.stroke();
      c.save(); c.translate(48, 33); c.rotate(prog(t, TAP, TAP + 1.9, E.move) * Math.PI * 4); icon(c, 'refresh-cw', -16, -16, 32, VIOLET, 2.4); c.restore(); text(c, 'Sync', 82, 43, 29, { w: 620, fill: VIOLET, track: -0.02 });
    } } } });
    const X = 0, slot = (i) => (H / 2 - TOP - RH / 2 - i * GAP) * PK;
    const rows = ROWS.map(([name, stat]) => {
      const g = st.piece({ w: RW, h: RH, r: 24, k: PK, d: 0.022, res: 3, parent: p, draw: (c) => { c.strokeStyle = HAIR; c.lineWidth = 2; c.beginPath(); c.roundRect(1, 1, RW - 2, RH - 2, 23); c.stroke(); box(c, 16, 14, 56, 56, 17, '#f2ecff'); icon(c, 'layout-template', 30, 28, 28, VIOLET, 2); text(c, name, 90, 52, 28, { w: 620, track: -0.03 }); } });
      g.pill = st.piece({ w: 170, h: 54, r: 27, k: PK, d: 0.024, res: 3, parent: g, draw: (c) => status(c, stat, 170, 54) });
      return g;
    });
    // Meta's side: a tall sheet of glass
    const door = new s.Group(); s.stage.add(door);
    const glass = st.pane({ w: 0.98, h: 1.72, r: 0.13, d: 0.07, frost: 3.1, tint: '#d3e4ff', wash: 0.16, parent: door });
    const badge = st.piece({ w: 116, h: 116, r: 36, k: PK, d: 0.05, res: 3, parent: door, draw: (c) => c.drawImage(art.meta, 22, 22, 72, 72) });
    const f = s.finger({ size: 0.13 });
    return (t, wave) => {
      s.put(p, { x: PX, y: 0.006 * wave(1) }); lift(p, 1, { sync: -0.06 * tapAt(t, TAP) });
      ROWS.forEach(([, , from, to], i) => {
        const g = rows[i], late = i === 3 ? 0.35 : 0;
        const k = from === null ? spring(t, COME + late, 1.25, 0.08) * home(t) : 0, move = from === null ? 1 : spring(t, COME - 0.3, 1.1, 0.12) * home(t);
        const y = slot(from === null ? to : lerp(from, to, move));
        const glance = Math.exp(-(((t - 5.0 - i * 0.16) / 0.13) ** 2));
        if (from === null) g.position.set(lerp(1.5, X, k), y, 0.05 + lerp(-0.42, 0, clamp(k * 1.6)) + 0.22 * Math.sin(clamp(k) * Math.PI));
        else g.position.set(X, y, 0.05);
        g.pill.position.set((RW / 2 - 100) * PK, 0, 0.034 + 0.09 * glance);
      });
      s.put(door, { x: 1.28, y: 0.006 * wave(1), z: 0.12, ry: -0.1 }); badge.position.set(0, 0.52, 0.07);
      const k = show(t, 0.35, 1.8, { bounce: 0, dur: 0.6 }), at = p.at(W - 90, 78);
      f.set(PX + at[0] + (1 - clamp(k)) * 0.3, at[1] - (1 - clamp(k)) * 0.3, 0.17, tapAt(t, TAP), clamp(k));
    };
  },
});
