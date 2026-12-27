// =========================================================
// RIPPLE.JS - Ripple, the sixth fighter to unlock. Moonfeather's reflection: everything she never said out loud.
// She has been upside down for years, so her hair still falls the wrong way.
// =========================================================
FIGHTERS.push({ id: 'ripple', name: 'RIPPLE', hero: 'ripple', head: 'ripple', color: '#5ff0e0', accent: '#ff7ac8', weight: 1.02, speed: 1.13, pow: 1.12, jump: 1.14, metal: ['#4a7fd8', '#2a3f9a', '#101a4a'], needs: 'lake', where: 'Moonlit Lake',
  move: 'mirror', l1: 'YOUR OWN', l2: 'WORST ENEMY!!', bg: ['#0e1440', '#5ff0e0'], boom: 'SPLASH!!', say: 'Say hi to yourself.', tip: "Moonfeather's reflection. Calls up yours, and yours is not happy." });
LOOK.ripple = 1;
LIMB.ripple = ['#1f2f7a', '#7fd8ea', '#a8f0f4', '#18235e', '#1f2f7a', '#5ff0e0'];
HEADS.ripple = function (t, v) {   // hair that falls up, a crescent the wrong way round, two different eyes
  const N = '#0e1644', sw = Math.sin(t * 0.07) * 2 - Math.min(8, (v.speed || 0) * 0.8), hot = MOOD === 'shout' || MOOD === 'fierce';
  for (const [x, h, k] of [[-9, 21, '#1b2a78'], [-3, 28, '#24389a'], [4, 25, '#1b2a78'], [9, 18, '#24389a']]) shape([[x - 5, -5], [x - 6 + sw * 0.4, -h * 0.6, x + sw, -h], [x + 5 + sw * 0.5, -h * 0.55, x + 5, -5]], k, 1.4, N);
  dot(-3 + sw * 0.9, -30 - Math.sin(t * 0.1) * 2, 2, '#a8f0f4', 0.8, N); dot(6 + sw, -29 + Math.sin(t * 0.13) * 2, 1.5, '#a8f0f4', 0.8, N);
  shape([[-8, 2], [-9, -9, 1, -9.6], [11, -9.4, 10.6, 0], [10, 6, 4.4, 9.6], [-4, 9, -8, 2]], lit(-10, 10, '#c4f8f8', '#6cc6de'), 1.6, N);
  shape([[-9.6, 4], [-12, -11, 1, -11.4], [10, -11.6, 11, -4], [6, -7, 1, -5.6], [-4, -5, -5.6, 1], [-7, 4, -9.6, 4]], '#24389a', 1.4, N); stroke([[-7, -6], [-2, -9.4, 5, -8.6]], '#5a7af0', 1.5);
  ctx.save(); ctx.translate(4.6, -9); ctx.rotate(2.6); ctx.beginPath(); ctx.arc(0, 0, 4.4, 0.5, 4.2); ctx.arc(1.9, -1.1, 3.2, 4, 0.9, true); ctx.closePath(); ctx.fillStyle = '#ff7ac8'; ctx.fill(); ctx.strokeStyle = N; ctx.lineWidth = 0.9; ctx.stroke(); ctx.restore();
  [[0.9, '#ff4fae'], [7.4, '#ffd24a']].forEach(([x, k], i) => { if (MOOD === 'wink' && !i) return stroke([[-1.4, 0.4], [0.8, 2, 3, 0.4]], N, 1.5); dot(x, 0.6, 3.1, '#fff', 1, N); dot(x + 0.6, 0.8, 1.8, k); dot(x + 0.6, 0.8, 0.8, N); dot(x + 1.1, 0, 0.6, '#fff'); stroke([[x - 3, i ? -2.8 : hot ? -4 : -3], [x + 3, i && hot ? -4 : -2.4]], N, 1.6); });
  if (hot) shape([[2.4, 4.8], [7.4, 4.6], [6.4, 8.4], [3.6, 8.2]], '#1a1040', 1, N); else stroke([[2.6, 6], [5, 7.2, 7.8, 4.8]], N, 1.4);
};
WEAPON.ripple = function (tot, t, o) {   // a piece of the lake, with an edge on it
  ctx.save(); ctx.translate(0, 3); if (!o.hit) ctx.rotate(-0.6); shape([[-3, -4], [3, -4], [3, 5], [-3, 5]], '#ff7ac8', 1.2, '#0e1644'); shape([[-5, 5], [5, 5], [7, 20], [1, 38], [-5, 22]], lit(5, 38, '#eaffff', '#5ff0e0'), 1.5, '#0e1644'); stroke([[-1.4, 9], [0.6, 26]], '#fff', 1.8); ctx.restore();
};
const heroBackRp = heroBack, heroChestRp = heroChest;
heroBack = function (c, f, v, t, lean) {   // two ribbons of water
  if (c.hero !== 'ripple') return heroBackRp(c, f, v, t, lean); const fl = window.__metal.flat, b = Math.min(1, v.speed / 8); for (const [y, k, q] of [[-58, '#5ff0e0', 0], [-50, '#4a7fd8', 1.4]]) { const w = Math.sin(t * 0.13 + q) * 5; shape([[-4, y - 5], [-20 - b * 10, y - 16 + w, -34 - b * 16, y - 24 + w * 1.6], [-22 - b * 8, y - 4 + w, -4, y + 5]], fl || k, 1.4, '#0e1644'); }
};
heroChest = function (c, f, t) {
  if (c.hero !== 'ripple') return heroChestRp(c, f, t); const fl = window.__metal.flat, F = q => fl || q, N = '#0e1644', w = Math.sin(t * 0.14) * 1.6 - Math.min(5, Math.abs(f.vx) * 0.5);
  shape([[-8, -14], [-13, -2, -15 + w, 10], [-9, 6, -5, 11], [0, 5, 4, 11], [9, 5, 14 + w * 0.6, 9], [12, -3, 8, -14]], fl || lit(-14, 10, '#3a5ac8', '#5ff0e0'), 1.5, N); shape([[-8, -12], [-11, -28], [-6, -35], [8, -35], [12, -28], [9, -12]], fl || lit(-35, -12, '#2a3f9a', '#1b2a78'), 1.6, N);
  if (!fl) { stroke([[-10, -28], [1, -20, 11, -29]], '#5ff0e0', 1.8); for (const [x, y, r] of [[-5, -18, 0.9], [4, -15, 1.1], [7, -20, 0.8], [-2, -30, 0.9]]) dot(x, y, r, '#fff'); } shape([[-10, -14], [10, -14], [10, -9], [-10, -9]], F('#ff7ac8'), 1.2, N);
  const full = f.meter >= 100, gy = -11.5; dot(1, gy, 4.4, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.2, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
};
// ---- her power move: a puddle opens under everybody, and what comes out of it is them ----
POWERS.mirror = { step(f, t) {
  f.vx *= 0.82; f.vy = Math.min(f.vy, 0.6) * 0.7; const F = Game.foes(f).filter(o => !(o.dead > 0) && Math.hypot(o.x - f.x, o.y - f.y) < 900); if (t === 1) Sound.power();
  const call = (o, big) => { const m = G.multi || G.story ? null : Game.floor(); shots.push({ k: 'twin', by: f, x: clamp(o.x + o.vx * 7, f.x - 900, f.x + 900), y: o.ground ? o.y : m ? Math.min(m.y, o.y + 60) : o.y + 60, c: o.en || o.c.mine ? 'ripple' : o.c.id, d: o.x < f.x ? 1 : -1, big: !!big, t: 0, hit: new Set() }); };
  if ([14, 32, 50].includes(t)) F.slice(0, 5).forEach(o => call(o)); if (t === 72) { Game.pop(f.x, f.y - 160, 'SAY HI!', '#5ff0e0', true); F.slice(0, 5).forEach(o => call(o, true)); } return t > 108; } };
SHOT.twin = s => { if (s.t === 20) { Sound.boom(); Game.spark(s.x, s.y, '#a8f0f4', s.big ? 18 : 8, 9); if (s.big) Game.shake(16); } if (s.t >= 20 && s.t < 29) for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < (s.big ? 66 : 50) + 14 * (o.size || 1) && o.y < s.y + 60 && o.y > s.y - 240) { s.hit.add(o); Game.hit(s.by, o, s.big ? 15 : 5, s.big ? 9.5 : 1.8, s.big ? 0.086 : 0, s.big ? 74 : 86, s.d); } return s.t < 40; };
SHOTART.twin = (s, t) => {   // the pool, then a dark blue copy of you, fist first
  const a = Math.min(1, s.t / 10, (40 - s.t) / 8), k = clamp((s.t - 15) / 9, 0, 1), R = s.big ? 1.25 : 1; ctx.globalAlpha = a; ctx.beginPath(); ctx.ellipse(s.x, s.y + 2, 54 * R, 11, 0, 0, 7); ctx.fillStyle = '#16245e'; ctx.fill(); ctx.strokeStyle = '#5ff0e0'; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.ellipse(s.x, s.y + 2, 54 * R * ((s.t % 14) / 14), 11 * ((s.t % 14) / 14), 0, 0, 7); ctx.lineWidth = 2; ctx.stroke();
  if (k > 0) { ctx.save(); ctx.beginPath(); ctx.rect(s.x - 200, s.y - 420, 400, 424); ctx.clip(); const keep = window.__metal, c = byId(s.c) || byId('ripple'), y = s.y + 110 * (1 - k) - (s.big ? 30 : 0) * k; glow(s.x, y - 60, 100 * R, 'rgba(95,240,224,.5)'); drawFighter(dummy(c, { x: s.x, y, size: R, face: s.d, ground: null, vy: -9, meter: 0, slot: 1, scene: true, atk: { k: 'rise', d: ATK.rise, t: ATK.rise.st + 1, hit: new Set() } }), t); ctx.restore(); ctx.globalAlpha = a * 0.42; ctx.fillStyle = '#1c50c8'; ctx.beginPath(); ctx.ellipse(s.x, y - 58, 40 * R, 66 * R, 0, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; };
