// Grows our forest once, offline, with ez-tree (MIT) and saves compact geometry + 512px WebP textures.
// Per variant: LOD0 (near) and LOD1 (far, same silhouette: fewer but bigger leaves, no twigs).
// Leaf normals are bent outwards from the crown and crown occlusion is baked into COLOR_0.
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { quantize, dedup, prune } from '@gltf-transform/functions';
const img = () => ({ addEventListener() {}, removeEventListener() {}, set src(_) {}, style: {} });
globalThis.document = { createElementNS: img, createElement: img };
const { Tree } = await import('@dgreenheck/ez-tree');
const root = path.join(import.meta.dirname, '..'), out = `${root}/assets/trees`, lib = path.join(import.meta.dirname, 'node_modules/@dgreenheck/ez-tree/src/lib');
fs.mkdirSync(out, { recursive: true });

const set = (o, p) => { for (const [k, v] of Object.entries(p)) { const ks = k.split('.'); let t = o; while (ks.length > 1) t = t[ks.shift()]; t[ks[0]] = v; } };
// height in metres, overrides on the preset
const V = {
  oak_a: ['Oak Medium', 11, { 'branch.children.0': 7, 'branch.children.1': 4, 'branch.children.2': 2, 'branch.sections.0': 6, 'branch.sections.1': 4, 'branch.sections.2': 2, 'leaves.count': 9, 'leaves.size': 4.4 }],
  oak_b: ['Oak Medium', 9, { seed: 4021, 'branch.children.0': 7, 'branch.children.1': 4, 'branch.children.2': 2, 'branch.sections.0': 6, 'branch.sections.1': 4, 'branch.sections.2': 2, 'branch.angle.1': 66, 'branch.length.0': 30, 'leaves.count': 9, 'leaves.size': 4.4 }],
  pine_a: ['Pine Medium', 16, { 'branch.children.0': 64, 'branch.start.1': 0.34, 'branch.sections.0': 6, 'branch.sections.1': 3, 'branch.segments.1': 3, 'leaves.count': 15, 'leaves.size': 2.6 }],
  pine_b: ['Pine Medium', 11, { seed: 777, 'branch.children.0': 52, 'branch.length.0': 40, 'branch.start.1': 0.2, 'branch.sections.0': 6, 'branch.sections.1': 3, 'branch.segments.1': 3, 'leaves.count': 15, 'leaves.size': 2.7 }],
  birch: ['Aspen Medium', 12, { 'branch.children.0': 11, 'branch.sections.0': 7, 'branch.sections.1': 4, 'branch.sections.2': 3, 'branch.segments.1': 4, 'branch.segments.2': 3, 'branch.start.1': 0.42, 'leaves.count': 12, 'leaves.size': 3.3 }],
  bush: ['Bush 1', 1.7, { 'branch.children.0': 7, 'branch.children.1': 3, 'branch.children.2': 1, 'branch.sections.1': 3, 'branch.sections.2': 2, 'branch.sections.3': 2, 'branch.segments.0': 3, 'branch.segments.1': 3, 'branch.segments.2': 3, 'leaves.count': 7, 'leaves.size': 3.4 }],
};
const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene();
const add = (name, a) => {
  const acc = (type, arr) => doc.createAccessor().setType(type).setArray(arr).setBuffer(buf);
  const p = doc.createPrimitive().setIndices(acc('SCALAR', new Uint32Array(a.idx)))
    .setAttribute('POSITION', acc('VEC3', new Float32Array(a.pos))).setAttribute('NORMAL', acc('VEC3', new Float32Array(a.nrm))).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(a.uv)));
  if (a.col) p.setAttribute('COLOR_0', acc('VEC3', new Float32Array(a.col)));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(p)));
};
const arr = (g, n) => Array.from(g.attributes[n].array);

for (const [name, [preset, H, over]] of Object.entries(V)) {
  const t = new Tree();
  t.loadPreset(preset); set(t.options, over); t.generate();
  const o = t.options.branch, bg = t.branchesMesh.geometry, lg = t.leavesMesh.geometry;
  lg.computeBoundingBox(); const bb = lg.boundingBox, s = H / bb.max.y;
  // branches
  const bpos = arr(bg, 'position').map((v) => v * s), bn = arr(bg, 'normal'), buv = arr(bg, 'uv'), bi = Array.from(bg.index.array);
  add(`${name}_0_bark`, { pos: bpos, nrm: bn, uv: buv, idx: bi });
  const keep = (o.sections[0] * o.segments[0] + (name.startsWith('pine') ? 0 : o.children[0] * o.sections[1] * o.segments[1])) * 6;
  const maxV = Math.max(...bi.slice(0, keep)) + 1;
  add(`${name}_1_bark`, { pos: bpos.slice(0, maxV * 3), nrm: bn.slice(0, maxV * 3), uv: buv.slice(0, maxV * 2), idx: bi.slice(0, keep) });
  // leaves: quads of 4 vertices, two crossed quads per leaf
  const lp = arr(lg, 'position').map((v) => v * s), luv = arr(lg, 'uv'), nV = lp.length / 3;
  const cx = (bb.min.x + bb.max.x) / 2 * s, cz = (bb.min.z + bb.max.z) / 2 * s, y0 = bb.min.y * s, y1 = bb.max.y * s, cy = y0 + (y1 - y0) * 0.35;
  const rx = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) / 2 * s, ry = (y1 - y0) * 0.65;
  const shade = (pos) => {
    const nrm = [], col = [], pine = name.startsWith('pine');
    for (let i = 0; i < pos.length; i += 3) {
      let x = pos[i] - cx, y = pos[i + 1] - cy, z = pos[i + 2] - cz;
      // conifers: occlusion by distance from the trunk at that height
      const coneR = Math.max(0.25, rx * (1 - (pos[i + 1] - y0) / (y1 - y0)) * 0.9);
      const d = pine ? Math.min(1, Math.hypot(x, z) / coneR) : Math.min(1, Math.hypot(x / rx, y / ry, z / rx));
      const ao = 0.55 + 0.45 * d ** 1.4; col.push(ao, ao, ao);
      if (pine) y = Math.hypot(x, z) * 0.7 + 0.15; else y = y * 0.9 + rx * 0.25;
      const l = Math.hypot(x, y, z) || 1; nrm.push(x / l, y / l, z / l);
    }
    return { nrm, col };
  };
  add(`${name}_0_leaf`, { pos: lp, uv: luv, idx: Array.from(lg.index.array), ...shade(lp) });
  const step = name === 'bush' ? 3 : 4, grow = Math.sqrt(step) * 0.92, p1 = [], u1 = [], i1 = [];
  for (let leaf = 0, k = 0; leaf * 8 < nV; leaf += step, k++) {
    const q = leaf * 8 + (k % 2) * 4; if (q + 4 > nV) break;   // alternate which of the two crossed quads survives
    const c = [0, 1, 2].map((a) => (lp[q * 3 + a] + lp[q * 3 + 3 + a] + lp[q * 3 + 6 + a] + lp[q * 3 + 9 + a]) / 4), b = p1.length / 3;
    for (let v = 0; v < 4; v++) { for (let a = 0; a < 3; a++) p1.push(c[a] + (lp[(q + v) * 3 + a] - c[a]) * grow); u1.push(luv[(q + v) * 2], luv[(q + v) * 2 + 1]); }
    i1.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  add(`${name}_1_leaf`, { pos: p1, uv: u1, idx: i1, ...shade(p1) });
  console.log(name, 'lod0 tris', (bi.length + lg.index.count) / 3, 'lod1 tris', (keep + i1.length) / 3, 'radius', rx.toFixed(1));
}
await doc.transform(dedup(), quantize({ quantizePosition: 14 }), prune());
await new NodeIO().registerExtensions(ALL_EXTENSIONS).write(`${out}/trees.glb`, doc);
for (const l of ['oak', 'pine', 'aspen', 'ash']) await sharp(`${lib}/assets/leaves/${l}_color.png`).resize(512).webp({ quality: 84, alphaQuality: 90 }).toFile(`${out}/leaf_${l}.webp`);
for (const b of ['oak', 'pine', 'birch']) { await sharp(`${lib}/assets/bark/${b}_color_1k.jpg`).resize(512).webp({ quality: 80 }).toFile(`${out}/bark_${b}.webp`); await sharp(`${lib}/assets/bark/${b}_normal_1k.jpg`).resize(512).webp({ quality: 82 }).toFile(`${out}/bark_${b}_n.webp`); }
for (const f of fs.readdirSync(out)) console.log(f, (fs.statSync(`${out}/${f}`).size / 1024) | 0, 'KB');
