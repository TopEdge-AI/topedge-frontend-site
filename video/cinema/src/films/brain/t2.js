/** Pick the provider: a finger rolls the sign, it clicks onto the next name, and the bot is fed from it. */
import { film, prog, spring, text, clamp, E, THREE } from '../../kit';
import { bot, cyl, brass, solid, PI } from './parts.mjs';

export default film({
  tone: 'violet', dur: 6, start: 1.65, still: 3.75,
  cam: [[0, { yaw: -0.2, pitch: 0.09, dist: 4.1 }]],
  build(s) {
    const g = new THREE.Group(), roll = new THREE.Group(); s.stage.add(g); g.add(roll);
    const h = 0.44, w = 1.16, R = h / Math.sqrt(3), ap = R / 2;
    ['OpenAI', 'Claude', 'Gemini'].forEach((n, i) => {
      const c = s.card({ w: w / s.K, h: h / s.K - 3, r: 12, d: 0.03, parent: roll, draw: (c) => text(c, n, w / s.K / 2, 78, 68, { w: 600, align: 'center', track: -0.045 }) });
      const a = (i * 2 * PI) / 3; c.rotation.x = a; c.position.set(0, -Math.sin(a) * (ap - 0.012), Math.cos(a) * (ap - 0.012));
    });
    const deep = s.std({ color: s.tone.deep });
    for (const x of [-1, 1]) { const m = cyl(0.3, 0.07, deep); m.rotation.z = PI / 2; m.position.x = x * (w / 2 + 0.03); g.add(m); const p = cyl(0.07, 0.03, brass(s)); p.rotation.z = PI / 2; p.position.x = x * (w / 2 + 0.075); g.add(p); }
    const cable = s.cable([[0, 0.2, 0.02], [0, -0.02, 0.02], [0, -0.3, 0.02]], { r: 0.022, bead: 0.062 }); cable.set(1);
    const b = bot(s, { size: 0.56, d: 0.24, awake: (t) => { const u = t % 2; return 1 - prog(u, 0.45, 0.65, E.move) + prog(u, 1.35, 1.55, E.move); } });
    b.children.slice(1).forEach((o) => (o.visible = false));
    const f = s.finger({ size: 0.13 });
    return (t) => {
      const n = Math.floor(t / 2), u = t % 2;
      s.put(g, { y: 0.4, z: 0.12 }); roll.rotation.x = -((n + (u > 0.42 ? spring(u, 0.42, 0.62, 0.22) : 0)) * 2 * PI) / 3 ;
      s.put(cable, {}); cable.ball(prog(u, 0.95, 1.4, E.linear) * 0.999);
      const wake = u > 1.35 ? Math.exp(-(u - 1.35) * 5) * Math.sin((u - 1.35) * 14) : 0;
      s.put(b, { y: -0.52, z: 0.02, s: 1 + 0.06 * wake });
      const seen = prog(u, 0.08, 0.34) * (1 - prog(u, 0.72, 1.0, E.move)), pull = prog(u, 0.38, 0.7, E.move);
      f.set(0.44, 0.5 - 0.24 * pull + (1 - prog(u, 0.08, 0.34)) * 0.12, 0.29, prog(u, 0.28, 0.38) * (1 - prog(u, 0.68, 0.82)), seen);
    };
  },
});
