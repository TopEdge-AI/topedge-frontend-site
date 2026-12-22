/** Two piles of what was kept: last month, and this month beside it. */
import { film, prog, spring, text, clamp, E } from '../../kit';

export default film({
  tone: 'emerald', dur: 8, start: 3.9, still: 5.2,
  cam: [[0, { yaw: -0.18, pitch: 0.2, dist: 4.3 }], [1.2, { yaw: 0.14, pitch: 0.2, dist: 3.9 }, 3], [6, { yaw: -0.18, pitch: 0.2, dist: 4.3 }, 1.9]],
  build(s) {
    const N = [3, 6], H = 0.115;
    const piles = N.map((n) => Array.from({ length: n }, () => s.coin({ size: 0.6 })));
    const label = ['Last month', 'This month'].map((x, i) => s.card({ w: 190, h: 60, r: 30, edge: i ? 0x0b0a10 : 0xffffff, draw: (c) => text(c, x, 95, 40, 27, { w: 600, align: 'center', fill: i ? '#fff' : '#0b0a10' }) }));
    return (t) => {
      piles.forEach((p, j) => p.forEach((c, i) => {
        const at = (j ? 1.75 : 0.35) + i * 0.23, k = clamp((t - at) / 0.42), fall = k * k, land = t > at + 0.42 ? Math.exp(-(t - at - 0.42) * 9) * Math.sin((t - at - 0.42) * 26) * 0.012 : 0;
        const away = prog(t, 6.9 + (N[j] - i) * 0.05, 7.6 + (N[j] - i) * 0.05, E.exit);
        s.put(c, { x: (j ? 0.4 : -0.4) + 0.012 * Math.sin(i * 2.4 + j), y: -0.44 + i * H + (1 - fall) * 1.5 + land + away * 1.9, z: 0.3, rx: -Math.PI / 2 + (1 - fall) * 0.5, rz: i * 0.7, s: t > at && away < 1 ? 1 : 0 });
      }));
      label.forEach((l, j) => { const a = spring(t, j ? 1.5 : 0.1, 0.8, 0.15) * (1 - prog(t, 7.2, 7.8, E.move)); s.put(l, { x: j ? 0.4 : -0.4, y: -0.72, z: 0.5, rx: -0.12, s: a * 0.92 }); });
    };
  },
});
