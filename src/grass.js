// Grass, meadow flowers and ferns. A fixed pool of plants wraps around the walker (toroidal tiling);
// the vertex shader sits each one on the heightfield, thins it by the terrain mask and bends it with
// the wind and away from everyone's feet.
import * as THREE from 'three';
import { GROUND_GLSL, HALF, CELL } from './terrain.js';
import { rng } from './util.js';

function tufts(parts) {   // parts: [{p:[...], c:[tipness], k:[petal flag], i:[...]}]
  const p = [], a = [], idx = [];
  for (const q of parts) { const b = p.length / 3; p.push(...q.p); a.push(...q.a); idx.push(...q.i.map((i) => i + b)); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(a, 2)); g.setIndex(idx); return g;
}
const blade = (ang, off, w, h, lean) => {
  const s = Math.sin(ang), c = Math.cos(ang), P = (u, y, l) => [c * u + s * (l + off), y, -s * u + c * (l + off)];
  return { p: [...P(-w, 0, 0), ...P(w, 0, 0), ...P(-w * 0.75, h * 0.5, lean * 0.3), ...P(w * 0.75, h * 0.5, lean * 0.3), ...P(0, h, lean)], a: [0, 0, 0, 0, 0.5, 0, 0.5, 0, 1, 0], i: [0, 1, 2, 1, 3, 2, 2, 3, 4] };
};
const flowerGeo = (petals, r, cup) => {
  const parts = [blade(0.3, 0, 0.012, 1, 0.03), blade(2.2, 0.01, 0.03, 0.45, 0.14)], p = [], a = [], i = [];
  p.push(0.01, 1.0, 0.03); a.push(1, 2);
  for (let k = 0; k < petals; k++) { const t = k / petals * 6.283, w = 6.283 / petals * 0.46; for (const [d, rr, y] of [[-w, r * 0.8, cup * 0.7], [0, r, cup], [w, r * 0.8, cup * 0.7]]) { p.push(Math.cos(t + d) * rr, 1 + y + Math.sin(t + d) * rr * 1.1, 0.03 + Math.sin(t + d) * rr); a.push(1, 1); } const b = 1 + k * 3; i.push(0, b + 1, b, 0, b + 2, b + 1); }
  parts.push({ p, a, i }); return tufts(parts);
};
const fernGeo = () => { const parts = []; for (let k = 0; k < 7; k++) { const t = k / 7 * 6.283 + (k % 2) * 0.3; const s = Math.sin(t), c = Math.cos(t), p = [], a = [], i = []; const N = 5; for (let j = 0; j <= N; j++) { const u = j / N, out = u * 0.75, y = Math.sin(u * 2.1) * 0.62, w = 0.15 * Math.sin(Math.min(1, u * 1.15 + 0.12) * 3.1) * (j % 2 ? 1.25 : 0.7); p.push(s * out + c * w, y, c * out - s * w, s * out - c * w, y, c * out + s * w); a.push(u * 0.8, 0, u * 0.8, 0); if (j) { const b = j * 2; i.push(b - 2, b - 1, b, b - 1, b + 1, b); } } parts.push({ p, a, i }); } return tufts(parts); };

const SPEC = {
  grass: { L: 62, geo: () => tufts([blade(0.2, 0.06, 0.021, 1, 0.24), blade(2.4, 0.13, 0.019, 0.8, 0.32), blade(4.3, 0.10, 0.021, 0.92, 0.18)]), h: [0.20, 0.36], keep: 'm.a', col: null },
  buttercup: { L: 56, geo: () => flowerGeo(5, 0.055, 0.03), h: [0.26, 0.2], keep: 'm.a * smoothstep(0.1,0.85,m.b) * smoothstep(0.44,0.60,patch1.r)', col: ['vec3(0.95,0.62,0.02)', 'vec3(0.75,0.40,0.02)'] },
  daisy: { L: 56, geo: () => flowerGeo(9, 0.062, -0.004), h: [0.24, 0.22], keep: 'm.a * smoothstep(0.05,0.8,m.b) * smoothstep(0.42,0.58,patch1.g)', col: ['vec3(0.88,0.88,0.84)', 'vec3(0.90,0.55,0.03)'] },
  poppy: { L: 56, geo: () => flowerGeo(4, 0.085, 0.045), h: [0.36, 0.24], keep: 'm.a * smoothstep(0.25,0.9,m.b) * smoothstep(0.47,0.60,patch1.b)', col: ['vec3(0.86,0.075,0.03)', 'vec3(0.05,0.02,0.03)'] },
  bluebell: { L: 56, geo: () => flowerGeo(6, 0.05, -0.05), h: [0.26, 0.18], keep: 'smoothstep(0.1,0.5,m.g) * (1.0-m.r) * smoothstep(0.50,0.60,patch1.g) + 0.5 * m.a * m.b * smoothstep(0.56,0.66,patch1.a)', col: ['vec3(0.24,0.20,0.85)', 'vec3(0.5,0.42,0.9)'] },
  fern: { L: 70, geo: fernGeo, h: [0.55, 0.65], keep: '(1.0-smoothstep(0.02,0.3,m.r)) * smoothstep(0.35,0.85,m.g) * smoothstep(0.44,0.58,patch1.r)', col: null, fern: true },
};

export function buildGrass(terrainU, quality) {
  const group = new THREE.Group(); group.name = 'grass';
  const shared = { uCam: { value: new THREE.Vector3() }, uFeet: { value: [0, 1, 2].map(() => new THREE.Vector3(0, -99, 0)) } };
  const COUNT = { grass: 60000, buttercup: 9500, daisy: 9000, poppy: 6500, bluebell: 5500, fern: 1500 };
  let seed = 5;
  for (const [name, S] of Object.entries(SPEC)) {
    const n = (COUNT[name] * quality.grass) | 0, g = S.geo(), R = rng(seed++), off = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) off.set([R() * S.L, R() * S.L, R(), R()], i * 4);
    g.setAttribute('aO', new THREE.InstancedBufferAttribute(off, 4)); g.instanceCount = n;
    const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, terrainU, shared);
      s.vertexShader = s.vertexShader.replace('#include <common>', /* glsl */`#include <common>
        attribute vec4 aO; attribute vec2 aT; varying vec3 vC; uniform highp sampler2D uHeight; uniform float uTime; uniform vec3 uCam; uniform vec3 uFeet[3];
        ${GROUND_GLSL}
        float hT(ivec2 i){ return texelFetch(uHeight, i, 0).r; }
        float gH(vec2 p){ vec2 q = (p + ${HALF.toFixed(1)}) / ${CELL.toFixed(4)}; ivec2 i = ivec2(floor(q)); vec2 f = fract(q); float b = hT(i+ivec2(1,0)), c = hT(i+ivec2(0,1));
          if (f.x + f.y <= 1.0) { float a = hT(i); return a + (b-a)*f.x + (c-a)*f.y; } float d = hT(i+ivec2(1,1)); return d + (c-d)*(1.0-f.x) + (b-d)*(1.0-f.y); }`)
        .replace('#include <beginnormal_vertex>', /* glsl */`
        vec2 wp = uCam.xz + mod(aO.xy - uCam.xz, ${S.L.toFixed(1)}) - ${(S.L / 2).toFixed(1)};
        float cy = cos(aO.w * 6.283), sy = sin(aO.w * 6.283); mat2 rot = mat2(cy, -sy, sy, cy);
        vec3 objectNormal = normalize(vec3(rot * position.xz * 0.5, 1.0).xzy + vec3(0.0,0.6,0.0));`)
        .replace('#include <begin_vertex>', /* glsl */`
        vec4 m = groundMask(wp); vec4 patch1 = texture2D(uNoise, wp * 0.017);
        float keep = ${S.keep}, dC = distance(wp, uCam.xz), edge = 1.0 - smoothstep(${(S.L * 0.36).toFixed(1)}, ${(S.L * 0.495).toFixed(1)}, dC);
        float on = smoothstep(0.0, 0.22, keep - aO.z * 0.95) * edge, H = (${S.h[0].toFixed(2)} + ${S.h[1].toFixed(2)} * fract(aO.w * 7.31)) * (0.75 + 0.6 * patch1.b);
        vec3 transformed = position; transformed.xz = rot * transformed.xz ${S.fern ? '* H * 1.25' : name === 'grass' ? '* (1.0 + 0.6 * smoothstep(8.0, 26.0, dC))' : '* 1.15'}; transformed.y *= H;
        on *= smoothstep(0.5, 1.5, distance(wp, cameraPosition.xz) + max(0.0, cameraPosition.y - gH(wp) - 0.9) * 2.0); transformed *= on; float bend = aT.x * aT.x;
        float gust = texture2D(uNoise, wp * 0.011 - uTime * vec2(0.021, 0.008)).r;
        transformed.xz += (vec2(0.55, 0.25) * (gust - 0.35) * 0.62 + vec2(sin(uTime * 2.2 + wp.x * 0.7), cos(uTime * 1.9 + wp.y * 0.8)) * 0.028) * bend * on * ${S.fern ? '0.4' : '1.0'};
        for (int i = 0; i < 3; i++) { vec2 dv = wp - uFeet[i].xz; float dd = length(dv), push = (1.0 - smoothstep(0.12, 0.62, dd)); transformed.xz += dv / max(dd, 0.05) * push * 0.26 * aT.x; transformed.y *= 1.0 - push * 0.62; }
        transformed += vec3(wp.x, gH(wp) - 0.015, wp.y);
        vec3 gt = grassTone(wp, m) * (0.92 + 0.22 * fract(aO.w * 13.7));
        vC = gt * mix(0.55, 1.45, aT.x); ${S.fern ? 'vC = mix(vec3(0.030,0.085,0.018), vec3(0.12,0.25,0.045), aT.x) * (0.8 + 0.5 * fract(aO.w * 3.3));' : ''}
        ${S.col ? `if (aT.y > 1.5) vC = ${S.col[1]}; else if (aT.y > 0.5) vC = ${S.col[0]} * (0.8 + 0.35 * fract(aO.w * 3.7));` : ''}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vC;').replace('#include <map_fragment>', 'diffuseColor.rgb = vC;')
        .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;');
    };
    m.customProgramCacheKey = () => 'grass-' + name;
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.layers.set(1); mesh.name = name; group.add(mesh);
  }
  return { group, update(camPos, focus, feet) {
    // centre the pool a little ahead of the camera, around whoever we're following
    shared.uCam.value.copy(focus).lerp(camPos, 0.25); feet.forEach((f, i) => f && shared.uFeet.value[i].copy(f));
  } };
}
