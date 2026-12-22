/** A steady pulse goes flat, the badge turns red at once, one tap and it beats again. */
import { film, show, prog, spring, tapAt, box, lerp, clamp, E } from '../../kit';
import { coinFlip } from '../crm/parts.mjs';

const beat = (p) => { const g = (m, w, h) => h * Math.exp(-(((p - m) / w) ** 2)); return g(0.3, 0.035, 0.16) - g(0.42, 0.014, 0.2) + g(0.47, 0.018, 1) - g(0.52, 0.016, 0.34) + g(0.68, 0.05, 0.24); };
export default film({
  tone: 'teal', dur: 8, start: 0.3, still: 3.9,
  cam: [[0, { yaw: -0.16, pitch: 0.05 }], [1.8, { yaw: 0.12, pitch: 0.05, dist: 4.1 }, 2.4], [5.6, { yaw: -0.16, pitch: 0.05 }, 2.1]],
  build(s) {
    const dead = (t) => t >= 2.2 && t < 5.1, W = 400, H = 260;
    const card = s.card({ w: W, h: H, r: 38, d: 0.06, draw: (c, t) => {
      for (let i = 1; i < 5; i++) box(c, 28, i * 52 - 1, W - 56, 2, 1, '#edf2f1');
      const Y = 160, amp = 74, pts = [];
      for (let x = 30; x <= W - 46; x += 1.5) { const tau = (t - (W - 46 - x) / 190 + 8) % 8; pts.push([x, Y - (dead(tau) ? 0 : beat(tau % 1) * amp), dead(tau)]); }
      c.lineWidth = 9; c.lineCap = c.lineJoin = 'round';
      for (const flat of [false, true]) { c.strokeStyle = flat ? '#d9412f' : s.tone.deep; c.beginPath(); let pen = false; for (const [x, y, d] of pts) { if (d !== flat) { pen = false; continue; } pen ? c.lineTo(x, y) : c.moveTo(x, y); pen = true; } c.stroke(); }
      const e = pts[pts.length - 1]; c.beginPath(); c.arc(e[0], e[1], 12, 0, 7); c.fillStyle = e[2] ? '#d9412f' : s.tone.deep; c.fill();
    } });
    const badge = coinFlip(s, (g) => s.medal('check', { size: 0.44, parent: g, d: 0.05 }), (g) => s.medal('alert-triangle', { size: 0.44, bg: '#d9412f', parent: g, d: 0.05 })), f = s.finger({ size: 0.11 });
    return (t) => {
      const press = tapAt(t, 5.0), warn = spring(t, 2.65, 0.9, 0.25), well = spring(t, 5.1, 0.9, 0.22), shake = t > 3.3 && t < 5 ? Math.sin((t - 3.3) * 26) * Math.exp(-(t - 3.3) * 3.5) : 0;
      s.put(card, { y: -0.1, z: 0.08, s: 0.98 });
      s.put(badge, { x: 0.6, y: 0.46, z: 0.32 - press * 0.05, ry: Math.PI * (warn + well), rz: shake * 0.12, s: 1 - press * 0.05 });
      const v = show(t, 4.1, 5.6, { bounce: 0, leave: 0.4 });
      f.set(0.62 + (1 - clamp(v)) * 0.3, 0.4 - (1 - clamp(v)) * 0.4, 0.4, press, v);
    };
  },
});
