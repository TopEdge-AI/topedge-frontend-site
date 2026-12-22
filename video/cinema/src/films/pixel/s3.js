/**
 * Pixel health, 8 s. Events arrive as living bars. Then they stop: gaps, amber light, "Stale". Reconnect pixel is tapped,
 * the status turns back to Live and the bars start climbing again. The gap drifts away.
 */
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, INK, VIOLET, MUTE, HAIR, clamp, lerp, prog, spring, E } from '../../studio';
import { pill, line, violet } from '../crm/parts.mjs';

const K = 0.00262, W = 640, H = 600, N = 9, SP = 2, STALE = 1.7, SEE = 2.25, TAP = 4.0, X0 = 62, DX = 64, BY = 442;
const V = [0.62, 0.8, 0.55, 0.9, 0.7, 1, 0.76, 0.58, 0.86, 0.66, 0.94, 0.72, 0.6, 0.84, 0.98, 0.7]; // 16 hours, one full turn of the loop
export default film({
  tone: 'sky', dur: 8, start: 0.15, still: 3.3, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: -0.24, pitch: 0.12, dist: 4.5, at: [0, 0, 0], open: 0.024, roll: -0.018 }],
    [1.45, { yaw: 0.34, pitch: 0.14, dist: 3.45, at: [0.18, 0.2, 0.1], open: 0.034, roll: 0.03 }, 1.4],
    [3.1, { yaw: 0.14, pitch: 0.1, dist: 3.4, at: [0.05, -0.28, 0.1], open: 0.034, roll: 0.01 }, 1.3],
    [4.4, { yaw: -0.2, pitch: 0.08, dist: 4.35, at: [0, 0, 0.05], open: 0.026, roll: -0.012 }, 1.7],
    [6.4, { yaw: -0.24, pitch: 0.12, dist: 4.5, at: [0, 0, 0], open: 0.024, roll: -0.018 }, 1.5],
  ],
  build(s) {
    const st = s.studio, dead = (j) => j >= 4 && j <= 8;
    const bad = (t) => prog(t, STALE + 0.4, STALE + 0.9) * (1 - prog(t, TAP + 0.15, TAP + 0.6));
    const p = st.panel({ w: W, h: H, r: 42, k: K, d: 0.06, base: (c) => { text(c, 'Website tracking', 34, 74, 34, { w: 650, track: -0.045 }); text(c, 'Events from your store', 34, 126, 26, { fill: MUTE }); line(c, 34, BY + 1, W - 68); }, parts: {
      fix: { x: 34, y: 480, w: W - 68, h: 88, r: 44, z: 0.14, d: 0.036, bg: '#7430e8', draw: (c, t) => { violet(c, W - 68, 88); const b = 0.5 + 0.5 * Math.sin(t * 6), d = bad(t); icon(c, 'zap', 128, 26, 36, '#fff', 2.3); text(c, 'Reconnect pixel', 180, 56, 34, { w: 640, fill: '#fff', track: -0.03 }); if (d) { c.globalAlpha = d * b * 0.8; box(c, 4, 4, W - 76, 80, 40, null, '#fff', 4); c.globalAlpha = 1; } } },
    } });
    const pil = st.piece({ w: 196, h: 72, r: 36, k: K, d: 0.034, bg: '#e3f9ec', draw: (c, t) => { box(c, 1.5, 1.5, 193, 69, 34, '#e3f9ec', '#a9e9c4', 2); c.beginPath(); c.arc(50, 36, 8 + 2.5 * Math.sin((t / 8) * Math.PI * 14), 0, 7); c.fillStyle = '#12a05c'; c.fill(); text(c, 'Live', 78, 48, 34, { w: 650, fill: '#0b7a45' }); }, back: (c) => { box(c, 0, 0, 196, 72, 0, '#ffb21f'); icon(c, 'alert-triangle', 26, 18, 36, '#5a3200', 2.4); text(c, 'Stale', 76, 48, 34, { w: 660, fill: '#4a2900' }); } });
    const bars = Array.from({ length: N + 1 }, () => { const g = new s.Group(); p.add(g); const m = st.piece({ w: 44, h: 200, r: 12, k: K, d: 0.13, bg: '#7f47ee', edge: '#6a2fe0', parent: g, draw: (c) => { const q = c.createLinearGradient(0, 0, 0, 200); q.addColorStop(0, '#a274ff'); q.addColorStop(1, '#6d2fe6'); c.fillStyle = q; c.fillRect(0, 0, 44, 200); } }); return { g, m }; });
    const stubs = Array.from({ length: N + 1 }, () => st.piece({ w: 44, h: 14, r: 7, k: K, d: 0.02, bg: '#f0b13a', parent: p, draw: () => {} }));
    const spill = st.halo({ size: 4.4, color: '#ffb02e' }), good = st.halo({ size: 4.4, color: '#24e08c' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const press = tapAt(t, TAP); s.put(p, { z: -0.08, ry: 0.01 * wave(1) }); p.open(0.4, { fix: 0.12 * bad(t) - 0.05 * press });
      // bars walk left; the newest one grows at the right edge
      const head = t * SP, base = Math.floor(head), fr = head - base;
      bars.forEach(({ g, m }, i) => {
        const j = (((base - (N - i)) % 16) + 16) % 16 + 0, x = X0 + (i - fr) * DX, inn = i === N ? prog(fr, 0, 1, E.enter) : 1, out = i === 0 ? 1 - prog(fr, 0, 0.8, E.move) : 1, off = dead(j), h = V[j] * inn * out * 250, a = p.at(x, BY);
        g.position.set(a[0], a[1], 0.095); m.visible = !off && h > 3; m.scale.y = Math.max(0.01, h / 200); m.position.y = (h * K) / 2;
        const q = stubs[i]; q.position.set(a[0], a[1] + 0.024, 0.05); q.visible = off && inn * out > 0.05; q.scale.setScalar(Math.max(0.01, inn * out));
      });
      const fl = spring(t, SEE, 0.9, 0.2) - spring(t, TAP + 0.25, 0.9, 0.2), at = p.at(W - 124, 62), mv = Math.sin(prog(t, SEE, SEE + 0.65, E.linear) * Math.PI) + Math.sin(prog(t, TAP + 0.25, TAP + 0.9, E.linear) * Math.PI);
      s.put(pil, { x: at[0], y: at[1], z: 0.06 + 0.2 * mv + 0.05 * clamp(fl), rx: Math.PI * fl });
      spill.position.set(0.1, 0.2, -0.6); spill.set(0.95 * bad(t)); good.position.set(0, 0, -0.6); good.set(0.6 * prog(t, TAP + 0.3, TAP + 0.8) * (1 - prog(t, 5.8, 7)));
      const q = show(t, 3.1, TAP + 0.55, { bounce: 0, dur: 0.6 }), b = p.at(470, 526); f.set(b[0] + 0.3 * (1 - clamp(q)), b[1] - 0.3 * (1 - clamp(q)), 0.24, press, clamp(q));
    };
  },
});
