// =========================================================
// RUCKUS.JS - Princess Ruckus, the third fighter to unlock. Drawn waiting in a tower. Got bored. Took the bell with her.
// =========================================================
FIGHTERS.push({ id: 'ruckus', name: 'PRINCESS RUCKUS', hero: 'ruckus', head: 'ruckus', color: '#ff7a5c', accent: '#ffd24a', weight: 1.08, speed: 1.04, pow: 1.08, jump: 1, metal: ['#c98a5f', '#8f5638', '#3a1f1a'], needs: 'castle', where: 'Goldgate Castle',
  move: 'bell', l1: 'RESCUE', l2: 'YOURSELF!!', bg: ['#3a1a6a', '#ff9a6a'], boom: 'BONG!!', say: 'Do I LOOK like I need saving?', tip: 'Broke out of her own tower. Drops the bell on somebody, then rings it.' });
LOOK.ruckus = 0;
LIMB.ruckus = ['#a8693f', '#ffd24a', '#a8693f', '#4b2f8a', '#a8693f', '#7a3f22'];
HEADS.ruckus = function (t, v) {   // choppy hair she cut herself, a crown on sideways, a plaster on her nose and one tooth missing
  const sw = Math.sin(t * 0.1) * 1.2 - Math.min(6, (v.speed || 0) * 0.7), hot = MOOD === 'shout' || MOOD === 'fierce', H1 = '#2a1b45', H2 = '#7b4fd0';
  shape([[-6, -10], [-15 + sw, -9], [-12 + sw * 0.6, -3], [-18 + sw * 1.4, 0], [-12 + sw * 0.7, 4], [-15 + sw, 10], [-7, 8]], H1, 1.6); stroke([[-9, -4], [-15 + sw, 0]], H2, 2.2);
  shape([[-9.4, 0], [-9.6, -9, 1, -10.4], [11.4, -9.6, 11.2, 0], [10.6, 7, 3.4, 10.2], [-7.4, 9, -9.4, 0]], lit(-11, 10, '#c98456', '#955a35'), 1.7);
  shape([[-10.6, 2], [-13, -11, 0, -13], [12, -13.6, 13, -4], [9.6, -5.4], [9, -2], [5, -6.4], [2.4, -2.4], [-1.4, -7], [-5, -1.4], [-7, -4]], H1, 1.6); stroke([[-1, -11.6], [2.4, -5]], H2, 2.2);
  ctx.save(); ctx.translate(5, -12.4); ctx.rotate(0.42); shape([[-7, 1], [-8.4, -7], [-3.8, -3.4], [0, -9], [3.8, -3.4], [8.4, -7], [7, 1]], '#ffd24a', 1.5); dot(0, -2, 1.5, '#ff4a5e', 0.8); ctx.restore();   // it's hers. She can wear it how she likes
  for (const [x, r] of [[0.8, 2.9], [7.6, 2.7]]) { if (MOOD === 'wink' && x < 1) { stroke([[-1.8, 0.4], [0.6, 1.8, 3, 0.4]], '#24123a', 1.6); continue; } dot(x, 0.4, r, '#fff', 1); dot(x + 0.9, 0.6, 1.6, '#24123a'); dot(x + 1.3, 0, 0.6, '#fff'); }
  stroke([[-2.6, hot ? -4.6 : -3.6], [3, hot ? -2.4 : -3.8]], '#1c1030', 1.7); stroke([[10.8, hot ? -4.4 : -4.8], [6, hot ? -2.2 : -3.8]], '#1c1030', 1.7); for (const [x, y] of [[-3, 4], [-1, 5.2], [9.4, 4.2]]) dot(x, y, 0.6, '#6f3d20');
  ctx.save(); ctx.translate(5, 3.4); ctx.rotate(0.2); shape([[-3, -1.1], [3, -1.1], [3, 1.1], [-3, 1.1]], '#ffdcb8', 0.8); ctx.restore();
  if (hot) { shape([[1, 5.8], [8.8, 5], [7.8, 9.4], [2.2, 9.4]], '#3a0f1a', 1); shape([[2, 5.8], [4.2, 5.6], [4, 7], [2.2, 7]], '#fff', 0); } else { shape([[1, 6], [5, 7, 9, 5.2], [7.6, 9, 4.4, 8.8], [2, 8.4, 1, 6]], '#fff', 1); shape([[4.6, 6.8], [6.4, 6.6], [6.2, 8.4], [4.8, 8.6]], '#3a0f1a', 0); }
};
WEAPON.ruckus = function (tot, t, o) {   // the tower bell, on a bedpost
  ctx.save(); ctx.translate(0, 3); if (!o.hit) ctx.rotate(-0.8); shape([[-2, -13], [2, -13], [2, 24], [-2, 24]], '#7a4a2a', 1.3); dot(0, -14, 3, '#b0713e', 1.2); ctx.translate(0, 24); shape([[-5, 0], [5, 0], [9, 6, 10, 16], [14, 22], [-14, 22], [-10, 16, -9, 6]], lit(0, 22, '#ffe9a0', '#d08a12'), 1.8); stroke([[-9.6, 16], [9.6, 16]], '#a86a08', 1.6); stroke([[-5, 5], [-6.4, 13]], '#fff8dc', 2); dot(Math.sin(t * 0.3) * 3, 24, 3.4, '#8a5a14', 1.3); ctx.restore();
};
const heroBackR = heroBack, heroChestR = heroChest;
heroBack = function (c, f, v, t, lean) {   // the bedsheets she climbed down on, still tied round her
  if (c.hero !== 'ruckus') return heroBackR(c, f, v, t, lean); const fl = window.__metal.flat, b = Math.min(1, v.speed / 8), pts = [0, 1, 2, 3].map(i => [-9 - i * (6 + b * 7), -36 + i * (9 - b * 5) + Math.sin(t * 0.16 + i) * 2.4]); stroke(pts, LINE, 10); stroke(pts, fl || '#f4f0ff', 7); for (const [i, k] of [[1, '#ff9ac0'], [2, '#8fd6ff']]) dot(pts[i][0], pts[i][1], 5, fl || k, 1.3);
};
heroChest = function (c, f, t) {
  if (c.hero !== 'ruckus') return heroChestR(c, f, t); const fl = window.__metal.flat, F = q => fl || q, q = Math.sin(t * 0.14) * 1.4 - Math.min(5, Math.abs(f.vx) * 0.5);
  shape([[-8, -12], [-15 + q, 6], [-10 + q, 3], [-8 + q, 11], [-3, 4], [1, 12], [4, 4], [10 + q * 0.5, 10], [11, 3], [16 + q * 0.5, 5], [8, -12]], F('#6a45c0'), 1.6);   // a ball gown, until she shortened it
  shape([[-9, -11], [-13, -28], [-8, -35], [9, -35], [14, -28], [10, -11]], fl || lit(-35, -11, '#9a72ec', '#5a36ac'), 1.7); if (!fl) { stroke([[-4, -33], [5, -26], [-3, -21], [5, -15]], '#ffd24a', 1.6); shape([[-13, -30], [-20, -27], [-17, -20], [-10, -23]], '#b896ff', 1.4); shape([[13, -30], [20, -27], [18, -20], [11, -23]], '#b896ff', 1.4); } shape([[-10, -13], [11, -13], [11, -8], [-10, -8]], F('#5a3520'), 1.4);
  const full = f.meter >= 100, gy = -10; dot(1, gy, 4.6, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.3, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
};
// ---- her power move: here's the bell. Here's me, hitting it ----
POWERS.bell = { step(f, t) {
  f.vx *= 0.8; if (t < 18) f.vy = Math.min(f.vy, 0.5); const o = Game.nearest(f), m = Game.floor();
  if (t === 1) f.tx = clamp(o ? o.x : f.x, m.x - m.w / 2 + 20, m.x + m.w / 2 - 20); if (t < 16) { if (o) f.tx = lerp(f.tx, clamp(o.x + o.vx * 8, m.x - m.w / 2 + 20, m.x + m.w / 2 - 20), 0.3); fx.aim = { x: f.tx, k: t / 16 }; return false; }
  if (t === 16) { fx.aim = null; f.bell = { k: 'bell', by: f, x: f.tx, y: m.y - 640, h: m.y, t: 0, hit: new Set(), ring: 0 }; shots.push(f.bell); Sound.dodge(); }
  if ([42, 54, 66].includes(t)) { const last = t === 66, b = f.bell; b.ring = 14; Sound.boom(); Sound.power(); Game.shake(last ? 22 : 11); Game.pop(b.x, b.h - 210, last ? 'BONNNG!!' : 'BONG!', '#ffd24a', last); Game.area(f, b.x, b.h - 60, last ? 260 : 190, last ? 14 : 5, last ? 9 : 1.5, last ? 0.085 : 0, last ? 60 : 85); fx.push({ k: 'halo', x: b.x, y: b.h - 70, c: '#ffd24a', t: 0, life: 18 }); if (last) Game.blast(b.x, b.h - 60, 230, '#ffd24a'); }
  return t > 80; } };
SHOT.bell = s => { if (s.ring > 0) s.ring--; if (s.y < s.h) { s.y = Math.min(s.h, s.y + 36); if (s.y >= s.h) { Game.shake(18); Sound.boom(); Game.area(s.by, s.x, s.h - 60, 96, 9, 2, 0, 85); } } return s.t < 74; };
SHOTART.bell = (s, t) => { ctx.translate(s.x, s.y); ctx.rotate(Math.sin(t * 1.4) * (s.ring || 0) * 0.012); ctx.globalAlpha = Math.min(1, (74 - s.t) / 10 + 0.1); shape([[-26, -150], [26, -150], [64, -124, 68, -44], [96, 0], [-96, 0], [-68, -44, -64, -124]], lit(-150, 0, '#fff0b8', '#c98210'), 7, '#2a1408'); stroke([[-70, -40], [70, -40]], '#9a5e08', 6); stroke([[-40, -118], [-48, -62]], '#fffbe6', 9); dot(0, -160, 14, '#c98210', 6); };
