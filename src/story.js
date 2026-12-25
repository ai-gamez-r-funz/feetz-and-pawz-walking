// The walk itself: five meetings and a mystery (the mustache), told as plain async functions.
// Every line anyone says lives in this file, so it's the one to edit.
import { PLACES as P, trailPts, bridge, ground, gridHeight } from './terrain.js';
import { V3, dist2, headingTo, pick, clamp } from './util.js';

// ---------------------------------------------------------------------------------- journal pages
export const JOURNAL = {
  rabbit: ['Rabbit', 'When a rabbit is really happy it leaps and twists in the air. That is called a BINKY and it is the best word I know.'],
  goat: ['Goat', 'Goats have rectangular pupils so they can see nearly all the way round. This one still did not see Pawz coming.'],
  fox: ['Fox', 'Foxes can hear a mouse moving under deep snow. So it definitely heard me trip over that log.'],
  bear: ['Bear', 'A bear can smell even better than Pawz can. Pawz has asked me to cross this out.'],
  deer: ['Stag', 'Antlers fall off and grow back bigger every single year. I only managed a tooth.'],
  sheep: ['Sheep', 'Sheep can remember the faces of fifty other sheep. And probably mine now. Hello, sheep.'],
  chicken: ['Hen', 'Hens have more than twenty different clucks. I think we heard the one that means "biscuit".'],
  crow: ['Crow', 'Crows never forget a face and they tell their friends. I was VERY polite.'],
  frog: ['Frog', 'Frogs push food down by blinking. I tried it with a sandwich. Do not try it.'],
  eagle: ['Golden Eagle', 'It could spot a rabbit from about three kilometres up the valley. I can not spot my other glove.'],
  rat: ['Gerald', 'Rats giggle when you tickle them, but too high for us to hear. Gerald has been laughing at us ALL DAY.'],
};
export const TREASURES = {
  marble: ['A marble', "It's got a whole tiny sky in it!"], button: ['A red button', 'Somewhere, a coat is flapping open.'], spoon: ['A very small spoon', 'For a very small soup.'], feather: ['A blue feather', 'Finders keepers. Unless the bird asks.'],
  key: ['A brass key', "Now we just need to find EVERY door."], acorn: ['A perfect acorn', "It's wearing a hat, Pawz. It's wearing a little HAT."], shell: ['A seashell', "We're nowhere near the sea. So THIS has been walking too."], biscuit: ['Half a biscuit', "The other half has tiny teeth marks. Very tiny. Hmm."],
};
const TALK = {      // Feetz chats to whoever we meet
  rabbit: ["Hello, rabbit. I like your entire face.", "You've got a very busy nose. What's it doing?"], chicken: ["Good morning, madam! Any eggs-citing news?", "Cluck cluck. That means I respect you."],
  crow: ["Sir. Madam. Crow. You look like you know secrets.", "I would like it on record that I was nice to you."], frog: ["Ribbit! ...Sorry, was that rude? My accent's terrible.", "You look like a wet pebble with opinions. I mean it kindly."],
  goat: ["Lovely horns. Do you polish them?", "How's the sock business?"], fox: ["You are the most orange thing I've ever seen, and I own a mirror.", "Pawz says hi. Pawz says hi AGAIN."],
  deer: ["You've got a tree on your head and you make it look normal.", "Don't mind us. We're just walking and being amazed."], bear: ["Hello, bear. You're about nine of me.", "I've decided we're friends. Please also decide that."],
  sheep: ["You're like a cloud that came down for lunch!", "Is it warm in there? It LOOKS warm in there."], rat: ["Hello, Gerald. How's the mustache?", "You could have just said something!"],
};
/** Places and things to be impressed by on the way past. */
export const SIGHTS = [
  { id: 'oak', at: [-52, 118], r: 9, lines: ["Whoa. Pawz, that tree is ENORMOUS. It's had about a thousand birthdays.", 'W: Woof. (I have already introduced myself to it.)'] },
  { id: 'stones', at: [P.stones.x, P.stones.z], r: 11, lines: ["Standing stones! They go all quiet when you walk up, like they were just talking about you.", 'W: Grrf. (They were.)'] },
  { id: 'foot', at: [P.foot.x, P.foot.z], r: 12, lines: ["Pawz! PAWZ! That rock is a FOOT! There's a whole rock and it's shaped like ME!", 'W: Woof. (Still waiting for Paw Rock.)'] },
  { id: 'lake', at: [-72, 44], r: 16, lines: ["Look at the lake! There's a whole other sky in there, upside down."] },
  { id: 'top', at: [P.hill.x, P.hill.z], r: 7, lines: ["We're on top of EVERYTHING. I can see the lake, and the woods, and our tent, and it's all tiny!", 'W: Huff. (Same height as before. For me. Next time, carry me.)'], after: 2 },
  { id: 'wind', at: [-140, -10], r: 12, lines: ["Can you hear the grass? It sounds like it's telling everyone to shush."] },
  { id: 'woods', at: [-30, -148], r: 12, lines: ["It's gone all green and whispery in here.", 'W: Snff. (Four hundred smells. I shall need a minute with each.)'] },
  { id: 'ring', at: [P.woods.x - 5, P.woods.z + 5], r: 4.5, lines: ["A fairy ring! You have to say 'excuse me' before you step in one. Excuse me!"] },
  { id: 'bridge', at: [bridge, 0], r: 6, lines: ["A bridge! Trip trap, trip trap. I'll do the goat and you do the troll.", 'W: Woof. (I am nobody\'s troll.)'] },
  { id: 'falls', at: [186, -88], r: 14, lines: ["The brook comes all the way down from up there! It must be so tired."] },
  { id: 'downs', at: [138, 52], r: 13, lines: ["Sheep! Loads of sheep! It's like the sky fell over!"] },
  { id: 'reeds', at: [40, 84], r: 14, lines: ["Those reeds look like sausages on sticks. I'm going to stop looking before I get hungry."] },
];
const CHATTER = {
  any: [["Left foot, right foot. I'm really good at this.", 'Woof. (Four feet. Amateur.)'], ["Pawz, if you could talk, what would you say?", 'Woof. (I AM talking.)'], ["Do you think clouds know where they're going?", null], ["I've got a pebble in my shoe. I'm going to call it Kevin.", null], ["Is it just me, or did the Professor's mustache wave at us?", 'Wuff. (It smells of cheese. That is all I will say.)'], ["You know what's great about walking? You get to look at EVERYTHING.", 'Woof. (And smell it.)'], ["I bet there's a really good stick round here somewhere.", 'WOOF. (Say that word again. Slowly.)'], ["Shall I sing the walking song? Waaaalking, we are waaaalking...", 'Awoo. (There were no survivors.)']],
  dusk: [["The sky's gone the colour of peaches.", null], ["Everything's got a really long shadow. Look, I'm a GIANT!", 'Woof. (I am a horse.)']],
};
const deck = { any: [], dusk: [] };      // shuffled, so nothing repeats until everything's been said
export const chatter = (g) => { const k = g.sky.hour > 17.5 && Math.random() < 0.5 ? 'dusk' : 'any'; if (!deck[k].length) deck[k] = [...CHATTER[k]].sort(() => Math.random() - 0.5); return deck[k].pop(); };
export const talkLine = (kind) => pick(TALK[kind] || ["Hello there!"]);

// ---------------------------------------------------------------------------------- helpers
const nearestTrail = (x, z) => { let b = 0, d = 1e9; trailPts.forEach((t, i) => { const q = Math.hypot(t.x - x, t.z - z); if (q < d) { d = q; b = i; } }); return b; };
/** A spot beside the trail, on the side away from the lake. */
export function beside(x, z, off = 3) { const i = nearestTrail(x, z), t = trailPts[i], r = Math.hypot(t.x, t.z) || 1; return { x: t.x + t.x / r * off, z: t.z + t.z / r * off, h: Math.atan2(-t.x, -t.z), tx: t.x, tz: t.z }; }
const SPOTS = () => [{ x: 5.5, z: 160.5, h: Math.PI - 0.2, tx: 4, tz: 156 }, beside(-148, 58), beside(-121, -46, -3.4), beside(40, -152, 3.2), beside(150, 0, 3.2), { x: 5.5, z: 160.5, h: Math.PI - 0.2, tx: 4, tz: 156 }];
const HOURS = [8.4, 10.6, 13.2, 15.6, 17.4, 18.9, 20.7];
export const startOf = (step) => { const s = SPOTS()[Math.min(step, 5)]; return step ? { x: s.tx, z: s.tz, h: headingTo({ x: s.tx, z: s.tz }, s) } : { x: 22, z: 150, h: -Math.PI / 2 - 0.2 }; };

/** Wait at the Professor until Feetz comes over to talk, then run the briefing. */
async function briefing(g, i, lines, goalText) {
  const s = SPOTS()[i]; g.setProf(s); g.goal(goalText, V3(s.x, 0, s.z));
  await g.talkable(g.prof, 'Talk to the Professor');
  g.lock(true); g.pawz.follow(); g.player.act.lookAt = g.prof.head.getWorldPosition(V3()); await g.duo(g.player.act, g.prof);
  await g.say(lines); g.player.act.lookAt = null; g.free();
}

/** EEK! The camera whips round, Feetz leaves the ground, Pawz takes charge. */
async function fright(g, c, cry, after) {
  const F = g.player, f = F.pos; g.lock(true); g.ui.trust(null); c.script = true; c.a.stop(); c.a.lookAt(V3(f.x, f.y + 1, f.z)); g.pawz.stay(c.pos);
  F.act.heading = headingTo(f, c.pos); const h = F.heading, L = (d, s, y) => V3(f.x + Math.sin(h) * d + Math.cos(h) * s, f.y + y, f.z + Math.cos(h) * d - Math.sin(h) * s);
  const fc = L(3.1, 1.6, 1.3); fc.y = Math.max(fc.y, ground(fc.x, fc.z) + 1.0); g.cam.shot(fc, L(0, 0, 0.85), 48, 0.35); await g.wait(0.45);
  g.audio.sting(); g.bark('feetz', cry, 2.2); g.cam.shake = 0.5; g.after('fright');
  await F.act.play('fright', { fade: 0.06, hold: true }); await g.wait(0.5);
  const cp = c.pos , d = dist2(f, cp), side = V3(Math.cos(h), 0, -Math.sin(h));
  g.cam.shot(V3(f.x - Math.sin(h) * 1.7 + side.x * 1.5, f.y + 1.25, f.z - Math.cos(h) * 1.7 + side.z * 1.5), () => V3(cp.x, cp.y + Math.min(1, d * 0.05), cp.z), 34, 0.8);
  const t = clamp((d - 3.2) / d, 0.2, Math.min(0.72, 4.2 / d)); await Promise.race([g.pawz.goTo(f.x + (cp.x - f.x) * t, f.z + (cp.z - f.z) * t, { speed: 5 }), g.wait(5)]);
  g.pawz.stay(c.pos); g.pawz.bark(2); await g.wait(0.7);
  F.act.play('arise', { fade: 0.12, rate: 1.3 }).then(() => {}); const [fp, fm] = g.frame(f, g.pawz.pos, Math.max(3.9, dist2(f, g.pawz.pos) * 0.62 + 2.7), 1.5, 0.45); g.cam.shot(fp, V3(fm.x, fm.y + 0.55, fm.z), 44, 1.0);
  await g.wait(1.3); if (after) await g.say(after); g.free();
}

/** Win an animal's trust: near, slow and quiet is good. Running is not. Pawz can vouch for you once. */
async function approach(g, c, { need = 3.4, ease = 1, spook = 'Eep! Too fast! Slowly, slowly...', hint = true, notice = 17 } = {}) {
  const F = g.player; let trust = 0.12, vouched = false, told = 0, cool = 0; c.script = true; g.pawz.follow();
  g.sendPawz = () => {
    if (vouched) { g.bark('pawz', 'Woof. (I already put in a good word.)', 2.4); return; } vouched = true;
    const a = headingTo(c.pos, F.pos); g.pawz.goTo(c.pos.x + Math.sin(a) * 2, c.pos.z + Math.cos(a) * 2, { speed: 2.2 }).then(async () => { if (!g.sendPawz) return; g.pawz.stay(c.pos); g.pawz.act.play('wag', { loops: 2 }); g.audio.voice('pawz', 'wuff'); g.bark('pawz', 'Snff. Wuff. (This one with the hair is all right.)', 3); trust = Math.min(1, trust + 0.24); await g.wait(2.6); if (g.sendPawz) g.pawz.follow(); });
  };
  await g.until((dt) => {
    const d = dist2(F.pos, c.pos), sp = F.speed; cool -= dt; c.look.set(F.pos.x, F.pos.y + 1, F.pos.z); c.a.lookAt(c.look);
    if (d < notice + 6) g.ui.trust(trust, c.kind, d); else g.ui.trust(null);
    if (d > notice || cool > 0) return false;
    if (sp > 3 || F.air) trust -= dt * 0.55; else if (sp > 1.35) trust -= d < 9 ? dt * 0.13 : -dt * 0.03; else trust += dt * (0.075 + 0.13 * (1 - d / notice)) * ease;
    trust = clamp(trust, 0, clamp(1.22 - d / notice * 0.95, 0.3, 1));
    if ((sp > 3 && d < 10) || trust <= 0) { trust = 0.15; cool = 3; c.flee(F.pos, 11); g.audio.critter(c.kind, c.pos); g.bark('feetz', spook, 2.6); return false; }
    if (hint && told === 0 && d < 12 && sp > 1.3) { told = 1; g.ui.hint(g.touch ? 'Push the stick gently, or tap Tiptoe' : 'Press C to tiptoe. Standing still helps too.'); }
    return trust >= 0.99 && d < need;
  });
  g.sendPawz = null; g.ui.trust(null);
}

/** The good bit: face each other, say something, take a photo for the journal. */
async function befriend(g, c, key, lines, { dist = 2.5, move } = {}) {
  const F = g.player; g.lock(true); g.ui.trust(null); c.script = true; c.a.stop(); F.speed = 0; g.audio.jingle(); g.hearts(c.pos);
  const h = headingTo(F.pos, c.pos), d = dist2(F.pos, c.pos); F.act.heading = h; if (d > dist + 1) await F.goTo(c.pos.x - Math.sin(h) * dist, c.pos.z - Math.cos(h) * dist, 0);
  F.act.lookAt = c.pos; const s = d < 9 ? 1 : 1.3; g.pawz.goTo(F.pos.x + Math.cos(h) * 1.0 + Math.sin(h) * 0.5, F.pos.z - Math.sin(h) * 1.0 + Math.cos(h) * 0.5, { near: 0.35 }).then(() => g.pawz.stay(c.pos));
  g.photoShot(F.act, c, s); if (move) c.act(move); await g.wait(1.4);
  await g.say(lines); await g.photo(key); F.act.play('cheer', { loops: 1 }); g.pawz.act.play('wag', { loops: 2 }); g.audio.critter(c.kind, c.pos); await g.wait(2.4);
  F.act.lookAt = null; g.pawz.follow(); g.free(); c.script = false;
}

// ---------------------------------------------------------------------------------- chapters
const CH = [
  // 1. The rabbit
  async (g) => {
    await briefing(g, 0, [
      'P: Ah! Feetz! And the noble Pawz! Splendid. I require somebody with excellent legs.', 'F: I have TWO!', 'P: Precisely the number I was hoping for. I am writing a Field Guide to this valley, and I need to meet everyone in it.',
      'P: Begin with the Lesser Whiskered Meadow Beast. Follow the trail west to Buttercup Meadow. And approach it SLOWLY.', 'F: Is it dangerous?', 'P: It has enormous teeth.', '*: The mustache sneezes.', 'F: ...Did your mustache just sneeze?', 'P: Pollen. Off you trot!'], 'Say hello to the Professor');
    g.goal('Follow the trail to Buttercup Meadow', V3(P.meadow.x, 0, P.meadow.z)); const c = await g.animal('rabbit'); c.script = true;
    g.ui.hint(g.touch ? 'Drag to look around. Push the stick to walk.' : 'WASD to walk, Shift to run, drag to look around');
    await g.until(() => dist2(g.player.pos, c.home) < 13.5);
    c.act('periscope'); await fright(g, c, 'AAAH! IT HAS EARS!', ['F: Is it gone? Is it huge?', 'W: Woof. (It is a rabbit.)', 'F: ...Oh. It\'s a very SMALL Meadow Beast.', 'W: Wuff. (Go slowly. Be a bush. I will vouch for you.)']);
    g.goal('Tiptoe up to the rabbit', c.pos); if (!g.touch) g.later(5, () => g.ui.hint('Press Q to let Pawz put in a good word'));
    await approach(g, c); await befriend(g, c, 'rabbit', ['F: Hello, tiny one. I\'m Feetz. I\'m sorry I screamed at your ears.', 'F: They\'re really excellent ears.', 'W: Woof. (Mine are also available for compliments.)'], { move: 'binky', dist: 1.7 });
  },
  // 2. The goat
  async (g) => {
    await briefing(g, 1, [
      'F: Professor?! How did you get here before us?', 'P: Shortcuts.', 'F: But there\'s only one path!', 'P: Marvellous work on the rabbit. Now, a delicate matter. Something horned has made off with my left sock.', 'P: It fled up Grumbletop Hill. I would go myself, but, well. One cold foot.',
      '*: The mustache shuffles slightly to the left.', 'F: It MOVED.', 'P: Wind.', 'F: There isn\'t any wind!', 'P: Then it is terribly good at it. Onwards! Upwards!'], 'Tell the Professor about the rabbit');
    g.goal('Climb Grumbletop Hill and find the sock', V3(P.hill.x, 0, P.hill.z)); const c = await g.animal('goat'); c.script = true; g.sock(c.home.x + 0.5, c.home.z + 0.4);
    await g.until(() => dist2(g.player.pos, c.home) < 11); c.act('headshake');
    await fright(g, c, 'IT\'S GOT KNIVES ON ITS HEAD!', ['F: Pawz! It\'s standing on the sock! It\'s GUARDING the sock!', 'W: Woof. (It is a goat. It is bored.)', 'W: Woof woof. (You know what is never boring?)', 'F: ...A stick?', 'W: WOOF.']);
    g.dropStick(g.player.pos); g.goal('Throw a stick for Pawz', c.pos); g.ui.hint(g.touch ? 'Tap Throw when there\'s a stick at your feet' : 'Press F to scoop up a stick and throw it');
    g.needStick = true; await g.event('thrown'); g.needStick = false; g.later(0.5, () => { c.a.lookAt(g.pawz.pos); }); await g.event('fetched');
    g.lock(true); g.cam.release(); const s = g.player.pos, a = headingTo(c.pos, s) + 1.2; c.act('bleat'); g.audio.critter('goat', c.pos); c.go(c.home.x + Math.sin(a) * 4.5, c.home.z + Math.cos(a) * 4.5, 1);
    await g.say(['F: It liked that! It\'s coming to have a look!', 'W: Woof. (Everyone likes that. It is the greatest thing there is.)']); g.free();
    g.goal('Get the sock back', V3(c.home.x, 0, c.home.z)); await g.talkable({ pos: g.props.sock.position }, 'Rescue the sock', 1.8); g.lock(true); await g.player.act.play('pick', { rate: 1.3, at: [{ t: 0.55, fn: () => { g.props.sock.visible = false; g.audio.pop(); } }] }); g.free();
    await befriend(g, c, 'goat', ['F: Thank you for looking after the sock. It\'s a bit chewed. That\'s fine.', 'F: You\'ve got the best garden in the whole valley up here!', 'W: Woof. (Nice view. Terrible sticks.)'], { move: 'headshake' });
  },
  // 3. The fox
  async (g) => {
    await briefing(g, 2, [
      'F: One sock! Slightly goat-flavoured.', 'P: My hero! Both of my feet salute you.', 'P: Next: the Whispering Woods, away to the north. Something in there keeps moving my biscuits.', 'F: A thief?', 'P: A shy one. It will bolt at the sight of a person. But a dog...', 'W: Woof? (Yes? Go on?)', 'P: A dog might make introductions.',
      'F: Professor, did your mustache just eat that biscuit?', 'P: What biscuit?', '*: There is no longer a biscuit.'], 'Bring the sock to the Professor');
    g.goal('Walk to the Whispering Woods', V3(P.woods.x, 0, P.woods.z)); const c = await g.animal('fox'); c.script = true;
    await g.until(() => dist2(g.player.pos, c.home) < 13); c.act('listen');
    await fright(g, c, 'SOMETHING ORANGE IS LOOKING AT US!', ['F: Oh! A fox! It\'s all tail!', 'F: It looks like it wants to run away. I know that look. I DO that look.', 'W: Woof. (Leave this one to a professional.)']);
    g.goal('Send Pawz to say hello', c.pos); g.ui.hint(g.touch ? 'Tap the Pawz button' : 'Press Q to send Pawz over'); g.pawz.follow();
    await new Promise((r) => { g.sendPawz = r; }); g.sendPawz = null; g.lock(true);
    const m = c.home, F = g.player.pos, h = headingTo(F, m); g.cam.shot(V3(F.x - Math.sin(h) * 1.5 + Math.cos(h) * 1.3, F.y + 2.0, F.z - Math.cos(h) * 1.5 - Math.sin(h) * 1.3), () => V3((g.pawz.pos.x + c.pos.x) / 2, c.pos.y + 0.4, (g.pawz.pos.z + c.pos.z) / 2), 38, 0.9);
    await Promise.race([g.pawz.goTo(c.pos.x - Math.sin(h) * 1.6, c.pos.z - Math.cos(h) * 1.6, { speed: 2 }), g.wait(7)]); g.pawz.stay(c.pos); g.pawz.act.play('eat', { rate: 2 }); g.bark('pawz', 'Snff snff. Wuff? (Tag?)', 2); await g.wait(1.6); c.act('pounce'); await g.wait(1.0); g.bark('pawz', 'WOOF! (TAG!)', 1.6); g.pawz.bark(2);
    const w = { x: P.woods.x, z: P.woods.z }; let t = 0, k = 9; const a0 = headingTo(w, c.pos); await g.until((dt) => { t += dt; k += dt; if (k > 0.25) { k = 0; const a = a0 + t * 1.15; c.a.moveTo(V3(w.x + Math.sin(a + 0.9) * 4.6, 0, w.z + Math.cos(a + 0.9) * 4.6), { speed: 4.4 }); g.pawz.goTo(w.x + Math.sin(a + 0.1) * 4.6, w.z + Math.cos(a + 0.1) * 4.6, { speed: 4.9, near: 0.1 }); } return t > 7.5; });
    c.a.stop(); g.pawz.stay(c.pos); c.act('sit'); await g.say(['F: They\'re playing! They\'re playing TAG!', 'W: Hff. Hff. Woof. (Fox is acceptable. You may come over. QUIETLY.)']); g.free();
    g.goal('Tiptoe over to the fox', c.pos); await approach(g, c, { ease: 1.7, hint: false, spook: 'Oops! Come back, orange friend!' });
    await befriend(g, c, 'fox', ['F: Hello, fox. We match! Look: orange. Orange.', 'F: Did you move the Professor\'s biscuits?', '*: The fox looks deeply offended.', 'F: Then who DID?'], { dist: 2 });
  },
  // 4. The bear
  async (g) => {
    await briefing(g, 3, [
      'F: The fox says it wasn\'t the biscuits.', 'P: Did it? How curious. How very... let us change the subject.', 'P: Across the brook lives the Honourable Bear of Bumbleberry. I should like her portrait for page forty.', 'F: A BEAR bear?', 'P: The bearest. She is quite charming provided one does not arrive empty-handed.', '*: Squeak.', 'F: Your mustache SQUEAKED.', 'P: New shoes.'], 'Report to the Professor');
    g.goal('Cross the bridge to Bumbleberry Brook', V3(P.brook.x, 0, P.brook.z)); const c = await g.animal('bear'); c.script = true;
    await g.until(() => dist2(g.player.pos, c.home) < 17); c.act('standup');
    g.audio.critter('bear', c.pos); await fright(g, c, 'BEAR BEAR BEAR BEAR BEAR!', ['F: That\'s not an animal, that\'s a HILL with a FACE!', 'W: ...Woof. (All right. That one is quite big.)', 'W: Snff. Snff snff. (But her tummy is rumbling. Follow my nose.)', 'F: You\'ve got blue on your nose. Pawz, is that... BERRIES?']);
    g.berryGoal = 0; const bs = g.props.berries; c.script = false; g.pawz.follow();
    const next = () => { const b = bs.filter((q) => q.full).sort((p, q) => dist2(p, g.player.pos) - dist2(q, g.player.pos))[0]; g.goal(`Pick bumbleberries by the trail  ${g.berryGoal}/3`, V3(b.x, 0, b.z)); return b; };
    bs.forEach((b) => { b.full = true; b.mesh.visible = true; });
    while (g.berryGoal < 3) { const b = next(); g.berryAt = b; await g.event('berry'); }
    await g.say(['F: Three big handfuls! My pockets are going to be blue FOREVER.', 'W: Woof. (Now. No running. No screaming. No being you.)']);
    g.goal('Tiptoe back to the bear with the berries', c.pos); c.go(c.home.x, c.home.z);
    await approach(g, c, { need: 6.2, ease: 1.6, hint: false, notice: 20, spook: 'Sorry! Sorry, Your Bearness!' });
    g.lock(true); const F = g.player, h = headingTo(F.pos, c.pos), px = F.pos.x + Math.sin(h) * 1.0, pz = F.pos.z + Math.cos(h) * 1.0; F.act.heading = h; await F.act.play('pick', { rate: 1.1, at: [{ t: 0.7, fn: () => { g.props.pile.position.set(px, ground(px, pz), pz); g.props.pile.visible = true; g.audio.pop(); } }] });
    await F.goTo(F.pos.x - Math.sin(h) * 1.6, F.pos.z - Math.cos(h) * 1.6, 0); F.act.heading = h; g.photoShot(F.act, c, 1.5); c.go(px + Math.sin(h) * 1.35, pz + Math.cos(h) * 1.35); await g.until((dt, t) => dist2(c.pos, { x: px, z: pz }) < 1.9 || t > 9); c.a.stop(); c.act('eat', { duration: 4 }); await g.wait(3); g.props.pile.visible = false;
    await befriend(g, c, 'bear', ['F: She\'s eating them! She\'s got such nice manners!', 'F: You\'re not scary at all. You\'re just a lot.', 'W: Woof. (I knew that. I was being scared to keep you company.)'], { dist: 3.4, move: 'sit' });
  },
  // 5. The stag
  async (g) => {
    await briefing(g, 4, [
      'P: Page forty! And with all of your arms still attached! I am moved.', 'P: One page left. The King of the Valley comes down to Mirror Shore when the light turns gold.', 'F: How do we sneak up on a king?', 'P: You do not. That is the secret of it. You go there, you stand still, and you let him decide.', 'F: Standing still is my WORST thing.', '*: The mustache seems to be whispering to itself.', 'P: Hush, G... goodness, is that the time?', 'F: Were you about to say a name?', 'P: Run along!'], 'Tell the Professor about the bear');
    const S = P.shore, F = g.player, spot = V3(S.x, 0, S.z); g.goal('Walk past the downs to Mirror Shore', spot); const c = await g.animal('stag'); c.script = true; c.place(S.x - 16, S.z + 20, 2.2); if (gridHeight(c.pos.x, c.pos.z) < 0.3) c.place(S.x + 8, S.z + 18, 2.2); 
    await g.until(() => dist2(F.pos, spot) < 5); g.lock(true); g.cam.shot(V3(F.pos.x + 3.4, F.pos.y + 1.9, F.pos.z + 2.4), () => V3(c.pos.x, c.pos.y + 1, c.pos.z), 40, 1.4);
    F.act.heading = headingTo(F.pos, c.pos); await g.wait(1.4); await g.say(['F: (whispering) Pawz. PAWZ. He\'s got a whole TREE on his head.', 'W: (whispering) wuff. (sit. breathe. do not be interesting.)', 'F: I\'m not scared this time. Well. A bit. In a nice way.']); g.free(); g.pawz.goTo(F.pos.x + 0.9, F.pos.z + 0.4, { near: 0.3 }).then(() => g.pawz.stay(c.pos));
    g.goal('Stand very, very still', null); let calm = 0, k = 0; const from = c.pos.clone();
    await g.until((dt) => {
      const d = dist2(F.pos, c.pos); c.look.set(F.pos.x, F.pos.y + 1, F.pos.z); c.a.lookAt(c.look); k -= dt;
      if (F.speed > 0.2 || F.air) { if (calm > 0.2 && k <= 0) { k = 4; g.bark('feetz', pick(['(Feet! Stop it, feet!)', '(Still! I meant still!)']), 2); c.act('stomp'); } calm = Math.max(0, calm - dt * (F.speed > 3 ? 0.6 : 0.25)); if (F.speed > 3 && d < 9) { c.go(from.x, from.z, 2); calm = 0; } else c.a.stop(); }
      else { calm = Math.min(1, calm + dt * 0.075); if (d > 2.9 && calm > 0.12) c.a.moveTo(F.pos, { speed: c.gear[0] * 0.75 }); else if (d <= 2.9) c.a.stop(); }
      g.ui.trust(calm, 'deer', d); return d < 3.3 && calm > 0.5;
    });
    await befriend(g, c, 'deer', ['F: ...', 'F: Hello, Your Majesty.', '*: For a moment nobody in the whole valley says anything at all.', 'W: ...wuff. (...good walk.)'], { dist: 2.6 });
  },
  // 6. The mustache
  async (g) => {
    await briefing(g, 5, [
      'F: Professor! We met the KING! He just walked up! We didn\'t do ANYTHING!', 'P: Then you have learned the hardest thing in the entire Field Guide.', 'P: Rabbit, goat, fox, bear and king. My book is finished. Unless... hm. There is one more page.', 'F: Is it about your mustache?', 'P: What makes you say that?', 'F: It sneezed. It moved. It ate a biscuit. It SQUEAKED.', 'W: Woof. (It smells of cheese. I have been saying so ALL DAY.)', 'P: ...Very well. Gerald? They know.'], 'Walk home to camp');
    const c = await g.animal('rat'), p = g.prof.pos, h = g.prof.heading; g.lock(true); c.script = true; c.hidden = false; const gx = p.x + Math.sin(h) * 1.0 - Math.cos(h) * 0.2, gz = p.z + Math.cos(h) * 1.0 + Math.sin(h) * 0.2; g.prof.play('talk'); g.poof(V3(p.x, p.y + 1.35, p.z)); c.place(gx, gz, h); g.audio.critter('rat', c.pos);
    g.cam.shot(V3(gx + Math.sin(h) * 0.72 + Math.cos(h) * 0.36, p.y + 0.26, gz + Math.cos(h) * 0.72 - Math.sin(h) * 0.36), V3(gx, p.y + 0.03, gz), 34, 0.9); c.act('rear'); await g.wait(2.2);
    await g.say(['F: THERE WAS A RAT IN YOUR MUSTACHE!', 'P: BEHIND it. The mustache is entirely real. Gerald rents.', 'F: He knew all the shortcuts, didn\'t he? THAT\'S how you kept beating us!', 'P: Finest navigator in the business. Paid in biscuits.', 'W: Woof. (I would like it noted that I was right.)']);
    c.o.roam = 0; g.player.act.lookAt = c.pos; g.photoShot(g.player.act, { pos: c.pos, kind: 'rat' }, 0.8); await g.wait(1); await g.photo('rat');
    g.prof.play('slam', { rate: 1.1 }); g.later(1.4, () => g.audio.jingle(true)); await g.duo(g.player.act, g.prof); g.player.act.play('cheer', { loops: 2 }); g.pawz.bark(3); await g.say(['P: To Feetz and Pawz! The finest walkers in the valley!', 'F: Can we go again tomorrow?', 'P: My dear Feetz. The trail is a circle. You may go again NOW.']); g.free(); c.script = true;
    await g.ui.ending(g);
  },
];

export async function runStory(g) {
  g.sky.setHour(HOURS[g.save.step], true); if (g.save.step > 0) g.sky.setHour(HOURS[Math.min(6, g.save.step)]);
  while (g.save.step < CH.length) { const i = g.save.step; await CH[i](g); g.save.step++; g.persist(); g.sky.setHour(HOURS[g.save.step]); }
  // afterwards: a free walk, any time of day
  g.setProf(SPOTS()[5]); const r = await g.animal('rat'); r.hidden = false; r.script = false; if (dist2(r.pos, P.camp) > 12) r.place(g.prof.pos.x + 0.9, g.prof.pos.z - 0.6); r.home.set(r.pos.x, 0, r.pos.z); r.o.roam = 1.2;
  g.goal('Go for a walk, just because', null); g.freeWalk = true;
  for (;;) { await g.talkable(g.prof, 'Chat with the Professor'); g.lock(true); await g.duo(g.player.act, g.prof); await g.say(pick([['P: Off again? Splendid. Gerald recommends the hill at sunrise.', 'F: Thanks, Gerald!'], ['F: Is that... a different mustache?', 'P: Same mustache. Fresh tenant arrangement.'], ['P: Your journal still has room in it, you know.', 'F: I\'ll find EVERYTHING.']])); g.free(); g.sky.setHour(g.sky.hour > 19 ? 30.4 : g.sky.hour + 3); await g.wait(2); }
}
