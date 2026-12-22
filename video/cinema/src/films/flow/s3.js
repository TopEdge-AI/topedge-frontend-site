/** The simulator: a test ball finds the missing step, the step is fixed, the ball runs through. */
import { film, THREE, prog, spring, keys, clamp, lerp, E, show } from '../../kit';

const W = 0.36, X = [-1.5, -0.5, 0.5, 1.5].map((k) => k * (W + 0.008)), TOP = -0.2 + W / 2, R = 0.1;
export default film({
  tone: 'emerald', dur: 8, start: 0.35, still: 6.7,
  cam: [[0, { yaw: 0.2, pitch: 0.12, dist: 3.7, at: [0, 0.06, 0] }], [3.0, { yaw: -0.12, pitch: 0.12, dist: 3.5, at: [0, 0.06, 0] }, 1.9], [6.3, { yaw: 0.2, pitch: 0.12, dist: 3.7, at: [0, 0.06, 0] }, 1.7]],
  build(s) {
    const step = ['message-circle', 'package', 'map-pin', 'user'].map((n, i) => s.tile(n, { size: W, d: 0.3, bg: i === 2 ? '#128a58' : '#ffffff', fg: i === 2 ? '#ffffff' : '#0a4227', pad: 0.26, lw: 2 }));
    const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 26), new THREE.MeshStandardMaterial({ color: 0xe0502f, roughness: 0.32, metalness: 0.05, envMap: s.env, envMapIntensity: 0.6 }));
    ball.castShadow = ball.receiveShadow = true; const b = new THREE.Group(); b.add(ball); s.stage.add(b);
    const ok = s.medal('check', { size: 0.5, d: 0.08 });
    return (t, wave) => {
      const fix = spring(t, 2.85, 0.85, 0.2) * (1 - prog(t, 7.35, 7.9, E.move));
      const alert = Math.sin(prog(t, 1.75, 2.4, E.linear) * Math.PI * 4) * (1 - prog(t, 1.75, 2.4));
      step.forEach((o, i) => { const hit = Math.sin(prog(t, 3.95 + i * 0.27, 4.35 + i * 0.27, E.linear) * Math.PI); s.put(o, { x: X[i] + (i === 1 || i === 3 ? alert * 0.012 * (i === 1 ? -1 : 1) : 0), y: -0.2 - 0.018 * hit - (i === 2 ? (1 - fix) * 0.95 : 0), z: 0.1, s: i === 2 && fix < 0.02 ? 0 : 1 }); });
      let x, y, k = 1;
      if (t < 2.4) { // first run: lands, rolls, falls through the gap
        x = keys(t, [[0.45, X[0] - 0.06], [1.45, X[2] - 0.1]], (u) => u * u * (1.6 - 0.6 * u)); const d = Math.max(0, t - 1.4);
        y = t < 0.5 ? TOP + R + (1 - Math.pow(clamp(t / 0.42), 2)) * 1.1 : TOP + R - 3.4 * d * d; x += Math.min(d, 0.3) * 0.25; k = 1 - prog(t, 1.95, 2.15);
        if (t < 0.6) y += 0.05 * Math.sin(prog(t, 0.42, 0.6, E.linear) * Math.PI);
      } else { // second run: straight through, and up into the tick
        const u = t - 3.45; x = keys(t, [[3.95, X[0] - 0.06], [5.2, X[3]]], E.move); const j = prog(t, 5.15, 5.75, E.linear);
        y = u < 0.5 ? TOP + R + (1 - Math.pow(clamp(u / 0.42), 2)) * 1.1 : TOP + R + 0.62 * Math.sin(j * Math.PI * 0.5); x = lerp(x, 0, prog(t, 5.15, 5.75, E.linear)); k = u > 0 ? 1 - prog(t, 5.6, 5.78, E.move) : 0;
        if (u < 0.6) y += 0.05 * Math.sin(prog(u, 0.42, 0.6, E.linear) * Math.PI);
      }
      s.put(b, { x, y, z: 0.1, rz: -x / R, s: k });
      const m = show(t, 5.6, 7.75, { bounce: 0.32, leave: 0.6 });
      s.put(ok, { y: 0.5 + 0.01 * wave(1), z: 0.14, ry: (1 - clamp(m)) * -2.4, s: m });
    };
  },
});
