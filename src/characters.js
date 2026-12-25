// Feetz, Pawz and the Professor. Feetz and the Professor come from the same Meshy rig (identical
// mixamorig bone names), so their clips go into one shared pool and either of them can play any of them.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { damp, clamp, wrapAngle, turnTo } from './util.js';

const HUMAN = {
  idle: ['professor', 'Idle_11'], walk: ['feetz', 'Walking'], run: ['feetz', 'Running'], sneak: ['feetz', 'Carry_Heavy_Cannon_Forward'],
  pet: ['feetz', 'Pet_Animal'], cheer: ['feetz', 'Cheer_with_Both_Hands'], jump: ['feetz', 'Jump_Over_Obstacle_2'], look: ['feetz', 'Look_Around_Dumbfounded'],
  talk: ['feetz', 'Talk_with_Right_Hand_Open'], rant: ['feetz', 'Talk_Passionately'],
  fright: ['professor', 'BeHit_FlyUp_inplace'], arise: ['professor', 'Arise'], slam: ['professor', 'Charged_Ground_Slam'],
  pick: ['professor', 'Female_Crouch_Pick_Throw_Forward', 0.25, 1.75], toss: ['professor', 'Female_Crouch_Pick_Throw_Forward', 1.55, 4.1], pickToss: ['professor', 'Female_Crouch_Pick_Throw_Forward', 0.25, 4.1],
};
const DOG = { idle: 'dog_idle', idle2: 'dog_idle1', walk: 'dog_walk', run: 'dog_run', sit: 'dog_beifumo', eat: 'dog_chigouliang', petted: 'dog_dog_petting', wag: 'dog_yaoweiba' };

/** Copy a clip for a character of another size: rotations carry over 1:1, the hip path scales with leg length. */
function retarget(clip, name, ratio, t0 = 0, t1 = clip.duration) {
  const tracks = [];
  for (const t of clip.tracks) {
    const hips = t.name.endsWith('Hips.position');
    if (!t.name.endsWith('.quaternion') && !hips) continue;            // bone lengths belong to the target
    const c = t.clone(); if (t0 > 0 || t1 < clip.duration) c.trim(t0, t1).shift(-t0);
    if (hips) { const v = c.values = Float32Array.from(c.values), x0 = v[0], z0 = v[2]; for (let i = 0; i < v.length; i += 3) { v[i] = (v[i] - x0) * ratio; v[i + 1] *= ratio; v[i + 2] = name === 'jump' ? 0 : (v[i + 2] - z0) * ratio; } }
    tracks.push(c);
  }
  return new THREE.AnimationClip(name, t1 - t0, tracks);
}

export class Actor {
  constructor(id, gltf, clips, scale) {
    this.id = id; this.root = new THREE.Group(); this.root.name = id; this.root.add(gltf.scene); gltf.scene.scale.setScalar(scale); this.scale = scale;
    this.mixer = new THREE.AnimationMixer(gltf.scene); this.actions = {}; this.pos = this.root.position; this.heading = 0; this.speed = 0;
    for (const [k, c] of Object.entries(clips)) this.actions[k] = this.mixer.clipAction(c);
    this.bones = {}; gltf.scene.traverse((o) => {
      if (o.isBone) this.bones[o.name.replace('mixamorig', '')] = o;
      if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; const m = o.material; m.side = THREE.FrontSide; m.metalness = 0; m.metalnessMap = null; m.roughness = 0.85; m.roughnessMap = null; if (m.emissiveMap) m.emissiveIntensity = 0.16; this.mesh = o; }
    });
    this.head = this.bones.Head || this.bones.head; this.base = null; this.oneShot = null; this.lookAt = null; this.ly = this.lp = 0; this.lean = 0; this.talkT = 0;
  }
  /** Looping base state. */
  loop(name, rate = 1, fade = 0.22) {
    const a = this.actions[name]; a.timeScale = rate;
    if (this.base === a) return; a.reset(); a.setLoop(THREE.LoopRepeat); a.enabled = true; a.setEffectiveWeight(1);
    if (!this.oneShot) { a.play(); if (this.base) a.crossFadeFrom(this.base, fade, false); }
    this.base = a; this.baseName = name;
  }
  /** One-shot on top of the base state. Resolves when finished or replaced. */
  play(name, { fade = 0.18, rate = 1, hold = false, loops = 1, at } = {}) {
    this.oneShot?.done(); const a = this.actions[name];
    a.reset(); a.setLoop(loops > 1 ? THREE.LoopRepeat : THREE.LoopOnce, loops); a.clampWhenFinished = true; a.timeScale = rate; a.enabled = true; a.setEffectiveWeight(1); a.play();
    const from = this.last || this.base; if (from && from !== a) a.crossFadeFrom(from, fade, false); this.last = a;
    return new Promise((res) => { this.oneShot = { a, name, t: 0, dur: a.getClip().duration * loops / rate, hold, at, done: res }; });
  }
  stopShot(fade = 0.25) {
    const s = this.oneShot; if (!s) return; this.oneShot = null; this.last = null;
    if (this.base && this.base !== s.a) { this.base.reset(); this.base.enabled = true; this.base.setEffectiveWeight(1); this.base.play(); this.base.crossFadeFrom(s.a, fade, false); }
    s.done();
  }
  get busy() { return !!this.oneShot; }
  face(p, dt, rate = 6) { this.heading = turnTo(this.heading, Math.atan2(p.x - this.pos.x, p.z - this.pos.z), rate * dt); }
  update(dt) {
    const s = this.oneShot;
    if (s) { s.t += dt; if (s.at) for (const e of s.at) if (!e.hit && s.t >= e.t) { e.hit = true; e.fn(); } if (s.t >= s.dur - 0.02 && !s.hold) this.stopShot(); else if (s.t >= s.dur && !s.told) { s.told = true; s.done(); } }
    this.root.rotation.y = this.heading;
    this.mixer.update(dt);
    // look at things (and nod along when talking)
    let ty = 0, tp = 0;
    if (this.lookAt && !(s && /fright|arise|pick|toss|cheer/i.test(s.name))) {
      const l = this.lookAt, dx = l.x - this.pos.x, dz = l.z - this.pos.z, d = Math.hypot(dx, dz), y = wrapAngle(Math.atan2(dx, dz) - this.heading);
      if (Math.abs(y) < 1.9) { ty = clamp(y, -1.0, 1.0); tp = clamp(-Math.atan2(l.y - this.pos.y - (this.bones.Head ? 1.35 : 0.45) * this.scale, Math.max(d, 0.3)), -0.5, 0.55); }
    }
    if (this.talkT > 0) { this.talkT -= dt; tp += Math.sin(performance.now() * 0.011) * 0.05; }
    const k = damp(6, dt); this.ly += (ty - this.ly) * k; this.lp += (tp - this.lp) * k;
    if (this.head) { E.set(this.lp, this.ly, 0, 'YXZ'); this.head.quaternion.multiply(Q.setFromEuler(E)); }
    if (this.bones.Spine) { E.set(this.lean, 0, 0); this.bones.Spine.quaternion.multiply(Q.setFromEuler(E)); }
  }
  headPos(out) { this.head.getWorldPosition(out); out.y += this.bones.Head ? 0.62 * this.scale : 0.34 * this.scale; return out; }
}
const E = new THREE.Euler(), Q = new THREE.Quaternion();

export async function loadCast(base) {
  const L = new GLTFLoader(), [feetz, professor, pawz] = await Promise.all(['feetz', 'professor', 'pawz'].map((n) => L.loadAsync(`${base}assets/characters/${n}.glb`)));
  const src = { feetz, professor }, hip = (g) => g.scene.getObjectByName('mixamorigHips').position.y, h = { feetz: hip(feetz), professor: hip(professor) };
  const pool = (who) => Object.fromEntries(Object.entries(HUMAN).map(([k, [from, clip, a, b]]) => [k, retarget(src[from].animations.find((c) => c.name === clip), k, h[who] / h[from], a, b)]));
  const dog = Object.fromEntries(Object.entries(DOG).map(([k, n]) => [k, pawz.animations.find((c) => c.name === n)]));
  return { feetz: new Actor('feetz', feetz, pool('feetz'), 0.8), professor: new Actor('professor', professor, pool('professor'), 0.94), pawz: new Actor('pawz', pawz, dog, 0.82) };
}
