// =========================================================
// VIVA.JS - Viva Encore, the ninth fighter to unlock. A singer the size of a thumb, drawn above the first song in the book.
// She only ever had half a duet, so she sang it twice as loud.
// =========================================================
FIGHTERS.push({ id: 'viva', name: 'VIVA ENCORE', hero: 'viva', head: 'viva', color: '#ff5ca8', accent: '#ffe14d', weight: 0.9, speed: 1.16, pow: 1.08, jump: 1.14, metal: ['#4a3f8a', '#2a2258', '#120c2c'], needs: 'song', where: 'The Songbook',
  move: 'encore', l1: 'ENCORE!', l2: 'ENCORE!!', bg: ['#3a1050', '#ff9ad4'], boom: 'LAAAA!!', say: 'Hold your applause. No. Do not. Never hold it.', tip: 'A tiny singer with an enormous voice. Three rings of sound, then one very high note.' });
LOOK.viva = 0;
LIMB.viva = ['#3a2a78', '#8a5238', '#8a5238', '#3a2a78', '#3a2a78', '#ffe14d'];
const VK = '#170a26';
HEADS.viva = function (t, v) {   // hair like a bass clef that got excited, star earrings, and a mouth built for the back row
  const sw = Math.sin(t * 0.1) * 1.2 - Math.min(6, (v.speed || 0) * 0.7), hot = MOOD === 'shout' || MOOD === 'fierce', H = '#d8308a', H2 = '#ff8ac8';
  ctx.save(); ctx.translate(sw * 0.5, 0); shape([[7, -8], [9, -20, -4, -24], [-19, -26, -21, -11], [-23, 2, -14, 8], [-9, 10, -7, 3], [-13, -2, -8, -7]], lit(-24, 8, '#ff6ab8', '#a81a6a'), 1.7, VK); ctx.beginPath(); ctx.arc(-11, -11, 6.4, 0.4, 5.4); ctx.strokeStyle = H2; ctx.lineWidth = 2; ctx.stroke(); stroke([[-3, -21], [5, -19, 6, -12]], H2, 1.8); ctx.restore();
  shape([[-8.6, 2], [-9.4, -8, 1, -9.8], [11, -9.4, 10.8, 0], [10, 6.8, 4, 10], [-5, 9, -8.6, 2]], lit(-10, 10, '#a86a48', '#7a4228'), 1.6, VK); dot(-6.4, 1.6, 2.2, '#8a5238', 1.2);
  { const P = []; for (let q = 0; q < 10; q++) { const a = q * 0.628 - 1.57 + sw * 0.04, r = q % 2 ? 1.5 : 3.4; P.push([-6.6 + Math.cos(a) * r, 7.4 + Math.sin(a) * r]); } shape(P, '#ffe14d', 0.9, VK); }
  shape([[-9.8, -1], [-10, -10.4, 1, -11.4], [10, -11.4, 11.4, -5], [6, -8.6, 1, -6.6], [-5, -5, -9.8, -1]], H, 1.5, VK); stroke([[-5, -8], [2, -10, 8, -8.6]], H2, 1.4);
  for (const x of [1, 7.6]) { if (MOOD === 'wink' && x < 2) { stroke([[-1.6, 0.4], [1, 2, 3.2, 0.4]], VK, 1.5); continue; } dot(x, 0, 3, '#fff', 1); dot(x + 0.7, 0.2, 1.8, '#7a3ad0'); dot(x + 0.7, 0.2, 0.8, VK); dot(x + 1.2, -0.5, 0.6, '#fff'); stroke([[x - 3, -1.8], [x, -3.8, x + 3, -2]], '#5fd8ff', 1.5); } stroke([[-2.4, hot ? -5.4 : -5], [3, hot ? -3.6 : -5.4]], VK, 1.5); stroke([[10.8, hot ? -5.4 : -5], [6, hot ? -3.6 : -5.2]], VK, 1.5);
  dot(-2.6, 4, 1.8, 'rgba(255,90,140,.4)'); if (hot) { ctx.beginPath(); ctx.ellipse(4.6, 6.6, 3.8, 3.4 + Math.sin(t * 0.8) * 0.4, 0, 0, 7); ctx.fillStyle = '#5a1030'; ctx.fill(); ctx.strokeStyle = '#ff3a7a'; ctx.lineWidth = 1.5; ctx.stroke(); dot(4.8, 8.2, 1.6, '#ff7a9a'); } else { stroke([[1.4, 5.6], [4.8, 8.6, 8.4, 5]], '#ff3a7a', 2.2); stroke([[2, 5.8], [4.8, 7.2, 7.8, 5.4]], VK, 0.8); }
};
WEAPON.viva = function (tot, t, o) {   // a microphone and its stand. She has never once needed the microphone
  ctx.save(); ctx.translate(0, 2); if (!o.hit) ctx.rotate(-0.5); stroke([[0, -12], [0, 30]], VK, 5); stroke([[0, -12], [0, 30]], '#e8e4ff', 2.4); shape([[-7, -14], [7, -14], [5, -10], [-5, -10]], '#8a80c8', 1.3, VK); shape([[-3.4, 28], [3.4, 28], [4.4, 36], [-4.4, 36]], '#3a2a78', 1.3, VK); dot(0, 40, 6.4, '#ffe14d', 1.6, VK); stroke([[-4, 38], [4, 42]], '#c89a1a', 1.1); stroke([[-4, 42], [4, 38]], '#c89a1a', 1.1); const w = Math.sin(t * 0.18) * 4; stroke([[0, 22], [-7, 18 + w, -12, 26 + w], [-15, 32 + w, -20, 28 - w]], '#ff5ca8', 2.6); ctx.restore();
};
const heroBackVi = heroBack, heroChestVi = heroChest;
heroBack = function (c, f, v, t, lean) {   // the tails of her jacket
  if (c.hero !== 'viva') return heroBackVi(c, f, v, t, lean); const b = Math.min(1, v.speed / 8), w = Math.sin(t * 0.15) * 3, m = window.__metal.flat; ctx.save(); ctx.translate(0, -30); for (const [y, q] of [[0, '#ffe14d'], [6, '#ffb52e']]) shape([[-7, -12], [-19 - b * 14, -8 + y + w, -25 - b * 18, 8 + y + w - b * 12], [-17 - b * 8, 10 + y + w - b * 8, -5, 0]], m || q, 1.6, VK); ctx.restore();
};
heroChest = function (c, f, t) {
  if (c.hero !== 'viva') return heroChestVi(c, f, t); const fl = window.__metal.flat, F = q => fl || q;
  shape([[-10, 1], [-13, -28], [-8, -35], [9, -35], [13, -28], [10, 1]], fl || lit(-35, 0, '#5a3fd0', '#2a1a78'), 1.7, VK); for (let i = 0; i < 7; i++) dot(-5 + (i % 3) * 5, -26 + i * 4, 0.9, F(Math.floor(t / 10 + i) % 3 ? '#a890ff' : '#fff'));
  for (const s of [-1, 1]) shape([[s * 9 + 0.5, -35], [s * 14, -28], [s * 11, 2], [s * 5, 1], [s * 4, -20]], fl || lit(-35, 2, '#fff08a', '#e8a81e'), 1.5, VK); shape([[-16, -33], [-7, -36], [-6, -30], [-15, -27]], F('#ff5ca8'), 1.4, VK); shape([[17, -33], [8, -36], [7, -30], [16, -27]], F('#ff5ca8'), 1.4, VK); if (!fl) for (let i = 0; i < 3; i++) { stroke([[-15 + i * 3, -28], [-16 + i * 3, -24]], '#ff5ca8', 1.3); stroke([[10 + i * 3, -28], [11 + i * 3, -24]], '#ff5ca8', 1.3); } shape([[-11, -3], [11, -3], [11, 2], [-11, 2]], F('#ff5ca8'), 1.3, VK);
  const full = f.meter >= 100, gy = -14; dot(1, gy, 4.4, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.2, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
};
// ---- her power move: LA, LA, LA, and then the one that breaks windows ----
POWERS.encore = { step(f, t) {
  f.vx *= 0.8; if (!f.ground) f.vy = Math.min(f.vy, 1); if (t === 1) Sound.power(); const i = [12, 28, 44].indexOf(t); if (i >= 0) { shots.push({ k: 'ring8', by: f, x: f.x, y: f.y - 50, r: 0, i, t: 0, hit: new Set() }); Sound.note([70, 74, 77][i], 0.24); Game.pop(f.x, f.y - 130 - i * 22, 'LA!', BELLC[i]); }
  if (t === 68) { shots.push({ k: 'ring8', by: f, x: f.x, y: f.y - 50, r: 0, i: 3, big: true, t: 0, hit: new Set() }); Sound.note(82, 0.3); Sound.note(94, 0.12); Sound.boom(); Game.shake(20); Game.pop(f.x, f.y - 170, 'LAAAAAA!!', '#ffe14d', true); } return t > 104; } };
const BELLC = ['#ff5ca8', '#ffe14d', '#5fd8ff', '#ffffff'];
SHOT.ring8 = s => { s.r += s.big ? 15 : 11; for (const o of Game.foes(s.by)) { const d = Math.hypot(o.x - s.x, o.y - 46 * (o.size || 1) - s.y); if (!s.hit.has(o) && !(o.inv > 0) && Math.abs(d - s.r) < 34 + 16 * (o.size || 1)) { s.hit.add(o); Game.hit(s.by, o, s.big ? 17 : 5, s.big ? 10.5 : 2.6, s.big ? 0.1 : 0, s.big ? 48 : 80, Math.sign(o.x - s.x) || 1); } } return s.t < (s.big ? 32 : 24); };
SHOTART.ring8 = (s, t) => { const L = s.big ? 32 : 24, r = Math.max(1, s.r || s.t * (s.big ? 15 : 11)), a = Math.min(1, (L - s.t) / 10); ctx.globalAlpha = Math.max(0, a); for (const [w, c] of s.big ? [[26, VK], [18, '#ff5ca8'], [8, '#fff']] : [[15, VK], [9, BELLC[s.i || 0]]]) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const q = i / 40 * 6.283, R = r + Math.sin(q * 10 + t * 0.6) * (s.big ? 9 : 5); ctx.lineTo(s.x + Math.cos(q) * R, s.y + Math.sin(q) * R * 0.86); } ctx.closePath(); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); } ctx.globalAlpha = 1; };
