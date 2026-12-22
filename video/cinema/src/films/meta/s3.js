/** Point a phone at the printed code and the shop opens on it. */
import { film, prog, spring, box, text, image, icon, lerp, clamp, E, GREEN, THREE } from '../../kit';
import { qr } from './parts.mjs';

export default film({
  tone: 'sky', dur: 8, start: 0.4, still: 4.4,
  cam: [[0, { yaw: 0.16, pitch: 0.05 }], [2.2, { yaw: -0.08, pitch: 0.04, dist: 4.15 }, 2], [5.4, { yaw: 0.16, pitch: 0.05 }, 2.2]],
  build(s) {
    const stand = s.card({ w: 220, h: 270, r: 26, d: 0.05, k: 0.0034, draw: (c) => { qr(c, 24, 24, 172); c.drawImage(s.art.whatsapp, 86, 210, 48, 48); } });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.014, 0.014), s.std({ color: 0x25b365, emissive: 0x25b365, emissiveIntensity: 0.6 })); beam.userData.cast = false; s.stage.add(beam);
    const phone = s.phone((c, t) => {
      const open = prog(t, 2.95, 3.55) * (1 - prog(t, 6.7, 7.3, E.move)), lock = spring(t, 2.5, 0.45, 0.25) * (1 - prog(t, 6.7, 7.3));
      box(c, 0, 0, 393, 852, 0, '#23272e'); box(c, 86, 298, 221, 221, 12, '#fff'); qr(c, 103, 315, 187);
      c.strokeStyle = lock > 0.4 ? '#35d07f' : '#fff'; c.lineWidth = 9; c.lineCap = c.lineJoin = 'round';
      const r = lerp(152, 132, lock);
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(196 + a * r, 408 + b * (r - 46)); c.lineTo(196 + a * r, 408 + b * r); c.lineTo(196 + a * (r - 46), 408 + b * r); c.stroke(); }
      c.beginPath(); c.arc(196, 732, 38, 0, 7); c.fillStyle = '#fff'; c.fill();
      if (open > 0) {
        c.save(); c.translate(196.5, 408); c.scale(lerp(0.5, 1, open), lerp(0.3, 1, open)); c.translate(-196.5, -408); c.globalAlpha = clamp(open * 1.6);
        box(c, 0, 0, 393, 852, 0, '#fff');
        image(c, s.art.photo, 20, 74, 353, 430, 28, 0.3); box(c, 24, 540, 230, 26, 13, '#0b0a10'); text(c, '₹2,419', 24, 642, 60, { w: 600, track: -0.045 });
        box(c, 24, 700, 345, 90, 28, '#16a45c'); text(c, 'Chat', 196, 760, 42, { w: 600, align: 'center', fill: '#fff', track: -0.03 }); c.restore();
      }
      box(c, 134, 12, 125, 36, 18, '#000');
    });
    return (t, wave) => {
      const scan = prog(t, 1.15, 2.45, E.linear), near = prog(t, 0.6, 1.4, E.move) * (1 - prog(t, 2.9, 3.8, E.move)), jolt = Math.sin(prog(t, 2.95, 3.45, E.linear) * Math.PI);
      s.put(stand, { x: -0.5, y: 0.02, z: 0.06, ry: 0.14 });
      beam.visible = scan > 0 && scan < 1;
      beam.position.set(-0.5, 0.05 + 0.4 * Math.cos(scan * Math.PI * 2), 0.18); beam.rotation.y = 0.14;
      s.put(phone, { x: 0.45 - 0.03 * near, y: -0.02 + 0.012 * wave(1), z: 0.16 + 0.2 * near + 0.08 * jolt, ry: -0.16 + 0.42 * near, rx: -0.02, s: 1.04 });
    };
  },
});
