/** Publishing: one flow leaves the dock, the new one drops in, and it is live. */
import { film, THREE, prog, spring, text, box, icon, tag, clamp, lerp, E } from '../../kit';
import { block } from '../../objects';

export default film({
  tone: 'emerald', dur: 8, start: 1.0, still: 3.4,
  cam: [[0, { yaw: -0.2, pitch: 0.1, dist: 4.2 }], [2.2, { yaw: 0.16, pitch: 0.1, dist: 3.9 }, 2.2], [6.1, { yaw: -0.2, pitch: 0.1, dist: 4.2 }, 1.8]],
  build(s) {
    const dock = new THREE.Group(); s.stage.add(dock);
    const m = (geo, color, x, y, z, more = {}) => { const o = new THREE.Mesh(geo, s.std({ color, ...more })); o.castShadow = o.receiveShadow = true; o.position.set(x, y, z); dock.add(o); return o; };
    m(block(1.34, 0.34, 0.14, 0.07, 0.02), 0xffffff, 0, 0, 0.13); m(block(1.34, 0.34, 0.14, 0.07, 0.02), 0xf1f7f3, 0, 0, -0.13); m(block(1.3, 0.24, 0.2, 0.05, 0.01), 0x0a4227, 0, -0.04, 0);
    const lampMat = s.std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.3 }), lamp = new THREE.Mesh(new THREE.SphereGeometry(0.062, 36, 20), lampMat); lamp.scale.z = 0.5; lamp.position.set(-0.2, 0, 0.205); lamp.castShadow = true; dock.add(lamp);
    const label = s.card({ w: 100, h: 60, r: 10, d: 0.004, glow: 0.12, parent: dock, draw: (c) => text(c, 'Live', 4, 45, 42, { w: 600, track: -0.03 }) }); label.position.set(0.1, 0, 0.203);
    const node = (c, x, y, name, on) => { box(c, x - 29, y - 29, 58, 58, 17, on ? '#128a58' : '#dff3e7'); icon(c, name, x - 16, y - 16, 32, on ? '#fff' : '#0a4227', 2.1); };
    const line = (c, pts) => { c.strokeStyle = '#a6d6ba'; c.lineWidth = 5; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.stroke(); };
    const flow = (name, draw) => s.card({ w: 250, h: 330, r: 26, d: 0.05, draw: (c) => { text(c, name, 125, 48, 31, { w: 600, align: 'center', track: -0.035 }); draw(c); } });
    const A = flow('Welcome', (c) => { line(c, [[125, 100], [125, 180]]); node(c, 125, 100, 'message-circle', true); node(c, 125, 180, 'package'); });
    const B = flow('New flow', (c) => { line(c, [[125, 100], [125, 140], [58, 140], [58, 180]]); line(c, [[125, 100], [125, 180]]); line(c, [[125, 140], [192, 140], [192, 180]]); node(c, 125, 100, 'message-circle', true); node(c, 58, 182, 'package'); node(c, 125, 182, 'repeat'); node(c, 192, 182, 'user'); });
    const grey = new THREE.Color(0xc3cbc6), green = new THREE.Color(0x18b063);
    return (t, wave) => {
      s.put(dock, { y: -0.6, z: 0.12 });
      /** In the dock 0, up and away 1. */
      const seat = (outAt, inAt, inside) => {
        const out = prog(t, outAt, outAt + 0.45, E.move), away = prog(t, outAt + 0.35, outAt + 1.05, E.exit), drop = spring(t, inAt, 0.8, 0.14);
        const gone = inside ? (t < inAt - 0.01 ? { up: out, away, drop: 1 } : { up: 0, away: 0, drop }) : (t < inAt ? { drop: 0, up: 0, away: 1 } : { drop, up: out, away });
        return gone;
      };
      const place = (o, g, side) => s.put(o, { x: side * g.away * 1.0, y: 0.16 + g.up * 0.34 + (1 - g.drop) * 1.0, z: 0.12 + g.away * 0.3, rz: -side * g.away * 0.35, ry: side * g.away * 0.8, s: g.away >= 1 ? 0 : (1 - 0.5 * g.away) * clamp(g.drop * 3, 0, 1) });
      place(A, seat(1.3, 6.1, true), -1); place(B, seat(5.2, 2.2, false), 1);
      const on = 1 - prog(t, 1.25, 1.4) + prog(t, 2.6, 2.75) - prog(t, 5.15, 5.3) + prog(t, 6.5, 6.65);
      lampMat.color.copy(grey).lerp(green, on); lampMat.emissive.copy(lampMat.color); lampMat.emissiveIntensity = lerp(0.1, 0.55, on);
      lamp.scale.set(1, 1, 0.5).multiplyScalar(1 + 0.35 * (Math.sin(prog(t, 2.6, 3.0, E.linear) * Math.PI) + Math.sin(prog(t, 6.5, 6.9, E.linear) * Math.PI)));
    };
  },
});
