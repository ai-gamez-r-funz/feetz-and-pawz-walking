import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { makeNoiseTexture, damp, clamp, dist2, headingTo, wrapAngle, V3, lerp } from './util.js';
import { generate, buildTerrain, ground, gridHeight, maskAt, trailPts, brookPts } from './terrain.js';
import { Sky } from './sky.js';
import { buildWater } from './water.js';
import { buildVegetation, colliders } from './vegetation.js';
import { buildGrass } from './grass.js';
import { buildProps, TREASURE } from './props.js';
import { loadCast } from './characters.js';
import { Player, Input, Sticks, stickSpots } from './player.js';
import { Pawz } from './pawz.js';
import { Critters } from './critters.js';
import { FX } from './fx.js';
import { Audio } from './audio.js';
import { UI } from './ui.js';
import { runStory, startOf, SIGHTS, TREASURES, chatter, talkLine } from './story.js';

const BASE = new URL('..', import.meta.url).href, params = new URLSearchParams(location.search);
const TIERS = {
  low: { grass: 0.28, trees: 0.72, lod: 15, mirror: 0, shadow: 1024, bloom: false, dpr: 1, msaa: 0, fur: 'low' },
  medium: { grass: 0.62, trees: 0.92, lod: 25, mirror: 384, shadow: 2048, bloom: true, dpr: 1.25, msaa: 4, fur: 'medium' },
  high: { grass: 1, trees: 1, lod: 36, mirror: 640, shadow: 3072, bloom: true, dpr: 1.75, msaa: 4, fur: 'medium' },
};
function chooseTier() {
  const want = params.get('q') || localStorage.getItem('feetz-quality'); if (TIERS[want]) return want;
  const gl = document.createElement('canvas').getContext('webgl2'), ext = gl?.getExtension('WEBGL_debug_renderer_info'), name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ''; gl?.getExtension('WEBGL_lose_context')?.loseContext();
  if (/SwiftShader|llvmpipe|Mali|Adreno [1-6]|PowerVR/i.test(name)) return 'low'; if (matchMedia('(pointer:coarse)').matches || /Intel/i.test(name)) return 'medium'; return /RTX|RX [5-9]\d{3}|Apple M|Radeon Pro|Arc/i.test(name) ? 'high' : 'medium';
}

/** Third-person camera with cutscene shots. */
class Cam {
  constructor(g) { this.g = g; this.yaw = 1.2; this.pitch = 0.2; this.dist = 4.6; this.pos = V3(); this.tgt = V3(); this.mix = 0; this.shake = 0; this.s = null; this.a = V3(); this.b = V3(); this.sp = V3(); this.st = V3(); }
  shot(pos, tgt, fov = 45, time = 0.8) { if (this.s) { this.from = { p: this.sp.clone(), t: this.st.clone(), f: this.sf }; } else this.from = null; this.s = { pos: pos.isVector3 ? pos.clone() : pos, tgt, fov, time: Math.max(0.01, time), t: 0 }; if (pos.isVector3) this.s.pos.y = Math.max(pos.y, ground(pos.x, pos.z) + 0.22); }
  release() { if (this.s) { this.yaw = Math.atan2(this.g.camera.position.x - this.tgt.x, this.g.camera.position.z - this.tgt.z); const F = this.g.player; if (Math.abs(wrapAngle(this.yaw - F.heading - Math.PI)) > 1.4) this.yaw = F.heading + Math.PI; } this.s = null; this.from = null; }
  update(dt) {
    const g = this.g, F = g.player, I = g.input, c = g.camera; this.yaw += I.look.x; this.pitch = clamp(this.pitch + I.look.y, -0.32, 1.15); this.dist = clamp(this.dist + I.zoom, 2.2, 9); I.look.x = I.look.y = I.zoom = 0;
    if (F.speed > 0.6 && g.time - I.lastLook > 1.6 && !F.auto) { const d = wrapAngle(F.heading + Math.PI - this.yaw); if (Math.abs(d) < 2.5) this.yaw += d * damp(0.9 * Math.min(1, F.speed / 3), dt); this.pitch += (0.2 - this.pitch) * damp(0.5, dt); }
    const k = damp(14, dt); this.tgt.x += (F.pos.x - this.tgt.x) * k; this.tgt.z += (F.pos.z - this.tgt.z) * k; this.tgt.y += (F.pos.y + 1.22 - this.tgt.y) * damp(9, dt); if (this.tgt.distanceTo(F.pos) > 8) this.tgt.set(F.pos.x, F.pos.y + 1.22, F.pos.z);
    // pull in for hills
    let d = this.dist; const cp = Math.cos(this.pitch), sx = Math.sin(this.yaw) * cp, sz = Math.cos(this.yaw) * cp, sy = Math.sin(this.pitch); for (let q = 1; q <= 8; q++) { const e = this.dist * q / 8, gy = Math.max(ground(this.tgt.x + sx * e, this.tgt.z + sz * e), 0) + 0.28; if (this.tgt.y + sy * e < gy) { const lift = gy - this.tgt.y; if (lift > e * 0.8) { d = Math.max(1.4, e - this.dist / 8); break; } } }
    this.a.set(this.tgt.x + sx * d, this.tgt.y + sy * d, this.tgt.z + sz * d); this.a.y = Math.max(this.a.y, Math.max(ground(this.a.x, this.a.z), 0) + 0.3); this.b.copy(this.tgt); let fov = 52 + clamp(F.speed - 3, 0, 2) * 2.5;
    const s = this.s; if (s) { s.t += dt; const p = typeof s.pos === 'function' ? s.pos() : s.pos, t = typeof s.tgt === 'function' ? s.tgt() : s.tgt, e = clamp(s.t / s.time), q = e * e * (3 - 2 * e); if (!this.from) this.from = { p: this.pos.clone(), t: this.lt?.clone() || t.clone(), f: c.fov }; this.sp.lerpVectors(this.from.p, p, q); this.st.lerpVectors(this.from.t, t, q); this.sf = lerp(this.from.f, s.fov, q); this.a.copy(this.sp); this.b.copy(this.st); fov = this.sf; this.pos.copy(this.a); } else this.pos.lerp(this.a, this.pos.distanceTo(this.a) > 30 ? 1 : damp(11, dt));
    if (!s && this.pos.y < ground(this.pos.x, this.pos.z) + 0.2) this.pos.y = ground(this.pos.x, this.pos.z) + 0.2;
    c.position.copy(this.pos); this.lt = this.lt ? (s ? this.lt.copy(this.b) : this.lt.lerp(this.b, damp(14, dt))) : this.b.clone();
    if (this.shake > 0) { this.shake -= dt; const m = this.shake * 0.12; c.position.x += (Math.random() - 0.5) * m; c.position.y += (Math.random() - 0.5) * m; }
    c.lookAt(this.lt); if (Math.abs(c.fov - fov) > 0.01) { c.fov += (fov - c.fov) * (s ? 1 : damp(5, dt)); c.updateProjectionMatrix(); }
  }
}

class Game {
  constructor() {
    this.time = 0; this.waits = []; this.timers = []; this.listeners = []; this.started = false; this.tier = chooseTier(); this.q = TIERS[this.tier]; this.ground = ground;
    try { this.save = JSON.parse(localStorage.getItem('feetz-save')); } catch { /* storage blocked */ } this.save = { step: 0, pages: {}, found: {}, seen: {}, walked: 0, ...this.save };
    const canvas = document.getElementById('view'), r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false;
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(52, 1, 0.12, 1400); this.camera.layers.enable(1);
    this.dpr = Math.min(devicePixelRatio, this.q.dpr); this.composer = new EffectComposer(r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: this.q.msaa })); this.composer.addPass(new RenderPass(this.scene, this.camera));
    if (this.q.bloom) { this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.2, 0.7, 1.0); this.composer.addPass(this.bloom); }
    this.final = new ShaderPass(new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1.0 }, uNight: { value: 0 } }, vertexShader: 'precision highp float; uniform mat4 modelViewMatrix, projectionMatrix; in vec3 position; in vec2 uv; out vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: /* glsl */`precision highp float; uniform sampler2D tDiffuse; uniform float uNight; in vec2 vUv; out vec4 o;
        #define saturate(a) clamp(a, 0.0, 1.0)
        #include <tonemapping_pars_fragment>
        #include <colorspace_pars_fragment>
        void main(){ vec3 c = texture(tDiffuse, vUv).rgb; vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.5;
          c = ACESFilmicToneMapping(c * 1.12); float l = dot(c, vec3(0.2126,0.7152,0.0722)); c = mix(vec3(l), c, 1.10 - uNight * 0.15); c = mix(c, c * vec3(1.03,1.0,0.95) + vec3(0.004,0.004,0.010), 1.0 - uNight);
          o = sRGBTransferOETF(vec4(c, 1.0)); }` })); this.composer.addPass(this.final);
    addEventListener('resize', () => this.resize()); this.resize(); this.cam = new Cam(this); this.audio = new Audio(this); this.ui = new UI(this); this.input = new Input(this, canvas);
  }
  resize() { const w = innerWidth, h = innerHeight; this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(this.dpr); this.composer.setSize(w, h); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }

  async load() {
    const say = (t) => { document.getElementById('load').textContent = t; }, S = this.scene, breathe = () => new Promise((r) => setTimeout(r, 0));
    await breathe(); const { spurs } = generate(); const noise = makeNoiseTexture(), ter = buildTerrain(noise); this.terrainU = ter.uniforms; S.add(ter.group); this.sky = new Sky(S, noise, this.q.shadow); S.add(buildWater(this.sky, ter.uniforms, this.q).group); say('Planting trees'); await breathe();
    await Promise.all(['600 40px Grandstander', "30px 'Patrick Hand'"].map((f) => document.fonts.load(f).catch(() => {}))); const [veg, cast] = await Promise.all([buildVegetation(BASE, this.q, spurs), loadCast(BASE)]); this.veg = veg; S.add(veg.group); say('Growing grass'); await breathe();
    this.grass = buildGrass(ter.uniforms, this.q); S.add(this.grass.group); this.props = buildProps(veg); S.add(this.props.group); this.fx = new FX(S);
    this.actors = cast; this.prof = cast.professor; this.prof.loop('idle'); this.portraits(); for (const a of Object.values(cast)) S.add(a.root);
    this.player = new Player(cast.feetz, this); this.pawz = new Pawz(cast.pawz, this); this.sticks = new Sticks(this, stickSpots(trailPts)); this.treasure();
    const st = startOf(this.save.step); this.player.place(st.x, st.z, st.h); this.pawz.place(st.x + 1.2, st.z + 0.6, st.h); this.cam.yaw = st.h + Math.PI; this.prof.pos.set(5.5, ground(5.5, 160.5), 160.5); this.prof.heading = Math.PI;
    this.critters = new Critters(S, BASE, this.q); this.critters.build(null, this.save.step);
    // title view: across the meadow of the camp to the lake
    this.cam.shot(V3(15, ground(15, 178) + 2.1, 178), V3(-4, ground(0, 150) + 2.6, 140), 44, 0.01); this.sky.setHour([8.4, 10.6, 13.2, 15.6, 17.4, 18.9, 20.7][this.save.step], true); this.ui.cine(false);
    if (!this.save.step) { this.player.place(13.1, 168.9, 2.55); this.pawz.place(14.6, 169.3, 2.6); this.player.act.heading = 0.1; this.pawz.stay(null); this.pawz.act.heading = -0.35; } say('');
  }
  portraits() { const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(24, 0.85, 0.1, 20), r = this.renderer, k = new THREE.DirectionalLight(0xfff0dc, 3); k.position.set(2, 3, 4); s.add(new THREE.HemisphereLight(0xffffff, 0xc0a890, 2.2), k); r.setPixelRatio(1); r.setSize(272, 320, false); r.toneMapping = THREE.NoToneMapping; r.setClearColor(0, 0);
    for (const [n, a] of Object.entries(this.actors)) { s.add(a.root); a.root.position.set(0, 0, 0); a.heading = 0.32; a.loop('idle'); a.update(0.3); a.root.updateMatrixWorld(true); const h = a.head.getWorldPosition(V3()), dog = n === 'pawz'; c.position.set(0, h.y + (dog ? 0.12 : 0.2), dog ? 2.0 : 2.45); c.lookAt(dog ? 0.03 : 0, h.y + (dog ? 0.06 : 0.17), h.z); r.setRenderTarget(null); r.clear(); r.render(s, c); this.ui.faces[n] = r.domElement.toDataURL('image/png'); s.remove(a.root); a.heading = 0; } this.resize(); }
  treasure() { const ids = Object.keys(TREASURE); this.loot = ids.map((id, i) => { const t = trailPts[Math.floor((0.06 + i / ids.length * 0.9) * trailPts.length)], r = Math.hypot(t.x, t.z), o = (i % 2 ? 1 : -1) * (4.2 + (i % 3) * 1.4); const x = t.x + t.x / r * o, z = t.z + t.z / r * o, m = TREASURE[id](), G = new THREE.Group(), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.fx.motes.p.material.map, color: 0xfff0b0, blending: THREE.AdditiveBlending, depthWrite: false })); G.add(m, sp); G.position.set(x, ground(x, z) + 0.34, z); G.visible = !this.save.found[id]; this.scene.add(G); return { id, G, sp, pos: G.position }; }); }

  // ------------------------------------------------------------------ story API
  until(fn) { return new Promise((r) => this.waits.push({ fn, r, t: 0 })); }
  wait(s) { return this.until((dt, t) => t >= s); }
  later(s, fn) { this.timers.push({ t: s, fn }); }
  event(n) { return new Promise((r) => this.listeners.push({ n, r })); }
  emit(n, v) { this.listeners = this.listeners.filter((l) => { if (l.n === n) l.r(v); return l.n !== n; }); }
  animal(id) { return this.critters.get(id); }
  say(l) { return this.ui.say(l); }
  goal(t, p) { this.ui.goal(t, p); }
  bark(who, text, dur = 3) { this.ui.bubble(who, text, dur); }
  lock(on) { this.player.locked = on; this.ui.cine(on); if (on) { this.input.sneak = false; this.ui.prompt(null); } }
  free() { this.cam.release(); this.lock(false); if (this.pawz.mode === 'stay' || this.pawz.mode === 'go') this.pawz.follow(); }
  talkable(target, label, r = 3.6) { return new Promise((res) => { this.talk = { target, label, r, fn: () => { this.talk = null; res(); } }; }); }
  setProf(s) { const p = this.prof; if (Math.hypot(p.pos.x - s.x, p.pos.z - s.z) > 1) this.fx.puff(p.pos, 10, { size: 0.5 }); p.pos.set(s.x, ground(s.x, s.z), s.z); p.heading = s.h; p.lookAt = null; const a = s.h + 2.7, x = s.x + Math.sin(a) * 1.9, z = s.z + Math.cos(a) * 1.9; this.props.scope.position.set(x, ground(x, z), z); this.props.scope.rotation.y = s.h + 0.4; }
  sock(x, z) { this.props.sock.position.set(x, ground(x, z) + 0.06, z); this.props.sock.visible = true; }
  dropStick(p) { if (this.sticks.held || this.sticks.near(p, 1.6)) return; const s = this.sticks.list.filter((q) => !q.held && q.rest).sort((a, b) => dist2(a.pos, p) - dist2(b.pos, p))[0]; const h = this.player.heading; s.drop(p.x + Math.sin(h + 0.7) * 1.0, p.z + Math.cos(h + 0.7) * 1.0); }
  hearts(p) { this.fx.puff(p, 6, { heart: true, size: 0.17, rise: 0.8, dur: 1.6, grow: 0.3, up: 0.7, spread: 1 }); }
  poof(p) { this.fx.puff(p, 9, { size: 0.16, color: 0xf0e4c8, spread: 1.6 }); }
  after() { this.fx.puff(this.player.pos, 12, { size: 0.35, spread: 2.6 }); }
  /** Choose the candidate camera position with the clearest view. */
  clear(c, t) { let best = null, bs = 1e9; c.forEach((p, i) => { let s = i * 0.4; const dx = t.x - p.x, dz = t.z - p.z, L = dx * dx + dz * dz; for (const k of [...colliders, { x: this.props.scope.position.x, z: this.props.scope.position.z, r: 0.9 }]) { const u = ((k.x - p.x) * dx + (k.z - p.z) * dz) / L; if (u < -0.4 || u > 1.05) continue; const d = Math.hypot(p.x + dx * u - k.x, p.z + dz * u - k.z); if (d < k.r + 0.7) s += 3; else if (d < 2.4) s += 0.6; } const lift = gridHeight(p.x, p.z) - t.y; s += Math.max(0, lift) * 1.5; if (s < bs) { bs = s; best = p; } }); best.y = Math.max(best.y, gridHeight(best.x, best.z) + 0.5); return best; }
  frame(a, b, D, y, front = 0.35) { const m = V3((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2), h = headingTo(a, b), out = []; for (const f of [front, front + 0.35, -front]) for (const s of [1, -1]) { const q = h + s * (Math.PI / 2 - f); out.push(V3(m.x + Math.sin(q) * D, m.y + y, m.z + Math.cos(q) * D)); } return [this.clear(out, m), m]; }
  async duo(a, b) { a.heading = headingTo(a.pos, b.pos); this.player.speed = 0; const h = headingTo(b.pos, a.pos); const gap = dist2(a.pos, b.pos); if (gap < 1.9 || gap > 2.5) await this.player.goTo(b.pos.x + Math.sin(h) * 2.05, b.pos.z + Math.cos(h) * 2.05, 1); a.heading = headingTo(a.pos, b.pos); b.lookAt = a.head.getWorldPosition(V3()); this.until((dt, t) => { b.face(a.pos, dt, 5); return t > 1; }); const [p, m] = this.frame(a.pos, b.pos, 3.7, 1.35, 0.1); this.cam.shot(p, V3(m.x, m.y + 0.55, m.z), 44, 0.9); this.pawz.goTo(a.pos.x + Math.cos(a.heading) * 0.9, a.pos.z - Math.sin(a.heading) * 0.9, { near: 0.4 }).then(() => { if (this.player.locked) this.pawz.stay(b.pos); }); }
  photoShot(a, c, s = 1) { const d = dist2(a.pos, c.pos), tall = { bear: 1.2, deer: 1.25, goat: 0.9 }[c.kind] || 0.7, [p, m] = this.frame(a.pos, c.pos, (d * 0.55 + 2.0) * 1.12 * s, tall + 0.35); this.cam.shot(p, V3(m.x, m.y + tall * 0.42, m.z), 46, 0.9); }
  async photo(id) { this.audio.shutter(); await this.snap((url) => { if (id && !this.save.pages[id]) { this.save.pages[id] = url; this.ui.hint('Added a page to the journal'); } }); this.persist(); }
  snap(fn) { return new Promise((r) => { this.shutter = (cv) => { const c = document.createElement('canvas'); c.width = 320; c.height = 200; const w = cv.width, h = cv.height, k = Math.min(w / 320, h / 200); c.getContext('2d').drawImage(cv, (w - 320 * k) / 2, (h - 200 * k) / 2, 320 * k, 200 * k, 0, 0, 320, 200); fn(c.toDataURL('image/jpeg', 0.78)); r(); }; if (this.headless) { fn('data:,'); this.shutter = null; r(); } }); }
  persist() { if (this.noSave) return; try { localStorage.setItem('feetz-save', JSON.stringify(this.save)); } catch { /* full or blocked: play on */ } }
  footstep(p, sp) { const w = Math.abs(p.y - gridHeight(p.x, p.z)) > 0.25, h = p.y, k = w ? 'wood' : h < 0.05 ? 'wet' : maskAt(p.x, p.z, 0) > 0.4 ? 'trail' : maskAt(p.x, p.z, 1) > 0.5 ? 'leaf' : 'grass'; this.audio.step(k, sp > 3); if (sp > 3 && k === 'trail') this.fx.puff(p, 2, { size: 0.1, rise: 0.25, dur: 0.5 }); if (k === 'wet') this.fx.puff(p, 3, { size: 0.05, color: 0xe8f4ff, rise: 1.4, dur: 0.4 }); }

  // ------------------------------------------------------------------ input actions
  action(n) {
    const U = this.ui; if (n === 'mute') { U.hint(this.audio.toggle() ? 'Sound on' : 'Sound off', 2); return; }
    if (U.open) { if (n === 'menu' || n === 'journal') U.close(); return; } if (U.talking) { if (['use', 'jump', 'throw'].includes(n)) U.advance(); return; } if (n === 'menu') { U.menu(); return; } if (this.player.locked) return; if (n === 'journal') { this.persist(); U.journal(); return; }
    if (n === 'photo') { this.audio.shutter(); this.snap((u) => { const a = document.createElement('a'); a.href = u; a.download = 'feetz-and-pawz.jpg'; a.click(); }); } if (n === 'sneak') { this.input.sneak = !this.input.sneak; U.hint(this.input.sneak ? 'Tiptoeing' : 'Walking normally', 1.6); } if (n === 'jump') this.player.jump(); if (n === 'use') this.near?.fn();
    if (n === 'throw') { if (this.needStick) this.dropStick(this.player.pos); if (this.sticks.held || this.sticks.near(this.player.pos)) this.sticks.throw(); else if (!this.player.frozen) this.bark('feetz', this.pawz.mode === 'fetch' ? 'Pawz has it! Good dog!' : 'I need a stick! There are always sticks by the trail.', 2.6); }
    if (n === 'pawz') { if (this.pawz.mode === 'fetch') return; if (this.sendPawz) this.sendPawz(); else this.whichWay(); }
  }
  whichWay() { const G = this.ui.goalPos, p = this.player.pos; if (!G || dist2(G, p) < 8) { this.pawz.act.play('wag', { loops: 2 }); this.bark('pawz', G ? 'Woof. (Here. It is here.)' : 'Woof. (Every way is a good way.)', 2.4); return; } const idx = (q) => { let b = 0, d = 1e9; trailPts.forEach((t, i) => { const e = Math.hypot(t.x - q.x, t.z - q.z); if (e < d) { d = e; b = i; } }); return b; }, n = trailPts.length, a = idx(p), b = idx(G), fwd = (b - a + n) % n <= (a - b + n) % n, steps = Math.min((b - a + n) % n, (a - b + n) % n), t = steps > 8 ? trailPts[(a + (fwd ? 13 : -13) + n) % n] : G; this.bark('pawz', 'WOOF! (This way! Keep up!)', 2.2); const u = Math.min(1, 16 / Math.max(1, dist2(p, t))); this.pawz.goTo(p.x + (t.x - p.x) * u, p.z + (t.z - p.z) * u, { speed: 6 }).then(() => { if (this.pawz.mode === 'stay') { this.pawz.stay(p); this.pawz.bark(1); this.until((dt, s) => dist2(p, this.pawz.pos) < 3 || s > 7).then(() => this.pawz.mode === 'stay' && !this.player.locked && this.pawz.follow()); } }); }
  chat(c) { const F = this.player, first = !this.save.pages[c.kind]; F.speed = 0; F.act.heading = headingTo(F.pos, c.pos); F.act.lookAt = c.pos; F.act.play('talk', { rate: 1.15 }); this.bark('feetz', talkLine(c.kind), 4); c.a.stop(); c.t = 5; this.later(1.5, () => { this.audio.critter(c.kind, c.pos); for (const a of ['bleat', 'croak', 'greet', 'binky', 'headshake', 'sniff', 'alert', 'rear', 'sit']) if (c.can(a)) { c.act(a); break; } this.hearts(c.pos); }); if (first) { this.photoShot(F.act, c); this.lock(true); this.later(2.3, () => this.photo(c.kind)); this.later(3.1, () => this.free()); } this.later(4, () => { F.act.lookAt = null; }); }
  interact() {
    const F = this.player, p = F.pos, S = this.sticks; let best = null, bd = 1; const offer = (pos, r, label, fn, w = 1) => { const n = dist2(pos, p) / r, d = n * w; if (n < 1 && d < bd) { bd = d; best = { label, fn }; } }; if (F.locked || F.act.busy) { this.near = null; this.ui.prompt(null); return; }
    if (this.talk) offer(this.talk.target.pos, this.talk.r, this.talk.label, this.talk.fn, 0.5); if (this.berryAt?.full) offer(this.berryAt, 2.6, 'Pick bumbleberries', () => { const b = this.berryAt; F.act.heading = headingTo(p, b); F.speed = 0; F.act.play('pet', { rate: 1.1, at: [{ t: 1.1, fn: () => { b.full = false; b.mesh.visible = false; this.audio.pop(); this.berryGoal++; this.emit('berry'); } }] }); }, 0.6);
    for (const l of this.loot) if (l.G.visible) offer(l.pos, 1.9, 'Pick up the shiny thing', () => { F.speed = 0; F.act.heading = headingTo(p, l.pos) + 0.3; F.act.play('pick', { rate: 1.4, at: [{ t: 0.5, fn: () => { l.G.visible = false; this.save.found[l.id] = 1; this.audio.jingle(); this.persist(); const [n, t] = TREASURES[l.id]; this.ui.hint(`${n}. Added to the journal`); this.bark('feetz', t, 4); } }] }); }, 0.7);
    if (!this.sendPawz || this.freeWalk) for (const c of this.critters.list) if (!c.script && c.a.object.visible && c.fleeT <= 0 && !c.o.fly) offer(c.pos, { bear: 4.4, deer: 3.6 }[c.kind] || 2.7, `Talk to the ${{ chicken: 'hen', deer: 'deer', rat: 'rat' }[c.kind] || c.kind}`, () => this.chat(c), 0.8);
    const W = this.pawz; if (!S.held) { const s = S.near(p); if (s) offer(s.pos, 1.9, 'Pick up the stick', () => S.pickUp(s)); } if (W.mode === 'follow' && F.speed < 0.2 && this.time - (this.petT || -99) > 14 && W.vel < 0.3) offer(W.pos, 1.7, 'Pat Pawz', () => { this.petT = this.time; F.act.heading = headingTo(p, W.pos) + 0.3; F.act.play('pet'); W.act.play('petted', { rate: 1.4 }); this.hearts(W.pos); this.later(0.8, () => this.bark('pawz', ['Mmf. (Left a bit.)', 'Wuff. (You may continue.)', 'Hrrm. (Yes. That is the spot.)'][(Math.random() * 3) | 0], 2.4)); }, 1.15);
    this.near = best; this.ui.prompt(best?.label);
  }
  notice(dt) {     // spotting things on the way
    if (this.player.locked || this.ui.talking || this.ui.bubbles.length) { this.quiet = 0; return; } this.quiet = (this.quiet || 0) + dt; const p = this.player.pos;
    for (const s of SIGHTS) { const q = s.at[0].x != null ? s.at[0] : { x: s.at[0], z: s.at[1] }; if (this.save.seen[s.id] || (s.after && this.save.step < s.after) || dist2(q, p) > s.r) continue; this.save.seen[s.id] = 1; this.audio.pop(); this.bark('feetz', s.lines[0], 5); this.player.act.lookAt = V3(q.x, ground(q.x, q.z) + 1.5, q.z); this.later(4.5, () => { this.player.act.lookAt = null; if (s.lines[1]) this.bark('pawz', s.lines[1].slice(3), 3.6); }); this.quiet = -4; return; }
    const e = this.critters.by.eagle; if (e && !this.save.pages.eagle && !this.sawEagle && this.save.step > 0 && dist2(e.pos, p) < 60) { this.bark('feetz', 'LOOK! UP! An eagle! A proper golden one!', 4.5); this.player.act.lookAt = e.pos; this.audio.critter('eagle'); this.quiet = -6; this.sawEagle = true; this.later(0.6, () => { if (this.player.locked) { this.sawEagle = false; this.player.act.lookAt = null; return; } const dir = headingTo(p, e.pos), at = V3(p.x - Math.sin(dir) * 3, 0, p.z - Math.cos(dir) * 3); at.y = Math.max(p.y, ground(at.x, at.z)) + 1.7; this.lock(true); this.cam.shot(at, () => e.pos, clamp(230 / dist2(at, e.pos), 5, 22), 0.8); this.later(1.7, () => { this.photo('eagle'); }); this.later(2.6, () => { this.player.act.lookAt = null; this.free(); }); }); return; }
    if (this.quiet > (this.nextChat || 16) && this.player.speed > 0.8) { this.quiet = 0; this.nextChat = 26 + Math.random() * 24; const [a, b] = chatter(this); this.bark('feetz', a, 4.4); if (b) this.later(4.2, () => !this.player.locked && this.bark('pawz', b, 3.4)); }
  }

  // ------------------------------------------------------------------ frame
  step(dt) {
    this.time += dt; if (!this.ui.open) {
      for (const t of this.timers) t.t -= dt; const due = this.timers.filter((t) => t.t <= 0); if (due.length) { this.timers = this.timers.filter((t) => t.t > 0); due.forEach((t) => t.fn()); }
      this.waits = this.waits.filter((w) => { w.t += dt; if (w.fn(dt, w.t)) { w.r(); return false; } return true; });
      const x0 = this.player.walked; this.player.update(dt); this.save.walked += this.player.walked - x0; this.pawz.update(dt); this.prof.update(dt); this.sticks.update(dt); this.critters.update(dt, this);
      if (this.started) { this.interact(); this.notice(dt); }
      const T = this.time; for (const l of this.loot) if (l.G.visible) { l.G.children[0].rotation.y = T * 1.2; l.sp.scale.setScalar(0.3 + 0.35 * Math.max(0, Math.sin(T * 2.4 + l.pos.x)) ** 8); }
      if (dist2(this.prof.pos, this.player.pos) > 7) this.prof.lookAt = null; else this.prof.lookAt = (this.pl ||= V3()).set(this.player.pos.x, this.player.pos.y + 1.1, this.player.pos.z);
    }
    this.cam.update(dt); this.prof.root.visible = !!this.cam.s || this.camera.position.distanceTo(this.prof.pos) > 2.1; const c = this.camera, p = this.player.pos, night = this.sky.night; this.sky.update(dt, p, c); this.terrainU.uTime.value += dt; this.grass.update(c.position, this.cam.s && dist2(c.position, p) > 25 ? c.position : p, [p, this.pawz.pos, this.prof.pos]); for (const f of this.props.anim) f(dt, this.time, night); this.fx.update(dt, c.position, night); this.final.material.uniforms.uNight.value = night;
    let near = 1e9; if (this.started) { for (let i = 0; i < brookPts.length; i += 4) near = Math.min(near, dist2(brookPts[i], p)); near = Math.min(near, Math.max(0, Math.hypot(p.x, p.z) - 58) + 6); this.audio.update(dt, { water: clamp(1 - near / 30), height: clamp(p.y / 25), forest: maskAt(p.x, p.z, 1), night, fire: clamp(1 - dist2(this.props.fire, p) / 12), talking: this.ui.talking }); }
    this.ui.update(dt);
  }
  render() { this.renderer.info.reset(); this.camera.updateMatrixWorld(); this.veg.update(0.016, this.camera); this.composer.render(); if (this.shutter) { const s = this.shutter; this.shutter = null; s(this.renderer.domElement); } }
  loop() {
    let last = performance.now(), acc = 0, n = 0; const tick = (now) => { const ms = now - last, dt = Math.min(0.05, ms / 1000); last = now; if (!this.paused) { this.step(dt); this.render(); }
      if (ms < 200 && !document.hidden) { acc += ms; if (++n >= 90) { const f = acc / n; acc = n = 0; const lo = 0.55, hi = Math.min(devicePixelRatio, this.q.dpr); let d = this.dpr; if (f > 26) d = Math.max(lo, d * 0.85); else if (f < 15 && d < hi) d = Math.min(hi, d * 1.08); if (Math.abs(d - this.dpr) > 0.02) { this.dpr = d; this.resize(); } } } }; this.renderer.setAnimationLoop(tick);
  }
  begin() { this.audio.start(); document.getElementById('title').classList.add('gone'); document.getElementById('hud').hidden = false; this.started = true; const s = startOf(this.save.step); this.player.place(s.x, s.z, s.h); this.pawz.follow(); this.pawz.place(s.x + 1.1, s.z + 0.8, s.h); this.cam.yaw = s.h + Math.PI; this.cam.tgt.set(s.x, ground(s.x, s.z) + 1.2, s.z); this.cam.pos.set(s.x - Math.sin(s.h) * 4.5, ground(s.x, s.z) + 2.2, s.z - Math.cos(s.h) * 4.5); this.cam.s = this.cam.from = null; this.cam.lt = null; document.activeElement?.blur(); runStory(this); }
}

async function main() {
  let g; try { g = new Game(); if (params.has('debug')) window.game = g; window.addEventListener('pagehide', () => g.started && g.persist()); await g.load(); } catch (e) { console.error(e); document.getElementById('load').textContent = /webgl/i.test(e.message) ? 'This walk needs WebGL 2. Please try a newer browser, or switch on hardware acceleration.' : 'Something tripped us up while loading. Please refresh to try again.'; return; }
  const st = document.getElementById('start'), go = document.createElement('button'); go.className = 'go'; go.textContent = g.save.step > 0 ? 'Carry on walking' : 'Go for a walk'; go.onclick = () => g.begin(); st.append(go);
  if (g.save.step > 0) { const n = document.createElement('button'); n.textContent = 'Start again'; n.onclick = () => { localStorage.removeItem('feetz-save'); location.reload(); }; st.append(n); } st.hidden = false; window.ready = true; if (!params.has('hold')) g.loop();
}
main();
