// =========================================================
// PATCH.JS - Patch, the second fighter to unlock: a robot built out of everybody else's thrown-away parts.
// =========================================================
FIGHTERS.push({ id: 'patch', name: 'PATCH', head: 'patch', color: '#ff9d3c', accent: '#7fe3ff', weight: 1.06, speed: 1.02, pow: 1.02, jump: 1.04, metal: ['#d8c7a8', '#8f7f68', '#3a3128'], needs: 'robots', where: 'Blueprint City',
  move: 'borrow', l1: 'FINDERS', l2: 'KEEPERS!!', bg: ['#4a2a10', '#ffb45c'], boom: 'CLANK!!', say: 'Somebody threw this out. Can you believe it?', tip: 'Made of spare parts. Borrows a different power move every time.' });
LOOK.patch = 2;
HEADS.patch = function (t, v) {   // half an old TV, half a bucket. One big eye, one small. A coat hanger for an aerial
  const sw = Math.sin(t * 0.14) * 1.6 - Math.min(5, (v.speed || 0) * 0.6), fl = window.__metal && window.__metal.flat, F = q => fl || q, hot = MOOD === 'fierce' || MOOD === 'shout';
  stroke([[-4, -11], [-6 + sw * 0.6, -18], [-11 + sw, -21]], LINE, 3); stroke([[-4, -11], [-6 + sw * 0.6, -18], [-11 + sw, -21]], F('#b9c4d2'), 1.4); stroke([[-6 + sw * 0.6, -18], [1 + sw, -22]], LINE, 3); stroke([[-6 + sw * 0.6, -18], [1 + sw, -22]], F('#b9c4d2'), 1.4); dot(-11 + sw, -21, 2.2, F('#ff4a5e'), 1);
  shape([[-11, 8], [-12, -9], [1, -12], [2, 10]], F('#8fae4a'), 1.7); shape([[1, -12], [12, -9.4], [12.4, 7], [2, 10]], F('#d9763c'), 1.7);   // two different heads bolted together
  if (!fl) { ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-9.4, -7.6, 3, 12); for (let y = -9; y < 9; y += 4) stroke([[-0.6, y], [3.4, y + 1.6]], '#fff4d6', 1.3); }
  shape([[-8.6, 1.6], [-2.6, 0.8], [-2, 6.6], [-8, 7.2]], F('#4a7fd0'), 1); if (!fl) for (const [a, b] of [[-9.4, 3], [-9, 6], [-1.6, 2.6], [-1.4, 5.4]]) stroke([[a - 1, b], [a + 1.2, b]], '#fff', 0.9);   // cloth patch
  dot(-3.4, -4, 5, F('#e8f6ff'), 1.6); if (MOOD === 'wink') { ctx.fillStyle = F('#8fae4a'); ctx.beginPath(); ctx.arc(-3.4, -4, 4.4, 3.14, 6.28); ctx.fill(); } dot(-2.2, -3.6, 2.4, '#15131a'); dot(-1.5, -4.6, 0.8, '#fff'); dot(7.6, -3.4, 3, F('#ffe08a'), 1.5); dot(8.2, -3.2, 1.3, '#15131a');
  if (hot) { stroke([[-8, -9.6], [-0.6, -7.4]], LINE, 1.7); stroke([[11, -8], [5.4, -6.4]], LINE, 1.7); }
  if (MOOD === 'shout') shape([[3.4, 3], [11, 2.4], [10.4, 7], [4, 7.4]], '#2a1206', 1); else stroke([[3.6, 4.4], [5.2, 5.8], [7, 4.4], [8.8, 5.6], [10.6, 3.8]], '#2a1206', 1.4);
};
// every arm and leg came off a different robot
const limbP = limb, PARTS = { arm0: ['hound', '#00e5ff'], arm1: ['beanie', '#ffd740'], leg0: ['cube', '#ffd740'], leg1: ['visor', '#ff4081'] };
limb = function (c, x, y, a1, a2, wr, u, l, w, fill, col, isLeg, armId, time, legId, o = {}) {
  if (c.id !== 'patch') return limbP(c, x, y, a1, a2, wr, u, l, w, fill, col, isLeg, armId, time, legId, o);
  const [id, k] = PARTS[(isLeg ? 'leg' : 'arm') + (x > 0 ? 1 : 0)], m = byId(id).metal, M = window.__metal; if (!M.flat) window.__metal = { light: m[0], base: m[1], dark: m[2] }; limbP(c, x, y, a1, a2, wr, u, l, w * (x > 0 ? 1.12 : 0.92), fill, k, isLeg, armId, time, legId, o); window.__metal = M;
};
POWERS.borrow = { step(f, t) {
  if (!f.pow.as) { const all = ['rush', 'beam', 'slam', 'vortex', 'howl', 'rain', 'spikes', 'orbital', 'ink', 'lava', 'knives', 'spear', 'strings', 'timeout', 'feathers', 'bell', 'powder', 'storm', 'mirror', 'redraw', 'orderup'].filter(q => q !== f.lastAs); f.pow.as = f.lastAs = pick(all); const o = FIGHTERS.find(c => c.move === f.pow.as); Game.pop(f.x, f.y - 160, 'BORROWED: ' + o.name, o.color === '#ffffff' ? '#e8b93a' : o.color); }
  return POWERS[f.pow.as].step(f, t);
} };
