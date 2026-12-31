// =========================================================
// POPPY.JS - Poppy Snaps, the eleventh fighter to unlock. The one who took all the photos, so she isn't in any of them.
// She holds the camera up to her face so that nobody asks.
// =========================================================
FIGHTERS.push({ id: 'poppy', name: 'POPPY SNAPS', hero: 'poppy', head: 'poppy', color: '#ffb52e', accent: '#ff7a8a', weight: 0.94, speed: 1.17, pow: 1.22, jump: 1.13, metal: ['#4a5a7a', '#2a3448', '#141a26'], needs: 'album', where: 'The Photo Album',
  move: 'cheese', l1: 'SAY', l2: 'CHEESE!!', bg: ['#4a2438', '#ffd98a'], boom: 'FLASH!!', say: 'Do not look at me. Look at the birdie. There is no birdie.', tip: 'A tiny photographer. Three flashes that sting, then the biggest photo in the world lands on everybody.' });
LOOK.poppy = 0;
LIMB.poppy = ['#ffb52e', '#d89a6a', '#d89a6a', '#4a6a9a', '#4a6a9a', '#ff7a8a'];
const OK9 = '#24141c';
let POPFACE = false;   // true once she puts the camera down
HEADS.poppy = function (t, v) {   // messy bunches, a gap in her teeth, and a camera where her face should be
  const sw = Math.sin(t * 0.1) * 1.3 - Math.min(6, (v.speed || 0) * 0.7), hot = MOOD === 'shout' || MOOD === 'fierce', H = '#c86a2a', H2 = '#f0a04a';
  for (const [x, y, s] of [[-12, -8, 1], [11, -11, 0.8]]) { ctx.save(); ctx.translate(x + sw * 0.4 * s, y); for (const [a, b, r] of [[0, 0, 5.4], [-3 * Math.sign(-x) * -1, 5, 4.4], [2, -4, 4]]) dot(a, b, r * s, H, 1.4); dot(-x * 0.22, 1, 2.2, '#ff7a8a', 1.1); ctx.restore(); }
  shape([[-8.6, 2], [-9.4, -8, 1, -9.8], [11, -9.4, 10.8, 0], [10, 6.8, 4, 10], [-5, 9, -8.6, 2]], lit(-10, 10, '#eeb488', '#c4824e'), 1.6, OK9); dot(-6.4, 2, 2.2, '#d89a6a', 1.2);
  shape([[-9.8, 0], [-11, -12, 1, -13], [12, -13, 11.6, -4], [8, -7, 5, -5.4], [2, -8, -1, -4.6], [-5, -7, -9.8, 0]], H, 1.5, OK9); stroke([[-6, -9], [0, -11.6, 6, -10]], H2, 1.4);
  for (const x of [1, 7.6]) { dot(x, 0.6, 2.9, '#fff', 1); dot(x + 0.7, 0.8, 1.7, '#5a8a3a'); dot(x + 0.7, 0.8, 0.8, OK9); dot(x + 1.2, 0, 0.6, '#fff'); } stroke([[-2.2, hot ? -4 : -3.4], [3, hot ? -2.6 : -3.8]], OK9, 1.4); for (const [x, y] of [[-3, 3.8], [-1, 4.8], [9.4, 4]]) dot(x, y, 0.6, 'rgba(160,80,30,.7)');
  if (hot || POPFACE) { ctx.beginPath(); ctx.ellipse(4.8, 6.2, 3.4, 2.4, 0, 0, 7); ctx.fillStyle = '#6a1a28'; ctx.fill(); ctx.strokeStyle = OK9; ctx.lineWidth = 1.1; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(2.6, 4.1, 1.8, 1.6); ctx.fillRect(5.2, 4.1, 1.8, 1.6); } else stroke([[2, 6.2], [5, 7.6, 8, 5.8]], OK9, 1.4);
  if (!POPFACE && !hot && MOOD !== 'wink') { const b = Math.sin(t * 0.05) * 0.4; ctx.save(); ctx.translate(5, 0.4 + b); rr(-9, -6, 17, 11.4, 2.4); ctx.fillStyle = '#3a4458'; ctx.fill(); ctx.strokeStyle = OK9; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = '#ff7a8a'; ctx.fillRect(-9, -2.6, 17, 1.8); shape([[-7, -6], [-6, -9], [-1, -9], [0, -6]], '#c9d2dc', 1.2, OK9); dot(2, 0.4, 4.4, '#c9d2dc', 1.3); dot(2, 0.4, 2.9, '#1a2a3e', 0.8); dot(1, -0.6, 0.9, '#fff'); if (t % 200 < 6) { ctx.globalAlpha = 0.9; dot(-3.4, -8, 6, '#fffbe0'); ctx.globalAlpha = 1; } ctx.restore(); }
};
WEAPON.poppy = function (tot, t, o) {   // a selfie stick she has never once used for a selfie
  ctx.save(); ctx.translate(0, 2); if (!o.hit) ctx.rotate(-0.4); stroke([[0, -10], [0, 28]], OK9, 4.6); stroke([[0, -10], [0, 28]], '#c9d2dc', 2.2); shape([[-3, -12], [3, -12], [3, -2], [-3, -2]], '#ff7a8a', 1.3, OK9); ctx.translate(0, 33); ctx.rotate(Math.sin(t * 0.1) * 0.08); rr(-9, -6, 18, 13, 2.6); ctx.fillStyle = '#ffb52e'; ctx.fill(); ctx.strokeStyle = OK9; ctx.lineWidth = 1.5; ctx.stroke(); dot(0, 0.6, 4.2, '#fff', 1.3); dot(0, 0.6, 2.5, '#24344a'); dot(-6.4, -3.4, 1.4, '#e8452f'); ctx.restore();
};
const heroBackPo = heroBack, heroChestPo = heroChest;
heroBack = function (c, f, v, t, lean) {   // photos falling out of her back pocket
  if (c.hero !== 'poppy') return heroBackPo(c, f, v, t, lean); const m = window.__metal.flat, b = Math.min(1, v.speed / 8); ctx.save(); ctx.translate(-8, -12); for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(-4 - i * 5 - b * i * 7, -4 + i * 2 + Math.sin(t * 0.12 + i) * 2); ctx.rotate(-0.5 - i * 0.3 - b * 0.3); shape([[-5, -6], [5, -6], [5, 7], [-5, 7]], m || '#fff', 1.2, OK9); ctx.fillStyle = m || ['#7cc4d8', '#ffb52e', '#8cc46a'][i]; ctx.fillRect(-3.6, -4.6, 7.2, 7); ctx.restore(); } ctx.restore();
};
heroChest = function (c, f, t) {
  if (c.hero !== 'poppy') return heroChestPo(c, f, t); const fl = window.__metal.flat, F = q => fl || q;
  shape([[-10, 1], [-12, -28], [-8, -35], [9, -35], [12, -28], [10, 1]], fl || lit(-35, 0, '#ffd06a', '#f0962a'), 1.7, OK9); if (!fl) for (let i = 0; i < 4; i++) stroke([[-11, -30 + i * 5], [11, -30 + i * 5]], 'rgba(255,255,255,.55)', 1.7);
  shape([[-10, 1], [-10, -18], [10, -18], [10, 1]], fl || lit(-18, 2, '#5f82b4', '#35507a'), 1.6, OK9); for (const x of [-7, 8]) { stroke([[x, -35], [x * 0.9, -17]], F('#35507a'), 4.4); stroke([[x, -35], [x * 0.9, -17]], F('#5f82b4'), 2.6); dot(x * 0.9, -16, 1.8, F('#ffd24a'), 0.9); } stroke([[-9, -34], [2, -20, 10, -34]], F('#ff7a8a'), 1.8);
  const full = f.meter >= 100, gy = -8; dot(1, gy, 4.6, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.3, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
};
// ---- her power move: flash, flash, flash, and one photo for the wall ----
POWERS.cheese = { step(f, t) {
  f.vx *= 0.8; const F = Game.foes(f).filter(o => !(o.dead > 0) && Math.hypot(o.x - f.x, o.y - f.y) < 900); if (t === 1) Sound.power();
  const put = (o, big) => { const m = G.multi || G.story ? null : Game.floor(); shots.push({ k: 'photo9', by: f, x: clamp(o.x + o.vx * 6, f.x - 900, f.x + 900), y: big ? o.y : o.ground ? o.y : m ? Math.min(m.y, o.y + 60) : o.y + 50, big: !!big, t: 0, d: o.x < f.x ? -1 : 1, hit: new Set() }); };
  if ([12, 28, 44].includes(t)) F.slice(0, 5).forEach(o => put(o)); if (t === 66) { Game.pop(f.x, f.y - 160, 'THAT ONE IS A KEEPER!', '#ffd24a', true); F.slice(0, 5).forEach(o => put(o, true)); } return t > 106; } };
SHOT.photo9 = s => {
  if (s.big) { if (s.t === 24) { Sound.boom(); Game.shake(18); Game.spark(s.x, s.y - 20, '#fff6c8', 22, 11); } if (s.t >= 24 && s.t < 30) for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 92 + 14 * (o.size || 1) && o.y > s.y - 230 && o.y < s.y + 90) { s.hit.add(o); Game.hit(s.by, o, 17, 10.5, 0.1, 54, s.d); } return s.t < 46; }
  if (s.t === 12) { Sound.tick(); Sound.swing(); } if (s.t >= 12 && s.t < 20) for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 54 + 14 * (o.size || 1) && o.y > s.y - 170 && o.y < s.y + 60) { s.hit.add(o); Game.hit(s.by, o, 5, 3.4, 0, 88, s.d); } return s.t < 28;
};
SHOTART.photo9 = (s, t) => {
  const a = Math.min(1, ((s.big ? 46 : 28) - s.t) / 8); ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.translate(s.x, s.y);
  if (s.big) { const k = clamp(s.t / 24, 0, 1); ctx.translate(0, -100 - 460 * (1 - k * k)); ctx.rotate(0.05 * s.d); shape([[-96, -100], [96, -100], [96, 104], [-96, 104]], '#fffaf2', 6, OK9); ctx.fillStyle = '#8fd0e0'; ctx.fillRect(-82, -86, 164, 146); ctx.fillStyle = '#8cc46a'; ctx.fillRect(-82, 20, 164, 40); dot(40, -46, 17, '#ffe14d', 3); for (const x of [-34, 4, 34]) { dot(x, -2, 14, '#e8b48a', 3); stroke([[x - 6, 2], [x, 7, x + 6, 2]], OK9, 3); stroke([[x, 12], [x, 40]], ['#e8452f', '#5fc8d8', '#ffb52e'][(x + 34) / 34 | 0], 15); } text('SAY CHEESE', 0, 90, 24, '#c02a4a', '', 0); }
  else { const w = 56, y = -92; const f = s.t > 10 && s.t < 18; if (f) { ctx.fillStyle = 'rgba(255,252,230,.85)'; ctx.fillRect(-w, y - w, w * 2, w * 2 + 34); } ctx.strokeStyle = OK9; ctx.lineWidth = 9; for (let q = 0; q < 2; q++) { for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.beginPath(); ctx.moveTo(i * w, y + j * w - j * 26); ctx.lineTo(i * w, y + j * w); ctx.lineTo(i * w - i * 26, y + j * w); ctx.stroke(); } ctx.strokeStyle = '#fff'; ctx.lineWidth = 4.4; } } ctx.restore(); ctx.globalAlpha = 1;
};
