/** Products ranked by what they earn. The one with no cost entered sinks to the bottom. */
import { film, prog, spring, box, icon, text, clamp, lerp, E, tag } from '../../kit';

export default film({
  tone: 'emerald', dur: 8, start: 1.0, still: 5.2,
  cam: [[0, { yaw: -0.16, pitch: 0.05, dist: 4.4 }], [1.6, { yaw: 0.14, pitch: 0.05, dist: 4.1 }, 2.6], [6, { yaw: -0.16, pitch: 0.05, dist: 4.4 }, 1.8]],
  build(s) {
    const items = [['watch', 0, 0], ['shirt', 1, 1], ['footprints', 2, 0.5]]; // the first has no cost
    const rows = items.map(([ic, i, k]) => s.card({ w: 370, h: 118, r: 28, d: 0.04, draw: (c, t) => {
      box(c, 18, 18, 82, 82, 20, k ? '#dff3e7' : '#eceaf0'); icon(c, ic, 36, 36, 46, k ? '#0a4227' : '#8b8593', 1.8);
      if (k) box(c, 124, 42, 220 * k * (prog(t, 0.6 + i * 0.15, 1.5 + i * 0.15) * (1 - prog(t, 7.0, 7.7, E.move)) * 0.85 + 0.15), 34, 17, '#16a45c');
      else { box(c, 124, 42, 220, 34, 17, null, '#c4bfcb', 2.5); text(c, '?', 234, 70, 29, { w: 600, align: 'center', fill: '#8b8593' }); }
    } }));
    const slot = (n) => 0.54 - n * 0.54;
    return (t, wave) => {
      const sink = spring(t, 2.5, 1.25, 0.12) * (1 - prog(t, 6.0, 7.2, E.move)), lift = Math.sin(clamp(sink) * Math.PI);
      const up = (d) => spring(t, 2.5 + d, 1.1, 0.12) * (1 - prog(t, 6.0, 7.2, E.move));
      s.put(rows[0], { y: slot(2 * sink), z: 0.1 + lift * 0.42, rx: lift * 0.1, s: 1 - 0.05 * clamp(sink) });
      s.put(rows[1], { y: slot(1 - up(0.1)), z: 0.12, s: 1 });
      s.put(rows[2], { y: slot(2 - up(0.22)), z: 0.12, s: 1 });
    };
  },
});
