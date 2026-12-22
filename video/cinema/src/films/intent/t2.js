/** Points on a track: a shipping question goes to the flow, only a product question goes to the AI and costs a coin. */
import { film, prog, spring, clamp, lerp, E, THREE } from '../../kit';
import { bot, bubble, brass, solid, block, cyl, PI } from './parts.mjs';

export default film({
  tone: 'rose', dur: 6, start: 0.35, still: 2.3,
  cam: [[0, { yaw: -0.1, pitch: 0.08, dist: 4.25 }]],
  build(s) {
    const J = [0, 0.1], bend = (x) => [[J[0], 0.7, 0.0], [0, 0.42, 0], [0, 0.16, 0], [x * 0.35, -0.04, 0], [x * 0.9, -0.22, 0], [x, -0.42, 0]];
    const L = s.cable(bend(-0.4)), R = s.cable(bend(0.4)); L.set(0); R.set(0); // the paths; what you see is the stem and two arms
    const seen = [s.cable([[0, 0.7, 0], [0, 0.42, 0], [0, 0.14, 0]], { r: 0.026, color: '#ffffff' }), s.cable(bend(-0.4).slice(2), { r: 0.026 }), s.cable(bend(0.4).slice(2), { r: 0.026, color: '#ffffff' })]; seen.forEach((c) => c.set(1));
    const arm = new THREE.Group(); s.stage.add(arm); // the points lever
    const blade = solid(new THREE.Mesh(block(0.07, 0.34, 0.05, 0.03, 0.01), brass(s))); blade.position.y = -0.13; arm.add(blade);
    const pin = cyl(0.075, 0.08, brass(s)); pin.rotation.x = PI / 2; arm.add(pin);
    const flow = s.tile('truck', { size: 0.5, bg: s.tone.deep, fg: '#ffffff', d: 0.12, pad: 0.23 });
    const wake = (t) => prog(t, 4.35, 4.6) * (1 - prog(t, 5.6, 5.9, E.move));
    const b = bot(s, { size: 0.5, d: 0.2, awake: wake }); b.children.slice(1).forEach((o) => (o.visible = false));
    const ok = s.medal('check', { size: 0.24 }), coin = s.coin({ size: 0.26 });
    const one = bubble(s, { w: 230, h: 92, r: 36, label: 'kab aayega?', size: 36, tail: false }), two = bubble(s, { w: 230, h: 92, r: 36, label: 'Which size?', size: 36, tail: false });
    const ride = (o, t, at, track) => {
      const k = t < at ? 0 : spring(t, at, 0.7, 0.18), go = prog(t, at + 1.0, at + 1.85, E.move), p = track.at(go), sink = prog(t, at + 1.65, at + 1.9, E.exit);
      s.put(o, { x: p.x, y: p.y - 0.06 + (1 - clamp(k)) * 0.35, z: lerp(0.17, 0.0, sink), s: sink < 1 ? clamp(k * 1.4) * lerp(1, 0.6, go) : 0 });
    };
    return (t) => {
      s.put(L, {}); s.put(R, {});
      const side = lerp(-1, 1, prog(t, 3.05, 3.4, E.move)) * (1 - 0) - 2 * prog(t, 5.6, 5.95, E.move);
      s.put(arm, { x: 0, y: 0.13, z: 0.06, rz: side * 0.72 });
      ride(one, t, -0.02, L); ride(two, t, 2.75, R);
      const hit = t - 1.8, bump = hit > 0 ? Math.exp(-hit * 6) * Math.sin(hit * 15) : 0, h2 = t - 4.6, b2 = h2 > 0 ? Math.exp(-h2 * 6) * Math.sin(h2 * 15) : 0;
      s.put(flow, { x: -0.42, y: -0.56, z: 0.08, s: 1 + 0.1 * bump }); s.put(b, { x: 0.42, y: -0.56, z: 0.08, s: 1 + 0.1 * b2 });
      const m = (t < 1.9 ? 0 : spring(t, 1.9, 0.6, 0.35)) * (1 - prog(t, 2.95, 3.4, E.move)); s.put(ok, { x: -0.18, y: -0.32, z: 0.24, s: m });
      const c = (t < 4.65 ? 0 : spring(t, 4.65, 0.7, 0.2)) * (1 - prog(t, 5.5, 5.9, E.move)); s.put(coin, { x: 0.66, y: -0.3 + 0.16 * (1 - clamp(c)), z: 0.26, ry: -0.25 + (1 - clamp(c)) * 5, s: c });
    };
  },
});
