// Pawz: faithful, cheeky, easily distracted by sticks.
import { ground, gridHeight } from './terrain.js';
import { V3, dist2, headingTo, turnTo, damp, wrapAngle, clamp, pick } from './util.js';

export class Pawz {
  constructor(actor, g) { this.act = actor; this.g = g; this.pos = actor.pos; this.vel = 0; this.mode = 'follow'; this.idleT = 0; this.goal = V3(); this.stick = null; this.side = 1; actor.loop('idle'); this.mouth = V3(); }
  place(x, z, h = 0) { this.pos.set(x, ground(x, z), z); this.act.heading = h; this.vel = 0; }
  /** Trot to a place; resolves on arrival. */
  goTo(x, z, { speed = 4.2, near = 0.5 } = {}) { this.finish(); this.mode = 'go'; this.goal.set(x, 0, z); this.near = near; this.goSpeed = speed; return new Promise((r) => { this.done = r; }); }
  stay(look) { this.finish(); this.mode = 'stay'; this.act.lookAt = look || null; }
  follow() { this.finish(); this.mode = 'follow'; this.act.lookAt = null; }
  finish() { const d = this.done; this.done = null; d?.(); }
  fetch(stick) { if (this.g.player.locked) return; this.finish(); this.act.lookAt = null; this.act.stopShot(); this.mode = 'fetch'; this.stick = stick; this.phase = 0; }
  bark(n = 2) { for (let i = 0; i < n; i++) this.g.later(i * 0.24, () => { this.g.audio.bark(this.pos); this.hop = 0.16; }); }
  mouthPos(out) { this.act.head.getWorldPosition(out); out.x += Math.sin(this.act.heading) * 0.24; out.z += Math.cos(this.act.heading) * 0.24; out.y -= 0.0; return out; }
  update(dt) {
    const g = this.g, p = this.pos, F = g.player, a = this.act; let tx = p.x, tz = p.z, sp = 0, stop = 0.3;
    if (this.mode === 'follow') {
      const h = F.heading, off = 1.25; if (Math.random() < dt * 0.08) this.side *= -1;
      tx = F.pos.x + Math.cos(h) * off * this.side + Math.sin(h) * (F.speed > 0.5 ? 0.9 : 0.35); tz = F.pos.z - Math.sin(h) * off * this.side + Math.cos(h) * (F.speed > 0.5 ? 0.9 : 0.35);
      const d = Math.hypot(tx - p.x, tz - p.z); stop = F.speed > 0.4 ? 0.15 : 0.9;
      sp = d > stop ? clamp(F.speed + (d - 0.6) * 1.5, 0.7, d > 9 ? 9 : 6.4) : 0;
      if (d > 45) { const b = F.heading + Math.PI; this.place(F.pos.x + Math.sin(b) * 7, F.pos.z + Math.cos(b) * 7, F.heading); }
    } else if (this.mode === 'go') {
      tx = this.goal.x; tz = this.goal.z; stop = this.near; const d = Math.hypot(tx - p.x, tz - p.z); sp = d > stop ? Math.min(this.goSpeed, d * 2.4 + 0.7) : 0; if (!sp) { this.mode = 'stay'; this.finish(); }
    } else if (this.mode === 'fetch') {
      const s = this.stick;
      if (this.phase === 0) { tx = s.pos.x; tz = s.pos.z; stop = 0.45; const d = Math.hypot(tx - p.x, tz - p.z); sp = d > stop ? clamp(d * 2.2, 1.2, 7.6) : 0; if (!sp && s.rest) { this.phase = 1; a.play('eat', { rate: 2.4 }); g.later(0.75, () => { if (this.phase === 1) { s.held = 'pawz'; this.phase = 2; a.stopShot(); g.audio.pop(); } }); } }
      else if (this.phase === 2) { tx = F.pos.x + Math.sin(F.heading) * 1.1; tz = F.pos.z + Math.cos(F.heading) * 1.1; stop = 0.5; const d = Math.hypot(tx - p.x, tz - p.z); sp = d > stop ? clamp(d * 1.6 + F.speed * 0.6, 1.1, 6.4) : 0; if (!sp) { s.held = null; s.drop(p.x + Math.sin(a.heading) * 0.55, p.z + Math.cos(a.heading) * 0.55); this.stick = null; this.mode = 'follow'; a.play('wag', { loops: 2 }); this.bark(1); g.emit('fetched', s); } }
    }
    if (a.busy && a.oneShot.name !== 'wag' && this.mode !== 'follow') sp = 0;
    if (a.busy && this.mode === 'follow' && sp > 2.0) a.stopShot();
    if (a.busy && this.mode === 'follow') sp = 0;
    this.vel += (sp - this.vel) * damp(sp ? 7 : 12, dt);
    if (this.vel > 0.08 && Math.hypot(tx - p.x, tz - p.z) > 0.05) { a.heading = turnTo(a.heading, headingTo(p, { x: tx, z: tz }), dt * (this.vel > 3 ? 9 : 6)); const k = Math.max(0.2, Math.cos(wrapAngle(headingTo(p, { x: tx, z: tz }) - a.heading))); p.x += Math.sin(a.heading) * this.vel * k * dt; p.z += Math.cos(a.heading) * this.vel * k * dt; }
    else if (this.mode === 'stay' && a.lookAt) a.face(a.lookAt, dt, 4); else if (this.mode === 'follow' && F.speed < 0.3 && !a.busy) a.face(F.pos, dt, 2.5);
    this.hop = Math.max(0, (this.hop || 0) - dt);
    const swim = gridHeight(p.x, p.z) < -0.24 && ground(p.x, p.z) < 0, y = swim ? -0.24 + Math.sin(g.time * 5) * 0.02 : ground(p.x, p.z); p.y += (y - p.y) * damp(16, dt); if (Math.abs(p.y - y) > 1.2) p.y = y;
    a.root.position.y = p.y; if (this.hop) a.mesh.parent.position.y = Math.sin(this.hop / 0.16 * Math.PI) * 0.09; else a.mesh.parent.position.y = 0;
    // body follows the slope
    const s = Math.sin(a.heading) * 0.35, c = Math.cos(a.heading) * 0.35, pitch = swim ? -0.15 : -Math.atan2(ground(p.x + s, p.z + c) - ground(p.x - s, p.z - c), 0.7); a.root.rotation.order = 'YXZ'; a.root.rotation.x += (clamp(pitch, -0.6, 0.6) - a.root.rotation.x) * damp(9, dt);
    const v = this.vel; if (v > 2.6) a.loop('run', clamp(v / 2.5, 0.9, 2.3)); else if (v > 0.12) a.loop('walk', clamp(v / 0.75, 0.8, 2.6)); else a.loop(this.mode === 'stay' ? 'idle' : 'idle2');
    if (this.mode === 'follow' && v < 0.1 && F.speed < 0.2) { this.idleT += dt; if (this.idleT > 7 && !a.busy && !g.ui.talking) { this.idleT = Math.random() * 3; a.play(pick(['sit', 'wag', 'eat', 'wag'])); } } else if (v > 0.1) this.idleT = 0;
    a.speed = v; a.update(dt);
  }
}
