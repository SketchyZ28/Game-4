// =========================================================
// STORY.JS - story mode: travel across the land with a crew of five.
// Land 1 is The Notebook: lined paper, pencil trees, and doodles that came to life.
// Land 2, The Lost Ruins, is in ruins.js. Copy that file to make another land.
// =========================================================
const LANDS = [   // seven lands, one per starter. Only lands with a level can be played
  { name: 'The Notebook', home: 'inkwell', level: 'notebook', x: 90, y: 250 }, { name: 'The Lost Ruins', home: 'thief', level: 'ruins', x: 215, y: 130 }, { name: 'Ember Peak', home: 'cinderfist', level: 'ember', x: 350, y: 235 }, { name: 'Sugarcoat', home: 'brittle', level: 'candy', portal: true, x: 470, y: 256 }, { name: 'Blueprint City', home: 'patch', level: 'robots', portal: true, x: 884, y: 56 }, { name: 'Goldgate Castle', level: 'castle', home: 'gilded', x: 475, y: 110 },
  { name: 'Clockwork Theater', level: 'theater', home: 'marionette', x: 610, y: 225 }, { name: 'Truce Harbor', level: 'harbor', home: 'truce', x: 745, y: 120 }, { name: 'Moonlit Lake', level: 'lake', home: 'moonfeather', x: 880, y: 200 },
  // pg: 1 is the second page of the map. Any number of pages can follow, with up to about nine lands on each. Leave out level and a land shows as still being drawn
  { name: 'The Edge of the Page', level: 'edge', home: 'original', pg: 1, x: 150, y: 140 }, { name: 'The Songbook', level: 'song', home: 'viva', pg: 1, x: 385, y: 120 }, { name: 'The Cookbook', level: 'cook', home: 'pepper', pg: 1, x: 610, y: 225 }, { name: 'The Atlas', level: 'atlas', home: 'dot', pg: 1, x: 820, y: 105 }, { name: 'The Photo Album', level: 'album', home: 'poppy', pg: 1, x: 850, y: 262 }, { name: 'The Field Guide', level: 'wood', home: 'nutt', pg: 1, x: 605, y: 84 },
  { name: 'The Flight Log', level: 'flight', home: 'moonfeather', pg: 2, x: 190, y: 150 }, { name: 'The Seed Catalog', level: 'garden', home: 'pepper', pg: 2, x: 430, y: 130 }
];
const NOTEBOOK = {
  id: 'notebook', name: 'The Notebook', end: 7000, song: 'notebook', bossSong: 'notebook-boss', pet: 'blot', boss: 'king', bossName: 'THE SCRIBBLE KING', found: 'Lost pages', foundPop: 'LOST PAGE', outPop: 'ERASED!', boom: 'SCRAWL!!', winPop: 'SCRIBBLED OUT!!',
  intro: [['inkwell', 'Doodles. Hundreds of them, and every one is terrified.'], [['truce', 'gilded'], 'Scared things still bite. Stay close.']], bossSay: ['inkwell', 'The Scribble King! When he crashes, he gets dizzy. Hit him then!'],
  won: 'The Notebook is quiet. The road to The Lost Ruins is open.', lost: 'The doodles got you this time. You keep every gem you found.',
  ground: [[-400, 1560, 0], [1720, 2760, 0], [2930, 3360, -70], [3530, 4760, 0], [5230, 7100, 0]],   // [left, right, height]
  plats: [[620, -130, 190], [860, -240, 170], [1330, -140, 170], [2000, -140, 200], [2260, -255, 180], [2560, -140, 160], [3145, -215, 170], [3800, -140, 190], [4060, -260, 200], [4400, -150, 180], [5560, -150, 200], [6250, -170, 190], [6700, -170, 190]],
  lift: [[4995, -40, 170, 130, 0.016]],                                                                // [x, height, width, travel, speed]
  gems: [[250, -40, 5], [560, -185, 4], [800, -295, 4], [1590, -150, 3], [1930, -195, 4], [2200, -310, 4], [2790, -160, 3], [3080, -270, 4], [3400, -170, 3], [3740, -195, 4], [4000, -315, 4], [4900, -150, 4], [5320, -40, 6], [5500, -205, 4]],
  pages: [[930, -330], [3145, -330], [4100, -385]],                                                   // three lost pages
  waves: [   // walk past x and the screen locks between l and r until every doodle is gone
    { x: 760, l: 330, r: 1500, foes: [['scribble', 1150], ['scribble', 1280], ['scribble', 1400]], more: [['plane', 1250], ['scribble', 480], ['scribble', 1420]], egg: 1050 },
    { x: 2200, l: 1740, r: 2740, foes: [['scribble', 2480], ['plane', 2350], ['plane', 2620], ['scribble', 1850]], more: [['eraser', 2600], ['scribble', 1900], ['plane', 2050]] },
    { x: 4050, l: 3550, r: 4740, foes: [['eraser', 4450], ['scribble', 4300], ['plane', 4200]], more: [['eraser', 3700], ['plane', 3900], ['plane', 4500], ['scribble', 4600], ['eraser', 4550]] },
    { x: 6050, l: 5420, r: 6980, boss: true, foes: [['king', 6560]], more: [] }
  ],
  strays: [['scribble', 480], ['scribble', 1900], ['plane', 3100], ['scribble', 3700], ['scribble', 5450], ['plane', 5650]]
};
const FOES = {
  scribble: { name: 'Scribble', hp: 16, size: 0.56, weight: 0.8, xp: 6, gems: 2, color: '#2a2f45' }, plane: { name: 'Paper Plane', hp: 9, size: 0.5, weight: 0.8, xp: 6, gems: 2, color: '#5aa0e8', fly: true },
  eraser: { name: 'Eraser', hp: 58, size: 1.25, weight: 1.9, xp: 16, gems: 5, color: '#ff8fb0', heart: true }, king: { name: 'The Scribble King', hp: 460, size: 2.7, weight: 99, xp: 60, gems: 40, color: '#e0342b', boss: true }
};
const LEVELS = { notebook: NOTEBOOK }, MOBS = {};   // MOBS: how the other lands' monsters think and look
const PETS = {};
const RIDE_LEVEL = 3, xpNeed = lv => 18 + lv * 12;

// ---- saved on this device ----
const SAVE = { gems: 0, cleared: 0, pages: [], pet: null, best: 0, at: null, wear: {}, own: null, pets: [], lands: {}, land: 0, seen: {} };
try { Object.assign(SAVE, JSON.parse(localStorage.getItem('urs-save') || '{}')); } catch (e) {}
if (SAVE.pet) { const i = SAVE.pets.findIndex(p => p.id === SAVE.pet.id); if (i < 0) SAVE.pets.push(SAVE.pet); else SAVE.pets[i] = SAVE.pet; }
const record = id => id === 'notebook' ? SAVE : SAVE.lands[id] || (SAVE.lands[id] = { cleared: 0, pages: [], best: 0 });   // what you have done in each land
const keep = () => { try { localStorage.setItem('urs-save', JSON.stringify(SAVE)); } catch (e) {} };

let S = null;   // the level being played
const boil = t => Math.floor(t / 8) % 3;   // doodles are redrawn a little differently 8 times a second, like a flipbook
const Story = {
  // ---------------- starting ----------------
  start(from = 0) {
    Story.won = null;
    const L = LEVELS[LANDS[SAVE.land] && LANDS[SAVE.land].level] || NOTEBOOK, old = from ? S : null;
    startMatch([{ slot: 0, id: 'buddy', cpu: true }, { slot: 1, id: 'buddy', cpu: true }], STAGES[0], { ...opts, stocks: 3, random: false, pets: false });
    G.count = 0; G.story = true; G.plats = Story.plats(L); G.bits = Story.bits(L);
    const at = Story.back2 ? SAVE.at : null; Story.back2 = false; S = { L, en: [], items: [], wave: -1, done: from, lock: null, lives: 5, t: at ? at.t : old ? old.t : 0, got: at ? at.got : old ? old.got : 0, pages: at ? [...record(L.id).pages] : old ? old.pages : [], tip: null, tips: [], go: 0, clear: 0, boss: null, seen: old ? old.seen : {} };
    if (L.begin) L.begin(); const x0 = from ? L.waves[from - 1].x : 60;
    G.f = Story.crew().map((s, i) => { const f = makeFighter(s.slot, s.id, s.cpu, 0); f.x = x0 - i * 46; f.face = 1; f.y = -60; f.ground = null; f.hp = 100; f.safe = x0; f.inv = 60; return f; });
    for (const [x, y, n] of L.gems) for (let i = 0; i < n; i++) if (x > x0 - 200) S.items.push({ k: 'gem', x: x + i * 36, y, v: 5, t: i * 7 });
    L.pages.forEach(([x, y], i) => { if (!S.pages.includes(i) && x > x0 - 700) S.items.push({ k: 'page', x, y, i, t: 0 }); });
    for (const [k, x] of L.strays) if (x > x0 + 300 || (!from && x > 300)) Story.spawn(k, x, true);
    G.f.forEach((f, i) => { if (i) f.pet = Pets.make(f); });   // everyone's baby pet comes along
    if (SAVE.pet) Story.givePet(); if (from && !Story.owns(L.pet)) Story.egg(x0 + 60);
    cam.x = x0; cam.y = -170; show(null); Sound.song(L.song);
    if (!from) { const me = G.f[0].c.id, [[a, one], [bs, two]] = L.intro; Story.say(a, one); Story.say(me === a ? bs[0] : me, two); }
    if (document.activeElement) document.activeElement.blur();
  },
  bits: L => (L.bits || []).map(([k, x, y, w]) => ({ k, x, y, w: w || 0, t: 0 })),
  owns: id => SAVE.pets.some(p => p.id === id),
  plats: L => [...L.ground.map(([a, b, y], i) => ({ x: (a + b) / 2, y, w: b - a, solid: true, dx: 0, d: 900, sd: i + 1 })), ...L.plats.map(([x, y, w, hid]) => hid ? { x, y, w, dx: 0, hid } : { x, y, w, dx: 0 }), ...(L.crumble || []).map(([x, y, w]) => ({ x, y, w, dx: 0, by: y, cr: true, ct: 0 })), ...(L.sink || []).map(([x, y, w]) => ({ x, y, w, dx: 0, by: y, sk: true })), ...(L.piston || []).map(([x, y, w, a]) => ({ x, y, w, dx: 0, by: y, pi: a })), ...(L.wheel || []).flatMap(([cx, cy, R, n, v, w]) => Array.from({ length: n }, (q, i) => ({ x: cx + Math.cos(i / n * 6.283) * R, y: cy + Math.sin(i / n * 6.283) * R, w, dx: 0, wh: [cx, cy, R, i / n * 6.283, v] }))), ...(L.raft ? [{ x: L.raft.from, y: 0, w: L.raft.w, dx: 0, solid: true, raft: true, d: 90 }] : []), ...L.lift.map(([x, y, w, mx, sp]) => ({ x, y, w, mx, sp, bx: x, dx: 0 }))],
  crew() { const n = opts.friends; return slots.filter((s, i) => i === 0 || !s.cpu || slots.slice(1, i + 1).filter(q => q.cpu).length <= n - slots.slice(1).filter(q => !q.cpu).length); },
  bots(n) { opts.friends = clamp(n, 0, 4); try { localStorage.setItem('urs-bots', opts.friends); } catch (e) {} Sound.select(); Story.crewCards(); },
  tidy() {   // no twins in the crew: a bot who finds somebody already playing them picks another character. Bots staying at home don't count
    const on = Story.crew(), used = new Set(on.filter(s => !s.cpu).map(s => s.id)); for (const s of on) if (s.cpu) { if (used.has(s.id)) { let i = FIGHTERS.findIndex(f => f.id === s.id); for (let k = 0; k < FIGHTERS.length && (used.has(FIGHTERS[i].id) || !Friends.has(FIGHTERS[i]) || on.some(q => q !== s && q.id === FIGHTERS[i].id)); k++) i = (i + 1) % FIGHTERS.length; s.id = FIGHTERS[i].id; } used.add(s.id); }
  },
  humans: () => G.f.filter(f => !f.cpu), leader() { const h = Story.humans(); return h.find(f => !(f.dead > 0)) || h[0]; },
  floorAt(x) { let b = null, d = 1e9; for (const p of G.plats) if (p.solid) { const q = Math.max(0, Math.abs(x - p.x) - p.w / 2); if (q < d) { d = q; b = p; } } return b; },
  say(id, s, now) { if (now) S.tips = []; S.tips.push({ id, s, t: 0 }); },
  spawn(k, x, quiet) {
    const F = FOES[k], g = Story.floorAt(x), o = { en: true, kind: k, team: 'foe', x, y: F.fly ? g.y - 210 : g.y - (quiet ? 1 : 260), vx: 0, vy: 0, face: -1, c: { id: k, color: F.color, pow: 1, weight: F.weight, boom: S.L.boom }, size: F.size, hp: F.hp * (F.boss ? 1.28 + G.f.length * 0.06 : 0.95 + G.f.length * 0.08) * [1, 1.12, 1.22][G.level], pct: 0, meter: 0, dealt: 0, stocks: 1, dead: 0, inv: quiet ? 0 : 16, stun: 0, flash: 0, cpu: true, ground: null, t: rand(0, 60), cd: 0, st: 'idle', n: 0, slot: 9, seed: Math.random() * 99, buf: {} };
    if (F.boss) { S.boss = o; o.st = 'enter'; } S.en.push(o); if (!quiet) for (let i = 0; i < 6; i++) fx.push({ k: 'smoke', x: x + rand(-25, 25), y: o.y - rand(0, 50), r: rand(10, 20), t: 0, life: 24 }); return o;
  },
  egg(x) { S.items.push({ k: 'egg', x, y: Story.floorAt(x).y - 330, vy: 0, t: 0 }); },
  givePet() { const f = G.f[0], mk = p => { const q = Pets.make(f); q.kind = p.id; q.level = p.lv; return q; }; f.pet = mk(SAVE.pet); const o = [...SAVE.pets].reverse().find(p => p !== SAVE.pet); f.pal = o ? mk(o) : null; },   // the pet you picked, and another one trailing behind
  xp(n) {
    const p = SAVE.pet, f = G.f[0]; if (!p || !f.pet) return; p.xp += n;
    for (const q of SAVE.pets) if (q !== p) { q.xp += n * 0.5; while (q.xp >= xpNeed(q.lv)) { q.xp -= xpNeed(q.lv); q.lv++; if (f.pal && f.pal.kind === q.id) f.pal.level = q.lv; } }   // the others learn by watching
    while (p.xp >= xpNeed(p.lv)) { p.xp -= xpNeed(p.lv); p.lv++; f.pet.level = p.lv; Game.pop(f.pet.x, f.pet.y - 40, p.name.toUpperCase() + ' LEVEL ' + p.lv + '!', '#7fe3ff', true); Sound.full(); Game.spark(f.pet.x, f.pet.y, '#7fe3ff', 24, 9); if (p.lv === RIDE_LEVEL) Story.say(f.c.id, p.name + ' is big enough to ride! Tap RIDE, or press R.'); }
    keep();
  },
  canRide: f => f.pet && f.pet.kind && f.pet.level >= RIDE_LEVEL,

  // ---------------- called by the fight engine ----------------
  onHit(by, o, dmg) {
    if (o.en) { if (by.cpu && !by.en) o.pct -= dmg * 0.38; if (by.ride && by.pet && by.pet.kind === 'toast') o.pct += dmg * 0.3; if (o.st === 'dizzy') o.pct += dmg * 0.5; if (o.pct >= o.hp) Story.kill(o, by); return; }
    if (G.level === 0) o.pct -= dmg * 0.35; else if (G.level === 2) o.pct += dmg * 0.18; if (o.ride && o.pet && o.pet.kind === 'pebble') o.pct -= dmg * 0.3; if (o.pct >= o.hp) Story.down(o);
  },
  kill(o, by) {
    if (o.stocks <= 0) return; const F = FOES[o.kind], y = o.y - 46 * o.size; o.stocks = 0; if (by && by.kos !== undefined) by.kos++;
    Game.blast(o.x, y, 46 + 50 * o.size, F.boss ? '#ffe14d' : F.color); fx.push({ k: 'shred', x: o.x, y, c: F.color, r: 40 * o.size, t: 0, life: 40 });
    for (let i = 0; i < F.gems; i++) S.items.push({ k: 'gem', x: o.x, y: y, vx: rand(-4, 4) * (F.boss ? 2.4 : 1), vy: rand(-11, -5), v: 5, t: 0, drop: true }); if (F.heart) S.items.push({ k: 'heart', x: o.x, y, vx: 0, vy: -8, t: 0, drop: true });
    Story.xp(F.xp); if (F.boss) { S.clear = 1; Game.shake(30); Sound.ko(); S.en.forEach(e => { if (e !== o && e.stocks > 0) Story.kill(e, null); }); shots = []; Game.pop(o.x, y - 120, S.L.winPop, '#ffe14d', true); }
  },
  down(f) {   // out of health
    if (f.dead > 0 || S.clear) { if (S.clear) f.pct = Math.min(f.pct, 99); return; } Object.assign(f, { dead: f.cpu ? 260 : 110, pow: null, strs: null, atk: null, beam: 0, stun: 0, launch: false, ledge: 0, dodge: 0, ride: false }); fx.aim = null;
    Game.blast(f.x, f.y - 50, 90, f.c.color); Sound.ko(); Game.pop(f.x, f.y - 90, S.L.outPop, '#ff5a4d', true); if (!f.cpu) { S.lives--; Input.rumble(f.slot, 350, 1); }
  },
  fell(f) {   // into the gap between the pages
    if (S.clear) { f.pct = 0; } else { f.pct += f.cpu ? 0 : 14; if (f.pct >= f.hp) { Story.down(f); return; } } const b = f.cpu ? Story.leader() : null;
    if (!b) { const m = Story.floorAt(f.safe); f.safe = clamp(f.safe, m.x - m.w / 2 + 50, m.x + m.w / 2 - 50); }   // the raft may have moved on
    Object.assign(f, { x: b ? b.x - 30 : f.safe, y: (b ? b.y : Story.floorAt(f.safe).y) - 230, vx: 0, vy: 0, ground: null, stun: 0, launch: false, pow: null, strs: null, beam: 0, atk: null, ledge: 0, inv: 80, jumps: 1, rise: 1, airDodge: 1 });
  },
  back(f) {   // returns after being knocked out
    if (!f.cpu && S.lives < 0) { f.dead = 2; if (Story.humans().every(h => h.dead > 0)) Story.fail(); return; }
    const l = Story.leader(), x = l && l !== f && !(l.dead > 0) ? l.x : f.safe; Object.assign(f, { x, y: Story.floorAt(x).y - 330, vx: 0, vy: 0, pct: 0, inv: 140, stun: 0, launch: false, ground: null, jumps: 1, rise: 1, airDodge: 1, atk: null, last: null });
  },
  fail() { G.mode = 'over'; Story.end(false); },

  // ---------------- every frame ----------------
  step() {
    S.t++; const H = Story.humans(), live = H.filter(f => !(f.dead > 0)), L = S.L, lead = Story.leader();
    for (const f of G.f) { if (f.dead > 0) continue; if (f.ride && f.pet && f.pet.kind === 'fizz' && f.pct > 0 && G.t % 32 === 0) { f.pct = Math.max(0, f.pct - 1); if (G.t % 96 === 0) Game.pop(f.x, f.y - 130, '+', '#7dffb0'); } if (f.ground && f.ground.solid && Math.abs(f.x - f.ground.x) < f.ground.w / 2 - 70) f.safe = f.x; if (f.pet && f.ride) { f.pet.x = f.x; f.pet.y = f.y - 26; f.pet.face = f.face; }
      const vw = W / cam.z / 2 - 26, a = S.lock ? S.lock.l : -330, b = S.lock ? S.lock.r : L.end; if (!f.cpu && live.length > 1 && !S.lock) f.x = clamp(f.x, cam.x - vw, cam.x + vw); if (f.x < a + 20 || f.x > b - 20) { f.x = clamp(f.x, a + 20, b - 20); f.vx *= -0.2; }
      if (f.cpu && (Math.abs(f.x - lead.x) > 820 || (S.lock && (f.x < a || f.x > b)))) { f.pct = Math.max(0, f.pct - 1); const k = f.pct; Story.fell(f); f.pct = k; } }
    // waves
    const next = L.waves[S.done];
    if (!S.lock && next && live.some(f => f.x > next.x)) { S.lock = next; S.wave = 0; next.foes.forEach(([k, x]) => Story.spawn(k, x)); if (next.boss) { Sound.song(L.bossSong); Juke.met(L.bossSong); Story.say(...L.bossSay, true); } }
    if (S.lock && !S.clear) { const n = S.en.filter(e => e.stocks > 0 && e.x > S.lock.l - 100 && e.x < S.lock.r + 100).length; if (S.wave === 0 && n <= 1 && S.lock.more.length) { S.wave = 1; S.lock.more.forEach(([k, x]) => Story.spawn(k, x)); } else if (!n && !(L.hold && L.hold())) { if (S.lock.egg && !Story.owns(L.pet)) { Story.egg(S.lock.egg); Story.say(lead.c.id, 'Is that... an egg?'); } S.lock = null; S.done++; SAVE.at = { id: L.id, d: S.done, got: S.got, t: S.t }; keep(); S.go = 200; S.lives = Math.max(S.lives, 3); Sound.full(); for (const f of G.f) f.pct = Math.max(0, f.pct - 25); } }
    if (S.go > 0) S.go--; for (const b of G.bits) if (b.t > 0) b.t--; if (G.bits.length) for (const f of G.f) if (!(f.dead > 0)) Maps.touch(f); if (L.step) L.step(live, lead); Routes.step();
    for (const e of S.en) if (e.stocks > 0) Story.foe(e); S.en = S.en.filter(e => e.stocks > 0);
    // things to pick up
    S.items = S.items.filter(i => {
      i.t++; if (i.drop || i.k === 'egg') { if (!i.rest) { i.vy += 0.5; i.x += i.vx || 0; i.y += i.vy; const g = Story.floorAt(i.x); if (Math.abs(i.x - g.x) < g.w / 2 && i.y > g.y - 18 && i.y < g.y + 60) { i.y = g.y - 18; i.vy *= -0.45; i.vx = (i.vx || 0) * 0.7; if (Math.abs(i.vy) < 1.6) i.rest = true; } if (i.y > 480) return false; } }
      if (i.k === 'egg') { if (i.hatch) { if (++i.hatch > 80) { const P = PETS[L.pet], n = { id: L.pet, name: P.name, lv: 1, xp: 0 }; SAVE.pets.push(n); const first = !SAVE.pet; if (first) SAVE.pet = n; keep(); Story.givePet(); const q = first ? G.f[0].pet : G.f[0].pal; if (q) { q.x = i.x; q.y = i.y; } Game.blast(i.x, i.y - 20, 80, P.egg[1]); Game.pop(i.x, i.y - 80, 'IT HATCHED!', '#7fe3ff', true); Sound.full(); Story.say(G.f[0].c.id, P.say); if (!first) Story.say(G.f[0].c.id, 'Pick which pet you ride on the map screen.'); return false; } } else if (live.some(f => Math.abs(f.x - i.x) < 60 && Math.abs(f.y - i.y) < 90) && i.t > 30) i.hatch = 1; return true; }
      for (const f of live) { const dx = f.x - i.x, dy = f.y - 45 - i.y, d = Math.hypot(dx, dy); if (i.t > 24 && d < 150 && i.k === 'gem') { i.x += dx * 0.13; i.y += dy * 0.13; } if (d < 48 && i.t > 12) { if (i.k === 'gem') { S.got += i.v; Sound.tick(); } else if (i.k === 'heart') { f.pct = Math.max(0, f.pct - 35); Game.pop(f.x, f.y - 120, '+35', '#ff7a9a'); Sound.full(); } else { S.pages.push(i.i); S.got += 50; { const R = record(L.id); if (!R.pages.includes(i.i)) { R.pages.push(i.i); keep(); S.readNow = i.i; } } Game.pop(i.x, i.y - 30, L.foundPop + ' ' + S.pages.length + ' OF 3', '#fff', true); Sound.full(); } return false; } }
      return !(i.drop && i.t > 1500);
    });
    if (S.tips.length && ++S.tips[0].t > 230) S.tips.shift();
    if (S.clear && ++S.clear > 230) { G.mode = 'over'; Story.end(true); }
  },
  foe(e) {
    const F = FOES[e.kind], o = Game.nearest(e), g0 = e.ground; e.t++; if (e.inv > 0) e.inv--; if (e.flash > 0) e.flash--; if (e.cd > 0) e.cd--; if (e.pct >= e.hp) { Story.kill(e, null); return; }
    const dx = o ? o.x - e.x : 0, dir = Math.sign(dx) || 1, touch = (r, d, b) => { if (o && !e.cd && Math.hypot(dx, o.y - 46 - (e.y - 46 * e.size)) < r) { if (Game.hit(e, o, d, b, 0.03, 45, dir)) e.cd = 45; } };
    if (!F.boss && e.stun > 0) { e.stun--; e.vx *= 0.97; if (F.fly) { e.vy *= 0.93; e.vx *= 0.95; } }
    else if (!o || Math.abs(dx) > (S.lock ? 3000 : 760)) { e.vx *= 0.8; if (F.fly) e.vy = Math.sin(e.t * 0.05); }
    else if (MOBS[e.kind]) MOBS[e.kind].step(e, o, dx, dir, touch);
    else if (e.kind === 'scribble') { e.face = dir; if (e.ground) { e.vx *= 0.7; if (e.t % 66 < 1 || (e.t % 66 > 50 && Math.abs(dx) < 120 && Math.random() < 0.05)) { e.t = 1; e.vy = -9.5; e.vx = dir * rand(3, 5); e.ground = null; } } touch(46, 6, 5); }
    else if (e.kind === 'plane') { e.face = Math.sign(e.vx) || dir; if (e.st === 'dive') { if (++e.n > 46) { e.st = 'idle'; e.t = 0; } touch(44, 7, 5.5); } else { e.vx = lerp(e.vx, clamp(dx + Math.sin(e.t * 0.03 + e.seed) * 260, -200, 200) * 0.022, 0.05); e.vy = lerp(e.vy, clamp(o.y - 230 - e.y, -90, 90) * 0.04 + Math.sin(e.t * 0.09), 0.1); if (e.t > 130 && Math.abs(dx) < 330 && Math.random() < 0.03) { e.st = 'dive'; e.n = 0; const a = Math.atan2(o.y - 40 - e.y, dx); e.vx = Math.cos(a) * 8.6; e.vy = Math.sin(a) * 8.6; Sound.swing(); } } }
    else if (e.kind === 'eraser') { if (e.st === 'wind') { e.vx = 0; if (++e.n === 34) { Game.area(e, e.x + e.face * 62, e.y - 26, 74, 13, 7, 0.05, 55, e.face); Game.shake(9); Sound.boom(); fx.push({ k: 'boom', x: e.x + e.face * 62, y: e.y - 12, r: 64, c: '#ffc4d6', t: 0, life: 18 }); } if (e.n > 78) { e.st = 'idle'; e.cd = 30; } } else { e.face = dir; e.vx = lerp(e.vx, dir * 1.7, 0.1); if (Math.abs(dx) < 105 && !e.cd && e.ground) { e.st = 'wind'; e.n = 0; } } }
    else Story.king(e, o, dx, dir);
    // move
    if (F.fly) { e.x += e.vx; e.y += e.vy; e.y = Math.min(e.y, Story.floorAt(e.x).y - 8); return; }
    if (e.ground) { const p = e.ground; e.x += p.dx || 0; e.y = p.y; e.vy = 0; if (!p.solid && o && o.y > e.y + 60) { e.ground = null; e.y += 6; e.fall = 14; } else if (p.solid && Math.abs(e.x + e.vx - p.x) > p.w / 2 - 14 && !(e.stun > 0)) e.vx = 0; if (Math.abs(e.x - p.x) > p.w / 2) e.ground = null; } else e.vy = Math.min(16, e.vy + 0.6);
    if (e.fall > 0) e.fall--; if (e.y < -620 && !F.boss) e.vy = Math.max(e.vy, 2);
    const oy = e.y; e.x += e.vx; e.y += e.vy; if (S.lock && e.x > S.lock.l - 60 && e.x < S.lock.r + 60) e.x = clamp(e.x, S.lock.l + 30, S.lock.r - 30);   // only the ones in this fight. The others wait where they are
    if (!e.ground && e.vy >= 0) for (const p of G.plats) if ((p.solid || (!F.boss && !(e.fall > 0))) && Math.abs(e.x - p.x) < p.w / 2 && oy <= p.y + 5 && e.y >= p.y) { e.y = p.y; e.vy = 0; e.ground = p; e.launch = false; break; }
    if (e.y > 500) { if (F.boss) { e.x = (S.lock.l + S.lock.r) / 2; e.y = -300; } else Story.kill(e, null); }
  },
  king(e, o, dx, dir) {   // the boss: leap, charge, spit out little scribbles. Gets angry at half health
    const mad = e.pct > e.hp * 0.5; e.n++; e.stun = 0; e.mad = mad; const go = s => { e.st = s; e.n = 0; };
    if (e.st === 'enter') { if (e.ground && !e.landed) { e.landed = true; e.n = 0; Game.shake(26); Sound.boom(); } if (e.landed && e.n > 90) go('idle'); e.inv = 3; return; }
    if (e.st === 'idle') { e.face = dir; e.vx *= 0.8; if (e.n > (mad ? 42 : 72)) go(Math.random() < 0.4 ? 'crouch' : Math.random() < 0.55 ? 'aim' : S.en.length < 5 ? 'spit' : 'crouch'); }
    else if (e.st === 'crouch') { e.vx = 0; if (e.n > 30) { go('leap'); e.vy = -19; e.vx = clamp(dx / 46, -11, 11); e.ground = null; Sound.jump(); } }
    else if (e.st === 'leap') { if (e.ground && e.n > 6) { e.vx = 0; Game.shake(20); Sound.boom(); Game.area(e, e.x, e.y - 60, 120, 15, 8, 0.04, 55); for (const d of [-1, 1]) shots.push({ k: 'shock', by: e, x: e.x + d * 90, y: e.y, d, t: 0, hit: new Set() }); go('rest'); } }
    else if (e.st === 'aim') { e.vx = 0; e.face = dir; if (e.n > 44) { e.dir = dir; go('charge'); Sound.power(); } }
    else if (e.st === 'charge') { e.vx = e.dir * (mad ? 14 : 11.5); e.face = e.dir; if (o && !e.cd && Math.abs(dx) < 118 && o.y > e.y - 190) { if (Game.hit(e, o, 14, 9, 0.04, 50, e.dir)) e.cd = 30; } if (e.x < S.L.waves[3].l + 150 || e.x > S.L.waves[3].r - 150 || e.n > 110) { e.vx = 0; Game.shake(24); Sound.boom(); Game.pop(e.x, e.y - 270, 'BONK!', '#ffe14d', true); e.x -= e.dir * 24; go('dizzy'); } }
    else if (e.st === 'dizzy') { if (e.n > 130) go('idle'); }
    else if (e.st === 'spit') { e.vx = 0; if (e.n === 26 || e.n === 42 || (mad && e.n === 58)) { const q = Story.spawn('scribble', e.x + e.face * 90, true); q.y = e.y - 120; q.vx = e.face * rand(4, 8); q.vy = -8; q.stun = 24; Sound.jump(); } if (e.n > 84) go('idle'); }
    else if (e.st === 'rest') { if (e.n > (mad ? 24 : 46)) go('idle'); }
  },
  ally(f) {   // CPU friends: stay near the leader, fight what's close, jump the gaps
    const o = { x: 0, y: 0, jump: false, atk: false, dodge: false, pow: false }, l = Story.leader(), R = Math.random(), a = f.ai; a.t--; if (!l || f.stun) return o;
    let e = Game.nearest(f); if (e && (Math.abs(e.x - f.x) > (S.lock ? 2000 : 430) || Math.abs(e.x - l.x) > (S.lock ? 2000 : 640) || (e.inv > 0 && e.kind !== 'king'))) e = null;
    const gx = e ? e.x : l.x - l.face * (54 + (f.slot % 5) * 40), gy = e ? e.y : l.y, dx = gx - f.x, dy = gy - f.y, ad = Math.abs(dx), rch = e ? 56 + 34 * (e.size - 0.5) : 26; if (ad > rch) o.x = Math.sign(dx) * (e || ad > 130 ? 1 : 0.55);
    const has = x => !G.bits.some(b => b.k === 'k' && Math.abs(b.x - x) < b.w / 2 + 24) && G.plats.some(p => Math.abs(x - p.x) < p.w / 2 && p.y > f.y - 30), ahead = has(f.x + Math.sign(o.x) * 74);
    if (f.ground && o.x && !ahead) { if (Math.abs(l.x - f.x) > 90 && Math.sign(l.x - f.x) === Math.sign(o.x) && has(l.x)) o.jump = true; else o.x = 0; }
    if (!f.ground && !has(f.x)) { const m = Story.floorAt(l.x); o.x = Math.sign(clamp(l.x, m.x - m.w / 2 + 60, m.x + m.w / 2 - 60) - f.x); if (f.vy > 2) { if (f.jumps) o.jump = true; else if (f.rise && f.y > 0) { o.atk = true; o.y = -1; } } return o; }
    if (dy < -90 && ad < 230 && R < 0.06 && f.vy > -2) o.jump = true; if (dy > 80 && f.ground && !f.ground.solid) { o.y = 1; o.x = 0; }
    if (!e) return o; if (f.meter >= 100 && ad < 330 && f.ground && R < 0.03) o.pow = true;
    if ((e.st === 'wind' || e.st === 'charge' || e.st === 'dive') && ad < 190 && R < 0.05) { o.dodge = true; o.x = -Math.sign(dx); }
    if (a.t <= 0 && ad < rch + 46 && Math.abs(dy) < 60 + 92 * e.size) { a.t = rand(18, 46); const s = Math.sign(dx) || 1; o.atk = true; f.face = s; if (dy < -70 && e.size < 2) { o.y = -1; o.x = 0; } else if (R < 0.4) o.x = s; else if (R < 0.55) { o.x = 0; o.y = 1; } else o.x = 0; }
    return o;
  },

  // ---------------- drawing ----------------
  camera(vh) {
    const H = Story.humans().filter(f => !(f.dead > 0)), z = Math.min(W / 960, vh / 590) * (S.L.zoom ? S.L.zoom() : 1), vw = W / z / 2; let x = H.length ? H.reduce((s, f) => s + f.x, 0) / H.length + (H.length === 1 ? H[0].face * 70 : 0) : cam.x, y = H.length ? H.reduce((s, f) => s + f.y, 0) / H.length : 0;
    const a = S.lock ? S.lock.l : -330, b = S.lock ? S.lock.r : S.L.end; x = b - a < vw * 2 ? (a + b) / 2 : clamp(x, a + vw, b - vw); cam.z = lerp(cam.z, z, 0.2); cam.x = lerp(cam.x, x, 0.07); cam.y = lerp(cam.y, Routes.camY(y) - vh / z * 0.27, 0.07);
  },
  bg(vh) {   // a sheet of lined paper with pencil drawings on it
    if (G.story && S && S.L.bg) return S.L.bg(vh);
    ctx.fillStyle = '#fdf9ec'; ctx.fillRect(0, 0, W, H); const u = Math.min(W / 960, vh / 590), px = cam.x * u, py = -cam.y * u * 0.25; ctx.strokeStyle = '#a9cdea'; ctx.lineWidth = Math.max(1, 1.6 * u); ctx.beginPath(); for (let y = (py % (38 * u)) + 20 * u; y < H; y += 38 * u) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke();
    const mx = 120 * u - px * 0.12; ctx.strokeStyle = '#ef8d8d'; ctx.lineWidth = 2.5 * u; ctx.beginPath(); ctx.moveTo(mx, 0); ctx.lineTo(mx, H); ctx.stroke(); const b = boil(G.t);
    ctx.save(); ctx.translate(W * 0.8 - px * 0.03, 96 * u); ctx.scale(u, u); pencil('#f0b429', 5); scrib(0, 0, 34, 34, 3 + b, 26); for (let i = 0; i < 10; i++) { const a = i * 0.628 + b * 0.04; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 48, Math.sin(a) * 48); ctx.lineTo(Math.cos(a) * (66 + i % 2 * 12), Math.sin(a) * (66 + i % 2 * 12)); ctx.stroke(); } ctx.restore();
    const span = 1900, loop = (k, off, n, fn) => { for (let i = 0; i < n; i++) { const x = (((i * span / n + off - cam.x * k) % span) + span) % span - 300; if (x * u < W + 260 * u) { ctx.save(); ctx.translate(x * u, 0); ctx.scale(u, u); fn(i); ctx.restore(); } } }, base = vh / u * 0.77 - cam.y * 0.25 - 60;
    loop(0.1, 200, 5, i => { pencil('#9db4c8', 3.5); ctx.beginPath(); const y = 70 + seeded(i + 2) * 110; for (let q = 0; q < 5; q++) ctx.arc(q * 26, y - (q % 2 ? 12 : 0), 22, Math.PI, 0); ctx.lineTo(130, y + 14); ctx.lineTo(-22, y + 14); ctx.closePath(); ctx.stroke(); });
    loop(0.22, 0, 4, i => { pencil('#8fb996', 4); ctx.beginPath(); ctx.moveTo(-180, base + 90); ctx.quadraticCurveTo(60, base - 210 - seeded(i) * 90, 320, base + 90); ctx.stroke(); ctx.lineWidth = 2; ctx.globalAlpha = 0.5; for (let q = 0; q < 9; q++) { ctx.beginPath(); ctx.moveTo(-60 + q * 30, base + 60 - Math.sin((q + 1) / 10 * 3.14) * 110); ctx.lineTo(-90 + q * 30, base + 110 - Math.sin((q + 1) / 10 * 3.14) * 90); ctx.stroke(); } });
    loop(0.42, 90, 7, i => { const y = base + 70, h = 130 + seeded(i + 5) * 70; if (i % 3 === 2) { pencil('#c98a4a', 4); ctx.strokeRect(-46, y - 80, 92, 80); ctx.beginPath(); ctx.moveTo(-60, y - 78); ctx.lineTo(0, y - 132); ctx.lineTo(60, y - 78); ctx.moveTo(-12, y); ctx.lineTo(-12, y - 38); ctx.lineTo(14, y - 38); ctx.lineTo(14, y); ctx.stroke(); ctx.strokeRect(20, y - 64, 18, 18); } else { pencil('#8a6a4a', 5); ctx.beginPath(); ctx.moveTo(-7, y); ctx.lineTo(-5, y - h); ctx.moveTo(8, y); ctx.lineTo(5, y - h); ctx.stroke(); pencil('#5fae6b', 4); scrib(0, y - h - 26, 52, 44, i * 7 + b, 30); } });
  },
  world(t) {
    const L = S.L; if (L.world) L.world(t); else { for (const [a, b, y] of L.ground) if (Math.abs((a + b) / 2 - cam.x) < (b - a) / 2 + W / cam.z / 2 + 60) {   // a stack of paper with crayon grass
      ctx.fillStyle = '#fffdf5'; ctx.fillRect(a, y, b - a, 1100); const l = cam.x - W / cam.z / 2 - 40, r = cam.x + W / cam.z / 2 + 40, x0 = Math.max(a, l), x1 = Math.min(b, r); ctx.strokeStyle = '#d9cfb4'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 1; i < 26; i++) { ctx.moveTo(x0, y + 26 + i * 15); ctx.lineTo(x1, y + 26 + i * 15 + (seeded(i) - 0.5) * 4); } ctx.stroke(); ctx.strokeStyle = '#5b5145'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(a, y + 1100); ctx.lineTo(a, y); ctx.lineTo(b, y); ctx.lineTo(b, y + 1100); ctx.stroke();
      ctx.fillStyle = '#79c96a'; ctx.fillRect(a, y - 3, b - a, 17); pencil('#3f9142', 4); ctx.beginPath(); for (let x = Math.floor(x0 / 13) * 13; x < x1; x += 13) if (x > a + 4 && x < b - 12) { ctx.moveTo(x, y + 13 + seeded(x) * 6); ctx.lineTo(x + 8, y - 8 - seeded(x + 3) * 8); } ctx.stroke(); ctx.strokeStyle = '#2d2a26'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a, y - 1); ctx.lineTo(b, y - 1); ctx.stroke(); } if (Page1.on()) Page1.grass(false);
    for (const p of G.plats) if (!p.solid && !p.hid) { const x = p.x - p.w / 2; ctx.fillStyle = p.mx ? '#ffd23a' : '#f7a64a'; ctx.strokeStyle = '#2d2a26'; ctx.lineWidth = 4; rr(x + 20, p.y, p.w - 46, 20, 3); ctx.fill(); ctx.stroke(); shape([[x + p.w - 27, p.y], [x + p.w, p.y + 10], [x + p.w - 27, p.y + 20]], '#f3dcb8', 4, '#2d2a26'); shape([[x + p.w - 9, p.y + 7], [x + p.w, p.y + 10], [x + p.w - 9, p.y + 13]], '#2d2a26', 0); rr(x, p.y, 22, 20, 5); ctx.fillStyle = '#ff8fb0'; ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(x + 24, p.y + 4, p.w - 54, 4); }   // platforms are pencils
    if (S.done >= 3 && !S.lock && !S.clear) { pencil('#e0342b', 6); ctx.save(); ctx.translate(5850, -210); text('KEEP OUT', 0, 0, 30, '#e0342b', '#fffdf5', 6); ctx.restore(); } }
    for (const i of S.items) { const y = i.y + (i.drop ? 0 : Math.sin((t + i.t) * 0.06) * 4); if (Math.abs(i.x - cam.x) > W / cam.z) continue; ctx.save(); ctx.translate(i.x, y);
      if (i.k === 'gem') { ctx.scale(Math.max(0.3, Math.abs(Math.cos((t + i.x) * 0.05))), 1); shape([[-10, -4], [-5, -11], [5, -11], [10, -4], [0, 12]], '#3ec6ff', 2.6, '#15456b'); shape([[-5, -4], [0, -10], [5, -4], [0, 9]], '#b8ecff', 0); }
      else if (i.k === 'heart') { ctx.scale(1.5, 1.5); heartAt(0, 0, 13, '#2d2a26'); heartAt(0, -0.6, 10.5, '#ff5c7d'); }
      else if (i.k === 'page') { ctx.rotate(Math.sin(t * 0.04) * 0.14); ctx.fillStyle = 'rgba(255,225,77,.45)'; ctx.beginPath(); ctx.arc(0, 0, 40 + Math.sin(t * 0.1) * 4, 0, 7); ctx.fill(); if (L.page) L.page(t); else { shape([[-17, -22], [11, -22], [18, -14], [18, 22], [-17, 22]], '#fff', 3, '#2d2a26'); pencil('#5aa0e8', 2); ctx.beginPath(); for (let q = -10; q < 18; q += 7) { ctx.moveTo(-11, q); ctx.lineTo(12, q); } ctx.stroke(); } }
      else { const h = i.hatch || 0, s = 1 + h * 0.004; ctx.rotate(h ? Math.sin(t * 0.9) * (0.05 + h * 0.003) : 0); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, -14, 25, 32, 0, 0, 7); ctx.fillStyle = PETS[L.pet].egg[0]; ctx.fill(); ctx.strokeStyle = '#1b2440'; ctx.lineWidth = 4; ctx.stroke(); for (const [a, b, r] of [[-9, -26, 6], [9, -10, 7], [-7, 2, 4]]) dot(a, b, r, PETS[L.pet].egg[1]); if (h > 20) stroke([[-20, -16], [-10, -10], [-2, -19], [7, -9], [20, -17]], '#1b2440', 3); } ctx.restore(); }
    Light.world(t, Light.vh || H);
    for (const e of S.en) if (e.stocks > 0 && Math.abs(e.x - cam.x) < W / cam.z) Light.lit(e, () => Story.art(e, t), e.kind && FOES[e.kind].boss ? 170 : 130);
  },
  art(e, t) {
    const s = e.size, b = boil(t + e.seed * 9), fl = e.flash > (FOES[e.kind].boss ? 3 : 0); if (!FOES[e.kind].fly) { const g = Story.floorAt(e.x); ctx.fillStyle = 'rgba(40,40,70,.22)'; ctx.beginPath(); ctx.ellipse(e.x, g.y + 4, 44 * s, 7 * s, 0, 0, 7); ctx.fill(); }
    ctx.save(); ctx.translate(e.x, e.y); ctx.scale(e.face, 1); const ink = fl ? '#fff' : '#2a2f45'; if (MOBS[e.kind]) { MOBS[e.kind].draw(e, t, fl); ctx.restore(); return; }
    if (e.kind === 'scribble') { const sq = e.ground ? 1 + Math.sin(e.t * 0.2) * 0.05 : 1.12; ctx.translate(0, -25); ctx.scale(2 - sq, sq); if (e.stun) ctx.rotate(t * 0.3); dot(0, 0, 22, fl ? '#fff' : 'rgba(253,249,236,.9)'); pencil(ink, 3.4); scrib(0, 0, 25, 23, e.seed + b, 34); for (const x of [2, 15]) { dot(x, -4, 7.5, '#fff', 2.4); dot(x + 2, -3, 3, '#15131a'); } stroke([[-4, -14], [8, -10]], '#15131a', 3); stroke([[21, -14], [12, -10]], '#15131a', 3); stroke([[-9, 21], [-12, 27]], ink, 4); stroke([[9, 21], [12, 27]], ink, 4); }
    else if (e.kind === 'plane') { ctx.translate(0, -23); ctx.rotate(e.stun ? t * 0.4 : clamp(e.vy * 0.07, -0.7, 0.9)); const c = fl ? '#fff' : '#fffef8'; shape([[34, 2], [-28, -20], [-16, 1]], c, 3, '#2d2a26'); shape([[34, 2], [-16, 1], [-22, 17]], fl ? '#fff' : '#d6e6f5', 3, '#2d2a26'); stroke([[-22, -14], [18, 0]], '#5aa0e8', 1.6); dot(8, -4, 4.6, '#fff', 2); dot(9.6, -4, 2, e.st === 'dive' ? '#e0342b' : '#15131a'); stroke([[2, -11], [12, -7]], '#15131a', 2.6); }
    else if (e.kind === 'eraser') { const w = e.st === 'wind' ? (e.n < 34 ? -e.n / 34 : Math.max(0, 1 - (e.n - 34) / 24) * 1.4) : 0, wk = Math.sin(e.t * 0.12) * (e.ground && !e.st.startsWith('w') ? 1 : 0); stroke([[-14, -20], [-16 + wk * 8, -2]], '#2d2a26', 9); stroke([[14, -20], [16 - wk * 8, -2]], '#2d2a26', 9); ctx.save(); ctx.translate(0, -20); ctx.rotate(w * 0.34 + wk * 0.04); rr(-34, -92, 68, 92, 14); ctx.fillStyle = fl ? '#fff' : '#ff8fb0'; ctx.fill(); ctx.strokeStyle = '#2d2a26'; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = fl ? '#fff' : '#4a7fd0'; ctx.fillRect(-31.5, -36, 63, 33); ctx.beginPath(); ctx.moveTo(-34, -36); ctx.lineTo(34, -36); ctx.stroke(); text('RUB', 0, -12, 18, '#fff', '#2d2a26', 4); for (const x of [0, 20]) { dot(x, -66, 8, '#fff', 2.6); dot(x + 2, -65, 3.4, '#15131a'); } stroke([[-10, -80], [6, -73]], '#2d2a26', 4); stroke([[31, -80], [16, -73]], '#2d2a26', 4); stroke([[2, -47], [10, -51, 20, -47]], '#2d2a26', 3.4); ctx.restore(); const a = -0.9 - w * 1.5; for (const [q, r] of [[-30, a - 0.2], [28, a]]) { ctx.save(); ctx.translate(q, -84); ctx.rotate(w > 0 ? r + 2.6 : r + 0.6); stroke([[0, 0], [0, 40]], '#2d2a26', 11); stroke([[0, 0], [0, 40]], fl ? '#fff' : '#ffb3c9', 6); dot(0, 46, 14, fl ? '#fff' : '#ff8fb0', 4); ctx.restore(); } }
    else { const mad = e.mad, col = fl ? '#fff' : mad ? '#a81f1f' : '#2a2f45', sq = e.st === 'crouch' ? 0.78 : e.st === 'leap' ? 1.12 : e.st === 'aim' ? 1 + Math.sin(t) * 0.04 : 1 + Math.sin(t * 0.08) * 0.02; ctx.translate(e.st === 'aim' ? rand(-4, 4) : 0, 0); ctx.scale(2 - sq, sq); if (e.st === 'charge') ctx.rotate(0.16); ctx.translate(0, -118);
      ctx.beginPath(); ctx.ellipse(0, 0, 100, 104, 0, 0, 7); ctx.fillStyle = fl ? '#fff' : mad ? 'rgba(255,214,205,.95)' : 'rgba(246,243,232,.95)'; ctx.fill(); pencil(col, 6); scrib(0, 0, 112, 112, e.seed + b, 74); pencil(mad ? '#5a0f14' : '#15131a', 4); scrib(0, 10, 100, 96, e.seed + b + 5, 40);
      for (const q of [-1, 1]) { stroke([[q * 46, 98], [q * 56, 118]], '#15131a', 17); stroke([[q * 104, 6], [q * 140, 30 + Math.sin(t * 0.1 + q) * 12], [q * 128, 62]], col, 13); dot(q * 128, 66, 15, col, 4); }
      if (e.st === 'dizzy') for (const x of [-8, 52]) { ctx.beginPath(); ctx.arc(x, -26, 25, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#15131a'; ctx.lineWidth = 5; ctx.stroke(); ctx.beginPath(); for (let i = 0; i < 26; i++) ctx.lineTo(x + Math.cos(i * 0.7 + t * 0.2) * i * 0.75, -26 + Math.sin(i * 0.7 + t * 0.2) * i * 0.75); ctx.lineWidth = 3; ctx.stroke(); }
      else { for (const x of [-8, 52]) { dot(x, -26, 25, '#fff', 5); dot(x + 8, -22, 10, mad ? '#e0342b' : '#15131a'); } stroke([[-40, -66], [14, -44]], '#15131a', 11); stroke([[88, -66], [34, -44]], '#15131a', 11); }
      const op = e.st === 'spit' || e.st === 'charge' || e.st === 'dizzy'; shape(op ? [[-24, 24], [68, 20], [56, 68], [-8, 70]] : [[-22, 32], [22, 24, 66, 28], [56, 46], [22, 42, -16, 48]], '#4a1118', 5); for (let i = 0; i < 4; i++) shape([[-10 + i * 18, op ? 24 : 30], [4 + i * 18, op ? 23 : 29], [-2 + i * 18, op ? 38 : 41]], '#fff', 2);
      ctx.save(); ctx.translate(12, -104); ctx.rotate(0.08 + Math.sin(t * 0.08) * 0.04); shape([[-52, 6], [-58, -44], [-28, -18], [0, -56], [28, -18], [58, -44], [52, 6]], '#ffd23a', 6); pencil('#c98a10', 3); ctx.beginPath(); for (let i = 0; i < 7; i++) { ctx.moveTo(-44 + i * 13, 0); ctx.lineTo(-36 + i * 13, -14); } ctx.stroke(); for (const x of [-30, 0, 30]) dot(x, -4, 6, '#e0342b', 2.5); ctx.restore(); }
    ctx.restore();
  },
  hud(t, vh) {
    const n = G.f.length, right = 58, cw = Math.min(150, (W - right - 14 - SAFE.l - SAFE.r - (n - 1) * 5) / n), k = cw / 150; G.f.forEach((f, i) => { const hp = clamp(1 - f.pct / f.hp, 0, 1); ctx.save(); ctx.translate(8 + SAFE.l + i * (cw + 5), 8 + SAFE.t); ctx.scale(k, k); if (f.dead > 0) ctx.globalAlpha = 0.5; rr(0, 0, 150, 58, 12); ctx.fillStyle = 'rgba(26,15,30,.86)'; ctx.fill(); ctx.strokeStyle = f.cpu ? 'rgba(255,255,255,.25)' : f.c.color; ctx.lineWidth = f.cpu ? 2 : 4; ctx.stroke(); ctx.save(); rr(2, 2, 52, 54, 10); ctx.clip(); ctx.fillStyle = f.c.bg[0]; ctx.fillRect(0, 0, 56, 58); faceOf(f, 27, 36, 1.5, t); ctx.restore();
      rr(61, 10, 80, 15, 7); ctx.fillStyle = '#0d0710'; ctx.fill(); if (hp > 0.03) { rr(62.5, 11.5, Math.max(10, 77 * hp), 12, 6); ctx.fillStyle = hp > 0.5 ? '#6fe06a' : hp > 0.25 ? '#ffd23a' : '#ff4a3d'; ctx.fill(); } const full = f.meter >= 100; rr(61, 32, 80, 15, 7); ctx.fillStyle = '#0d0710'; ctx.fill(); if (f.meter > 4) { rr(62.5, 33.5, Math.max(10, 77 * f.meter / 100), 12, 6); ctx.fillStyle = full && Math.floor(t / 7) % 2 ? '#fff' : f.c.color; ctx.fill(); } if (full) text('POWER', 101, 44, 11, '#1a0f1e', '', 0); ctx.restore(); });
    const y = 16 + SAFE.t + 58 * k, pt = Net.guest ? Net.pet : SAVE.pet, pet = pt && G.f[0].pet; ctx.save(); ctx.translate(8 + SAFE.l, y); rr(0, 0, pet ? 262 : 132, 30, 10); ctx.fillStyle = 'rgba(26,15,30,.86)'; ctx.fill(); heartAt(17, 16, 9, '#ff5c7d'); text(Math.max(0, S.lives), 36, 22, 16, '#fff', '', 0); ctx.save(); ctx.translate(66, 15); shape([[-8, -3], [-4, -9], [4, -9], [8, -3], [0, 9]], '#3ec6ff', 1.6, '#fff'); ctx.restore(); text(S.got, 80, 22, 16, '#b8ecff', '', 0, 'left');
    if (pet) { const p = pt; text('Lv ' + p.lv, 158, 21, 13, '#7fe3ff', '', 0); rr(184, 10, 70, 11, 5); ctx.fillStyle = '#0d0710'; ctx.fill(); rr(185, 11, Math.max(9, 68 * p.xp / xpNeed(p.lv)), 9, 4.5); ctx.fillStyle = '#7fe3ff'; ctx.fill(); } ctx.restore();
    if (S.boss && S.boss.stocks > 0) { const w = Math.min(W * 0.6, 520), x = (W - w) / 2, by = vh - 40 - (isTouch() ? 0 : 6), top = isTouch() ? y + 56 : by; text(S.L.bossName, W / 2, top - 6, Math.min(20, W * 0.045), '#ffe14d', '#1a0f1e', 6); rr(x, top, w, 18, 9); ctx.fillStyle = '#1a0f1e'; ctx.fill(); rr(x + 3, top + 3, Math.max(12, (w - 6) * clamp(1 - S.boss.pct / S.boss.hp, 0, 1)), 12, 6); ctx.fillStyle = S.boss.mad ? '#ff4a3d' : '#ffb52e'; ctx.fill(); }
    if (S.lock) for (const e of S.en) { if (e.x < S.lock.l - 100 || e.x > S.lock.r + 100) continue; const sx = W / 2 + (e.x - cam.x) * cam.z; if (e.stocks > 0 && (sx < 0 || sx > W)) { const d = sx < 0 ? -1 : 1; ctx.save(); ctx.translate(sx < 0 ? 26 : W - 26, vh * 0.5); ctx.scale(d, 1); shape([[-14, -16 + Math.sin(t * 0.2) * 2], [16, 0], [-14, 16]], '#ff4a3d', 4); ctx.restore(); } }   // where the last doodles are hiding
    if (S.go > 0 && Math.floor(t / 14) % 2) { ctx.save(); ctx.translate(W - Math.min(110, W * 0.2), vh * 0.42); text('GO!', 0, 0, 44, '#ffe14d', '#1a0f1e', 9); shape([[-30, 14], [12, 14], [12, 4], [42, 24], [12, 44], [12, 34], [-30, 34]], '#ff4a3d', 5); ctx.restore(); }
    if (S.tips.length) { const q = S.tips[0], c = person(q.id), a = Math.min(1, q.t / 10, (230 - q.t) / 14), w = Math.min(W - 24, 540), fs = W < 520 ? 14 : 17; ctx.font = `800 ${fs}px "Barlow Semi Condensed", sans-serif`; const ln = []; let cur = ''; for (const wd of q.s.split(' ')) { if (ctx.measureText(cur + wd).width > w - 96) { ln.push(cur); cur = ''; } cur += wd + ' '; } ln.push(cur); const h = Math.max(58, 26 + ln.length * (fs + 5)), ty = isTouch() ? (S.boss ? y + 84 : y + 38) : vh - h - 16 - (S.boss ? 56 : 0); ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.translate((W - w) / 2, ty); rr(0, 0, w, h, 14); ctx.fillStyle = '#fffdf5'; ctx.fill(); ctx.strokeStyle = '#1a0f1e'; ctx.lineWidth = 4; ctx.stroke(); ctx.save(); rr(3, 3, 64, h - 6, 11); ctx.clip(); ctx.fillStyle = c.bg[1]; ctx.fillRect(0, 0, 70, h); drawFace(c, 34, h / 2 + 6, 1.8, t); ctx.restore(); ctx.fillStyle = '#1a0f1e'; ctx.textAlign = 'left'; ctx.font = `800 ${fs}px "Barlow Semi Condensed", sans-serif`; ln.forEach((s, i) => ctx.fillText(s, 80, (h - ln.length * (fs + 5)) / 2 + fs + i * (fs + 5))); ctx.restore(); }
  },

  // ---------------- the map, the crew, the results ----------------
  map() { demo(); show('map'); Soundtrack.heat = 0; Sound.song('map'); Story.crewCards(); Story.pick(LEVELS[LANDS[SAVE.land] && LANDS[SAVE.land].level] ? SAVE.land : 0); },
  pick(i) {   // choose a land on the map
    const l = LANDS[i]; Story.mp = l.pg || 0; if (!l.level) { $('mNote').textContent = l.pg ? l.name + ' is another book on the shelf. It is still being drawn.' : record('ruins').cleared ? l.name + ' has gone blank. Nobody remembers what was there.' : l.name + ' is still being drawn.'; Sound.tick(); return; }
    SAVE.land = i; keep(); const L = LEVELS[l.level], R = record(l.level); $('mNote').textContent = l.name + (R.cleared ? ': cleared. Tap it again or press Start to play it once more.' : ': tap it again or press Start.') + ' Tap a character to change them.'; const on = SAVE.at && SAVE.at.id === L.id && SAVE.at.d > 0; $('mGo').textContent = on ? 'Continue' : 'Start'; $('mNew').hidden = !on; if (on) $('mNote').textContent = l.name + ': saved after fight ' + SAVE.at.d + ' of ' + L.waves.length + '. Continue picks up from there.'; $('mFound').textContent = L.found; $('mPages').textContent = R.pages.length + ' of ' + L.pages.length + (L.chests ? ', secrets ' + (R.sec || []).length + ' of ' + L.chests.length : '');
  },
  go() { const l = LANDS[SAVE.land], a = SAVE.at; if (a && l && a.id === (LEVELS[l.level] || NOTEBOOK).id) { Story.back2 = true; Story.start(a.d); } else Story.start(); },   // carry on from the last fight you won
  turn(d) { let i = SAVE.land; do i = (i + d + LANDS.length) % LANDS.length; while (!LANDS[i].level); Sound.select(); Story.pick(i); },
  crewCards() {
    Story.tidy(); const on = Story.crew(); [...$('crew').children].forEach((b, i) => { const s = slots[i], here = on.includes(s); b.classList.toggle('out', !here); b.style.setProperty('--c', byId(s.id).color); b.style.setProperty('--b', byId(s.id).bg[0]); b.children[1].textContent = here ? (s.cpu ? 'Bot' : 'Player ' + (i + 1)) : 'Empty'; b.children[2].textContent = here ? byId(s.id).name : 'Add a bot'; });
    $('mFriends').textContent = opts.friends || 'None'; $('mLevel').textContent = ['Easy', 'Normal', 'Hard'][opts.level]; $('mGems').textContent = SAVE.gems.toLocaleString(); const p = SAVE.pet; $('petBox').hidden = !p; if (p) { if (document.activeElement !== $('petName')) $('petName').value = p.name; $('petLv').textContent = 'Level ' + p.lv + (p.lv >= RIDE_LEVEL ? ', old enough to ride' : ', rides at level ' + RIDE_LEVEL); $('petBar').style.width = 100 * p.xp / xpNeed(p.lv) + '%'; } $('petSwap').hidden = SAVE.pets.length < 2; $('petFeed').disabled = SAVE.gems < Raise.cost; $('petFeed').textContent = 'Feed: ' + Raise.cost + ' gems'; $('mReset').hidden = !(SAVE.cleared || p); $('mReset').textContent = 'Start over';
  },
  mp: 0, pages: () => 1 + Math.max(...LANDS.map(l => l.pg || 0)),   // which page of the map is showing
  drawMap(t) {
    const c = $('mcv'); toCanvas(c, () => { ctx.scale(c.width / 970, c.height / 350); if (Story.mp) return Story.drawShelf(t); ctx.fillStyle = '#f3e3b8'; ctx.fillRect(0, 0, 970, 350); ctx.fillStyle = '#9fd3e0'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(i * 130 - 20, 350 + Math.sin(i * 2) * 10, 110, 46, 0, 0, 7); ctx.fill(); } const zones = ['#fdf9ec', '#9ec07a', '#e8785a', '#ffb3d4', '#5fa8e8', '#f2c84b', '#a77ab8', '#63c9bd', '#9c93e0']; const blank = record('ruins').cleared; LANDS.forEach((l, i) => { if (l.pg) return; if (l.portal) { CANDY.portal(l.x, l.y, 0.4, t); if (SAVE.land === i) { ctx.strokeStyle = '#ffe14d'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(l.x, l.y, 50, 62, 0, 0, 7); ctx.stroke(); } return; } ctx.fillStyle = blank && !l.level ? '#fffefa' : zones[i]; ctx.beginPath(); for (let q = 0; q < 14; q++) { const a = q / 14 * 6.283, r = 74 + seeded(q + i * 20) * 22; ctx.lineTo(l.x + Math.cos(a) * r, l.y + Math.sin(a) * r * 0.72); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(80,50,30,.35)'; ctx.lineWidth = 3; ctx.stroke(); });
      ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 6; ctx.setLineDash([4, 15]); ctx.lineCap = 'round'; ctx.beginPath(); LANDS.filter(l => !l.portal && !l.pg).forEach((l, i, a) => i ? ctx.quadraticCurveTo((a[i - 1].x + l.x) / 2, Math.max(a[i - 1].y, l.y) + 10, l.x, l.y) : ctx.moveTo(l.x, l.y)); ctx.stroke(); ctx.setLineDash([]);
      LANDS.forEach((l, i) => { if (l.pg) return; if (l.portal && !record(l.level).cleared) { text(l.name, l.x, l.y + 64, 17, '#fff', '#1a0f1e', 5); return; } const open = !!l.level, on = SAVE.land === i, r = l.portal ? 24 : on ? 38 + Math.sin(t * 0.08) * 2 : 30; ctx.beginPath(); ctx.arc(l.x, l.y, r, 0, 7); ctx.fillStyle = open ? '#ff4a3d' : '#5a4a44'; ctx.fill(); ctx.strokeStyle = on ? '#ffe14d' : '#1a0f1e'; ctx.lineWidth = on ? 7 : 5; ctx.stroke(); ctx.save(); ctx.beginPath(); ctx.arc(l.x, l.y, r - 4, 0, 7); ctx.clip(); if (!open) ctx.filter = 'brightness(0.25)'; if (blank && !open) { ctx.filter = 'none'; ctx.fillStyle = '#e9ecf2'; ctx.fillRect(l.x - 40, l.y - 40, 80, 80); text('?', l.x, l.y + 11, 30, '#b9bfcc', '', 0); } else drawFace(byId(l.home), l.x, l.y + 7, on ? 2 : 1.55, t); ctx.restore(); if (open && record(l.level).cleared) { ctx.strokeStyle = '#1a0f1e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(l.x + 30, l.y - 28, 14, 0, 7); ctx.fillStyle = '#4fbf5a'; ctx.fill(); ctx.stroke(); stroke([[l.x + 23, l.y - 28], [l.x + 28, l.y - 22], [l.x + 37, l.y - 35]], '#fff', 4); } text(l.name, l.x, l.y + r + 26, 17, open ? '#fff' : '#e9ddc4', '#1a0f1e', 5); }); Story.corners(t); });
    [...$('crew').children].forEach((b, i) => toCanvas(b.firstElementChild, () => { ctx.translate(60, 112); ctx.scale(0.82, 0.82); drawFighter(dummy(byId(slots[i].id), { slot: i, wear: Wear.of(slots[i].id) }), t); }));
    if (SAVE.pet) toCanvas($('petCv'), () => { ctx.translate(60, SAVE.pet.lv >= RIDE_LEVEL ? 74 : 62); PETS[SAVE.pet.id].draw(SAVE.pet.lv, t, false, 1.15); });
  },
  end(won) {
const L = S.L, R = record(L.id), first = !R.cleared; if (won) { R.cleared++; const T = Math.round(S.t / 60); if (!R.best || T < R.best) R.best = T; S.got += 200; } SAVE.gems += S.got; for (const p of S.pages) if (!R.pages.includes(p)) R.pages.push(p); const nx = LANDS[SAVE.land + 1]; Story.next = won && first && nx && nx.level && !record(nx.level).cleared ? SAVE.land + 1 : -1; if (SAVE.at && SAVE.at.id === L.id) { if (won) SAVE.at = null; else SAVE.at.got = 0; } keep(); const T = Math.round(S.t / 60), pet = SAVE.pet;
    $('endT').textContent = won ? 'Land cleared!' : L.outPop.replace(/^(.)(.*)$/, (q, a, b) => a + b.toLowerCase()); $('endS').textContent = won ? L.won : L.lost; $('endRows').innerHTML = [['Gems', '+' + S.got], [L.found, S.pages.length + ' of ' + L.pages.length], ['Time', Math.floor(T / 60) + ':' + String(T % 60).padStart(2, '0')]].concat(pet ? [['Pet', 'Level ' + pet.lv]] : []).map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('');
    if (!won) S.got = 0; $('endGo').textContent = Story.next > 0 ? 'Next: ' + LANDS[Story.next].name : won ? 'Play it again' : S.done ? 'Try again from here' : 'Try again'; Story.won = won; show('end'); if (won) { Sound.full(); Sound.song(7); }
  }
};
// ---- pencil lines and scribbles ----
function pencil(c, w) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
function scrib(x, y, rx, ry, seed, n) { ctx.beginPath(); let a = seed; for (let i = 0; i < n; i++) { a += 2.1 + seeded(seed * 3 + i) * 1.3; const k = 0.72 + seeded(seed + i * 7) * 0.3, px = x + Math.cos(a) * rx * k, py = y + Math.sin(a) * ry * k; if (i) ctx.quadraticCurveTo(x + Math.cos(a - 1.2) * rx * k * 1.12, y + Math.sin(a - 1.2) * ry * k * 1.12, px, py); else ctx.moveTo(px, py); } ctx.stroke(); }
SHOT.shock = s => { s.x += s.d * 8.5; const g = Story.floorAt(s.x); for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 34 && o.y > g.y - 34) { s.hit.add(o); Game.hit(s.by, o, 9, 6.5, 0.03, 65, s.d); } return s.t < 72; };
SHOTART.shock = (s, t) => { const k = clamp((72 - s.t) / 20, 0, 1), h = 58 * k; ctx.translate(s.x, s.y); ctx.scale(s.d, 1); shape([[-34, 4], [-12, -h * 0.7, 4, -h], [22, -h * 0.6, 26, 4]], '#fdf9ec', 4, '#e0342b'); pencil('#e0342b', 4); scrib(0, -h * 0.4, 20, h * 0.4, boil(t), 10); };

// ---- Blot, the first starter pet: an ink pup that grows with every level ----
function drawBlot(lv, t, ridden, k = 1) {
  const big = lv >= RIDE_LEVEL, s = (big ? 1.25 + Math.min(0.35, (lv - 5) * 0.05) : 0.72 + lv * 0.1) * k, run = ridden ? t * 0.45 : t * 0.16; ctx.save(); ctx.scale(s, s); ctx.lineJoin = 'round'; const A = '#26345f', B = '#4d68b8', LN = '#0f1428';
  const tail = Math.sin(t * 0.2) * 5; shape([[-16, -4], [-30, -4, -34 + tail, -20], [-27 + tail * 0.6, -14, -23, -10], [-20, -6, -14, 6]], A, 2.4, LN);
  if (big) { for (const [x, p] of [[-15, 0], [-7, 3.1], [11, 1.5], [19, 4.6]]) { const q = Math.sin(run + p) * (ridden ? 7 : 2); stroke([[x, 10], [x + q, 21]], LN, 10); stroke([[x, 10], [x + q, 21]], A, 6); } ctx.beginPath(); ctx.ellipse(0, 0, 27, 15, 0, 0, 7); } else { for (const x of [-8, 0, 8]) dot(x + Math.sin(run + x) * 1.6, 12, 4.4, A, 2); ctx.beginPath(); ctx.ellipse(0, 1, 17, 14, 0, 0, 7); }
  ctx.fillStyle = lit(-14, 14, B, A); ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 2.6; ctx.stroke(); const hx = big ? 24 : 7, hy = big ? -14 : -8;
  shape([[hx - 11, hy - 6], [hx - 15, hy - 24, hx - 5 + tail * 0.4, hy - 25], [hx - 4, hy - 16, hx - 2, hy - 9]], A, 2.4, LN); shape([[hx + 4, hy - 9], [hx + 6, hy - 22, hx + 14 + tail * 0.3, hy - 22], [hx + 14, hy - 12, hx + 11, hy - 4]], A, 2.4, LN);   // floppy ink ears
  ctx.beginPath(); ctx.ellipse(hx, hy, 15, 13.4, 0, 0, 7); ctx.fillStyle = B; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 2.6; ctx.stroke(); ctx.beginPath(); ctx.ellipse(hx + 6.4, hy + 4.4, 8, 6, 0, 0, 7); ctx.fillStyle = '#e8f1ff'; ctx.fill(); dot(hx + 12, hy + 1, 2.8, LN); const bl = t % 190 < 7; for (const x of [hx - 1.4, hx + 7.6]) { if (bl) stroke([[x - 3, hy - 3], [x + 3, hy - 3]], LN, 2); else { dot(x, hy - 3.4, 4.1, '#fff', 1.4); dot(x + 1, hy - 3, 2.3, LN); dot(x + 1.8, hy - 4, 0.8, '#fff'); } } stroke([[hx + 3, hy + 7], [hx + 7, hy + 9.4, hx + 11, hy + 6.4]], LN, 1.6);
  if (big) { shape([[-12, -13], [10, -13], [12, -3], [-14, -3]], '#d8433b', 2.2, LN); stroke([[-11, -6], [10, -6]], '#ffd23a', 2); } ctx.restore();
}
PETS.blot = { name: 'Blot', draw: drawBlot, egg: ['#e8f6ff', '#3d4f8f'], say: 'A baby ink pup! Its name is Blot. Every win makes it stronger.', ride: 1.4 };
const drawPet0 = Pets.draw, stepPet0 = Pets.step;
const petArt = (p, f, t) => { ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.face, 1); if (p.dash) ctx.rotate(Math.sin(t) * 0.2); const on = p === f.pet && f.ride; (PETS[p.kind] || PETS.blot).draw(p.level, t, !!on || p.level >= RIDE_LEVEL && Math.abs(p.vx) > 2, 1); ctx.restore(); };
Pets.draw = (f, t) => { if (f.pal) petArt(f.pal, f, t); const p = f.pet; if (!p || !p.kind) return drawPet0(f, t); petArt(p, f, t); };
const petWalk = (p, f) => { if (p.cd > 200 - p.level * 14) p.cd = Math.max(60, 200 - p.level * 14); if (p.level >= RIDE_LEVEL && !p.dash) { const g = Story.floorAt(p.x); p.y = Math.min(lerp(p.y, f.y - 32, 0.2), g.y - 30); } };
Pets.step = f => {
  if (f.pal) { const p = f.pet, x = f.x; f.pet = f.pal; f.x -= f.face * 52; stepPet0(f); f.pet = p; f.x = x; petWalk(f.pal, f); }
  if (f.ride) return; stepPet0(f); const p = f.pet; if (p && p.kind) petWalk(p, f);
};

// ---- buttons ----
$('story').onclick = () => Story.map(); $('mGo').onclick = () => Story.go(); $('mNew').onclick = () => { SAVE.at = null; keep(); Story.start(); }; $('mBack').onclick = () => Menu.open();
$('mFriends').parentElement.onclick = () => Story.bots((opts.friends + 1) % 5); $('mLevel').parentElement.onclick = () => { opts.level = (opts.level + 1) % 3; Sound.select(); Story.crewCards(); };
const swap = (s, d) => { const on = Story.crew(); if (!on.includes(s)) { for (let n = opts.friends; n < 5; n++) { opts.friends = n; if (Story.crew().includes(s)) break; } Story.bots(opts.friends); return; } let i = FIGHTERS.findIndex(f => f.id === s.id); do i = (i + d + FIGHTERS.length) % FIGHTERS.length; while (!Friends.has(FIGHTERS[i]) || on.some(q => q !== s && q.id === FIGHTERS[i].id)); s.id = FIGHTERS[i].id; Sound.select(); Story.crewCards(); };
slots.forEach((s, i) => { const b = document.createElement('button'); b.className = 'mate'; b.innerHTML = '<canvas width="120" height="120"></canvas><small></small><span></span>'; b.onclick = () => swap(s, 1); $('crew').append(b); });
$('mcv').onclick = e => { const r = $('mcv').getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 970, y = (e.clientY - r.top) / r.height * 350, pd = y > 262 && (x > 780 ? 1 : x < 190 && Story.mp ? -1 : 0); if (pd && Story.mp + pd < Story.pages() && !(pd > 0 && LANDS.some(l => (l.pg || 0) === Story.mp && Math.hypot(l.x - x, l.y - y) < 40))) { Story.mp += pd; Sound.swing(); return; } const i = LANDS.findIndex(l => (l.pg || 0) === Story.mp && Math.hypot(l.x - x, l.y - y) < 60); if (i < 0) return; if (i === SAVE.land && LANDS[i].level) Story.go(); else { if (LANDS[i].level) Sound.select(); Story.pick(i); } };
$('petName').oninput = () => { if (SAVE.pet) { SAVE.pet.name = $('petName').value.trim().slice(0, 12) || PETS[SAVE.pet.id].name; keep(); } };
$('mReset').onclick = () => { Sound.select(); const p = SAVE.pets.length, n = Friends.list.length; $('wGo').textContent = [p + (p === 1 ? ' pet' : ' pets'), SAVE.gems.toLocaleString() + ' gems', n + (n === 1 ? ' unlocked fighter' : ' unlocked fighters'), 'and every page and level you have finished'].join(', '); show('wipe'); $('wNo').focus(); };
$('wNo').onclick = () => { Sound.select(); Story.map(); };
$('wYes').onclick = () => { Object.assign(SAVE, { gems: 0, cleared: 0, pages: [], pet: null, best: 0, pets: [], lands: {}, land: 0, seen: {}, at: null }); Friends.list = []; Friends.keep(); keep(); Sound.tick(); Story.map(); };
$('petSwap').onclick = () => { const i = SAVE.pets.indexOf(SAVE.pet); SAVE.pet = SAVE.pets[(i + 1) % SAVE.pets.length]; keep(); Sound.select(); Story.crewCards(); };
$('endGo').onclick = () => { if (Story.next > 0) { SAVE.land = Story.next; Story.next = -1; keep(); Story.start(); return; } Story.start(Story.won ? 0 : S.done); }; $('endMap').onclick = () => Story.map();

$('petFeed').onclick = () => { if (!SAVE.pet || SAVE.gems < Raise.cost) return; SAVE.gems -= Raise.cost; const up = Raise.grow(SAVE.pet, 30); keep(); if (up) Sound.full(); else Sound.select(); Story.crewCards(); $('mNote').textContent = SAVE.pet.name + (up ? ' grew to level ' + SAVE.pet.lv + '!' + (SAVE.pet.lv === RIDE_LEVEL ? ' Big enough to ride now: tap RIDE in a story level, or press R.' : '') : ' ate it all up. Yum.'); };

// ---- raising your pet outside the story: it comes to regular fights with player 1, and learns there too ----
const Raise = {
  cost: 100,
  grow(p, n) { const was = p.lv; p.xp += n; while (p.xp >= xpNeed(p.lv)) { p.xp -= xpNeed(p.lv); p.lv++; } return p.lv - was; },
  bring(f) { if (!SAVE.pet) return; f.pet.kind = SAVE.pet.id; f.pet.level = Math.min(4, SAVE.pet.lv); f.pet.mine = true; },   // no stronger than level 4 here, so fights stay fair
  after() { const f = G.f.find(q => q.slot === 0), el = $('resPet'); el.textContent = ''; if (!f || !f.pet || !f.pet.mine || Net.guest) return; const p = SAVE.pet, n = Math.min(60, Math.round(8 + f.kos * 7 + (f.stocks > 0 ? 14 : 0))), up = Raise.grow(p, n); keep(); el.textContent = p.name + (up ? ' grew to level ' + p.lv + '!' : ' learned from that fight: ' + Math.floor(100 * p.xp / xpNeed(p.lv)) + '% of the way to level ' + (p.lv + 1)); }
};
const results0 = Menu.results; Menu.results = w => { results0(w); Raise.after(); };
if (navigator.storage && navigator.storage.persist) addEventListener('pointerdown', () => navigator.storage.persist().catch(() => {}), { once: true });   // ask the browser not to clear the save
