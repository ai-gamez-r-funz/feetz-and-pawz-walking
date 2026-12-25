// Sky dome (gradient, lit clouds, sun, moon and stars), time of day, sun light, and matching aerial fog.
import * as THREE from 'three';
import { clamp, lerp } from './util.js';

// Fog that glows towards the sun and pools in the low ground. Patched into three's shader chunks, so the
// terrain, trees, characters and the procedural animals all sit in the same air.
Object.assign(THREE.ShaderChunk, {
  fog_pars_vertex: '#ifdef USE_FOG\n varying vec3 vFogV;\n#endif',
  fog_vertex: '#ifdef USE_FOG\n vFogV = mvPosition.xyz;\n#endif',
  fog_pars_fragment: '#ifdef USE_FOG\n uniform vec3 fogColor; uniform float fogDensity; varying vec3 vFogV;\n#endif',
  fog_fragment: /* glsl */`#ifdef USE_FOG
    float fogD = length(vFogV), fogY = cameraPosition.y + (vec4(vFogV, 0.0) * viewMatrix).y;
    float fogK = fogDensity * mix(1.35, 0.7, smoothstep(-1.0, 16.0, fogY));
    float fogF = 1.0 - exp(-fogK * fogK * fogD * fogD);
    vec3 fogC = fogColor;
    #if ( defined( STANDARD ) || defined( LAMBERT ) ) && NUM_DIR_LIGHTS > 0
      fogC += directionalLights[0].color * 0.075 * pow(max(dot(normalize(vFogV), directionalLights[0].direction), 0.0), 7.0);
    #endif
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogC, fogF);
  #endif`,
});

// hour: zenith, horizon, sun colour, sun power, ambient sky, ambient ground, ambient power, fog density, cloud lit, cloud shade
const K = [
  [0, 0x050a1f, 0x141f3d, 0x9fb8f0, 1.1, 0x5a70b4, 0x283250, 1.15, 0.0042, 0x2a3658, 0x0c1226],
  [5, 0x121c42, 0x4a4a72, 0x9fb0e0, 0.4, 0x4a5a90, 0x1a1a26, 0.9, 0.0050, 0x6a6488, 0x232848],
  [6.5, 0x2f5fa8, 0xf2b98c, 0xffb070, 2.0, 0x88a4cc, 0x584a38, 1.0, 0.0052, 0xffd9b8, 0x8f86a4],
  [8.5, 0x2468c4, 0xb8d8ea, 0xffe2b4, 3.0, 0x9fc3ec, 0x6a6444, 1.05, 0.0036, 0xffffff, 0xa8bcd4],
  [12, 0x1a5cc2, 0xa4d0ee, 0xfff3dc, 3.5, 0xa4c8f0, 0x707048, 1.1, 0.0026, 0xffffff, 0xaabfd8],
  [16, 0x2460b8, 0xc2d4dc, 0xffe4b0, 3.2, 0xa0bfe4, 0x766c46, 1.05, 0.0030, 0xfffaf0, 0xa4b2cc],
  [18.3, 0x3560a0, 0xf4c486, 0xffb866, 2.9, 0xa8aed4, 0x947556, 1.35, 0.0040, 0xffdca8, 0x9c88a4],
  [19.6, 0x34427e, 0xf0905c, 0xff8a48, 2.1, 0xbcb0d8, 0x906c58, 1.5, 0.0046, 0xffaa7c, 0x6c5a88],
  [20.8, 0x18224e, 0x5f5a86, 0xb8a0e0, 0.9, 0x7c80bc, 0x4a4660, 1.15, 0.0046, 0x8c7c9c, 0x343660],
  [22, 0x080e28, 0x1c2a50, 0x9fb8f0, 1.1, 0x6078bc, 0x2a3454, 1.2, 0.0042, 0x34406a, 0x101830],
  [24, 0x050a1f, 0x141f3d, 0x9fb8f0, 1.1, 0x5a70b4, 0x283250, 1.15, 0.0042, 0x2a3658, 0x0c1226],
];

export class Sky {
  constructor(scene, noise, shadowSize) {
    this.scene = scene; this.hour = 8; this.target = 8;
    scene.fog = new THREE.FogExp2(0xffffff, 0.003);
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
    const s = this.sun.shadow; this.sun.castShadow = shadowSize > 0; if (shadowSize) s.mapSize.set(shadowSize, shadowSize);
    this.span = 34; Object.assign(s.camera, { left: -this.span, right: this.span, top: this.span, bottom: -this.span, near: 1, far: 190 }); s.camera.updateProjectionMatrix();
    s.bias = -0.0004; s.normalBias = 0.05; s.radius = 2.5;
    scene.add(this.sun, this.sun.target, this.hemi);
    const c = () => ({ value: new THREE.Color() });
    this.u = { uNoise: { value: noise }, uZen: c(), uHor: c(), uSunC: c(), uLit: c(), uShade: c(), uSun: { value: new THREE.Vector3(0, 1, 0) }, uMoon: { value: new THREE.Vector3(0, 1, 0) }, uStars: { value: 0 }, uTime: { value: 0 } };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({
      uniforms: this.u, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w * 0.99999; }',
      fragmentShader: /* glsl */`
        varying vec3 vD; uniform sampler2D uNoise; uniform vec3 uZen,uHor,uSunC,uLit,uShade,uSun,uMoon; uniform float uStars,uTime;
        float cl(vec2 p){ vec2 t = vec2(uTime * 0.0011, uTime * 0.0004);
          float n = texture2D(uNoise, p * 0.055 + t).r * 0.60 + texture2D(uNoise, p * 0.13 + t * 1.7).g * 0.30 + texture2D(uNoise, p * 0.42 + t * 2.4).b * 0.15;
          return n; }
        void main(){
          vec3 d = normalize(vD); float y = max(d.y, 0.0), s = max(dot(d, uSun), 0.0), up = smoothstep(-0.06, 0.02, uSun.y);
          vec3 c = mix(uHor, uZen, pow(1.0 - pow(1.0 - y, 3.0), 0.85));
          c += uSunC * (pow(s, 6.0) * 0.16 * (1.0 - y) + pow(s, 60.0) * 0.22) * up;
          c += uSunC * smoothstep(0.99935, 0.9997, s) * 14.0 * up;
          float mo = dot(d, uMoon); c += vec3(0.85,0.9,1.0) * uStars * (smoothstep(0.9993, 0.9995, mo) * 1.6 + pow(max(mo, 0.0), 240.0) * 0.12);
          if (uStars > 0.01) { vec3 g = d * 170.0; vec3 id = floor(g); float h = fract(sin(dot(id, vec3(127.1,311.7,74.7))) * 43758.5453);
            float st = step(0.9965, h) * smoothstep(0.42, 0.0, length(fract(g) - 0.5)); c += st * uStars * smoothstep(0.02, 0.25, d.y) * (0.6 + 0.5 * sin(uTime * 2.0 + h * 900.0)) * 1.8; }
          vec2 p = d.xz / (d.y + 0.16); float n = cl(p), cov = smoothstep(0.515, 0.68, n);
          vec2 sd = normalize(uSun.xz + 0.0001) * 0.5; float dens = smoothstep(0.50, 0.78, cl(p + sd * 0.6)) * 0.75 + cov * 0.25;
          vec3 cc = mix(uLit, uShade, dens * 0.95) + uSunC * pow(s, 10.0) * (1.0 - cov) * 0.7 * up;
          c = mix(c, cc, cov * smoothstep(0.015, 0.20, d.y) * 0.93);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.dome.renderOrder = -10; this.dome.frustumCulled = false; scene.add(this.dome);
    this.a = new THREE.Color(); this.b = new THREE.Color(); this.right = new THREE.Vector3(); this.upv = new THREE.Vector3();
    this.apply(true);
  }
  get night() { return this.u.uStars.value; }
  setHour(h, now = false) { this.target = h; if (now) { this.hour = h; this.apply(); } }
  apply() {
    const h = this.hour % 24; let i = 0; while (K[i + 1][0] <= h && i < K.length - 2) i++;
    const A = K[i], B = K[i + 1], t = clamp((h - A[0]) / (B[0] - A[0]));
    const col = (k, out) => out.copy(this.a.setHex(A[k])).lerp(this.b.setHex(B[k]), t), num = (k) => lerp(A[k], B[k], t);
    col(1, this.u.uZen.value); col(2, this.u.uHor.value); col(3, this.u.uSunC.value); col(9, this.u.uLit.value); col(10, this.u.uShade.value);
    const e = (h - 6) / 14 * Math.PI, el = Math.sin(e), day = h > 5.9 && h < 20.15;     // rises in the east (+x), sets over the lake in the west
    this.u.uSun.value.set(Math.cos(e), Math.max(el, -0.3) * 0.82 + 0.045, 0.42 * Math.max(0, el) + 0.12).normalize();
    this.u.uMoon.value.set(0.35, 0.55, 0.6).normalize();
    this.u.uStars.value = Math.max(clamp((h - 20) / 1.6), clamp((5.6 - h) / 1.2));
    this.dir = day ? this.u.uSun.value : this.u.uMoon.value;
    col(3, this.sun.color); this.sun.intensity = num(4) * (day ? clamp(el * 9, 0.12, 1) : 1);
    col(5, this.hemi.color); col(6, this.hemi.groundColor); this.hemi.intensity = num(7) * 2.5;
    col(2, this.scene.fog.color); this.scene.fog.density = num(8);
  }
  update(dt, focus, camera) {
    this.u.uTime.value += dt;
    if (Math.abs(this.target - this.hour) > 0.002) { const r = Math.abs(this.target - this.hour) > 4 ? 0.3 : 0.05; this.hour += clamp(this.target - this.hour, -dt * r, dt * r); this.apply(); if (this.hour >= 24 && Math.abs(this.target - this.hour) < 0.01) { this.hour -= 24; this.target -= 24; } }
    this.dome.position.copy(camera.position);
    // the shadow box follows the walk in whole texels so shadow edges don't shimmer
    const texel = this.span * 2 / (this.sun.shadow.mapSize.x || 1024), d = this.dir;
    this.right.set(0, 1, 0).cross(d).normalize(); this.upv.copy(d).cross(this.right);
    const f = focus, r = Math.round(f.dot(this.right) / texel) * texel, u = Math.round(f.dot(this.upv) / texel) * texel, w = f.dot(d);
    this.sun.target.position.set(0, 0, 0).addScaledVector(this.right, r).addScaledVector(this.upv, u).addScaledVector(d, w);
    this.sun.position.copy(this.sun.target.position).addScaledVector(d, 95);
  }
}
