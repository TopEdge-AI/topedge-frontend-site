/**
 * Reply cap, 7.5 s, on the real Model screen. The AI's answer hangs there far too long. The limit goes on, the
 * target rolls from 500 down to 40 words, and everything past the answer breaks off and drops out of the shot.
 */
import { film } from '../../kit';
import { silk, field, box, text, tag, image, INK, VIOLET, MUTE, OK, clamp, lerp, prog, spring, E } from './base.mjs';
import { hand, sw, ticks, WA, PI } from './parts.mjs';

const ON = 1.3, NUM = 2.35, SET = 3.15, CUT = 3.3, BACK = 6.3, W = 560, H = 330, K = 0.00262, BW = 500;
export default film({
  tone: 'violet', dur: 7.5, start: 0.2, still: 5.2, bloom: 1, fov: 24, room: silk('sky'),
  cam: [
    [0, { yaw: 0.2, pitch: 0.04, dist: 4.6, at: [0, 0, 0], open: 0.018, roll: 0.01 }],
    [0.7, { yaw: 0.34, pitch: 0.08, dist: 3.25, at: [0.05, 0.38, 0.05], open: 0.03, roll: 0.025 }, 1.5],
    [2.75, { yaw: -0.22, pitch: 0.0, dist: 4.1, at: [0, 0.02, 0], open: 0.022, roll: -0.01 }, 1.3],
    [5.9, { yaw: 0.2, pitch: 0.04, dist: 4.6, at: [0, 0, 0], open: 0.018, roll: 0.01 }, 1.5],
  ],
  build(s) {
    const { art } = s, st = s.studio, off = (t) => prog(t, BACK, BACK + 0.5, E.move), on = (t) => spring(t, ON, 0.6, 0.15) * (1 - off(t));
    const p = st.panel({ w: W, h: H, r: 38, k: K, base: (c, t) => {
      ['openai', 'claude', 'gemini'].forEach((id, i) => { box(c, 34 + i * 66, 32, 56, 56, 17, '#fff', i === 2 ? VIOLET : '#e6e2ee', i === 2 ? 3.5 : 2); image(c, art[id], 47 + i * 66, 45, 30, 30, id === 'claude' ? 8 : 15); }); text(c, 'Gemini 2.5 Flash-Lite', 242, 56, 27, { w: 650, track: -0.035 }); text(c, 'est. ₹0.025 a message', 242, 84, 20, { fill: OK, w: 550 });
      text(c, 'Limit AI reply length', 36, 156, 29, { w: 620, track: -0.03 });
      text(c, 'Target words', 36, 258, 27, { fill: '#6d6878' });
    }, parts: {
      tog: { x: 410, y: 114, w: 116, h: 68, r: 34, z: 0.22, d: 0.02, draw: (c, t) => sw(c, 8, 6, 100, on(t)) },
      num: { x: 310, y: 204, w: 216, h: 92, r: 22, z: 0.3, d: 0.024, draw: (c, t) => {
        const k = prog(t, NUM, SET, E.move) * (1 - off(t)), v = Math.round(lerp(500, 40, k) / 10) * 10; field(c, 216, 92, { r: 22, on: clamp(prog(t, NUM - 0.3, NUM) * (1 - off(t))), color: t > SET ? OK : VIOLET });
        text(c, `${v}`, 108, 66, 54, { w: 650, align: 'center', track: -0.05, fill: on(t) > 0.4 ? INK : '#b9b4c3' });
      } },
    } });
    st.shade({ w: 0.5, h: 0.2, parent: p.part.num, o: 0.2 });
    const say = new s.Group(); s.stage.add(say);
    const mk = (rows, y0, h) => st.piece({ w: BW, h, r: 26, k: K, d: 0.026, bg: WA, parent: say, draw: (c) => rows.forEach((r, i) => text(c, r, 26, y0 + i * 41, 29, { track: -0.02 })) });
    const keep = mk(['M fits chest 38 to 40 inches.', 'Between sizes? Take the larger.'], 47, 122);
    const tail = mk(['Our linen is breathable and soft,', 'and it is a lovely choice for warm', 'days, holidays and dinners, and'], 45, 162);
    const tk = st.decal({ w: 60, h: 40, k: K, parent: keep, draw: (c) => ticks(c, 18, 22) });
    const spill = st.halo({ size: 3.4, color: '#2fe08e' }), finger = hand(s);
    return (t, wave) => {
      const back = off(t), cut = clamp(prog(t, CUT, CUT + 0.5, E.linear)), fall = Math.max(0, t - CUT - 0.42), hit = prog(t, SET - 0.1, SET + 0.1) * (1 - prog(t, SET + 0.1, SET + 0.7));
      s.put(p, { y: 0.45 + 0.008 * wave(1), rx: 0.02, ry: 0.01 * wave(1, 1) }); p.open(0.55 + 0.35 * prog(t, 0.8, 1.7) * (1 - prog(t, 3, 4)), { num: 0.04 * hit, tog: -0.03 * clamp(1 - Math.abs(t - ON) / 0.16) });
      const lone = prog(t, CUT + 0.4, CUT + 1.4, E.move) * (1 - back);
      s.put(say, { y: lerp(-0.2, -0.33, lone), z: 0.14 + 0.16 * lone, s: 1 + 0.1 * lone, rx: 0.02 });
      // the tail hangs from the answer, cracks on its top edge, then drops
      const h = tail.userData.h, a = -0.95 * E.exit(cut), g = Math.min(3, 3.2 * fall * fall), rise = 1 - spring(t, BACK, 1.05, 0.06);
      const gone = t > CUT + 1.35 && t < BACK, up = t >= BACK;
      tail.visible = !gone; tail.rotation.set(up ? 0 : a - fall * 2.2, 0, up ? 0 : -0.5 * fall);
      tail.position.set(0, up ? -0.385 - rise * 0.32 : -0.171 - (Math.cos(a) * h) / 2 - g, up ? -0.18 * rise : (Math.sin(-a) * h) / 2 * 1 + fall * 0.7);
      tail.scale.setScalar(up ? lerp(0.9, 1, 1 - rise) : 1);
      if (up && rise > 0.98) tail.visible = false;
      tk.position.set(0.58, -0.12, 0.016); tk.mat.uniforms.o.value = prog(t, CUT + 0.6, CUT + 0.9) * (1 - back);
      spill.position.set(0, -0.3, -0.6); spill.set(0.35 * prog(t, CUT + 0.5, CUT + 1.1) * (1 - back));
      finger(p, t, [[0.85, 440, 210, 0.2], [ON, 482, 150, 0.17], [NUM - 0.05, 508, 296, 0.24]], [ON, NUM - 0.05], 3.3);
    };
  },
});
