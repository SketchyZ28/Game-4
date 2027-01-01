// =========================================================
// MINE.JS - fighters you made yourself. The character maker (Game-3/maker) saves them on this device, and the game picks them up here.
// Create menu, the My fighters screen, the maker in a window, and drawing them in a fight.
// =========================================================
const ROSTER = FIGHTERS.length, MAKER_SAVE = 'charmaker1', MOVES0 = Kit.ANIMS(), OWN_MAX = 8;
const KINDS = { all: { name: 'All-rounder', weight: 1.02, speed: 1.02, pow: 1.01, jump: 1.02 }, fast: { name: 'Speedy', weight: 0.98, speed: 1.17, pow: 1, jump: 1.08 }, tank: { name: 'Heavy', weight: 1.12, speed: 0.9, pow: 1.05, jump: 0.95 }, hop: { name: 'High jumper', weight: 1.02, speed: 1.04, pow: 1.02, jump: 1.2 } };
const Mine = {
  chars: [], cfg: {}, sel: null, turn: 0, far: {},
  load() { try { Mine.cfg = JSON.parse(localStorage.getItem('urs-mine') || '{}') || {}; } catch (e) { Mine.cfg = {}; } },
  keep() { try { localStorage.setItem('urs-mine', JSON.stringify(Mine.cfg)); } catch (e) {} },
  powers: () => FIGHTERS.slice(0, ROSTER).filter(Friends.has),
  // a drawing becomes a fighter: looks from the maker, numbers from KINDS, power move from somebody in the roster
  fighter(ch, cfg) {
    const K = KINDS[cfg.kind] || KINDS.all, from = FIGHTERS.slice(0, ROSTER).find(c => c.id === cfg.power) || FIGHTERS[0], q = ch.col, id = 'my-' + ch.id, name = (ch.name.replace(/[^\p{L}\p{N} '!.-]/gu, '').trim() || 'My fighter').toUpperCase().slice(0, 20);
    const lum = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11; }, color = [q.main, q.accent, q.skin, q.second].find(h => lum(h) > 95) || '#ffd24a', s = Kit.solve(ch, { ...Kit.P0 }), tall = Math.max(60, s.d.R * 1.1 - s.head[1]);
    const idle = MOVES0[0], white = { ...ch, col: Object.fromEntries(Object.keys(q).map(k => [k, k === 'line' ? q.line : '#ffffff'])) };
    return { id, name, mine: ch, white, tall, k: 98 / tall * Math.pow(tall / 250, 0.3), head: 'mine', color, accent: q.accent, weight: K.weight, speed: K.speed, pow: K.pow, jump: K.jump, metal: [Kit.mix(q.main, '#ffffff', 0.45), q.main, q.line], move: from.move, l1: from.l1, l2: from.l2, boom: from.boom, bg: [Kit.mix(q.main, '#0c0816', 0.62), Kit.mix(q.accent, '#ffffff', 0.12)], say: 'Watch this!', tip: 'Made by you.', glow: `rgba(${[1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16)).join()},.55)`, cfg };
  },
  read() {   // look in the maker's save
    if (Net.guest) return; let q = null; try { q = JSON.parse(localStorage.getItem(MAKER_SAVE) || 'null'); } catch (e) {} const all = []; for (const o of (q && Array.isArray(q.lib) ? q.lib : []).slice(0, 60)) { try { const c = Kit.norm(o); c.ver = String(c.t); all.push(c); } catch (e) {} }
    Mine.chars = all; Mine.roster();
  },
  on: () => FIGHTERS.slice(ROSTER),
  roster() { FIGHTERS.length = ROSTER; let n = 0; for (const c of Mine.chars) { const f = Mine.cfg[c.id]; if (f && f.on && n < OWN_MAX) { n++; const F = Mine.fighter(c, f); FIGHTERS.push(F); LOOK[F.id] = 0; } } for (const s of slots) if (!byId(s.id)) s.id = pick(FIGHTERS.slice(0, ROSTER).filter(c => !c.needs && !slots.some(q => q.id === c.id))).id; Mine.tile.hidden = !n; },
  tileFighter() { const a = Mine.on(); return a.find(c => c.id === slots[0].id) || a[Mine.turn % Math.max(1, a.length)]; },
  tap() { const a = Mine.on(), i = a.findIndex(c => c.id === slots[0].id); if (!a.length) return; Mine.turn = i < 0 ? Mine.turn % a.length : (i + 1) % a.length; slots[0].id = a[Mine.turn].id; Sound.select(); drawMenu(); },
  // ---------------- drawing ----------------
  anim: (ch, n) => ch.anims.find(a => a.n.toLowerCase() === n.toLowerCase()) || MOVES0.find(a => a.n === n),
  pose(f, ch, t) {   // which of the maker's moves fits what the fighter is doing. Gives { a: move, u: 0..1, p: pose instead, spin }
    const A = n => Mine.anim(ch, n), P = o => ({ a: { d: 900, wind: Math.min(0.9, Math.abs(f.vx) / 9), trail: 'none' }, u: (t * 0.02) % 1, p: { ...Kit.P0, ...o } }), at = (n, u) => ({ a: A(n), u }), loopy = n => { const a = A(n); return { a, u: (t * 16.7 / a.d + (f.slot || 0) * 0.31) % 1 }; }, still = r => ({ ...r, p: { ...Kit.poseAt(r.a, r.u), h: 0, x: 0 } });
    const air = !f.ground, a = f.atk, tuck = { t: 34, n: 14, l1: 96, k1: 124, m1: 84, k2: 118, a1: 70, a2: 104, b1: 62, b2: 104, w: 30 };
    if (f.win) return loopy('Win');
    if (f.stun > 0) return { ...still(at('Hit', 0.3 + 0.12 * Math.sin(t * 0.7))), spin: f.launch ? t * 0.42 * (Math.sign(f.vx) * f.face || 1) : 0 };
    if (f.dsh > 0 && !a) return P({ t: 38, n: -18, l1: 62 * Math.sin(t * 1.1), k1: 50, m1: -62 * Math.sin(t * 1.1), k2: 60, a1: -78, a2: 12, b1: -92, b2: 12, w: 100, f: 'angry' });
    if (f.dodge > 0) return { ...P(tuck), spin: (24 - f.dodge) * 0.27 * (Math.sign(f.vx || 1) * f.face) };
    if (f.pow) { const m = f.pow.as || f.c.move, q = f.pow.t; if (m === 'rush') return still(loopy('Run')); if (m === 'slam' && f.vy > 0) return P({ t: 4, l1: 4, k1: 4, m1: -6, k2: 4, a1: 160, a2: 6, b1: 150, b2: 6, w: 160, f: 'shout' }); return f.scene ? at('Power', 0.62) : still(at('Power', q < 18 ? q / 18 * 0.5 : 0.54 + 0.13 * (1 + Math.sin(q * 0.2)))); }
    if (a) {
      const D = a.d, k = a.t, u = k < D.st ? k / D.st * 0.5 : k < D.st + D.act ? 0.5 + 0.18 * (k - D.st) / D.act : Math.min(1, 0.68 + 0.32 * (k - D.st - D.act) / Math.max(1, D.end - D.st - D.act)), arm = ch.weapon !== 'none' ? 'Slash' : 'Punch', hit = Math.sin(Math.min(1, k / (D.st + 2)) * 1.57);
      if (a.k === 'jab') return still(at('Punch', u)); if ('combo side dash fair'.split(' ').includes(a.k)) return still(at(arm, u)); if (a.k === 'kick' || a.k === 'round' || a.k === 'fly') return still(at('Kick', u));
      if (a.k === 'up' || a.k === 'rise') return { ...P({ t: -8 * hit, n: -14, a1: 30 + 142 * hit, a2: 60 - 54 * hit, b1: 20 + 120 * hit, b2: 20, l1: 16, k1: 24, m1: -18, k2: 16, w: 170, f: 'shout' }), spin: a.k === 'rise' ? k * 0.33 : 0 };
      if (a.k === 'down' || a.k === 'slide') return P({ t: -26, l1: 30 + 58 * hit, k1: 70 - 66 * hit, m1: 44, k2: 128, a1: -40, a2: 40, b1: 60, b2: 60, w: 60, f: 'angry' });
      if (a.k === 'nair' || a.k === 'spin') return { ...P({ ...tuck, a1: 100, a2: 6, b1: -90, b2: 6, l1: a.k === 'spin' ? 92 : 70, k1: a.k === 'spin' ? 6 : 90, w: 90, f: 'shout' }), spin: k * 0.6 };
      if (a.k === 'flip') return { ...P({ ...tuck, l1: 92, k1: 4, m1: 20, k2: 60, a1: 120, b1: 110, f: 'shout' }), spin: -Math.min(1, k / 22) * 6.283 };
      return P({ t: 6, l1: 8, k1: 6, m1: -8, k2: 6, a1: 150, a2: 10, b1: 140, b2: 10, w: 160, f: 'shout' });   // stomp and dair
    }
    if (f.ride) return loopy('Ride'); if (f.ledge > 0) return P({ t: -6, a1: 172, a2: 2, b1: 166, b2: 4, l1: 14, k1: 34, m1: -8, k2: 30, w: 20, f: 'angry' }); if (f.blk > 0 && !air) return still(at('Block', 0.5));
    if (air) return still(at('Jump', f.vy < 0 ? 0.36 + clamp((f.vy + 14) / 14, 0, 1) * 0.19 : 0.58 + clamp(f.vy / 14, 0, 1) * 0.16));
    if (f.crouch) return P({ t: 30, n: -10, l1: 82, k1: 132, m1: 46, k2: 124, a1: 34, a2: 92, b1: 50, b2: 84, w: 24 }); const v = Math.abs(f.vx); if (v > 0.7) return { a: A(v > 3.4 ? 'Run' : 'Walk'), u: ((f.walk || 0) / 6.283 + 1e3) % 1, p: null }; return loopy('Idle');
  },
  draw(f, t) {
    const c = f.c, s = SCALE * (f.size || 1), q = Mine.pose(f, c.mine, t), hop = f.win ? -Math.abs(Math.sin(t * 0.13)) * 5 : 0; ctx.save(); ctx.translate(f.x, f.y + hop - (f.ride ? 30 : 0)); ctx.scale((f.face || 1) * s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (f.inv > 0 && !f.dodge && !f.pow && Math.floor(t / 4) % 2) ctx.globalAlpha *= 0.5; if (q.spin) { ctx.translate(0, -44); ctx.rotate(q.spin); ctx.translate(0, 44); }
    if (f.meter >= 100 && !f.win && !f.scene && !(f.flash > 0)) glow(0, -40, 58 + Math.sin(t * 0.2) * 8, c.glow); ctx.scale(c.k, c.k); let a = q.a, p = q.p; const mood = MOOD === 'shout' ? 'shout' : MOOD === 'fierce' ? 'angry' : MOOD === 'wink' ? 'happy' : ''; if (mood) { p = { ...(p || Kit.poseAt(a, q.u)), f: mood }; } if (a.aura && !f.scene) a = { ...a, aura: false };
    if (c.mine.tail === 'squirrel') {   // hit: the curl springs straight, then rolls up again. Falling: it streams up behind him and flutters like a cape
      const fall = !f.ground && !f.ledge && !f.clm && !(f.stun > 0) && f.vy > 1.5 ? Math.min(1, (f.vy - 1.5) / 5) : f.am && G.t - f.amT < 3 && f.am !== 'tumble' ? 0.9 : 0; if (f.tlT !== t) { f.tl = lerp(f.tl || 0, fall, fall > (f.tl || 0) ? 0.16 : 0.2); f.tlT = t; } const z = f.stun > 0 ? Math.min(1, f.stun / 9) * (1 + 0.07 * Math.sin(t * 1.9)) : 0, k = f.tl < 0.02 ? 0 : f.tl;
      for (const q of [c.mine, c.white]) { q.zing = Math.max(z, k * 0.94); q.flut = z > 0 ? 0 : k; q.flutT = t; }
    }
    const S = Kit.drawChar(ctx, f.flash > 0 ? c.white : c.mine, a, q.u, p || undefined, !(f.flash > 0)); if (Wear.now) { ctx.save(); ctx.translate(S.head[0], S.head[1]); ctx.rotate(S.H); const z = S.d.R / 11.4; ctx.scale(z, z); window.__metal = f.flash > 0 ? { flat: '#fff' } : null; Wear.draw(Wear.now, t); ctx.restore(); } ctx.restore();
  }
};
const drawHeadM = drawHead;
drawHead = function (r, v, t) { if (!r.mine) return drawHeadM(r, v, t); Kit.headOnly(ctx, r.mine, 11.6, MOOD === 'shout' ? 'shout' : MOOD === 'fierce' || v.a > 1 ? 'angry' : MOOD === 'wink' || v.air ? 'happy' : 'normal', t * 0.05); };

// ---- the one roster tile that holds all of your own fighters ----
{ const b = document.createElement('button'); b.className = 'tile'; b.hidden = true; b.setAttribute('aria-label', 'Your own fighters'); b.innerHTML = '<canvas width="176" height="176"></canvas><span></span><i></i>'; b.onclick = () => Mine.tap(); tiles.append(b); Mine.tile = b; }

// ================= the Create menu =================
const Create = {
  open() { if (!G.demo) demo(); Mine.read(); show('make'); Create.draw(); },
  draw() {
    const card = (id, bg, fn) => toCanvas($(id).firstElementChild, () => { const g = ctx.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 200); fn(); });
    const mine = Mine.chars.find(c => (Mine.cfg[c.id] || {}).on) || Mine.chars[0], show3 = mine ? [mine] : [Kit.norm(Kit.STARTERS[0])];
    card('mkF', ['#3a7bd5', '#8fe0ff'], () => { glow(160, 110, 150, 'rgba(255,255,255,.5)'); ctx.setLineDash([9, 8]); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.strokeRect(86, 16, 148, 172); ctx.setLineDash([]); ctx.translate(160, 186); const f = Mine.fighter(show3[0], {}); ctx.scale(1.2, 1.2); drawFighter(dummy(f, { meter: 0 }), 14); });
    card('mkD', ['#5a1f6a', '#f27ad8'], () => { glow(160, 100, 150, 'rgba(255,230,170,.5)'); [['marionette', 'pirate', 0, 78, [['shadow', 0, 0, 1, 0, 1], ['lips', 0, 0, 1, 0, 0]]], ['koon', 0, 0, 160, [['beard', 0, 0, 1, 0, 2], ['shiner', 0, 0, 1, 0, 0]]], ['buddy', 0, 0, 242, [['curl', 0, 0, 1, 0, 1], ['slash', 0, 0, 1, 0, 0]]]].forEach(([id, h, m, x, k]) => { ctx.save(); ctx.translate(x, 194); ctx.scale(1.35, 1.35); drawFighter(dummy(byId(id), { wear: { h, m, x: k } }), 20); ctx.restore(); }); });
    Maps.thumb($('mkM').firstElementChild, Maps.build({ n: 'x', th: 'ruins', sc: 0, p: [['g', 0, 60, 620, 200, 0], ['p', -170, -90, 190, 0, 0, 1], ['m', 170, -110, 170, 0, 40], ['s', 120, 60, 0, 0, 0], ['k', -120, 60, 120, 0, 0]] }, 'thumb'));
  }
};
// ================= My fighters =================
const MineUI = {
  from: null,
  open() { Mine.read(); if (!Mine.chars.some(c => c.id === Mine.sel)) Mine.sel = Mine.chars.length ? Mine.chars[0].id : null; show('mine'); MineUI.list(); MineUI.loop(); },
  cur: () => Mine.chars.find(c => c.id === Mine.sel),
  set(o) { const c = MineUI.cur(); if (!c) return; Mine.cfg[c.id] = { kind: 'all', power: Mine.powers()[0].id, ...Mine.cfg[c.id], ...o }; Mine.keep(); Mine.roster(); MineUI.list(); },
  list() {
    const box = $('myList'), at = box.scrollTop; box.textContent = ''; for (const c of Mine.chars) { const b = document.createElement('button'); b.className = 'my' + (c.id === Mine.sel ? ' me' : '') + ((Mine.cfg[c.id] || {}).on ? ' in' : ''); const v = document.createElement('canvas'); v.width = v.height = 150; const s = document.createElement('span'); s.textContent = c.name; b.append(v, s); b.onclick = () => { Mine.sel = c.id; Sound.select(); MineUI.list(); }; box.append(b); const F = Mine.fighter(c, {}); toCanvas(v, () => { ctx.fillStyle = F.bg[0]; ctx.fillRect(0, 0, 150, 150); ctx.translate(72, 144); ctx.scale(0.98, 0.98); drawFighter(dummy(F, { meter: 0 }), 0); }); }
    const n = document.createElement('button'); n.className = 'my new'; n.innerHTML = '<b>+</b><span>New character</span>'; n.onclick = () => Maker.open(''); box.append(n); box.scrollTop = at;
    const c = MineUI.cur(); $('myOne').hidden = !c; $('myNone').hidden = $('myNew').hidden = !!c; $('myEdit').hidden = !c; if (!c) return; const g = { kind: 'all', power: Mine.powers()[0].id, ...Mine.cfg[c.id] }, from = byId(g.power) || FIGHTERS[0]; MineUI.f = Mine.fighter(c, g); $('myName').textContent = c.name; $('myOn').textContent = g.on ? 'In the game' : 'Put in the game'; $('myOn').classList.toggle('yes', !!g.on); $('myKind').textContent = KINDS[g.kind].name; $('myPow').textContent = (from.l1 + ' ' + from.l2).replace(/!/g, '').toLowerCase().replace(/(^|[\s-])\p{L}/gu, q => q.toUpperCase());
    $('myNote').textContent = g.on ? 'Tap the last picture on the main menu to play as them.' : Mine.on().length >= OWN_MAX ? 'The game is full. Take somebody else out first.' : 'Not in the game yet.';
  },
  turn(key, all, d) { const c = MineUI.cur(), g = { kind: 'all', power: Mine.powers()[0].id, ...Mine.cfg[c.id] }; Sound.select(); MineUI.set({ [key]: all[(all.indexOf(g[key]) + d + all.length) % all.length] }); },
  loop() { if ($('mine').hidden) return; const F = MineUI.f, c = MineUI.cur(); if (c && F) toCanvas($('myCv'), () => { const t = performance.now() / 16.7, k = Math.floor(t / 100) % 5, q = t % 100; const g = ctx.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, F.bg[0]); g.addColorStop(1, F.bg[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, 340, 340); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(164, 312, 92, 14, 0, 0, 7); ctx.fill(); ctx.translate(164, 312); ctx.scale(1.85, 1.85);
    const kd = ['', 'side', '', 'kick', ''][k], D = kd && ATK[kd], x = k === 1 || k === 3 ? (q % 50 < D.end ? { atk: { k: kd, d: D, t: q % 50 } } : {}) : k === 2 ? { vx: 7, walk: t * 0.36 } : k === 4 ? { win: true } : {}; drawFighter(dummy(F, { ...x, meter: 0, wear: Wear.of(F.id) }), t); }); requestAnimationFrame(MineUI.loop); }
};
// ================= the character maker, in a window over the game =================
const Maker = {
  up: false, url: /^(localhost|127\.0\.0\.1|.*\.github\.io)$/.test(location.hostname) ? '../Game-3/maker/' : '',
  open(id) {
    if (!Maker.url) { $('myNone').hidden = false; $('myNone').textContent = 'The character maker opens in the web version of the game, at sketchyz28.github.io/Game-4.'; return; }
    try { const q = JSON.parse(localStorage.getItem(MAKER_SAVE) || 'null') || { lib: [], dels: [] }; Maker.had = new Set(q.lib.map(c => c.id)); if (q.last !== id) { q.last = id; localStorage.setItem(MAKER_SAVE, JSON.stringify(q)); } } catch (e) { Maker.had = new Set(); }
    const f = document.createElement('iframe'); f.title = 'Character maker'; f.src = Maker.url; $('mkFrame').replaceChildren(f); show('maker'); Maker.up = true; Sound.select();
  },
  close() { const f = $('mkFrame').firstElementChild; try { const a = f.contentDocument.activeElement; if (a) a.blur(); } catch (e) {} setTimeout(() => { Maker.up = false; Mine.read(); const n = Mine.chars.find(c => !Maker.had.has(c.id)); if (n) Mine.sel = n.id; $('mkFrame').replaceChildren(); MineUI.open(); }, 60); }   // blur first, so a name still being typed gets saved
};
$('makeB').onclick = () => { Sound.select(); Create.open(); }; $('makeBack').onclick = () => Menu.open(); $('mkF').onclick = () => { Sound.select(); MineUI.open(); }; $('mkD').onclick = () => Dress.open(); $('mkM').onclick = () => { Sound.select(); Stages.from = 'make'; Stages.open(); };
$('myBack').onclick = () => Create.open(); $('myEdit').onclick = () => Maker.open(Mine.sel); $('myNew').onclick = () => Maker.open(''); $('mkDone').onclick = () => Maker.close();
$('myOn').onclick = () => { const c = MineUI.cur(), on = (Mine.cfg[c.id] || {}).on; if (!on && Mine.on().length >= OWN_MAX) { Sound.tick(); return; } on ? Sound.tick() : Sound.full(); MineUI.set({ on: !on }); };
for (const [id, key, d] of [['myK0', 'kind', -1], ['myK1', 'kind', 1], ['myP0', 'power', -1], ['myP1', 'power', 1]]) $(id).onclick = () => MineUI.turn(key, key === 'kind' ? Object.keys(KINDS) : Mine.powers().map(c => c.id), d);

// fighters in the roster that were drawn in the maker (Captain Koon) get their measurements here
for (const c of FIGHTERS) if (c.raw) { const F = Mine.fighter(Kit.norm(c.raw), {}); if (c.raw.haunch) F.mine.haunch = F.white.haunch = true; Object.assign(c, { mine: F.mine, white: F.white, tall: F.tall, k: F.k, glow: 'rgba(199,155,255,.5)' }); }
for (const k of ['drawChar', 'headOnly']) { const f = Kit[k]; Kit[k] = (...a) => { THIN.skip++; try { return f(...a); } finally { THIN.skip--; } }; }   // their own line thickness
Mine.load(); addEventListener('load', () => { Mine.read(); drawMenu(); });
