// =========================================================
// BRITTLE.JS - fighters you unlock in story mode, and the first one: Brittle, the candy girl who is totally fine.
// To add another: add her like NEW[0] below with needs = the land you beat to unlock her.
// =========================================================
const Friends = {   // who has joined the crew on this device
  list: (() => { try { const a = JSON.parse(localStorage.getItem('urs-friends')); return Array.isArray(a) ? a : []; } catch (e) { return []; } })(), seen: [],
  has: c => !c.needs || Friends.list.includes(c.id) || Friends.seen.includes(c.id),   // seen = unlocked on the main screen you joined
  add(id) { if (Friends.list.includes(id)) return false; Friends.list.push(id); Friends.keep(); return true; }, keep() { try { localStorage.setItem('urs-friends', JSON.stringify(Friends.list)); } catch (e) {} }, open: () => FIGHTERS.filter(Friends.has)
};
const NEW = [
  { id: 'brittle', name: 'BRITTLE', color: '#ff8fc0', accent: '#ffe08a', weight: 1.04, speed: 1.1, pow: 1.17, jump: 1.1, metal: ['#ffd6e8', '#f06ba8', '#7a1f4a'], needs: 'candy', where: 'Sugarcoat',
    move: 'shatter', l1: 'I AM', l2: 'TOTALLY FINE!!', bg: ['#7a1f4a', '#ff9cc4'], boom: 'CRRRACK!!', say: "I'm fine. I'm fine. I'm FINE!", tip: 'Hard candy girl. Shatters into pieces, then pulls herself together.' }
];
NEW.forEach(h => { h.hero = h.id; h.head = h.id; FIGHTERS.push(h); });
LIMB.brittle = ['#ffb3d4', '#ffd98a', '#ffe9b8', '#ffb3d4', '#fff4f9', '#e2407f'];
const candyFace = '#ffdf9e';
HEADS.brittle = function (t, v) {   // see-through amber candy, taffy ponytail, a smile that never moves, and a crack she covers with a plaster
  const sw = Math.sin(t * 0.09) * 1.6 - Math.min(8, v.speed || 0), sad = MOOD === 'shout', H1 = '#ff7db5', H2 = '#fff1f7';
  ctx.save(); ctx.translate(-8, -8); for (let i = 6; i >= 0; i--) { ctx.beginPath(); ctx.ellipse(-3 - i * 1.4 + sw * i * 0.32, i * 4.3 - 2, 6 - i * 0.45, 3.6, -0.6, 0, 7); ctx.fillStyle = i % 2 ? H2 : H1; ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 1.2; ctx.stroke(); } ctx.restore();   // twisted taffy ponytail
  shape([[-9.4, 1], [-10, -9, 1, -10.6], [11.6, -10, 11.4, 0], [10.6, 7, 3, 10.4], [-7.6, 9, -9.4, 1]], lit(-11, 10, '#fff0c4', '#f2a94e'), 1.7); shape([[-7, -2], [-7.4, -7, -1, -8.6], [-3.6, -4, -4.6, 3]], 'rgba(255,255,255,.55)', 0);
  dot(-3.4, 4.2, 2, 'rgba(255,90,130,.6)'); dot(9.2, 4.2, 1.7, 'rgba(255,90,130,.6)');
  shape([[-10.6, 0], [-12.4, -12, 0, -13.2], [12, -13.4, 12.6, -2.4], [9, -5, 7.4, -8], [3, -4.4, -2.6, -6], [-7, -4, -10.6, 0]], H1, 1.6); stroke([[-7, -7], [-1, -11.4, 6, -10.8]], '#ffd0e4', 1.4);
  shape([[-5, -12], [-12, -17], [-11, -9.6]], '#ffe14d', 1.2); shape([[-5, -12], [1, -18], [2.4, -11.4]], '#ffe14d', 1.2); dot(-4.8, -12, 2.2, '#ff4f8f', 1.1);   // wrapper bow
  for (const [x, r] of [[0.4, 3], [7.4, 2.7]]) { if (MOOD === 'wink' && x < 1) { stroke([[-2, 0], [0.4, 2, 3, 0]], '#5a1636', 1.6); continue; } ctx.beginPath(); ctx.ellipse(x, 0, r * 0.86, r * 1.15, 0, 0, 7); ctx.fillStyle = '#5a1636'; ctx.fill(); dot(x + 0.8, -1.2, 1, '#fff'); dot(x - 0.6, 1.4, 0.6, '#ff9cc4'); stroke([[x - r, -3], [x, -4.6, x + r, -2.8]], '#5a1636', 1.1); }
  stroke([[8.8, -4.4], [6.6, -0.8], [8.4, 2.6], [6.4, 6.6]], sad ? '#fff' : '#a8561a', sad ? 2.2 : 1.1); if (sad) { stroke([[6.6, -0.8], [2, -3.4], [-3, -2]], '#fff', 1.7); stroke([[8.4, 2.6], [2.4, 4], [-2, 8]], '#fff', 1.7); shape([[8, 2.4], [9.6, 5, 8, 6.4], [6.4, 5, 8, 2.4]], '#8fe0ff', 0.8); } else { ctx.save(); ctx.translate(8.6, 4); ctx.rotate(-0.7); shape([[-3.4, -1.3], [3.4, -1.3], [3.4, 1.3], [-3.4, 1.3]], '#ffc9a0', 0.9); dot(0, 0, 0.7, '#ff4f8f'); ctx.restore(); }
  if (sad) shape([[0.6, 5.4], [3.4, 4.2, 6.4, 5.4], [5.6, 9, 3.4, 9], [1.2, 9, 0.6, 5.4]], '#5a1636', 1); else { shape([[-0.6, 4.6], [3.2, 6, 7, 4.4], [6.4, 8.6, 3, 8.6], [0, 8.4, -0.6, 4.6]], '#fff', 1.1); stroke([[1.2, 5.4], [1.4, 8]], '#e2a6be', 0.6); stroke([[3.4, 5.6], [3.4, 8.4]], '#e2a6be', 0.6); stroke([[5.4, 5.2], [5.2, 8]], '#e2a6be', 0.6); }
};
WEAPON.brittle = function (tot, t, o) {   // a lollipop as big as her head
  ctx.save(); ctx.translate(0, 3); if (!o.hit) ctx.rotate(-0.7); shape([[-1.6, -14], [1.6, -14], [1.6, 26], [-1.6, 26]], '#fff', 1.2); ctx.translate(0, 38); dot(0, 0, 14, '#ff5c9d', 1.8); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < 26; i++) { const a = i * 0.46, r = 0.8 + i * 0.47; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.stroke(); stroke([[-8, -7], [-4, -10.4, 1, -11]], 'rgba(255,255,255,.9)', 1.8); shape([[9, 6], [15, 8], [11, 12]], '#1a0f1e', 0); ctx.restore();   // with a bite out of it
};
const heroBack0 = heroBack, heroChest0 = heroChest;
heroBack = function (c, f, v, t, lean) {
  if (c.hero !== 'brittle') return heroBack0(c, f, v, t, lean); const fl = window.__metal.flat, w = Math.sin(t * 0.12) * 1.6; for (const s of [-1, 1]) shape([[s * 6 - 2, -64], [s * 22 - 4, -78 + w], [s * 17 - 4, -69], [s * 25 - 4, -66 + w], [s * 17 - 4, -61], [s * 21 - 4, -54 + w], [s * 6 - 2, -58]], fl || (s < 0 ? '#ffe08a' : '#fff0b8'), 1.4);   // twisted wrapper ends for a collar
};
heroChest = function (c, f, t) {
  if (c.hero !== 'brittle') return heroChest0(c, f, t); const fl = window.__metal.flat, F = q => fl || q, q = Math.sin(t * 0.14) * 1.4 - Math.min(5, Math.abs(f.vx) * 0.5);
  shape([[-6, -13], [-13, -3, -17 + q, 9], [-9, 13, 0, 12], [10, 13, 17 + q * 0.6, 8], [13, -3, 8, -13]], F('#fff4f9'), 1.4); if (!fl) for (let i = 0; i < 5; i++) shape([[-5 + i * 2.6, -13], [-14 + i * 6.4 + q, 9], [-10.6 + i * 6.4 + q, 11], [-3.6 + i * 2.6, -13]], '#ff6fa8', 0);
  shape([[-7, -12], [-10, -27], [-6, -34], [8, -34], [11.4, -27], [8.6, -12]], fl || lit(-34, -12, '#ffb3d4', '#e2407f'), 1.6); if (!fl) { for (const [x, y, k] of [[-5, -26, '#fff'], [2, -20, '#ffe14d'], [6, -28, '#7fe3ff'], [-3, -17, '#ffe14d'], [7, -17, '#fff']]) { ctx.save(); ctx.translate(x, y); ctx.rotate(x); ctx.fillStyle = k; ctx.fillRect(-2, -0.8, 4, 1.6); ctx.restore(); } } shape([[-7, -34], [0, -29, 9, -34], [7, -37.4], [-4, -37.4]], F('#fff4f9'), 1.1);
  const full = f.meter >= 100, gy = -12; dot(1, gy, 4.4, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.2, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
};
// ---- her power move: hold it together... hold it together... nope ----
POWERS.shatter = { step(f, t) {
  f.vx *= 0.8; f.vy = t > 24 && t < 66 ? 0 : Math.min(f.vy, 0.5); if (t < 24 && t % 6 === 0) { Sound.tick(); fx.push({ k: 'spark', x: f.x + rand(-20, 20), y: f.y - rand(30, 90), vx: rand(-2, 2), vy: -2, c: '#ffe08a', t: 0, life: 18, r: 4 }); }
  if (t === 24) { Game.blast(f.x, f.y - 50, 130, '#ff9cc4'); Game.shake(20); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + 0.1; shots.push({ k: 'sliver', by: f, x: f.x, y: f.y - 50, vx: Math.cos(a) * 15, vy: Math.sin(a) * 12, a, s: i, t: 0, hit: new Set(), home: false }); } }
  if (t === 66) { Game.area(f, f.x, f.y - 50, 150, 12, 9, 0.085, 0, 0, true); Game.blast(f.x, f.y - 50, 120, '#ffe08a'); Game.shake(16); Sound.boom(); } return t > 80; } };
SHOT.sliver = s => { const f = s.by; if (s.t < 20) { s.vx *= 0.95; s.vy *= 0.95; } else { if (s.t === 20) s.hit = new Set(); const dx = f.x - s.x, dy = f.y - 50 - s.y, d = Math.hypot(dx, dy) || 1; s.vx = lerp(s.vx, dx / d * 19, 0.16); s.vy = lerp(s.vy, dy / d * 19, 0.16); if (d < 26) return false; } s.x += s.vx; s.y += s.vy; for (const o of Game.foes(f)) if (!s.hit.has(o) && near(s, o, 12)) { s.hit.add(o); Game.hit(f, o, 5, s.t < 20 ? 3 : 2, 0.01, 60, Math.sign(s.vx) || 1); } return s.t < 48; };
SHOTART.sliver = (s, t) => { ctx.translate(s.x, s.y); ctx.rotate(s.a + s.t * 0.3); const c = ['#ffdf9e', '#ff8fc0', '#fff4f9', '#ffb347'][s.s % 4], k = 1 + (s.s % 3) * 0.35; shape([[-15 * k, -5], [2, -11 * k], [17 * k, 2], [-4, 9 * k]], c, 3); stroke([[-8, -3], [4, -6]], 'rgba(255,255,255,.9)', 2.6); };
const drawFighter0 = drawFighter;
drawFighter = function (f, t) { if (f.pow && f.c.id === 'brittle' && !f.scene) { const q = f.pow.t; if (q > 23 && q < 64) return; if (q <= 23) { f = { ...f, x: f.x + Math.sin(q * 2.4) * q * 0.22 }; } } drawFighter0(f, t); };
LOOK.brittle = 0;
