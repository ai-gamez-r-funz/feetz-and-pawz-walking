// The valley: one heightfield shared by the renderer, the animals' IK feet and the grass shader.
import * as THREE from 'three';
import { fbm, noise2, smooth, lerp, clamp } from './util.js';

export const SIZE = 528, N = 352, CELL = SIZE / N, HALF = SIZE / 2, W = N + 1;

/** Named places. The walk goes clockwise from camp: meadow, hill, woods, brook, downs, shore, camp. */
export const PLACES = {
  camp: { x: 2, z: 166, r: 15, name: 'Base Camp' },
  meadow: { x: -160, z: 104, r: 20, name: 'Buttercup Meadow' },
  hill: { x: -165, z: -82, r: 9, name: 'Grumbletop Hill' },
  woods: { x: 14, z: -180, r: 12, name: 'Whispering Woods' },
  brook: { x: 178, z: -26, r: 13, name: 'Bumbleberry Brook' },
  downs: { x: 158, z: 74, r: 22, name: 'Woolly Downs' },
  shore: { x: 76, z: 46, r: 9, name: 'Mirror Shore' },
  stones: { x: -86, z: 176, r: 9, name: 'The Gossiping Stones' },
  foot: { x: -176, z: 20, r: 7, name: 'Foot Rock' },
};
const TRAIL = [[2, 156], [-60, 151], [-118, 124], [-146, 74], [-148, 12], [-118, -48], [-82, -114], [-22, -150], [48, -152], [104, -128], [141, -84], [150, -22], [134, 46], [92, 88], [58, 124]];
const SPUR = [[-118, -48], [-128, -98], [-164, -122], [-196, -92], [-184, -60], [-158, -58], [-160, -76]];
const FOXPATH = [[-22, -150], [-4, -164], [12, -174]], BEARPATH = [[150, -22], [164, -20], [174, -24]], STAGPATH = [[92, 88], [90, 66], [80, 50]], BUNPATH = [[-146, 74], [-150, 90], [-156, 100]];
const BROOK = [[236, -120], [214, -112], [190, -98], [164, -64], [128, -44], [90, -30], [44, -14]];

export const height = new Float32Array(W * W);
export const mask = new Uint8Array(W * W * 4);           // r trail, g forest, b flowers, a grass
export const trailPts = [], brookPts = [];
export const bridge = { x: 0, z: 0, h: 0, a: 0, len: 5.4, wid: 1.35 };

const sample = (pts, closed) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], 0, p[1])), closed, 'centripetal').getSpacedPoints(Math.round(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], 0, p[1])), closed).getLength()));

function raw(x, z) {
  const r = Math.hypot(x, z), a = Math.atan2(z, x);
  const lakeR = 58 + 13 * noise2(Math.cos(a) * 1.4 + 9, Math.sin(a) * 1.4 + 4);
  const land = Math.max(1.1, 3.4 + fbm(x * 0.011 + 3, z * 0.011, 4) * 11 + fbm(x * 0.05, z * 0.05, 2) * 1.3 + smooth(90, 200, r) * 2.5);
  let h = lerp(-5.5, land, smooth(lakeR - 18, lakeR + 20, r));
  const hd = Math.hypot(x + 165, z + 84);
  h += 23 * Math.exp(-((hd / 37) ** 2)) * (1 + 0.12 * noise2(x * 0.06, z * 0.06));
  const m = smooth(206, 268, r);
  const west = 1 - 0.55 * smooth(-0.55, -0.95, x / (r || 1));                    // a low saddle in the west lets the sunset in
  h += m ** 1.7 * west * (17 + 21 * (1 - Math.abs(noise2(x * 0.016, z * 0.016))) + 7 * noise2(x * 0.05, z * 0.05));
  return h;
}
const near = (x, z, rad, fn) => {
  const i0 = clamp(Math.ceil((x - rad + HALF) / CELL), 0, N), i1 = clamp(Math.floor((x + rad + HALF) / CELL), 0, N), j0 = clamp(Math.ceil((z - rad + HALF) / CELL), 0, N), j1 = clamp(Math.floor((z + rad + HALF) / CELL), 0, N);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(i * CELL - HALF - x, j * CELL - HALF - z); if (d <= rad) fn(j * W + i, d); }
};
export function gridHeight(x, z) {
  const fx = clamp((x + HALF) / CELL, 0, N - 1e-4), fz = clamp((z + HALF) / CELL, 0, N - 1e-4), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * W + i;
  const a = height[k], b = height[k + 1], c = height[k + W], d = height[k + W + 1];
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);   // same split as the mesh
}
/** Walkable ground, bridge included. Cheap: called many times a frame by every animal. */
export function ground(x, z) {
  const dx = x - bridge.x, dz = z - bridge.z;
  if (dx * dx + dz * dz < 40) {
    const s = Math.sin(bridge.a), c = Math.cos(bridge.a), along = dx * s + dz * c, side = dx * c - dz * s;
    if (Math.abs(side) < bridge.wid && Math.abs(along) < bridge.len) return Math.max(gridHeight(x, z), bridge.h + 0.45 * (1 - (along / bridge.len) ** 2));
  }
  return gridHeight(x, z);
}
/** Brook and lake surface, or null where dry. */
export function water(x, z) {
  const h = gridHeight(x, z);
  if (h < 0 && x * x + z * z < 9000) return 0;
  if (x > 40 && x < 240 && z < 0 && z > -130) {
    let best = 9, y = null;
    for (const p of brookPts) { const d = Math.abs(p.x - x) + Math.abs(p.z - z); if (d < best) { best = d; y = p.y; } }
    if (y !== null && y > h) return y;
  }
  return null;
}
export const slopeAt = (x, z) => Math.hypot(gridHeight(x + 1, z) - gridHeight(x - 1, z), gridHeight(x, z + 1) - gridHeight(x, z - 1)) / 2;
export const maskAt = (x, z, c) => mask[(clamp(Math.round((z + HALF) / CELL), 0, N) * W + clamp(Math.round((x + HALF) / CELL), 0, N)) * 4 + c] / 255;
/** Walk in from the hills towards the lake until the ground is `h` above the water. */
export function shorePoint(angle, h = 0.3) {
  for (let r = 110; r > 20; r -= 0.5) { const x = Math.cos(angle) * r, z = Math.sin(angle) * r; if (gridHeight(x, z) < h) return { x, z }; }
  return { x: 0, z: 0 };
}

export function generate() {
  for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) height[j * W + i] = raw(i * CELL - HALF, j * CELL - HALF);
  for (const p of Object.values(PLACES)) {
    const h0 = Math.max(1.0, gridHeight(p.x, p.z)); p.h = h0;
    near(p.x, p.z, p.r * 1.9, (k, d) => { height[k] = lerp(h0 + (height[k] - h0) * 0.18, height[k], smooth(p.r * 0.6, p.r * 1.9, d)); });
  }
  const trail = new Float32Array(W * W).fill(99), th = new Float32Array(W * W);
  const lay = (pts, closed, width) => {
    const s = sample(pts, closed), hs = s.map((p) => gridHeight(p.x, p.z)), n = s.length;
    const sm = hs.map((_, i) => { let t = 0, c = 0; for (let k = -9; k <= 9; k++) { const q = closed ? (i + k + n) % n : clamp(i + k, 0, n - 1); t += hs[q]; c++; } return Math.max(0.7, t / c); });
    s.forEach((p, i) => { p.y = sm[i]; near(p.x, p.z, 7, (k, d) => { const dd = d / width; if (dd < trail[k]) { trail[k] = dd; th[k] = sm[i]; } }); });
    return s;
  };
  trailPts.push(...lay(TRAIL, true, 1));
  const spurs = [lay(SPUR, false, 0.85), lay(FOXPATH, false, 0.6), lay(BEARPATH, false, 0.6), lay(STAGPATH, false, 0.6), lay(BUNPATH, false, 0.6)];
  for (let k = 0; k < height.length; k++) if (trail[k] < 90) height[k] = lerp(th[k], height[k], smooth(1.4, 6.5, trail[k]));
  // the brook: monotonic downhill to the lake
  const b = sample(BROOK, false); let y = 1e9;
  for (const p of b) { y = Math.min(y, gridHeight(p.x, p.z) - 0.55); y = Math.max(y, -0.02); p.y = y; brookPts.push(p); }
  for (let i = 0; i < b.length; i++) { let t = 0, c = 0; for (let k = -5; k <= 5; k++) { t += b[clamp(i + k, 0, b.length - 1)].y; c++; } b[i].s = t / c; }
  for (const p of b) p.y = p.s;
  for (let i = 1; i < b.length; i++) b[i].y = Math.min(b[i].y, b[i - 1].y);
  const bd = new Float32Array(W * W).fill(99);
  for (const p of b) near(p.x, p.z, 8, (k, d) => { if (d < bd[k]) { bd[k] = d; th[k] = p.y - 0.5; } });
  for (let k = 0; k < height.length; k++) if (bd[k] < 90) height[k] = Math.min(height[k], lerp(th[k], Math.max(height[k], th[k] + 0.85), smooth(1.3, 4.6, bd[k])));
  // bridge where trail meets brook
  let best = 1e9;
  trailPts.forEach((t, i) => { for (const p of b) { const d = Math.hypot(t.x - p.x, t.z - p.z); if (d < best) { best = d; const q = trailPts[(i + 1) % trailPts.length], o = trailPts[(i - 1 + trailPts.length) % trailPts.length]; Object.assign(bridge, { x: t.x, z: t.z, a: Math.atan2(q.x - o.x, q.z - o.z) }); } } });
  const ends = [-1, 1].map((s) => gridHeight(bridge.x + Math.sin(bridge.a) * bridge.len * s, bridge.z + Math.cos(bridge.a) * bridge.len * s));
  bridge.h = Math.max(...ends) + 0.02;
  for (const s of [-1, 1]) near(bridge.x + Math.sin(bridge.a) * (bridge.len + 0.6) * s, bridge.z + Math.cos(bridge.a) * (bridge.len + 0.6) * s, 3.4, (k, d) => { if (bd[k] > 2.6) height[k] = lerp(bridge.h, height[k], smooth(1.6, 3.4, d)); });

  for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
    const x = i * CELL - HALF, z = j * CELL - HALF, k = j * W + i, h = height[k], r = Math.hypot(x, z), a = Math.atan2(z, x);
    const sl = slopeAt(x, z), n = fbm(x * 0.022 + 40, z * 0.022, 3);
    const P = (p, rr) => 1 - smooth(rr * 0.55, rr, Math.hypot(x - p.x, z - p.z));
    // woods in the north, scattered groves elsewhere, dark pines climbing the valley walls
    let f = smooth(-2.45, -2.0, a) * (1 - smooth(-0.95, -0.5, a)) * smooth(84, 118, r) * 0.95;
    f = Math.max(f, smooth(0.1, 0.34, n) * 0.8 * smooth(72, 90, r), smooth(196, 218, r) * 0.9);
    f *= 1 - P(PLACES.hill, 46) * 0.93;
    for (const [q, rr] of [['camp', 30], ['meadow', 48], ['downs', 46], ['shore', 22], ['woods', 15], ['brook', 19], ['stones', 17], ['foot', 14]]) f *= 1 - P(PLACES[q], rr);
    const t = 1 - smooth(0.9, 2.1, trail[k]);
    const flowers = Math.max(P(PLACES.meadow, 95), P(PLACES.camp, 48) * 0.5, P(PLACES.downs, 60) * 0.5, P(PLACES.hill, 44) * 0.7, 0.32) * (1 - f);
    const grass = (1 - t) * smooth(0.35, 1.0, h) * (1 - smooth(0.75, 1.1, sl)) * (1 - smooth(34, 52, h)) * smooth(1.7, 3, bd[k]) * (1 - 0.72 * f) * (1 - P({ x: PLACES.camp.x, z: PLACES.camp.z }, 6.5) * 0.9);
    mask.set([t * 255, clamp(f) * 255, clamp(flowers) * 255, clamp(grass) * 255], k * 4);
  }
  return { spurs };
}

/** GLSL shared by the ground and the grass, so blades melt into the terrain colour in the distance. */
export const GROUND_GLSL = /* glsl */`
uniform sampler2D uNoise; uniform sampler2D uMask;
vec4 groundMask(vec2 p){ return texture2D(uMask, (p + ${HALF.toFixed(1)}) / ${CELL.toFixed(4)} / ${W.toFixed(1)} + ${(0.5 / W).toFixed(6)}); }
vec3 grassTone(vec2 p, vec4 m){
  float a = texture2D(uNoise, p * 0.0065).r, b = texture2D(uNoise, p * 0.031).g;
  vec3 c = mix(vec3(0.070,0.155,0.022), vec3(0.185,0.265,0.040), smoothstep(0.32,0.72, a*0.65 + b*0.35));
  c = mix(c, vec3(0.27,0.27,0.060), smoothstep(0.58,0.78,b) * 0.45 * (0.35 + m.b));
  return mix(c, c * vec3(0.52,0.66,0.62), m.g * 0.8);
}`;

export function buildTerrain(noise) {
  const pos = new Float32Array(W * W * 3), nrm = new Float32Array(W * W * 3), n = new THREE.Vector3();
  for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
    const k = j * W + i, at = (a, b) => height[clamp(b, 0, N) * W + clamp(a, 0, N)];
    pos.set([i * CELL - HALF, height[k], j * CELL - HALF], k * 3);
    n.set(at(i - 1, j) - at(i + 1, j), 2 * CELL, at(i, j - 1) - at(i, j + 1)).normalize(); nrm.set([n.x, n.y, n.z], k * 3);
  }
  const maskTex = new THREE.DataTexture(mask, W, W, THREE.RGBAFormat); maskTex.minFilter = maskTex.magFilter = THREE.LinearFilter; maskTex.needsUpdate = true;
  const heightTex = new THREE.DataTexture(height, W, W, THREE.RedFormat, THREE.FloatType); heightTex.needsUpdate = true;
  const uniforms = { uNoise: { value: noise }, uMask: { value: maskTex }, uHeight: { value: heightTex }, uTime: { value: 0 } };

  const mat = new THREE.MeshStandardMaterial({ roughness: 0.96, metalness: 0 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position; vNw = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; varying vec3 vNw; float gRough;\n${GROUND_GLSL}`)
      .replace('#include <map_fragment>', /* glsl */`
        vec4 m = groundMask(vW.xz);
        vec4 nA = texture2D(uNoise, vW.xz * 0.021), nB = texture2D(uNoise, vW.xz * 0.17), nC = texture2D(uNoise, vW.xz * 0.61);
        float slope = 1.0 - normalize(vNw).y, wob = (nB.r - 0.5) + (nC.g - 0.5) * 0.6;
        vec3 c = grassTone(vW.xz, m) * (0.78 + 0.5 * nC.b);
        vec3 litter = mix(vec3(0.105,0.062,0.026), vec3(0.20,0.115,0.040), nC.r) * (0.75 + nB.b * 0.6);
        c = mix(c, litter, smoothstep(0.42, 0.85, m.g + wob * 0.9) * 0.8);
        vec3 sand = mix(vec3(0.36,0.27,0.15), vec3(0.50,0.40,0.24), nC.g);
        c = mix(c, sand, 1.0 - smoothstep(0.35, 1.0, vW.y + wob * 0.7));
        c = mix(c, sand * vec3(0.36,0.40,0.36), 1.0 - smoothstep(-0.5, 0.12, vW.y));
        vec3 dirt = mix(vec3(0.215,0.135,0.068), vec3(0.36,0.25,0.135), nB.g * 0.6 + nC.b * 0.4);
        dirt = mix(dirt, vec3(0.42,0.36,0.27), smoothstep(0.66, 0.74, nC.r) * 0.7);
        c = mix(c, dirt, smoothstep(0.34, 0.62, m.r + wob * 0.55));
        float strata = nA.b * 0.55 + texture2D(uNoise, vec2(vW.y * 0.035 + nA.r * 0.5, (vW.x + vW.z) * 0.02)).b * 0.45;
        vec3 rock = mix(vec3(0.13,0.125,0.12), vec3(0.34,0.31,0.27), strata * 0.7 + nC.b * 0.3);
        rock = mix(rock, vec3(0.12,0.15,0.05), smoothstep(0.5, 0.7, nB.a) * 0.45);
        c = mix(c, rock, smoothstep(0.20, 0.36, slope + wob * 0.16));
        c = mix(c, vec3(0.80,0.85,0.92), smoothstep(50.0, 66.0, vW.y + wob * 14.0) * (1.0 - smoothstep(0.42, 0.62, slope)));
        diffuseColor.rgb = c;`)
      .replace('#include <normal_fragment_maps>', /* glsl */`
        vec2 e = vec2(1.0/256.0, 0.0), q = vW.xz * 0.33; float fade = exp(-length(vViewPosition) * 0.035);
        float g0 = texture2D(uNoise, q).b, gx = texture2D(uNoise, q + e.xy).b - g0, gz = texture2D(uNoise, q + e.yx).b - g0;
        vec3 nn = normalize(normalize(vNw) - vec3(gx, 0.0, gz) * 3.2 * fade);
        normal = normalize((viewMatrix * vec4(nn, 0.0)).xyz);`);
  };
  const group = new THREE.Group(); group.name = 'terrain';
  const pa = new THREE.BufferAttribute(pos, 3), na = new THREE.BufferAttribute(nrm, 3), C = 8, S = N / C;
  for (let cj = 0; cj < C; cj++) for (let ci = 0; ci < C; ci++) {
    const idx = []; const box = new THREE.Box3(), v = new THREE.Vector3();
    for (let j = cj * S; j < (cj + 1) * S; j++) for (let i = ci * S; i < (ci + 1) * S; i++) { const k = j * W + i; idx.push(k, k + W, k + 1, k + 1, k + W, k + W + 1); box.expandByPoint(v.fromArray(pos, k * 3)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setIndex(idx);
    box.expandByScalar(CELL); g.boundingBox = box; g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const mesh = new THREE.Mesh(g, mat); mesh.receiveShadow = true; group.add(mesh);
  }
  // far ridges so the valley sits inside a bigger world
  const R = 5, A = 260, fp = [], fi = [], fc = [];
  for (let r = 0; r <= R; r++) for (let a = 0; a <= A; a++) {
    const t = a / A * Math.PI * 2, rad = 285 + r * 95, x = Math.cos(t) * rad, z = Math.sin(t) * rad;
    const west = 1 - 0.6 * smooth(-0.45, -0.95, Math.cos(t)), h = r === 0 ? 4 : west * ((16 + r * 21) * (0.35 + 1.15 * Math.max(0, 1 - Math.abs(fbm(Math.cos(t) * 4.5 + r, Math.sin(t) * 4.5 + r * 2, 4) * 2.8))) + 9 * noise2(a * 0.9, r * 1.7));
    fp.push(x, h, z); const sn = smooth(70, 105, h + 14 * noise2(a, r * 3)); fc.push(lerp(0.07, 0.62, sn), lerp(0.11, 0.7, sn), lerp(0.09, 0.8, sn));
    if (r < R && a < A) { const k = r * (A + 1) + a; fi.push(k, k + 1, k + A + 1, k + 1, k + A + 2, k + A + 1); }
  }
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)); fg.setAttribute('color', new THREE.Float32BufferAttribute(fc, 3)); fg.setIndex(fi); fg.computeVertexNormals();
  group.add(new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, flatShading: true })));
  return { group, uniforms };
}
