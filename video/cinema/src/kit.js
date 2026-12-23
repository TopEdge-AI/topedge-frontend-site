/**
 * The film kit. Every feature film is one `film({...})` call: a coloured room, a few physical
 * props, and a pure function of time that places them. One idea on screen at a time.
 *
 * World: the frame is about 2 units tall and centred on 0,0,0. Everything that matters stays
 * inside x -0.8..0.8, y -0.85..0.85, because phones see a centre crop. Props sit at z 0..0.6.
 */
import * as THREE from 'three';
import { clamp, lerp, prog, keys, E } from '../../src/lib/time';
import { spring } from './motion';
import { calm as soften, fitCamera } from './direct';
import { studio } from './studio';
import { PHONE, phone, plasterSet, slab, block } from './objects';
import { surface, box, text, icon, image, INK, MUTED, LINE, GREEN } from './ui';

export { THREE, clamp, lerp, prog, spring, keys, E, box, text, icon, image, INK, MUTED, LINE, GREEN };
export const K = 0.004; // world units per point on a free-standing card
export const PT = PHONE.screenW / 393; // and on the phone's screen

/** wall: the room. ink: type on it. deep: a strong accent from the same family. */
export const TONES = {
  coral: { wall: 0xf3a892, ink: '#5f2517', deep: '#d8512f' },
  sand: { wall: 0xe6c69b, ink: '#4f3510', deep: '#a9722f' },
  amber: { wall: 0xf7c469, ink: '#573600', deep: '#c97a00' },
  teal: { wall: 0x8bd0c7, ink: '#07403b', deep: '#0f857c' },
  emerald: { wall: 0x98d5af, ink: '#0a4227', deep: '#128a58' },
  rose: { wall: 0xf2a7bb, ink: '#611c33', deep: '#d23f6b' },
  sky: { wall: 0x9fc6f0, ink: '#0f355e', deep: '#2b74c9' },
  indigo: { wall: 0xaab6f7, ink: '#1c2468', deep: '#4353d8' },
  violet: { wall: 0xc2aef8, ink: '#31157a', deep: '#6d28d9' },
};
/** Depth of the interface: lifts, tilts and thickness are drawn at this share, so screens read as screens. The phone keeps its full body. */
export const DEPTH = 0.42;
const V = (x, y, z) => new THREE.Vector3(x, y, z), col = (h) => new THREE.Color(h);
const DAY = { dir: V(-1.5, 2.05, 2.5), sun: col(0xffecd6), sunK: 2.35, skyK: 1.75, air: 1.15 };
const DUSK = { dir: V(2.3, 1.3, 2.4), sun: col(0xffb08a), sunK: 0.75, skyK: 0.95, air: 0.85 };

/** Window panes and a palm frond, blurred: the light every room shares. */
let goboTex;
function gobo() {
  if (goboTex) return goboTex;
  const W = 1120, H = 800, raw = new OffscreenCanvas(W, H), c = raw.getContext('2d'), soft = new OffscreenCanvas(W, H), d = soft.getContext('2d');
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#fff'; c.fillRect(250, 120, 610, 600);
  c.fillStyle = '#000'; c.fillRect(545, 0, 20, H); c.fillRect(0, 380, W, 18);
  c.translate(960, 130); c.rotate(2.62);
  for (let i = 0; i < 13; i++) for (const side of [-1, 1]) {
    const k = i / 12; c.save(); c.translate(k * 330, k * k * 50); c.rotate(side * (1.1 - k * 0.7) + k * 0.4);
    const l = 170 * (0.55 + Math.sin(k * Math.PI) * 0.6) * (1 - k * 0.25);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.4, 17, l, 0); c.quadraticCurveTo(l * 0.4, -17, 0, 0); c.fill(); c.restore();
  }
  d.filter = 'blur(15px)'; d.fillStyle = '#000'; d.fillRect(0, 0, W, H); d.drawImage(raw, 0, 0);
  goboTex = new THREE.CanvasTexture(soft);
  return goboTex;
}

/** In and out in one line: 0 before `at`, springs to 1, eases back to 0 before `out`. */
export const show = (t, at, out = 1e9, { dur = 0.9, bounce = 0.16, leave = 0.4 } = {}) =>
  (t < at ? 0 : spring(t, at, dur, bounce)) * (1 - prog(t, out - leave, out, E.move));
/** A finger press: 0..1..0 around `at`. */
export const tapAt = (t, at) => prog(t, at - 0.14, at, E.move) * (1 - prog(t, at + 0.06, at + 0.32, E.move));
export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export function film({ tone = 'violet', dur = 6, start = 0, still = 0, words = [], cam = [[0, {}]], props = 'none', shade = true, dusk, room: silkRoom, light, bloom = 0, fov = 26, wordSize, build }) {
  const play = async (engine, art) => {
    const T = TONES[engine.room ?? silkRoom?.name ?? tone];
    const { scene, camera, sun, sky } = engine;
    const env = engine.studio([
      { at: [-7, 3, 5], size: [3, 9], power: 5 }, { at: [6, 5, 4], size: [2.2, 7], power: 3.5 },
      { at: [0, 9, 2], size: [9, 3], power: 2.4 }, { at: [0, 1, -9], size: [12, 6], power: 0.7, color: T.wall },
    ]);
    const room = plasterSet(T.wall, props), sway = { value: new THREE.Vector2() }, lit = { value: shade ? 1 : 0 };
    room.mat.onBeforeCompile = (sh) => { // window light, painted on the wall as a soft projection
      Object.assign(sh.uniforms, { gobo: { value: gobo() }, sway, lit });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <project_vertex>', '#include <project_vertex>\nvAt = (modelMatrix * vec4(transformed, 1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform sampler2D gobo; uniform vec2 sway; uniform float lit;')
        .replace('#include <map_fragment>', 'vec2 g = vec2(vAt.x + .28 * vAt.y, vAt.y + .3 * vAt.x - .55 * (vAt.z + 1.15)) / vec2(5.6, 4.) + .5 + sway; diffuseColor.rgb *= mix(vec3(1.), mix(vec3(.80, .74, .80), vec3(1.07, 1.05, 1.03), texture2D(gobo, g).r), lit);');
    };
    scene.add(room); room.position.z = 0.42;
    if (silkRoom) engine.finMat.uniforms.bloom.value = bloom;
    const air = new THREE.HemisphereLight(0xffffff, T.wall, 1);
    scene.add(air);
    const tint = col(T.wall).lerp(col(0xffffff), 0.7);
    const stage = new THREE.Group(); // every prop; hidden while words are up
    scene.add(stage); stage.scale.z = DEPTH;
    const painted = []; // canvases to refresh

    const std = (o) => new THREE.MeshLambertMaterial(o);
    const add = (o, parent = stage) => { o.traverse((m) => { if (m.isMesh && m.castShadow === false && m.userData.cast !== false) m.castShadow = true; }); parent.add(o); return o; };
    /** Canvas that repaints only when visible, and only if its drawing depends on time. */
    const canvas = (w, h, scale, draw, owner) => {
      const s = surface(w, h, scale);
      if (draw.length < 2) s.draw((c) => draw(c));
      else painted.push({ s, draw, owner });
      return s.map;
    };
    const seen = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };

    const s = {
      art, tone: T, env, stage, std, add, K, PT, canvas,
      tall: engine.w < engine.h,
      /** Places a prop. s 0 hides it. Angles in radians. */
      put(o, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s: k = 1 }) {
        o.visible = k > 0.004;
        o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(Math.max(k, 0.001));
        return o;
      },
      /** A card in points. draw(c) paints once; draw(c, t) paints every frame. `back` likewise. */
      card({ w, h, r = 22, d = 0.022, k = K, edge = 0xffffff, glow = 0.7, draw, back, parent }) {
        const g = new THREE.Group();
        const res = Math.min(4, (engine.h / 2) * k * 1.6 + 0.6);
        g.add(slab({ w: w * k, h: h * k, d, r: r * k, edge, glow, map: canvas(w, h, res, (draw.length < 2 ? (c) => { box(c, 0, 0, w, h, 0, '#' + col(edge).getHexString()); draw(c); } : (c, t) => { box(c, 0, 0, w, h, 0, '#' + col(edge).getHexString()); draw(c, t); }), g), back: back && canvas(w, h, res, back, g) }));
        g.userData.size = [w * k, h * k];
        return add(g, parent);
      },
      /** The phone; draw(c, t) paints its 393 x 852 screen. */
      phone(draw, parent) {
        const g = new THREE.Group();
        const body = phone(canvas(393, 852, clamp(engine.h / 330, 2, 3), draw.length < 2 ? (c, _t) => draw(c) : draw, g), env);
        body.scale.z = 1 / DEPTH; g.add(body); g.userData.phone = [PHONE.w ?? 0.8, PHONE.h ?? 1.7];
        parent = parent ?? stage; parent.add(g);
        return g;
      },
      /** A thick app-icon tile. face: an art key ('whatsapp', 'shopify', ...) or a Lucide name. */
      tile(faceName, { size = 0.42, bg = '#ffffff', fg = T.deep, d = 0.09, pad = 0.2, lw = 1.9, parent } = {}) {
        const n = 200, img = art[faceName];
        return s.card({ w: n, h: n, r: n * 0.26, d, k: size / n, edge: bg, parent, draw: (c) => {
          const p = n * pad;
          if (img) c.drawImage(img, p, p, n - 2 * p, n - 2 * p); else icon(c, faceName, p, p, n - 2 * p, fg, lw);
        } });
      },
      /** A round medal: tick, cross or any icon. */
      medal(name = 'check', { size = 0.36, bg = '#16a45c', fg = '#ffffff', d = 0.06, parent } = {}) {
        const n = 160;
        return s.card({ w: n, h: n, r: n / 2, d, k: size / n, edge: bg, parent, draw: (c) => icon(c, name, n * 0.24, n * 0.25, n * 0.52, fg, 3) });
      },
      /** A person: photo or initial on a disc. */
      person(who, { size = 0.4, bg = T.deep, d = 0.05, parent } = {}) {
        const n = 200, img = art[who];
        return s.card({ w: n, h: n, r: n / 2, d, k: size / n, edge: 0xffffff, parent, draw: (c) => {
          c.beginPath(); c.arc(n / 2, n / 2, n * 0.45, 0, 7); c.fillStyle = bg; c.fill();
          if (img) image(c, img, n * 0.05, n * 0.05, n * 0.9, n * 0.9, n * 0.45, 0.4);
          else text(c, who, n / 2, n * 0.65, n * 0.42, { w: 600, align: 'center', fill: '#fff' });
        } });
      },
      /** A real switch. Call toggle.set(0..1). */
      toggle({ size = 1, on = '#16a45c', parent } = {}) {
        const g = new THREE.Group(), track = std({ color: 0xffffff });
        const a = new THREE.Mesh(block(0.62, 0.34, 0.1, 0.17, 0.02), track), b = new THREE.Mesh(new THREE.CylinderGeometry(0.133, 0.133, 0.08, 56), std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.25 }));
        for (const m of [a, b]) { m.castShadow = m.receiveShadow = true; }
        b.rotation.x = Math.PI / 2; b.position.z = 0.075;
        const inner = new THREE.Group(); inner.add(a, b); inner.scale.setScalar(size); g.add(inner);
        const off = col(0xcfcbd6), lit = col(on);
        g.set = (k) => { b.position.x = lerp(-0.14, 0.14, k); track.color.copy(off).lerp(lit, clamp(k)); };
        g.set(0);
        (parent ?? stage).add(g);
        return g;
      },
      /** Solid bars. bars.set([0..1 heights]). */
      bars(n, { w = 0.16, gap = 0.07, h = 1, d = 0.16, color = T.deep, last, parent } = {}) {
        const g = new THREE.Group(), all = [];
        for (let i = 0; i < n; i++) {
          const m = new THREE.Mesh(block(w, 1, d, 0.035, 0.014), std({ color: i === n - 1 && last ? last : color }));
          m.castShadow = m.receiveShadow = true;
          m.position.x = (i - (n - 1) / 2) * (w + gap);
          g.add(m); all.push(m);
        }
        g.set = (v) => all.forEach((m, i) => { const k = Math.max(0.001, v[i] * h); m.visible = k > 0.01; m.scale.y = k; m.position.y = k / 2; });
        (parent ?? stage).add(g);
        return g;
      },
      /** A rupee coin. */
      coin({ size = 0.3, parent } = {}) {
        const g = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: 0xf2b632, metalness: 0.75, roughness: 0.3, envMap: env, envMapIntensity: 1.3 });
        const body = new THREE.Mesh(new THREE.CylinderGeometry(size / 2, size / 2, size * 0.16, 72), gold);
        body.rotation.x = Math.PI / 2; body.castShadow = body.receiveShadow = true;
        g.add(body);
        const f = canvas(200, 200, 1.5, (c) => {
          c.beginPath(); c.arc(100, 100, 100, 0, 7); c.fillStyle = '#ffd05a'; c.fill();
          c.beginPath(); c.arc(100, 100, 84, 0, 7); c.fillStyle = '#f7bb35'; c.fill();
          text(c, '₹', 100, 140, 118, { w: 700, align: 'center', fill: '#8a5600' });
        }, g);
        for (const side of [1, -1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(size * 0.46, 64), std({ map: f })); m.position.z = side * (size * 0.08 + 0.001); if (side < 0) m.rotation.y = Math.PI; g.add(m); }
        (parent ?? stage).add(g);
        return g;
      },
      /** A parcel with tape. */
      parcel({ size = 0.6, parent } = {}) {
        const g = new THREE.Group();
        const m = new THREE.Mesh(block(size, size * 0.74, size * 0.7, 0.02, 0.01), std({ color: 0xcf9a62 }));
        const tape = new THREE.Mesh(new THREE.BoxGeometry(size * 0.16, size * 0.745, size * 0.705), std({ color: 0xe9c596 }));
        for (const x of [m, tape]) { x.castShadow = x.receiveShadow = true; g.add(x); }
        const label = s.card({ w: 120, h: 80, r: 6, d: 0.004, k: (size * 0.36) / 120, parent: g, draw: (c) => { box(c, 12, 14, 60, 9, 4, '#0b0a10'); box(c, 12, 32, 84, 7, 3, '#cfcbd8'); box(c, 12, 46, 70, 7, 3, '#cfcbd8'); for (let i = 0; i < 12; i++) box(c, 12 + i * 7, 60, i % 3 ? 2 : 4, 12, 0, '#0b0a10'); } });
        label.position.set(size * 0.27, -size * 0.12, size * 0.355);
        (parent ?? stage).add(g);
        return g;
      },
      /** The shirt, hanging in the air. */
      shirt({ size = 0.8, parent } = {}) {
        const m = new THREE.Texture(art.cut);
        Object.assign(m, { colorSpace: THREE.SRGBColorSpace, needsUpdate: true, flipY: false, anisotropy: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
        const h = size, w = (h * art.cut.width) / art.cut.height, geo = new THREE.PlaneGeometry(w, h, 24, 24), p = geo.attributes.position, uv = geo.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const u = p.getX(i) / w, v = p.getY(i) / h;
          p.setZ(i, 0.12 * h * Math.cos(u * Math.PI * 0.95) + 0.014 * h * Math.sin(u * 23 + v * 5) - 0.05 * h * v);
          uv.setY(i, 1 - uv.getY(i));
        }
        geo.computeVertexNormals();
        const mesh = new THREE.Mesh(geo, std({ map: m, emissive: 0xffffff, emissiveMap: m, emissiveIntensity: 0.4, color: 0xc8c8c8, alphaTest: 0.55, side: THREE.DoubleSide }));
        mesh.castShadow = true;
        const g = new THREE.Group(); g.add(mesh); (parent ?? stage).add(g);
        return g;
      },
      /** A cable through points; cable.set(0..1) draws it, cable.ball(0..1) runs a bead along it. */
      cable(points, { r = 0.013, color = T.deep, bead = 0.045, parent } = {}) {
        const curve = new THREE.CatmullRomCurve3(points.map((p) => V(...p)), false, 'catmullrom', 0.5), N = 140;
        const geo = new THREE.TubeGeometry(curve, N, r, 10), g = new THREE.Group();
        const tube = new THREE.Mesh(geo, std({ color })), ball = new THREE.Mesh(new THREE.SphereGeometry(bead, 28, 18), std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35 }));
        tube.castShadow = ball.castShadow = true; ball.visible = false;
        g.add(tube, ball);
        g.set = (k) => { const n = Math.round(clamp(k) * N); tube.visible = n > 0; geo.setDrawRange(0, n * 60); };
        g.ball = (k, size = 1) => { ball.visible = k > 0 && k < 1; if (ball.visible) { curve.getPointAt(clamp(k), ball.position); ball.scale.setScalar(size); } };
        g.at = (k) => curve.getPointAt(clamp(k));
        (parent ?? stage).add(g);
        return g;
      },
      /** The one finger: finger.set(x, y, z of the surface, press 0..1, opacity 0..1). */
      finger({ size = 0.09, parent } = {}) {
        const mat = new THREE.ShaderMaterial({ uniforms: { o: { value: 0 }, p: { value: 0 } }, transparent: true, depthWrite: false, depthTest: false,
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
          fragmentShader: 'varying vec2 vUv; uniform float o, p; void main(){ float r = length(vUv) * 1.7; float disc = 1. - smoothstep(.72, .8, r), rim = smoothstep(.62, .74, r) * (1. - smoothstep(.76, .82, r)), wave = p * (1. - smoothstep(0., .5, abs(r - .8 - p * .7) * 6.)) * (1. - p * .3); vec3 c = mix(vec3(.13, .1, .2), vec3(1.), rim * .8); gl_FragColor = vec4(c, (disc * (.3 + .16 * p) + rim * .6 + wave * .3) * o); }' });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(size * 1.7, size * 1.7), mat);
        m.visible = false; m.renderOrder = 9; m.userData.cast = false;
        (parent ?? stage).add(m);
        m.set = (x, y, z, press = 0, o = 1) => {
          m.visible = o > 0.02; mat.uniforms.o.value = o; mat.uniforms.p.value = press;
          m.position.set(x, y, z + 0.03); m.scale.setScalar(lerp(1, 0.86, press));
        };
        return m;
      },
    };
    Object.assign(s, { engine, room: silkRoom, Group: THREE.Group });
    if (silkRoom) s.studio = studio(engine, s);
    const script = await build(s), soft = soften(stage, script, dur), place = (t, wave) => soft(t, wave, engine.u);

    // ---- camera
    const holds = cam.map(([t, h, d = 1.3]) => ({ t, d, at: V(...(h.at ?? [0, 0, 0])), yaw: (h.yaw ?? 0) * 0.42, pitch: (h.pitch ?? 0.04) * 0.6, dist: h.dist ?? 4.4, open: (h.open ?? 0.02) * 0.55, roll: (h.roll ?? 0) * 0.25, focus: h.focus ?? 0.12 }));
    fitCamera({ holds, stage, soft, dur, fov, aspect: engine.w / engine.h, words });
    const cur = { at: V(0, 0, 0) };
    const hold = (t) => {
      let a = holds[0]; Object.assign(cur, a, { at: cur.at.copy(a.at) });
      for (const b of holds.slice(1)) {
        if (t < b.t) break;
        const k = prog(t, b.t, b.t + b.d, E.camera);
        cur.at.copy(a.at).lerp(b.at, k);
        for (const f of ['yaw', 'pitch', 'dist', 'open', 'roll', 'focus']) cur[f] = lerp(a[f], b[f], k);
        a = b;
      }
      return cur;
    };
    const calm = (t) => words.reduce((k, w) => Math.min(k, clamp(Math.max(w.at - t, t - w.to) / 0.9)), 1);
    const out = { sunDir: V(0, 0, 1), sunSize: 0.055, focus: 4, aperture: 0.02 };
    const wrap = (t) => ((t % dur) + dur) % dur;
    const pose = (raw, plate) => {
      const t = wrap(raw), wave = (n, ph = 0) => Math.sin((t / dur) * Math.PI * 2 * n + ph);
      const n = dusk ? clamp(dusk(t)) : 0;
      out.sunDir.copy(DAY.dir).lerp(DUSK.dir, n);
      sun.color.copy(DAY.sun).lerp(DUSK.sun, n); sun.intensity = lerp(DAY.sunK, DUSK.sunK, n);
      sky.color.copy(tint).lerp(col(0x9d86ff), n * 0.85); air.color.setHex(0xffffff).lerp(col(0xa99bff), n); sky.intensity = lerp(DAY.skyK, DUSK.skyK, n); air.intensity = lerp(DAY.air, DUSK.air, n);
      sway.value.set(0.006 * wave(1) * (plate ? 0 : calm(t)), 0);
      lit.value = shade ? lerp(1, 0.55, n) : 0;
      stage.visible = !plate;
      if (!plate) place(t, wave);
      const c = hold(t), k = plate ? 0 : calm(t) * k0;
      const yaw = c.yaw + 0.022 * wave(1, 0.4) * k, pitch = c.pitch + 0.012 * wave(1, 1.9) * k;
      camera.fov = fov;
      camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(c.dist).add(c.at);
      camera.up.set(0, 1, 0); camera.lookAt(c.at); camera.rotateZ(c.roll); camera.updateMatrixWorld(true);
      out.focus = c.dist - c.focus; out.aperture = c.open;
      return out;
    };
    const k0 = 1;
    /** Largest move of any visible prop during one exposure, in pixels: fast frames get more sub-frames. */
    const speed = (t) => {
      const spots = () => { const r = []; stage.updateMatrixWorld(true); camera.updateProjectionMatrix(); camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
        stage.children.forEach((o) => { for (const p of [[0, 0, 0], [0.3, 0.3, 0]]) r.push(o.visible ? V(...p).applyMatrix4(o.matrixWorld).project(camera) : null); }); return r; };
      const h = 0.25 / engine.fps; pose(t - h); const a = spots(); pose(t + h); const b = spots();
      return a.reduce((m, p, i) => (p && b[i] ? Math.max(m, Math.hypot((p.x - b[i].x) * engine.w, (p.y - b[i].y) * engine.h) / 2) : m), 0);
    };
    const paint = (raw) => {
      const t = wrap(raw); pose(t);
      for (const p of painted) if (seen(p.owner)) p.s.draw((c) => p.draw(c, t));
    };

    // ---- words: a still of the empty room, type set on it in the plane of the screen
    const plates = {};
    const word = (raw) => {
      const t = wrap(raw), w = words.find((x) => t >= x.at && t < x.to);
      if (!w) return null;
      const g = engine.h / 900;
      return {
        plate: (plates[w.at] ??= (() => { engine.render(w.at, 64, { pose: (x) => pose(w.at + 0.0001 * (x - w.at), true) }); return createImageBitmap(engine.renderer.domElement); })()),
        draw(c) {
          let size = (w.size ?? (silkRoom ? 128 : 104)) * g; c.font = `600 ${size}px Geist`; c.letterSpacing = `${-0.05 * size}px`;
          size *= Math.min(1, (engine.w * 0.84) / Math.max(...w.lines.map((x) => c.measureText(x).width))); // tall frames: the line has to fit
          const lead = size * 1.06, n = w.lines.length;
          const gone = prog(t, w.to - 0.34, w.to - 0.04, E.exit);
          c.font = `600 ${size}px Geist`; c.letterSpacing = `${-0.05 * size}px`; c.textAlign = 'left'; c.fillStyle = w.fill ?? (dusk && dusk(w.at + 0.5) > 0.5 ? '#fff6ef' : T.ink);
          const space = c.measureText(' ').width;
          let i = 0;
          w.lines.forEach((line, l) => {
            const parts = line.split(' ').map((x) => [x, c.measureText(x).width]);
            let x = (engine.w - parts.reduce((a, p) => a + p[1], 0) - space * (parts.length - 1)) / 2;
            const y = engine.h / 2 + size * 0.34 + (l - (n - 1) / 2) * lead;
            for (const [str, adv] of parts) {
              const k = prog(t, w.at + 0.05 + i * 0.07, w.at + 0.7 + i * 0.07); i++;
              c.globalAlpha = clamp(k * 1.5) * (1 - gone);
              const blur = ((1 - k) * 12 + gone * 10) * g;
              c.filter = blur > 0.4 ? `blur(${blur}px)` : 'none';
              c.fillText(str, x, y + (1 - k) * size * 0.36 - gone * size * 0.2);
              x += adv + space;
            }
          });
          c.globalAlpha = 1; c.filter = 'none';
        },
      };
    };
    return { pose, paint, word, duration: dur, start, still, samples: (t, n) => Math.round(clamp(speed(wrap(t)) * 0.8, n, n * 2.2)) };
  };
  return play;
}

// ---- drawing helpers ------------------------------------------------------------------

export const wrapText = (c, str, max) => {
  const rows = []; let row = '';
  for (const word of str.split(' ')) { const next = row ? `${row} ${word}` : word; if (row && c.measureText(next).width > max) { rows.push(row); row = word; } else row = next; }
  return [...rows, row];
};
/** Rounded label. Returns its width. */
export function tag(c, label, x, y, { size = 15, bg = '#f1eff5', fg = INK, align = 'left', dot, w = 600 } = {}) {
  c.font = `${w} ${size}px Geist`; c.letterSpacing = `${-0.011 * size}px`;
  const tw = c.measureText(label).width, pad = size * 0.72, W = tw + pad * 2 + (dot ? size * 0.8 : 0), H = size * 1.95, X = align === 'right' ? x - W : align === 'center' ? x - W / 2 : x;
  box(c, X, y, W, H, H / 2, bg);
  if (dot) { c.beginPath(); c.arc(X + pad + size * 0.22, y + H / 2, size * 0.24, 0, 7); c.fillStyle = dot; c.fill(); }
  text(c, label, X + pad + (dot ? size * 0.8 : 0), y + H / 2 + size * 0.36, size, { w, fill: fg });
  return W;
}
/** A number whose digits roll. */
export const roll = (t, at, to, d = 1.1, from = 0) => lerp(from, to, prog(t, at, at + d));

const statusLine = (c, time) => {
  text(c, time, 58, 35, 17, { w: 600, align: 'center' });
  box(c, 134, 12, 125, 36, 18, '#000');
  [5, 7.5, 10, 12.5].forEach((h, i) => box(c, 301 + i * 5, 35 - h, 3.3, h, 1, INK));
  c.strokeStyle = INK; c.lineWidth = 2.3; [9.4, 5.6].forEach((r) => { c.beginPath(); c.arc(333, 35, r, -Math.PI * 0.75, -Math.PI * 0.25); c.stroke(); });
  c.beginPath(); c.arc(333, 33.6, 2, 0, 7); c.fillStyle = INK; c.fill();
  box(c, 348, 23, 24, 12, 3.8, null, INK, 1.1); box(c, 350, 25, 17, 8, 2, INK);
};
/** The faint doodle paper behind a WhatsApp chat, drawn once. */
let doodle;
function wallpaper(c) {
  if (!doodle) {
    doodle = new OffscreenCanvas(393, 852); const d = doodle.getContext('2d');
    d.fillStyle = '#f1eae0'; d.fillRect(0, 0, 393, 852); d.globalAlpha = 0.075;
    const names = ['shopping-bag', 'message-circle', 'heart', 'camera', 'gift', 'star', 'music', 'phone', 'smile', 'map-pin', 'coffee', 'package'];
    for (let y = 0, n = 0; y < 15; y++) for (let x = 0; x < 7; x++, n++) {
      d.save(); d.translate(18 + x * 61 + (y % 2) * 28, 14 + y * 59); d.rotate(((n * 37) % 80 - 40) / 90);
      try { icon(d, names[(n * 5 + y) % names.length], -13, -13, 26, '#5b4630', 1.6); } catch { /* an icon this set does not have */ } d.restore();
    }
  }
  c.drawImage(doodle, 0, 0);
}
const ticksAt = (c, x, y, read) => { c.strokeStyle = read ? '#2f9be8' : '#8a9a86'; c.lineWidth = 1.9; c.lineCap = c.lineJoin = 'round'; for (const o of [0, 5.5]) { c.beginPath(); c.moveTo(x + o, y - 4); c.lineTo(x + 4 + o, y); c.lineTo(x + 12 + o, y - 9); c.stroke(); } };
/** Hours and minutes a few beats after the clock on the phone. */
const later = (time, n) => { const [h, m] = time.split(':').map(Number), v = h * 60 + m + n; return `${Math.floor(v / 60) % 24}:${String(v % 60).padStart(2, '0')}`; };
/**
 * A WhatsApp chat that plays, drawn the way WhatsApp draws it. beats: { at, me?, text?, title?, photo?: art image, buttons?: [..], typing?: seconds, tap?: { i, at } }
 * Text is large on purpose: these films are often seen 340 px wide.
 */
export function thread(c, t, beats, { name = 'Urban Thread', time = '8:09', size = 21 } = {}) {
  wallpaper(c);
  const W = 306, pad = 14, lead = size * 1.3, small = 13.5;
  const laid = beats.filter((b) => t >= b.at - (b.typing ?? 0)).map((b, n) => {
    c.font = `400 ${size}px Geist`; c.letterSpacing = `${-0.011 * size}px`;
    const rows = b.text ? wrapText(c, b.text, W - pad * 2) : [];
    c.font = `650 ${size * 1.04}px Geist`; const head = b.title ? wrapText(c, b.title, W - pad * 2) : [];
    c.font = `400 ${size}px Geist`;
    const meta = b.me ? 62 : 40, last = rows.length ? c.measureText(rows[rows.length - 1]).width : 0, full = b.photo || b.buttons || b.title;
    const wide = full ? W : Math.min(W, Math.max(74, last + meta + 8, ...rows.map((r) => c.measureText(r).width)) + pad * 2);
    const own = last + meta + 10 > wide - pad * 2; // the time needs its own line
    const body = (b.photo ? 188 : 0) + (head.length + rows.length) * lead + pad * 1.15 + (own ? small + 3 : 2), h = body + (b.buttons?.length ?? 0) * 50;
    return { b, rows, head, wide, body, h, stamp: later(time, Math.min(n, 2)), k: prog(t, b.at - (b.typing ?? 0), b.at - (b.typing ?? 0) + 0.42) };
  });
  const H = laid.reduce((a, l) => a + (l.h + 9) * l.k, 0), room = 852 - 116 - 88 - 54;
  let y = 170 - Math.max(0, H - room);
  c.globalAlpha = clamp((y - 118) / 40); box(c, 160, y - 41, 73, 27, 9, '#fffdf9'); text(c, 'Today', 196.5, y - 22.5, 14, { w: 550, align: 'center', fill: '#6d655b' }); c.globalAlpha = 1;
  for (const { b, rows, head, wide, body, h, k, stamp } of laid) {
    const typing = t < b.at, x = b.me ? 393 - 13 - wide : 13;
    c.save(); c.globalAlpha = clamp(k * 1.4); c.translate(0, (1 - k) * 26);
    if (typing) {
      c.save(); c.shadowColor = 'rgba(60,40,20,.12)'; c.shadowBlur = 2.5; c.shadowOffsetY = 1; box(c, x, y, 76, 42, 14, '#fff'); c.restore();
      for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x + 23 + i * 15, y + 21, 4.4, 0, 7); c.fillStyle = `rgba(112,106,120,${0.35 + 0.5 * Math.max(0, Math.sin(t * 7 - i * 0.9))})`; c.fill(); }
    } else {
      const skin = b.me ? '#d9fdd3' : '#fff';
      c.save(); c.shadowColor = 'rgba(60,40,20,.16)'; c.shadowBlur = 2.5; c.shadowOffsetY = 1.2; c.fillStyle = skin;
      c.beginPath(); c.roundRect(x, y, wide, h, b.me ? [13, 3, 13, 13] : [3, 13, 13, 13]);
      if (b.me) { c.moveTo(x + wide - 4, y); c.lineTo(x + wide + 8, y); c.quadraticCurveTo(x + wide + 7, y + 4, x + wide - 1, y + 13); } else { c.moveTo(x + 4, y); c.lineTo(x - 8, y); c.quadraticCurveTo(x - 7, y + 4, x + 1, y + 13); }
      c.fill(); c.restore();
      let ty = y + pad * 0.42;
      if (b.photo) { image(c, b.photo, x + 5, y + 5, wide - 10, 182, 10, 0.35); ty = y + 188 + pad * 0.42; }
      for (const r of head) { ty += lead; text(c, r, x + pad, ty - size * 0.24, size * 1.04, { w: 650, track: -0.02 }); }
      for (const r of rows) { ty += lead; text(c, r, x + pad, ty - size * 0.24, size); }
      const by0 = y + body - 9; text(c, stamp, x + wide - pad + 2 - (b.me ? 21 : 0), by0, small, { w: 450, align: 'right', fill: b.me ? '#6f8a69' : '#8d8792' });
      if (b.me) ticksAt(c, x + wide - pad - 15, by0 - 0.5, t > b.at + 0.7);
      b.buttons?.forEach((label, i) => {
        const by = y + body + i * 50, on = b.tap?.i === i ? tapAt(t, b.tap.at) * 0.7 + 0.3 * prog(t, b.tap.at, b.tap.at + 0.1) : 0;
        c.fillStyle = '#ece9ee'; c.fillRect(x, by, wide, 1);
        if (on) { c.save(); c.beginPath(); c.roundRect(x, y, wide, h, 13); c.clip(); c.fillStyle = `rgba(0,138,94,${0.16 * on})`; c.fillRect(x, by, wide, 50); c.restore(); }
        c.font = `550 ${size * 0.95}px Geist`; c.letterSpacing = `${-0.011 * size}px`; const lw = c.measureText(label).width, go = /checkout|cart|view|track|shop|pay|order|open/i.test(label);
        icon(c, go ? 'external-link' : 'reply', x + wide / 2 - lw / 2 - 25, by + 15.5, 19, '#0a7d58', 2.1);
        text(c, label, x + wide / 2 + 4, by + 32.5, size * 0.95, { w: 550, align: 'center', fill: '#0a7d58' });
      });
    }
    c.restore();
    y += (h + 9) * k;
  }
  box(c, 0, 0, 393, 116, 0, '#fdfcfb'); c.fillStyle = '#e6e1da'; c.fillRect(0, 115.4, 393, 0.8);
  statusLine(c, time);
  icon(c, 'chevron-left', 4, 69, 31, INK, 2.1);
  c.beginPath(); c.arc(60, 84, 21, 0, 7); c.fillStyle = '#1d2f4d'; c.fill();
  text(c, name.split(' ').map((w) => w[0]).slice(0, 2).join(''), 60, 90, 16.5, { w: 600, align: 'center', fill: '#fff' });
  text(c, name, 91, 82, 19, { w: 620, track: -0.025 }); c.font = '620 19px Geist'; c.letterSpacing = '-0.475px'; const nw = c.measureText(name).width;
  c.beginPath(); c.arc(91 + nw + 15, 75.5, 8, 0, 7); c.fillStyle = '#1d9bf0'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.9; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(91 + nw + 11.4, 75.8); c.lineTo(91 + nw + 14, 78.4); c.lineTo(91 + nw + 18.8, 73); c.stroke();
  text(c, 'Business account', 91, 101, 14.5, { fill: '#7b7580' });
  icon(c, 'video', 305, 72, 25, INK, 1.8); icon(c, 'phone', 349, 73, 22, INK, 1.8);
  box(c, 0, 776, 393, 76, 0, '#f6f2ec'); icon(c, 'plus', 11, 785, 27, '#4d4852', 1.9); box(c, 46, 780, 258, 38, 19, '#fff', '#e4ded5', 1);
  text(c, 'Message', 62, 805, 17, { fill: '#a19ba6' }); icon(c, 'camera', 315, 787, 24, '#4d4852', 1.8); icon(c, 'mic', 354, 787, 24, '#4d4852', 1.8);
  box(c, 127, 838, 139, 5, 2.5, '#000');
}
/** Where a beat's button sits on the screen is easiest to find by eye: phone(x, y) converts points to phone-local units. */
export const onPhone = (x, y) => [(x - 196.5) * PT, (426 - y) * PT, PHONE.d / 2 + 0.003];
