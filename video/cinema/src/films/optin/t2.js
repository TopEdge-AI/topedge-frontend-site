/** Triggers: turn the dial to choose the moment the popup appears. */
import { film, THREE, prog, spring, show, icon, text, box, clamp, lerp, E } from '../../kit';
import { solid, GOLD } from './parts.mjs';

const NAMES = ['clock', 'leave', 'shopping-cart'], ANG = [-0.95, 0, 0.95];
export default film({
  tone: 'amber', dur: 6, start: 0.9, still: 3.3,
  cam: [[0, { yaw: 0.14, pitch: 0.06, dist: 4.1 }]],
  build(s) {
    const seq = [0, 1, 2]; // each stop lasts two seconds
    const lit = (t, i) => { const u = (t - i * 2 + 6) % 6; return prog(u, 0.32, 0.45) * (1 - prog(u, 1.95, 2.1)); };
    const plate = s.card({ w: 370, h: 270, r: 60, d: 0.07, draw: (c, t) => {
      c.strokeStyle = '#eadfc9'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(185, 190, 102, -Math.PI / 2 - 0.62, -Math.PI / 2 - 0.3); c.moveTo(185 + 102 * Math.sin(0.3), 190 - 102 * Math.cos(0.3)); c.arc(185, 190, 102, -Math.PI / 2 + 0.3, -Math.PI / 2 + 0.62); c.stroke();
      NAMES.forEach((n, i) => { const x = 185 + 132 * Math.sin(ANG[i]), y = 190 - 132 * Math.cos(ANG[i]) + (i === 1 ? 6 : 8), k = lit(t, i); box(c, x - 36, y - 36, 72, 72, 24, '#f6eedf'); c.globalAlpha = k; box(c, x - 36, y - 36, 72, 72, 24, '#573600'); c.globalAlpha = 1; icon(c, n, x - 21, y - 21, 42, k > 0.5 ? '#ffffff' : '#a08a66', 2.2); });
    } });
    const knob = new THREE.Group(); s.stage.add(knob); const turn = new THREE.Group(); knob.add(turn);
    const body = solid(new THREE.CylinderGeometry(0.2, 0.235, 0.2, 72), s.std({ color: 0xe8682c }), 0, 0, 0.1); body.rotation.x = Math.PI / 2;
    const ring = solid(new THREE.TorusGeometry(0.236, 0.016, 16, 80), GOLD(s), 0, 0, 0.012), top = solid(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 72), s.std({ color: 0xf07c42 }), 0, 0, 0.204); top.rotation.x = Math.PI / 2;
    const mark = solid(new THREE.CapsuleGeometry(0.017, 0.085, 6, 16), s.std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.3 }), 0, 0.105, 0.212);
    const grip = new THREE.CapsuleGeometry(0.013, 0.13, 4, 10); for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, m = solid(grip, body.material, Math.sin(a) * 0.216, Math.cos(a) * 0.216, 0.1); m.rotation.x = Math.PI / 2; turn.add(m); }
    turn.add(body, top, mark); knob.add(ring);
    const pop = s.card({ w: 200, h: 150, r: 28, d: 0.045, draw: (c) => { icon(c, 'gift', 64, 18, 72, '#e8682c', 1.9); box(c, 34, 104, 132, 27, 13.5, '#573600'); } });
    return (t, wave) => {
      s.put(plate, { y: -0.34, z: 0.1, rx: -0.12 }); s.put(knob, { y: -0.34 - 0.2, z: 0.165, rx: -0.12 });
      const step = (i) => spring(t, i * 2, 0.55, 0.22);
      const from = ANG[2], a = from + (ANG[0] - from) * step(0) + (ANG[1] - ANG[0]) * step(1) + (ANG[2] - ANG[1]) * step(2);
      turn.rotation.z = -a;
      const u = t % 2, k = show(u, 0.42, 2.0, { dur: 0.75, bounce: 0.26, leave: 0.42 });
      s.put(pop, { y: 0.52 - (1 - clamp(k)) * 0.28, z: 0.24, rx: (1 - clamp(k)) * -1.1, s: k < 0.05 ? 0 : k * 1.05 });
    };
  },
});
