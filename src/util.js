import * as THREE from 'three';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Frame-rate independent easing factor. */
export const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
export const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const turnTo = (a, b, max) => a + clamp(wrapAngle(b - a), -max, max);
export const dist2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const headingTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
export const pick = (arr) => arr[(Math.random() * arr.length) | 0];
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// --- gradient noise ---------------------------------------------------------------------------
const P = new Uint8Array(512), r0 = rng(20261225), base = [...Array(256).keys()];
for (let i = 255; i > 0; i--) { const j = (r0() * (i + 1)) | 0; [base[i], base[j]] = [base[j], base[i]]; }
for (let i = 0; i < 512; i++) P[i] = base[i & 255];
const GX = [], GY = []; for (let i = 0; i < 16; i++) { GX.push(Math.cos(i * Math.PI / 8)); GY.push(Math.sin(i * Math.PI / 8)); }
export function noise2(x, y, wrap = 256) {
  const xf = Math.floor(x), yf = Math.floor(y), u = x - xf, v = y - yf;
  const m = (n) => ((n % wrap) + wrap) % wrap & 255;
  const X = m(xf), Y = m(yf), X1 = m(xf + 1), Y1 = m(yf + 1);
  const g = (h, a, b) => GX[h & 15] * a + GY[h & 15] * b;
  const fu = u * u * u * (u * (u * 6 - 15) + 10), fv = v * v * v * (v * (v * 6 - 15) + 10);
  return 1.45 * lerp(lerp(g(P[P[X] + Y], u, v), g(P[P[X1] + Y], u - 1, v), fu), lerp(g(P[P[X] + Y1], u, v - 1), g(P[P[X1] + Y1], u - 1, v - 1), fu), fv);
}
export function fbm(x, y, oct = 4, wrap = 256) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * noise2(x * f + i * 17, y * f + i * 31, wrap * f > 256 ? 256 : wrap * f); a *= 0.5; f *= 2; }
  return s;
}

/** Tileable RGBA noise used by the sky, terrain, grass and water shaders. */
export function makeNoiseTexture(n = 256) {
  const d = new Uint8Array(n * n * 4), per = [4, 8, 16, 32];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let c = 0; c < 4; c++) {
    const p = per[c]; let s = 0, a = 0.5, f = p;
    for (let o = 0; o < 4 && f <= 128; o++) { s += a * noise2(x / n * f, y / n * f, f); a *= 0.5; f *= 2; }
    d[(y * n + x) * 4 + c] = clamp(s * 0.62 + 0.5) * 255;
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

export function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
