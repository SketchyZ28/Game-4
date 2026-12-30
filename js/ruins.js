// =========================================================
// RUINS.JS - land 2 of story mode: The Lost Ruins. Its level, its monsters, its boss and its pet.
// A new land needs: a level like RUINS below, FOES + MOBS for its monsters, and a line in LANDS (story.js).
// =========================================================
const RUINS = {
  id: 'ruins', name: 'The Lost Ruins', end: 8600, art: 'ruins', song: 'ruins', bossSong: 'ruins-boss', pet: 'pebble',
  boss: 'golem', bossName: 'OLD RUMBLESTONE', found: 'Golden idols', foundPop: 'GOLDEN IDOL', outPop: 'KNOCKED OUT!', boom: 'RUMBLE!!', winPop: 'ROCK BOTTOM!!',
  intro: [['thief', 'Left at the dead tree, past the big stone head. Like I said. Easy.'], [['gilded', 'truce'], 'And now every statue in the place is awake. Wonderful.']],
  bossSay: ['thief', 'Old Rumblestone! Make him roll into a wall, then hit the crystal in his chest!'],
  won: 'He knows who you are now. Ember Peak has gone blank, for now.', lost: 'The ruins got you this time. You keep every gem you found.',
  ground: [[-400, 1320, 0], [1470, 2520, 0], [2700, 3140, -90], [3300, 4500, 0], [4680, 6300, 0], [7100, 8700, 0]],
  plats: [[560, -140, 190], [800, -255, 180], [1110, -150, 180], [1720, -140, 190], [2000, -250, 200], [2290, -140, 180], [2920, -235, 180], [3560, -140, 190], [3860, -255, 210], [4210, -140, 190], [7420, -150, 190], [8280, -150, 190]],
  lift: [], crumble: [[6420, -40, 150], [6610, -110, 150], [6800, -110, 150], [6985, -40, 140]],   // these drop a moment after you step on them
  bits: [['k', 2480, 0, 70], ['k', 5180, 0, 90], ['k', 5560, 0, 90], ['k', 5930, 0, 90], ['s', 2030, 0], ['s', 3440, 0]],
  deco: [[60, 1], [330, 0], [1010, 0], [1270, 2], [1540, 2], [1890, 0], [2430, 1], [2760, 0, -90], [3080, 0, -90], [3350, 2], [3980, 1], [4440, 2], [4760, 2], [6240, 2], [7170, 2], [8520, 2]],
  inside: [4640, 8800],                                                                              // from here on you are in the temple
  rock: { x: 4980, from: 4700, to: 6330 },                                                           // walk past x and a boulder starts rolling
  gems: [[250, -40, 5], [500, -195, 4], [740, -310, 4], [1350, -150, 3], [1660, -195, 4], [1940, -305, 4], [2560, -170, 3], [2860, -290, 4], [3170, -190, 3], [3500, -195, 4], [3790, -310, 5], [4540, -150, 3], [5130, -150, 4], [5510, -150, 4], [5880, -150, 4], [6390, -110, 3], [6580, -180, 3], [6770, -180, 3], [7160, -40, 6]],
  pages: [[800, -400], [2920, -385], [6705, -300]],
  waves: [
    { x: 700, l: 300, r: 1310, foes: [['beetle', 1050], ['beetle', 1220], ['pot', 1140]], more: [['mask', 900], ['beetle', 420], ['pot', 1230]], egg: 940 },
    { x: 1960, l: 1480, r: 2510, foes: [['mask', 2250], ['beetle', 1600], ['pot', 2380], ['beetle', 2300]], more: [['statue', 2330], ['mask', 1800], ['pot', 1580]] },
    { x: 3820, l: 3310, r: 4490, foes: [['statue', 4180], ['pot', 4350], ['mask', 3950]], more: [['statue', 3480], ['mask', 3700], ['beetle', 4400], ['beetle', 3420], ['pot', 4100]] },
    { x: 7640, l: 7120, r: 8580, boss: true, foes: [['golem', 8160]], more: [] }
  ],
  strays: [['beetle', 480], ['pot', 1620], ['mask', 2900], ['beetle', 3520], ['pot', 5380], ['mask', 6120]],
  // ---------------- extra rules: the boulder and the crumbling steps ----------------
  begin() { S.rock = S.done > 3 ? null : { on: 0, x: 0, y: 0, a: 0 }; },
  step(live, lead) {
    for (const p of G.plats) if (p.cr) {
      if (!p.ct && G.f.some(f => f.ground === p && !(f.dead > 0))) p.ct = 1; if (!p.ct) continue; p.ct++; if (p.ct === 4) Sound.tick();
      if (p.ct > 42) { p.y += Math.min(16, (p.ct - 42) * 0.7); if (p.ct === 43) for (const f of G.f) if (f.ground === p) { f.ground = null; f.coy = 6; } } if (p.ct > 190) { p.ct = 0; p.y = p.by; }
    }
    const r = S.rock, R = RUINS.rock; if (!r || S.done !== 3 || S.clear) return;
    if (!r.on && live.some(f => f.x > R.x && f.x < R.to - 700)) { r.on = 1; r.x = R.from; r.y = -620; r.vy = 0; r.t = 0; Story.say(lead.c.id, 'Do you hear rumbling? RUN!', true); Sound.power(); }
    if (r.on !== 1) return; r.t++; if (r.y < 0 || r.x > R.to) { r.vy += 0.7; r.y += r.vy; if (r.x < R.to && r.y > 0) { r.y = 0; r.vy = 0; Game.shake(18); Sound.boom(); } } if (r.y === 0 || r.x > R.to) { const v = Math.min(5.1, r.t * 0.05); r.x += v; r.a += v / 78; if (r.t % 34 === 0) { Game.shake(5); fx.push({ k: 'smoke', x: r.x - 50, y: -8, r: 16, t: 0, life: 24 }); } }
    for (const f of live.concat(G.f.filter(q => q.cpu && !(q.dead > 0)))) if (!(f.inv > 0) && Math.hypot(f.x - r.x, f.y - 46 - (r.y - 78)) < 100) { Maps.env.x = r.x; Game.hit(Maps.env, f, f.cpu ? 6 : 16, 11, 0.02, 50, 1); f.inv = 55; }
    for (const e of S.en) if (e.stocks > 0 && Math.abs(e.x - r.x) < 90 && e.y > -170) Story.kill(e, null); if (r.y > 700) r.on = 2;
  },
  pack: () => ({ rk: S.rock && S.rock.on === 1 ? [Math.round(S.rock.x), Math.round(S.rock.y), Math.round(S.rock.a * 100) / 100] : 0, cr: G.plats.map((p, i) => p.cr && p.ct ? [i, Math.round(p.y), p.ct] : 0).filter(Boolean) }),
  unpack(s) { S.rock = s.rk ? { on: 1, x: s.rk[0], y: s.rk[1], a: s.rk[2] } : null; for (const p of G.plats) if (p.cr) { p.y = p.by; p.ct = 0; } for (const [i, y, c] of s.cr || []) if (G.plats[i]) { G.plats[i].y = y; G.plats[i].ct = c; } },
  // ---------------- drawing ----------------
  bg() { Maps.bg(RUINS.look(), W, H); },
  look: () => STAGES.find(s => s.th === 'ruins'),
  world(t) {
    const st = RUINS.look(), l = cam.x - W / 2 / cam.z - 60, r = cam.x + W / 2 / cam.z + 60, u = cam.y - H / cam.z, d = cam.y + H / cam.z, [a, b] = RUINS.inside, x0 = Math.max(a, l), x1 = Math.min(b, r);
    if (x1 > x0) {   // the back wall of the temple
      ctx.fillStyle = '#3b332c'; ctx.fillRect(x0, u, x1 - x0, d - u); ctx.strokeStyle = 'rgba(20,14,10,.55)'; ctx.lineWidth = 4; ctx.beginPath(); for (let q = Math.floor(u / 90); q * 90 < d; q++) { ctx.moveTo(x0, q * 90); ctx.lineTo(x1, q * 90); for (let c = Math.floor((x0 - a) / 180) - 1; a + c * 180 < x1; c++) { const x = a + c * 180 + (q & 1) * 90; if (x > x0) { ctx.moveTo(x, q * 90); ctx.lineTo(x, q * 90 + 90); } } } ctx.stroke();
      for (let i = Math.floor((x0 - a) / 460) - 1; a + i * 460 < x1 + 200; i++) { const x = a + 180 + i * 460; if (x < a + 60) continue; ctx.fillStyle = '#54483b'; ctx.fillRect(x - 34, u, 68, d - u); ctx.strokeStyle = '#1c1420'; ctx.strokeRect(x - 34, u, 68, d - u); ctx.fillStyle = '#6b5c4a'; ctx.fillRect(x - 50, -430, 100, 30); ctx.strokeRect(x - 50, -430, 100, 30); ctx.fillStyle = '#ffd98a'; ctx.globalAlpha = 0.13; ctx.beginPath(); ctx.moveTo(x + 190, u); ctx.lineTo(x + 270, u); ctx.lineTo(x + 170, 0); ctx.lineTo(x + 20, 0); ctx.fill(); ctx.globalAlpha = 1; pencil(i % 2 ? '#7fffd0' : '#c9a35c', 5); ctx.globalAlpha = 0.45; ctx.save(); ctx.translate(x + 230, -250); ctx.beginPath(); if (i % 2) { ctx.arc(0, 0, 44, 0, 7); ctx.moveTo(18, 0); ctx.arc(0, 0, 18, 0, 7); for (let q = 0; q < 8; q++) { ctx.moveTo(Math.cos(q * 0.785) * 54, Math.sin(q * 0.785) * 54); ctx.lineTo(Math.cos(q * 0.785) * 72, Math.sin(q * 0.785) * 72); } } else { ctx.moveTo(-60, 40); ctx.lineTo(-60, -20); ctx.lineTo(-20, -20); ctx.lineTo(-20, -60); ctx.lineTo(20, -60); ctx.lineTo(20, -20); ctx.lineTo(60, -20); ctx.lineTo(60, 40); ctx.closePath(); ctx.rect(-14, 0, 28, 40); } ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1; }
      if (a > l) { ctx.fillStyle = '#8d7a58'; ctx.strokeStyle = '#1c1420'; ctx.lineWidth = 6; ctx.fillRect(a - 40, u, 84, d - u); ctx.strokeRect(a - 40, u, 84, d - u); }
    }
    RUINS.deco.forEach(([x, k, y], i) => { if (x > l - 100 && x < r + 100) Maps.deco('ruins', { x, y: y || 0, a: k, sd: i * 3 + 2 }, t); });
    for (const p of G.plats) if (p.x + p.w / 2 > l && p.x - p.w / 2 < r) { if (p.solid) Maps.block(p, st, false, t); else { const q = p.ct > 0 && p.ct < 43 ? Math.sin(t * 1.9) * 3 : 0; Maps.thin({ ...p, x: p.x + q, sp: 0 }, st, false, t); if (p.cr) stroke([[p.x - 30 + q, p.y + 4], [p.x - 14 + q, p.y + 14], [p.x + q, p.y + 6], [p.x + 18 + q, p.y + 19]], '#3a2a1c', 3); } }
    for (const q of G.bits) if (q.x > l - 100 && q.x < r + 100) Maps.bit(q, t);
    const k = S.rock; if (k && k.on === 1) { ctx.save(); ctx.translate(k.x, k.y - 78); ctx.rotate(k.a); ctx.beginPath(); for (let i = 0; i < 12; i++) ctx.lineTo(Math.cos(i * 0.5236) * 78 * (0.94 + seeded(i) * 0.1), Math.sin(i * 0.5236) * 78 * (0.94 + seeded(i + 9) * 0.1)); ctx.closePath(); ctx.fillStyle = '#a08a66'; ctx.fill(); ctx.strokeStyle = '#1c1420'; ctx.lineWidth = 6; ctx.stroke(); stroke([[-50, -20], [-20, 4], [-34, 34]], '#5d4c36', 5); stroke([[14, -56], [26, -20], [56, -10]], '#5d4c36', 5); stroke([[4, 30], [30, 40]], '#5d4c36', 5); ctx.fillStyle = '#6f9f48'; ctx.beginPath(); ctx.ellipse(-22, -46, 24, 11, -0.4, 0, 7); ctx.fill(); ctx.restore(); }
  },
  page(t) { shape([[-15, 20], [-15, 12], [-9, 9], [-13, -2], [-13, -16], [0, -25], [13, -16], [13, -2], [9, 9], [15, 12], [15, 20]], '#ffcf3a', 3, '#5b3a08'); for (const x of [-5, 6]) dot(x, -9, 3, '#15a06a', 1.6); stroke([[-5, 0], [6, 0]], '#5b3a08', 3); }
};
LEVELS.ruins = RUINS;
Object.assign(FOES, {
  beetle: { name: 'Scarab', hp: 18, size: 0.58, weight: 0.95, xp: 7, gems: 2, color: '#2fb59a' }, pot: { name: 'Cranky Pot', hp: 22, size: 0.7, weight: 1, xp: 8, gems: 4, color: '#d9793f' },
  mask: { name: 'Floating Idol', hp: 13, size: 0.62, weight: 0.8, xp: 8, gems: 3, color: '#7fffd0', fly: true }, statue: { name: 'Stone Guard', hp: 66, size: 1.3, weight: 2.1, xp: 18, gems: 6, color: '#b9a47c', heart: true },
  golem: { name: 'Old Rumblestone', hp: 500, size: 2.7, weight: 99, xp: 80, gems: 50, color: '#6fae5a', boss: true }
});
const STONE = '#1c1420';
Object.assign(MOBS, {
  beetle: {   // stops, lowers its horn, then charges
    step(e, o, dx, dir, touch) {
      if (e.st === 'wind') { e.vx *= 0.7; if (++e.n > 24) { e.st = 'dash'; e.n = 0; e.vx = e.face * 9.5; Sound.swing(); } } else if (e.st === 'dash') { e.vx = e.face * 9.5; touch(52, 7, 6); if (++e.n > 24) { e.st = 'tired'; e.n = 0; } } else if (e.st === 'tired') { e.vx *= 0.8; if (++e.n > 44) { e.st = 'idle'; e.n = 0; } }
      else { e.face = dir; e.vx = lerp(e.vx, dir * 2.3, 0.1); touch(42, 5, 4); if (++e.n > 30 && Math.abs(dx) < 270 && Math.abs(o.y - e.y) < 90 && e.ground) { e.st = 'wind'; e.n = 0; } }
    },
    draw(e, t, fl) {
      const wk = e.st === 'tired' ? 0 : e.t * (e.st === 'dash' ? 1.2 : 0.45); ctx.translate(e.st === 'wind' ? Math.sin(t * 1.6) * 2 : 0, 0); if (e.stun) { ctx.translate(0, -20); ctx.rotate(t * 0.3); ctx.translate(0, 20); }
      for (const x of [-15, -2, 11]) stroke([[x, -14], [x + Math.sin(wk + x) * 7, 0]], STONE, 5); shape([[22, -22], [38, -30, 44, -48], [32, -40, 24, -34]], fl ? '#fff' : '#ffcf3a', 3, STONE); ctx.beginPath(); ctx.ellipse(-4, -24, 30, 21, 0, 0, 7); ctx.fillStyle = fl ? '#fff' : '#2fb59a'; ctx.fill(); ctx.strokeStyle = STONE; ctx.lineWidth = 4; ctx.stroke(); stroke([[-28, -28], [-6, -34, 14, -30]], fl ? '#fff' : '#8ff0d8', 4); stroke([[-4, -44], [-10, -24], [-4, -5]], STONE, 3); dot(20, -20, 12, fl ? '#fff' : '#1f7f72', 4); dot(24, -23, 4.6, '#fff', 2); dot(25.5, -22, 2, e.st === 'dash' ? '#e0342b' : '#15131a');
    }
  },
  pot: {   // looks like a pot until you get close, then hops around lobbing bits of itself
    step(e, o, dx, dir) {
      if (e.st === 'idle') { e.vx *= 0.7; if (Math.abs(dx) < 400) { e.st = 'up'; e.n = 0; e.vy = -8; e.ground = null; Sound.jump(); } return; }
      e.face = dir; e.n++; if (e.ground) { e.vx *= 0.7; if (e.n % 58 === 0) { e.vy = -7.5; e.vx = dir * (Math.abs(dx) < 170 ? -3.4 : 3); e.ground = null; } } if (e.n % 126 === 100) { shots.push({ k: 'shard', by: e, x: e.x, y: e.y - 60, vx: clamp(dx / 46, -7.5, 7.5), vy: -10.5, t: 0 }); Sound.swing(); }
    },
    draw(e, t, fl) {
      const up = e.st !== 'idle', sq = e.ground ? 1 : 1.1, k = e.n % 126, w = up && k > 78 && k < 104 ? 1 : 0; ctx.scale(2 - sq, sq); if (e.stun) { ctx.translate(0, -28); ctx.rotate(t * 0.3); ctx.translate(0, 28); } if (up) for (const x of [-10, 10]) stroke([[x, -8], [x + 3, 0]], STONE, 7);
      const lid = up ? 12 + Math.sin(t * 0.2) * 2 + w * 9 : 0; if (up) { ctx.fillStyle = '#20131a'; ctx.beginPath(); ctx.ellipse(0, -62, 18, 13, 0, 0, 7); ctx.fill(); for (const x of [-7, 8]) { ctx.fillStyle = w ? '#ff5a3d' : '#ffe14d'; ctx.beginPath(); ctx.ellipse(x, -65, 4.4, 5.5, 0, 0, 7); ctx.fill(); } }
      shape([[-18, -56], [-30, -46, -31, -28], [-29, -10, -14, -6], [14, -6], [29, -10, 31, -28], [30, -46, 18, -56]], fl ? '#fff' : '#d9793f', 4, STONE); stroke([[-28, -36], [-14, -30], [0, -37], [14, -30], [28, -36]], '#ffe0b0', 4); stroke([[-27, -20], [27, -20]], '#8c3f1d', 4); ctx.save(); ctx.translate(0, -58 - lid); ctx.rotate(up ? 0.12 + Math.sin(t * 0.2) * 0.06 : 0); shape([[-23, 2], [-18, -8], [18, -8], [23, 2]], fl ? '#fff' : '#c2612c', 4, STONE); dot(0, -12, 5, '#ffcf3a', 3); ctx.restore();
    }
  },
  mask: {   // keeps its distance and spits slow glowing orbs
    step(e, o, dx, dir) { e.face = dir; const sd = e.seed > 50 ? 1 : -1; e.vx = lerp(e.vx, clamp(dx - sd * 230 + Math.sin(e.t * 0.02) * 60, -150, 150) * 0.022, 0.05); e.vy = lerp(e.vy, clamp(o.y - 165 - e.y, -90, 90) * 0.035 + Math.sin(e.t * 0.07) * 0.9, 0.1); if (++e.n > 150) { e.n = 0; const a = Math.atan2(o.y - 46 - e.y + 30, dx); shots.push({ k: 'orb', by: e, x: e.x + Math.cos(a) * 26, y: e.y - 28 + Math.sin(a) * 26, vx: Math.cos(a) * 5.4, vy: Math.sin(a) * 5.4, t: 0 }); Sound.dodge(); } },
    draw(e, t, fl) {
      const w = e.n > 112 ? (e.n - 112) / 38 : 0; ctx.translate(0, -28); ctx.rotate(e.stun ? t * 0.4 : Math.sin(e.t * 0.05) * 0.1); ctx.globalAlpha = 0.28 + w * 0.4; dot(0, 0, 38 + w * 9, '#7fffd0'); ctx.globalAlpha = 1; shape([[-24, -20], [-26, -42], [-13, -30], [0, -48], [13, -30], [26, -42], [24, -20]], fl ? '#fff' : '#ffcf3a', 4, STONE); dot(0, -31, 4, '#38d6a6', 2);
      shape([[-26, -24], [26, -24], [24, 8], [10, 30], [-10, 30], [-24, 8]], fl ? '#fff' : '#d8c59c', 4, STONE); for (const x of [-10, 12]) { shape([[x - 8, -10], [x + 8, -8], [x + 5, 2], [x - 5, 1]], '#20131a', 0); dot(x + 1, -4, 2.6 + w * 1.6, w ? '#ff5a3d' : '#7fffd0'); } shape([[-3, -4], [5, -4], [7, 9], [-4, 9]], '#b7a37b', 2.4, STONE); ctx.fillStyle = '#20131a'; ctx.beginPath(); ctx.ellipse(1, 18, 8, 3 + w * 6, 0, 0, 7); ctx.fill(); stroke([[-22, -18], [-15, -8], [-19, 2]], '#6d5a40', 3); ctx.fillStyle = '#6fae5a'; ctx.beginPath(); ctx.ellipse(18, 14, 7, 4, -0.9, 0, 7); ctx.fill();
    }
  },
  statue: {   // stands perfectly still until you walk up to it
    step(e, o, dx, dir) {
      if (e.st === 'idle') { e.vx = 0; if (Math.abs(dx) < 300 || e.pct > 0) { e.st = 'wake'; e.n = 0; Sound.boom(); Game.spark(e.x, e.y - 60, '#d8c59c', 14, 6); } }
      else if (e.st === 'wake') { e.vx = 0; if (++e.n > 40) e.st = 'walk'; }
      else if (e.st === 'wind') { e.vx = 0; if (++e.n === 38) { Game.area(e, e.x + e.face * 66, e.y - 26, 78, 14, 7.5, 0.05, 55, e.face); Game.shake(10); Sound.boom(); fx.push({ k: 'boom', x: e.x + e.face * 66, y: e.y - 12, r: 66, c: '#e8d6a8', t: 0, life: 18 }); } if (e.n > 84) { e.st = 'walk'; e.cd = 30; } }
      else { e.face = dir; e.vx = lerp(e.vx, dir * 1.6, 0.1); if (Math.abs(dx) < 112 && !e.cd && e.ground) { e.st = 'wind'; e.n = 0; } }
    },
    draw(e, t, fl) {
      const on = e.st !== 'idle', c = fl ? '#fff' : on ? '#c4af86' : '#a3987f', c2 = fl ? '#fff' : on ? '#9a8562' : '#857b66', wk = e.st === 'walk' ? Math.sin(e.t * 0.12) : 0, w = e.st === 'wind' ? (e.n < 38 ? -e.n / 38 : Math.max(0, 1 - (e.n - 38) / 26) * 1.3) : 0; if (e.st === 'wake') ctx.translate(Math.sin(t * 1.7) * 2.5, 0);
      for (const x of [-15, 15]) shape([[x - 10 + wk * x * 0.3, 0], [x - 8, -30], [x + 8, -30], [x + 11 + wk * x * 0.3, 0]], c2, 4, STONE); ctx.save(); ctx.translate(0, -28); ctx.rotate(w * 0.22 + wk * 0.04); shape([[-26, 0], [-32, -50], [-22, -62], [22, -62], [32, -50], [26, 0]], c, 5, STONE); stroke([[-20, -14], [20, -14]], '#5d4c36', 4); shape([[0, -52], [12, -38], [0, -24], [-12, -38]], on ? '#7fffd0' : '#6d6350', 3, STONE);
      shape([[-19, -60], [-22, -92], [-12, -104], [16, -104], [24, -92], [20, -60]], c, 5, STONE); shape([[-26, -92], [-20, -116], [0, -124], [22, -116], [28, -92]], fl ? '#fff' : '#6fae5a', 4, STONE); for (const x of [-2, 14]) { ctx.fillStyle = '#20131a'; ctx.fillRect(x - 5, -86, 11, 7); if (on) { ctx.fillStyle = w ? '#ff5a3d' : '#7fffd0'; ctx.fillRect(x - 2, -85, 6, 5); } } stroke([[-4, -70], [16, -70]], '#3a2a1c', 4);
      ctx.save(); ctx.translate(20, -52); ctx.rotate(on ? -2.2 * Math.max(0, -w) + 1.1 * Math.max(0, w) - 0.4 : 0.1); shape([[-8, 0], [8, 0], [9, 40], [-7, 40]], c2, 4, STONE); stroke([[0, 40], [0, -34]], '#6b4a2a', 7); ctx.translate(0, 46); shape([[-26, 0], [-22, 30], [22, 30], [26, 0]], fl ? '#fff' : '#8d8577', 5, STONE); ctx.restore(); ctx.restore();
    }
  },
  golem: {   // the boss: slams, brings the ceiling down, and rolls at you like a boulder. Angry at half health
    step(e, o, dx, dir) {
      const mad = e.pct > e.hp * 0.5, go = s => { e.st = s; e.n = 0; }, B = S.L.waves[S.L.waves.length - 1]; e.n++; e.stun = 0; e.mad = mad;
      if (e.st === 'enter') { if (e.ground && !e.landed) { e.landed = true; e.n = 0; Game.shake(28); Sound.boom(); } if (e.landed && e.n > 90) go('idle'); e.inv = 3; return; }
      if (e.st === 'idle') { e.face = dir; e.vx = lerp(e.vx, Math.abs(dx) > 200 ? dir * 1.6 : 0, 0.1); if (e.n > (mad ? 46 : 78)) { const R = Math.random(), a = e.last2; let k = Math.abs(dx) < 230 && R < 0.5 ? 'slam' : R < 0.72 ? 'aim' : S.en.length < 4 && R < 0.84 ? 'call' : 'roar'; if (k === a && k !== 'aim') k = 'aim'; e.last2 = k; go(k); } }
      else if (e.st === 'slam') { e.vx = 0; if (e.n === 38 || (mad && e.n === 76)) { Game.area(e, e.x + e.face * 120, e.y - 40, 118, 14, 8, 0.04, 55, e.face); Game.shake(20); Sound.boom(); fx.push({ k: 'boom', x: e.x + e.face * 120, y: e.y - 14, r: 90, c: '#e8d6a8', t: 0, life: 20 }); for (const d of [-1, 1]) shots.push({ k: 'quake', by: e, x: e.x + e.face * 120 + d * 60, y: e.y, d, t: 0, hit: new Set() }); } if (e.n > (mad ? 112 : 84)) go('idle'); }
      else if (e.st === 'roar') { e.vx = 0; if (e.n === 24) { Game.shake(16); Sound.boom(); const n = mad ? 7 : 4, H = Story.humans().filter(f => !(f.dead > 0)); for (let i = 0; i < n; i++) { const x = i < H.length ? H[i].x + H[i].vx * 14 : rand(B.l + 90, B.r - 90); shots.push({ k: 'rockfall', by: e, x: clamp(x, B.l + 60, B.r - 60), y: -760, h: 0, t: -i * 9 }); } } if (e.n > 96) go('idle'); }
      else if (e.st === 'call') { e.vx = 0; if (e.n === 30 || (mad && e.n === 50)) { const q = Story.spawn('beetle', e.x + e.face * 120, true); q.vy = -8; q.vx = e.face * 5; q.ground = null; q.stun = 20; Sound.jump(); } if (e.n > 80) go('idle'); }
      else if (e.st === 'aim') { e.vx = 0; e.face = dir; if (e.n > (mad ? 40 : 54)) { e.dir = dir; e.hits = 0; go('roll'); Sound.power(); } }
      else if (e.st === 'roll') { e.vx = e.dir * (mad ? 13 : 10.5); e.face = e.dir; if (e.n % 9 === 0) fx.push({ k: 'smoke', x: e.x - e.dir * 80, y: e.y - 8, r: 18, t: 0, life: 22 }); for (const q of Game.foes(e)) if (!(q.inv > 0) && Math.abs(q.x - e.x) < 112 && q.y > e.y - 165) { if (Game.hit(e, q, q.cpu ? 7 : 13, 9, 0.04, 58, e.dir)) q.inv = Math.max(q.inv, 34); } if (e.x < B.l + 130 && e.dir < 0 || e.x > B.r - 130 && e.dir > 0 || e.n > 170) { Game.shake(24); Sound.boom(); if (mad && !e.hits) { e.hits = 1; e.dir *= -1; e.n = 0; } else { e.vx = 0; Game.pop(e.x, e.y - 270, 'CRACK!', '#7fffd0', true); go('dizzy'); } } }
      else if (e.st === 'dizzy') { e.vx = 0; if (e.n > 140) go('idle'); }
    },
    draw(e, t, fl) {
      const mad = e.mad, c = fl ? '#fff' : '#a89572', c2 = fl ? '#fff' : '#84725a', M = fl ? '#fff' : mad ? '#a8653a' : '#6fae5a', open = e.st === 'dizzy', glow = open ? '#7fffd0' : mad ? '#ff6b3d' : '#3f8f78';
      if (e.st === 'roll') { ctx.translate(0, -100); ctx.rotate(e.n * 0.13); ctx.beginPath(); for (let i = 0; i < 14; i++) ctx.lineTo(Math.cos(i * 0.449) * 104 * (0.93 + seeded(i) * 0.12), Math.sin(i * 0.449) * 104 * (0.93 + seeded(i + 9) * 0.12)); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = STONE; ctx.lineWidth = 7; ctx.stroke(); for (const a of [0.3, 2.4, 4.5]) { ctx.save(); ctx.rotate(a); stroke([[20, -10], [60, 6], [86, -20]], '#4a3a28', 6); ctx.fillStyle = M; ctx.beginPath(); ctx.ellipse(66, 38, 28, 14, 0.6, 0, 7); ctx.fill(); ctx.restore(); } dot(0, 0, 24, glow, 6); return; }
      const sl = e.st === 'slam' ? (e.n % 38) / 38 : 0, up = e.st === 'slam' ? (e.n < 38 || (mad && e.n < 76) ? sl : 0) : e.st === 'roar' ? Math.min(1, e.n / 16) : 0, hit = e.st === 'slam' && e.n >= 38 && !(mad && e.n < 76) || e.st === 'dizzy' ? 1 : 0; ctx.translate(e.st === 'aim' ? Math.sin(t * 1.8) * 4 : 0, 0); const br = Math.sin(t * 0.07) * 3 + (open ? 16 : 0);
      for (const x of [-44, 40]) shape([[x - 28, 0], [x - 24, -44], [x + 22, -44], [x + 30, 0]], c2, 6, STONE); const arm = (x, k) => { ctx.save(); ctx.translate(x, -168 + br); ctx.rotate(k); shape([[-24, -14], [22, -14], [26, 52], [-20, 52]], c2, 6, STONE); shape([[-36, 48], [34, 48], [42, 100], [18, 118], [-24, 118], [-42, 98]], c, 6, STONE); for (const q of [-18, 2, 22]) stroke([[q, 100], [q, 117]], STONE, 4); ctx.fillStyle = M; ctx.beginPath(); ctx.ellipse(-2, -12, 27, 10, 0, 0, 7); ctx.fill(); ctx.restore(); };
      arm(-92, 0.2 + up * 2.5 - hit * 0.1); shape([[-78, -34], [-100, -120 + br], [-84, -186 + br], [-40, -206 + br], [56, -206 + br], [92, -184 + br], [98, -112 + br], [74, -34]], c, 7, STONE); stroke([[-70, -140], [-40, -120], [-52, -90]], '#5d4c36', 5); stroke([[72, -70], [50, -60], [46, -42]], '#5d4c36', 5);
      ctx.fillStyle = M; ctx.beginPath(); ctx.moveTo(-86, -180 + br); ctx.quadraticCurveTo(-20, -226 + br, 90, -182 + br); for (let i = 0; i < 9; i++) ctx.lineTo(84 - i * 21, (i % 2 ? -158 : -178) + br); ctx.fill();
      const kr = 25 + (open ? Math.sin(t * 0.3) * 4 + 6 : 0); ctx.globalAlpha = open ? 0.45 : 0.2; dot(14, -104 + br * 0.6, kr + 16, glow); ctx.globalAlpha = 1; ctx.save(); ctx.translate(14, -104 + br * 0.6); shape([[0, -kr], [kr * 0.8, -4], [0, kr], [-kr * 0.8, -4]], glow, 5, STONE); shape([[0, -kr + 7], [7, -5], [0, 4], [-7, -5]], '#fff', 0); if (!open) { stroke([[-26, -20], [-8, -30]], c2, 9); stroke([[24, 18], [10, 28]], c2, 9); } ctx.restore();
      ctx.save(); ctx.translate(22, -200 + br * 1.4); ctx.rotate(open ? 0.3 + Math.sin(t * 0.1) * 0.08 : 0); shape([[-46, 8], [-52, -46], [-30, -72], [38, -72], [58, -44], [52, 8]], c, 7, STONE); shape([[-60, -50], [-44, -84], [4, -98], [50, -84], [66, -50], [40, -60], [-34, -60]], M, 5, STONE); for (const x of [-12, 32]) { ctx.fillStyle = '#20131a'; ctx.fillRect(x - 13, -46, 27, 17); if (open) { stroke([[x - 7, -43], [x + 7, -32]], '#7fffd0', 4); stroke([[x + 7, -43], [x - 7, -32]], '#7fffd0', 4); } else { ctx.fillStyle = mad ? '#ff5a3d' : '#7fffd0'; ctx.fillRect(x - 4, -43, 12, 11); } } stroke([[-30, -56], [2, -48]], STONE, 8); stroke([[56, -54], [22, -48]], STONE, 8); shape([[-20, -16], [44, -16], [40, e.st === 'roar' ? 10 : -2], [-16, e.st === 'roar' ? 10 : -2]], '#20131a', 4, STONE); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#e8dcc0'; ctx.fillRect(-14 + i * 15, -15, 10, 8); } ctx.restore();
      arm(96, -0.2 - up * 2.5 + hit * 0.1);
      if (open && !e.quiet) for (let i = 0; i < 4; i++) { const a = t * 0.09 + i * 1.57; ctx.save(); ctx.translate(22 + Math.cos(a) * 80, -300 + Math.sin(a) * 16 + br); shape([[0, -11], [3, -3], [11, -3], [5, 3], [7, 11], [0, 6], [-7, 11], [-5, 3], [-11, -3], [-3, -3]], '#ffe14d', 3, STONE); ctx.restore(); }
    }
  }
});
// ---- things they throw ----
SHOT.orb = s => { s.x += s.vx; s.y += s.vy; for (const o of Game.foes(s.by)) if (near(s, o, 12) && !(o.inv > 0)) { Game.hit(s.by, o, 6, 5, 0.02, 45, Math.sign(s.vx) || 1); fx.push({ k: 'boom', x: s.x, y: s.y, r: 34, c: '#7fffd0', t: 0, life: 14 }); return false; } return s.t < 130; };
SHOTART.orb = (s, t) => { ctx.translate(s.x, s.y); ctx.globalAlpha = 0.35; dot(0, 0, 22 + Math.sin(t * 0.4) * 3, '#7fffd0'); ctx.globalAlpha = 1; dot(0, 0, 13, '#38d6a6', 3); dot(-3, -4, 5, '#e6fff6'); };
SHOT.shard = s => { s.vy += 0.42; s.x += s.vx; s.y += s.vy; let hit = false; for (const o of Game.foes(s.by)) if (near(s, o, 12) && !(o.inv > 0)) { Game.hit(s.by, o, 7, 5.5, 0.02, 60, Math.sign(s.vx) || 1); hit = true; break; } const g = Story.floorAt(s.x); if (hit || (s.y > g.y && s.y < g.y + 60 && Math.abs(s.x - g.x) < g.w / 2)) { fx.push({ k: 'shred', x: s.x, y: s.y - 10, c: '#d9793f', r: 12, t: 0, life: 20 }); return false; } return s.y < 600; };
SHOTART.shard = (s, t) => { ctx.translate(s.x, s.y); ctx.rotate(s.t * 0.25); shape([[-13, -9], [10, -13], [14, 6], [-6, 13]], '#d9793f', 4, STONE); stroke([[-8, 2], [10, -4]], '#ffe0b0', 3); };
SHOT.quake = SHOT.shock;
SHOTART.quake = (s, t) => { const k = clamp((72 - s.t) / 20, 0, 1), h = 58 * k; ctx.translate(s.x, s.y); ctx.scale(s.d, 1); shape([[-38, 4], [-28, -h * 0.5], [-16, -h * 0.3], [0, -h], [12, -h * 0.55], [26, -h * 0.7], [30, 4]], '#c4af86', 4, STONE); stroke([[-6, 0], [2, -h * 0.6]], '#6d5a40', 3); };
SHOT.rockfall = s => { if (s.t < 46) return true; if (s.t === 46) s.vy = 6; s.vy += 0.9; s.y += s.vy; if (s.y < s.h) return true; Game.area(s.by, s.x, s.h - 30, 66, 12, 7, 0.03, 65); Game.shake(8); Sound.hit(9); fx.push({ k: 'shred', x: s.x, y: s.h - 24, c: '#a89572', r: 30, t: 0, life: 26 }); return false; };
SHOTART.rockfall = (s, t) => { if (s.t < 0) return; const k = Math.min(1, s.t / 46); ctx.fillStyle = `rgba(224,52,43,${0.25 + 0.2 * Math.sin(t * 0.5)})`; ctx.beginPath(); ctx.ellipse(s.x, s.h + 3, 30 + 34 * k, 8 + 4 * k, 0, 0, 7); ctx.fill(); if (s.t < 46) return; ctx.translate(s.x, s.y - 30); ctx.rotate(s.t * 0.06); shape([[-36, -8], [-20, -34], [14, -36], [38, -10], [30, 22], [2, 36], [-28, 24]], '#a89572', 5, STONE); stroke([[-14, -12], [4, 2], [-4, 18]], '#5d4c36', 4); };

// ---- Pebble, the second starter pet: a baby turtle with a stone shell and a sprout on top ----
function drawPebble(lv, t, ridden, k = 1) {
  const big = lv >= RIDE_LEVEL, s = (big ? 1.25 + Math.min(0.35, (lv - 5) * 0.05) : 0.72 + lv * 0.1) * k, run = ridden ? t * 0.4 : t * 0.14, A = '#8fce6a', B = '#5f9f48', LN = '#1b2a18', bl = t % 210 < 7; ctx.save(); ctx.scale(s, s); ctx.lineJoin = 'round';
  shape([[-19, 6], [-31, 7 + Math.sin(t * 0.2) * 2], [-18, 12]], B, 2.4, LN); for (const [x, p] of big ? [[-15, 0], [-5, 3.1], [9, 1.5], [17, 4.6]] : [[-10, 0], [8, 3.1]]) { const q = Math.sin(run + p) * (ridden ? 6 : 2.4); stroke([[x, 8], [x + q, big ? 20 : 14]], LN, big ? 12 : 9); stroke([[x, 8], [x + q, big ? 19 : 13]], B, big ? 8 : 5.4); }
  const hx = big ? 31 : 20, hy = (big ? -8 : -4) + Math.sin(t * 0.08) * 1.2; stroke([[14, 5], [hx - 3, hy + 5]], LN, 13); stroke([[14, 5], [hx - 3, hy + 5]], A, 8.6); ctx.beginPath(); ctx.ellipse(hx, hy, 13, 11.6, 0, 0, 7); ctx.fillStyle = A; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 2.6; ctx.stroke(); for (const x of [hx - 1, hx + 7.5]) { if (bl) stroke([[x - 3, hy - 2], [x + 3, hy - 2]], LN, 2); else { dot(x, hy - 2.4, 4.2, '#fff', 1.4); dot(x + 1, hy - 2, 2.4, LN); dot(x + 1.8, hy - 3, 0.8, '#fff'); } } ctx.fillStyle = 'rgba(255,120,120,.5)'; ctx.beginPath(); ctx.arc(hx - 6, hy + 4, 2.8, 0, 7); ctx.fill(); stroke([[hx + 1, hy + 5], [hx + 5, hy + 7.6, hx + 9, hy + 4.6]], LN, 1.8);
  const w = big ? 27 : 20, h = big ? 25 : 19; shape([[-w, 8], [-w - 1, -h * 0.5, -w * 0.4, -h], [w * 0.3, -h - 3, w * 0.9, -h * 0.25], [w, 8]], lit(-h, 8, '#c9cfd4', '#8a9199'), 2.8, LN); stroke([[-w * 0.55, -h * 0.4], [-w * 0.15, -h * 0.1], [-w * 0.3, 5]], '#5f666e', 2.4); stroke([[w * 0.2, -h * 0.8], [w * 0.35, -h * 0.35], [w * 0.7, -h * 0.15]], '#5f666e', 2.4); stroke([[-w - 1, 8], [w + 1, 8]], LN, 5); stroke([[-w, 8], [w, 8]], '#e6d7a8', 2.4); ctx.fillStyle = '#6fae5a'; ctx.beginPath(); ctx.ellipse(-w * 0.35, -h * 0.86, 9, 4, -0.5, 0, 7); ctx.fill();
  if (big) { shape([[-15, -h - 1], [13, -h - 1], [15, -h + 9], [-18, -h + 9]], '#3b8fe0', 2.2, LN); stroke([[-14, -h + 6], [12, -h + 6]], '#ffd23a', 2); } else { const q = Math.sin(t * 0.1) * 3; stroke([[-2, -h - 1], [-1 + q * 0.4, -h - 10]], B, 2.6); for (const d of [-1, 1]) { ctx.save(); ctx.translate(-1 + q * 0.4, -h - 10); ctx.rotate(d * 0.9 + q * 0.04); ctx.beginPath(); ctx.ellipse(0, -5, 3.4, 6, 0, 0, 7); ctx.fillStyle = '#7ddc58'; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore(); } } ctx.restore();
}
PETS.pebble = { name: 'Pebble', draw: drawPebble, egg: ['#dfe8d4', '#5f9f48'], say: 'A baby turtle with a stone shell! Its name is Pebble. Riding it keeps you safer.', ride: 1.22 };
