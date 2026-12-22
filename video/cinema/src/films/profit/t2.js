/** One big coin. Ads, gateway fees and Shopify fees each take their slice of it. */
import { film, prog, spring, clamp, E, THREE, icon, box, text } from '../../kit';

export default film({
  tone: 'emerald', dur: 6, start: 0.2, still: 3.4,
  cam: [[0, { yaw: -0.18, pitch: 0.08, dist: 4.4 }], [1, { yaw: 0.12, pitch: 0.08, dist: 4.4 }, 2.4], [4.3, { yaw: -0.18, pitch: 0.08, dist: 4.4 }, 1.6]],
  build(s) {
    const R = 0.62, D = 0.13, coin = new THREE.Group(); s.stage.add(coin);
    const metal = new THREE.MeshStandardMaterial({ color: 0xf2b632, metalness: 0.75, roughness: 0.3, envMap: s.env, envMapIntensity: 1.3 });
    // faces are one printed coin, cut like a cake
    const c2 = new OffscreenCanvas(900, 900), c = c2.getContext('2d'); c.scale(4.5, 4.5);
    box(c, 0, 0, 200, 200, 0, '#ffd05a'); c.beginPath(); c.arc(100, 100, 85, 0, 7); c.fillStyle = '#f7bb35'; c.fill();
    text(c, '₹', 84, 143, 112, { w: 700, align: 'center', fill: '#8a5600' });
    const map = new THREE.CanvasTexture(c2); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const cut = (a, b) => {
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, R, a, b, false); sh.lineTo(0, 0);
      const g = new THREE.Group(), body = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false, curveSegments: 64 }), metal);
      const fg = new THREE.ShapeGeometry(sh, 64), p = fg.attributes.position, uv = fg.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / R / 2 + 0.5, p.getY(i) / R / 2 + 0.5);
      const f = new THREE.Mesh(fg, s.std({ map })); f.position.z = D + 0.001;
      body.receiveShadow = f.receiveShadow = true; g.add(body, f); s.add(g, coin); return g;
    };
    const deg = Math.PI / 180, A = [[62, 100], [22, 62], [-22, 22]]; // three slices, right side
    const main = cut(100 * deg, 338 * deg), bits = A.map(([a, b]) => cut(a * deg, b * deg));
    const tiles = ['megaphone', 'credit-card', 'shopify'].map((n) => s.tile(n, { size: 0.3, d: 0.06 }));
    return (t) => {
      const spin = prog(t, 5.0, 5.95, E.move);
      s.put(coin, { x: -0.16, y: -0.02, z: 0.15, ry: 0 });
      s.put(main, {});
      bits.forEach((m, i) => {
        const at = 0.75 + i * 0.75, mid = ((A[i][0] + A[i][1]) / 2) * deg, k = spring(t, at, 0.8, 0.2) * (1 - spin);
        const lift = k * 0.2;
        s.put(m, { x: Math.cos(mid) * lift, y: Math.sin(mid) * lift, z: k * 0.04 });
        const g = spring(t, at + 0.2, 0.75, 0.25) * (1 - prog(t, 4.75, 5.3, E.move)), r = 1.02;
        s.put(tiles[i], { x: -0.16 + Math.cos(mid) * r * [0.92, 0.95, 0.95][i], y: -0.02 + Math.sin(mid) * r * [0.86, 0.88, 1][i], z: 0.3, ry: (1 - clamp(g)) * 1.5 - 0.08, s: g });
      });
    };
  },
});
