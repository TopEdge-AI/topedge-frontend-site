/** Store pages and the policy go into the bot, one by one; the answer that comes out is the one on the page. */
import { film, show, prog, spring, text, box, image, clamp, lerp, E, THREE } from '../../kit';
import { bot, bubble, block } from './parts.mjs';

export default film({
  tone: 'violet', dur: 6, start: 1.95, still: 4.4,
  cam: [[0, { yaw: -0.14, pitch: 0.2, dist: 4.3 }]],
  build(s) {
    const gulps = [1.25, 3.0], gulp = (t) => gulps.reduce((a, g) => a + (t > g ? Math.exp(-(t - g) * 5) * Math.sin((t - g) * 13) : 0), 0);
    const b = bot(s, { size: 0.86, d: 0.42, awake: () => 1 });
    b.children.slice(1).forEach((o) => (o.visible = false)); // no aerial here: the slot is on top
    const slot = new THREE.Mesh(block(0.62, 0.1, 0.02, 0.05, 0.006), s.std({ color: 0x2a1a4a })); slot.rotation.x = -Math.PI / 2; slot.position.y = 0.425; b.add(slot);
    const shop = s.card({ w: 134, h: 172, r: 10, d: 0.018, draw: (c) => { image(c, s.art.photo, 9, 9, 116, 106, 7, 0.3); box(c, 12, 128, 84, 11, 5, '#0b0a10'); box(c, 12, 148, 108, 9, 4, '#d8d4df'); } });
    const rule = s.card({ w: 134, h: 172, r: 10, d: 0.018, draw: (c) => { text(c, 'Exchange', 12, 34, 24, { w: 600, track: -0.03 }); box(c, 12, 52, 108, 9, 4, '#d8d4df'); box(c, 8, 76, 118, 42, 9, '#e6dcff'); text(c, '7 days', 67, 107, 32, { w: 650, align: 'center', track: -0.03, fill: '#4a1ba8' }); box(c, 12, 132, 108, 9, 4, '#d8d4df'); box(c, 12, 150, 70, 9, 4, '#d8d4df'); } });
    const out = bubble(s, { w: 290, h: 110, label: 'Yes, 7 days', size: 46, side: -1, tx: 0 });
    const feed = (t, at) => { // hangs above the slot, then is swallowed
      const k = show(t, at, 1e9, { dur: 0.8, bounce: 0.14 }), d = prog(t, at + 0.85, at + 1.5, E.move);
      return { x: 0, y: lerp(0.5, -0.38, d) + (1 - clamp(k)) * 0.55, z: 0.02, ry: (1 - clamp(k)) * -1.3 + 0.1 * (1 - d), rx: 0, s: t > at && d < 1 ? clamp(k * 1.3) : 0 };
    };
    return (t) => {
      const g = gulp(t);
      s.put(b, { y: -0.42 - 0.03 * g, z: 0.02, ry: 0.0 }); b.scale.set(1 + 0.035 * g, 1 - 0.05 * g, 1 + 0.035 * g);
      s.put(shop, feed(t, -0.05)); s.put(rule, feed(t, 1.7));
      const m = show(t, 3.45, 5.75, { bounce: 0.2, leave: 0.6 });
      s.put(out, { y: 0.52 - (1 - clamp(m)) * 0.42, z: 0.14, ry: 0.04, s: m * 1.02 });
    };
  },
});
