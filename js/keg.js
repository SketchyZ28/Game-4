// =========================================================
// KEG.JS - Powderkeg, the fourth fighter to unlock. The makeup artist at the Clockwork Theater. Never once used "a little" powder.
// =========================================================
FIGHTERS.push({ id: 'powderkeg', name: 'POWDERKEG', hero: 'powderkeg', head: 'powderkeg', color: '#f26bff', accent: '#ffe9f8', weight: 1, speed: 1.07, pow: 1.06, jump: 1.05, metal: ['#f0c39a', '#c78d62', '#5a3322'], needs: 'theater', where: 'the Clockwork Theater',
  move: 'powder', l1: 'FINAL', l2: 'TOUCHES!!', bg: ['#3a1050', '#ff9af0'], boom: 'POOF!!', say: 'Hold still, darling. This will only be enormous.', tip: 'Makeup artist. Fills the air with powder, and then somebody sneezes.' });
LOOK.powderkeg = 1;
LIMB.powderkeg = ['#fff4fb', '#f26bff', '#efbd92', '#2f2a52', '#f26bff', '#1d1836'];
HEADS.powderkeg = function (t, v) {   // the tallest hair in show business, round glasses, a pencil behind his ear
  const sw = Math.sin(t * 0.09) * 1.3 - Math.min(6, (v.speed || 0) * 0.7), hot = MOOD === 'shout' || MOOD === 'fierce', H1 = '#3ad6e8', H2 = '#c8fbff';
  shape([[-9.4, 0], [-9.4, -9, 1, -10.2], [11.2, -9.4, 11, 0], [10.4, 7.4, 3.4, 10.2], [-7, 9, -9.4, 0]], lit(-11, 10, '#f8d2ab', '#dfa274'), 1.7);
  shape([[-10.6, 3], [-13, -8, -9 + sw * 0.3, -14], [-9 + sw, -25, 3 + sw, -25], [18 + sw, -26, 16 + sw * 0.6, -15], [15, -9, 8, -7], [2, -6, -4, -6.6], [-7, -3, -10.6, 3]], H1, 1.7); stroke([[-6 + sw * 0.4, -13], [-3 + sw, -21, 6 + sw, -21.4]], H2, 2.4); stroke([[1 + sw * 0.4, -10], [6 + sw, -17, 13 + sw * 0.8, -17]], '#1a9ab0', 1.6);
  stroke([[-10, -2], [-3, -4.4]], '#ffd24a', 2.4); shape([[-3, -4.4], [0, -5.4], [-2.2, -3]], '#24123a', 0);
  for (const x of [0.8, 8]) { dot(x, 0, 3.9, '#fff', 1.5); if (MOOD === 'wink' && x < 1) stroke([[-1.4, 0.4], [0.8, 1.6, 3, 0.4]], '#24123a', 1.5); else { dot(x + 0.8, 0.2, 1.7, '#24123a'); dot(x + 1.3, -0.5, 0.6, '#fff'); } stroke([[x - 3, -1.8], [x, -3.2, x + 3, -1.8]], '#f26bff', 1.5); } stroke([[4.6, -0.4], [5, -0.4]], LINE, 1.4);
  dot(-3.2, 4.4, 1.8, 'rgba(255,90,170,.55)'); dot(10, 4.2, 1.4, 'rgba(255,90,170,.55)'); dot(-1.2, 6, 0.6, '#5a3322');
  if (hot) shape([[1.8, 5.2], [8.4, 4.8], [7, 9.2], [3, 9.2]], '#5a1030', 1); else stroke([[1.8, 6], [5, 8.4, 8.8, 5.2]], '#7a1a40', 1.7);
};
WEAPON.powderkeg = function (tot, t, o) {   // a powder puff nobody needs to be this big
  ctx.save(); ctx.translate(0, 3); if (!o.hit) ctx.rotate(-0.75); shape([[-1.8, -12], [1.8, -12], [1.8, 24], [-1.8, 24]], '#ffd24a', 1.3); shape([[-5, 22], [5, 22], [4, 27], [-4, 27]], '#8a4ab8', 1.2); ctx.translate(0, 38); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; dot(Math.cos(a) * 10, Math.sin(a) * 9, 5.4, '#ffd9f6', 1.3); } dot(0, 0, 11.4, '#ffeefb'); stroke([[-5, -5], [0, -8, 5, -6]], '#fff', 2.4); if (t % 26 < 13) dot(9 + (t % 13) * 0.7, 9 + (t % 13), 1.5, '#ffd9f6'); ctx.restore();
};
const heroBackK = heroBack, heroChestK = heroChest;
heroBack = function (c, f, v, t, lean) {
  if (c.hero !== 'powderkeg') return heroBackK(c, f, v, t, lean); const fl = window.__metal.flat, b = Math.min(1, v.speed / 8), w = Math.sin(t * 0.16) * 3; shape([[-4, -66], [-24 - b * 14, -60 + w - b * 6], [-30 - b * 16, -48 + w - b * 8], [-14 - b * 6, -54], [-4, -58]], fl || '#f26bff', 1.6); shape([[-4, -64], [-20 - b * 10, -46 + w], [-24 - b * 12, -34 + w - b * 4], [-9, -50]], fl || '#ff9af6', 1.4);   // a scarf with ambitions
};
heroChest = function (c, f, t) {
  if (c.hero !== 'powderkeg') return heroChestK(c, f, t); const fl = window.__metal.flat, F = q => fl || q;
  shape([[-12, 2], [-15, -27], [-10, -35], [10, -35], [15, -27], [12, 2]], fl || lit(-35, 2, '#ffffff', '#e3d6f2'), 1.7); shape([[-9, -28], [9, -28], [13, 8], [-13, 8]], F('#2f2a52'), 1.6); if (!fl) { stroke([[-9, -28], [-6, -35]], '#2f2a52', 2.6); stroke([[9, -28], [6, -35]], '#2f2a52', 2.6); for (const [x, k, h] of [[-8, '#ff5a8a', 9], [-4, '#3ad6e8', 11], [6, '#ffd24a', 10], [9.4, '#7dff8a', 8]]) { stroke([[x, -4], [x, -4 - h]], '#c98a4a', 1.8); dot(x, -5 - h, 2, k, 0.8); } shape([[-11, -5], [11, -5], [11.6, 2], [-11.6, 2]], '#4a4378', 1.2); for (const [x, y, k] of [[-6, -20, '#ff9af0'], [5, -23, '#3ad6e8'], [3, -14, '#ffd24a']]) dot(x, y, 2, k); } shape([[-9, -37], [10, -37], [11, -31], [-10, -31]], F('#f26bff'), 1.4);
  const full = f.meter >= 100, gy = -20; dot(1, gy, 4.4, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.2, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
};
// ---- his power move: more powder. More. MORE. ...ah... ah... ----
POWERS.powder = { step(f, t) {
  f.vx *= 0.8; f.vy = Math.min(f.vy, 0.5) * 0.6; const R = Math.min(230, 70 + t * 3.4);
  if (t === 1) shots.push({ k: 'powder', by: f, x: f.x, y: f.y - 54, t: 0 }); if (t < 60) { if (t % 9 === 0) { Game.area(f, f.x, f.y - 54, R, 2.4, 0.4, 0, 88); Sound.dodge(); } for (const o of Game.foes(f)) if (Math.hypot(o.x - f.x, o.y - f.y) < R) o.vx *= 0.8; }
  if (t === 30) Game.pop(f.x, f.y - 170, 'ah...', '#ffd9f6'); if (t === 46) Game.pop(f.x, f.y - 170, 'AH...', '#ff9af0'); if (t === 62) { Game.pop(f.x, f.y - 180, 'CHOOO!!', '#f26bff', true); Game.area(f, f.x, f.y - 54, 265, 17, 9, 0.088, 0, 0, true); Game.blast(f.x, f.y - 54, 260, '#ffc4f6'); Game.shake(24); Sound.boom(); }
  return t > 78; } };
SHOT.powder = s => { s.x = s.by.x; s.y = s.by.y - 54; return s.t < 70 && !!s.by.pow; };
SHOTART.powder = (s, t) => { ctx.translate(s.x, s.y); const R = Math.min(230, 70 + s.t * 3.4), a = s.t < 60 ? 0.62 : 0.62 * (70 - s.t) / 10; for (let i = 0; i < 20; i++) { const q = i * 2.4 + t * 0.02 * (i % 2 ? 1 : -1), k = R * (0.25 + seeded(i) * 0.7); ctx.globalAlpha = Math.max(0, a * (0.6 + seeded(i + 3) * 0.4)); dot(Math.cos(q) * k, Math.sin(q) * k * 0.8, 26 + seeded(i + 7) * 30, ['#ffeefb', '#ffd0f4', '#e9dcff', '#fff'][i % 4]); } ctx.globalAlpha = 1; };
