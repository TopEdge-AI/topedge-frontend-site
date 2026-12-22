/**
 * Queue assignment, 8 s. "COD confirms and VIP threads land with the right teammate."
 * The team screen, tilted like a desk. A COD chat glides in over it, finds Neha's row and slips into her count: 80
 * becomes 81. The VIP chat passes straight over and slips into Aisha's: 33 becomes 34. Each row lights as it lands.
 */
import { film, image } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { tw, face, hair, lift, TEAM } from './parts.mjs';

const PK = 0.0026, W = 700, H = 520, RW = 652, RH = 118, TOP = 112, GAP = 130;
const MATES = [['Aisha Khan', 33], ['Neha Kapoor', 80], ['Vikram Singh', 57]];
const JOBS = [{ row: 1, at: 0.35, tag: 'COD confirm', line: 'Order #1042, ₹2,419', bg: '#fff1d8', fg: '#8a5200', ic: 'cash' }, { row: 0, at: 3.35, tag: 'VIP', line: 'Is my size back?', bg: '#efe6ff', fg: '#5a1fc4', ic: 'crown' }];
const LAND = 1.75, CW = 440, CHH = 150;
export default film({
  tone: 'amber', dur: 8, start: 1.3, still: 5.9, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: -0.34, pitch: 0.34, dist: 4.0, at: [0, 0.02, 0.05], open: 0.024, roll: -0.04 }],
    [1.3, { yaw: -0.12, pitch: 0.26, dist: 3.5, at: [0.12, 0.0, 0.1], open: 0.03, roll: -0.015 }, 1.6],
    [3.4, { yaw: 0.24, pitch: 0.3, dist: 3.6, at: [0.1, 0.12, 0.1], open: 0.03, roll: 0.03 }, 1.9],
    [6.2, { yaw: -0.34, pitch: 0.34, dist: 4.0, at: [0, 0.02, 0.05], open: 0.024, roll: -0.04 }, 1.75],
  ],
  build(s) {
    const st = s.studio, { art } = s, home = (t) => 1 - prog(t, 7.0, 7.5, E.move);
    const got = (t, i) => { const j = JOBS.find((q) => q.row === i); return j ? prog(t, j.at + LAND, j.at + LAND + 0.5, E.move) * home(t) : 0; };
    const desk = new s.Group(); s.stage.add(desk); desk.rotation.x = -0.32;
    const p = st.panel({ w: W, h: H, r: 40, k: PK, parent: desk, base: (c) => { text(c, 'Team', 32, 72, 40, { w: 640, track: -0.04 }); text(c, 'Assigned chats', W - 34, 70, 27, { align: 'right', fill: MUTE }); }, parts: Object.fromEntries(MATES.map(([n], i) => [`r${i}`, { x: 24, y: TOP + i * GAP, w: RW, h: RH, r: 28, z: 0.04, d: 0.024, draw: (c, t) => {
      const k = got(t, i); if (k > 0) { c.globalAlpha = k; c.fillStyle = '#effbf4'; c.fillRect(0, 0, RW, RH); c.globalAlpha = 1; } hair(c, RW, RH, 27, k > 0.5 ? OK : HAIR, k > 0.5 ? 4.5 : 2);
      face(c, n, 22, 23, 72); text(c, n, 114, 56, 34, { w: 640, track: -0.035 }); c.beginPath(); c.arc(121, 82, 6, 0, 7); c.fillStyle = OK; c.fill(); text(c, 'Online', 136, 90, 24, { fill: '#0b7040', w: 560 });
    } }])) });
    const counts = MATES.map(([, v], i) => st.piece({ w: 150, h: 76, r: 38, k: PK, d: 0.03, res: 3, parent: p.part[`r${i}`], bg: '#f3efff', draw: (c, t) => {
      const k = got(t, i), hot = k > 0.5; box(c, 0, 0, 150, 76, 0, hot ? '#16a45c' : '#f3efff'); icon(c, 'message-square', 24, 23, 30, hot ? '#fff' : VIOLET, 2.2);
      c.save(); c.beginPath(); c.rect(60, 8, 84, 60); c.clip(); const f = hot ? '#fff' : '#3a1480'; text(c, String(v), 68, 52 - k * 60, 39, { w: 660, fill: f, track: -0.03 }); if (k > 0) text(c, String(v + 1), 68, 112 - k * 60, 39, { w: 660, fill: f, track: -0.03 }); c.restore();
    } }));
    counts.forEach((m) => m.position.set((RW / 2 - 96) * PK, 0, 0.05));
    const cards = JOBS.map((j, i) => { const g = st.piece({ w: CW, h: CHH, r: 34, k: PK, d: 0.034, res: 3, parent: desk, draw: (c) => {
      if (i === 0) image(c, art.priya, 24, 28, 94, 94, 47, 0.4); else { c.beginPath(); c.arc(71, 75, 47, 0, 7); c.fillStyle = '#efe6ff'; c.fill(); icon(c, 'crown', 47, 50, 48, VIOLET, 2); }
      const w = tw(j.tag, 27, 660) + (i ? 36 : 36); box(c, 138, 26, w, 48, 24, j.bg); text(c, j.tag, 156, 59, 27, { w: 660, fill: j.fg, track: -0.02 }); text(c, j.line, 138, 115, 30, { w: 520, track: -0.03 });
    } }); return g; });
    return (t, wave) => {
      s.put(desk, { y: 0.02 + 0.006 * wave(1), rx: -0.32 }); lift(p, (id) => 1 + 1.2 * got(t, +id[1]) * (1 - prog(t, 6.4, 7, E.move)));
      cards.forEach((g, i) => {
        const j = JOBS[i], u = t - j.at, come = spring(u, 0, 1.15, 0.06), drop = prog(u, LAND - 0.7, LAND + 0.05, E.exit), r = p.at(24 + RW - 96, TOP + j.row * GAP + RH / 2);
        const hx = [-0.16, -0.1][i], hy = [-0.42, -0.28][i];
        s.put(g, { x: lerp(lerp(i ? 1.9 : -1.9, hx, come), r[0], drop), y: lerp(hy, r[1], drop), z: lerp(0.52, 0.16, drop) + 0.12 * Math.sin(drop * Math.PI), ry: (i ? 1 : -1) * 0.5 * (1 - clamp(come)), rz: (i ? 0.05 : -0.05) * (1 - drop), s: u > 0 && drop < 1 ? lerp(1, 0.16, prog(drop, 0.35, 1, E.move)) : 0 });
        const h = u - LAND; counts[j.row].scale.setScalar(1 + (h > 0 && h < 1.5 ? 0.16 * Math.exp(-h * 6) * Math.cos(h * 10) : 0));
      });
    };
  },
});
