/**
 * Film-style renderer. One output frame is the average of many cheap renders,
 * each with a slightly different moment, lens position, sun and sky direction.
 * That average is what a camera does, so motion blur, depth of field, soft
 * shadows, ambient occlusion and anti-aliasing all come out of the same loop.
 */
import * as THREE from 'three';
import { PMREMGenerator } from 'three';

/** Low-discrepancy sequence: even coverage without visible grids. */
const halton = (i, base) => {
  let f = 1, r = 0;
  for (; i > 0; i = Math.floor(i / base)) { f /= base; r += f * (i % base); }
  return r;
};
const disk = (u, v) => {
  const r = Math.sqrt(u), a = v * Math.PI * 2;
  return [r * Math.cos(a), r * Math.sin(a)];
};

const QUAD = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

const FINISH = /* glsl */ `
  varying vec2 vUv; uniform sampler2D map, glow; uniform float seed, vignette, bloom; uniform vec2 size;
  // Khronos PBR Neutral: keeps UI whites and brand colours where they were set.
  vec3 neutral(vec3 c){
    float s = .91 - .04, d = .15; float x = min(c.r, min(c.g, c.b));
    float o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b));
    if (p < s) return c; float dd = 1. - s; float np = 1. - dd * dd / (p + dd - s); c *= np / p;
    float g = 1. - 1. / (d * (p - np) + 1.); return mix(c, np * vec3(1.), g);
  }
  float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33 + seed); return fract((q.x + q.y) * q.z); }
  void main(){
    vec3 c = texture2D(map, vUv).rgb;
    if (bloom > 0. && dot(textureLod(glow, vUv, 5.).rgb, vec3(1.)) > .0015) { vec3 b = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854; vec2 o = vec2(cos(a), sin(a)) / size;
      b += textureLod(glow, vUv + o * 5., 0.).rgb * .05 + textureLod(glow, vUv + o * 18., 2.).rgb * .045 + textureLod(glow, vUv + o * 60., 4.).rgb * .03; } c += b * bloom; }
    vec2 q = vUv - .5; c *= 1. - vignette * smoothstep(.25, .95, dot(q, q) * 2.2);
    c = neutral(c);
    c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
    float n = hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 71.7) - 1.;
    gl_FragColor = vec4(c + n * .011, 1.);
  }`;

/*
 * Shadows: one lookup per sample at a random spot inside the filter radius. The sample average
 * does the filtering, at under half the cost of filtering inside every sample.
 */
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(
  /shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);(?=\s*#endif)/,
  `vec2 jq = gl_FragCoord.xy + fract(shadowCoord.xy * 917.) * 64.; float ja = fract(52.9829189 * fract(dot(jq, vec2(.06711056, .00583715)))) * 6.2831853, jr = sqrt(fract(ja * 7.31));
  shadow = texture2DCompare( shadowMap, shadowCoord.xy + vec2(cos(ja), sin(ja)) * jr * shadowRadius * 1.6 / shadowMapSize, shadowCoord.z );`,
);

export class Engine {
  constructor(w, h, { fps = 30, shutter = 0.28 } = {}) {
    Object.assign(this, { w, h, fps, shutter });
    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }));
    r.setPixelRatio(1);
    r.setSize(w, h);
    r.autoClear = false;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.BasicShadowMap;
    document.body.appendChild(r.domElement);

    const opts = { type: THREE.HalfFloatType, depthBuffer: true, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.shot = new THREE.WebGLRenderTarget(w, h, opts);
    this.film = new THREE.WebGLRenderTarget(w, h, { ...opts, type: THREE.FloatType, depthBuffer: false });

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, w / h, 0.05, 40);
    this.scene.add(this.camera);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sky = new THREE.DirectionalLight(0xffffff, 1);
    for (const [light, res, blur] of [[this.sun, 1024, 3.5], [this.sky, 512, 6]]) {
      light.castShadow = true;
      light.shadow.mapSize.set(res, res);
      light.shadow.radius = blur;
      light.shadow.bias = -0.0008;
      light.shadow.normalBias = 0.006;
      Object.assign(light.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 0.1, far: 14 });
      this.scene.add(light, light.target);
    }

    this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quad = (material) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)); return s; };
    this.addMat = new THREE.ShaderMaterial({
      uniforms: { map: { value: this.shot.texture }, k: { value: 1 } },
      vertexShader: QUAD,
      // Clamping each sample stops one hot highlight from sparkling through the average.
      fragmentShader: 'varying vec2 vUv; uniform sampler2D map; uniform float k; void main(){ gl_FragColor = vec4(min(texture2D(map, vUv).rgb, vec3(6.)) * k, 1.); }',
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false,
    });
    this.adder = quad(this.addMat);
    // Light that spills: only what is brighter than white.
    this.halo = new THREE.WebGLRenderTarget(w >> 2, h >> 2, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.bright = quad((this.brightMat = new THREE.ShaderMaterial({ uniforms: { map: { value: this.film.texture } }, vertexShader: QUAD, depthTest: false, depthWrite: false,
      fragmentShader: 'varying vec2 vUv; uniform sampler2D map; void main(){ vec3 c = texture2D(map, vUv).rgb; float m = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.02, 1.6, m), 1.); }' })));
    // What a pane of frosted glass sees: the scene behind it, blurred by its mip chain.
    this.behind = new THREE.WebGLRenderTarget(Math.round(w * 1.25), Math.round(h * 1.25), { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.glass = [];
    this.finMat = new THREE.ShaderMaterial({
      uniforms: { map: { value: this.film.texture }, glow: { value: this.halo.texture }, bloom: { value: 0 }, seed: { value: 0 }, vignette: { value: 0.22 }, size: { value: new THREE.Vector2(w, h) } },
      vertexShader: QUAD, fragmentShader: FINISH, depthTest: false, depthWrite: false,
    });
    this.finisher = quad(this.finMat);
  }

  /** Studio reflections: a dark room with softboxes, only ever seen in glass and metal. */
  studio(panels, room = 0x2a2422) {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: room, side: THREE.BackSide })));
    for (const { at, size, power, color = 0xffffff } of panels) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(...size), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
      m.position.set(...at);
      m.lookAt(0, 0, 0);
      s.add(m);
    }
    const gen = new PMREMGenerator(this.renderer);
    const env = gen.fromScene(s, 0.02).texture;
    gen.dispose();
    return env;
  }

  /**
   * `pose(t)` moves the world and returns { sunDir, sunSize, focus, aperture }.
   * `paint(t)` redraws UI textures, once per frame.
   */
  render(t, samples, { pose, paint }) {
    const { renderer: r, camera, sun, sky } = this;
    this.u = 0; // everything that will show, however faintly, gets painted
    paint?.(t);
    const panes = this.glass.filter((m) => m.visible);
    if (panes.length) {
      pose(t);
      this.camera.updateProjectionMatrix();
      panes.forEach((m) => { m.visible = false; });
      r.setRenderTarget(this.behind); r.setClearColor(0, 1); r.clear(); r.render(this.scene, this.camera);
      panes.forEach((m) => { m.visible = true; });
    }
    r.setRenderTarget(this.film);
    r.setClearColor(0, 0);
    r.clear();
    const right = new THREE.Vector3(), up = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
    for (let i = 0; i < samples; i++) {
      const s = i + 1;
      const dt = samples > 1 ? ((halton(s, 2) - 0.5) * this.shutter) / this.fps : 0;
      this.u = (i + 0.5) / samples; // decides which samples a fading prop is in
      const look = pose(t + dt);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);

      // Lens: slide the camera, then shear the projection so the focus plane stays put.
      const [lx, ly] = disk(halton(s, 3), halton(s, 5));
      const ox = lx * look.aperture, oy = ly * look.aperture;
      const pm = camera.projectionMatrix.elements;
      const base = camera.position.clone();
      right.setFromMatrixColumn(camera.matrixWorld, 0);
      up.setFromMatrixColumn(camera.matrixWorld, 1);
      camera.position.addScaledVector(right, ox).addScaledVector(up, oy);
      pm[8] += -(pm[0] * ox) / look.focus + ((halton(s, 7) - 0.5) * 2) / this.w;
      pm[9] += -(pm[5] * oy) / look.focus + ((halton(s, 11) - 0.5) * 2) / this.h;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

      // Sun: a disc, not a point.
      const dir = a.copy(look.sunDir).normalize();
      const [sx, sy] = disk((i + 0.5) / samples, (i * 0.618034) % 1);
      const tx = b.set(-dir.z, 0, dir.x).normalize().clone();
      const ty = new THREE.Vector3().crossVectors(dir, tx);
      dir.addScaledVector(tx, sx * look.sunSize).addScaledVector(ty, sy * look.sunSize);
      sun.position.copy(dir).multiplyScalar(6);
      sun.shadow.camera.up.set(Math.sin(s * 2.4), Math.cos(s * 2.4), 0.13);

      // Sky: one direction per sample; the average is a dome, which is ambient occlusion.
      const z = Math.sqrt(1 - halton(s, 2) * 0.92), phi = halton(s, 3) * Math.PI * 2, rad = Math.sqrt(1 - z * z);
      sky.position.set(rad * Math.cos(phi) * 6, z * 5 + 0.6, Math.abs(rad * Math.sin(phi)) * 6 + 1.2);

      r.setRenderTarget(this.shot);
      r.setClearColor(0, 1);
      r.clear();
      r.render(this.scene, camera);
      camera.position.copy(base);

      this.addMat.uniforms.k.value = 1 / samples;
      r.setRenderTarget(this.film);
      r.render(this.adder, this.ortho);
    }
    this.finMat.uniforms.seed.value = (t * 7.13) % 10;
    if (this.finMat.uniforms.bloom.value > 0) { r.setRenderTarget(this.halo); r.render(this.bright, this.ortho); }
    r.setRenderTarget(null);
    r.render(this.finisher, this.ortho);
  }
}
