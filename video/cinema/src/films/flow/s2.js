/** Buttons and branches: each button leads somewhere else. Three taps, three answers. */
import { film, show, prog, tapAt, clamp, lerp, E, THREE } from '../../kit';
import { block } from '../../objects';

const X = [-0.52, 0, 0.52], AT = [0.9, 3.55, 6.2];
export default film({
  tone: 'emerald', dur: 8, start: 2.1, still: 2.4,
  cam: [[0, { yaw: -0.1, pitch: 0.08, dist: 3.95 }]],
  build(s) {
    const keysTop = ['package', 'repeat', 'user'].map((n) => s.tile(n, { size: 0.4, d: 0.16, bg: '#ffffff', fg: '#0f7a4e', pad: 0.25, lw: 2.2 }));
    const wells = X.map(() => { const m = new THREE.Mesh(block(0.47, 0.47, 0.07, 0.13, 0.02), s.std({ color: 0x0f7a4e })); m.castShadow = m.receiveShadow = true; s.stage.add(m); return m; });
    const wire = X.map((x) => s.cable([[x, -0.4, 0.08], [x, -0.29, 0.08], [x * 0.35, -0.17, 0.08], [0, 0.0, 0.08]], { r: 0.017, bead: 0.05 }));
    const got = [s.parcel({ size: 0.74 }), s.shirt({ size: 0.92 }), s.person('priya', { size: 0.01 })];
    got[2].visible = false;
    const human = s.card({ w: 200, h: 200, r: 100, d: 0.08, k: 0.0036, draw: (c) => { c.beginPath(); c.arc(100, 100, 91, 0, 7); c.fillStyle = '#ffd58c'; c.fill(); c.save(); c.clip(); c.fillStyle = '#0a4227'; c.beginPath(); c.ellipse(100, 192, 66, 66, 0, 0, 7); c.fill(); c.beginPath(); c.arc(100, 82, 36, 0, 7); c.fill(); c.restore(); } });
    const f = s.finger({ size: 0.11 });
    return (t, wave) => {
      X.forEach((x, i) => {
        const at = AT[i], p = tapAt(t, at), end = i < 2 ? AT[i + 1] - 0.05 : 9; // the last one leaves over the seam
        s.put(wells[i], { x, y: -0.62, z: 0.02 });
        s.put(keysTop[i], { x, y: -0.62, z: 0.11 - 0.075 * p });
        const w = i < 2 ? 1 : 0, u = i === 2 && t < 1 ? t + 8 : t, off = i < 2 ? end : at + 2.3;
        wire[i].visible = u > at && u < off; wire[i].set(prog(u, at + 0.08, at + 0.5, E.move) * (1 - prog(u, off - 0.5, off - 0.05, E.move))); wire[i].ball(prog(u, at + 0.12, at + 0.62, E.move));
        const k = show(u, at + 0.5, off, { bounce: 0.2, leave: 0.5 }), o = i === 2 ? human : got[i];
        s.put(o, { x: 0, y: 0.32 - (1 - clamp(k)) * 0.3 + 0.01 * wave(2), z: 0.2, rx: i === 0 ? 0.14 : 0, ry: [-0.45, 0.12, 0.05][i] + (1 - clamp(k)) * -1.1, s: k < 0.12 ? 0 : k });
      });
      // the finger glides from key to key
      const x = t < AT[0] ? lerp(0.52, -0.52, prog(t, 0, 0.7, E.move)) : t < AT[1] ? lerp(-0.52, 0, prog(t, 2.5, 3.3, E.move)) : lerp(0, 0.52, prog(t, 5.15, 5.95, E.move));
      f.set(x + 0.04, -0.68, 0.2 - 0.06 * AT.reduce((a, q) => a + tapAt(t, q), 0), AT.reduce((a, q) => a + tapAt(t, q), 0), 1);
    };
  },
});
