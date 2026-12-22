/** Subscriber list: a yes is stamped with its time, then filed. */
import { film, THREE, show, prog, spring, text, box, image, clamp, lerp, E } from '../../kit';
import { block } from '../../objects';
import { stamp, solid } from './parts.mjs';

export default film({
  tone: 'amber', dur: 6, start: 0.9, still: 3.1,
  cam: [[0, { yaw: -0.16, pitch: 0.12, dist: 4.1 }]],
  build(s) {
    const tray = new THREE.Group(); s.stage.add(tray);
    tray.add(solid(block(1.46, 0.5, 0.06, 0.05, 0.015), s.std({ color: 0x9a5a14 }), 0, 0, 0.2), solid(block(1.46, 0.62, 0.05, 0.05, 0.015), s.std({ color: 0x7d470c }), 0, 0.06, -0.3));
    for (const x of [-1, 1]) tray.add(solid(new THREE.BoxGeometry(0.05, 0.48, 0.52), s.std({ color: 0x8a4f10 }), x * 0.7, 0, -0.05));
    const tag = s.card({ w: 170, h: 54, r: 12, d: 0.012, parent: tray, draw: (c) => { c.drawImage(s.art.whatsapp, 12, 8, 38, 38); box(c, 62, 21, 90, 13, 6.5, '#d9cfc0'); } }); tag.position.set(0, 0, 0.24);
    const old = [0, 1, 2].map((i) => { const o = s.card({ w: 300, h: 190, r: 20, d: 0.014, edge: 0xffffff, draw: (c) => { c.beginPath(); c.arc(40, 36, 18, 0, 7); c.fillStyle = ['#e0b06a', '#d08a5a', '#c9a27e'][i]; c.fill(); box(c, 70, 29, 110, 14, 7, '#ded6c8'); box(c, 252, 22, 28, 28, 14, '#16a45c'); } }); return o; });
    const card = s.card({ w: 300, h: 210, r: 24, d: 0.018, draw: (c, t) => {
      image(c, s.art.priya, 18, 18, 66, 66, 33, 0.4); text(c, 'Priya', 98, 63, 37, { w: 600, track: -0.035 });
      box(c, 20, 112, 104, 13, 6.5, '#e4ddd0'); box(c, 20, 138, 84, 13, 6.5, '#e4ddd0'); box(c, 20, 164, 96, 13, 6.5, '#e4ddd0');
      if (t > 1.72 && t < 5.5) { c.save(); c.translate(210, 144); c.rotate(-0.1); box(c, -66, -39, 132, 78, 13, null, '#0f7a4e', 5); text(c, 'Yes', 0, -2, 36, { w: 700, align: 'center', fill: '#0f7a4e' }); text(c, '4:48 PM', 0, 25, 22, { w: 600, align: 'center', fill: '#0f7a4e' }); c.restore(); }
    } });
    const st = stamp(s, { parent: card });
    return (t, wave) => {
      s.put(tray, { y: -0.68, z: 0.12 });
      old.forEach((o, i) => s.put(o, { x: [0.01, -0.02, 0.015][i], y: -0.5 + i * 0.045, z: 0.2 - i * 0.09, rx: -0.12, s: 1 }));
      const file = prog(t, 3.9, 5.0, E.move), back = prog(t, 5.05, 5.45), up = spring(t, 0.02, 0.85, 0.14), hit = Math.sin(prog(t, 1.68, 1.95, E.linear) * Math.PI);
      // files in front of the others, then rises again as the next card
      const y = t < 3.5 ? lerp(-0.62, 0.26, up) : lerp(0.26, -0.62, file);
      s.put(card, { y: y - 0.02 * hit, z: lerp(0.29, 0.34, 0) + 0.16 * Math.sin(clamp((y + 0.62) / 0.88) * Math.PI * 0.5), rx: -0.3 * clamp((y + 0.5) / 0.7) + 0.05 * hit, s: 1.12 });
      const come = prog(t, 0.75, 1.45, E.move), press = prog(t, 1.45, 1.7, E.exit), lift = prog(t, 1.95, 2.3, E.move), go = prog(t, 2.2, 2.95, E.move);
      st.visible = t > 0.75 && t < 2.95;
      st.position.set(0.054 + 0.9 * (1 - come) + 0.9 * go, -0.156 + 0.3 * (1 - come) + 0.3 * go, 0.012 + 0.24 * (1 - press) + 0.24 * lift);
      st.rotation.set(0, 0.35 * (1 - press) + 0.35 * lift, 0.1); st.scale.setScalar(lerp(0.4, 1, come) * lerp(1, 0.4, go));
    };
  },
});
