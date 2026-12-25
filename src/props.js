// Hand-built landmarks: camp, signposts, bridge, standing stones, Foot Rock, berries, mushrooms, reeds...
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { PLACES, bridge, gridHeight, shorePoint, trailPts, maskAt, brookPts, slopeAt } from './terrain.js';
import { addCollider } from './vegetation.js';
import { rng, noise2, canvasTexture, V3, dist2 } from './util.js';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, ...o });
const M = { wood: std(0x7a5232), plank: std(0x9a7148), dark: std(0x4a3222), cream: std(0xe9dcbc, { side: THREE.DoubleSide }), canvas: std(0xc9b483, { side: THREE.DoubleSide }), red: std(0xb8402c), berry: std(0x3b4fae, { roughness: 0.35 }), brass: std(0xd6a23c, { metalness: 0.6, roughness: 0.35 }), char: std(0x201a17), white: std(0xf2ead8), sock: std(0xd4482f), sockb: std(0xf3e6c4), leaf: std(0x4f7a2c, { side: THREE.DoubleSide }), reed: std(0x7d8f45, { side: THREE.DoubleSide }), cat: std(0x5f3b20) };
const mesh = (g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; return o; };
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, s = 8) => new THREE.CylinderGeometry(a, b, h, s), sph = (r, a = 12, b = 8) => new THREE.SphereGeometry(r, a, b);
const at = (g, x, z, ry = 0, dy = 0) => { g.position.set(x, gridHeight(x, z) + dy, z); g.rotation.y = ry; return g; };

function rockGeo(seed, detail = 3, flat = 0.75) {
  const ico = new THREE.IcosahedronGeometry(1, detail); ico.deleteAttribute('uv'); ico.deleteAttribute('normal'); const g = mergeVertices(ico, 1e-3), p = g.attributes.position, c = [], v = V3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); const n = noise2(v.x * 1.3 + seed, v.y * 1.3 + v.z * 1.1) * 0.34 + noise2(v.x * 3 + seed, v.z * 3 + v.y * 2) * 0.12;
    v.multiplyScalar(1 + n); v.y *= flat; p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  for (let i = 0; i < p.count; i++) { const up = g.attributes.normal.getY(i), moss = up > 0.45 ? Math.min(1, (up - 0.45) * 2.2) * (0.5 + 0.6 * noise2(p.getX(i) * 4, p.getZ(i) * 4 + seed)) : 0, s = 0.75 + 0.35 * noise2(p.getX(i) * 5, p.getY(i) * 5 + seed); c.push(0.27 * s * (1 - moss) + 0.12 * moss, 0.25 * s * (1 - moss) + 0.17 * moss, 0.225 * s * (1 - moss) + 0.045 * moss); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g;
}
const rockMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });

function sign(lines) {      // [{text, to}]
  const g = new THREE.Group(); g.add(mesh(cyl(0.06, 0.08, 2.1), M.wood, 0, 0.95, 0));
  lines.forEach(({ text, ang }, i) => {
    const t = canvasTexture(512, 112, (c, w, h) => { c.fillStyle = '#a97c4e'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(70,42,20,.35)'; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(0, 10 + k * 16); c.bezierCurveTo(150, k * 16, 350, 24 + k * 15, w, 8 + k * 16); c.stroke(); } c.fillStyle = '#3a2414'; c.font = '600 54px Grandstander, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2 - 12, h / 2 + 4, w - 70); });
    const s = new THREE.Shape(); s.moveTo(-0.1, -0.14); s.lineTo(1.05, -0.14); s.lineTo(1.25, 0); s.lineTo(1.05, 0.14); s.lineTo(-0.1, 0.14); s.closePath();
    const eg = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), uv = eg.attributes.uv, p = eg.attributes.position; for (let k = 0; k < uv.count; k++) uv.setXY(k, p.getZ(k) > 0.02 ? (p.getX(k) + 0.1) / 1.35 : 1 - (p.getX(k) + 0.1) / 1.35, (p.getY(k) + 0.14) / 0.28);
    const b = mesh(eg, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), 0, 1.82 - i * 0.34, 0); b.rotation.y = ang - Math.PI / 2; g.add(b);
  });
  return g;
}
export function makeStick(seed = 1) {
  const R = rng(seed), pts = []; for (let i = 0; i <= 5; i++) pts.push(V3((R() - 0.5) * 0.05, (i / 5 - 0.5) * 0.68, (R() - 0.5) * 0.05));
  const g = new THREE.Group(); g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.024, 6), M.wood), mesh(cyl(0.008, 0.015, 0.17, 5), M.wood, 0.06, 0.12, 0, 0, 0, -0.8), mesh(sph(0.03, 5, 4), M.leaf, 0.12, 0.17, 0)); g.children[2].scale.set(1.4, 0.4, 0.9); return g;
}

export function buildProps(veg) {
  const group = new THREE.Group(); group.name = 'props'; const R = rng(404), P = PLACES, out = { group, anim: [], berries: [] };
  const inst = (geo, mat, items, layer = 0, cast = true) => { const m = new THREE.InstancedMesh(geo, mat, items.length), o = new THREE.Object3D(); items.forEach((q, i) => { o.position.set(q.x, q.y ?? gridHeight(q.x, q.z), q.z); o.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); q.sv ? o.scale.copy(q.sv) : o.scale.setScalar(q.s || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (q.c) m.setColorAt(i, q.c); }); m.castShadow = cast; m.receiveShadow = true; m.layers.set(layer); m.computeBoundingSphere(); group.add(m); return m; };

  // --- camp ------------------------------------------------------------------------------------
  const camp = P.camp;
  { const t = new THREE.Group(), w = 1.7, h = 2.1, d = 3.0;
    const roof = new THREE.BufferGeometry(); roof.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, -d / 2, 0, h, -d / 2, 0, h, d / 2, -w, 0, d / 2, w, 0, -d / 2, w, 0, d / 2, 0, h, d / 2, 0, h, -d / 2, -w, 0, -d / 2, w, 0, -d / 2, 0, h, -d / 2], 3)); roof.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10]); roof.computeVertexNormals(); t.add(mesh(roof, M.canvas));
    const flap = new THREE.BufferGeometry(); flap.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, d / 2, 0, h, d / 2, -w * 0.72, 0, d / 2 + 0.75, w, 0, d / 2, w * 0.72, 0, d / 2 + 0.75, 0, h, d / 2], 3)); flap.computeVertexNormals(); t.add(mesh(flap, M.cream));
    for (const s of [-1, 1]) t.add(mesh(cyl(0.04, 0.04, h + 0.25), M.wood, 0, h / 2, s * (d / 2 - 0.02))); t.add(mesh(cyl(0.035, 0.035, d + 0.3), M.wood, 0, h, 0, Math.PI / 2));
    t.add(mesh(box(1.4, 0.14, 2.2), M.red, 0, 0.08, -0.1)); group.add(at(t, camp.x + 6.5, camp.z + 5, -2.5)); addCollider(camp.x + 6.5, camp.z + 5, 1.8);
    const fire = new THREE.Group(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; fire.add(mesh(rockGeo(i, 1), rockMat, Math.cos(a) * 0.58, 0.06, Math.sin(a) * 0.58)); fire.children[i].scale.setScalar(0.15 + R() * 0.05); } for (let i = 0; i < 5; i++) fire.add(mesh(cyl(0.05, 0.06, 0.8), M.char, 0, 0.16, 0, 1.2, i * 1.256, 0));
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.95, 12, 6, true).translate(0, 0.5, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: 'uniform float t; varying float h; void main(){ vec3 p = position; h = p.y; p.x += sin(t*9.0 + p.y*7.0)*0.07*p.y; p.z += cos(t*7.0 + p.y*8.0)*0.07*p.y; p.y *= 0.85 + 0.2*sin(t*11.0+p.x*5.0); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }', fragmentShader: 'varying float h; void main(){ vec3 c = mix(vec3(2.6,1.1,0.2), vec3(1.6,0.25,0.03), h); gl_FragColor = vec4(c * smoothstep(1.0,0.15,h), 1.0); }' }));
    const light = new THREE.PointLight(0xff9040, 0, 16, 1.7); light.position.y = 1.0; fire.add(flame, light); group.add(at(fire, camp.x - 1.5, camp.z + 2.5)); addCollider(camp.x - 1.5, camp.z + 2.5, 0.65); out.fire = V3(camp.x - 1.5, gridHeight(camp.x - 1.5, camp.z + 2.5), camp.z + 2.5);
    out.anim.push((dt, tm, night) => { flame.material.uniforms.t.value = tm; light.intensity = (3 + 22 * night) * (0.85 + 0.15 * Math.sin(tm * 13) * Math.sin(tm * 7.3)); });
    for (const [a, r] of [[0.6, 2.2], [2.6, 2.3]]) { const x = out.fire.x + Math.cos(a) * r, z = out.fire.z + Math.sin(a) * r; group.add(at(mesh(cyl(0.24, 0.26, 1.7, 10), M.dark, 0, 0, 0, 0, 0, Math.PI / 2), x, z, a + 0.4, 0.2)); addCollider(x, z, 0.5); }
    const table = new THREE.Group(); table.add(mesh(box(1.5, 0.06, 0.8), M.plank, 0, 0.78, 0)); for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) table.add(mesh(cyl(0.03, 0.03, 0.78), M.wood, x * 0.66, 0.39, z * 0.32));
    const map = canvasTexture(256, 160, (c, w2, h2) => { c.fillStyle = '#ead9ac'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#86b0b4'; c.beginPath(); c.ellipse(130, 82, 38, 27, 0.2, 0, 7); c.fill(); c.setLineDash([7, 5]); c.lineWidth = 3; c.strokeStyle = '#a0482c'; c.beginPath(); c.ellipse(130, 80, 88, 58, 0, 0, 7); c.stroke(); c.fillStyle = '#5d7a3a'; for (let i = 0; i < 22; i++) { c.beginPath(); c.moveTo(80 + i * 5, 14 + (i % 3) * 6); c.lineTo(76 + i * 5, 24 + (i % 3) * 6); c.lineTo(84 + i * 5, 24 + (i % 3) * 6); c.fill(); } });
    table.add(mesh(new THREE.PlaneGeometry(0.85, 0.53), new THREE.MeshStandardMaterial({ map, roughness: 1 }), -0.2, 0.815, 0, -Math.PI / 2, 0, 0.12), mesh(cyl(0.055, 0.045, 0.11, 12), M.white, 0.45, 0.86, 0.12), mesh(cyl(0.05, 0.05, 0.2, 10), M.brass, 0.5, 0.86, -0.2, 0, 0, 1.4)); group.add(at(table, camp.x - 5.2, camp.z - 0.5, 1.2)); addCollider(camp.x - 5.2, camp.z - 0.5, 0.8);
    const poleX = camp.x + 3.2, poleZ = camp.z + 8.2, pole = new THREE.Group(); pole.add(mesh(cyl(0.05, 0.07, 5.2), M.wood, 0, 2.6, 0));
    const flag = mesh(new THREE.PlaneGeometry(1.5, 0.9, 12, 1).translate(0.75, 0, 0), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 1, map: canvasTexture(300, 180, (c, w2, h2) => { c.fillStyle = '#d9622b'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#fbeecb'; const paw = (x, y, s) => { c.beginPath(); c.ellipse(x, y, 20 * s, 16 * s, 0, 0, 7); c.fill(); for (const [a, b] of [[-22, -14], [-8, -25], [8, -25], [22, -14]]) { c.beginPath(); c.ellipse(x + a * s, y + b * s, 6.5 * s, 9 * s, a * 0.02, 0, 7); c.fill(); } }; paw(205, 105, 1.5); c.beginPath(); c.ellipse(95, 80, 21, 34, 0.12, 0, 7); c.fill(); c.beginPath(); c.ellipse(90, 128, 16, 17, 0, 0, 7); c.fill(); }) }), 0.05, 4.65, 0);
    const fp = flag.geometry.attributes.position, fx = Float32Array.from(fp.array); out.anim.push((dt, tm) => { for (let i = 0; i < fp.count; i++) { const x = fx[i * 3]; fp.setZ(i, Math.sin(x * 3.2 - tm * 5) * 0.12 * x); } fp.needsUpdate = true; }); pole.add(flag); group.add(at(pole, poleX, poleZ, 0.3)); addCollider(poleX, poleZ, 0.1);
  }
  // --- signposts --------------------------------------------------------------------------------
  const post = (x, z, ...names) => { const lines = names.map((n) => ({ text: P[n].name, ang: Math.atan2(P[n].x - x, P[n].z - z) })); group.add(at(sign(lines), x, z)); addCollider(x, z, 0.12); };
  post(-3, 151, 'meadow', 'downs', 'camp'); post(-139, 62, 'hill', 'meadow', 'foot'); post(-111, -53, 'hill', 'woods'); post(-30, -145, 'woods', 'brook'); post(146, -71, 'brook', 'woods'); post(97, 91, 'shore', 'camp', 'downs');

  // --- bridge -----------------------------------------------------------------------------------
  { const g = new THREE.Group(), L = bridge.len, n = 19; for (let i = 0; i < n; i++) { const z = (i / (n - 1) - 0.5) * 2 * (L - 0.15), y = 0.45 * (1 - (z / L) ** 2); g.add(mesh(box(2.5, 0.07, 0.5), i % 3 ? M.plank : M.wood, (R() - 0.5) * 0.06, y - 0.04, z, 0, (R() - 0.5) * 0.03)); }
    for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 8; i++) { const z = (i / 8 - 0.5) * 2 * (L - 0.2), y = 0.45 * (1 - (z / L) ** 2); pts.push(V3(s * 1.2, y + 0.82, z)); if (i % 2 === 0) g.add(mesh(cyl(0.05, 0.06, 1.0), M.wood, s * 1.2, y + 0.38, z)); } g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.045, 6), M.wood)); }
    g.position.set(bridge.x, bridge.h, bridge.z); g.rotation.y = bridge.a; group.add(g); }

  // --- rocks everywhere, standing stones, Foot Rock ----------------------------------------------
  const rocks = [[], [], []];
  for (let i = 0; i < 520; i++) { const x = (R() - 0.5) * 470, z = (R() - 0.5) * 470, h = gridHeight(x, z), r = Math.hypot(x, z); if (r > 235 || h < -0.6 || maskAt(x, z, 0) > 0.03 || Object.values(P).some((q) => dist2(q, { x, z }) < q.r * 0.8)) continue; if (R() > 0.32 + slopeAt(x, z) + (h < 1 ? 0.5 : 0)) continue; const s = 0.22 + R() ** 3 * 1.7; rocks[i % 3].push({ x, z, y: h - s * 0.12, s, ry: R() * 6, rx: R() * 0.4 }); if (s > 0.45) addCollider(x, z, s * 0.85); }
  brookPts.forEach((b, i) => { if (i % 5 === 0 && dist2(b, bridge) > 7) for (const s of [-1, 1]) { const x = b.x + s * (1.7 + R() * 1.6), z = b.z + (R() - 0.5) * 5, sz = 0.2 + R() * 0.5; rocks[i % 3].push({ x, z, s: sz, ry: R() * 6 }); } });
  rocks.forEach((l, i) => inst(rockGeo(i * 7 + 1, 3), rockMat, l));
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + 0.2, x = P.stones.x + Math.cos(a) * 6, z = P.stones.z + Math.sin(a) * 6, g = rockGeo(20 + i, 4, 1); group.add(at(mesh(g, rockMat), x, z, a, 0.7 + R() * 0.4)); const m = group.children.at(-1); m.scale.set(0.75, 1.7 + R() * 0.9, 0.5); m.rotation.z = (R() - 0.5) * 0.25; addCollider(x, z, 0.8); }
  { const g = new THREE.Group(), f = P.foot, lump = (x, y, a, b, c, s) => { const m = mesh(rockGeo(s, 4, 1), rockMat, x, y, 0); m.scale.set(a, b, c); g.add(m); };
    lump(0.1, 0.9, 1.15, 1.35, 0.95, 41); lump(0.42, 2.2, 0.82, 1.5, 0.75, 42); lump(0.0, 3.55, 1.5, 1.2, 0.85, 43); [[-1.2, 5.0, 0.56], [-0.42, 5.22, 0.42], [0.24, 5.1, 0.37], [0.82, 4.85, 0.33], [1.32, 4.5, 0.29]].forEach(([x, y, r], i) => lump(x, y, r, r * 1.2, r, 50 + i));
    group.add(at(g, f.x, f.z, Math.atan2(-146 - f.x, 30 - f.z))); addCollider(f.x, f.z, 1.6); }

  // --- woods: fallen log, fairy ring, mushrooms --------------------------------------------------
  { const w = P.woods, log = new THREE.Group(); log.add(mesh(cyl(0.42, 0.5, 4.6, 12), new THREE.MeshStandardMaterial({ map: veg.map.bark_oak, normalMap: veg.map.n_oak, roughness: 1 }), 0, 0, 0, 0, 0, Math.PI / 2)); group.add(at(log, w.x + 5, w.z - 3.5, 0.5, 0.36)); for (const d of [-1.7, 0, 1.7]) addCollider(w.x + 5 + Math.cos(0.5) * d, w.z - 3.5 - Math.sin(0.5) * d, 0.5); }
  const caps = [], stems = [], shroom = (x, z, s) => { const y = gridHeight(x, z), ry = R() * 6; caps.push({ x, z, y, s, ry }); stems.push({ x, z, y, s }); };
  for (let i = 0; i < 13; i++) { const a = i / 13 * 6.283; shroom(P.woods.x - 5 + Math.cos(a) * 1.9, P.woods.z + 5 + Math.sin(a) * 1.9, 0.9 + R() * 0.6); }
  for (let i = 0; i < 1400 && caps.length < 210; i++) { const x = (R() - 0.5) * 420, z = (R() - 0.5) * 420; if (maskAt(x, z, 1) > 0.55 && maskAt(x, z, 0) < 0.05 && Math.hypot(x, z) < 212) for (let k = 0; k < 3; k++) shroom(x + (R() - 0.5) * 0.7, z + (R() - 0.5) * 0.7, 0.5 + R() * 0.8); }
  const capG = new THREE.SphereGeometry(0.13, 14, 7, 0, 6.3, 0, 1.75).scale(1, 0.75, 1).translate(0, 0.17, 0), cc = [], cp = capG.attributes.position; for (let i = 0; i < cp.count; i++) { const sp = noise2(cp.getX(i) * 34 + 3, cp.getZ(i) * 34) > 0.24; cc.push(...(sp ? [0.9, 0.85, 0.75] : [0.62, 0.05, 0.03])); } capG.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
  inst(capG, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, side: THREE.DoubleSide }), caps, 1); inst(cyl(0.03, 0.045, 0.2, 7).translate(0, 0.09, 0), M.white, stems, 1);

  // --- reeds and lily pads along the lake --------------------------------------------------------
  const reeds = [], heads = [], pads = [], blooms = [];
  for (let i = 0; i < 90; i++) { const a = R() * 6.283; if (noise2(Math.cos(a) * 3 + 8, Math.sin(a) * 3) < 0.0 || Math.abs(a - 0.54) < 0.3) continue; const s = shorePoint(a, -0.12); for (let k = 0; k < 9; k++) { const x = s.x + (R() - 0.5) * 2.6, z = s.z + (R() - 0.5) * 2.6, h = 1.1 + R() * 0.9, rz = (R() - 0.5) * 0.25; reeds.push({ x, z, sv: V3(1, h, 1), rz, ry: R() * 3 }); if (k % 3 === 0) heads.push({ x: x - Math.sin(rz) * h * 0.9, z, y: gridHeight(x, z) + h * 0.93, rz, s: 1 }); } }
  inst(new THREE.ConeGeometry(0.03, 1, 4).translate(0, 0.5, 0), M.reed, reeds, 0, false); inst(new THREE.CapsuleGeometry(0.035, 0.16, 3, 7), M.cat, heads, 0, false);
  for (let i = 0; i < 130; i++) { const a = 2.6 + (R() - 0.5) * 1.5, s = shorePoint(a, -0.5), k = 1 - R() * 0.16, x = s.x * k + (R() - 0.5) * 3, z = s.z * k + (R() - 0.5) * 3; if (gridHeight(x, z) > -0.25) continue; pads.push({ x, z, y: 0.02 + R() * 0.012, s: 0.22 + R() * 0.26, ry: R() * 6 }); if (R() < 0.16) blooms.push({ x, z, y: 0.09, s: 0.8 + R() * 0.5, ry: R() * 6 }); }
  inst(new THREE.CircleGeometry(1, 20, 0.25, 5.8).rotateX(-Math.PI / 2), M.leaf, pads, 0, false);
  const bloom = new THREE.ConeGeometry(0.16, 0.16, 8, 1, true).rotateX(Math.PI); inst(bloom, std(0xf4c6d6, { side: THREE.DoubleSide }), blooms, 0, false);

  // --- bumbleberry bushes, beehive ---------------------------------------------------------------
  const bush = (x, z, s) => { const g = new THREE.Group(); g.add(mesh(veg.geo.bush_0_bark, M.dark), mesh(veg.geo.bush_0_leaf, new THREE.MeshStandardMaterial({ map: veg.map.leaf_ash, color: 0x9cc88a, alphaTest: 0.4, vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 }))); const bs = new THREE.InstancedMesh(sph(0.075, 10, 8), M.berry, 46), o = new THREE.Object3D(); for (let i = 0; i < 46; i++) { const a = R() * 6.283, u = R() * 1.25 + 0.1; o.position.set(Math.cos(a) * Math.sin(u) * 1.0, 0.45 + Math.cos(u) * 1.02, Math.sin(a) * Math.sin(u) * 1.0); o.updateMatrix(); bs.setMatrixAt(i, o.matrix); } bs.castShadow = true; g.add(bs); g.scale.setScalar(s); group.add(at(g, x, z, R() * 6)); addCollider(x, z, 0.7 * s); out.berries.push({ x, z, mesh: bs, full: true }); };
  for (const [i, s] of [[0.655, 1], [0.69, 0.9], [0.745, 1.1]]) { const t = trailPts[Math.floor(i * trailPts.length)], n = trailPts[Math.floor(i * trailPts.length) + 2], a = Math.atan2(n.x - t.x, n.z - t.z) + 1.57; bush(t.x + Math.sin(a) * 4.2, t.z + Math.cos(a) * 4.2, s); }
  // the Professor's folding chair-and-telescope kit, follows the Professor around
  { const g = new THREE.Group(); g.add(mesh(cyl(0.06, 0.09, 0.9, 12), M.brass, 0, 1.25, 0, 1.25)); for (let i = 0; i < 3; i++) { const a = i * 2.094; g.add(mesh(cyl(0.022, 0.022, 1.25), M.wood, Math.cos(a) * 0.25, 0.6, Math.sin(a) * 0.25, Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4)); } group.add(g); out.scope = g; }
  // the sock, and the tummy-friendly heap of berries
  { const g = new THREE.Group(); const leg = mesh(new THREE.CapsuleGeometry(0.055, 0.16, 4, 10), M.sock, 0, 0.1, 0), foot = mesh(new THREE.CapsuleGeometry(0.052, 0.12, 4, 10), M.sock, 0, 0, 0.07, Math.PI / 2); g.add(leg, foot, mesh(cyl(0.062, 0.062, 0.045, 12), M.sockb, 0, 0.19, 0), mesh(sph(0.05, 8, 6), M.sockb, 0, 0, 0.15)); g.visible = false; group.add(g); out.sock = g; }
  { const g = new THREE.Group(); for (let i = 0; i < 26; i++) { const a = R() * 6.283, r = R() * 0.24; g.add(mesh(sph(0.055, 8, 6), M.berry, Math.cos(a) * r, 0.04 + (0.24 - r) * 0.45 * R(), Math.sin(a) * r)); } g.visible = false; group.add(g); out.pile = g; }
  return out;
}

/** Little lost things for Feetz to find. */
export const TREASURE = {
  marble: () => mesh(sph(0.07, 16, 12), std(0x3f8fc0, { roughness: 0.1, metalness: 0.1 })), button: () => mesh(cyl(0.09, 0.09, 0.03, 18), M.red, 0, 0, 0, 1.1), spoon: () => { const g = new THREE.Group(); g.add(mesh(cyl(0.012, 0.018, 0.24, 6), M.brass), mesh(sph(0.045), M.brass, 0, 0.14, 0)); g.children[1].scale.set(1, 1.3, 0.35); return g; },
  feather: () => { const s = new THREE.Shape(); s.moveTo(0, -0.18); s.quadraticCurveTo(0.09, 0.02, 0, 0.2); s.quadraticCurveTo(-0.07, 0.02, 0, -0.18); return mesh(new THREE.ShapeGeometry(s), std(0x4a7fd0, { side: THREE.DoubleSide }), 0, 0, 0, -0.5); },
  key: () => { const g = new THREE.Group(); g.add(mesh(new THREE.TorusGeometry(0.05, 0.014, 6, 16), M.brass, 0, 0.1, 0), mesh(cyl(0.012, 0.012, 0.18, 6), M.brass), mesh(box(0.05, 0.02, 0.015), M.brass, 0.025, -0.07, 0)); return g; },
  acorn: () => { const g = new THREE.Group(); g.add(mesh(sph(0.065), M.plank), mesh(sph(0.075, 12, 6), M.dark, 0, 0.035, 0)); g.children[1].scale.y = 0.6; return g; }, shell: () => mesh(new THREE.ConeGeometry(0.08, 0.16, 9), std(0xf0c9b0), 0, 0, 0, 1.2), biscuit: () => mesh(cyl(0.1, 0.1, 0.03, 20), M.plank, 0, 0, 0, 1.0),
};
