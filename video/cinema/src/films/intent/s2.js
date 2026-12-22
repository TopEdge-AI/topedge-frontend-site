/**
 * Set once, match forever, 8 s. The real action menu hangs beside an intent. Each option tapped lifts out of the dark
 * menu, turns over and docks as the next step. Then a shopper writes "Speak to a human" and the three steps fire in order.
 */
import { film } from '../../kit';
import { silk, field, box, text, icon, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from '../brain/base.mjs';
import { badge, tick, WA, PI } from '../brain/parts.mjs';

const OPTS = [['message-square', 'Send message', 'A person will take over shortly.'], ['user-plus', 'Assign agent', 'Support'], ['bell', 'Alert team', 'Support Required'], ['git-branch', 'Start Flow', '']];
const TAP = [1.0, 1.75, 2.45], MSG = 3.75, FIRE = [4.5, 4.85, 5.2], BACK = 6.8, W = 520, H = 600, K = 0.0026, CW = 456, CH = 104, MK = K * 0.72;
export default film({
  tone: 'rose', dur: 8, start: 0.25, still: 5.8, bloom: 1, fov: 24, room: silk('teal'),
  cam: [
    [0, { yaw: 0.18, pitch: 0.06, dist: 4.35, at: [0, 0, 0], open: 0.02 }],
    [0.5, { yaw: -0.36, pitch: 0.1, dist: 3.55, at: [0.08, 0.02, 0.15], open: 0.03, roll: -0.025 }, 1.5],
    [3.0, { yaw: 0.26, pitch: 0.02, dist: 3.4, at: [0, 0.14, 0.05], open: 0.026, roll: 0.02 }, 1.3],
    [4.7, { yaw: 0.04, pitch: 0.03, dist: 4.1, at: [0, 0, 0], open: 0.018 }, 1.5],
    [6.5, { yaw: 0.18, pitch: 0.06, dist: 4.35, at: [0, 0, 0], open: 0.02 }, 1.4],
  ],
  build(s) {
    const st = s.studio, off = (t) => prog(t, BACK, BACK + 0.45, E.move), Y = (i) => 118 + i * 116;
    const p = st.panel({ w: W, h: H, r: 40, k: K, base: (c) => {
      text(c, 'Asking For Assistance', 34, 60, 31, { w: 650, track: -0.035 }); text(c, 'Automated pipeline', 34, 90, 21, { fill: MUTE });
      for (let i = 0; i < 4; i++) { box(c, 33, Y(i) + 1, CW - 2, CH - 2, 24, i ? '#f4f1f8' : '#edf7e8'); c.save(); c.setLineDash([9, 8]); box(c, 34, Y(i) + 2, CW - 4, CH - 4, 23, null, i ? '#cbbfe2' : '#b5d9a4', 2); c.restore(); }
      text(c, 'Customer says', 60, Y(0) + 61, 26, { fill: '#86a878' }); [1, 2, 3].forEach((i) => text(c, `${i}`, 60, Y(i) + 63, 30, { w: 600, fill: '#bcb1cf' }));
    }, parts: {} });
    const MW = 330, menu = st.piece({ w: MW, h: 356, r: 28, k: K, d: 0.034, res: 3, bg: '#2b2833', edge: '#3a3644', draw: (c, t) => {
      OPTS.forEach(([ic, a], i) => { const used = i < 3 ? prog(t, TAP[i], TAP[i] + 0.1) * (1 - off(t)) : 0; c.globalAlpha = 1 - 0.65 * used; icon(c, ic, 28, 34 + i * 82, 32, '#cdb8ff', 2); text(c, a, 78, 60 + i * 82, 28, { w: 560, fill: '#fff', track: -0.02 }); c.globalAlpha = 1; if (i) { c.fillStyle = 'rgba(255,255,255,.09)'; c.fillRect(24, 14 + i * 82, MW - 48, 1.5); } });
    } });
    st.shade({ w: MW * K, h: 356 * K, r: 0.07, soft: 0.2, o: 0.35, parent: menu });
    const steps = OPTS.slice(0, 3).map(([ic, a, b], i) => st.piece({ w: CW, h: CH, r: 26, k: K, d: 0.028, res: 3, bg: '#7430e8', edge: '#ffffff', draw: (c) => { icon(c, ic, 34, 32, 40, '#fff', 2); text(c, a, 100, 65, 36, { w: 600, fill: '#fff', track: -0.02 }); },
      back: (c, t) => { const k = prog(t, FIRE[i], FIRE[i] + 0.25) * (1 - off(t)); field(c, CW, CH, { r: 26, on: k, color: OK }); badge(c, ic, 20, 20, 64); text(c, a, 102, 48, 29, { w: 650, track: -0.03 }); text(c, b, 102, 79, 21, { fill: MUTE });
        if (k > 0) { c.globalAlpha = k; c.beginPath(); c.arc(CW - 44, 34, 20 , 0, 7); c.fillStyle = '#16a45c'; c.fill(); tick(c, CW - 44, 34, 22, k); c.globalAlpha = 1; } } }));
    const say = st.piece({ w: CW, h: CH, r: 26, k: K, d: 0.028, res: 3, bg: WA, edge: '#f3fbee', draw: (c) => { c.drawImage(s.art.whatsapp, 24, 26, 52, 52); text(c, 'Speak to a human', 98, 64, 33, { w: 560, track: -0.03 }); } });
    const spill = st.halo({ size: 3.4, color: '#2fe08e' }), f = s.finger({ size: 0.13 });
    return (t, wave) => {
      const back = off(t), solo = prog(t, 2.85, 3.75, E.move) * (1 - prog(t, BACK + 0.1, BACK + 1.0, E.move)), jolt = FIRE.reduce((a, x) => a + (t > x ? Math.exp(-(t - x) * 8) : 0), 0);
      const px = lerp(-0.3, 0, solo); s.put(p, { x: px, y: 0.008 * wave(1), rx: -0.02, ry: 0.01 * wave(1, 1) });
      const mx = lerp(0.62, 1.7, solo), my = 0.12, mz = 0.34; s.put(menu, { x: mx, y: my, z: mz, ry: -0.12 - 0.7 * solo, s: solo < 0.995 ? 1 : 0 });
      steps.forEach((m, i) => {
        const k = prog(t, TAP[i] + 0.04, TAP[i] + 0.72, E.move), h = p.at(32 + CW / 2, Y(i + 1) + CH / 2, 0.03), out = prog(t, BACK + i * 0.07, BACK + 0.5 + i * 0.07, E.exit), fire = t > FIRE[i] ? Math.exp(-(t - FIRE[i]) * 5) * Math.min(1, (t - FIRE[i]) * 14) : 0;
        const y0 = my + (178 - 50 - i * 82) * K;
        s.put(m, { x: lerp(0.62, h[0] + px, k), y: lerp(y0, h[1], k) + 0.05 * Math.sin(k * PI), z: lerp(mz + 0.04, h[2], k) + 0.3 * Math.sin(k * PI) + 0.13 * fire - 0.0 * out, rx: -PI * spring(t, TAP[i] + 0.14, 0.7, 0.14), ry: -0.12 * (1 - k) + 0.9 * out, s: t > TAP[i] - 0.02 && out < 1 ? lerp(0.66, 1, k) * (1 - 0.9 * out) : 0 });
      });
      const a = spring(t, MSG - 0.25, 0.95, 0.12), hs = p.at(32 + CW / 2, Y(0) + CH / 2, 0.03), so = prog(t, BACK, BACK + 0.45, E.exit);
      s.put(say, { x: hs[0] + px, y: lerp(1.3, hs[1], a), z: lerp(0.75, hs[2], a), rx: 0.5 * (1 - a), ry: 0.9 * so, s: t > MSG - 0.25 && so < 1 ? 1 - 0.9 * so : 0 });
      spill.position.set(0, -0.2, -0.7); spill.set(0.4 * prog(t, FIRE[0], FIRE[2] + 0.2) * (1 - back));
      const seen = clamp(spring(t, 0.45, 0.6, 0)) * (1 - prog(t, 2.65, 2.95)), at = TAP.reduce((q, x, i) => (i ? q + prog(t, x - 0.45, x - 0.1, E.move) : q), 0), press = Math.max(...TAP.map((x) => clamp(1 - Math.abs(t - x) / 0.15)));
      f.set(0.86 + 0.3 * (1 - seen), my + (178 - 62 - at * 82) * K - 0.3 * (1 - seen), mz + 0.03, press, seen);
    };
  },
});
