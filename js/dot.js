// =========================================================
// DOT.JS - Dot Detour, the tenth fighter to unlock. She is the little red YOU ARE HERE in the corner of every map.
// She has never been lost. She has also never arrived anywhere.
// =========================================================
FIGHTERS.push({ id: 'dot', name: 'DOT DETOUR', hero: 'dot', head: 'dot', color: '#e8452f', accent: '#5fc8d8', weight: 0.98, speed: 1.18, pow: 1.17, jump: 1.12, metal: ['#6a5a48', '#40352a', '#1e1812'], needs: 'atlas', where: 'The Atlas',
  move: 'shortcut', l1: 'SHORT', l2: 'CUT!!', bg: ['#1e4a5a', '#ffd98a'], boom: 'ARRIVED!!', say: 'I am not lost. I am right HERE. It says so.', tip: 'A tiny explorer who folds the map. Three shortcuts pop open under you, then the biggest pin in the world comes down.' });
LOOK.dot = 0;
LIMB.dot = ['#c8a468', '#a8704a', '#a8704a', '#5a4a34', '#5a4a34', '#5fc8d8'];
const DK = '#20130f';
HEADS.dot = function (t, v) {   // a hat like the top of a map pin, goggles, and hair that has been in the wind since page one
  const sw = Math.sin(t * 0.1) * 1.3 - Math.min(6, (v.speed || 0) * 0.7), hot = MOOD === 'shout' || MOOD === 'fierce', H = '#3a2018';
  shape([[-5, -6], [-13 + sw * 0.3, -4, -16 + sw, 4], [-13 + sw * 0.7, 4, -12 + sw * 0.6, 9], [-8, 8, -5, 5]], H, 1.6, DK); stroke([[-8, -2], [-11 + sw * 0.4, 1, -12 + sw * 0.6, 5]], '#7a4a34', 1.3);
  shape([[-8.6, 2], [-9.4, -8, 1, -9.8], [11, -9.4, 10.8, 0], [10, 6.8, 4, 10], [-5, 9, -8.6, 2]], lit(-10, 10, '#c88a60', '#965a38'), 1.6, DK); dot(-6.4, 2, 2.2, '#a8704a', 1.2);
  shape([[-9.4, 0], [-9, -8, 1, -9], [10, -8, 11, -3], [6, -6, 2, -3.4], [-3, -5, -5, -1]], H, 1.4, DK);
  shape([[-12.4, -6], [-14, -24, 0.6, -25], [15, -24, 13.4, -6], [0, -10.6, -12.4, -6]], lit(-25, -5, '#ff6a4e', '#c02a1c'), 1.8, DK); dot(1, -16, 4.6, '#fff', 1.4); ctx.beginPath(); ctx.ellipse(-6.4, -17, 2, 4.4, 0.5, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill(); stroke([[-12, -6.6], [0, -11, 13, -6.6]], '#5a4a34', 2.6);
  for (const x of [1, 7.6]) { if (MOOD === 'wink' && x < 2) { stroke([[-1.6, 0.6], [1, 2.2, 3.2, 0.6]], DK, 1.5); continue; } dot(x, 0.6, 3, '#fff', 1); dot(x + 0.7, 0.8, 1.8, '#2f9ab0'); dot(x + 0.7, 0.8, 0.8, DK); dot(x + 1.2, 0, 0.6, '#fff'); } stroke([[-2.2, hot ? -4.4 : -3.4], [3, hot ? -2.8 : -4]], DK, 1.5); stroke([[10.8, hot ? -4.4 : -3.6], [6, hot ? -2.8 : -4]], DK, 1.5);
  for (const [x, y] of [[-3, 3.6], [-1.2, 4.8], [9.6, 3.8]]) dot(x, y, 0.6, 'rgba(110,50,20,.7)'); dot(5.4, 3, 1, '#a8603a'); if (hot) { ctx.beginPath(); ctx.ellipse(4.6, 6.6, 3.2, 2.6, 0, 0, 7); ctx.fillStyle = '#5a1020'; ctx.fill(); ctx.strokeStyle = DK; ctx.lineWidth = 1.2; ctx.stroke(); } else stroke([[1.6, 5.8], [5, 8, 8.4, 5]], DK, 1.5);
};
WEAPON.dot = function (tot, t, o) {   // a map, rolled up. She has never unrolled it. She says she does not need to
  ctx.save(); ctx.translate(0, 4); if (!o.hit) ctx.rotate(-0.4); shape([[-5.4, -14], [5.4, -14], [5.4, 34], [-5.4, 34]], lit(-14, 34, '#fff3d2', '#dcc698'), 1.6, DK); for (const y of [-14, 34]) { ctx.beginPath(); ctx.ellipse(0, y, 5.4, 2.2, 0, 0, 7); ctx.fillStyle = '#fffaf0'; ctx.fill(); ctx.strokeStyle = DK; ctx.lineWidth = 1.3; ctx.stroke(); } stroke([[-3, 26], [3, 18, -2, 10], [-4, 2, 3, -6]], '#e8452f', 1.4); shape([[-6, 6], [6, 6], [6, 11], [-6, 11]], '#5fc8d8', 1.2, DK); ctx.restore();
};
const heroBackDo = heroBack, heroChestDo = heroChest;
heroBack = function (c, f, v, t, lean) {   // a backpack, with everything in it except the thing she needs
  if (c.hero !== 'dot') return heroBackDo(c, f, v, t, lean); const m = window.__metal.flat, b = Math.sin(t * 0.15 + v.speed) * 1.2; ctx.save(); ctx.translate(0, -30 + b); stroke([[-13, -20], [-26, -20]], m || DK, 9); stroke([[-13, -20], [-26, -20]], m || '#7ac06a', 6); shape([[-8, -16], [-22, -17], [-26, -4], [-24, 10], [-8, 10]], m || lit(-18, 12, '#d89a4a', '#94602a'), 1.7, DK); shape([[-13, 0], [-25, 0], [-24, 8], [-13, 8]], m || '#b87a38', 1.3, DK); ctx.restore();
};
heroChest = function (c, f, t) {
  if (c.hero !== 'dot') return heroChestDo(c, f, t); const fl = window.__metal.flat, F = q => fl || q;
  shape([[-10, 1], [-12, -28], [-8, -35], [9, -35], [12, -28], [10, 1]], fl || lit(-35, 0, '#e8d09a', '#b8925a'), 1.7, DK); for (const x of [-6, 7]) { shape([[x - 4, -24], [x + 4, -24], [x + 4, -16], [x - 4, -16]], F('#d8b878'), 1.2, DK); stroke([[x - 4, -21], [x + 4, -21]], F('#8a6a3a'), 1.1); } stroke([[-9, -34], [-4, -20, -8, -4]], F('#94602a'), 2.6); stroke([[10, -34], [6, -20, 9, -4]], F('#94602a'), 2.6);
  shape([[-9, -36], [0, -29, 10, -36], [11, -30], [2, -23, -10, -30]], F('#5fc8d8'), 1.4, DK); shape([[-11, -4], [11, -4], [11, 1], [-11, 1]], F('#5a4a34'), 1.3, DK);
  const full = f.meter >= 100, gy = -10; dot(1, gy, 4.8, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.5, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill(); if (!fl) { const a = Math.sin(t * 0.04) * 0.9 - 1.57; stroke([[1, gy], [1 + Math.cos(a) * 3.4, gy + Math.sin(a) * 3.4]], '#fff', 1); }
};
// ---- her power move: three shortcuts, then YOU ARE HERE ----
POWERS.shortcut = { step(f, t) {
  f.vx *= 0.8; const F = Game.foes(f).filter(o => !(o.dead > 0) && Math.hypot(o.x - f.x, o.y - f.y) < 900); if (t === 1) Sound.power();
  const put = (o, big, i) => { const m = G.multi || G.story ? null : Game.floor(); shots.push({ k: 'hole8', by: f, x: clamp(o.x + o.vx * 6, f.x - 900, f.x + 900), y: big ? o.y : o.ground ? o.y : m ? Math.min(m.y, o.y + 60) : o.y + 50, big: !!big, i, t: 0, d: o.x < f.x ? -1 : 1, hit: new Set() }); };
  const i = [12, 28, 44].indexOf(t); if (i >= 0) F.slice(0, 5).forEach(o => put(o, false, i)); if (t === 66) { Game.pop(f.x, f.y - 160, 'YOU ARE HERE!', '#ff8a6a', true); F.slice(0, 5).forEach(o => put(o, true)); } return t > 106; } };
SHOT.hole8 = s => {
  if (s.big) { if (s.t === 24) { Sound.boom(); Game.shake(18); Game.spark(s.x, s.y - 20, '#ff6a4e', 22, 11); } if (s.t >= 24 && s.t < 30) for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 92 + 14 * (o.size || 1) && o.y > s.y - 230 && o.y < s.y + 90) { s.hit.add(o); Game.hit(s.by, o, 17, 10.5, 0.1, 54, s.d); } return s.t < 46; }
  if (s.t === 12) { Sound.swing(); Game.spark(s.x, s.y - 10, '#5fc8d8', 9, 8); } if (s.t >= 12 && s.t < 20) for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 54 + 14 * (o.size || 1) && o.y > s.y - 170 && o.y < s.y + 60) { s.hit.add(o); Game.hit(s.by, o, 5, 3.4, 0, 88, s.d); } return s.t < 28;
};
function pinArt(s, c = '#e8452f') { ctx.save(); ctx.scale(s, s); shape([[0, 0], [-7, -26, -20, -38], [-34, -58, -18, -74], [0, -88, 18, -74], [34, -58, 20, -38], [7, -26, 0, 0]], c, 4.4, DK); dot(0, -57, 11, '#fff', 3.6); ctx.beginPath(); ctx.ellipse(-15, -62, 4, 9, 0.4, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); ctx.restore(); }
SHOTART.hole8 = (s, t) => {
  const a = Math.min(1, ((s.big ? 46 : 28) - s.t) / 8); ctx.save(); ctx.globalAlpha = Math.max(0, a);
  if (s.big) { const k = clamp(s.t / 24, 0, 1); ctx.translate(s.x, s.y - 520 * (1 - k * k)); if (s.t > 24) ctx.rotate(Math.sin((s.t - 24) * 1.2) * 0.12 * Math.max(0, 1 - (s.t - 24) / 18)); pinArt(3); }
  else { const o = Math.min(1, s.t / 7), up = Math.sin(clamp((s.t - 9) / 14, 0, 1) * 3.14); ctx.translate(s.x, s.y); ctx.beginPath(); ctx.ellipse(0, 0, 58 * o, 14 * o, 0, 0, 7); ctx.fillStyle = '#173a48'; ctx.fill(); ctx.strokeStyle = '#fff3d2'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = DK; ctx.lineWidth = 2.4; ctx.stroke(); if (up > 0.03) { const h = up * 118, B = ['#5a4a34', '#c8a468', '#5a4a34'][s.i || 0]; ctx.beginPath(); ctx.rect(-90, -260, 180, 262); ctx.clip(); stroke([[0, 40], [0, -h]], DK, 30); stroke([[0, 40], [0, -h]], '#a8704a', 22); rr(-23, -h - 26, 46, 38, 13); ctx.fillStyle = B; ctx.fill(); ctx.strokeStyle = DK; ctx.lineWidth = 5; ctx.stroke(); for (const x of [-10, 2]) stroke([[x, -h - 22], [x, -h - 6]], DK, 3); } }
  ctx.restore(); ctx.globalAlpha = 1;
};
