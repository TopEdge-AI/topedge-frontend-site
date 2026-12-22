/**
 * The product studio: the real TopEdge AI interface as layered ceramic and glass, in silk light.
 * Built on film() from the kit. A film passes `room: silk(...)`; props come from studio(s).
 */
import * as THREE from 'three';
import { clamp, lerp, prog, spring, E } from '../../src/lib/time';
import { surface, box, text, icon, INK } from './ui';
import { slab, face, block, paper } from './objects';

/** shade, body, glow, warm edge, far hue: five colours of light per room, two families meeting in each. */
export const SILK = {
  violet: ['#2b1a78', '#6a4bf0', '#b79bff', '#ffb3c7', '#3f7bff'],
  indigo: ['#1b2475', '#4b63f2', '#9cb4ff', '#f3b8ff', '#22b8e6'],
  sky: ['#0b3f86', '#2f8cf0', '#a5d6ff', '#ffe0c2', '#6a63f5'],
  teal: ['#064a55', '#12a3a0', '#8fe9d8', '#ffe9b0', '#2f7fe0'],
  emerald: ['#0a5140', '#1fae78', '#a4efc0', '#fff0ae', '#1590a8'],
  amber: ['#a3480a', '#f59a23', '#ffd684', '#ffb6a0', '#ef5d4a'],
  coral: ['#94263a', '#f4694c', '#ffb48f', '#ffe0a6', '#d9488f'],
  rose: ['#8a1f58', '#ec5a8c', '#ffb0c4', '#ffd9b0', '#8a5cf0'],
  sand: ['#7a4a26', '#d99a5b', '#f6d3a3', '#ffc4a8', '#b5653f'],
};

export function silk(name) {
  const c = SILK[name].map((h) => new THREE.Color(h));
  const u = { T: { value: 0 }, asp: { value: 1.78 }, hot: { value: new THREE.Vector2(0.55, 0.62) }, power: { value: 1 }, c0: { value: c[0] }, c1: { value: c[1] }, c2: { value: c[2] }, c3: { value: c[3] }, c4: { value: c[4] } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    uniforms: u, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vUv; uniform float T, asp, power; uniform vec2 hot; uniform vec3 c0, c1, c2, c3, c4;
      void main(){
        vec2 p = (vUv - .5) * vec2(asp, 1.) * 2., q = p;
        q += .34 * vec2(sin(q.y * 1.5 + T), cos(q.x * 1.3 - T)); q += .2 * vec2(sin(q.y * 2.6 - T + 1.), cos(q.x * 2.3 + T + 2.));
        // broad colour: far hue top right, body in the middle, warm light low left
        float d = q.x * .55 + q.y * .5; vec3 c = mix(c1, c4, smoothstep(.1, 1.35, d)); c = mix(c, c0, smoothstep(.35, 1.9, length(q * vec2(.62, .8) + vec2(-.35, .1))) * .85);
        // folds of light
        float w = q.y * 1.1 - q.x * .75, fold = pow(.5 + .5 * sin(w * 2.7 + .4), 2.2); c = mix(c, c2, fold * .5);
        vec2 h = (vUv - hot) * vec2(asp, 1.); float glow = exp(-dot(h, h) * 2.6); c = mix(c, c2, glow * .62);
        float warm = exp(-pow(length((p - vec2(-asp * .85, -.95)) * vec2(.62, .9)), 2.) * 1.5); c = mix(c, c3, warm * .8);
        float edge = pow(max(0., 1. - abs(sin(w * 1.35 + .2))), 14.); c += c3 * edge * .16;
        gl_FragColor = vec4(c * power, 1.);
      }`,
  }));
  mesh.renderOrder = -10; mesh.frustumCulled = false; mesh.userData.cast = false;
  return Object.assign(mesh, { u, tones: [c[0], c[1], c[1], c[3]], ink: ['violet', 'indigo'].includes(name) ? '#ffffff' : '#' + c[0].clone().multiplyScalar(0.3).getHexString() });
}

export function studio(engine, s) {
  const { env } = s;
  const canvas = (w, h, scale, draw, owner) => s.canvas(w, h, scale, draw, owner);
  const edgeMat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0, envMap: env, envMapIntensity: 0.55, ...o });

  /**
   * A piece of interface. `draw(c, t)` paints w x h points. Pieces cast real shadows on each other.
   * glow > 1 makes light colours spill.
   */
  const piece = ({ w, h, r = 16, d = 0.016, k, draw, back, bg = '#ffffff', edge = bg, lit = 0.8, res = 3, parent }) => {
    const g = new THREE.Group();
    const paintBg = (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); };
    const map = canvas(w, h, res, draw.length < 2 ? (c) => { paintBg(c); draw(c); } : (c, t) => { paintBg(c); draw(c, t); }, g);
    const sl = slab({ w: w * k, h: h * k, d, r: r * k, edge, map, glow: lit, back: back && canvas(w, h, res, back, g) });
    sl.children[0].material = edgeMat(edge);
    g.add(sl); g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    g.userData = { w: w * k, h: h * k, front: sl.userData.front };
    (parent ?? s.stage).add(g);
    return g;
  };

  /** The soft shadow a floating thing throws on the air behind it. w, h in world units. */
  const shade = ({ w, h, r = 0.1, soft = 0.34, o = 0.42, parent }) => {
    const W = w + soft * 4, H = h + soft * 4, tone = s.room.u.c0.value.clone().multiplyScalar(0.35);
    const mat = new THREE.ShaderMaterial({ uniforms: { b: { value: new THREE.Vector2(w / 2 - r, h / 2 - r) }, sz: { value: new THREE.Vector2(W, H) }, r: { value: r }, soft: { value: soft }, o: { value: o }, c: { value: tone } }, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec2 vUv; uniform vec2 b, sz; uniform float r, soft, o; uniform vec3 c; void main(){ vec2 q = abs((vUv - .5) * sz) - b; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; float a = 1. - smoothstep(-soft, soft * 1.7, d); gl_FragColor = vec4(c, a * a * o); }' });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), mat); m.renderOrder = -4; m.position.set(0.06, -0.16, -0.22); m.userData.cast = false; parent.add(m);
    return Object.assign(m, { set: (v) => { mat.uniforms.o.value = v; } });
  };

  /**
   * A panel of the product, built from separate pieces. parts: { id: { x, y, w, h, z, ...piece } } in panel points.
   * panel.open(0..1) lifts every piece off the base by its own z; panel.part.id is the piece.
   */
  const panel = ({ w, h, r = 34, k, d = 0.05, base, parts, bg = '#ffffff', res = 2.4, parent }) => {
    const g = new THREE.Group(), part = {};
    const body = piece({ w, h, r, d, k, draw: base ?? (() => {}), bg, res, parent: g });
    for (const [id, p] of Object.entries(parts)) {
      const m = piece({ k, res, ...p, parent: g });
      m.userData.home = [(p.x + p.w / 2 - w / 2) * k, (h / 2 - p.y - p.h / 2) * k, d / 2 + (p.d ?? 0.016) / 2 + 0.002];
      m.userData.lift = p.z ?? 0.2; m.position.set(...m.userData.home); part[id] = m;
    }
    const under = shade({ w: w * k, h: h * k, r: r * k, parent: g });
    (parent ?? s.stage).add(g);
    return Object.assign(g, { body, part, k, under,
      /** Local position of a panel point. */
      at: (x, y, z = 0) => [(x - w / 2) * k, (h / 2 - y) * k, d / 2 + z],
      open(o, extra = {}) { for (const [id, m] of Object.entries(part)) { const [x, y, z] = m.userData.home, e = typeof o === 'function' ? o(id) : o; m.position.set(x * (1 + 0.1 * e), y * (1 + 0.1 * e), z + m.userData.lift * e + (extra[id] ?? 0)); } },
    });
  };

  /** Frosted glass: bends and blurs what is behind it, bright at the rim. */
  const pane = ({ w, h, r = 0.12, d = 0.09, frost = 2.6, tint = '#ffffff', wash = 0.16, parent }) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: { behind: { value: engine.behind.texture }, size: { value: new THREE.Vector2(engine.w, engine.h) }, frost: { value: frost }, tint: { value: new THREE.Color(tint) }, wash: { value: wash }, env: { value: 1 }, half_: { value: new THREE.Vector2(w / 2, h / 2) } },
      vertexShader: 'varying vec3 vN, vV, vP; void main(){ vP = position; vN = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position, 1.); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
      fragmentShader: `varying vec3 vN, vV, vP; uniform sampler2D behind; uniform vec2 size, half_; uniform float frost, wash; uniform vec3 tint;
        void main(){
          vec3 n = normalize(vN), v = normalize(vV); vec2 uv = gl_FragCoord.xy / size - n.xy * .07;
          vec3 c = vec3(0.); for (int i = 0; i < 12; i++) { float a = float(i) * 2.399963, q = sqrt((float(i) + .5) / 12.); c += textureLod(behind, uv + vec2(cos(a), sin(a)) * q * .0014 * exp2(frost * .85), frost).rgb; } c /= 12.;
          float f = pow(1. - max(dot(n, v), 0.), 3.); vec3 l = normalize(vec3(-.45, .75, .5)), m = normalize(vec3(.8, -.35, .4)); vec3 rf = reflect(-v, n);
          float rim = smoothstep(.0, 1., f) * .9 + pow(max(dot(rf, l), 0.), 26.) * 1.5 + pow(max(dot(rf, m), 0.), 18.) * .55;
          vec2 g = vP.xy / half_; float sheen = smoothstep(-.9, 1.1, g.y * .7 - g.x * .55) * .55 + .45;
          c = mix(c, c * tint * tint, .55) * 1.05 + tint * wash * sheen + vec3(1.) * rim; gl_FragColor = vec4(c, 1.);
        }`,
    });
    const g = new THREE.Group(), m = new THREE.Mesh(block(w, h, d, r, Math.min(d * 0.46, 0.035)), mat);
    m.castShadow = true; g.add(m); engine.glass.push(m); (parent ?? s.stage).add(g);
    return Object.assign(g, { mat, d });
  };

  /** Printed or cut art floating on glass, no backing. draw(c, t); light > 1 glows. */
  const decal = ({ w, h, k, draw, res = 3, light = 1, parent }) => {
    const g = new THREE.Group(), map = canvas(w, h, res, draw, g); map.colorSpace = THREE.NoColorSpace;
    const mat = new THREE.ShaderMaterial({ uniforms: { map: { value: map }, light: { value: light }, o: { value: 1 } }, transparent: true, premultipliedAlpha: true, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D map; uniform float light, o; void main(){ vec4 c = texture2D(map, vUv); vec3 q = c.rgb / max(c.a, .001);
        q = mix(q / 12.92, pow((q + .055) / 1.055, vec3(2.4)), step(.04045, q)); gl_FragColor = vec4(q * light * c.a, c.a) * o; }` });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w * k, h * k), mat); m.renderOrder = 6; g.add(m); (parent ?? s.stage).add(g);
    return Object.assign(g, { mat });
  };

  /** A soft pool of coloured light in the air. */
  const halo = ({ size = 1, color = '#8e5bff', parent }) => {
    const mat = new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color(color) }, o: { value: 0 } }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec2 vUv; uniform vec3 c; uniform float o; void main(){ float d = length(vUv) * 2.; gl_FragColor = vec4(c * o * pow(max(0., 1. - d), 2.2), 1.); }' });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat); m.renderOrder = -5; (parent ?? s.stage).add(m);
    return Object.assign(m, { set: (o) => { mat.uniforms.o.value = o; m.visible = o > 0.003; } });
  };
  return { shade, piece, panel, pane, decal, halo, edgeMat };
}

// ---- interface parts, drawn the way the product draws them -----------------------------
export const VIOLET = '#7c3aed', BODY = '#4a4554', MUTE = '#8a8495', HAIR = '#e6e2ee', OK = '#12a05c';
export const label = (c, s, x, y, size = 19) => text(c, s, x, y, size, { w: 500, fill: '#6d6878' });
export const field = (c, w, h, { r = 18, on = 0, color = VIOLET, bg = '#fff' } = {}) => {
  box(c, 0, 0, w, h, 0, bg);
  c.strokeStyle = HAIR; c.lineWidth = 2; c.beginPath(); c.roundRect(2, 2, w - 4, h - 4, r - 1); c.stroke();
  if (on > 0) { c.globalAlpha = on; c.strokeStyle = color; c.lineWidth = 3.5; c.beginPath(); c.roundRect(2.5, 2.5, w - 5, h - 5, r - 1); c.stroke(); c.globalAlpha = 1; }
};
export const caret = (c, x, y, h, t) => { if (Math.sin(t * 7) > -0.2) { c.fillStyle = VIOLET; c.fillRect(x, y, 2.6, h); } };
export { surface, box, text, icon, INK, clamp, lerp, prog, spring, E, THREE };
