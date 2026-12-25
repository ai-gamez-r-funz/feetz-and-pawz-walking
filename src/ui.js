// Everything drawn in HTML: speech, goals, the trust meter, the journal and the menu.
import * as THREE from 'three';
import { JOURNAL, TREASURES, SIGHTS } from './story.js';
import { height, W, N, HALF, trailPts, brookPts, maskAt, PLACES } from './terrain.js';
import { clamp } from './util.js';
const $ = (s) => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
const WHO = { F: 'feetz', P: 'professor', W: 'pawz', '*': 'note' }, NAME = { feetz: 'Feetz', professor: 'The Professor', pawz: 'Pawz', note: '' };

export class UI {
  constructor(g) {
    this.g = g; this.faces = {}; this.bubbles = []; this.v = new THREE.Vector3(); this.goalPos = null;
    $('#talk').onclick = () => this.advance(); $('#prompt').onclick = () => g.action('use'); $('#b-journal').onclick = () => g.action('journal'); $('#b-menu').onclick = () => g.action('menu');
    document.querySelectorAll('#touch button').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); g.action(b.dataset.a); }));
    const touch = () => { g.touch = true; document.body.classList.add('touch'); }; if (matchMedia('(pointer:coarse)').matches) touch(); addEventListener('touchstart', touch, { once: true, passive: true });
    for (const id of ['#journal', '#menu']) $(id).addEventListener('click', (e) => { if (e.target === $(id)) this.close(); });
  }
  get open() { return !$('#journal').hidden || !$('#menu').hidden; }
  close() { $('#journal').hidden = $('#menu').hidden = true; }
  // --- dialogue ---
  async say(lines) { this.talking = true; for (const l of lines) { const k = l.indexOf(':'); await this.line(WHO[l.slice(0, k)], l.slice(k + 1).trim()); } this.talking = false; $('#talk').hidden = true; }
  line(who, text) {
    const g = this.g, t = $('#talk'); t.className = who; t.hidden = false; $('#talk-who').textContent = NAME[who]; const img = $('#talk-face'); img.hidden = !this.faces[who]; if (this.faces[who]) img.src = this.faces[who];
    const p = $('#talk-text'); p.textContent = ''; this.full = text; this.n = 0; this.tick = 0; this.who = who; const a = g.actors[who]; if (a) { a.talkT = 1 + text.length * 0.04; if (who === 'pawz') g.audio.bark(); else if (!a.busy) a.play('talk', { rate: 1.1 }); }
    if (g.autoTalk) return Promise.resolve(); return new Promise((r) => { this.next = r; });
  }
  advance() { if (!this.next) return; if (this.n < this.full.length) { this.n = this.full.length; $('#talk-text').textContent = this.full; $('#talk').classList.add('done'); } else { const f = this.next; this.next = null; f(); } }
  type(dt) { if (!this.next || this.n >= this.full.length) return; this.tick += dt * 46; let c = false; while (this.tick >= 1 && this.n < this.full.length) { this.tick--; this.n++; c = true; } if (c) { $('#talk-text').textContent = this.full.slice(0, this.n); const ch = this.full[this.n - 1]; if (this.n % 3 === 1 && /\w/.test(ch) && this.who !== 'pawz') this.g.audio.voice(this.who, ch); if (this.n >= this.full.length) $('#talk').classList.add('done'); } }
  bubble(who, text, dur) {
    this.bubbles = this.bubbles.filter((b) => { if (b.who === who) b.e.remove(); return b.who !== who; });
    const e = el('div', `bubble ${who}${/^[^a-z]{8,}$/.test(text) ? ' loud' : ''}`, text); $('#bubbles').append(e); this.bubbles.push({ who, e, t: dur }); const s = this.g.actors[who]; if (s) s.talkT = Math.min(dur, 2); [...text.replace(/\W/g, '')].slice(0, 7).forEach((c, i) => this.g.later(i * 0.075, () => who !== 'pawz' && this.g.audio.voice(who, c))); if (who === 'pawz' && /woof/i.test(text)) this.g.audio.bark();
  }
  // --- HUD ---
  goal(text, pos) { this.goalPos = pos; const G = $('#goal'); $('#goal-text').textContent = text; G.classList.remove('new'); void G.offsetWidth; G.classList.add('new'); }
  trust(v, kind, d) { const T = $('#trust'); if (v == null) { T.hidden = true; return; } T.hidden = false; $('#t-fill').style.width = `${v * 100}%`; T.classList.toggle('good', v > 0.6); $('#t-word').textContent = v > 0.98 ? 'Come closer' : v > 0.6 ? 'Curious' : v > 0.3 ? 'Not so sure' : d < 9 && this.g.player.speed > 1.3 ? 'Slow down!' : 'Wary'; }
  hint(t, dur = 7) { const h = $('#hint'); h.textContent = t; h.classList.add('on'); this.hintT = dur; }
  prompt(label) { const p = $('#prompt'); if (this.pl === label) return; this.pl = label; p.hidden = !label; if (label) p.lastElementChild.textContent = label; }
  cine(on) { document.body.classList.toggle('cine', on); }
  project(v) { const s = v.project(this.g.camera); return { x: (s.x * 0.5 + 0.5) * innerWidth, y: (0.5 - s.y * 0.5) * innerHeight, front: s.z < 1 }; }
  update(dt) {
    const g = this.g; this.type(dt); if (this.hintT > 0 && (this.hintT -= dt) <= 0) $('#hint').classList.remove('on');
    $('#touch [data-a=sneak]').classList.toggle('on', g.input.sneak);
    for (const b of this.bubbles) { b.t -= dt; if (b.t <= 0) { b.e.remove(); b.dead = true; continue; } g.actors[b.who].headPos(this.v); const s = this.project(this.v), w = b.e.offsetWidth, h = b.e.offsetHeight; const x = clamp(s.x - (b.who === 'pawz' ? w * 0.8 : w * 0.2), 10, innerWidth - w - 10), y = clamp(s.y - h, 74, innerHeight - h - 20); b.e.style.transform = `translate(${x}px,${y}px)`; b.e.style.opacity = s.front ? Math.min(1, b.t * 4) : 0; }
    if (this.bubbles.some((b) => b.dead)) this.bubbles = this.bubbles.filter((b) => !b.dead);
    const pin = $('#pin'), gp = this.goalPos; if (!gp) { pin.style.display = 'none'; $('#goal-dist').textContent = ''; return; }
    const d = Math.hypot(gp.x - g.player.pos.x, gp.z - g.player.pos.z); $('#goal-dist').textContent = d > 6 ? `${Math.round(d)} m` : ''; pin.style.display = d < 3 ? 'none' : ''; const s = this.project(this.v.set(gp.x, g.ground(gp.x, gp.z) + 2.6, gp.z)); let { x, y } = s; const edge = !s.front || x < 40 || x > innerWidth - 40 || y < 84 || y > innerHeight - 60; if (!s.front) { x = innerWidth - x; y = innerHeight - 90; } pin.classList.toggle('edge', edge); pin.style.transform = `translate(${clamp(x, 34, innerWidth - 34)}px,${clamp(y, 100, innerHeight - 80)}px)`;
  }
  // --- journal ---
  journal() {
    const J = $('#journal'), S = this.g.save, b = el('div', 'book'), hd = el('header'); hd.append(el('h2', '', "Feetz' Field Journal")); const x = el('button', '', 'Close'); x.onclick = () => this.close(); hd.append(x); b.append(hd);
    const top = el('div', 'b-top'), map = el('canvas'); this.map(map); const side = el('div'); side.append(el('h3', '', `Things found, ${Object.keys(S.found).length} of ${Object.keys(TREASURES).length}`)); side.firstChild.style.marginTop = 0; const ul = el('ul', 'finds'); for (const [k, [n]] of Object.entries(TREASURES)) ul.append(el('li', S.found[k] ? '' : 'no', S.found[k] ? n : 'something shiny, somewhere')); side.append(ul, el('h3', '', 'Walked so far')); const km = el('ul', 'finds'); km.append(el('li', '', `${(S.walked / 1000).toFixed(2)} km, ${Object.keys(S.seen).length} of ${SIGHTS.length} sights admired`)); side.append(km); top.append(map, side); b.append(top);
    b.append(el('h3', '', `Everyone we met, ${Object.keys(S.pages).length} of ${Object.keys(JOURNAL).length}`)); const pg = el('div', 'pages'); for (const [k, [n, t]] of Object.entries(JOURNAL)) { const e = S.pages[k], p = el('div', 'page'); if (e) { const im = el('img'); im.src = e; im.alt = `Feetz' photo: ${n}`; p.append(im, el('b', '', n), document.createTextNode(t)); } else p.append(el('div', 'q', '?'), el('b', '', 'Not met yet')); pg.append(p); } b.append(pg); J.replaceChildren(b); J.hidden = false; x.focus();
  }
  map(cv) {
    const s = 520, c = cv.getContext('2d'); cv.width = cv.height = s; const im2 = c.createImageData(s, s);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const wx = (x / s - 0.5) * 480, wz = (y / s - 0.5) * 480, i = clamp(Math.round((wx + HALF) / 1.5), 1, N - 1), j = clamp(Math.round((wz + HALF) / 1.5), 1, N - 1), h = height[j * W + i], sh = (height[j * W + i - 1] - height[j * W + i + 1] + height[(j - 1) * W + i] - height[(j + 1) * W + i]) * 11; const f = maskAt(wx, wz, 1); const col = h < 0 ? [142 + h * 6, 183 + h * 4, 184] : [222 - f * 74 - h * 0.6, 212 - f * 42 - h * 0.7, 160 - f * 62 - h * 0.2]; im2.data.set([col[0] - sh, col[1] - sh, col[2] - sh, 255], (y * s + x) * 4); }
    c.putImageData(im2, 0, 0); const P = (p) => [(p.x / 480 + 0.5) * s, (p.z / 480 + 0.5) * s]; c.lineCap = 'round'; c.strokeStyle = '#7fb0b6'; c.lineWidth = 4; c.beginPath(); brookPts.forEach((p) => c.lineTo(...P(p))); c.stroke(); c.strokeStyle = '#a5502c'; c.lineWidth = 3.5; c.setLineDash([9, 7]); c.beginPath(); trailPts.forEach((p) => c.lineTo(...P(p))); c.closePath(); c.stroke(); c.setLineDash([]);
    c.font = "20px 'Patrick Hand'"; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = '#fbf1d8cc'; for (const p of Object.values(PLACES)) { let [x, y] = P(p); const w = c.measureText(p.name).width / 2 + 8, tx = clamp(x, w, s - w); if (p === PLACES.stones) y += 22; c.strokeText(p.name, tx, y + 5); c.fillStyle = '#35261a'; c.fillText(p.name, tx, y + 5); }
    const dot = (p, col, r) => { const [x, y] = P(p); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = '#fbf1d8'; c.stroke(); }; if (this.goalPos) dot(this.goalPos, '#456b2f', 8); dot(this.g.player.pos, '#cf5522', 9);
  }
  // --- menu ---
  menu() {
    const g = this.g, M = $('#menu'), b = el('div', 'book panel'); b.append(el('h2', '', 'Having a sit down'));
    const dl = el('dl'); for (const [k, t] of g.touch ? [['Stick', 'Gently to tiptoe, fully to run'], ['Drag', 'Look around']] : [['WASD', 'Walk'], ['Shift', 'Run'], ['C', 'Tiptoe'], ['Drag', 'Look around'], ['E', 'Talk, pick up'], ['F', 'Throw a stick'], ['Q', 'Ask Pawz the way, or to say hello'], ['Space', 'Jump'], ['P', 'Take a photo'], ['M', 'Sound']]) { const dt = el('dt'); dt.append(g.touch ? el('b', '', k) : el('kbd', '', k)); dl.append(dt, el('dd', '', t)); } b.append(dl);
    const r = el('div', 'row'), s = el('select'); s.id = 'q'; for (const q of ['auto', 'low', 'medium', 'high']) { const o = el('option', '', q[0].toUpperCase() + q.slice(1)); o.value = q; o.selected = (localStorage.getItem('feetz-quality') || 'auto') === q; s.append(o); } s.onchange = () => { localStorage.setItem('feetz-quality', s.value); g.persist(); location.reload(); }; const lb = el('label', '', 'Scenery detail'); lb.htmlFor = 'q'; r.append(lb, s); b.append(r);
    const bt = el('div', 'btns'), go = el('button', 'main', 'Keep walking'); go.onclick = () => this.close(); const mu = el('button', '', g.audio.on ? 'Sound off' : 'Sound on'); mu.onclick = () => { mu.textContent = g.audio.toggle() ? 'Sound off' : 'Sound on'; }; const re = el('button', '', 'Start the story again'); re.onclick = () => { if (re.dataset.sure) { localStorage.removeItem('feetz-save'); g.noSave = true; location.reload(); } else { re.dataset.sure = 1; re.textContent = 'This clears the journal. Sure?'; } }; bt.append(go, mu, re); b.append(bt);
    const cr = el('p', 'credits'); cr.innerHTML = 'Animals by <a href="https://github.com/majidmanzarpour/threejs-procedural-animals" target="_blank" rel="noopener">procedural-animals</a>, trees by <a href="https://github.com/dgreenheck/ez-tree" target="_blank" rel="noopener">ez-tree</a>, built on <a href="https://threejs.org" target="_blank" rel="noopener">three.js</a>. All MIT. Characters made with Meshy.'; b.append(cr); M.replaceChildren(b); M.hidden = false; go.focus();
  }
  ending(g) {
    const M = $('#menu'), b = el('div', 'book panel'), S = g.save; b.append(el('h2', '', 'The end (of the first lap)')); b.append(el('p', '', `Feetz and Pawz walked ${(S.walked / 1000).toFixed(1)} km, met ${Object.keys(S.pages).length} animals and found ${Object.keys(S.found).length} of ${Object.keys(TREASURES).length} lost things. Gerald ate at least three biscuits.`), el('p', '', 'The valley is all yours now. There may still be empty pages in the journal.')); const bt = el('div', 'btns'), go = el('button', 'main', 'Keep walking'), j = el('button', '', 'Open the journal'); bt.append(go, j); b.append(bt); M.replaceChildren(b); M.hidden = false; go.focus();
    if (g.autoTalk) { this.close(); return Promise.resolve(); } return new Promise((r) => { go.onclick = () => { this.close(); r(); }; j.onclick = () => { this.close(); r(); this.journal(); }; });
  }
}
