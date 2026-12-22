/** Welcome popup: the same pieces rearrange into three layouts, in the brand's own colours. */
import { film, THREE, prog, spring, text, image, box, clamp, lerp, E } from '../../kit';
import { surface } from '../../ui';
import { block } from '../../objects';
import { solid } from './parts.mjs';

// three layouts: photo, offer and button as [x, y, w, h]
const L = [
  { photo: [0, 0.3, 1.0, 0.62], offer: [0, -0.17, 1.0, 0.24], cta: [0, -0.46, 1.0, 0.2], pane: [1.2, 1.36] },
  { photo: [-0.36, 0, 0.62, 0.84], offer: [0.35, 0.16, 0.66, 0.24], cta: [0.35, -0.2, 0.66, 0.2], pane: [1.54, 1.04] },
  { photo: [0.0, 0.33, 0.5, 0.5], offer: [0, -0.09, 0.9, 0.24], cta: [0, -0.4, 0.62, 0.2], pane: [1.12, 1.3] },
];
const HUES = [0xe8682c, 0x0f857c, 0x573600];
export default film({
  tone: 'amber', dur: 8.1, start: 1.4, still: 1.9,
  cam: [[0, { yaw: -0.18, dist: 4.2 }], [2.4, { yaw: 0.14, dist: 4.1 }, 2.4], [5.4, { yaw: -0.18, dist: 4.2 }, 2.4]],
  build(s) {
    const P = 2.7, whiteMat = s.std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.12 });
    const pane = new THREE.Group(); s.stage.add(pane);
    // corners stay round at any size: four pillars and two slabs
    const rad = 0.09, D = 0.05, post = [0, 1, 2, 3].map(() => { const m = solid(new THREE.CylinderGeometry(rad, rad, D, 40), whiteMat); m.rotation.x = Math.PI / 2; pane.add(m); return m; });
    const slabs = [0, 1].map(() => { const m = solid(new THREE.BoxGeometry(1, 1, D), whiteMat); pane.add(m); return m; });
    const pics = L.map((l) => s.card({ w: l.photo[2] * 250, h: l.photo[3] * 250, r: 20, d: 0.05, draw: (c) => image(c, s.art.photo, 0, 0, l.photo[2] * 250, l.photo[3] * 250, 0, 0.32) }));
    const ink = surface(170, 60, 4); ink.draw((c) => text(c, '10% off', 85, 45, 45, { w: 700, align: 'center', fill: '#3a2400', track: -0.05 }));
    const offer = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.24), new THREE.MeshBasicMaterial({ map: ink.map, transparent: true, premultipliedAlpha: true })); offer.userData.cast = false; s.stage.add(offer);
    const ctaMat = s.std({ color: HUES[0] }), cta = new THREE.Group(); s.stage.add(cta);
    const mid = solid(new THREE.BoxGeometry(1, 0.2, 0.07), ctaMat), ends = [0, 1].map(() => { const m = solid(new THREE.CylinderGeometry(0.1, 0.1, 0.07, 40), ctaMat); m.rotation.x = Math.PI / 2; cta.add(m); return m; }); cta.add(mid);
    const dash = solid(block(0.24, 0.036, 0.012, 0.018, 0.003), s.std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.3 }), 0, 0, 0.041); cta.add(dash);
    const hue = HUES.map((h) => new THREE.Color(h));
    return (t, wave) => {
      const i = Math.floor(t / P) % 3, u = t % P, j = (i + 1) % 3, at = P - 0.95;
      const mix = (late) => { const k = spring(u, at + late, 0.8, 0.14); return u > P - 0.02 ? 1 : k; };
      const rect = (name, late) => L[i][name].map((v, q) => lerp(v, L[j][name][q], mix(late)));
      const lift = Math.sin(prog(u, at, P, E.linear) * Math.PI);
      const [w, h] = rect('pane', 0.06);
      s.put(pane, { z: 0.05 });
      post.forEach((m, q) => m.position.set((q % 2 ? 1 : -1) * (w / 2 - rad), (q > 1 ? 1 : -1) * (h / 2 - rad), 0));
      slabs[0].scale.set(w, h - rad * 2, 1); slabs[1].scale.set(w - rad * 2, h, 1); slabs[1].position.z = 0.0002;
      const ph = rect('photo', 0), sw = clamp(mix(0));
      pics.forEach((o, q) => { const on = q === i ? sw < 0.5 : q === j ? sw >= 0.5 : false; s.put(o, { x: ph[0], y: ph[1], z: 0.12 + 0.3 * lift, ry: 0, s: on ? 1 : 0 }); if (on) o.scale.set(ph[2] / L[q].photo[2], ph[3] / L[q].photo[3], 1); });
      const of = rect('offer', 0.05); s.put(offer, { x: of[0], y: of[1], z: 0.079 + 0.05 * lift, s: Math.min(1.25, of[2] / 0.72) });
      const ct = rect('cta', 0.1); s.put(cta, { x: ct[0], y: ct[1], z: 0.11 + 0.22 * lift });
      mid.scale.x = ct[2] - 0.2; ends[0].position.x = -(ct[2] / 2 - 0.1); ends[1].position.x = ct[2] / 2 - 0.1;
      ctaMat.color.copy(hue[i]).lerp(hue[j], prog(u, at + 0.15, at + 0.6, E.move));
    };
  },
});
