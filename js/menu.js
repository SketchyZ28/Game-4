// =========================================================
// MENU.JS - title + fighter select, pause, results, and the main loop
// =========================================================
const $ = id => document.getElementById(id);
const slots = [{ slot: 0, id: 'marionette', cpu: false }, { slot: 1, id: 'inkwell', cpu: true }, { slot: 2, id: 'moonfeather', cpu: true }, { slot: 3, id: 'cinderfist', cpu: true, off: true }, { slot: 4, id: 'truce', cpu: true, off: true }];
const opts = { stage: -1, stocks: 3, level: 0, random: true, pets: true, style: 4, friends: 0 };   // friends: how many bots come along in story mode. Solo until you ask for some
try { const n = JSON.parse(localStorage.getItem('urs-bots')); if (n >= 0 && n <= 4) opts.friends = n | 0; } catch (e) {}
let lastStage = 0, padSel = 0;

const Menu = {
  joinPad(n) {   // a new controller pressed a button: the first one is player 1, the rest take a CPU's place
    if (n === 0) return 0; if (G.mode !== 'menu' && !G.demo) return -1;
    const s = slots.find(q => q.slot > 0 && q.cpu && (q.slot < 4 || !$('map').hidden)); if (!s) return -1; s.cpu = false; s.off = false; Sound.select(); drawMenu(); Story.crewCards(); return s.slot;
  },
  open() { if (Editor.testing) { Editor.back(); return; } demo(); show('menu'); Sound.song(7); drawMenu(); },
  results(w) {
    $('rname').textContent = w.c.name; $('res').style.setProperty('--c', w.c.color); $('res').style.setProperty('--b', w.c.bg[0]); Menu.w = { ...w, x: 0, y: 0, vx: 0, vy: 0, face: 1, size: 1, win: true, ground: true, pow: null, atk: null, stun: 0, dodge: 0, inv: 0, flash: 0, ledge: 0, crouch: false, meter: 100 };
    $('rows').innerHTML = [...G.f].sort((a, b) => b.stocks - a.stocks || b.kos - a.kos).map(f => `<tr><th style="color:${f.c.color}">${f.cpu ? 'CPU' : 'P' + (f.slot + 1)} ${f.c.name}</th><td>${f.kos}</td><td>${Math.round(f.dealt)}</td><td>${f.powers}</td></tr>`).join('');
    $('toMenu').textContent = Editor.testing ? 'Back to the editor' : 'Change fighters'; show('res'); Sound.song(7); Sound.full(); padSel = 0;
  }
};
function show(id) { for (const s of ['menu', 'pause', 'res', 'show', 'map', 'end', 'net', 'guest', 'how2', 'stages', 'edit', 'scene', 'plot', 'ctl', 'dress', 'make', 'mine', 'maker', 'wipe', 'choice', 'finish', 'juke']) $(s).hidden = s !== id; if (id !== 'ctl') document.body.classList.remove('tedit'); document.body.classList.toggle('play', !id); }
function demo() { const ids = Friends.open().map(f => f.id).sort(() => Math.random() - 0.5).slice(0, 4); startMatch(ids.map((id, slot) => ({ slot, id, cpu: true })), pick(STAGES), { stocks: 3, level: 1, random: true, demo: true, pets: true }); }
function fight() {
  const on = slots.filter((s, i) => !s.off && i < 4); if (on.length < 2) { slots[1].off = false; return fight(); }
  let st = opts.stage; if (typeof st === 'string' ? !MyMaps.get(st) : !STAGES[st]) st = -1; if (st === -1) { do st = Math.floor(Math.random() * STAGES.length); while (st === lastStage); lastStage = st; }
  startMatch(on, stageOf(st), opts); show(null); if (document.activeElement) document.activeElement.blur();
}
function onPause() { if (!$('ctl').hidden) { Ctl.close(); return; } if (G.mode === 'edit') return; if (Net.guest) { Net.me.b[5]++; return; } if (G.theater) { Menu.open(); return; } if (G.demo) return; if (G.mode === 'fight') { G.mode = 'pause'; $('quit').textContent = Editor.testing ? 'Back to the editor' : 'Quit to menu'; show('pause'); padSel = 0; } else if (G.mode === 'pause') { G.mode = 'fight'; show(null); } }

// ---- fighter tiles ----
const tiles = $('tiles');
FIGHTERS.forEach((c, i) => {
  const b = document.createElement('button'); b.className = 'tile'; b.style.setProperty('--c', c.color); b.style.setProperty('--b', c.bg[0]); b.setAttribute('aria-label', c.name);
  b.innerHTML = `<canvas width="176" height="176"></canvas><span>${c.name}</span><i></i>`; b.onclick = () => { if (!Friends.has(c)) { Sound.tick(); $('tip').textContent = 'Somebody is waiting to be found in ' + c.where + ', in story mode.'; return; } slots[0].id = c.id; Sound.select(); drawMenu(); }; tiles.append(b);
});
function toCanvas(c, fn) { const keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height); fn(); ctx = keep; }
const dummy = (c, x) => ({ c, x: 0, y: 0, vx: 0, vy: 0, face: 1, ground: true, size: 1, pct: 0, meter: 100, slot: 0, walk: 0, ...x });
const tileOf = i => i < ROSTER ? FIGHTERS[i] : Mine.tileFighter();   // the last tile is for fighters you made
function drawMenu() {
  for (const s of slots) if (!Friends.has(byId(s.id))) s.id = pick(FIGHTERS.filter(c => !c.needs && !slots.some(q => q.id === c.id))).id;
  [...tiles.children].forEach((b, i) => { const c = tileOf(i); if (!c) return; const ok = Friends.has(c), who = slots.filter((s, i) => !s.off && i < 4 && s.id === c.id); b.classList.toggle('me', slots[0].id === c.id); b.classList.toggle('lock', !ok); b.children[1].textContent = ok ? c.name : '???'; if (i >= ROSTER) { b.style.setProperty('--c', c.color); b.style.setProperty('--b', c.bg[0]); } b.lastChild.innerHTML = who.map(s => `<b style="background:${s.cpu ? '#cfc4d2' : ['#ffe14d', '#ff6b5e', '#5ed0ff', '#7ee06a'][s.slot]}">${s.cpu ? 'CPU' : 'P' + (s.slot + 1)}</b>`).join(''); });
  const c = byId(slots[0].id); $('tip').innerHTML = `<b style="color:${c.color}">${c.l1} ${c.l2}</b> ${c.tip}` + (c.mine && !c.raw && Mine.on().length > 1 ? ' Tap again for your next one.' : '');
  document.querySelectorAll('#slots button').forEach((b, i) => { const s = slots[i]; b.textContent = s.off ? 'Empty' : s.cpu ? 'CPU' : 'Player ' + (i + 1); b.dataset.s = s.off ? 'off' : s.cpu ? 'cpu' : 'on'; });
  $('oStage').textContent = !stageOf(opts.stage) ? 'Random' : stageOf(opts.stage).name.toLowerCase().replace(/\b\w/g, q => q.toUpperCase()); $('oStocks').textContent = opts.stocks; $('oLevel').textContent = ['Easy', 'Normal', 'Hard'][opts.level]; $('oRandom').textContent = opts.random ? 'On' : 'Off'; $('oPets').textContent = opts.pets ? 'On' : 'Off'; $('oStyle').textContent = STYLES[opts.style].name;
}
document.querySelectorAll('#slots button').forEach((b, i) => b.onclick = () => { const s = slots[i]; if (i === 0) return; if (s.cpu && !s.off) s.off = true; else if (s.off) { s.off = false; s.cpu = true; s.id = pick(Friends.open()).id; } Sound.select(); drawMenu(); });
const cyc = { bStocks: () => { opts.stocks = opts.stocks % 5 + 1; }, bLevel: () => { opts.level = (opts.level + 1) % 3; }, bRandom: () => { opts.random = !opts.random; }, bPets: () => { opts.pets = !opts.pets; }, bStyle: () => { opts.style = (opts.style + 1) % STYLES.length; } };
for (const k in cyc) $(k).onclick = () => { cyc[k](); Sound.select(); drawMenu(); };
$('go').onclick = fight; $('again').onclick = fight; $('toMenu').onclick = () => Menu.open(); $('quit').onclick = () => { if (!G.story) return Menu.open(); SAVE.gems += S.got; S.got = 0; if (SAVE.at) SAVE.at.got = 0; keep(); Story.map(); }; $('resume').onclick = onPause; $('pbtn').onclick = onPause;
$('mute').onclick = () => { $('mute').textContent = Sound.toggle() ? 'Sound: off' : 'Sound: on'; };
$('build').textContent = 'Build ' + BUILD;

// ---- power move theater: watch any move in any style, on a loop ----
const T = { i: 4, wait: 0 };
function theater() {
  const c = FIGHTERS[T.i], foes = ['cube', 'hound', 'visor'].filter(q => q !== c.id).concat('beanie').slice(0, 3); G.f = [];
  startMatch([{ slot: 0, id: c.id, cpu: false }, ...foes.map((id, k) => ({ slot: k + 1, id, cpu: true }))], STAGES[T.i % 3], { stocks: 3, level: 0, random: false, pets: false, style: opts.style, theater: true });
  G.count = 0; [-260, 90, 210, 330].forEach((x, k) => { G.f[k].x = G.f[k].home = x; G.f[k].face = k ? -1 : 1; }); T.wait = 24; show('show'); $('sName').textContent = c.name; $('sStyle').textContent = STYLES[opts.style].name + ' style' + (opts.style === 4 ? ' (' + STYLES[LOOK[c.id]].name + ')' : '');
}
function theaterStep() { const f = G.f[0]; if (f.pow || shots.length) { T.wait = 85; return; } if (--T.wait === 0) { G.f.forEach(o => { Object.assign(o, { x: o.home, y: 0, vx: 0, vy: 0, stun: 0, launch: false, pct: o.slot ? 45 : 30, inv: 0, face: o.slot ? -1 : 1 }); o.ground = G.plats[0]; }); f.meter = 100; f.fire = true; } }
function theaterInput(f) { const o = { x: 0, y: 0, jump: false, atk: false, dodge: false, pow: false }; Input.get(f.slot); if (f.fire) { f.fire = false; o.pow = true; } return o; }
const sw = (id, fn) => { $(id).onclick = () => { fn(); Sound.select(); theater(); }; };
sw('sPrev', () => { do T.i = (T.i + FIGHTERS.length - 1) % FIGHTERS.length; while (!Friends.has(FIGHTERS[T.i])); }); sw('sNext', () => { do T.i = (T.i + 1) % FIGHTERS.length; while (!Friends.has(FIGHTERS[T.i])); }); sw('sLook', () => { opts.style = (opts.style + 1) % STYLES.length; });
$('sBack').onclick = () => Menu.open(); $('watch').onclick = () => { T.i = FIGHTERS.findIndex(f => f.id === slots[0].id); theater(); };

// ---- controllers in the menus ----
function padMenus(frame) {
  if (!$('ctl').hidden && (Ctl.wait || performance.now() < Ctl.cool || frame.some(p => p.hit('start')))) return;
  if (G.mode === 'scene') { for (const p of frame) if (p.slot === 0) { if (p.hit('a') || p.hit('start') || p.hit('x')) Plot.next(); else if (p.hit('b')) Plot.done(); } return; }
  for (const p of frame) {
    if (p.hit('start')) { if (!$('menu').hidden) { fight(); return; } if (!$('map').hidden) { Story.go(); return; } if (!$('end').hidden) { $('endGo').click(); return; } if (G.mode === 'over') { fight(); return; } onPause(); return; }
    if (!$('menu').hidden) { const s = slots[p.slot], i = FIGHTERS.findIndex(f => f.id === s.id); let n = i; if (p.hit('r')) n++; if (p.hit('l')) n--; const cols = getComputedStyle(tiles).gridTemplateColumns.split(' ').length; if (p.hit('d')) n += cols; if (p.hit('u')) n -= cols; if (n !== i) { const go = Math.sign(n - i); n = (n + FIGHTERS.length) % FIGHTERS.length; while (!Friends.has(FIGHTERS[n])) n = (n + go + FIGHTERS.length) % FIGHTERS.length; s.id = FIGHTERS[n].id; Sound.select(); drawMenu(); } if (p.hit('a') && p.slot === 0) { fight(); return; } if (p.hit('b') && p.slot > 0) { /* stay in: put the controller down */ } }
    else if (!$('map').hidden) { if (p.slot === 0 && p.hit('d')) Story.turn(1); if (p.slot === 0 && p.hit('u')) Story.turn(-1); if (p.hit('r')) swap(slots[p.slot], 1); if (p.hit('l')) swap(slots[p.slot], -1); if (p.hit('a') && p.slot === 0) { Story.start(); return; } if (p.hit('b') && p.slot === 0) { Menu.open(); return; } }
    else { const box = !$('pause').hidden ? $('pause') : !$('res').hidden ? $('res') : !$('show').hidden ? $('show') : !$('end').hidden ? $('end') : !$('stages').hidden ? $('stages') : !$('plot').hidden ? $('plot') : !$('ctl').hidden ? $('ctl') : !$('dress').hidden ? $('dress') : !$('make').hidden ? $('make') : !$('mine').hidden ? $('mine') : !$('wipe').hidden ? $('wipe') : !$('choice').hidden ? $('choice') : !$('finish').hidden ? $('finish') : null; if (!box) continue; const b = [...box.querySelectorAll('button')].filter(q => q.offsetParent && !q.disabled); if (p.hit('r') || p.hit('d')) padSel++; if (p.hit('l') || p.hit('u')) padSel--; padSel = (padSel + b.length) % b.length; b[padSel].focus(); if (p.hit('a')) { b[padSel].click(); return; } }
  }
}

// ---- main loop: the world always runs at 60 steps a second, whatever the screen does ----
let lastT = 0, acc = 0, ticks = 0;
function loop(now) {
  requestAnimationFrame(loop); if (Maker.up) { lastT = now; return; } const dt = Math.min(80, now - lastT); lastT = now; if (Net.guest) { Net.loop(now, dt); return; }
  const fr = Input.poll(); if (fr.length && (G.demo || G.mode !== 'fight' || fr.some(p => p.hit('start')))) { padMenus(fr); if (G.mode === 'fight' && !G.demo) Input.used(); }
  acc += dt; let n = 0; while (acc >= 1000 / 60 && n < 5) { step(); Input.used(); ticks++; acc -= 1000 / 60; n++; } if (n === 5) acc = 0;
  render(ticks); Net.tick(now);
  if (!$('menu').hidden) [...tiles.children].forEach((b, i) => { const c = tileOf(i); if (!c) return; const me = slots[0].id === c.id; if (ticks % FIGHTERS.length === i || me) toCanvas(b.firstChild, () => { ctx.translate(86, 168); ctx.scale(0.98, 0.98); drawFighter(dummy(c, me ? { win: true, wear: Wear.of(c.id) } : { slot: i, flash: Friends.has(c) ? 0 : 5 }), ticks); }); });
  if (!$('map').hidden && Math.abs(ticks - (Story.drawn || -9)) > 2) { Story.drawn = ticks; Story.drawMap(ticks); }
  if (!$('res').hidden && Menu.w) toCanvas($('rcv'), () => { ctx.translate(210, 372); ctx.scale(2.35, 2.35); drawFighter(Menu.w, ticks); });
  if (!G.demo && !G.theater && isTouch()) { const me = G.f.find(f => f.slot === 0); if (me) { $('pw').style.setProperty('--p', me.meter + '%'); $('pw').classList.toggle('full', me.meter >= 100); } }
}
Object.values(SF).forEach(f => { try { document.fonts.load(`20px ${f}`); document.fonts.load(`800 20px ${f}`); } catch (e) {} });
addEventListener('load', () => { Menu.open(); requestAnimationFrame(loop); });
