// =========================================================
// GAME.JS - the fight itself: movement, hits, launching, KOs, the Randomizer, CPU players, camera, HUD.
// Feet of a fighter = (x, y). Up is negative y. The main floor's top is y = 0.
// =========================================================
// ---- TUNING: change these and play ----
const TUNE = {
  gravity: 0.62, maxFall: 13, run: 6.6, jump: 14.6, airJump: 13.6, rise: 15.2,
  dash: 1.95, dashTime: 12, dashRest: 22, dashTap: 20,   // speed next to running, how long, wait before the next one, how quick the two taps must be (in 60ths of a second)
  knockback: 1.5,       // everything launches this much harder
  meterDeal: 1.0,       // power gained per point of damage you deal
  meterTake: 0.5,       // ...and per point you take
  randomGap: 13, randomTime: 13   // seconds between Randomizer rolls / how long each lasts
};
// st = wind-up frames, act = frames it can hit, end = total frames, x/y/r = where it hits, base + gr * damage% = launch, ang = launch angle
const ATK = {
  jab:  { st: 3, act: 4, end: 13, x: 44, y: -58, r: 28, dmg: 4, base: 3.2, gr: 0.022, ang: 32 },
  side: { st: 10, act: 5, end: 28, x: 58, y: -58, r: 34, dmg: 13, base: 6.2, gr: 0.105, ang: 36 },
  up:   { st: 6, act: 6, end: 25, x: 6, y: -112, r: 42, dmg: 10, base: 6.2, gr: 0.092, ang: 86 },
  down: { st: 6, act: 5, end: 22, x: 42, y: -14, r: 36, dmg: 8, base: 5, gr: 0.055, ang: 68 },
  nair: { st: 3, act: 11, end: 24, x: 0, y: -48, r: 50, dmg: 7, base: 4.5, gr: 0.062, ang: 42 },
  fair: { st: 7, act: 5, end: 24, x: 48, y: -44, r: 36, dmg: 11, base: 5.2, gr: 0.088, ang: 38 },
  rise: { st: 2, act: 14, end: 30, x: 4, y: -84, r: 48, dmg: 8, base: 6, gr: 0.05, ang: 78 },
  dair: { st: 9, act: 9, end: 30, x: 2, y: 2, r: 34, dmg: 11, base: 4.6, gr: 0.075, ang: -80 },
  // hit, hit, HIT: the third quick one is a big two-handed shove. dash = hitting while you run
  combo: { st: 5, act: 5, end: 23, x: 50, y: -58, r: 36, dmg: 8, base: 6, gr: 0.06, ang: 40 },
  dash: { st: 5, act: 8, end: 26, x: 46, y: -48, r: 36, dmg: 11, base: 5.8, gr: 0.09, ang: 46 },
  // kicks: standing / sideways / up / down, then the same four in the air
  kick: { st: 4, act: 4, end: 16, x: 52, y: -38, r: 30, dmg: 5, base: 4, gr: 0.032, ang: 42 },
  round: { st: 12, act: 5, end: 31, x: 62, y: -66, r: 38, dmg: 14, base: 6.5, gr: 0.108, ang: 32 },
  flip: { st: 5, act: 9, end: 30, x: 8, y: -92, r: 48, dmg: 9, base: 6.4, gr: 0.08, ang: 84 },
  slide: { st: 5, act: 13, end: 31, x: 46, y: -16, r: 32, dmg: 7, base: 4.8, gr: 0.042, ang: 74 },
  spin: { st: 3, act: 14, end: 28, x: 0, y: -36, r: 54, dmg: 8, base: 4.4, gr: 0.06, ang: 40 },
  fly: { st: 6, act: 13, end: 30, x: 46, y: -28, r: 36, dmg: 10, base: 5.4, gr: 0.08, ang: 34 },
  stomp: { st: 6, act: 14, end: 30, x: 2, y: 4, r: 36, dmg: 9, base: 5, gr: 0.07, ang: -75 }
};
// ---- THE RANDOMIZER: every so often the rules change for everyone ----
const EVENTS = [
  { n: 'LOW GRAVITY', s: 'Everybody floats!', c: '#8fd0ff', grav: 0.45 },
  { n: 'GIANT TIME', s: 'Huge bodies, huge hits!', c: '#ff7a45', size: 1.6, kb: 1.12 },
  { n: 'TINY TIME', s: 'Little and very light!', c: '#ff8cc6', size: 0.58, kb: 1.2 },
  { n: 'TURBO', s: 'Feet on fire!', c: '#ffd740', speed: 1.55 },
  { n: 'BOUNCY FLOOR', s: 'Boing. Boing. Boing.', c: '#76e04a', bounce: true },
  { n: 'ICE RINK', s: 'No brakes!', c: '#d8f6ff', ice: true },
  { n: 'POWER PARTY', s: 'Meters fill 4x faster!', c: '#2ee0d0', meter: 4 },
  { n: 'MEGA SMASH', s: 'Every hit launches further!', c: '#ff4081', kb: 1.45 }
];
const BTN = ['jump', 'atk', 'dodge', 'pow', 'kick'];
const WORDS = ['POW!', 'BAM!', 'KRUNCH!', 'BONK!', 'WHAM!', 'KA-POW!', 'CLANG!'];

let fx = [], shots = [], pops = [];
const cam = { x: 0, y: -120, z: 0.6, sh: 0 };
const G = { mode: 'menu', demo: true, st: STAGES[0], plats: [], f: [], t: 0, ev: {}, evT: 0, roll: null, cut: null, count: 0, slow: 0, stop: 0, random: true, level: 1, over: 0 };

const Game = {
  music: null, on: () => G.mode === 'fight' && !G.demo,
  floor: () => G.story ? Story.floorAt(G.cur ? G.cur.x : cam.x) : G.multi ? Maps.floor(G.cur) : G.plats[0],
  foes: f => G.story ? (f.en ? G.f.filter(o => !(o.dead > 0)) : S.en.filter(o => o.stocks > 0)) : G.f.filter(o => o !== f && o.stocks > 0 && !(o.dead > 0)),
  nearest(f) { let b = null, d = 1e9; for (const o of Game.foes(f)) { const q = Math.hypot(o.x - f.x, (o.y - f.y) * 1.2); if (q < d) { d = q; b = o; } } return b; },
  shake(n) { cam.sh = Math.max(cam.sh, n); },
  pop(x, y, s, c, big) { pops.push({ x, y, s, c, big, t: 0, r: rand(-0.16, 0.16) }); },
  spark(x, y, c, n, sp) { for (let i = 0; i < n; i++) { const a = rand(0, 6.28), v = rand(0.3, 1) * sp; fx.push({ k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c, t: 0, life: rand(12, 28), r: rand(2, 5) }); } },
  blast(x, y, r, c) { fx.push({ k: 'boom', x, y, r, c, t: 0, life: 26 }); Game.spark(x, y, c, 26, 13); Game.spark(x, y, '#fff', 12, 9); Sound.boom(); },
  gain(f, n) { if (f.pow || f.en) return; if (f.ride) n *= 1.6; const was = f.meter; f.meter = Math.min(100, f.meter + n * (G.ev.meter || 1)); if (was < 100 && f.meter >= 100 && !(G.story && f.cpu)) { Game.pop(f.x, f.y - 150, 'POWER READY!', f.c.color); if (!f.cpu && !G.demo) Sound.full(); } },
  // hit everyone in a circle. dir 0 = away from the centre. out = launch straight away from the centre
  area(by, x, y, r, dmg, base, gr, ang, dir, out) {
    let n = 0; for (const o of Game.foes(by)) { const s = o.size, dx = o.x - x, dy = o.y - 46 * s - y; if (Math.hypot(dx, dy) < r + 32 * s) { Game.hit(by, o, dmg, base, gr, out ? clamp(-dy / (Math.abs(dx) + 20) * 45 + 25, 15, 80) : ang, dir || Math.sign(dx) || 1); n++; } } return n;
  },
  hit(by, o, dmg, base, gr, ang, dir) {
    if (o.inv > 0 || o.stocks <= 0 || o.dead > 0) return false; if (o.blk > 0 && blockHit(by, o, dmg, base + gr * 40, dir)) return false;
    o.pct = Math.min(o.en ? 1e6 : 999, o.pct + dmg); by.dealt += dmg; o.last = by; o.lastT = G.t;
    let v = (base + gr * (G.story ? (o.en ? 55 : 18) : o.pct)) * by.c.pow / o.c.weight * TUNE.knockback * (G.ev.kb || 1);
    if (o.cpu !== by.cpu && !o.cpu && G.level === 0) v *= 0.72;   // easy: people get launched a bit less
    if (ang < 0 && o.ground) ang = 70;
    const a = ang * Math.PI / 180;
    if (gr || !o.pow) { o.vx = Math.cos(a) * v * dir; o.vy = -Math.sin(a) * v; o.stun = Math.round(6 + v * 1.35); o.launch = v > 10; o.atk = null; o.ledge = 0; if (o.vy < -1) o.ground = null; if (o.pow && !by.pow) o.vx = o.vy = o.stun = 0; }
    if (o.brk) { o.stun += o.brk; o.brk = 0; }
    o.flash = 5; const x = o.x - dir * 14, y = o.y - 50 * o.size;
    Game.spark(x, y, by.c.color, 6 + dmg, 4 + v * 0.5); fx.push({ k: 'star', x, y, r: 18 + dmg * 2.4, a: rand(0, 6), t: 0, life: 9 });
    if (v > 13 && !(G.story && by.cpu && !by.en && !by.pow)) { Game.pop(x, y - 40, by.pow || G.t - (by.powT || -999) < 90 ? by.c.boom : pick(WORDS), '#ffe14d', v > 20); Game.shake(Math.min(20, v * 0.7)); }
    if (!G.story || !by.cpu || !o.cpu) G.stop = Math.max(G.stop, Math.min(9, Math.round(dmg * 0.45))); Sound.hit(dmg); if (!o.cpu) Input.rumble(o.slot, 60 + v * 8, Math.min(1, v / 22)); if (!by.cpu && dmg > 7) Input.rumble(by.slot, 50, 0.35);
    if (!by.pow) Game.gain(by, dmg * TUNE.meterDeal + 1.5); Game.gain(o, dmg * TUNE.meterTake + 1); if (G.story) Story.onHit(by, o, dmg);
    return true;
  }
};

function makeFighter(slot, id, cpu, x) {
  return { slot, c: byId(id), cpu, x, y: 0, vx: 0, vy: 0, face: x < 0 ? 1 : -1, ground: G.plats[0], jumps: 1, rise: 1, airDodge: 1, atk: null, stun: 0, launch: false, dodge: 0, dcd: 0, inv: 0, flash: 0, blk: 0, ledge: 0, noLedge: 0,
    size: 1, pct: 0, meter: 0, stocks: G.stocks || 3, dead: 0, pow: null, walk: 0, dealt: 0, kos: 0, powers: 0, buf: {}, ai: { t: 0, x: 0, stk: 0, guard: 0 }, last: null, dropT: 0, coy: 0 };
}
function startMatch(slots, stage, opts) {
  G.story = false; G.cur = null; G.st = stage; G.stocks = opts.stocks; G.random = opts.random; G.level = opts.level; G.demo = !!opts.demo; G.style = opts.style || 0; G.theater = !!opts.theater;
  G.plats = stage.plats.map(p => ({ ...p, bx: p.x, dx: 0 })); fx = []; shots = []; pops = []; G.t = 0; G.ev = {}; G.evT = 0; G.roll = null; G.cut = null; G.over = 0; G.stop = 0; G.slow = 0; G.nextEv = TUNE.randomGap * 60;
  G.f = slots.map((s, i) => makeFighter(s.slot, s.id, s.cpu, slots.length === 1 ? 0 : lerp(-0.26, 0.26, i / (slots.length - 1)) * G.plats[0].w));
  if (opts.pets) G.f.forEach(f => { f.pet = Pets.make(f); if (f.slot === 0 && !f.cpu && !opts.demo) Raise.bring(f); });
  G.count = opts.demo ? 0 : 170; G.mode = 'fight'; cam.x = 0; cam.y = -140; Maps.begin(stage); if (!opts.demo) Sound.song(stage.song);
}

// ---------------- one frame of the world ----------------
function step() {
  if (G.mode !== 'fight') return;
  if (G.count > 0) { if (G.count % 50 === 20 && G.count > 30) Sound.tick(); if (--G.count === 20) Sound.power(); if (G.count > 20) { G.f.forEach(f => { Input.get(f.slot); }); return; } }
  if (G.cut) { const c = ++G.cut.t; const sty = styleOf(G.cut.f.c); if (c === 45 || (sty === 1 && c === 38) || (sty === 3 && c === 36)) Sound.boom(); if (sty === 2 && (c === 3 || c === 16 || c === 29)) Sound.hit(10); if (!G.theater && c > 24) for (const f of G.f) if (!f.cpu && Input.get(f.slot).atk) G.cut.t = CUT + 1; if (G.cut.t > CUT) { const f = G.cut.f; G.cut = null; f.pow = { t: 0 }; } return; }
  if (G.stop > 0) { G.stop--; bufferInputs(); return; }
  if (G.over > 0 && ++G.over % 3) return;          // slow motion after the last KO
  if (G.over > 150) { finish(); return; }
  G.t++; if (G.theater) theaterStep();
  if (G.multi) Maps.step(); else for (const p of G.plats) if (p.mx) { const nx = p.bx + Math.sin(G.t * p.sp) * p.mx; p.dx = nx - p.x; p.x = nx; }
  randomizer();
  if (Orb.on()) Orb.tick(); for (const f of G.f) { G.cur = f; stepFighter(f); if (f.stocks > 0 && !f.dead) Pets.step(f); }
  stepShots(); if (G.story) { Story.step(); return; } if (Orb.on()) { Orb.push(); return; }
  // gentle push so nobody stands inside anybody
  for (let i = 0; i < G.f.length; i++) for (let j = i + 1; j < G.f.length; j++) { const a = G.f[i], b = G.f[j]; if (a.dead || b.dead || !a.ground || !b.ground || a.dodge || b.dodge) continue; const d = b.x - a.x; if (Math.abs(d) < 34 && Math.abs(a.y - b.y) < 30) { const s = (d >= 0 ? 1 : -1) * 0.9; a.x -= s; b.x += s; } }
}
function randomizer() {
  if (!G.random || G.over) return;
  if (G.roll) { const r = G.roll; r.t++; if (r.t < 66 && r.t % 6 === 0) { r.i = (r.i + 1 + Math.floor(Math.random() * 3)) % EVENTS.length; if (!G.demo) Sound.tick(); } if (r.t === 66) { r.i = r.final; G.ev = EVENTS[r.i]; G.evT = TUNE.randomTime * 60; if (!G.demo) Sound.full(); } if (r.t > 150) G.roll = null; return; }
  if (G.evT > 0) { if (--G.evT === 0) { G.ev = {}; G.nextEv = TUNE.randomGap * 60; } return; }
  if (--G.nextEv <= 0) { let n; do n = Math.floor(Math.random() * EVENTS.length); while (n === G.lastEv); G.lastEv = n; G.roll = { t: 0, i: 0, final: n }; }
}
function bufferInputs() { for (const f of G.f) if (!f.cpu) { const i = Input.get(f.slot); for (const k of BTN) if (i[k]) f.buf[k] = 8; f.lastIn = i; } }

function stepFighter(f) {
  const m = Game.floor(), ev = G.ev, c = f.c;
  if (f.stocks <= 0) return;
  if (f.blk && (f.dead > 0 || f.stun > 0 || f.pow || f.ledge > 0 || f.dodge > 0)) f.blk = 0;
  if (f.dead > 0) { if (!f.cpu) Input.get(f.slot); if (--f.dead === 0 && G.story) Story.back(f); else if (f.dead === 0) Object.assign(f, { x: clamp((f.slot - 1.5) * 150, -m.w / 2 + 60, m.w / 2 - 60), y: -430, ...(G.multi ? Maps.back(f) : {}), vx: 0, vy: 0, pct: 0, inv: 130, stun: 0, launch: false, ground: null, jumps: 1, rise: 1, airDodge: 1, atk: null, last: null }); return; }
  const i = G.theater ? theaterInput(f) : f.cpu ? (G.story ? Story.ally(f) : G.multi ? Maps.roam(f) : think(f)) : Input.get(f.slot);
  if (f.cpu && i.atk && i.y > -0.5 && !G.theater && Math.random() < 0.38) { i.atk = false; i.kick = true; }   // CPUs mix kicks in
  for (const k of BTN) { if (i[k]) f.buf[k] = 8; else if (f.buf[k] > 0) f.buf[k]--; }
  if (f.cpu) { if (f.ground && !f.blk && !f.atk && !(f.stun > 0) && !(f.ai.guard > 0) && !G.theater) { const e = Game.nearest(f); if (e && Math.abs(e.x - f.x) < 150 && Math.abs(e.y - f.y) < 90 && Math.random() < (e.atk ? [0.01, 0.035, 0.07] : [0.0008, 0.003, 0.006])[G.level]) f.ai.guard = Math.round(rand(20, 50)); }
    if (i.dodge && f.ground && !f.blk && Math.random() < 0.5) { i.dodge = false; f.ai.guard = Math.round(rand(16, 58)); } if (f.ai.guard > 0) { f.ai.guard--; i.blk = true; i.x = 0; i.jump = i.atk = i.kick = i.pow = false; } }   // CPUs block about half the time they would dodge
  f.jh = !!i.jh; f.iy = i.y; if (!f.cpu) f.lastIn = i;   // jump held down: jetpacks
  // ---- dash: the same direction twice, fast ----
  { const s = Math.abs(i.x) > 0.6 ? Math.sign(i.x) : 0; if (s && s !== f.held) { if (s === f.tapD && G.t - f.tapT < TUNE.dashTap && !f.cpu) { f.dshw = 8; f.tapD = 0; } else { f.tapD = s; f.tapT = G.t; } } if (s || Math.abs(i.x) < 0.3) f.held = s; if (f.dshw > 0) f.dshw--; if (f.dsc > 0) f.dsc--; if (f.stun > 0 || f.pow || f.dodge > 0 || f.blk > 0 || f.ledge > 0) f.dsh = 0;
    if (f.cpu && s && f.ground && !f.dsc && !f.atk && !G.theater && !G.scroll && Math.random() < [0.002, 0.007, 0.014][G.level]) { const e = Game.nearest(f), p = f.ground; if (e && (e.x - f.x) * s > 230 && Math.abs(e.y - f.y) < 90 && Math.abs(f.x + s * 210 - p.x) < p.w / 2) f.dshw = 2; } }
  const want = k => f.buf[k] > 0, use = k => { f.buf[k] = 0; };
  f.size = lerp(f.size, ev.size || 1, 0.08); if (Math.abs(f.size - (ev.size || 1)) < 0.004) f.size = ev.size || 1;
  for (const k of ['inv', 'flash', 'dcd', 'noLedge']) if (f[k] > 0) f[k]--;
  const spd = TUNE.run * c.speed * (ev.speed || 1) * (f.ride ? (PETS[f.pet && f.pet.kind] || PETS.blot).ride : 1), g = TUNE.gravity * G.st.grav * (ev.grav || 1); f.crouch = false;

  // --- POWER MOVE ---
  if (want('pow') && f.meter >= 100 && !f.pow && !(f.stun > 0) && !f.dodge && !G.over) {
    use('pow'); f.meter = 0; f.powT = G.t; f.powers++; f.atk = null; f.ledge = 0; const o = Game.nearest(f); if (o) f.face = o.x >= f.x ? 1 : -1; Sound.power();
    f.ride = false; if (G.demo || (G.story && f.cpu)) f.pow = { t: 0 }; else G.cut = { f, t: 0 }; if (G.cut) return;
  }
  if (f.pow) { f.inv = Math.max(f.inv, 3); if (POWERS[c.move].step(f, ++f.pow.t)) { f.pow = null; f.lift = null; f.powT = G.t; f.strs = null; f.beam = 0; f.fallThru = false; f.inv = 20; fx.aim = null; } }
  else if (f.stun > 0) {
    f.stun--; if (!f.launch && f.pct < 60 && Math.abs(f.x + f.vx - m.x) > m.w / 2 - 14 && Math.abs(f.x - m.x) < m.w / 2 && f.y > m.y - 90) f.vx = 0;   // light hits never carry you over the edge
    if (f.launch) { if (G.t % 2 === 0) fx.push({ k: 'smoke', x: f.x, y: f.y - 45, r: rand(9, 16), t: 0, life: 24 }); } f.vx += i.x * 0.12; if (!f.stun) f.launch = false;
  } else if (f.ledge > 0) {
    f.vx = f.vy = 0; f.inv = Math.max(f.inv, 2);
    if (--f.ledge === 0 || want('jump')) { use('jump'); f.ledge = 0; f.vy = -11.5 * Math.sqrt(G.st.grav); f.vx = f.face * 4.6; f.noLedge = 40; f.inv = 10; f.jumps = 1; f.rise = 1; }
  } else if (f.dodge > 0) {
    f.dodge--; f.inv = f.dodge > 5 ? Math.max(f.inv, 2) : f.inv; if (f.ground) f.vx *= 0.955; else { f.vx *= 0.95; f.vy *= 0.92; } if (!f.dodge) f.dcd = 16;
  } else if (f.blk > 0) {   // holding a block
    f.vx *= 0.8; f.blk++; if (Math.abs(i.x) < 0.3) f.still = true; const quick = f.blk < 8 && !f.own; if (!f.ground) f.blk = 0;
    else if (want('jump') || want('atk') || want('kick')) { f.blk = 0; f.dcd = Math.max(f.dcd, 8); }
    else if (f.still && Math.abs(i.x) > 0.6 && !f.own && !f.dcd) { f.blk = 0; f.dodge = 24; f.vx = Math.sign(i.x) * 10.5; Sound.dodge(); }   // push a direction to roll out of it
    else if (!i.hold && !i.blk) { f.blk = 0; f.dcd = 10; if (quick) { f.dodge = 24; f.dcd = 0; f.vx = -f.face * 7.4; Sound.dodge(); } }   // a quick tap is a dodge
    use('dodge');
  } else {
    const vy0 = f.vy, down = i.y > 0.55, up = i.y < -0.5, side = Math.abs(i.x) > 0.35 && Math.abs(i.x) >= Math.abs(i.y) * 0.85;
    if (want('atk') && !f.atk) {
      use('atk'); if (Math.abs(i.x) > 0.3) f.face = Math.sign(i.x);
      let k = f.ground ? (up && !side ? 'up' : down && !side ? 'down' : side ? 'side' : 'jab') : (up && !side ? (f.rise ? 'rise' : 'up') : down && !side ? 'dair' : side ? 'fair' : 'nair');
      if (k === 'side' && Math.abs(f.vx) > 5 && f.vx * f.face > 0) k = 'dash';
      if (k === 'jab') { f.cmb = G.t - (f.jabT || -99) < 26 ? (f.cmb || 0) + 1 : 1; f.jabT = G.t; if (f.cmb > 2) { k = 'combo'; f.cmb = 0; } }
      f.alt = !f.alt; f.atk = { k, d: ATK[k], t: 0, hit: new Set(), alt: f.alt }; f.dropT = 0;
      if (k === 'rise') { f.rise = 0; f.vy = -TUNE.rise * Math.sqrt(G.st.grav) * Math.sqrt(ev.grav ? 0.7 : 1); f.vx = f.vx * 0.5 + i.x * 5; }
      if ((k === 'side' || k === 'combo') && f.ground) f.vx = f.face * 5.5; if (k === 'dash') f.vx = f.face * (f.dsh > 0 ? 11.5 : 9);
    } else if (want('kick') && !f.atk) {
      use('kick'); if (Math.abs(i.x) > 0.3) f.face = Math.sign(i.x);
      const k = up && !side ? 'flip' : f.ground ? (down && !side || f.dsh > 0 ? 'slide' : side ? 'round' : 'kick') : (down && !side ? 'stomp' : side ? 'fly' : 'spin');
      f.atk = { k, d: ATK[k], t: 0, hit: new Set(), alt: false }; f.dropT = 0;
      if (k === 'slide') f.vx = f.face * 11; if (k === 'round') f.vx = f.face * 3.5; if (k === 'fly') { f.vx = f.face * 9.5; f.vy = Math.min(f.vy, -2); } if (k === 'stomp') { f.vy = 10; f.vx *= 0.4; } if (k === 'flip' && f.ground) { f.vy = -7.5 * Math.sqrt(G.st.grav); f.ground = null; }
    } else if (G.story && f.ground && Story.canRide(f) && ((down && want('dodge')) || f.rideB)) {
      if (f.rideB) f.rideB = 0; else use('dodge'); f.ride = !f.ride; f.dcd = 14; Sound.select(); Game.spark(f.x, f.y - 20, '#7fe3ff', 14, 7);
    } else if (i.blk && f.ground && !f.dcd && !f.atk) { use('dodge'); f.blk = 1; f.own = true; f.still = false; Sound.swing();
    } else if (want('dodge') && f.ground && Math.abs(i.x) <= 0.3 && !f.dcd && !f.atk && i.hold) { use('dodge'); f.blk = 1; f.own = false; f.still = true; Sound.swing();
    } else if (want('dodge') && !f.dcd && !f.atk && (f.ground || f.airDodge)) {
      use('dodge'); f.dodge = 24; Sound.dodge(); const d = Math.abs(i.x) > 0.3 ? Math.sign(i.x) : f.ground ? -f.face * 0.7 : 0; f.vx = d * 10.5; if (!f.ground) { f.airDodge = 0; f.vy = i.y * 9; }
    } else if (want('jump') && !f.atk) {
      if (f.ground || f.coy > 0) { use('jump'); f.vy = -TUNE.jump * Math.sqrt(c.jump * G.st.grav * (ev.grav ? 0.72 : 1)) * (ev.bounce ? 1.18 : 1); f.ground = null; f.coy = 0; Sound.jump(); dust(f); }
      else if (f.jumps > 0) { use('jump'); f.jumps--; f.vy = -TUNE.airJump * Math.sqrt(c.jump * G.st.grav * (ev.grav ? 0.72 : 1)); f.vx = i.x * spd * 0.9; Sound.jump(); fx.push({ k: 'halo', x: f.x, y: f.y, c: c.color, t: 0, life: 16 }); }
    }
    if (f.dshw > 0 && !f.dsc && !f.atk && !f.crouch && !f.bike && !f.fly && (f.ground || f.airDodge)) {   // off you go. In the air it uses up your air dodge
      f.dshw = 0; f.dsh = TUNE.dashTime; f.dsc = TUNE.dashTime + TUNE.dashRest; f.face = Math.sign(i.x) || f.face; f.dshd = f.face; if (!f.ground) f.airDodge = 0; Sound.dodge(); for (let q = 0; q < 4; q++) fx.push({ k: 'smoke', x: f.x - f.face * rand(8, 34), y: f.y - rand(2, 14), r: rand(8, 15), t: 0, life: 20 });
    }
    if (f.dsh > 0) { if (f.atk) f.dsh = 0; else if (f.vy < vy0 - 5) { f.dsh = 0; f.vx = f.dshd * spd * 1.35; } }   // hit out of it, or turn it into a long jump
    const busy = f.atk && f.ground;
    if (f.ground) {
      f.crouch = down && !side; const sl = f.ground.ice ? 1 : ev.ice ? 0.8 : 0, tx = busy || f.crouch ? 0 : i.x * spd * (sl ? 1.25 : 1), go = tx && Math.sign(tx) === Math.sign(f.vx || tx) && Math.abs(tx) > Math.abs(f.vx), grip = sl ? (go ? 0.045 : f.crouch ? 0.004 : tx ? 0.02 : 0.009) / sl : 0.2;   // on ice: easy to speed up, slow to turn, hardly stops. Crouching slides
      f.vx = lerp(f.vx, tx, busy ? grip * 0.6 : grip);
      if (!busy && Math.abs(i.x) > 0.3) f.face = Math.sign(i.x);
      f.walk += Math.abs(f.vx) * 0.052;
      if (down && !f.ground.solid && !(G.story && f.ground.y > 60) && !f.atk) { if (++f.dropT > 7) { f.y += 3; f.ground = null; f.fall = 12; f.dropT = 0; } } else f.dropT = 0;
    } else { f.vx = clamp(f.vx + i.x * 0.55, -Math.max(spd * 0.95, Math.abs(f.vx)), Math.max(spd * 0.95, Math.abs(f.vx))); if (Math.abs(i.x) < 0.2) f.vx *= 0.975; if (down && f.vy > -2 && !f.atk) f.vy += 0.55; }
    if (f.dsh > 0) { f.dsh--; f.vx = f.dshd * spd * (f.dsh > 3 ? TUNE.dash : 1.35); if (!f.ground) f.vy = -g; if (f.dsh % 3 === 0) fx.push({ k: 'zip', x: f.x, y: f.y, d: f.dshd, c: c.color, t: 0, life: 13 }); }
  }

  // --- the attack in progress ---
  if (f.atk) {
    const a = f.atk, d = a.d; a.t++; if (a.t === d.st) Sound.swing(); if (f.stun > 0) f.atk = null;
    else if (a.t > d.st && a.t <= d.st + d.act) {
      const s = f.size, x = f.x + f.face * d.x * s, y = f.y + d.y * s, r = d.r * s;
      for (const o of Game.foes(f)) if (!a.hit.has(o) && Math.hypot(o.x - x, clamp(y, o.y - 92 * o.size, o.y) - y) < r + 21 * o.size) { a.hit.add(o); const dir = a.k === 'nair' || a.k === 'up' || a.k === 'rise' || a.k === 'flip' || a.k === 'spin' ? Math.sign(o.x - f.x) || f.face : f.face; if (Game.hit(f, o, d.dmg, d.base, d.gr, d.ang, dir) && (a.k === 'dair' || a.k === 'stomp')) f.vy = a.k === 'stomp' ? -11 : -8; }
    }
    if (f.atk && a.t >= d.end) f.atk = null;
  }

  // --- move, gravity, landing ---
  if (f.ground) { const p = f.ground; f.x += (p.dx || 0); f.y = p.y; f.vy = 0; if (Math.abs(f.x + f.vx - p.x) > p.w / 2 + 6) { if (f.pow) f.vx = 0; else { f.ground = null; f.coy = 6; } } }
  if (f.coy > 0) f.coy--;
  if (!f.ground && !f.ledge) { if (!f.pow || (!['slam', 'vortex', 'knives', 'feathers', 'storm'].includes(f.pow.as || c.move))) f.vy += g * (f.stun > 0 ? 0.82 : 1); if (!f.stun && !f.pow) f.vy = Math.min(f.vy, (i.y > 0.55 ? TUNE.maxFall * 1.45 : TUNE.maxFall) * Math.sqrt(ev.grav || 1)); if (f.stun > 0) { f.vx *= 0.978; if (f.vy < 0) f.vy *= 0.985; } }
  const oy = f.y, ox = f.x; f.x += f.vx; if (!f.ledge) f.y += f.vy;
  if (f.fall > 0) f.fall--;
  if (!f.ground && !f.ledge && f.vy >= 0) for (const p of G.plats) {
    if (Math.abs(f.x - p.x) > p.w / 2 + 8 || oy > p.y - (p.dy || 0) + 5 || f.y < p.y) continue; if (!p.solid && (f.fall > 0 || f.fallThru)) continue;
    if ((f.launch && f.vy > 6) || (ev.bounce && f.vy > 5 && !f.pow && !(i.y > 0.5))) { f.y = p.y; f.vy *= ev.bounce ? -0.86 : -0.6; f.vx *= 0.85; dust(f); Sound.tick(); f.jumps = 1; f.rise = 1; f.airDodge = 1; break; }
    f.y = p.y; if (f.vy > 7) dust(f); f.vy = 0; f.ground = p; f.jumps = 1; f.rise = 1; f.airDodge = 1; f.launch = false; if (f.atk && 'nair fair dair rise spin fly stomp'.includes(f.atk.k)) f.atk = null; break;
  }
  if (G.multi) { if (!f.ledge && !f.lift) Maps.walls(f, ox); Maps.ledge(f, i.x); Maps.touch(f); if (Maps.out(f)) knockOut(f); return; }
  // sides and underside of the main floor
  const free = G.story && Routes.free(f);
  if (!free && !f.ground && f.y > m.y + 6 && f.y - 80 * f.size < m.y + 120 && Math.abs(f.x - m.x) < m.w / 2 + 14) {
    if (Math.abs(f.x - m.x) > m.w / 2 - 60) { const s = Math.sign(f.x - m.x); f.x = m.x + s * (m.w / 2 + 14); f.vx = f.launch ? -f.vx * 0.5 : 0; }
    else if (f.vy < 0) { f.vy = 2; f.y = m.y + 120 + 80 * f.size; }
  }
  // ledge: get close to the edge while falling and you pull yourself up
  const ex = Math.abs(f.x - m.x) - m.w / 2;
  if (!free && !f.ground && !f.stun && !f.pow && !f.dodge && !f.noLedge && !f.ledge && f.vy > -1 && ex > -4 && ex < 40 && f.y > m.y + 24 && f.y < m.y + 132 && (i.x * (m.x - f.x) >= 0)) { f.ledge = 16; f.atk = null; f.face = Math.sign(m.x - f.x); f.x = m.x - f.face * (m.w / 2 + 14); f.y = m.y + 84; }
  if (G.story) { if (f.y > 430) Story.fell(f); return; }
  // blast zones
  if (Math.abs(f.x - m.x) > m.w / 2 + 540 || f.y > 520 || f.y < -960) knockOut(f);
}
function dust(f) { for (const s of [-1, 1]) fx.push({ k: 'smoke', x: f.x + s * 16, y: f.y - 4, vx: s * 1.6, r: 8, t: 0, life: 16 }); }
function knockOut(f) {
  if (G.theater) { Object.assign(f, { x: f.home, y: -200, vx: 0, vy: 0, stun: 0, launch: false, ground: null }); return; }
  if (f.dead || G.over) { f.y = Math.min(f.y, 520); if (G.over) { f.vx = f.vy = 0; } return; }
  f.stocks--; f.dead = 75; f.pow = null; f.lift = null; f.strs = null; f.atk = null; f.meter = Math.min(100, f.meter * 0.6 + 20); f.beam = 0; fx.aim = null; f.stun = 0; f.launch = false; f.ledge = 0; f.dodge = 0;
  const m = G.multi ? { x: cam.x, y: cam.y, w: W / cam.z - 860 } : G.plats[0], by = f.last && G.t - f.lastT < 420 ? f.last : null; if (by) by.kos++;
  const x = clamp(f.x, m.x - m.w / 2 - 430, m.x + m.w / 2 + 430), y = G.multi ? clamp(f.y, cam.y - H / cam.z / 2 + 40, cam.y + H / cam.z / 2 - 60) : clamp(f.y, -760, 420);
  fx.push({ k: 'ko', x, y, a: Math.atan2(-160 - y, m.x - x), c: f.c.color, t: 0, life: 46 }); Game.spark(x, y, f.c.color, 40, 18); Game.shake(26); Sound.ko(); Game.pop(clamp(x, m.x - 500, m.x + 500), G.multi ? clamp(y, m.y - 280, m.y + 220) : clamp(y, -520, 200) - 30, f.stocks ? 'SMASHED!' : 'OUT!', '#ff5a4d', true); if (!f.cpu) Input.rumble(f.slot, 350, 1);
  if (G.f.filter(o => o.stocks > 0).length <= 1) G.over = 1;
}
function finish() {
  if (G.demo) { demo(); return; }
  G.mode = 'over'; const w = G.f.find(o => o.stocks > 0) || G.f[0]; Menu.results(w);
}
function stepShots() {
  shots = shots.filter(s => {
    s.t++; G.cur = s; if (SHOT[s.k]) return SHOT[s.k](s);
    if (s.k === 'ring') { s.r += s.big ? 13 : 11; for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(Math.hypot(o.x - s.x, o.y - 46 - s.y) - s.r) < 34) { s.hit.add(o); Game.hit(s.by, o, s.big ? 14 : 5, s.big ? 8.5 : 3, s.big ? 0.085 : 0, 40, Math.sign(o.x - s.x) || 1); } return s.r < s.max; }
    if (s.k === 'pom') { s.vy += 0.3; s.y += s.vy; let pop = false; for (const o of Game.foes(s.by)) if (Math.hypot(o.x - s.x, o.y - 46 * o.size - s.y) < s.r + 28 * o.size) { Game.hit(s.by, o, 8, 5, 0.06, 72, Math.sign(o.x - s.x) || 1); pop = true; } const m = Game.floor(); if (m.y < s.y && Math.abs(s.x - m.x) < m.w / 2) pop = true; if (pop) { fx.push({ k: 'boom', x: s.x, y: s.y, r: s.r * 1.6, c: s.c, t: 0, life: 14 }); Sound.tick(); } return !pop && s.y < 600; }
    return s.t < (s.k === 'column' ? 26 : 44);
  });
}

// ---------------- CPU players ----------------
function think(f) {
  const o = { x: 0, y: 0, jump: false, atk: false, dodge: false, pow: false }, m = G.plats[0], a = f.ai, L = G.level, e = Game.nearest(f), half = m.w / 2, R = Math.random();
  if (!e || G.over) return o; a.t--;
  const off = Math.abs(f.x - m.x) > half - 4 && !f.ground;
  if (off) {   // get back to the stage
    o.x = Math.sign(m.x - f.x); if (f.stun) return o;
    if (f.vy > 0.5 && f.y > -70) { if (f.jumps && R < 0.3) o.jump = true; else if (!f.jumps && f.rise && f.vy > 3 && f.y > 20 && R < [0.12, 0.3, 0.5][L]) { o.atk = true; o.y = -1; o.x *= 0.45; } }
    return o;
  }
  const dx = e.x - f.x, dy = e.y - f.y, ad = Math.abs(dx), eOff = Math.abs(e.x - m.x) > half;
  if (f.meter >= 100 && !(e.inv > 0) && R < [0.012, 0.035, 0.07][L] && ad < 480) o.pow = true;
  if (a.back > 0) { a.back--; o.x = -Math.sign(dx) * 0.8; } else if (ad > 52) o.x = Math.sign(dx) * (L === 0 ? 0.72 : 1);
  if (f.ground && Math.abs(f.x + o.x * 60) > half - 30 && Math.sign(o.x) === Math.sign(f.x - m.x)) o.x = 0;   // don't walk off after people
  if (dy < -95 && ad < 260 && !eOff && R < 0.07) o.jump = true; if (!f.ground && f.vy > 0 && dy < -90 && f.jumps && R < 0.08) o.jump = true;
  if (dy > 70 && f.ground && !f.ground.solid) { o.y = 1; o.x = 0; }
  if (e.atk && ad < 110 && Math.abs(dy) < 90 && R < [0.004, 0.02, 0.06][L]) { o.dodge = true; o.x = Math.sign(dx); }
  if (a.t <= 0 && !(e.inv > 12) && ad < 105 && Math.abs(dy) < 150) {
    a.t = [48, 24, 13][L] + rand(0, [42, 22, 10][L]); if (R < 0.18) a.back = 20;
    const s = Math.sign(dx) || 1, kill = e.pct > 75;
    if (f.ground) { if (dy < -60) { o.atk = true; o.x = 0; o.y = -1; } else if (Math.abs(dy) < 60) { o.atk = true; if (kill ? R < 0.75 : R < 0.35) { o.x = s; } else if (R < 0.55) { o.x = 0; o.y = 1; } else { o.x = 0; f.face = s; if (L) a.t *= 0.45; } } }
    else { o.atk = true; if (dy > 60 && ad < 50 && Math.abs(f.x) < half) { o.y = 1; o.x = 0; } else if (dy < -70) { o.y = f.rise && f.jumps ? -1 : 0; o.x = 0; } else if (ad > 40) o.x = s; else o.x = 0; }
  }
  return o;
}
