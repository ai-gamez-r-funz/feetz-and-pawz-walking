// Forest and undergrowth. Trees were grown with ez-tree (tools/build-trees.mjs); here they are planted,
// instanced, sorted into near/far LODs around the walker and swayed by the wind.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HALF, gridHeight, slopeAt, maskAt, bridge, brookPts, trailPts, PLACES } from './terrain.js';
import { rng, noise2, dist2 } from './util.js';

const KINDS = { oak_a: ['oak', 'oak', 0xb9d08a, 0.3], oak_b: ['oak', 'oak', 0xd2cf7c, 0.32], pine_a: ['pine', 'pine', 0x9fc09a, 0.3], pine_b: ['pine', 'pine', 0xa9c993, 0.25], birch: ['birch', 'aspen', 0xe2dc7e, 0.2], bush: ['oak', 'ash', 0xb4cf86, 0.5] };
const uTime = { value: 0 };
export const colliders = [];            // {x,z,r}
const grid = new Map(), key = (x, z) => ((x / 8) | 0) * 4096 + ((z / 8) | 0);
export function addCollider(x, z, r) { const c = { x, z, r }; colliders.push(c); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const k = key(x + HALF + i * 8, z + HALF + j * 8); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(c); } }
export function collide(p, r) { for (const c of grid.get(key(p.x + HALF, p.z + HALF)) || []) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = c.r + r; if (d < m && d > 1e-4) { p.x = c.x + dx / d * m; p.z = c.z + dz / d * m; } } }

function windy(mat, amt, leafy) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uTime = uTime;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 wO = instanceMatrix[3].xyz; float wP = dot(wO.xz, vec2(0.13, 0.09)), wH = position.y * position.y * 0.0016 * ${amt.toFixed(2)};
        transformed.x += sin(uTime * 0.9 + wP) * wH + ${leafy ? 'sin(uTime * 2.7 + position.x * 2.1 + position.y * 1.3 + wP) * 0.035' : '0.0'};
        transformed.z += cos(uTime * 0.7 + wP * 1.3) * wH + ${leafy ? 'cos(uTime * 2.3 + position.z * 2.4 + wP) * 0.035' : '0.0'};
      #endif`);
    if (leafy) s.fragmentShader = s.fragmentShader
      // leaves keep their cover in the distance, always face the light softly, and glow a little when backlit
      .replace('#include <alphatest_fragment>', 'diffuseColor.a *= 1.0 + max(0.0, log2(max(length(dFdx(vMapUv)), length(dFdy(vMapUv))) * 512.0)) * 0.28;\n#include <alphatest_fragment>')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <opaque_fragment>', `#if NUM_DIR_LIGHTS > 0
        outgoingLight += diffuseColor.rgb * directionalLights[0].color * pow(max(dot(normalize(-vViewPosition), directionalLights[0].direction), 0.0), 3.0) * 0.22;
      #endif
      #include <opaque_fragment>`);
  };
  return mat;
}

export async function buildVegetation(base, quality, spurs = []) {
  const group = new THREE.Group(); group.name = 'vegetation';
  const tl = new THREE.TextureLoader(), T = `${base}assets/trees/`;
  const tex = async (f, srgb = true) => { const t = await tl.loadAsync(T + f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = !f.startsWith('leaf') ? false : true; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const [glb, ...tx] = await Promise.all([new GLTFLoader().loadAsync(T + 'trees.glb'), ...['bark_oak', 'bark_pine', 'bark_birch', 'leaf_oak', 'leaf_pine', 'leaf_aspen', 'leaf_ash'].map((f) => tex(f + '.webp')), ...['bark_oak_n', 'bark_pine_n', 'bark_birch_n'].map((f) => tex(f + '.webp', false))]);
  const map = { bark_oak: tx[0], bark_pine: tx[1], bark_birch: tx[2], leaf_oak: tx[3], leaf_pine: tx[4], leaf_aspen: tx[5], leaf_ash: tx[6], n_oak: tx[7], n_pine: tx[8], n_birch: tx[9] };
  const geo = {}; glb.scene.updateMatrixWorld(true); glb.scene.traverse((o) => { if (o.isMesh) { const g = o.geometry; dequantize(g, o.matrixWorld); geo[o.name] = g; } });

  // planting
  const R = rng(77), plants = {}; for (const k in KINDS) plants[k] = [];
  const paths = trailPts.concat(...spurs), keep = Object.values(PLACES);
  const clear = (x, z) => !paths.some((t) => Math.abs(t.x - x) < 4.6 && Math.abs(t.z - z) < 4.6) && !keep.some((q) => dist2(q, { x, z }) < q.r * 1.15) && maskAt(x, z, 0) < 0.08 && gridHeight(x, z) > 0.75 && !brookPts.some((b) => Math.abs(b.x - x) + Math.abs(b.z - z) < 5.2) && dist2(bridge, { x, z }) > 9;
  const STEP = 5.2;
  for (let gz = -HALF + 6; gz < HALF - 6; gz += STEP) for (let gx = -HALF + 6; gx < HALF - 6; gx += STEP) {
    const x = gx + (R() - 0.5) * STEP * 0.9, z = gz + (R() - 0.5) * STEP * 0.9, f = maskAt(x, z, 1), roll = R(), s0 = R(), rad = Math.hypot(x, z);
    if (rad > 250 || !clear(x, z) || slopeAt(x, z) > 1.05 || gridHeight(x, z) > 44) continue;
    if (rad > 222 && R() < 0.5) continue;
    if (roll < f * quality.trees) {
      const t = noise2(x * 0.018 + 5, z * 0.018) + (z < -100 ? 0.12 : -0.08) + (rad > 200 ? 0.6 : 0);
      const kind = t > 0.1 ? (s0 < 0.55 ? 'pine_a' : 'pine_b') : t > -0.22 ? (s0 < 0.6 ? 'oak_a' : 'oak_b') : 'birch';
      add(kind, x, z, 0.72 + s0 * 0.6);
    } else if (roll > 1 - (0.05 + f * 0.13) && rad < 205) add('bush', x, z, 0.55 + s0 * 0.75);
  }
  function add(kind, x, z, s) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, gridHeight(x, z) - 0.12, z), new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.07, R() * 6.283, (R() - 0.5) * 0.07)), new THREE.Vector3(s, s * (0.92 + R() * 0.2), s));
    const v = 0.82 + R() * 0.32; plants[kind].push({ x, z, s, y: gridHeight(x, z), m, c: new THREE.Color(v * (0.95 + R() * 0.16), v, v * (0.85 + R() * 0.2)) });
    if (kind !== 'bush') addCollider(x, z, KINDS[kind][3] * s);
  }
  const oldOak = { x: -52, z: 118 }; add('oak_a', oldOak.x, oldOak.z, 1.75);

  const sets = [];
  for (const [kind, [bark, leaf, tint]] of Object.entries(KINDS)) {
    const list = plants[kind]; if (!list.length) continue;
    const mBark = windy(new THREE.MeshStandardMaterial({ map: map['bark_' + bark], normalMap: map['n_' + bark], roughness: 0.95 }), 1, false);
    const mLeaf = windy(new THREE.MeshStandardMaterial({ map: map['leaf_' + leaf], color: tint, vertexColors: true, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.85 }), 1, true);
    const depth = windy(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: map['leaf_' + leaf], alphaTest: 0.42, side: THREE.DoubleSide }), 1, false);
    const lods = [0, 1].map((l) => ['bark', 'leaf'].map((p) => {
      const im = new THREE.InstancedMesh(geo[`${kind}_${l}_${p}`], p === 'bark' ? mBark : mLeaf, list.length);
      im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3); im.frustumCulled = false; im.count = 0;
      im.castShadow = l === 0; im.receiveShadow = l === 0; if (p === 'leaf') im.customDepthMaterial = depth;
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.instanceColor.setUsage(THREE.DynamicDrawUsage); group.add(im); return im;
    }));
    sets.push({ list, lods, bush: kind === 'bush' });
  }
  const last = new THREE.Vector3(1e9, 0, 0), dir = new THREE.Vector3(), lastDir = new THREE.Vector3();
  const update = (dt, camera, force) => {
    uTime.value += dt;
    camera.getWorldDirection(dir);
    if (!force && last.distanceTo(camera.position) < 1.5 && dir.dot(lastDir) > 0.985) return;
    last.copy(camera.position); lastDir.copy(dir);
    const cp = camera.position, dl = Math.hypot(dir.x, dir.z) || 1, dx = dir.x / dl, dz = dir.z / dl;
    const flat = Math.abs(dir.y) < 0.75, half = Math.cos(Math.min(1.5, Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect) + 0.25));
    for (const s of sets) {
      const n = [0, 0], near = s.bush ? quality.lod * 0.6 : quality.lod, far = s.bush ? quality.lod * 3 : 1e9;
      for (const p of s.list) {
        const x = p.x - cp.x, z = p.z - cp.z, d = Math.hypot(x, z); if (d > far) continue;
        const l = d < near * Math.sqrt(p.s) ? 0 : 1;
        if (l === 1 && flat && d > 12 && (x * dx + z * dz) / d < half) continue;     // behind us
        const i = n[l]++; for (const im of s.lods[l]) { p.m.toArray(im.instanceMatrix.array, i * 16); p.c.toArray(im.instanceColor.array, i * 3); }
      }
      s.lods.forEach((ims, l) => ims.forEach((im) => { im.count = n[l]; im.visible = n[l] > 0; im.instanceMatrix.clearUpdateRanges(); im.instanceMatrix.addUpdateRange(0, n[l] * 16); im.instanceColor.clearUpdateRanges(); im.instanceColor.addUpdateRange(0, n[l] * 3); im.instanceMatrix.needsUpdate = im.instanceColor.needsUpdate = true; }));
    }
  };
  return { group, update, plants, geo, map, oldOak, windy };
}

function dequantize(g, m) {
  const p = g.attributes.position, out = new Float32Array(p.count * 3), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m).toArray(out, i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(out, 3)); g.computeBoundingSphere();
}
