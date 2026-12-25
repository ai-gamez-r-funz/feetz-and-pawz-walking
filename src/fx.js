// Small living details: butterflies, drifting pollen, fireflies, dust, hearts and glints.
import * as THREE from 'three';
import { PLACES, ground, gridHeight, maskAt } from './terrain.js';
import { rng, V3, canvasTexture } from './util.js';

const dot = canvasTexture(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.35, '#fffb'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
const heart = canvasTexture(64, 64, (c) => { c.fillStyle = '#f0607c'; c.beginPath(); c.moveTo(32, 56); c.bezierCurveTo(-8, 28, 12, 2, 32, 20); c.bezierCurveTo(52, 2, 72, 28, 32, 56); c.fill(); });

export class FX {
  constructor(scene) {
    this.scene = scene; const R = rng(9); this.t = 0;
    const wing = new THREE.Shape(); wing.moveTo(0, -0.02); wing.bezierCurveTo(0.03, 0.1, 0.13, 0.12, 0.13, 0.04); wing.bezierCurveTo(0.13, 0, 0.08, -0.01, 0.07, -0.02); wing.bezierCurveTo(0.12, -0.05, 0.09, -0.12, 0.05, -0.1); wing.bezierCurveTo(0.02, -0.09, 0.01, -0.05, 0, -0.02);
    const g = new THREE.ShapeGeometry(wing, 5).rotateX(-Math.PI / 2), g2 = g.clone().scale(-1, 1, 1), cols = [0xf6a21c, 0x6fb0f0, 0xfbf2d0, 0xe86a4a, 0xf2d43c]; this.flies = [];
    for (let i = 0; i < 26; i++) { const m = new THREE.MeshLambertMaterial({ color: cols[i % 5], side: THREE.DoubleSide, emissive: cols[i % 5], emissiveIntensity: 0.18 }), o = new THREE.Group(); o.add(new THREE.Mesh(g, m), new THREE.Mesh(g2, m)); o.traverse((q) => q.layers.set(1)); const c = i < 15 ? PLACES.meadow : i < 19 ? PLACES.hill : i < 23 ? PLACES.camp : PLACES.downs, r = i < 15 ? 32 : 12; scene.add(o); this.flies.push({ o, x: c.x + (R() - 0.5) * r * 2 + (i < 15 ? 12 : 0), z: c.z + (R() - 0.5) * r * 2 - (i < 15 ? 12 : 0), a: R() * 9, s: 0.7 + R() * 0.6 }); }
    const pts = (n, size, color) => { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); const p = new THREE.Points(b, new THREE.PointsMaterial({ map: dot, size, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); p.frustumCulled = false; p.layers.set(1); scene.add(p); return { p, n, seed: Float32Array.from({ length: n * 4 }, R) }; };
    this.motes = pts(150, 0.035, 0xffe9b0); this.glow = pts(130, 0.16, 0xd8ff6a); this.bits = [];
  }
  puff(p, n = 8, o = {}) { for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: o.heart ? heart : dot, color: o.heart ? 0xffffff : o.color ?? 0xcbb48c, transparent: true, depthWrite: false, opacity: 0.9 })); s.position.set(p.x + (Math.random() - 0.5) * 0.4, p.y + 0.1 + (o.up || 0), p.z + (Math.random() - 0.5) * 0.4); s.scale.setScalar(o.size || 0.2); s.layers.set(1); this.scene.add(s); this.bits.push({ s, v: V3((Math.random() - 0.5) * (o.spread || 1.2), (o.rise || 0.6) * (0.6 + Math.random()), (Math.random() - 0.5) * (o.spread || 1.2)), t: 0, d: (o.dur || 0.8) * (0.7 + Math.random() * 0.6), g: o.grow ?? 1.4 }); } }
  update(dt, cam, night) {
    this.t += dt; const T = this.t;
    for (const f of this.flies) { const t = T * 0.35 * f.s + f.a, x = f.x + Math.sin(t) * 3.4 + Math.sin(t * 2.7) * 1.1, z = f.z + Math.cos(t * 0.8) * 3.4 + Math.cos(t * 2.1) * 1.2, vis = night < 0.3 && Math.abs(x - cam.x) + Math.abs(z - cam.z) < 70; f.o.visible = vis; if (!vis) continue; f.o.rotation.y = Math.atan2(x - f.o.position.x, z - f.o.position.z); f.o.position.set(x, Math.max(0, gridHeight(x, z)) + 0.75 + Math.sin(t * 3.1) * 0.35 + Math.sin(T * 9 + f.a) * 0.03, z); const w = Math.sin(T * 17 * f.s + f.a) * 0.95; f.o.children[0].rotation.z = w; f.o.children[1].rotation.z = -w; }
    const cloud = (c, L, H, op, wander, wood) => { c.p.material.opacity = op; c.p.visible = op > 0.01; if (!c.p.visible) return; const a = c.p.geometry.attributes.position; for (let i = 0; i < c.n; i++) { const s = c.seed, k = i * 4, X = s[k] * L * 7 + Math.sin(T * 0.4 + k) * wander + T * 0.12, Z = s[k + 1] * L * 5 + Math.cos(T * 0.33 + k) * wander, x = cam.x + ((X - cam.x) % L + L) % L - L / 2, z = cam.z + ((Z - cam.z) % L + L) % L - L / 2; const on = wood ? maskAt(x, z, 3) + maskAt(x, z, 1) > 0.25 && Math.sin(T * 1.7 + k * 3) > -0.2 : 1; a.setXYZ(i, x, on ? ground(x, z) + 0.3 + s[k + 2] * H + Math.sin(T * 0.6 + k) * 0.25 : -99, z); } a.needsUpdate = true; };
    cloud(this.motes, 26, 3.5, 0.5 * (1 - night), 0.8); cloud(this.glow, 44, 1.6, Math.min(1, night * 2), 1.6, true);
    for (const b of this.bits) { b.t += dt; b.s.position.addScaledVector(b.v, dt); b.v.multiplyScalar(1 - dt * 1.5); b.s.scale.multiplyScalar(1 + dt * b.g); b.s.material.opacity = Math.max(0, 0.85 * (1 - b.t / b.d)); if (b.t > b.d) { this.scene.remove(b.s); b.s.material.dispose(); } } this.bits = this.bits.filter((b) => b.t <= b.d);
  }
}
