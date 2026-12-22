/** Three nudges: the cart climbs three steps, a WhatsApp message on each, and is a sale at the top. */
import { film, show, prog, keys, spring, lerp, clamp, text, icon, THREE, E } from '../../kit';
import { block } from '../../objects';

const HOPS = [0.9, 2.2, 3.5], X = [-0.52, 0, 0.52], TOP = [-0.56, -0.3, -0.04];
export default film({
  tone: 'violet', dur: 8, start: 2.9, still: 5.3,
  cam: [[0, { yaw: -0.22, pitch: 0.1, dist: 4.1, at: [0, -0.12, 0] }], [0.8, { yaw: 0.05, pitch: 0.1, dist: 3.9, at: [0, -0.12, 0] }, 3.4], [6.2, { yaw: -0.22, pitch: 0.1, dist: 4.1, at: [0, -0.12, 0] }, 1.6]],
  build(s) {
    const steps = X.map((x, i) => { const h = TOP[i] + 0.98, m = new THREE.Mesh(block(0.5, h, 0.52, 0.03, 0.014), s.std({ color: 0xf4effd })); m.castShadow = m.receiveShadow = true; const g = new THREE.Group(); g.add(m); m.position.y = -h / 2;
      const n = s.card({ w: 100, h: 100, r: 50, d: 0.01, k: 0.0024, parent: g, edge: 0xe3d8fb, draw: (c) => text(c, String(i + 1), 50, 71, 58, { w: 650, align: 'center', fill: s.tone.deep }) }); n.position.set(0, -0.2, 0.265); return s.add(g); });
    const cart = s.card({ w: 200, h: 200, r: 50, d: 0.11, k: 0.0021, draw: (c) => icon(c, 'shopping-cart', 42, 42, 116, s.tone.deep, 1.9), back: (c) => icon(c, 'shopping-cart', 42, 42, 116, s.tone.deep, 1.9) });
    const chat = s.tile('whatsapp', { size: 0.37, d: 0.07, pad: 0.17 });
    const paid = s.card({ w: 250, h: 92, r: 46, d: 0.05, edge: 0x16a45c, draw: (c) => text(c, '₹2,419', 125, 65, 54, { w: 650, align: 'center', fill: '#fff', track: -0.04 }) });
    return (t) => {
      const drop = HOPS.map((h, i) => { const x = t - h - 0.5; return x > 0 ? -0.035 * Math.exp(-x * 5) * Math.cos(x * 14) : 0; });
      steps.forEach((g, i) => s.put(g, { x: X[i], y: TOP[i] + drop[i], z: 0 }));
      // hop n takes the cart from step n-1 to n; it enters from the left and is gone at the top
      const px = [-1.35, ...X], py = [-0.98, ...TOP];
      let n = 0, k = 0; HOPS.forEach((h, i) => { if (t >= h) { n = i; k = prog(t, h, h + 0.5, E.linear); } });
      const x = lerp(px[n], px[n + 1], k), y = lerp(py[n], py[n + 1], k) + Math.sin(k * Math.PI) * 0.3 + 0.215 + (k >= 1 ? drop[n] : 0);
      const flip = prog(t, 4.75, 5.35, E.move);
      s.put(cart, { x, y, z: 0.05, rz: -0.18 * Math.sin(k * Math.PI), ry: flip * Math.PI * 0.5, s: t < 0.85 || flip >= 1 ? 0 : 1 });
      const w = HOPS.findIndex((h) => t >= h + 0.5 && t < h + 1.35);
      const p = w < 0 ? 0 : show(t, HOPS[w] + 0.5, HOPS[w] + 1.34, { dur: 0.55, bounce: 0.3, leave: 0.25 });
      s.put(chat, { x: X[Math.max(w, 0)] + 0.24, y: TOP[Math.max(w, 0)] + 0.5, z: 0.24, rz: -0.08, s: p });
      const d = show(t, 5.05, 7.7, { dur: 0.9, bounce: 0.25, leave: 0.6 });
      s.put(paid, { x: 0.4, y: TOP[2] + 0.2 + (1 - clamp(d)) * -0.05, z: 0.12, ry: (1 - clamp(d)) * -1.5, s: d });
    };
  },
});
