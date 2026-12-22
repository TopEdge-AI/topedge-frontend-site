/**
 * Test before going live, 7.5 s. "want to return" is tried in the Test window: the dial stalls red, Low confidence.
 * One tap: the failing words drop into the training phrases below, the dial runs round again and lands on 100%.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../brain/base.mjs';
import { hand, both, badge, grad, tick, PI, WA } from '../brain/parts.mjs';

const FAIL = 0.85, TAP = 2.45, IN = 2.55, RUN = 3.45, YES = 4.35, BACK = 6.4, W = 560, H = 650, K = 0.0026, D = 270;
export default film({
  tone: 'rose', dur: 7.5, start: 1.5, still: 5.2, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: 0.14, pitch: 0.05, dist: 4.3, at: [0, 0.02, 0], open: 0.02 }],
    [0.2, { yaw: 0.34, pitch: 0.08, dist: 3.4, at: [0, 0.18, 0.1], open: 0.03, roll: 0.02 }, 1.2],
    [2.0, { yaw: -0.3, pitch: -0.02, dist: 3.5, at: [0, -0.24, 0.1], open: 0.028, roll: -0.02 }, 1.1],
    [3.25, { yaw: 0.0, pitch: 0.04, dist: 3.3, at: [0, 0.12, 0.1], open: 0.026 }, 1.1],
    [5.0, { yaw: 0.14, pitch: 0.05, dist: 4.3, at: [0, 0.02, 0], open: 0.02 }, 1.8],
  ],
  build(s) {
    const { art } = s, st = s.studio, off = (t) => prog(t, BACK, BACK + 0.5, E.move), good = (t) => prog(t, YES - 0.1, YES + 0.2) * (1 - off(t)), bad = (t) => prog(t, FAIL, FAIL + 0.3) * (1 - prog(t, RUN, RUN + 0.3));
    const level = (t) => (t < RUN ? 0.3 * prog(t, 0.15, FAIL, E.move) : lerp(0.3, 1, prog(t, RUN, YES, E.move)) * (1 - off(t)));
    const p = st.panel({ w: W, h: H, r: 40, k: K, d: 0.055, base: (c) => {
      box(c, 34, 30, 62, 62, 31, '#7430e8'); c.drawImage(art.wave, 45, 41, 40, 40); text(c, 'Test intent', 114, 71, 31, { w: 650, track: -0.035 });
      box(c, 35, 535, W - 70, 80, 40, '#f4f1f8'); c.save(); c.setLineDash([9, 8]); box(c, 36, 536, W - 72, 78, 39, null, '#cbbfe2', 2); c.restore();
    }, parts: {
      dial: { x: (W - D) / 2, y: 188, w: D, h: D, r: D / 2, z: 0.2, d: 0.03, res: 3, draw: (c, t) => {
        const m = D / 2, g = good(t), b = bad(t), v = level(t), col = g > 0.5 ? '#16a45c' : b > 0.5 ? '#e0394b' : '#7430e8';
        c.lineCap = 'round'; c.lineWidth = 21; c.strokeStyle = '#ece8f2'; c.beginPath(); c.arc(m, m, 109, 0, 7); c.stroke();
        if (v > 0.005) { c.strokeStyle = col; c.beginPath(); c.arc(m, m, 109, -PI / 2, -PI / 2 + PI * 2 * v); c.stroke(); }
        if (g > 0) { c.globalAlpha = g; text(c, '100%', m, m + 24, 68, { w: 680, align: 'center', fill: '#0c7a45', track: -0.06 }); c.globalAlpha = 1; }
        else if (t > RUN + 0.2 && t < YES) text(c, 'Testing', m, m + 13, 38, { w: 620, align: 'center', fill: '#6326cf', track: -0.03 });
        else if (b > 0) { c.globalAlpha = b; text(c, 'Low', m, m + 4, 58, { w: 670, align: 'center', fill: '#c42537', track: -0.05 }); text(c, 'confidence', m, m + 40, 27, { w: 550, align: 'center', fill: '#c42537', track: -0.02 }); c.globalAlpha = 1; }
      } },
      add: { x: 34, y: 534, w: W - 68, h: 82, r: 41, z: 0.24, d: 0.032, bg: '#7430e8', draw: (c) => { grad(c, W - 68, 82); both(c, W - 68, 82, 'plus', 'Add training phrase', { size: 30 }); } },
    } });
    const say = st.piece({ w: 330, h: 80, r: 27, k: K, d: 0.026, res: 3, bg: WA, parent: p, draw: (c) => text(c, 'want to return', 165, 52, 33, { align: 'center', track: -0.02 }) });
    const kept = st.piece({ w: W - 68, h: 82, r: 41, k: K, d: 0.026, res: 3, parent: p, bg: WA, edge: '#ffffff', draw: (c) => text(c, 'want to return', (W - 68) / 2, 53, 33, { align: 'center', track: -0.02 }), back: (c) => { field(c, W - 68, 82, { r: 41 }); text(c, 'want to return', 36, 52, 31, { w: 540, track: -0.02 }); text(c, 'Phrase added', W - 68 - 74, 51, 23, { w: 600, align: 'right', fill: '#0c7a45' }); icon(c, 'check', W - 68 - 62, 28, 27, OK, 3); } });
    const name = st.piece({ w: 300, h: 54, r: 27, k: K, d: 0.022, res: 3, parent: p, bg: '#16a45c', draw: (c) => text(c, 'For Order Return', 150, 37, 27, { w: 620, align: 'center', fill: '#fff', track: -0.02 }) });
    const spill = st.halo({ size: 3.6, color: '#2fe08e' }), finger = hand(s);
    return (t, wave) => {
      const back = off(t), no = t > FAIL && t < 2 ? Math.sin((t - FAIL) * 26) * Math.exp(-(t - FAIL) * 6) : 0;
      s.put(p, { x: 0.02 * no, y: 0.01 * wave(1), rx: -0.02, ry: 0.01 * wave(1, 1) }); p.open(0.5, { add: -0.05 * clamp(1 - Math.abs(t - TAP) / 0.16) });
      p.part.dial.position.z += 0.08 * prog(t, RUN, YES, E.move) * (1 - back); p.part.dial.scale.setScalar(1 + 0.05 * Math.sin(clamp(prog(t, YES - 0.05, YES + 0.5, E.linear)) * PI));
      // the button sinks into the panel as the failing words arrive on its spot; the bubble above stays as the test
      const sink = prog(t, TAP + 0.05, TAP + 0.5, E.move) * (1 - prog(t, BACK + 0.2, BACK + 0.7, E.move)); p.part.add.position.z -= 0.25 * sink; p.part.add.visible = sink < 0.9;
      const a = p.at(W / 2, 150, 0.09), b = p.at(W / 2, 575, 0.03); say.position.set(...a);
      const k = prog(t, IN, IN + 0.75, E.move), out = prog(t, BACK, BACK + 0.4, E.move); kept.visible = t > IN && out < 1;
      kept.position.set(a[0], lerp(a[1], b[1], k), lerp(a[2], b[2], k) + 0.42 * Math.sin(k * PI) - 0.12 * out); kept.rotation.x = -PI * spring(t, IN + 0.1, 0.85, 0.12); kept.scale.setScalar(lerp(0.68, 1, k) * (1 - 0.1 * out));
      const n = spring(t, YES + 0.05, 0.9, 0.2) * (1 - back); name.visible = n > 0.02; const q = p.at(W / 2, 500, 0.14); name.position.set(q[0], q[1] + 0.12 * (1 - n), q[2]); name.rotation.x = 1.4 * (1 - n);
      spill.position.set(0, 0, -0.7); spill.set(0.4 * good(t));
      finger(p, t, [[1.75, 380, 660, 0.3], [TAP, 420, 590, 0.22]], [TAP], 2.95);
    };
  },
});
