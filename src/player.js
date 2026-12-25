// Feetz (movement, sticks) and the input that drives them: keyboard, mouse, touch and gamepad.
import { ground, gridHeight, PLACES } from './terrain.js';
import { collide } from './vegetation.js';
import { V3, damp, turnTo, clamp, dist2, wrapAngle } from './util.js';
import { makeStick } from './props.js';

export class Input {
  constructor(g, el) {
    this.keys = new Set(); this.g = g; this.stick = { x: 0, y: 0 }; this.look = { x: 0, y: 0 }; this.zoom = 0; this.sneak = false; this.lastLook = -9;
    const act = { KeyE: 'use', Enter: 'use', KeyF: 'throw', KeyQ: 'pawz', KeyJ: 'journal', KeyM: 'mute', KeyC: 'sneak', Space: 'jump', Escape: 'menu', KeyP: 'photo' };
    addEventListener('keydown', (e) => { if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; this.keys.add(e.code); if (act[e.code] && g.started) { if (['Space', 'Enter'].includes(e.code) || !/INPUT|SELECT|BUTTON/.test(document.activeElement?.tagName)) { e.preventDefault(); g.action(act[e.code]); } } if (/^Arrow/.test(e.code) && g.started) e.preventDefault(); });
    addEventListener('keyup', (e) => this.keys.delete(e.code)); addEventListener('blur', () => this.keys.clear());
    let id = null, px = 0, py = 0;
    el.addEventListener('pointerdown', (e) => { if (id !== null) return; id = e.pointerId; px = e.clientX; py = e.clientY; el.setPointerCapture(id); });
    el.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; const k = e.pointerType === 'touch' ? 0.0065 : 0.0042; this.look.x -= (e.clientX - px) * k; this.look.y += (e.clientY - py) * k; px = e.clientX; py = e.clientY; this.lastLook = g.time; });
    const up = (e) => { if (e.pointerId === id) id = null; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => { this.zoom += Math.sign(e.deltaY) * 0.5; e.preventDefault(); }, { passive: false });
    // on-screen joystick
    const j = document.getElementById('joy'), nub = j.firstElementChild; let jid = null;
    const mv = (e) => { const r = j.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } this.stick = { x, y }; nub.style.transform = `translate(${x * R * 0.6}px,${y * R * 0.6}px)`; };
    j.addEventListener('pointerdown', (e) => { jid = e.pointerId; j.setPointerCapture(jid); mv(e); }); j.addEventListener('pointermove', (e) => e.pointerId === jid && mv(e));
    const end = (e) => { if (e.pointerId === jid) { jid = null; this.stick = { x: 0, y: 0 }; nub.style.transform = ''; } }; j.addEventListener('pointerup', end); j.addEventListener('pointercancel', end);
  }
  /** x/z on the ground relative to the camera, and how hard we're going: 0 sneak, 1 walk, 2 run. */
  read() {
    const k = this.keys, d = (a, b) => (k.has(a) || k.has(b) ? 1 : 0); let x = d('KeyD', 'ArrowRight') - d('KeyA', 'ArrowLeft'), y = d('KeyS', 'ArrowDown') - d('KeyW', 'ArrowUp'), pace = this.sneak ? 0 : d('ShiftLeft', 'ShiftRight') ? 2 : 1;
    if (this.stick.x || this.stick.y) { x = this.stick.x; y = this.stick.y; const l = Math.hypot(x, y); pace = this.sneak || l < 0.38 ? 0 : l < 0.9 ? 1 : 2; if (l < 0.12) x = y = 0; }
    const pad = navigator.getGamepads?.()[0];
    if (pad) {
      const [a, b, c, e] = pad.axes, dz = (v) => (Math.abs(v) > 0.16 ? v : 0); if (dz(a) || dz(b)) { x = dz(a); y = dz(b); const l = Math.hypot(x, y); pace = this.sneak || l < 0.45 ? 0 : pad.buttons[7]?.pressed || pad.buttons[10]?.pressed ? 2 : 1; }
      if (dz(c) || dz(e)) { this.look.x -= dz(c) * 0.04; this.look.y += dz(e) * 0.025; this.lastLook = this.g.time; }
      this.pad ||= []; [[0, 'use'], [2, 'throw'], [3, 'pawz'], [1, 'sneak'], [8, 'journal'], [9, 'menu']].forEach(([i, n]) => { const on = pad.buttons[i]?.pressed; if (on && !this.pad[i] && this.g.started) this.g.action(n); this.pad[i] = on; });
    }
    const l = Math.hypot(x, y); return l > 0 ? { x: x / l, y: y / l, on: true, pace } : { x: 0, y: 0, on: false, pace };
  }
}

export class Player {
  constructor(actor, g) { this.act = actor; this.g = g; this.pos = actor.pos; this.speed = 0; this.vy = 0; this.air = false; this.locked = false; this.stepT = 0; this.walked = 0; this.hand = V3(); actor.loop('idle'); }
  get heading() { return this.act.heading; }
  place(x, z, h = 0) { this.pos.set(x, ground(x, z), z); this.act.heading = h; }
  get frozen() { return this.locked || (this.act.busy && this.act.oneShot.name !== 'jump'); }
  jump() { if (this.air || this.frozen) return; this.vy = 3.7; this.air = true; this.act.play('jump', { fade: 0.08, rate: 1.05 }); }
  /** Cutscene walk. */
  goTo(x, z, pace = 1) { this.auto = { x, z, pace }; return new Promise((r) => { this.auto.done = r; }); }
  update(dt) {
    const g = this.g, i = g.input.read(), p = this.pos, a = this.act; let want = 0, h = a.heading;
    if (this.auto) { const A = this.auto, d = Math.hypot(A.x - p.x, A.z - p.z); this.autoT = (this.autoT || 0) + dt; if (d < 0.25 || this.autoT > 8) { this.auto = null; this.autoT = 0; A.done(); } else { h = Math.atan2(A.x - p.x, A.z - p.z); want = Math.min([1.05, 1.9, 4.7][A.pace], d * 2.5 + 0.4); } }
    else if (i.on && !this.frozen) { h = g.cam.yaw + Math.PI + Math.atan2(-i.x, -i.y); want = [1.05, 1.95, 4.7][i.pace]; }
    this.sneaking = g.input.sneak || (i.on && i.pace === 0);
    const tired = clamp(1 - (ground(p.x + Math.sin(h) * 0.6, p.z + Math.cos(h) * 0.6) - p.y) * 0.75, 0.35, 1.08);
    this.speed += (want * tired - this.speed) * damp(want ? 9 : 13, dt); if (this.speed < 0.02) this.speed = 0;
    if (want) a.heading = turnTo(a.heading, h, dt * 10);
    if (this.speed) {
      const ox = p.x, oz = p.z, st = this.speed * dt * Math.max(0.15, Math.cos(wrapAngle(h - a.heading))), ok = (x, z) => ground(x, z) > -0.42 && Math.hypot(x, z) < 226 && !(ground(x, z) - ground(ox, oz) > 0.02 && (ground(x, z) - ground(ox, oz)) / Math.max(st, 1e-4) > 1.75);
      p.x += Math.sin(a.heading) * st; p.z += Math.cos(a.heading) * st; collide(p, 0.28);
      if (!ok(p.x, p.z)) { if (ok(p.x, oz)) p.z = oz; else if (ok(ox, p.z)) p.x = ox; else { p.x = ox; p.z = oz; this.speed *= 0.5; } }
      this.walked += Math.hypot(p.x - ox, p.z - oz);
      this.stepT += st; const stride = this.speed > 3 ? 1.15 : 0.62; if (this.stepT > stride && !this.air) { this.stepT = 0; g.footstep(p, this.speed); }
    }
    const gy = ground(p.x, p.z);
    if (this.air) { this.vy -= 11.5 * dt; p.y += this.vy * dt; if (p.y <= gy && this.vy < 0) { p.y = gy; this.air = false; g.footstep(p, 4); if (a.oneShot?.name === 'jump') a.stopShot(0.15); } } else p.y += (gy - p.y) * damp(18, dt);
    const v = this.speed; a.speed = v;
    if (v > 3.1) a.loop('run', v / 3.7); else if (v > 0.1) (this.sneaking || v < 1.0) && this.sneaking ? a.loop('sneak', v / 1.15) : a.loop('walk', clamp(v / 1.05, 0.7, 1.9)); else a.loop('idle');
    a.lean += ((this.sneaking ? 0.13 : 0) - a.lean) * damp(6, dt); a.update(dt);
  }
}

/** Sticks: lying about, in a hand, in a mouth, or gloriously airborne. */
export class Sticks {
  constructor(g, spots) {
    this.g = g; this.list = []; this.held = null;
    spots.forEach((s, i) => { const o = makeStick(i + 1); g.scene.add(o); const k = { obj: o, pos: o.position, vel: V3(), spin: 0, rest: true, held: null, drop: (x, z) => { k.held = null; k.rest = true; k.pos.set(x, Math.max(ground(x, z), 0) + 0.05, z); o.rotation.set(Math.PI / 2, 0, Math.random() * 6); } }; k.drop(s.x, s.z); this.list.push(k); });
  }
  near(p, r = 1.9) { let b = null, bd = r; for (const s of this.list) if (!s.held && s.rest) { const d = dist2(s.pos, p); if (d < bd) { bd = d; b = s; } } return b; }
  /** Throw, picking one up first if there's one at our feet. The clip is the Professor's; the skeleton is shared. */
  async throw() {
    const g = this.g, F = g.player; if (F.frozen || F.air) return false; let s = this.held; const fresh = !s && this.near(F.pos); s ||= fresh; if (!s) return false;
    if (g.pawz.stick === s) return false; const rate = 1.35, t0 = fresh ? 0.25 : 1.55; F.speed = 0; const at = [{ t: (2.40 - t0) / rate, fn: () => this.release(s) }]; if (fresh) at.unshift({ t: (0.95 - t0) / rate, fn: () => { s.held = 'feetz'; this.held = s; g.audio.pop(); } });
    if (fresh) F.act.heading = Math.atan2(s.pos.x - F.pos.x, s.pos.z - F.pos.z) + 0.35; else F.act.heading = g.cam.yaw + Math.PI; if (fresh) g.later(0.8, () => { this.aim = g.cam.yaw + Math.PI; });
    await F.act.play(fresh ? 'pickToss' : 'toss', { rate, at }); return true;
  }
  async pickUp(s) { const F = this.g.player; F.speed = 0; F.act.heading = Math.atan2(s.pos.x - F.pos.x, s.pos.z - F.pos.z) + 0.35; await F.act.play('pick', { rate: 1.35, at: [{ t: 0.7 / 1.35, fn: () => { s.held = 'feetz'; this.held = s; this.g.audio.pop(); } }] }); }
  release(s) { const F = this.g.player, h = F.heading, v = 10.5; this.aim = null; s.held = null; this.held = null; s.rest = false; s.vel.set(Math.sin(h) * v, 5.6, Math.cos(h) * v); s.spin = 13; this.g.audio.whoosh(); this.g.emit('thrown', s); this.g.later(0.35, () => this.g.pawz.fetch(s)); }
  update(dt) {
    const F = this.g.player, W = this.g.pawz; if (this.aim != null && F.act.busy) F.act.heading = turnTo(F.act.heading, this.aim, dt * 6);
    for (const s of this.list) {
      if (s.held === 'feetz') { F.act.bones.RightHandMiddle1.getWorldPosition(s.pos); s.obj.rotation.set(1.25, F.heading, 0, 'YXZ'); } else if (s.held === 'pawz') { W.mouthPos(s.pos); s.obj.rotation.set(0, W.act.heading, Math.PI / 2, 'YXZ'); }
      else if (!s.rest) {
        s.vel.y -= 9.8 * dt; s.pos.addScaledVector(s.vel, dt); s.obj.rotation.x += s.spin * dt; const r = Math.hypot(s.pos.x, s.pos.z); if (r > 222) { s.pos.x *= 222 / r; s.pos.z *= 222 / r; s.vel.x = s.vel.z = 0; }
        const gy = Math.max(ground(s.pos.x, s.pos.z), gridHeight(s.pos.x, s.pos.z) < 0 ? -0.02 : -99) + 0.05;
        if (s.pos.y < gy) { s.pos.y = gy; if (Math.abs(s.vel.y) > 2 && gy > 0) { s.vel.y *= -0.32; s.vel.x *= 0.55; s.vel.z *= 0.55; s.spin *= 0.5; this.g.audio.tap(); } else { s.rest = true; s.obj.rotation.set(Math.PI / 2, 0, s.obj.rotation.x % 6); if (gy <= 0.04) this.g.audio.splash(); } }
      }
    }
  }
}
export const stickSpots = (trail, camp = PLACES.camp) => { const out = [{ x: camp.x - 1, z: camp.z - 6 }]; for (let i = 14; i < trail.length; i += 24) { const t = trail[i], n = trail[(i + 1) % trail.length], a = Math.atan2(n.x - t.x, n.z - t.z) + (i % 48 ? 1.57 : -1.57), d = 1.7 + (i % 7) * 0.35; out.push({ x: t.x + Math.sin(a) * d, z: t.z + Math.cos(a) * d }); } return out; };
