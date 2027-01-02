// =========================================================
// HEROES.JS - the seven starters from the notebook: their numbers, looks, weapons and power moves.
// Original designs. Load after fighters.js and powers.js.
// say = what they say in the power move scene, boom = the word when it hits
// =========================================================
const HEROES = [
  { id: 'inkwell', name: 'SIR INKWELL', color: '#ffffff', accent: '#e8b93a', weight: 1.1, speed: 1.04, pow: 1.08, jump: 1, metal: ['#f6f3ea', '#a9a79f', '#16171d'],
    move: 'ink', l1: 'INK', l2: 'TIDAL WAVE!!', bg: ['#101118', '#8f93a6'], boom: 'SPLAT!!', say: 'The ink never dries.', tip: 'Pen sword. Sends a wave of ink down the stage.' },
  { id: 'cinderfist', name: 'CINDERFIST', color: '#ff7a1a', accent: '#ffc23a', weight: 1.32, speed: 0.86, pow: 1.17, jump: 0.92, metal: ['#7d6a62', '#463a37', '#1f1817'],
    move: 'lava', l1: 'VOLCANO', l2: 'KNUCKLE!!', bg: ['#4a0d05', '#ff7a1a'], boom: 'KA-BOOM!!', say: 'Feel that? The ground is waking up.', tip: 'Rock fists. Lava bursts up under your feet.' },
  { id: 'thief', name: 'THE HOODED THIEF', color: '#ff5a5f', accent: '#e0a526', weight: 0.97, speed: 1.24, pow: 1.02, jump: 1.12, metal: ['#c84a56', '#8e1f2c', '#3a0a12'],
    move: 'knives', l1: 'FOUR KNIFE', l2: 'FINALE!!', bg: ['#2b0710', '#c23341'], boom: 'SHINK!!', say: 'Count them. One. Two. Three. Four.', tip: 'Quick elf. Vanishes and throws all four knives.' },
  { id: 'gilded', name: 'THE GILDED GUARD', color: '#ffc928', accent: '#d8433b', weight: 1.18, speed: 0.95, pow: 1.08, jump: 0.96, metal: ['#ffe79a', '#e0a81e', '#7a4d06'],
    move: 'spear', l1: 'GIANT', l2: 'GOLD SPEAR!!', bg: ['#7a2f06', '#ffc928'], boom: 'CLAAANG!!', say: 'None shall pass. Especially you.', tip: 'Long reach. Launches a spear as big as a bus.' },
  { id: 'marionette', name: 'MIDNIGHT MARIONETTE', color: '#b8f24a', accent: '#c99a62', weight: 0.95, speed: 1.06, pow: 1, jump: 1.08, metal: ['#8a4a86', '#54265a', '#260f2c'],
    move: 'strings', l1: 'NO STRINGS', l2: 'ATTACHED!!', bg: ['#1d0a26', '#8a3f8f'], boom: 'KRRRANK!!', say: 'Wind me up. I dare you.', tip: 'Wind-up doll. Yanks everybody in on glowing strings. Falling? They catch her too.' },
  { id: 'truce', name: 'CAPTAIN TRUCE', color: '#35c4b5', accent: '#ff8a3c', weight: 1.22, speed: 0.93, pow: 0.98, jump: 0.97, metal: ['#8fe6dc', '#249a8f', '#0d4a46'],
    move: 'timeout', l1: 'EVERYBODY', l2: 'TIME OUT!!', bg: ['#0b4a4a', '#ff9a4d'], boom: 'BWOMMM!!', say: 'That is quite enough of that.', tip: 'Big shield. Blasts everyone back and heals himself.' },
  { id: 'moonfeather', name: 'MOONFEATHER', color: '#c9b8ff', accent: '#f4f6ff', weight: 0.95, speed: 1.12, pow: 1.04, jump: 1.26, metal: ['#f1edff', '#a99be0', '#4b3f8a'],
    move: 'feathers', l1: 'MIDNIGHT', l2: 'FEATHERFALL!!', bg: ['#1c1a52', '#a893f0'], boom: 'FWOOOSH!!', say: 'Dance with me. Try to keep up.', tip: 'Swan fairy. Light, floaty, and full of feathers.' }
];
HEROES.forEach(h => { h.hero = h.id; h.head = h.id; });
FIGHTERS.unshift(...HEROES);
// balance pass from CPU-vs-CPU matches: heavy fighters were winning far too often
const BAL = { inkwell: [1.05, 1.06], cinderfist: [1.15, 1.05], thief: [1.03, 1.12], gilded: [1.06, 1.02], marionette: [1.02, 1.03], truce: [1.06, 0.9], moonfeather: [1.02, 1.12],
  amelia: [1.1, 1.2], tommy: [1.05, 1.04], buddy: [1.1, 1.22], maniac: [1.02, 0.97], hound: [1.05, 1.02], beanie: [1.04, 1.04], cube: [1.12, 1.06], visor: [1.06, 1.14] };
for (const k in BAL) { byId(k).weight = BAL[k][0]; byId(k).pow = BAL[k][1]; }
// words for the Throttle Bots crew
const EXTRA = { amelia: ['SHRRRED!!', 'You looked at my food bowl.'], tommy: ['ZZZAAAP!!', 'I saw that.'], buddy: ['KA-THOOM!!', 'Heads up, dudes.'], maniac: ['FWA-BOOM!!', 'Come closer. All of you.'], hound: ['AWOOOO!!', 'Who let ME out?'], beanie: ['FLOOMP!!', 'It gets cold up there!'], cube: ['KRRRUNCH!!', 'Calculating... yes. Smash.'], visor: ['BZZZOOOM!!', 'Smile for the satellite.'] };
for (const k in EXTRA) { const f = byId(k); f.boom = EXTRA[k][0]; f.say = EXTRA[k][1]; }

// ---------------- drawing helpers ----------------
let MOOD = '';        // 'fierce' | 'shout' | 'wink' while a power move scene is playing
const LINE = '#15131a';
function shape(pts, fill, lw = 1.6, line = LINE) { ctx.beginPath(); pts.forEach((p, i) => p.length === 2 ? (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])) : ctx.quadraticCurveTo(p[0], p[1], p[2], p[3])); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = line; ctx.lineJoin = 'round'; THIN.mode = 'all'; ctx.stroke(); THIN.mode = ''; } }
const dot = (x, y, r, c, lw = 0) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = c; ctx.fill(); if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = LINE; THIN.mode = 'all'; ctx.stroke(); THIN.mode = ''; } };
const stroke = (pts, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((p, i) => p.length === 2 ? (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])) : ctx.quadraticCurveTo(p[0], p[1], p[2], p[3])); THIN.mode = 'under'; ctx.stroke(); THIN.mode = ''; };
function feather(x, y, L, a, c, edge = '#7d73b8') { ctx.save(); ctx.translate(x, y); ctx.rotate(a); shape([[0, 0], [L * 0.24, L * 0.3, L * 0.16, L * 0.72], [L * 0.1, L * 0.95, 0, L], [-L * 0.2, L * 0.7, -L * 0.13, L * 0.3], [-L * 0.08, L * 0.1, 0, 0]], c, 1.1, edge); stroke([[0, L * 0.04], [0, L * 0.9]], edge, 0.8); ctx.restore(); }
const lit = (y0, y1, a, b) => { const g = ctx.createLinearGradient(-8, y0, 8, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };

// ---------------- heads (x forward, y down, about 10 units in radius) ----------------
const HEADS = {
  inkwell(t, v) {
    const sw = Math.sin(t * 0.12) * 1.5 - Math.min(6, v.speed || 0);   // the quill
    shape([[-3, -10], [-8 + sw, -24, -22 + sw, -27], [-14 + sw, -20, -13 + sw, -17], [-16 + sw, -14, -11 + sw, -12], [-8, -9, -3, -10]], '#fbfaf5', 1.3); shape([[-14 + sw, -25.4], [-22 + sw, -27], [-15 + sw, -20.5]], '#15161c', 0.8); stroke([[-3, -10], [-9 + sw, -20, -18 + sw, -25]], '#8b897f', 0.8);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-10, 9); ctx.lineTo(-10.5, -3); ctx.quadraticCurveTo(-9, -11.5, 1, -11.5); ctx.quadraticCurveTo(11, -11, 11.5, -2); ctx.lineTo(10, 7); ctx.lineTo(3, 10.5); ctx.closePath(); ctx.save(); ctx.clip(); ctx.fillStyle = '#1b1c24'; ctx.fillRect(-14, -14, 17, 28); ctx.fillStyle = '#f4f1e8'; ctx.fillRect(3, -14, 14, 28); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(-8, -10, 3, 18); ctx.restore(); ctx.strokeStyle = LINE; ctx.lineWidth = 1.7; ctx.stroke(); ctx.restore();
    shape([[-6, -3.5], [11, -4], [10.6, 0.8], [-6, 0.6]], '#050507', 1); const e = MOOD === 'fierce' || MOOD === 'shout' ? 1.6 : 1; ctx.fillStyle = '#fff'; ctx.fillRect(-2.5, -2.6, 3.6 * e, 2.2); ctx.fillRect(5.2, -2.6, 3.4 * e, 2.2);
    shape([[3, -13.5], [6, -8.5], [3, -4.6], [0, -8.5]], '#e8b93a', 1); stroke([[3, -8], [3, -5]], LINE, 0.8);   // pen nib crest
    ctx.fillStyle = '#e8b93a'; for (const y of [3.4, 5.6]) ctx.fillRect(4.5, y, 4.4, 0.9);
  },
  cinderfist(t) {
    for (let i = 0; i < 3; i++) { const k = (t * 0.03 + i / 3) % 1; ctx.globalAlpha *= 1; dot(-1 + Math.sin(t * 0.1 + i * 2) * 3 - k * 5, -12 - k * 13, 3.6 * (1 - k) + 0.4, k < 0.4 ? '#ffd23a' : k < 0.7 ? '#ff7a1a' : '#6a5a55'); }
    shape([[-11, 7], [-13, -2], [-8, -10], [-3, -9], [2, -11.5], [9, -9], [13, -1], [11, 8], [3, 11.5], [-6, 11]], lit(-12, 12, '#7b6962', '#2b2221'), 1.8);
    shape([[-6, -9.6], [-3, -9], [2, -11.4], [6, -9.8], [2, -7.6], [-3, -7.6]], '#ff9a2a', 0.8);
    const gl = '#ff8a1f'; stroke([[-11, -1], [-6, 1], [-7, 6]], gl, 1.3); stroke([[-8, -8], [-5, -4]], gl, 1.1); stroke([[11, 3], [8, 5]], gl, 1.1);
    shape([[-4, -5.4], [3, -2.2], [2.4, 0.6], [-3.6, -1]], '#ffe14d', 0.9); shape([[12, -5], [6, -2.2], [6.4, 0.6], [11.4, -1]], '#ffe14d', 0.9);
    MOOD === 'shout' ? shape([[-3, 4], [1, 3.2], [3, 4.6], [6, 3.2], [10, 4], [8, 9.5], [0, 9.5]], '#ffc23a', 1) : stroke([[-2, 6.4], [1, 5], [3.4, 6.6], [6, 5], [9, 6.2]], '#ffb02a', 1.7);
  },
  thief(t, v) {   // a deep crimson cowl, silver fringe, dark skin, mustard scarf, long pierced ears
    const sw = Math.sin(t * 0.1) * 1.4 - Math.min(6, (v.speed || 0) * 0.8);
    shape([[-5, 7], [-14 + sw, 8, -19 + sw * 1.6, 15], [-20 + sw * 1.8, 19, -13 + sw * 1.4, 17], [-6, 14, 0, 11]], '#e0a526', 1.4);   // scarf tail
    shape([[-9, 9], [-14, 0, -10, -8], [-4, -15, 4, -13.4], [12.6, -12, 13, -2], [13, 6, 8, 11], [0, 13, -9, 9]], lit(-14, 11, '#b52a38', '#4f0d18'), 1.7); stroke([[-9, -6], [-11, 1, -7, 7]], '#6e1420', 1.1);
    shape([[-3.4, 7], [-5.6, -1, -1.6, -7], [5, -10.6, 11, -5.4], [12.6, 2, 8.6, 8.4]], '#170a0e', 1);
    shape([[-1.6, 6], [-3, -1, 0.4, -4.4], [6, -6.6, 10.8, -3], [11.4, 2, 8.8, 6]], '#7a4a33', 0);
    shape([[-2.4, -7.4], [4, -10, 11, -5.6], [9.4, -2.4], [7.6, -4.4], [5, -0.8], [3, -4.6], [0, -1.4], [-0.8, -4.8]], '#e4e6ee', 1.1);   // silver fringe
    shape([[-4, -0.6], [-10, -5.4, -16, -8.4], [-12.4, 0, -3.4, 3.4]], '#8a5840', 1.3); stroke([[-6, -0.2], [-12.4, -5.6]], '#4e2b1c', 0.8); dot(-10.6, -1.4, 1.2, '#ffd75a', 0.7); dot(-8, 0.6, 1.1, '#ffd75a', 0.7);
    shape([[-2, 2.8], [5, 4.2, 11.6, 2], [11, 9, 4.6, 11], [-1.4, 9.4, -2, 2.8]], '#e0a526', 1.2); stroke([[0, 5.4], [5, 6.6, 9.6, 4.8]], '#a8730f', 0.9);
    const eye = '#ff5a5f'; if (MOOD === 'wink') stroke([[1.2, -0.2], [3.4, -1.2, 5, 0]], '#fff', 1.2); else { shape([[1, -1.8], [5.2, -0.6], [4.4, 1.6], [1.6, 1.4]], '#fff', 0.8); dot(3.7, 0.3, 1.05, eye); } shape([[11, -1.8], [7.6, -0.6], [7.8, 1.6], [10.4, 1.2]], '#fff', 0.8); dot(9.1, 0.3, 1.05, eye);
  },
  gilded(t, v) {
    const sw = Math.sin(t * 0.13) - Math.min(4, (v.speed || 0) * 0.5);
    shape([[-9 + sw, -4], [-15 + sw, -14, -6, -18], [4, -20, 9, -13], [2, -13, -4, -9]], '#d8433b', 1.5); for (let i = 0; i < 4; i++) stroke([[-10 + i * 4 + sw * 0.5, -8 - i * 1.4], [-11 + i * 4.6 + sw, -14 - i * 0.6]], '#8c1f22', 0.9);
    shape([[-10, 8], [-11.5, -4], [-7, -11, 1, -11.5], [11, -11, 11.8, -2], [11, 6], [6, 10.5], [-3, 10.5]], lit(-11, 10, '#fff0b0', '#c98a10'), 1.8);
    shape([[-4.5, -3.4], [11.6, -4], [11.2, 0.4], [-4.5, 0.4]], '#2a1604', 1); const s = MOOD ? 2.7 : 2; ctx.fillStyle = '#fff8d8'; ctx.fillRect(-1, -2.7, 4, s); ctx.fillRect(6, -2.7, 3.8, s);
    shape([[2.4, -8], [5.6, -8], [5, 6.5], [3.4, 6.5]], '#fbd75a', 1); for (const y of [3, 5.4, 7.8]) { stroke([[-3, y], [1.4, y]], '#7a4d06', 1.1); stroke([[6.8, y], [9.4, y - 0.4]], '#7a4d06', 1.1); } dot(-7.6, 1.6, 1.5, '#fff0b0', 0.8);
  },
  marionette(t, v) {   // a clockwork doll: painted wooden face, ringlets, one glowing eye and one button eye
    const sw = Math.sin(t * 0.08) * 1.3 - Math.min(7, (v.speed || 0) * 0.8), H1 = '#7a3d8c', H2 = '#43194f';
    for (const [x, y, k] of [[-10, 0, 1], [11.4, 0.6, 0.35]]) { for (let i = 4; i >= 0; i--) { ctx.beginPath(); ctx.ellipse(x + sw * k * i * 0.45, y + 2 + i * 4.3, 4.6 - i * 0.55, 3.4, -0.35, 0, 7); ctx.fillStyle = i % 2 ? H2 : H1; ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 1.2; ctx.stroke(); } }   // ringlets
    shape([[-11, 4], [-14, -9, -2, -12], [12, -13.4, 12.8, 0], [11, 5], [-9, 6]], H2, 1.5);
    shape([[-8.6, 0], [-9, -8.4, 1.6, -9], [11.4, -8.6, 11, 0.4], [10.4, 7, 2.6, 10.6], [-7, 8, -8.6, 0]], lit(-10, 9, '#f7dfbd', '#dcb184'), 1.6);
    dot(-3.6, 4, 1.9, 'rgba(240,96,110,.55)'); dot(9, 4, 1.6, 'rgba(240,96,110,.55)');
    stroke([[0.4, 5.2], [0.8, 9.8]], '#9c6a3c', 0.9); stroke([[6, 5.2], [5.6, 9.4]], '#9c6a3c', 0.9);   // jaw hinges
    if (MOOD === 'shout') shape([[0.9, 5.4], [5.8, 5.4], [5.3, 9.3], [1.4, 9.3]], '#5a1230', 1); else shape([[1.6, 6.2], [2.6, 5.2, 3.4, 5.9], [4.2, 5.2, 5.2, 6.2], [3.4, 8, 1.6, 6.2]], '#b3204f', 0.7);
    if (MOOD === 'wink') stroke([[-3.4, 0], [-0.8, 2, 1.8, 0]], LINE, 1.5); else { ctx.beginPath(); ctx.ellipse(-0.8, 0, 2.8, 3.5, 0, 0, 7); ctx.fillStyle = '#1c1024'; ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 1; ctx.stroke(); dot(-0.4, 0.4, 2, '#b8f24a'); dot(-0.4, 0.4, 0.9, '#1c1024'); dot(0.4, -0.9, 0.7, '#fff'); }
    dot(7.3, 0.1, 2.7, '#5b2a6b', 1.1); for (const [a, b] of [[-0.8, -0.8], [0.8, 0.8], [-0.8, 0.8], [0.8, -0.8]]) dot(7.3 + a, 0.1 + b, 0.45, '#e9d6f2'); stroke([[6.5, -0.7], [8.1, 0.9]], '#e9d6f2', 0.5);
    stroke([[-4.6, -1.4], [-3.4, -3.8, -0.6, -4], [1.4, -3.8, 2.4, -2.4]], LINE, 1.3); stroke([[-4.4, -1.6], [-6, -2.6]], LINE, 1.1); stroke([[-3.6, -2.8], [-4.8, -4.2]], LINE, 1); stroke([[9.6, -2.2], [11, -3.6]], LINE, 1); stroke([[5, -2.8], [7.4, -3.8, 9.8, -2]], LINE, 1.1);   // lashes
    const an = MOOD === 'fierce' || MOOD === 'shout' ? 1.3 : 0; stroke([[-3.6, -5.8], [1.6, -5.4 + an]], H2, 1.2); stroke([[9.6, -5.6], [5.6, -5.2 + an]], H2, 1.2);
    shape([[-10, 0], [-12, -11, 1, -11.6], [12, -11.6, 12, -1], [8, -6, 4, -8], [-2, -4.6, -6, -3.6], [-8.6, -2.6, -10, 0]], H1, 1.4); stroke([[4, -8], [-1, -8.6, -7, -6]], H2, 0.9);   // swept fringe
    for (const [x, y] of [[-10.6, -1], [14, -4.6]]) { shape([[x, y], [x - 3.8, y - 3.2], [x - 3.4, y + 2.2]], '#b8f24a', 1); shape([[x, y], [x + 4.4, y - 3.4], [x + 4, y + 2.4]], '#b8f24a', 1); dot(x, y - 0.2, 1.3, '#7fbf1f', 0.8); }   // ribbons
    ctx.save(); ctx.translate(-4.4, -10.6); ctx.rotate(-0.3 + Math.sin(t * 0.09) * 0.03); shape([[-6.6, 1], [6.6, 1], [6.2, -1], [-6.2, -1]], '#2a0f33', 1.2); shape([[-4, -1], [-4.7, -8.6], [4.7, -8.6], [4, -1]], '#4c1f5a', 1.3); ctx.fillStyle = '#b8f24a'; ctx.fillRect(-4.1, -3.2, 8.2, 1.7); feather(3.6, -3, 11, -2.5, '#e9d6f2', '#6d3273'); ctx.restore();   // tiny tilted top hat
  },
  truce(t) {
    shape([[-9, 7], [-10, -4], [0, -9, 10, -4], [10.6, 5], [6, 10.6], [-3, 10.6]], '#a86a42', 1.6);
    shape([[-11.5, 2], [-13, -11, 0, -12.6], [12, -12.4, 13, -3.4], [-3, -4.4], [-5, 3]], lit(-12, 3, '#6fdccf', '#17766e'), 1.7); shape([[-2, -12.6], [3.4, -12.6], [4.6, -3.9], [-1.2, -4.2]], '#fff', 1); dot(-7.8, -0.6, 2, '#ff8a3c', 1);
    const ang = MOOD ? 1 : 0; dot(1.6, -0.4, 2.2, '#fff', 0.9); dot(8, -0.4, 2.1, '#fff', 0.9); if (MOOD === 'wink') { stroke([[-0.6, -0.4], [1.6, 0.6, 3.8, -0.4]], '#5d3218', 2); } else dot(2.3, -0.3, 1.1, '#1b3a38'); dot(8.6, -0.3, 1.1, '#1b3a38'); stroke([[-0.6, -3.4 + ang * 0.2], [3.6, -3 + ang]], '#e9e6df', 1.7); stroke([[10, -3.4], [6.6, -3 + ang]], '#e9e6df', 1.7);
    if (MOOD === 'shout') shape([[1.4, 6], [8.6, 6], [7, 9.8], [3, 9.8]], '#4a1a16', 0.9);
    shape([[5, 2.6], [10, 2, 12.4, 6.6], [8, 7.6, 5, 5.4], [2, 7.8, -2.6, 6.8], [0, 2, 5, 2.6]], '#f1eee7', 1.2);   // the moustache
  },
  moonfeather(t, v) {
    const sw = Math.sin(t * 0.08) * 1.6 - Math.min(8, v.speed || 0);
    for (const [y, L] of [[4, 24], [0, 27], [-4, 22]]) shape([[-5, -7 + y], [-14 + sw * 0.5, -4 + y, -14 + sw, L * 0.55 + y], [-16 + sw * 1.4, L * 0.8 + y, -11 + sw * 1.5, L + y], [-6, L * 0.5 + y, -3, 5]], y ? '#d9d2ff' : '#b7a9f0', 1.1, '#6f61b5');
    shape([[-8, 2], [-9, -9, 1, -9.6], [11, -9.4, 10.6, 0], [10, 6, 4.4, 9.6], [-4, 9, -8, 2]], '#efe0f2', 1.5);
    shape([[-9.6, 3], [-12, -12, 1, -12.6], [11, -13, 11.6, -3.4], [7, -7.4, 3, -7.8], [-3, -7, -5, -1], [-6, 3, -9.6, 3]], lit(-12, 4, '#ece7ff', '#a798e6'), 1.4, '#5d50a0');
    for (const [a, L] of [[2.1, 12], [2.5, 14], [2.9, 11]]) feather(-8, -4, L, a, '#ffffff');
    ctx.save(); ctx.translate(4.6, -10.6); ctx.rotate(-0.5); ctx.beginPath(); ctx.arc(0, 0, 4.6, 0.5, 4.2); ctx.arc(1.9, -1.1, 3.4, 4, 0.9, true); ctx.closePath(); ctx.fillStyle = '#ffe9a3'; ctx.fill(); ctx.strokeStyle = '#8a6d1f'; ctx.lineWidth = 0.9; ctx.stroke(); ctx.restore();   // crescent crown
    const eye = (x, w) => { ctx.beginPath(); ctx.ellipse(x, 0.4, w, 3, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#3b2f6b'; ctx.lineWidth = 0.8; ctx.stroke(); dot(x + 0.5, 0.7, 1.7, '#6a4fd0'); dot(x + 1, -0.2, 0.6, '#fff'); stroke([[x - w - 0.6, -1.6], [x, -3.2, x + w + 0.4, -1.4]], '#3b2f6b', 1.3); };
    if (MOOD === 'wink') stroke([[-1.4, 0.4], [0.8, 2, 3, 0.4]], '#3b2f6b', 1.4); else eye(0.9, 2.2); eye(7.4, 1.9);
    if (MOOD === 'fierce' || MOOD === 'shout') { stroke([[-2, -4], [3, -3]], '#8677cc', 1.1); stroke([[10, -4.2], [5.8, -3]], '#8677cc', 1.1); }
    MOOD === 'shout' ? shape([[3, 5], [6.4, 5], [4.8, 8]], '#8a2f5e', 0.8) : stroke([[3, 6], [4.8, 7, 6.6, 5.8]], '#8a3f6e', 1);
  }
};
const baseHead = drawHead;
drawHead = function (r, v, t) { if (HEADS[r.head]) { ctx.lineCap = 'round'; HEADS[r.head](t, v); } else baseHead(r, v, t); };

// ---------------- arms and legs. Robots keep their robot limbs; heroes get their own ----------------
const LIMB = {   // sleeve, forearm, hand, thigh, shin, boot
  inkwell: ['#1b1c24', '#f4f1e8', '#e8b93a', '#f4f1e8', '#1b1c24', '#0d0e13'], cinderfist: ['#52433f', '#6b5a54', '#6b5a54', '#463a37', '#5b4b46', '#2b2221'], thief: ['#8e1f2c', '#2b2530', '#7a4a33', '#2f2a36', '#2b2530', '#17131b'],
  gilded: ['#e0a81e', '#fbd75a', '#8c1f22', '#8c1f22', '#f0bd35', '#c98a10'], marionette: ['#7a3d80', '#e6bd84', '#f3d6ac', '#e6bd84', '#f3ecdf', '#2a0f33'], truce: ['#249a8f', '#ffffff', '#ff8a3c', '#17635d', '#249a8f', '#ff8a3c'], moonfeather: ['#efe0f2', '#c9b8ff', '#efe0f2', '#efe0f2', '#c9b8ff', '#ffe9a3']
};
function limb(c, x, y, a1, a2, wr, u, l, w, fill, col, isLeg, armId, time, legId, o = {}) {
  if (!c.hero) return drawLimb(x, y, a1, a2, wr, u, l, w, fill, col, isLeg, armId, time, legId);
  const L = LIMB[c.hero], fl = window.__metal.flat, C = i => fl || L[i], k = c.hero === 'cinderfist' ? 1.35 : c.hero === 'moonfeather' || c.hero === 'marionette' ? 0.72 : 0.95, W2 = w * k / 2;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a1); shape([[-W2, -1], [0, -W2 * 1.2, W2, -1], [W2 * 0.85, u], [-W2 * 0.85, u]], C(isLeg ? 3 : 0));
  if (c.hero === 'gilded' && !isLeg) { ctx.beginPath(); ctx.arc(0, 1, W2 * 1.75, Math.PI, 0); ctx.closePath(); ctx.fillStyle = C(1); ctx.fill(); ctx.stroke(); }
  if (c.hero === 'marionette' && !isLeg) { ctx.beginPath(); ctx.ellipse(0, 2.4, W2 * 1.65, 4.8, 0, 0, 7); ctx.fillStyle = C(0); ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 1.5; ctx.stroke(); }   // puff sleeve
  ctx.translate(0, u); ctx.rotate(a2); shape([[-W2 * 0.85, -1], [W2 * 0.85, -1], [W2 * (isLeg ? 0.8 : 1), l], [-W2 * (isLeg ? 0.8 : 1), l]], C(isLeg ? 4 : 1));
  if (c.hero === 'marionette' && isLeg && !fl) { ctx.fillStyle = '#6d3273'; for (let i = 0; i < 3; i++) ctx.fillRect(-W2 * 0.8, 2 + i * 4, W2 * 1.6, 2); }   // stripy stockings
  if (c.hero === 'marionette') dot(0, 0, W2 * 1.15, C(2), 1.4); else if (c.hero === 'cinderfist') stroke([[-W2 * 0.5, 2], [1, l * 0.4], [-1, l * 0.8]], fl || '#ff8a1f', 1.4); else dot(0, 0, W2 * 0.75, C(isLeg ? 3 : 0), 1.2);
  ctx.translate(0, l); ctx.rotate(wr);
  if (isLeg) { shape([[-W2 - 1, -3], [W2 + 0.5, -3], [W2 + 5, 1.5, W2 + 6, 4.6], [-W2 - 1.5, 4.6]], C(5)); }
  else if (c.hero === 'cinderfist') { const r = o.hit ? 14 : 11.5; shape([[-r, 0], [-r * 0.7, -r * 0.5], [r * 0.7, -r * 0.5], [r, r * 0.2], [r * 0.8, r * 1.3], [0, r * 1.55], [-r * 0.85, r * 1.2]], fl || '#5e4e48', 1.8); stroke([[-r * 0.5, r * 1.2], [-r * 0.4, r * 0.7]], fl || '#ff9a2a', 1.8); stroke([[r * 0.05, r * 1.35], [r * 0.05, r * 0.7]], fl || '#ff9a2a', 1.8); stroke([[r * 0.55, r * 1.15], [r * 0.45, r * 0.7]], fl || '#ff9a2a', 1.8); }
  else { dot(0, 2, W2 * 1.05 + 0.6, C(2), 1.4); if (o.front) WEAPON[c.hero] && WEAPON[c.hero](a1 + a2 + wr + (o.lean || 0), time, o, fl); }
  ctx.restore();
}
const WEAPON = {   // drawn in the hand. y = away from the arm. tot = how far the arm is turned
  inkwell(tot, t, o) { ctx.save(); ctx.translate(0, 3); if (!o.hit) ctx.rotate(-0.85); shape([[-2.4, -9], [2.4, -9], [2.8, 12], [-2.8, 12]], '#1b1c24', 1.4); ctx.fillStyle = '#e8b93a'; ctx.fillRect(-3.4, 10, 6.8, 3); shape([[-3.4, 13], [3.4, 13], [5.6, 24, 0.5, 47], [-5.6, 24, -3.4, 13]], '#f6dc8a', 1.4); stroke([[0.2, 26], [0.4, 44]], LINE, 1); dot(0.1, 25, 1.4, LINE); dot(0.5, 49 + (t * 0.05) % 6, 1.5, '#101118'); ctx.restore(); },
  thief(tot, t, o) { ctx.save(); ctx.translate(0, 3); if (!o.hit) ctx.rotate(-0.6); KNIFE(1); ctx.restore(); },
  gilded(tot, t, o) { ctx.save(); ctx.translate(0, 2); if (!o.hit) ctx.rotate(-0.55); shape([[-1.7, -30], [1.7, -30], [1.7, 36], [-1.7, 36]], '#8c1f22', 1.2); shape([[-5, 36], [5, 36], [8, 43], [0, 62], [-8, 43]], '#ffe08a', 1.6); stroke([[0, 39], [0, 56]], '#b57a10', 1.2); shape([[-4, 33], [4, 33], [4, 37], [-4, 37]], '#e0a81e', 1.1); ctx.restore(); },
  marionette(tot, t, o) { ctx.save(); ctx.rotate(-tot); const s = Math.sin(t * 0.004); for (const [w, c] of [[4, 'rgba(184,242,74,.22)'], [0.9, '#b8f24a']]) for (const q of [-3, -1, 1, 3]) stroke([[q, 2], [q * 2 + s * 4, 12, q * 1.6 + s * 7, 24]], c, w); ctx.restore(); },
  truce(tot, t, o) { ctx.save(); ctx.rotate(-tot); const x = o.hit ? 7 : 3; shape([[x - 4, -27], [x + 5, -24], [x + 9, 2, x + 5, 26], [x - 4, 30], [x, 2, x - 4, -27]], lit(-27, 30, '#eafffb', '#35c4b5'), 2); stroke([[x + 1, -22], [x + 4.4, 2, x + 1, 24]], '#ff8a3c', 2.4); dot(x + 3.4, 2, 3.4, '#fff', 1.3); ctx.restore(); },
  moonfeather(tot, t, o) { ctx.save(); ctx.translate(0, 3); for (const a of o.hit ? [-0.7, -0.35, 0, 0.35, 0.7] : [-0.35, 0, 0.35]) feather(0, 0, 22, a, '#ffffff'); ctx.restore(); }
};
function KNIFE(s) { shape([[-1.5 * s, -5 * s], [1.5 * s, -5 * s], [1.5 * s, 3 * s], [-1.5 * s, 3 * s]], '#6b4426', 1.1); shape([[-4 * s, 3 * s], [4 * s, 3 * s], [4 * s, 5 * s], [-4 * s, 5 * s]], '#c9a14a', 1); shape([[-2.4 * s, 5 * s], [2.4 * s, 5 * s], [2.2 * s, 15 * s], [0, 21 * s], [-2.2 * s, 15 * s]], '#e9eef2', 1.2); }

// ---------------- things behind the body: capes, wings, and the Marionette's wind-up key ----------------
function heroBack(c, f, v, t, lean) {
  const sp = Math.min(1, v.speed / 8), fl = window.__metal.flat;
  if (c.hero === 'inkwell' || c.hero === 'thief') {
    const b = 6 + sp * 24 + (v.air ? 8 : 0), w1 = Math.sin(t * 0.2) * (2 + sp * 4), len = c.hero === 'thief' ? 40 : 50; const A = fl || (c.hero === 'thief' ? '#6b1522' : '#14151b');
    shape([[-3, -68], [-14 - b * 0.4, -52, -15 - b + w1, -68 + len - sp * 12], [-11 - b * 0.8, -64 + len - sp * 9], [-8 - b * 0.7 - w1 * 0.5, -67 + len + 2 - sp * 7], [-4 - b * 0.4, -64 + len - sp * 4], [4, -34], [6, -66]], A, 1.6);
    if (c.hero === 'inkwell' && !fl) stroke([[-15 - b + w1 + 1, -69 + len - sp * 12], [-13 - b * 0.4, -52, -4, -66]], '#f4f1e8', 2);
  } else if (c.hero === 'moonfeather') {
    const fp = Math.sin(t * (v.air ? 0.5 : 0.12)) * (v.air ? 0.4 : 0.1); for (const [q, L0] of [[1, 0.86], [0, 1]]) for (let i = 0; i < 6; i++) feather(-5, -56, (44 - i * 4.4) * L0, 2.35 - i * 0.29 + fp * (1 - i * 0.1) + q * 0.16, fl || (q ? '#cfc6f7' : '#ffffff'));
  } else if (c.hero === 'marionette') {   // spins slowly standing still, faster running, like mad during the power move
    const an = t * 0.05 + f.walk * 1.6 + (f.pow ? f.pow.t * 0.9 : 0) + (f.keySpin || 0), k = Math.cos(an), B = fl || '#e2b13c', D = fl || '#8a6212';
    ctx.save(); ctx.translate(-13, -52); ctx.rotate(lean); shape([[-13, -2], [3, -2], [3, 2], [-13, 2]], D, 1.3);
    for (const s of [-1, 1]) { const y = s * 9 * k; ctx.beginPath(); ctx.ellipse(-16, y, 5.4, Math.max(1.6, Math.abs(8 * k)), 0, 0, 7); ctx.fillStyle = s * k > 0 ? B : D; ctx.fill(); ctx.strokeStyle = LINE; ctx.lineWidth = 1.7; ctx.stroke(); if (Math.abs(k) > 0.35) { ctx.beginPath(); ctx.ellipse(-16, y, 2.3, 3.6 * Math.abs(k), 0, 0, 7); ctx.fillStyle = fl || '#3a1840'; ctx.fill(); ctx.stroke(); } }
    dot(-15, 0, 3, D, 1.2); ctx.restore();
  }
}
function heroChest(c, f, t) {   // same space as the robot chest: hips at 0, shoulders at -35
  const fl = window.__metal.flat, F = q => fl || q;
  if (c.hero === 'inkwell') { shape([[-12, 1], [-15, -28], [-9, -35], [10, -35], [15, -28], [12, 1]], F('#1b1c24'), 1.7); shape([[0, -35], [10, -35], [15, -28], [12, 1], [0, 1]], F('#f4f1e8'), 1.2); shape([[0, -27], [4.4, -18], [0, -8], [-4.4, -18]], F('#e8b93a'), 1.1); ctx.fillStyle = F('#e8b93a'); ctx.fillRect(-12, -3, 24.5, 3.6); shape([[-9, 0], [10, 0], [12, 12], [1, 8], [-10, 12]], F('#f4f1e8'), 1.4); }
  else if (c.hero === 'cinderfist') { shape([[-15, 3], [-23, -24], [-15, -37], [-3, -34], [8, -38], [21, -29], [16, 3]], fl || lit(-38, 3, '#7d6a62', '#2b2221'), 1.9); for (const q of [[[-16, -26], [-8, -20], [-10, -10]], [[16, -28], [9, -19], [13, -8]], [[-8, -20], [2, -17], [9, -19]], [[2, -17], [0, -3]]]) stroke(q, F('#ff8a1f'), 2); dot(1.6, -17, 4.6, F('#ffd23a'), 1.2); }
  else if (c.hero === 'thief') { shape([[-10, 1], [-13, -28], [-7, -35], [9, -35], [13, -27], [10, 1]], F('#2f2a36'), 1.6); shape([[-13, -28], [-7, -36], [9, -36], [13, -27], [6, -24], [2, -20], [-6, -25]], F('#e0a526'), 1.4); stroke([[-10, -24], [10, -4]], F('#7a4a26'), 3.6); for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(-5 + i * 5.4, -19 + i * 5.4); ctx.rotate(-0.8); ctx.scale(0.62, 0.62); fl || KNIFE(1); ctx.restore(); } shape([[-10, -2], [10, -2], [12, 8], [2, 5], [-9, 9]], F('#8e1f2c'), 1.4); }
  else if (c.hero === 'gilded') { shape([[-14, 1], [-19, -27], [-12, -36], [12, -36], [19, -27], [14, 1]], fl || lit(-36, 0, '#fff0b0', '#c98a10'), 1.8); stroke([[-12, -20], [1, -13, 13, -20]], F('#a86c0a'), 1.6); shape([[1, -33], [6, -27], [1, -21], [-4, -27]], F('#d8433b'), 1.2); for (const q of [-9, -3, 3, 9]) shape([[q - 3, 0], [q + 3, 0], [q + 3.4, 9], [q - 3.4, 9]], F('#8c1f22'), 1.1); }
  else if (c.hero === 'marionette') {   // corset, bell skirt, petticoat
    const q = Math.sin(t * 0.14) * 1.5 - Math.min(5, Math.abs(f.vx) * 0.5); shape([[-6, -14], [-13, -4, -19 + q, 10], [-14, 14, -9, 11], [-5, 15, 0, 12], [5, 15, 10, 11], [15, 14, 19 + q * 0.6, 9], [13, -4, 8, -14]], F('#f3ecdf'), 1.4);
    shape([[-6, -15], [-13, -5, -18 + q, 6], [-12, 10, -7, 7], [-2, 11, 2, 8], [8, 11, 12, 7], [16, 9, 18 + q * 0.6, 5], [13, -5, 8, -15]], fl || lit(-15, 8, '#7a3d80', '#3a1444'), 1.6); if (!fl) stroke([[-17 + q, 4], [-12, 7.6, -7, 4.8], [-2, 8.6, 2, 5.6], [8, 8.6, 12, 4.8], [15, 6, 17 + q * 0.6, 3.4]], '#b8f24a', 1.5);
    shape([[-6.4, -14], [-10, -27], [-6, -34], [8, -34], [11.4, -27], [8.4, -14]], fl || lit(-34, -14, '#8a4a94', '#43194f'), 1.6); shape([[-6, -34], [0, -30, 8, -34], [6, -37], [-4, -37]], F('#f3ecdf'), 1.1); for (const y of [-27, -23, -19]) { stroke([[0, y], [6, y + 2.6]], F('#b8f24a'), 1); stroke([[6, y], [0, y + 2.6]], F('#b8f24a'), 1); }
  }
  else if (c.hero === 'truce') { shape([[-14, 2], [-18, -27], [-12, -36], [12, -36], [18, -27], [13, 2]], fl || lit(-36, 2, '#4fd4c6', '#157169'), 1.7); shape([[-3, -36], [5, -36], [6, 2], [-2, 2]], F('#ffffff'), 1.1); shape([[-14, -4], [13, -4], [13, 1.4], [-14, 1.4]], F('#ff8a3c'), 1.3); shape([[-15, -30], [-8, -30], [-8, -23], [-15, -23]], F('#ff8a3c'), 1); }
  else { shape([[-7, 0], [-8, -20], [-10, -31], [-4, -35], [7, -35], [11, -30], [8, -18], [7, 0]], fl || lit(-35, 0, '#ffffff', '#b8a9f2'), 1.4, '#4b3f8a'); const sw = Math.sin(t * 0.15) * 2 - Math.min(5, Math.abs(f.vx) * 0.6); for (let i = 0; i < 9; i++) feather(-8 + i * 2, -3, 17 - Math.abs(i - 4) * 0.8, 0.62 - i * 0.155 - sw * -0.03, fl || (i % 2 ? '#ffffff' : '#ddd5ff')); dot(1, -26, 2.4, F('#ffe9a3'), 1); }
  // belt gem = power gauge
  const full = f.meter >= 100, gy = c.hero === 'moonfeather' ? -6 : c.hero === 'marionette' ? -13.5 : -1; dot(1, gy, 4.4, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(1, gy); ctx.arc(1, gy, 3.2, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill();
}

// ---------------- their power moves ----------------
const edgeX = (x, m = Game.floor(), pad = 30) => clamp(x, m.x - m.w / 2 + pad, m.x + m.w / 2 - pad);
Object.assign(POWERS, {
  ink: { step(f, t) { f.vx *= 0.7; if (t === 12) { shots.push({ k: 'inkwave', by: f, x: f.x, d: f.face, t: 0, hit: new Set(), y: Game.floor().y }); Sound.boom(); Game.shake(14); } return t > 58; } },
  lava: { step(f, t) {
    const m = Game.floor(); f.vx = 0; if (t < 12 && !f.ground) f.vy = 24;
    if (t === 12) { Game.blast(f.x + f.face * 30, f.y - 6, 90, '#ff7a1a'); Game.shake(20); } if (t >= 18 && t <= 58 && t % 10 === 8) { const o = pick(Game.foes(f)); shots.push({ k: 'geyser', by: f, x: edgeX(o ? o.x + o.vx * 9 : m.x + rand(-1, 1) * m.w * 0.4), y: m.y, t: 0, hit: new Set(), big: t > 50 }); } return t > 92; } },
  knives: { step(f, t) {
    f.vy = 0; f.vx = 0; const m = Game.floor(), o = Game.foes(f)[Math.floor(t / 11) % Math.max(1, Game.foes(f).length)];
    if (t % 11 === 3 && t < 47) { for (let i = 0; i < 6; i++) fx.push({ k: 'smoke', x: f.x + rand(-20, 20), y: f.y - rand(10, 80), r: rand(12, 22), t: 0, life: 22 }); const s = Math.floor(t / 11) % 2 ? 1 : -1; f.ground = null; f.x = edgeX((o ? o.x : m.x) + s * 230); f.y = m.y - rand(90, 230); f.face = -s; Sound.dodge(); }
    if (t % 11 === 9 && t < 47 && o) { const a = Math.atan2(o.y - 46 - (f.y - 60), o.x - f.x); shots.push({ k: 'knife', by: f, x: f.x, y: f.y - 60, vx: Math.cos(a) * 25, vy: Math.sin(a) * 25, a, t: 0, last: t > 40 }); Sound.swing(); } return t > 60; } },
  spear: { step(f, t) { f.vx *= 0.7; f.vy = Math.min(f.vy, 1); if (t === 14) { shots.push({ k: 'bigspear', by: f, x: f.x - f.face * 160, y: f.y - 58, d: f.face, t: 0, hit: new Set() }); Sound.power(); Game.shake(18); } return t > 52; } },
  strings: { step(f, t) {
    if (t === 1) { const below = G.plats.some(p => p.y >= f.y - 4 && Math.abs(p.x - f.x) < p.w / 2); f.lift = null; if (Orb.on() && f.y < -230) f.lift = G.plats[0]; else if (!f.ground && !below) { let d = 1e9; for (const p of G.plats) { const x = clamp(f.x, p.x - p.w / 2 + 50, p.x + p.w / 2 - 50), q = Math.hypot(x - f.x, (p.y - f.y) * 0.8) + (p.mx || p.pi ? 300 : 0); if (p.w > 110 && q < d && !G.plats.some(o => o !== p && o.solid && Math.abs(x - o.x) < o.w / 2 + 20 && o.y < p.y - 20 && o.y + (o.d || 120) > p.y - 90)) { d = q; f.lift = p; } } } }   // over a drop: the strings catch the top of the page and carry you back
    if (f.lift && t < 74) { const p = f.lift, s = Math.sign(f.x - p.x) || 1, under = f.y > p.y - 30, e = Math.abs(f.x - p.x) - p.w / 2, tx = !under ? clamp(f.x, p.x - p.w / 2 + 60, p.x + p.w / 2 - 60) : p.solid && e < 46 ? p.x + s * (p.w / 2 + 50) : f.x; f.vx = clamp((tx - f.x) * 0.16, -24, 24); f.vy = clamp((p.y - 90 - f.y) * 0.16, -24, 8) - TUNE.gravity; f.ground = null; f.ledge = 0; f.fall = 4; } else { f.lift = null; f.vx *= 0.7; f.vy = Math.min(f.vy, 0.5) * 0.6; } if (t === 8) { f.strs = Game.foes(f).filter(o => !(o.inv > 0)); Sound.power(); }
    if (t > 14 && t < 58 && f.strs) for (const o of f.strs) { if (o.dead > 0 || o.stocks <= 0) continue; const tx = f.x + f.face * 90, ty = f.y - 130; o.stun = Math.max(o.stun, 4); o.ground = null; o.ledge = 0; o.vx = clamp((tx - o.x) * 0.1, -30, 30); o.vy = clamp((ty - o.y) * 0.1, -26, 26); if (t % 12 === 0) { o.pct += 1; Sound.tick(); } }
    if (t === 58) { for (const o of f.strs || []) if (!(o.dead > 0) && o.stocks > 0) Game.hit(f, o, 18, 9, 0.088, 52, f.face); f.strs = null; Game.blast(f.x + f.face * 90, f.y - 110, 150, '#b8f24a'); Game.shake(22); } return t > 74; } },
  timeout: { step(f, t) {
    f.vx = 0; f.vy = Math.min(f.vy, 0.4); if (t === 10 || t === 46) { shots.push({ k: 'dome', by: f, x: f.x, y: f.y - 46, t: 0, big: t > 20 }); Game.area(f, f.x, f.y - 46, t > 20 ? 250 : 170, t > 20 ? 15 : 7, t > 20 ? 10 : 4, t > 20 ? 0.08 : 0, 0, 0, true); Game.shake(18); Sound.boom(); }
    if (t % 3 === 0 && f.pct > 0) { f.pct = Math.max(0, f.pct - 1); if (t % 9 === 0) Game.pop(f.x + rand(-30, 30), f.y - rand(60, 120), '+', '#7dffb0'); } return t > 66; } },
  feathers: { step(f, t) {
    f.vx *= 0.9; f.vy = t < 14 ? -4 : Math.sin(t * 0.2) * 0.6; f.ground = null; if (t >= 14 && t % 10 === 4 && t < 66) { for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + t * 0.21; shots.push({ k: 'plume', by: f, x: f.x + Math.cos(a) * 34, y: f.y - 55 + Math.sin(a) * 34, vx: Math.cos(a) * 11, vy: Math.sin(a) * 11, t: 0, last: t > 56 }); } Sound.swing(); } return t > 74; } }
});
const near = (s, o, r) => Math.hypot(o.x - s.x, o.y - 46 * o.size - s.y) < r + 26 * o.size;
const lapOf = s => 3 * G.st.orb[G.st.orb[s.ok] ? s.ok : 0].r * 6.2832 / 15;   // how long the ink wave takes to go three times round a planet
const SHOT = {   // moving pieces of the attacks. return false = finished
  inkwave(s) { s.x += s.d * 15; const m = Game.floor(); for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 75 && o.y > m.y - 175 && o.y < m.y + 60) { s.hit.add(o); const inv0 = o.inv || o.dodge; Game.hit(s.by, o, 24, 9, 0.088, 48, s.d); if (Orb.on() && !(inv0 > 0)) s.t = Math.max(s.t, Math.ceil(lapOf(s)) - 17); } return Orb.on() ? s.t < lapOf(s) : Math.abs(s.x - m.x) < m.w / 2 + 160; },   // a planet has no edge to run off: it goes round three times, or until it hits somebody
  geyser(s) { if (s.t === 16) { Sound.boom(); Game.shake(9); } if (s.t >= 16 && s.t < 30) for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 58 && o.y < s.y + 20 && o.y > s.y - 330) { s.hit.add(o); Game.hit(s.by, o, 13, 7.5, 0.075, 80, Math.sign(o.x - s.x) || 1); } return s.t < 40; },
  knife(s) { s.x += s.vx; s.y += s.vy; for (const o of Game.foes(s.by)) if (near(s, o, 14)) { Game.hit(s.by, o, 9, s.last ? 8 : 4, s.last ? 0.085 : 0.03, 40, Math.sign(s.vx)); return false; } return s.t < 60; },
  bigspear(s) { s.x += s.d * 27; for (const o of Game.foes(s.by)) if (!s.hit.has(o) && Math.abs(o.x - s.x) < 150 && Math.abs(o.y - 46 * o.size - s.y) < 78) { s.hit.add(o); Game.hit(s.by, o, 25, 9.5, 0.09, 34, s.d); } return s.t < 62; },
  dome(s) { return s.t < 34; },
  plume(s) { s.x += s.vx; s.y += s.vy; for (const o of Game.foes(s.by)) if (near(s, o, 10)) { Game.hit(s.by, o, 4, s.last ? 7 : 1.5, s.last ? 0.07 : 0, 45, Math.sign(s.vx) || 1); return false; } return s.t < 42; }
};
const SHOTART = {
  inkwave(s, t) {
    const m = Game.floor(), y = m.y + 6, d = s.d, end = Orb.on() ? clamp((lapOf(s) - s.t) / 16, 0, 1) : 1, h = Math.min(1, s.t / 9) * 165 * end; ctx.translate(s.x, y); ctx.scale(d, 1);
    ctx.globalAlpha = 0.85; ctx.fillStyle = '#0e0f15'; ctx.fillRect(-Math.min(700, s.t * 15) * end, -10, Math.min(700, s.t * 15) * end, 12); ctx.globalAlpha = 1;
    shape([[-150, 0], [-60, -h * 0.35, -30, -h * 0.9], [0, -h * 1.25, 62, -h * 0.98], [92, -h * 0.72, 62, -h * 0.56], [66, -h * 0.76, 38, -h * 0.76], [6, -h * 0.6, 28, -h * 0.2], [40, 0, 74, 0]], '#0e0f15', 5, '#f4f1e8');
    for (let i = 0; i < 9; i++) dot(-20 + seeded(i) * 110, -h * (0.7 + seeded(i + 4) * 0.6) + Math.sin(t * 0.4 + i) * 10, 3 + seeded(i + 8) * 7, '#0e0f15');
    if (h > 120) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(12, -h * 0.82, 9, 6, 0.3, 0, 7); ctx.ellipse(38, -h * 0.86, 8, 5, 0.3, 0, 7); ctx.fill(); dot(16, -h * 0.82, 3, '#0e0f15'); dot(41, -h * 0.86, 3, '#0e0f15'); }   // the wave has eyes
  },
  geyser(s, t) {
    if (s.t < 16) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(s.t); ctx.fillStyle = '#ff7a1a'; ctx.beginPath(); ctx.ellipse(s.x, s.y + 3, 20 + s.t * 3, 8, 0, 0, 7); ctx.fill(); return; }
    const k = s.t < 21 ? (s.t - 16) / 5 : clamp((40 - s.t) / 10, 0, 1), h = 330 * Math.min(1, (s.t - 15) / 5), w = 56 * k;
    for (const [c, q] of [['#c22a08', 1.15], ['#ff7a1a', 0.86], ['#ffd23a', 0.5], ['#fff6cf', 0.22]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(s.x - w * q * 1.3, s.y + 4); for (let i = 0; i <= 8; i++) ctx.lineTo(s.x - w * q + Math.sin(i * 1.9 + t * 0.7) * 9, s.y - h * i / 8); ctx.arc(s.x, s.y - h, w * q * 1.25, Math.PI, 0); for (let i = 8; i >= 0; i--) ctx.lineTo(s.x + w * q + Math.sin(i * 2.3 + t * 0.7) * 9, s.y - h * i / 8); ctx.closePath(); ctx.fill(); }
    for (let i = 0; i < 7; i++) { const u = ((s.t - 16) / 24 + seeded(i + s.x)) % 1; dot(s.x + (seeded(i * 3 + s.x) - 0.5) * 230 * u, s.y - h * (1 + 0.25 * Math.sin(u * 3.1)) + u * u * 260, 9 * (1 - u) + 3, '#3a2a26', 2); }
  },
  knife(s) { ctx.translate(s.x, s.y); ctx.rotate(s.a - 1.5708); ctx.globalAlpha = 0.5; ctx.fillStyle = '#ff5a5f'; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(0, -110); ctx.lineTo(5, 0); ctx.fill(); ctx.globalAlpha = 1; KNIFE(2.4); },
  bigspear(s, t) { ctx.translate(s.x, s.y); ctx.scale(s.d, 1); const g = ctx.createLinearGradient(-480, 0, 0, 0); g.addColorStop(0, 'rgba(255,201,40,0)'); g.addColorStop(1, 'rgba(255,225,120,.85)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-480, 0); ctx.lineTo(0, -62); ctx.lineTo(0, 62); ctx.fill(); shape([[-240, -11], [40, -11], [40, 11], [-240, 11]], '#8c1f22', 5); shape([[30, -22], [58, -22], [58, 22], [30, 22]], '#e0a81e', 5); shape([[56, -46], [100, -58], [215, 0], [100, 58], [56, 46], [72, 0]], '#ffdf7a', 6); stroke([[84, 0], [180, 0]], '#c98a10', 6); shape([[74, -34], [102, -46], [172, -9]], '#fff6d2', 0); },
  dome(s) { const k = Math.min(1, s.t / 9), r = (s.big ? 250 : 170) * (1 - (1 - k) ** 3); ctx.globalAlpha = clamp((34 - s.t) / 16, 0, 1); ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, 7); ctx.fillStyle = 'rgba(80,225,210,.32)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.stroke(); ctx.strokeStyle = '#ff8a3c'; ctx.lineWidth = 5; ctx.setLineDash([34, 22]); ctx.beginPath(); ctx.arc(s.x, s.y, r * 0.86, s.t * 0.08, s.t * 0.08 + 6.28); ctx.stroke(); ctx.setLineDash([]); },
  plume(s) { ctx.translate(s.x, s.y); ctx.rotate(Math.atan2(s.vy, s.vx) - 1.5708); ctx.scale(1.5, 1.5); ctx.globalAlpha = clamp((42 - s.t) / 8, 0, 1); feather(0, -20, 40, 0, '#ffffff'); }
};
function drawStrings(f, t) {   // the Marionette's strings reach everyone on the stage
  if (f.pow && (f.lift || (Net.guest && !f.ground && f.vy < -1.5)) && (f.pow.as || f.c.move) === 'strings') { ctx.save(); ctx.lineCap = 'round'; for (const [q, y] of [[-24, 72], [0, 112], [24, 72]]) { ctx.beginPath(); ctx.moveTo(f.x + q, f.y - y * f.size); ctx.quadraticCurveTo(f.x + q * 2 + Math.sin(t * 0.3 + q) * 10, f.y - 400, f.x + q * 2.4, f.y - 1500); for (const [w, c] of [[15, 'rgba(184,242,74,.16)'], [8, 'rgba(184,242,74,.3)'], [2.8, '#d4ff78']]) { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke(); } } ctx.restore(); }
  if (!f.strs) return; const n = f.pow ? f.pow.t : 0; ctx.save(); ctx.lineCap = 'round';   // the glow is a wide see-through line under each string. Real blur is slow
  for (const o of f.strs) { if (o.dead > 0 || o.stocks <= 0) continue; const k = clamp((n - 8) / 7, 0, 1), hx = f.x + f.face * 34, hy = f.y - 112; for (const [ax, ay] of [[-22, -70], [22, -70], [0, -112], [-10, -10], [12, -10]]) { const ex = lerp(hx, o.x + ax * o.size, k), ey = lerp(hy, o.y + ay * o.size, k); ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo((hx + ex) / 2, Math.min(hy, ey) - 50 + Math.sin(t * 0.5 + ax) * 14, ex, ey); for (const [w, c] of [[15, 'rgba(184,242,74,.16)'], [8, 'rgba(184,242,74,.3)'], [2.8, '#d4ff78']]) { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke(); } } }
  ctx.restore();
}
