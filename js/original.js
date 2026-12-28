// =========================================================
// ORIGINAL.JS - The Original: the First Draft, finished at last. The player picks his colors at the end of the story (Draft.pick, js/edge.js).
// =========================================================
const Draft = {   // his colors. net = the host's choice, when you play on somebody else's screen
  net: null, rows: [['Cape', ['#e0342b', '#7a3af0', '#1f9a6a', '#ff8a2e', '#ff6fb5', '#23263a']], ['Suit', ['#2f6fe0', '#e8b93a', '#c43a4a', '#3ac0b0', '#5a4a9a', '#f4f1e8']], ['Hair', ['#4a2f22', '#15131a', '#e8a83a', '#d8502e', '#b8c4d8', '#4ac8e8']]],
  now: () => Draft.net || (typeof SAVE !== 'undefined' && SAVE.draft) || ['#e0342b', '#2f6fe0', '#4a2f22']
};
FIGHTERS.push({ id: 'original', name: 'THE ORIGINAL', hero: 'original', head: 'original', color: '#ffd24a', accent: '#ffffff', weight: 1.05, speed: 1.1, pow: 1.13, jump: 1.08, metal: ['#fff8e4', '#e8d8b0', '#8a7448'], needs: 'edge', where: 'The Edge of the Page',
  move: 'redraw', l1: 'SECOND', l2: 'DRAFT!!', bg: ['#1a1430', '#ffd24a'], boom: 'SCRATCH!!', say: 'I have FEET. Watch this.', tip: 'The first one ever drawn. Finally finished. Fights with the pencil that did it.' });
LOOK.original = 2;
Object.defineProperty(LIMB, 'original', { get() { const d = Draft.now(); return [d[1], d[1], '#fff4dc', d[1], d[1], d[0]]; } });
HEADS.original = function (t, v) {   // paper skin, a proper mask, a quiff, and two whole eyes
  const [cape, suit, hair] = Draft.now(), K = '#1a1420', sw = Math.min(4, (v.speed || 0) * 0.5), hot = MOOD === 'shout' || MOOD === 'fierce';
  shape([[-9, 2], [-9.4, -9, 1, -10], [11.4, -9.6, 11, 0], [10.4, 7, 4, 10], [-6, 9.4, -9, 2]], lit(-10, 10, '#fffaf0', '#ecd9b4'), 1.7, K); dot(-7.6, 1.4, 2.4, '#f4e6c8', 1.2, K);
  shape([[-10.4, 1], [-13, -11, -3, -13.6], [-1 - sw, -20, 9 - sw, -19], [16 - sw, -18, 13, -11], [11, -7.6, 5, -8], [-1, -8.6, -5, -5], [-6.6, -2, -10.4, 1]], hair, 1.7, K); stroke([[0, -13.4], [5 - sw * 0.5, -17, 10 - sw, -15.6]], 'rgba(255,255,255,.55)', 1.8);
  shape([[-6.6, -4], [4, -5.4, 12, -4], [13, 0, 10.6, 3.4], [7, 4.4, 4.6, 1.8], [2, 4.6, -2.4, 3.6], [-6.4, 1.6, -6.6, -4]], cape, 1.4, K); for (const x of [0.6, 8]) { if (MOOD === 'wink' && x < 1) { stroke([[-1.6, 0], [0.6, 1.6, 2.8, 0]], K, 1.5); continue; } dot(x, -0.4, 2.8, '#fff', 1, K); dot(x + 0.7, -0.2, 1.4, K); dot(x + 1.1, -0.8, 0.5, '#fff'); }
  if (hot) shape([[2, 5.4], [8.6, 5], [7.2, 9], [3.4, 9]], '#5a1024', 1.2, K); else stroke([[2, 6.2], [5, 8.4, 8.8, 5.4]], K, 1.5);
};
WEAPON.original = function (tot, t, o) {   // the pencil
  ctx.save(); ctx.translate(0, 3); if (!o.hit) ctx.rotate(-0.7); const K = '#1a1420'; shape([[-3.6, -13], [3.6, -13], [3.6, -8], [-3.6, -8]], '#ff9ab8', 1.3, K); shape([[-3.8, -8], [3.8, -8], [3.8, -4.6], [-3.8, -4.6]], '#c9d2dc', 1.2, K); shape([[-3.6, -4.6], [3.6, -4.6], [3.6, 30], [-3.6, 30]], '#ffc83a', 1.4, K); stroke([[-0.6, -3], [-0.6, 29]], '#e89a1a', 1.4); shape([[-3.6, 30], [3.6, 30], [0, 41]], '#f4e0b8', 1.3, K); shape([[-1.3, 37], [1.3, 37], [0, 41]], K, 0.6, K); ctx.restore();
};
const heroBackO = heroBack, heroChestO = heroChest;
heroBack = function (c, f, v, t, lean) {
  if (c.hero !== 'original') return heroBackO(c, f, v, t, lean); const fl = window.__metal.flat, sp = Math.min(1, v.speed / 8), b = 8 + sp * 26 + (v.air ? 9 : 0), w = Math.sin(t * 0.17) * (2.4 + sp * 4), cape = Draft.now()[0];
  shape([[-2, -69], [-16 - b * 0.5, -50, -20 - b + w, -14 - sp * 14], [-13 - b * 0.7, -10 - sp * 10], [-9 - b * 0.5 - w * 0.4, -15 - sp * 8], [-3 - b * 0.2, -12 - sp * 5], [5, -34], [7, -67]], fl || cape, 1.7); if (!fl) stroke([[-6, -60], [-14 - b * 0.5, -42, -15 - b * 0.8 + w, -20 - sp * 12]], 'rgba(255,255,255,.35)', 2.4);
};
heroChest = function (c, f, t) {
  if (c.hero !== 'original') return heroChestO(c, f, t); const fl = window.__metal.flat, F = q => fl || q, [cape, suit] = Draft.now(), K = '#1a1420';
  shape([[-12, 2], [-16, -27], [-10, -36], [11, -36], [17, -27], [12, 2]], F(suit), 1.7, K); shape([[-10, -36], [11, -36], [13, -30], [2, -26], [-12, -30]], F(cape), 1.4, K); shape([[-12, -3], [12, -3], [12, 2], [-12, 2]], F('#ffd24a'), 1.3, K);
  const full = f.meter >= 100, gy = -15.5; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -1.57 + i * 0.628, r = i % 2 ? 4 : 8.4; ctx.lineTo(1 + Math.cos(a) * r, gy + Math.sin(a) * r); } ctx.closePath(); ctx.fillStyle = F('#fff8e0'); ctx.fill(); ctx.strokeStyle = K; ctx.lineWidth = 1.3; ctx.stroke(); dot(1, gy, 4, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : '#ffb52e'); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
};
// ---- his power move: a pencil the size of a tree draws one line, and the line goes off ----
POWERS.redraw = { step(f, t) { f.vx *= 0.8; f.vy = Math.min(f.vy, 0.5) * 0.6; if (t === 1) { const o = Game.nearest(f), y = f.ground ? f.y : o && o.ground ? o.y : f.y + 20; Sound.power(); shots.push({ k: 'quill', by: f, x: f.x, y, d: f.face, t: 0, hit: new Set() }); } if (t === 74) Game.pop(f.x, f.y - 160, 'TA-DA!', '#ffd24a', true); return t > 104; } };
SHOT.quill = s => {
  const u = clamp(s.t / 64, 0, 1), px = s.x + s.d * (-430 + 860 * u), near = (o, r) => Math.abs(o.x - px) < r && Math.abs(o.y - s.y) < 210; if (s.t < 64) { if (s.t % 9 === 0) Sound.swing(); for (const o of Game.foes(s.by)) if (near(o, 58) && !s.hit.has(o)) { s.hit.add(o); Game.hit(s.by, o, 9, 2.4, 0, 84, s.d); } }
  if (s.t === 76) { Sound.boom(); Game.shake(22); for (const o of Game.foes(s.by)) if (Math.abs(o.x - s.x) < 450 && o.y > s.y - 260 && o.y < s.y + 60) Game.hit(s.by, o, 15, 9, 0.086, 68, Math.sign(o.x - s.x) || s.d); for (let i = 0; i < 9; i++) Game.spark(s.x - 400 + i * 100, s.y - 20, ['#ffd24a', '#ff7ac8', '#5ff0e0'][i % 3], 7, 10); } return s.t < 96; };
SHOTART.quill = (s, t) => {
  const u = clamp(s.t / 64, 0, 1), k = clamp((s.t - 74) / 20, 0, 1), P = []; for (let i = 0; i <= 60 * u; i++) P.push([s.x + s.d * (-430 + 860 * i / 60), s.y - 14 - Math.abs(Math.sin(i * 0.52)) * (30 + k * 190)]); if (P.length > 1) { ctx.globalAlpha = 1 - k; stroke(P, '#1a1420', 15 + k * 12); stroke(P, k > 0 ? '#fff' : Draft.now()[0], 8 + k * 8); ctx.globalAlpha = 1; }
  if (s.t < 78) { const px = s.x + s.d * (-430 + 860 * u), py = s.y - 14 - Math.abs(Math.sin(60 * u * 0.52)) * 30; ctx.save(); ctx.globalAlpha = s.t < 6 ? s.t / 6 : s.t > 68 ? (78 - s.t) / 10 : 1; ctx.translate(px, py); ctx.rotate(-s.d * 0.4 + Math.sin(s.t * 0.7) * 0.06); const K = '#1a1420'; shape([[0, 0], [-24, -62], [24, -62]], '#f4e0b8', 5, K); shape([[0, 0], [-8, -21], [8, -21]], K, 0); shape([[-24, -62], [24, -62], [24, -330], [-24, -330]], '#ffc83a', 5, K); for (const x of [-8, 8]) stroke([[x, -64], [x, -328]], '#e89a1a', 4); shape([[-24, -330], [24, -330], [24, -356], [-24, -356]], '#c9d2dc', 5, K); shape([[-24, -356], [24, -356], [22, -396], [-22, -396]], '#ff9ab8', 5, K); ctx.restore(); }
};
