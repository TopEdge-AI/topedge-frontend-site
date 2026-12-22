/** Change an address from the canvas: the pin hops to another house and the parcel follows it. */
import { film, THREE, prog, spring, keys, lerp, clamp, box, E, show } from '../../kit';
import { house, pin } from './parts.mjs';

export default film({
  tone: 'emerald', dur: 6, start: 0.9, still: 4.1,
  cam: [[0, { yaw: 0.0, pitch: 0.1, dist: 4.1 }]],
  build(s) {
    const map = new THREE.Group(); s.stage.add(map);
    s.card({ w: 380, h: 340, r: 40, d: 0.06, parent: map, draw: (c) => {
      box(c, 0, 0, 380, 340, 0, '#e9f6ee');
      const road = (w, col, dash = []) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.setLineDash(dash); c.beginPath(); for (const x of [80, 300]) { c.moveTo(190, 312); c.lineTo(190, 225); c.quadraticCurveTo(190, 190, x < 190 ? 155 : 225, 190); c.lineTo(x < 190 ? 105 : 275, 190); c.quadraticCurveTo(x, 190, x, 150); c.lineTo(x, 120); } c.stroke(); c.setLineDash([]); };
      road(44, '#ffffff'); road(3, '#a9d9bd', [10, 13]);
    } });
    const up = (o, x, y, z = 0.03) => { const g = new THREE.Group(); g.rotation.x = Math.PI / 2; g.position.set(x, y, z); map.add(g); g.add(o); return g; };
    const h = [-0.44, 0.44].map((x) => { const o = house(s, { size: 0.4, parent: map }); up(o, x, 0.33); return o; });
    const p = pin(s, { size: 0.46, parent: map }), pg = up(p, 0, 0.33);
    const b = s.parcel({ size: 0.27, parent: map }), bg = up(b, 0, 0);
    // paths on the board, by hand: start, junction, a step to the left, then all the way right
    return (t, wave) => {
      s.put(map, { y: -0.2, z: 0.1, rx: -0.92, rz: 0.03 * wave(1) });
      const hop = prog(t, 2.0, 2.85, E.move) - prog(t, 5.2, 5.9, E.move), air = Math.sin(clamp(hop) * Math.PI);
      const land = t < 4 ? Math.sin(prog(t, 2.8, 3.2, E.linear) * Math.PI) : 0;
      pg.position.x = lerp(-0.44, 0.44, hop); p.position.y = 0.4 + 0.2 * air - 0.05 * land + 0.012 * wave(3); p.rotation.z = -0.5 * Math.sin(clamp(hop) * Math.PI * 2) * 0.6; p.rotation.x = -0.5; p.rotation.y = hop * Math.PI * 2;
      h.forEach((o, i) => o.scale.setScalar(1 + 0.12 * (i ? land : 0)));
      const x = keys(t, [[0.9, 0], [1.7, -0.2], [2.7, -0.2], [3.9, 0.44]]), y = keys(t, [[0.1, -0.5], [1.0, -0.12], [3.7, -0.12], [4.5, 0.12]]);
      const k = show(t, 0.02, 1e9, { bounce: 0.2, dur: 0.7 }) * (1 - prog(t, 4.6, 5.1, E.move));
      bg.position.set(x, y, 0.03); b.position.y = 0.1 * clamp(k); b.scale.setScalar(Math.max(k, 0.001)); b.visible = k > 0.01;
      b.rotation.y = keys(t, [[0.9, 0], [1.7, 0.3], [2.6, 0.3], [3.2, -0.35], [4.2, 0]]);
    };
  },
});
