/** Sales to profit as a staircase: a coin hops down each cost, the biggest step is called out, and it lands on what is kept. */
import { film, prog, spring, show, lerp, clamp, E, THREE } from '../../kit';

const TOP = [1.3, 1.3, 0.72, 0.52, 0.34], LOW = [0, 0.72, 0.52, 0.34, 0]; // sales, product, delivery, returns, kept
export default film({
  tone: 'emerald', dur: 8, start: 2.6, still: 5.4,
  cam: [[0, { yaw: -0.24, pitch: 0.1, dist: 4.4 }], [1.8, { yaw: 0.2, pitch: 0.12, dist: 4.1 }, 3.4], [6.3, { yaw: -0.24, pitch: 0.1, dist: 4.4 }, 1.6]],
  build(s) {
    const W = 0.28, X = (i) => (i - 2) * 0.32, Y = -0.8, geo = new THREE.BoxGeometry(W, 1, 0.3);
    const steps = TOP.map((_, i) => { const m = new THREE.Mesh(geo, s.std({ color: i === 0 || i === 4 ? 0x128a58 : 0xffffff })); m.receiveShadow = true; return s.add(m); });
    const red = new THREE.Color(0xe2603f), white = new THREE.Color(0xffffff);
    const coin = s.coin({ size: 0.3 });
    const icons = ['shirt', 'truck', 'undo-2'].map((n) => s.tile(n, { size: 0.2, d: 0.03, fg: '#0a4227', pad: 0.2 }));
    return (t) => {
      const off = prog(t, 6.9, 7.7, E.move), big = show(t, 4.95, 6.7, { dur: 0.7, bounce: 0.2, leave: 0.5 });
      steps.forEach((m, i) => {
        const k = spring(t, 0.25 + i * 0.2, 0.95, 0.12) * (1 - off), h = TOP[i] - LOW[i], base = LOW[i] || 0;
        m.visible = k > 0.01; m.scale.y = Math.max(0.001, h * k);
        m.position.set(X(i), Y + base * clamp(k) + (h * k) / 2, 0.15 + (i === 1 ? big * 0.16 : 0));
        if (i === 1) m.material.color.copy(white).lerp(red, clamp(big));
      });
      icons.forEach((m, i) => { const a = spring(t, 1.0 + i * 0.2, 0.7, 0.2) * (1 - prog(t, 6.6, 7.1, E.move)); s.put(m, { x: X(i + 1), y: Y + LOW[i + 1] - 0.16, z: 0.2 + (i === 0 ? big * 0.12 : 0), s: a * (i === 0 ? 1 + 0.12 * big : 1) }); });
      // the coin
      const r = 0.15; let x, y, hop = 0, turn = 0;
      const S = [[1.95, 0, 1, 0.45], [2.45, 1, 2, 0.62], [3.12, 2, 3, 0.48], [3.65, 3, 4, 0.52]];
      const pos = [[X(0), TOP[0]], [X(1), TOP[1]], [X(2), TOP[2]], [X(3), TOP[3]], [X(4), TOP[4]]];
      [x, y] = pos[0];
      for (const [at, a, b, d] of S) { const k = clamp((t - at) / d); if (k <= 0) break; x = lerp(pos[a][0], pos[b][0], k); y = lerp(pos[a][1], pos[b][1], k * k); hop = Math.sin(k * Math.PI) * (a ? 0.15 : 0.06); turn += k; }
      const drop = clamp((t - 1.2) / 0.45), sq = t > 4.17 ? Math.exp(-(t - 4.17) * 6) * Math.abs(Math.sin((t - 4.17) * 11)) * 0.05 : 0;
      s.put(coin, { x, y: Y + y + r + 0.005 + hop + sq + (1 - drop * drop) * 0.9 + off * 1.6, z: 0.16, ry: turn * Math.PI * 2, s: t > 1.2 && off < 1 ? 1.0 : 0 });
    };
  },
});
