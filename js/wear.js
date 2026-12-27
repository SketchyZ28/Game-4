// =========================================================
// WEAR.JS - hats and face paint for every fighter. Found in the Clockwork Theater, or bought with gems in the Costumes menu.
// To add a hat: one more line in HATS. It is drawn over the head: 0,0 is the middle of the face, the top of the head is y = -11.
// =========================================================
const HATS = {
  party: { name: 'Party hat', draw(t) { shape([[-8, -9], [1, -31], [10, -9]], '#ff5a8a', 1.6); stroke([[-4.6, -17], [6.6, -17]], '#ffe14d', 2.4); stroke([[-1.8, -24], [4, -24]], '#3ad6e8', 2.2); for (let i = 0; i < 6; i++) dot(1 + Math.cos(i * 1.05) * 3, -32 + Math.sin(i * 1.05) * 3, 2, i % 2 ? '#ffe14d' : '#fff', 0.7); } },
  pirate: { name: 'Pirate captain', draw() { shape([[-17, -6], [-15, -20, 1, -24], [17, -20, 19, -6], [10, -11, 1, -11], [-8, -11, -17, -6]], '#23202e', 1.7); stroke([[-15, -8], [-7, -13, 1, -13], [9, -13, 17, -8]], '#ffd24a', 1.8); dot(1, -17.4, 3.2, '#fff', 0.8); dot(-0.2, -17.6, 0.8, '#23202e'); dot(2.2, -17.6, 0.8, '#23202e'); stroke([[-3.4, -13.6], [5.4, -12.6]], '#fff', 1.2); } },
  wizard: { name: 'Wizard hat', draw(t) { const w = Math.sin(t * 0.06) * 1.4; shape([[-9, -9], [-5, -24], [-9 + w, -37], [6, -25], [11, -9]], '#4a3ad0', 1.7); shape([[-17, -7], [1, -13, 19, -7], [1, -4, -17, -7]], '#5b4bea', 1.7); for (const [x, y] of [[-1, -16], [4, -21], [-3, -27]]) shape([[x, y - 2.6], [x + 0.9, y - 0.8], [x + 2.6, y], [x + 0.9, y + 0.8], [x, y + 2.6], [x - 0.9, y + 0.8], [x - 2.6, y], [x - 0.9, y - 0.8]], '#ffe14d', 0); } },
  cowboy: { name: 'Cowboy hat', draw() { shape([[-19, -11], [-10, -7, 1, -7], [12, -7, 21, -11], [16, -4, 1, -4], [-14, -4, -19, -11]], '#b9733a', 1.7); shape([[-9, -7], [-10, -21, -3, -20], [1, -17, 5, -20], [12, -21, 11, -7]], '#cf8646', 1.7); stroke([[-9, -9.4], [11, -9.4]], '#5a2f18', 2.6); dot(1, -9.4, 1.8, '#ffd24a', 0.7); } },
  chef: { name: 'Chef hat', draw() { shape([[-8, -8], [-9, -17], [11, -17], [10, -8]], '#fff', 1.6); for (const [x, y, r] of [[-8, -21, 6], [1, -24, 7.4], [10, -21, 6]]) dot(x, y, r, '#fff', 1.6); shape([[-8, -16], [10, -16], [9, -20], [-7, -20]], '#fff', 0); stroke([[-4, -10], [-4, -15]], '#c9cfdd', 1.2); stroke([[5, -10], [5, -15]], '#c9cfdd', 1.2); } },
  flowers: { name: 'Flower crown', draw(t) { stroke([[-11, -6], [1, -13, 13, -6]], '#4fa84a', 3); for (const [x, y, k] of [[-10, -7, '#ff7db5'], [-4.6, -10.6, '#ffe14d'], [1.4, -12, '#c77dff'], [7.4, -10.4, '#ff8a4a'], [12.4, -6.6, '#7fd6ff']]) { for (let i = 0; i < 5; i++) dot(x + Math.cos(i * 1.257 + t * 0.01) * 2.8, y + Math.sin(i * 1.257 + t * 0.01) * 2.8, 2.1, k, 0.7); dot(x, y, 1.6, '#fff7d0'); } } },
  shark: { name: 'Shark hood', draw() { shape([[-3, -16], [-1, -33], [10, -15]], '#6f93b8', 1.7); shape([[-13, 8], [-16, -14, 1, -18], [16, -17, 16, -5], [10, -8, 1, -7.6], [-8, -6, -9, 8]], '#7fa6cc', 1.7); for (let i = 0; i < 6; i++) shape([[-7 + i * 3.7, -8 + (i === 0 ? 1.6 : 0)], [-5.2 + i * 3.7, -3.6], [-3.6 + i * 3.7, -8]], '#fff', 0.8); dot(-6, -12, 1.7, '#15131a'); dot(9, -12.6, 1.7, '#15131a'); } },
  tophat: { name: 'Showtime top hat', draw(t) { shape([[-16, -8], [1, -12, 18, -8], [1, -4, -16, -8]], '#23182e', 1.7); shape([[-9, -9], [-11, -29], [13, -29], [11, -9]], '#2f2140', 1.7); shape([[-9.4, -11], [11.4, -11], [11.9, -16], [-9.9, -16]], '#e0334f', 1); if (t % 80 < 40) shape([[9, -26], [10, -23], [13, -22], [10, -21], [9, -18], [8, -21], [5, -22], [8, -23]], '#ffe14d', 0); } }
};
const FACES = {
  shades: { name: 'Cool shades', draw() { shape([[-6, -4], [4, -4], [3.4, 2], [-1, 3.6], [-5, 2]], '#15131a', 1); shape([[4.6, -4], [13, -4.2], [12, 2], [9, 3.4], [5.2, 2]], '#15131a', 1); stroke([[-10, -4], [13, -4.2]], '#15131a', 1.8); stroke([[-3.6, -2.4], [-1, 1]], 'rgba(255,255,255,.7)', 1.3); stroke([[7, -2.6], [9, 0.6]], 'rgba(255,255,255,.7)', 1.3); } },
  clown: { name: 'Clown', draw() { dot(-3.6, 4.4, 2.8, 'rgba(255,70,90,.75)'); dot(11, 4, 2.2, 'rgba(255,70,90,.75)'); stroke([[0.6, -7.6], [0.6, 4]], '#3a7bff', 1.4); stroke([[7.6, -7.6], [7.6, 3.6]], '#3a7bff', 1.4); dot(5.4, 3, 3.4, '#ff2f45', 1.2); dot(4.4, 2, 1, '#fff'); } },
  curl: { name: 'Fancy moustache', draw() { shape([[4.6, 4.4], [0, 3, -5, 7.4], [-8, 9, -8, 5], [-6, 11, 0, 8.6], [3, 8, 4.6, 6.4], [7, 8.4, 11, 8], [15, 9, 15.6, 4.4], [14.6, 6.4, 12, 6], [8.6, 3, 4.6, 4.4]], '#2a1a14', 0.8); } },
  star: { name: 'Rock star', draw() { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -1.57 + i * 0.628, r = i % 2 ? 3 : 7; ctx.lineTo(8 + Math.cos(a) * r, -0.6 + Math.sin(a) * r); } ctx.closePath(); ctx.fillStyle = 'rgba(255,60,120,.62)'; ctx.fill(); ctx.strokeStyle = '#ffe14d'; ctx.lineWidth = 1.2; ctx.stroke(); stroke([[1, 6.6], [8.6, 5.8]], '#e0204f', 1.8); } },
  cat: { name: 'Cat face', draw() { shape([[3.4, 2.4], [7, 2.2], [5.4, 4.8]], '#ff7db5', 0.9); for (const [a, b, c, d] of [[0, 4, -9, 2], [0, 5.4, -9, 6.4], [10, 3.8, 17, 1.8], [10, 5.2, 17, 6]]) stroke([[a, b], [c, d]], '#15131a', 1.1); stroke([[5.4, 4.8], [3, 7.4, 1.4, 5.8]], '#15131a', 1.1); stroke([[5.4, 4.8], [7.6, 7.4, 9.2, 5.6]], '#15131a', 1.1); } },
  tiger: { name: 'Tiger stripes', draw() { for (const [p, q, r] of [[[-9, -5], [-3, -4], [-8, -2.4]], [[-9.6, 0], [-4, 0.6], [-9, 2.4]], [[-8.6, 4.6], [-3.4, 4], [-7, 7]], [[1.6, -10], [3.6, -4.8], [5, -10]], [[12, -4.6], [9.8, -5], [11.6, -2.4]], [[12, 3], [8.6, 3.6], [11, 6]]]) shape([p, q, r], '#ff8a1f', 0.8); } }
};
const Wear = {
  key: { h: Object.keys(HATS), m: Object.keys(FACES) }, now: null, price: 150,
  of: id => (SAVE.wear || {})[id], own: k => (SAVE.own || ['party', 'shades']).includes(k),
  give(k) { SAVE.own = SAVE.own || ['party', 'shades']; if (!SAVE.own.includes(k)) SAVE.own.push(k); },
  put(id, part, k) { SAVE.wear = SAVE.wear || {}; const w = { ...SAVE.wear[id] }; if (k) w[part] = k; else delete w[part]; if (w.h || w.m) SAVE.wear[id] = w; else delete SAVE.wear[id]; keep(); return SAVE.wear[id] || null; },
  draw(w, t) { if (!w) return; const m = window.__metal; if (m && m.flat) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (w.m && FACES[w.m]) FACES[w.m].draw(t); if (w.h && HATS[w.h]) HATS[w.h].draw(t); ctx.restore(); }
};
const drawHeadW = drawHead, drawFighterW = drawFighter, makeFighterW = makeFighter;
drawHead = function (r, v, t) { drawHeadW(r, v, t); Wear.draw(Wear.now, t); };
drawFighter = function (f, t) { const o = Wear.now; Wear.now = f.wear || null; try { drawFighterW(f, t); } finally { Wear.now = o; } };
makeFighter = function (slot, id, cpu, x) { const f = makeFighterW(slot, id, cpu, x); if (!G.theater) f.wear = Wear.of(id) || null; return f; };
// ---- the Costumes screen ----
const Dress = {
  at: { h: -1, m: -1 }, tab: 'h', back: null,
  open() { const w = Wear.of(slots[0].id) || {}; Dress.at = { h: Wear.key.h.indexOf(w.h), m: Wear.key.m.indexOf(w.m) }; show('dress'); Dress.show(); Dress.loop(); },
  look: () => ({ h: Wear.key.h[Dress.at.h], m: Wear.key.m[Dress.at.m] }),
  show() {
    const L = Dress.look(), need = [L.h, L.m].filter(k => k && !Wear.own(k)); $('drWho').textContent = byId(slots[0].id).name; $('drHat').textContent = L.h ? HATS[L.h].name : 'No hat'; $('drFace').textContent = L.m ? FACES[L.m].name : 'No face paint'; $('drGems').textContent = SAVE.gems.toLocaleString() + ' gems';
    for (const [p, k] of [['h', L.h], ['m', L.m]]) if (!k || Wear.own(k)) Wear.put(slots[0].id, p, k); const cost = need.length * Wear.price; $('drBuy').hidden = !need.length; $('drBuy').textContent = 'Buy for ' + cost + ' gems'; $('drBuy').disabled = SAVE.gems < cost; $('drNote').textContent = need.length ? (SAVE.gems < cost ? 'Win gems in story mode, or find it backstage at the Clockwork Theater.' : 'Just trying it on.') : L.h || L.m ? 'Saved! Wear it in any fight.' : 'Pick something. It works on every fighter.';
  },
  turn(p, d) { const n = Wear.key[p].length + 1; Dress.at[p] = (Dress.at[p] + 1 + d + n) % n - 1; Sound.select(); Dress.show(); },
  who(d) { let i = FIGHTERS.findIndex(f => f.id === slots[0].id); do i = (i + d + FIGHTERS.length) % FIGHTERS.length; while (!Friends.has(FIGHTERS[i]) || slots.slice(1).some(q => q.id === FIGHTERS[i].id)); slots[0].id = FIGHTERS[i].id; Sound.select(); const w = Wear.of(slots[0].id) || {}; Dress.at = { h: Wear.key.h.indexOf(w.h), m: Wear.key.m.indexOf(w.m) }; Dress.show(); },
  loop() { if ($('dress').hidden) return; toCanvas($('drCv'), () => { const t = performance.now() / 16.7; ctx.fillStyle = byId(slots[0].id).bg[0]; ctx.fillRect(0, 0, 360, 360); glow(180, 170, 200, 'rgba(255,230,170,.4)'); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; dot(180 + Math.cos(a) * 166, 180 + Math.sin(a) * 166, 8, Math.floor(t / 12 + i) % 3 ? '#ffe9a8' : '#fff', 0); } ctx.translate(174, 330); ctx.scale(2, 2); drawFighter(dummy(byId(slots[0].id), { wear: Dress.look() }), t); }); requestAnimationFrame(Dress.loop); }
};
$('dressB').onclick = Dress.open; $('drBack').onclick = () => Menu.open(); $('drBuy').onclick = () => { const L = Dress.look(), need = [L.h, L.m].filter(k => k && !Wear.own(k)), cost = need.length * Wear.price; if (SAVE.gems < cost) return; SAVE.gems -= cost; need.forEach(Wear.give); keep(); Sound.full(); Dress.show(); };
for (const [id, f] of [['drH0', () => Dress.turn('h', -1)], ['drH1', () => Dress.turn('h', 1)], ['drF0', () => Dress.turn('m', -1)], ['drF1', () => Dress.turn('m', 1)], ['drW0', () => Dress.who(-1)], ['drW1', () => Dress.who(1)]]) $(id).onclick = f;
