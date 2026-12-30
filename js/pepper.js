// =========================================================
// PEPPER.JS - Pepper Flint, the eighth fighter to unlock. The small cook somebody drew in the corner of every recipe.
// She has been stirring one pot for eleven years.
// =========================================================
FIGHTERS.push({ id: 'pepper', name: 'PEPPER FLINT', hero: 'pepper', head: 'pepper', color: '#ff6a3a', accent: '#ffd24a', weight: 1.05, speed: 1.14, pow: 1.2, jump: 1.08, metal: ['#4a4658', '#2a2636', '#14111c'], needs: 'cook', where: 'The Cookbook',
  move: 'orderup', l1: 'ORDER', l2: 'UP!!', bg: ['#4a1c1a', '#ffb52e'], boom: 'SIZZLE!!', say: 'Hot pan! Behind you! MOVE!', tip: 'A very stressed cook. Flips everybody into the air, then drops the big pan on them.' });
LOOK.pepper = 1;
LIMB.pepper = ['#2f2b3c', '#c98a5e', '#c98a5e', '#4a5a78', '#4a5a78', '#e0412f'];
const PK = '#1e1018';
HEADS.pepper = function (t, v) {   // a ginger bun that is mostly escaping, a blue bandana, freckles, a plaster on her nose
  const sw = Math.sin(t * 0.1) * 1.3 - Math.min(6, (v.speed || 0) * 0.7), hot = MOOD === 'shout' || MOOD === 'fierce', H = '#d8501e', H2 = '#ff8a3a';
  ctx.save(); ctx.translate(-8 + sw * 0.4, -11); for (const [x, y, r] of [[-3, -2, 5.6], [2, -5, 5], [-5, 3, 4]]) dot(x, y, r, H, 1.5); stroke([[-4, -5], [0, -8, 4, -6]], H2, 1.3); stroke([[-5, 0], [-9 + sw, -4, -11 + sw, -1]], H, 1.5); stroke([[1, -9], [3 + sw * 0.5, -13, 6 + sw * 0.5, -12]], H, 1.5); ctx.restore();
  shape([[-8.6, 2], [-9.4, -8, 1, -9.8], [11, -9.4, 10.8, 0], [10, 6.4, 4, 9.8], [-5, 9, -8.6, 2]], lit(-10, 10, '#dba070', '#a8683e'), 1.6, PK); dot(-6.4, 1.6, 2.2, '#c98a5e', 1.2);
  shape([[-9, 0], [-12 + sw * 0.3, 3, -10 + sw * 0.6, 9], [-8, 7, -5.4, 4], [-6, 0, -5, -4]], H, 1.3, PK);
  shape([[-10.4, -2.4], [-10.6, -11, 1, -11.8], [11.4, -11.4, 11.6, -4.6], [4, -7, -10.4, -2.4]], '#2f7fc4', 1.5, PK); for (const [x, y] of [[-6, -7], [-1, -9.6], [4, -8.4], [8.4, -7.6]]) dot(x, y, 0.9, '#fff'); shape([[-10, -4], [-16 + sw, -7], [-14 + sw, -1.6]], '#2f7fc4', 1.2, PK); shape([[-10, -3], [-15 + sw, 0], [-11 + sw, 3]], '#256aa8', 1.2, PK);
  shape([[2, -7.4], [4, -11, 7.6, -10], [7, -7, 5, -6.4]], H2, 1.1, PK);
  for (const x of [1, 7.4]) { if (MOOD === 'wink' && x < 2) { stroke([[-1.4, 0.4], [1, 2, 3.2, 0.4]], PK, 1.5); continue; } dot(x, 0.2, 3, '#fff', 1); dot(x + 0.7, 0.4, 1.7, '#3f8a4a'); dot(x + 0.7, 0.4, 0.8, PK); dot(x + 1.1, -0.3, 0.5, '#fff'); } stroke([[-2, hot ? -4.6 : -3.8], [3, hot ? -2.6 : -3.8]], '#8a2f10', 1.7); stroke([[10.6, hot ? -4.6 : -3.8], [6, hot ? -2.6 : -3.6]], '#8a2f10', 1.7);
  ctx.save(); ctx.translate(4.8, 3.2); ctx.rotate(0.14); rr(-2.8, -1.2, 5.6, 2.4, 1); ctx.fillStyle = '#ffe2c0'; ctx.fill(); ctx.strokeStyle = PK; ctx.lineWidth = 0.7; ctx.stroke(); ctx.restore(); for (const [x, y] of [[-2, 3.4], [-0.6, 4.6], [-3.4, 4.8], [9, 3.6], [8.2, 5]]) dot(x, y, 0.5, '#8a4a24');
  if (hot) { shape([[1, 5.8], [8, 5.4], [7, 9], [2.4, 9]], '#4a1118', 1, PK); ctx.fillStyle = '#fff'; ctx.fillRect(2.4, 5.8, 5, 1.1); } else stroke([[1.6, 7], [4.6, 8, 7.6, 6.2]], PK, 1.4);
};
WEAPON.pepper = function (tot, t, o) {   // a frying pan. There is an egg in it. The egg is fine
  ctx.save(); ctx.translate(0, 3); if (!o.hit) ctx.rotate(-0.75); shape([[-2.2, -8], [2.2, -8], [2.6, 17], [-2.6, 17]], '#8a4a2a', 1.3, PK); dot(0, -5, 0.9, PK); dot(0, 28, 12.4, '#3a3a48', 1.7); dot(0, 28, 9.6, '#565668'); shape([[-6, 26], [-5, 21, 1, 21.6], [7, 22, 6.4, 28], [6, 34, 0, 33], [-7, 33, -6, 26]], '#fff', 0.8, PK); dot(0.4, 27.4, 2.9, '#ffc21f', 0.7); dot(-0.4, 26.4, 0.8, '#fff'); ctx.restore();
};
const heroBackPe = heroBack, heroChestPe = heroChest;
heroBack = function (c, f, v, t, lean) {   // the apron strings
  if (c.hero !== 'pepper') return heroBackPe(c, f, v, t, lean); const b = Math.min(1, v.speed / 8), w = Math.sin(t * 0.16) * 4; for (const y of [0, 7]) stroke([[-9, -38], [-20 - b * 12, -38 + y + w, -26 - b * 16, -28 + y * 1.6 + w - b * 12]], window.__metal.flat || (y ? '#e0a01a' : '#ffc83a'), 3.4);
};
heroChest = function (c, f, t) {
  if (c.hero !== 'pepper') return heroChestPe(c, f, t); const fl = window.__metal.flat, F = q => fl || q, w = Math.sin(t * 0.13) * 1.3;
  shape([[-11, 1], [-14, -28], [-8, -35], [9, -35], [14, -28], [11, 1]], fl || lit(-35, 0, '#46415a', '#262232'), 1.7, PK); for (const y of [-29, -21]) dot(-7.6, y, 1.2, F('#ffd24a')); stroke([[-5, -35], [1, -29, 8, -35]], F('#e0412f'), 3);
  shape([[-6, -26], [11, -26], [13, -13], [13.6 + w, 9], [2, 12, -10 + w, 9], [-10, -13]], fl || lit(-26, 10, '#ffd45a', '#e8a020'), 1.5, PK); stroke([[-6, -26], [-7, -34]], F('#ffc83a'), 2); stroke([[10, -26], [9, -34]], F('#ffc83a'), 2);
  if (!fl) { shape([[-3, -8], [9, -8], [8, 2], [-2, 2]], '#e08a1a', 1, PK); stroke([[6, -8], [7, -15]], '#d8dce4', 1.7); dot(7, -16, 1.8, '#d8dce4', 0.8); dot(-1, 5, 1.8, '#c0502a'); dot(9, -18, 1.4, '#c0502a'); }
  const full = f.meter >= 100, gy = -19; dot(1, gy, 4.4, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.2, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
};
// ---- her power move: flip, flip, flip, and then the big pan ----
POWERS.orderup = { step(f, t) {
  f.vx *= 0.8; const F = Game.foes(f).filter(o => !(o.dead > 0) && Math.hypot(o.x - f.x, o.y - f.y) < 900); if (t === 1) Sound.power();
  const put = (o, big) => { const m = G.multi || G.story ? null : Game.floor(); shots.push({ k: 'pan', by: f, x: clamp(o.x + o.vx * 6, f.x - 900, f.x + 900), y: big ? o.y : o.ground ? o.y : m ? Math.min(m.y, o.y + 60) : o.y + 50, big: !!big, t: 0, d: o.x < f.x ? -1 : 1, hit: new Set() }); };
  if ([12, 28, 44].includes(t)) F.slice(0, 5).forEach(o => put(o)); if (t === 66) { Game.pop(f.x, f.y - 160, 'SERVED!', '#ffd24a', true); F.slice(0, 5).forEach(o => put(o, true)); } return t > 106; } };
SHOT.pan = s => {
  if (s.big) { if (s.t === 24) { Sound.boom(); Game.shake(18); Game.spark(s.x, s.y - 20, '#ffb52e', 22, 11); } if (s.t >= 24 && s.t < 30) for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 92 + 14 * (o.size || 1) && o.y > s.y - 230 && o.y < s.y + 90) { s.hit.add(o); Game.hit(s.by, o, 17, 10.5, 0.1, 54, s.d); } return s.t < 44; }
  if (s.t === 12) { Sound.swing(); Game.spark(s.x, s.y - 10, '#ff8a2e', 9, 8); } if (s.t >= 12 && s.t < 20) for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 54 + 14 * (o.size || 1) && o.y > s.y - 170 && o.y < s.y + 60) { s.hit.add(o); Game.hit(s.by, o, 5, 3.4, 0, 88, s.d); } return s.t < 28;
};
SHOTART.pan = (s, t) => {
  const R = s.big ? 2.7 : 1.5, k = s.big ? clamp(s.t / 24, 0, 1) : 0, a = Math.min(1, ((s.big ? 44 : 28) - s.t) / 8); ctx.save(); ctx.globalAlpha = a; ctx.translate(s.x, s.big ? s.y - 14 - 460 * (1 - k * k) : s.y - 4); if (s.big) { ctx.scale(1, 0.9); } else ctx.rotate(-Math.sin(clamp((s.t - 6) / 12, 0, 1) * 3.14) * 0.9 * s.d); ctx.scale(R * s.d, R);
  shape([[-24, -4], [-62, -10], [-62, -3], [-24, 3]], '#8a4a2a', 3, PK); shape([[-27, -9], [27, -9], [21, 6], [-21, 6]], '#3a3a48', 3.4, PK); stroke([[-25, -9], [25, -9]], '#7a7a90', 2.4); ctx.restore(); ctx.globalAlpha = 1;
  if (!s.big && s.t > 9 && s.t < 24) { const q = (s.t - 9) / 15; for (let i = 0; i < 5; i++) dot(s.x + (i - 2) * 16, s.y - 20 - Math.sin(q * 3.14) * (90 + seeded(i) * 60), 6, ['#ff8a2e', '#7ac04a', '#ff5a4a', '#fff', '#ffd24a'][i], 2); }
  if (s.big && s.t > 24) { const q = (s.t - 24) / 20; ctx.globalAlpha = 1 - q; ctx.beginPath(); ctx.ellipse(s.x, s.y, 60 + q * 120, 12 + q * 16, 0, 0, 7); ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 7; ctx.stroke(); ctx.globalAlpha = 1; }
};
