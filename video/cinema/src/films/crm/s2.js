/** One tap opens Priya like a book: order, chat and campaign are all inside. */
import { film, show, prog, spring, tapAt, text, box, icon, image, lerp, clamp, E, INK, THREE } from '../../kit';

export default film({
  tone: 'sky', dur: 8, start: 0.3, still: 4.6,
  cam: [[0, { yaw: 0.14, pitch: 0.05 }], [1.2, { yaw: -0.14, pitch: 0.06, dist: 4.1 }, 2.6], [5.9, { yaw: 0.14, pitch: 0.05 }, 1.9]],
  build(s) {
    const W = 225, H = 320, w = W * s.K;
    const page = s.card({ w: W, h: H, r: 24, d: 0.03, draw: (c, t) => {
      [['package-check', '#cf8a3a'], ['whatsapp'], ['megaphone', '#2b74c9']].forEach(([n, bg], i) => {
        const k = spring(t, 2.15 + i * 0.5, 0.7, 0.3), y = 64 + i * 96; if (k <= 0) return;
        if (i < 2) box(c, 53, y + 30, 6, 40 * clamp(spring(t, 2.5 + i * 0.5, 0.6, 0)), 3, '#d5dde8');
        c.save(); c.translate(56, y); c.scale(k, k);
        if (bg) { box(c, -32, -32, 64, 64, 19, bg); icon(c, n, -19, -19, 38, '#fff', 2); } else c.drawImage(s.art[n], -34, -34, 68, 68);
        c.restore();
        const g = clamp(k); box(c, 106, y - 17, 94 * g, 13, 6, INK); box(c, 106, y + 6, 66 * g, 11, 5, '#d5dde8');
      });
    } });
    const hinge = new THREE.Group(); s.stage.add(hinge);
    const cover = s.card({ w: W, h: H, r: 24, d: 0.022, parent: hinge, draw: (c) => { image(c, s.art.priya, 12, 12, W - 24, 226, 16, 0.4); text(c, 'Priya', W / 2, 288, 40, { w: 600, align: 'center', track: -0.035 }); },
      back: (c) => { c.save(); c.translate(W, H); c.rotate(Math.PI); box(c, 0, 0, W, H, 0, '#e4eefa'); image(c, s.art.priya, W / 2 - 62, 74, 124, 124, 62, 0.4); text(c, 'Priya', W / 2, 250, 34, { w: 600, align: 'center', track: -0.035 }); c.restore(); } });
    cover.position.set(w / 2, 0, 0.015);
    const f = s.finger({ size: 0.11 });
    return (t) => {
      const open = spring(t, 1.35, 1.5, 0.1) * (1 - prog(t, 6.2, 7.3, E.move)), press = tapAt(t, 1.2), x = 0.42 * open;
      s.put(page, { x, z: 0.12 - 0.015 * press, s: 1.12 });
      hinge.position.set(x - (w / 2) * 1.12, 0, 0.145 - 0.015 * press); hinge.scale.setScalar(1.12); hinge.rotation.y = -2.55 * open;
      const seen = show(t, 0.45, 1.75, { bounce: 0, leave: 0.35 });
      f.set(0.2 + (1 - clamp(seen)) * 0.3, -0.25 - (1 - clamp(seen)) * 0.4, 0.19, press, seen);
    };
  },
});
