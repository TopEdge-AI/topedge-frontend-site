/**
 * Pulse Drop, 8 s. The orb from the real popup waits, breathing. A tap opens it like a shell, light spills, the coupon turns
 * out of the middle, and the claim is written straight onto the subscriber list below it.
 */
import * as THREE from 'three';
import { film, show, tapAt } from '../../kit';
import { silk, box, text, icon, INK, MUTE, OK, clamp, lerp, prog, spring, E } from '../../studio';
import { ticket, tick, tag, image, shopBrand } from './parts.mjs';

const TAP = 1.3, OPEN = 1.5, CLAIM = 3.5, ROW = 3.85, BACK = 6.7, K = 0.0027;
export default film({
  tone: 'amber', dur: 8, start: 0.3, still: 5.0, bloom: 1, fov: 24, room: silk('amber'),
  cam: [
    [0, { yaw: 0.26, pitch: 0.08, dist: 3.95, at: [0, 0.02, 0.05], open: 0.026, roll: 0.015 }],
    [0.6, { yaw: 0.08, pitch: 0.02, dist: 3.1, at: [0, 0.06, 0.25], open: 0.034 }, 1.2],
    [2.6, { yaw: -0.2, pitch: 0.06, dist: 4.05, at: [0, -0.07, 0.1], open: 0.028, roll: -0.015 }, 1.6],
    [6.4, { yaw: 0.26, pitch: 0.08, dist: 3.95, at: [0, 0.02, 0.05], open: 0.026, roll: 0.015 }, 1.5],
  ],
  build(s) {
    const { art, env } = s, st = s.studio, W = 600, H = 560, back = (t) => 1 - prog(t, BACK, BACK + 0.6, E.move), won = (t) => prog(t, OPEN + 0.25, OPEN + 0.6) * back(t);
    const p = st.panel({ w: W, h: H, r: 44, k: K, d: 0.055, base: (c, t) => { const v = won(t); shopBrand(c, W / 2, 62, 21, 'center', MUTE);
      c.globalAlpha = clamp(1 - 2 * v); text(c, 'Your drop is ready', W / 2, 120, 43, { w: 680, align: 'center', track: -0.04 }); text(c, 'Tap to open', W / 2, H - 46, 28, { w: 560, align: 'center', fill: '#6326cf' });
      c.globalAlpha = clamp(2 * v - 1); text(c, 'Offer unlocked', W / 2, 120, 43, { w: 680, align: 'center', track: -0.04 }); c.globalAlpha = 1; }, parts: {
      go: { x: 70, y: 392, w: W - 140, h: 88, r: 44, z: 0.16, d: 0.032, bg: '#12a05c', draw: (c, t) => { const d = prog(t, CLAIM + 0.05, CLAIM + 0.35) * back(t); c.fillStyle = '#12a05c'; c.fillRect(0, 0, W, 88); if (d < 0.5) { c.drawImage(art.whatsapp, 74, 22, 44, 44); text(c, 'Claim on WhatsApp', 134, 55, 31, { w: 640, fill: '#fff', track: -0.03 }); } else { tick(c, 170, 44, 1, d); text(c, 'Claimed', 204, 55, 32, { w: 660, fill: '#fff' }); } } },
    } });
    // the orb: two halves of one violet shell
    const orb = new s.Group(); p.add(orb); const R = 0.31;
    const skin = new THREE.MeshPhysicalMaterial({ color: 0x7a3df0, roughness: 0.24, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.18, envMap: env, envMapIntensity: 0.8, emissive: 0x5a1fd0, emissiveIntensity: 0.4 }), inside = new THREE.MeshLambertMaterial({ color: 0xd9c4ff, emissive: 0xc9a8ff, emissiveIntensity: 1.1, side: THREE.BackSide });
    const half = (up) => { const g = new s.Group(), geo = new THREE.SphereGeometry(R, 72, 36, 0, Math.PI * 2, up ? 0 : Math.PI / 2, Math.PI / 2); for (const mat of [skin, inside]) { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = mat === skin; g.add(m); } const lip = new THREE.Mesh(new THREE.TorusGeometry(R - 0.004, 0.0045, 12, 90), skin); lip.rotation.x = Math.PI / 2; g.add(lip); orb.add(g); return g; };
    const top = half(true), low = half(false);
    const cut = st.piece({ w: 440, h: 150, r: 28, k: K, d: 0.032, bg: '#efe7ff', draw: (c) => ticket(c, 440, 150, 'FREESHIP', { sub: 'Your coupon code' }), back: (c) => box(c, 0, 0, 440, 150, 0, '#5a22c4') });
    st.shade({ w: 440 * K, h: 150 * K, r: 0.08, soft: 0.16, o: 0.45, parent: cut });
    const RW = 640, row = st.piece({ w: RW, h: 122, r: 34, k: K, d: 0.036, draw: (c) => { box(c, 2, 2, RW - 4, 118, 33, null, OK, 5); image(c, art.priya, 24, 25, 72, 72, 36, 0.4); text(c, 'Priya Sharma', 116, 55, 30, { w: 650, track: -0.03 }); text(c, 'Pulse Drop, today 9:12', 116, 90, 24, { fill: MUTE }); tag(c, 'Opt-in', RW - 28, 36, { size: 25, align: 'right', bg: '#dff6e9', fg: '#0c7a45', dot: OK }); } });
    st.shade({ w: RW * K, h: 122 * K, r: 0.09, soft: 0.2, o: 0.5, parent: row });
    const f = s.finger({ size: 0.13 }), burst = st.halo({ size: 3.4, color: '#b57bff' }), ok = st.halo({ size: 3.6, color: '#37e58f' });
    return (t, wave) => {
      s.put(p, { y: 0.06 + 0.007 * wave(1) }); const b = back(t), w = won(t), g = p.part.go; p.open(0.6, { go: -0.04 * tapAt(t, CLAIM) });
      const gk = spring(t, OPEN + 0.75, 1, 0.12) * b; g.visible = gk > 0.01; g.scale.setScalar(lerp(0.7, 1, gk)); g.position.y -= (1 - gk) * 0.25; g.rotation.x = (1 - clamp(gk)) * -1;
      const o = prog(t, OPEN, OPEN + 0.75, E.move), press = tapAt(t, TAP), again = prog(t, BACK + 0.35, BACK + 1.1, E.move), gone = prog(t, OPEN + 0.45, OPEN + 1.0, E.exit), size = t < BACK ? 1 - gone : again, op = t < BACK ? o : 0;
      orb.visible = size > 0.01; orb.position.set(0, -0.04, 0.37); orb.scale.setScalar(Math.max(size, 0.001) * (1 + 0.025 * Math.sin(t * Math.PI * 2 / 8 * 5) - 0.07 * press)); orb.rotation.set(0.12, 0, 0);
      top.position.y = 0.25 * op; top.rotation.x = -0.9 * op; low.position.y = -0.3 * op; low.rotation.x = 0.7 * op;
      const c = spring(t, OPEN + 0.18, 1.25, 0.12) * b, q = clamp(c); s.put(cut, { y: 0.06 + 0.04, z: 0.34 + 0.24 * Math.sin(q * Math.PI), rx: (1 - c) * -Math.PI * 1.1, rz: -0.04 * q, s: c > 0.02 ? lerp(0.25, 1, c) : 0 });
      burst.position.set(0, 0.1, -0.68); burst.set(0.9 * Math.exp(-Math.pow((t - OPEN - 0.45) / 0.55, 2)));
      const r = spring(t, ROW, 1.1, 0.1) * b; s.put(row, { y: -0.65 - (1 - r) * 0.75, z: 0.36, rx: (1 - clamp(r)) * -0.9, s: r > 0.005 ? 1 : 0 }); ok.position.set(0, -0.3, -0.7); ok.set(0.75 * prog(t, ROW + 0.2, ROW + 0.7) * b);
      const s1 = clamp(show(t, 0.45, 1.62, { bounce: 0, dur: 0.6 })), s2 = clamp(show(t, 2.75, 4.0, { bounce: 0, dur: 0.6 })), h = Math.max(s1, s2);
      f.set(0.08 + (1 - h) * 0.35, (t < 2.2 ? 0.0 : -0.38) - (1 - h) * 0.3, t < 2.2 ? 0.69 - 0.02 * press : 0.2, Math.max(press, tapAt(t, CLAIM)), h);
    };
  },
});
