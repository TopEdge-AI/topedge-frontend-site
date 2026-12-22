/** Template approval, 12.4 s. Words. A message waits at a gate, Meta says yes, the barrier lifts. Words. It reaches her phone. */
import { film, show, prog, spring, tapAt, thread, onPhone, icon, lerp, clamp, E, THREE } from '../../kit';
import { message } from './parts.mjs';

export default film({
  tone: 'sky', dur: 12.4, start: 0.85, still: 4.9,
  words: [{ at: 0, to: 2.1, lines: ['Meta says', 'yes first.'] }, { at: 7.0, to: 8.6, lines: ['Then it', 'reaches her.'] }],
  cam: [[0, { yaw: -0.16, dist: 4.4 }], [2.5, { yaw: 0.12, dist: 4.1 }, 2.4], [5.1, { yaw: -0.05, dist: 4.4 }, 1.6], [9.0, { yaw: 0.12, dist: 3.5, at: [0, 0.02, 0] }, 2.2], [11.0, { yaw: -0.16, dist: 4.4 }, 1.35]],
  build(s) {
    const msg = s.card({ w: 210, h: 270, r: 24, d: 0.03, draw: (c) => message(c, s.art) });
    // the gate: a post, and an arm that turns on it
    const gate = new THREE.Group(), arm = new THREE.Group(), white = s.std({ color: 0xffffff }), blue = s.std({ color: s.tone.deep });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.05, 40), white); post.position.y = -0.455;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.06, 48), white); foot.position.y = -0.95;
    for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.095, 0.05), i % 2 ? white : blue); m.position.x = -0.03 - i * 0.14; arm.add(m); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.09, 48), blue); hub.rotation.x = Math.PI / 2; arm.add(hub);
    arm.position.set(0, -0.17, 0.09);
    gate.add(post, foot, arm); s.add(gate);
    const n = 200, meta = s.card({ w: n, h: n, r: 54, d: 0.09, k: 0.0019, parent: gate,
      draw: (c) => c.drawImage(s.art.meta, 36, 36, 128, 128),
      back: (c) => { c.fillStyle = '#16a45c'; c.fillRect(0, 0, n, n); icon(c, 'check', 44, 46, 112, '#fff', 3); } });
    const phone = s.phone((c, t) => thread(c, t, [
      { at: 9.35, photo: s.art.photo, title: 'Your cart is saved, Priya', text: 'Sky Linen Shirt, size M.', buttons: ['Complete checkout'], tap: { i: 0, at: 10.7 } },
    ]));
    const f = s.finger();
    return (t, wave) => {
      const g = show(t, 2.0, 7.0, { dur: 1, bounce: 0.14, leave: 0.8 });
      s.put(gate, { x: 0.54, y: (1 - g) * -2.1, z: 0.28, s: g > 0.002 ? 1 : 0 });
      const knock = Math.sin(prog(t, 3.42, 4.1, E.linear) * Math.PI * 4) * (1 - prog(t, 3.42, 4.1, E.linear)) * 0.03;
      arm.rotation.z = -1.42 * spring(t, 5.0, 0.95, 0.18) + knock;
      const flip = spring(t, 4.3, 0.75, 0.16);
      s.put(meta, { y: 0.24, z: 0.02 + 0.2 * Math.sin(clamp(flip) * Math.PI), rx: -Math.PI * flip });
      const come = prog(t, 2.35, 3.45, E.move), bump = Math.sin(prog(t, 3.42, 3.9, E.linear) * Math.PI) * -0.07;
      const through = prog(t, 5.45, 6.4, E.move), off = prog(t, 6.05, 7.0, E.move);
      s.put(msg, { x: -0.12 - off * 2.9, y: 0.12 + 0.2 * (1 - come), z: lerp(-0.72, 0.1, come) + bump + through * 0.95, ry: 0.1 * (1 - come) + off * 0.5, rx: -0.03, s: t > 7 ? 0 : spring(t, 2.3, 0.9, 0.1) });
      const up = show(t, 8.5, 12.3, { dur: 1.1, bounce: 0.12, leave: 0.9 }), press = tapAt(t, 10.7), seen = show(t, 9.95, 11.35, { bounce: 0 });
      s.put(phone, { y: -0.02 - (1 - up) * 2.1, z: 0.1 - 0.012 * press, ry: -0.08 + (1 - clamp(up)) * 0.7 + 0.03 * wave(3), rx: -0.03 + 0.012 * press, s: up > 0.002 ? 1.16 : 0 });
      const [bx, by, bz] = onPhone(164, 426);
      f.set(bx * 1.16 + (1 - clamp(seen)) * 0.35, phone.position.y + by * 1.16 - (1 - clamp(seen)) * 0.45, 0.12 + bz * 1.16, press, seen);
    };
  },
});
