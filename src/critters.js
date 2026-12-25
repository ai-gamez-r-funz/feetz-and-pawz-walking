// Everyone else who lives here, from majidmanzarpour/threejs-procedural-animals (MIT). Each one is
// sculpted, furred and rigged in a Web Worker while you're already out walking.
import { createAnimal, setWorkerFactory } from 'procedural-animals';
import { PLACES, ground, water, shorePoint, gridHeight } from './terrain.js';
import { V3, dist2, headingTo, pick, wrapAngle } from './util.js';

const P = PLACES, frogAt = shorePoint.bind(null, 2.55, 0.12);
/** id, species, where, options. Built in walking order so the first ones you meet are ready first. */
const CAST = () => {
  const f = frogAt(), sh = P.shore;
  return [
    ['rabbit', 'rabbit', P.meadow.x, P.meadow.z, { seed: 3, variant: 'wild', roam: 6, shy: 0 }],
    ['hen1', 'chicken', P.camp.x - 7, P.camp.z + 6, { seed: 2, variant: 'red', sex: 'female', age: 'adult', roam: 5, lo: 1 }],
    ['rabbit2', 'rabbit', P.meadow.x + 13, P.meadow.z - 9, { seed: 8, variant: 'fawn', roam: 8, shy: 7, lo: 1 }],
    ['rabbit3', 'rabbit', P.meadow.x + 7, P.meadow.z + 15, { seed: 8, variant: 'fawn', roam: 8, shy: 7, lo: 1 }],
    ['hen2', 'chicken', P.camp.x - 9, P.camp.z + 3, { seed: 5, variant: 'speckled', sex: 'female', age: 'adult', roam: 5, lo: 1 }],
    ['crow', 'crow', P.stones.x + 1.5, P.stones.z - 1, { seed: 4, roam: 4, shy: 0, lo: 1 }],
    ['frog', 'frog', f.x, f.z, { seed: 2, variant: 'common-frog', roam: 1.2, lo: 1 }],
    ['goat', 'goat', P.hill.x + 3, P.hill.z + 1, { seed: 6, sex: 'male', age: 'adult', roam: 4 }],
    ['eagle', 'eagle', P.hill.x + 20, P.hill.z + 40, { seed: 1, variant: 'golden', age: 'adult', fly: true, lo: 1 }],
    ['fox', 'fox', P.woods.x + 1, P.woods.z - 3, { seed: 5, variant: 'red', roam: 5 }],
    ['doe', 'deer', 58, -178, { seed: 9, sex: 'female', age: 'adult', variant: 'summer', roam: 12, shy: 10, lo: 1 }],
    ['doe2', 'deer', 64, -184, { seed: 9, sex: 'female', age: 'adult', variant: 'summer', roam: 12, shy: 10, lo: 1 }],
    ['bear', 'bear', P.brook.x + 2, P.brook.z, { seed: 3, variant: 'grizzly', sex: 'female', age: 'adult', roam: 4 }],
    ['sheep', 'sheep', P.downs.x, P.downs.z, { seed: 4, variant: 'suffolk', sex: 'female', age: 'adult', roam: 12, lo: 1 }],
    ['sheep2', 'sheep', P.downs.x + 7, P.downs.z + 6, { seed: 4, variant: 'suffolk', sex: 'female', age: 'adult', roam: 12, lo: 1 }],
    ['sheep3', 'sheep', P.downs.x - 8, P.downs.z + 9, { seed: 7, variant: 'whiteface', sex: 'female', age: 'adult', roam: 12, lo: 1 }],
    ['lamb', 'sheep', P.downs.x + 3, P.downs.z + 9, { seed: 7, variant: 'whiteface', sex: 'female', age: 'juvenile', roam: 9, lo: 1 }],
    ['stag', 'deer', sh.x - 4, sh.z - 6, { seed: 3, sex: 'male', age: 'adult', variant: 'summer', roam: 3 }],
    ['rat', 'rat', P.camp.x + 40, P.camp.z + 28, { seed: 5, variant: 'agouti', age: 'adult', roam: 0, hidden: true, lo: 1 }],
  ];
};
const IDLES = { rabbit: ['eat', 'periscope', 'groom', 'binky'], chicken: ['eat', 'eat'], crow: ['eat'], frog: ['croak', 'hop', 'blink'], goat: ['browse', 'bleat', 'eat'], fox: ['listen', 'sit'], deer: ['eat', 'alert', 'eat'], bear: ['sniff', 'dig'], sheep: ['eat', 'eat', 'bleat', 'headshake'], rat: ['groom', 'rear'] };

export class Critter {
  constructor(id, species, o, a) { this.id = id; this.kind = species; this.o = o; this.a = a; this.home = V3(o.x, 0, o.z); this.t = 1 + Math.random() * 4; this.script = false; this.fleeT = 0; this.hidden = !!o.hidden; this.look = V3(); this.tier = ''; }
  get pos() { return this.a.position; }
  get gear() { return Object.values(this.a.gears).sort((x, y) => x - y); }
  can(n) { return this.a.actions.includes(n); }
  act(n, opts) { if (this.can(n)) this.a.play(n, opts); return this; }
  go(x, z, fast = 0) { this.a.moveTo(V3(x, ground(x, z), z), { speed: this.gear[Math.min(fast, this.gear.length - 1)] }); return this; }
  flee(from, d = 12) {
    const a = headingTo(from, this.pos) + (Math.random() - 0.5), r = Math.min(d, 22); let x = this.pos.x + Math.sin(a) * r, z = this.pos.z + Math.cos(a) * r;
    const hx = this.home.x - x, hz = this.home.z - z, hd = Math.hypot(hx, hz), lim = (this.o.roam || 6) + 9; if (hd > lim) { x += hx * (1 - lim / hd); z += hz * (1 - lim / hd); }
    this.fleeT = 3.5; this.go(x, z, 9);
  }
  /** Move somewhere instantly (only while nobody can see). */
  place(x, z, heading = 0) { const s = this.a.motion.state; s.position.set(x, ground(x, z), z); s.heading = heading; this.a.stop(); for (let i = 0; i < 4; i++) this.a.update(0.05); }
  update(dt, g) {
    const a = this.a, d = dist2(this.pos, g.camera.position), vis = !this.hidden && d < (this.o.fly ? 400 : 120);
    a.object.visible = vis; if (!vis && !this.script && d > 150) return;
    const tier = d < 13 ? g.q.fur : d < 34 ? 'low' : 'crowd'; if (tier !== this.tier) { this.tier = tier; a.setQuality(tier); a.setLod(d < 34 ? 0 : d < 60 ? 1 : 2); }
    if (this.o.fly) this.soar(dt);
    else if (!this.script) this.ambient(dt, g);
    a.update(dt);
  }
  soar(dt) {
    const p = this.pos, c = this.home, r = Math.hypot(p.x - c.x, p.z - c.z), tan = Math.atan2(-(p.z - c.z), p.x - c.x) + Math.PI, want = Math.atan2(Math.sin(tan) + (c.x - p.x) / 60 * (r > 42 ? 1 : 0), Math.cos(tan) + (c.z - p.z) / 60 * (r > 42 ? 1 : 0)), alt = p.y - Math.max(0, gridHeight(p.x, p.z));
    this.a.move({ speed: 11, heading: this.a.heading + wrapAngle(want - this.a.heading) * Math.min(1, dt * 1.2), climb: alt < 26 ? 2.2 : alt > 40 ? -1 : 0.15 });
  }
  ambient(dt, g) {
    const p = g.player.pos, d = dist2(this.pos, p);
    if (this.fleeT > 0) { this.fleeT -= dt; return; }
    if (this.o.shy && d < this.o.shy && g.player.speed > 3) { this.flee(p); return; }
    if (d < 7) { this.look.set(p.x, p.y + 1, p.z); this.a.lookAt(this.look); } else this.a.lookAt(null);
    if ((this.t -= dt) > 0) return; this.t = 4 + Math.random() * 6;
    if (Math.random() < 0.45) this.act(pick(IDLES[this.kind] || ['eat']), { duration: 3 });
    else { const r = this.o.roam * Math.sqrt(Math.random()), t = Math.random() * 6.283; let x = this.home.x + Math.sin(t) * r, z = this.home.z + Math.cos(t) * r; if (gridHeight(x, z) > 0.1 || this.kind === 'frog') this.go(x, z); }
  }
}

export class Critters {
  constructor(scene, base, q) { this.scene = scene; this.list = []; this.by = {}; this.q = q; this.waiting = {}; setWorkerFactory(() => new Worker(base + 'vendor/animals/animal-worker.js')); }
  async build(onOne, step = 0) {
    const todo = CAST(), soon = ['rabbit', 'goat', 'fox', 'bear', 'stag', 'rat'].slice(step, step + 2); todo.sort((a, b) => soon.includes(b[0]) - soon.includes(a[0])); this.total = todo.length;
    const lane = async () => {
      while (todo.length) {
        const [id, species, x, z, o] = todo.shift(), opt = { seed: o.seed, quality: o.lo ? 'low' : this.q.fur, position: V3(x, ground(x, z), z), heading: Math.random() * 6.283, ground, water, castShadow: true };
        for (const k of ['variant', 'sex', 'age']) if (o[k]) opt[k] = o[k];
        try {
          const a = await createAnimal(species, opt).catch(() => createAnimal(species, { ...opt, worker: false })), c = new Critter(id, species, { ...o, x, z }, a);
          this.scene.add(a.object); this.list.push(c); this.by[id] = c; this.waiting[id]?.forEach((f) => f(c)); onOne?.(c);
        } catch (e) { console.warn('Could not build', id, e); }
      }
    };
    await Promise.all([lane(), lane()]);
  }
  get(id) { return this.by[id] ? Promise.resolve(this.by[id]) : new Promise((r) => (this.waiting[id] ||= []).push(r)); }
  update(dt, g) { for (const c of this.list) c.update(dt, g); }
}
