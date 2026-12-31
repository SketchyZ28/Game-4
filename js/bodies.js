// =========================================================
// BODIES.JS - real bodies for Amelia, Tommy, Buddy Dude and the Masked Maniac. They used to borrow a robot's.
// Their heads are still drawn in art.js. Everything below the chin is here.
// =========================================================
const FURRY = {   // fur, dark, light, line, how thick, claws
  amelia: { fur: '#7a6650', hi: '#957f64', dark: '#4a3a2b', light: '#cdb492', line: '#1c1712', dark2: '#66543f', w: 0.92 },
  tommy: { fur: '#949ba3', hi: '#b2b9c0', dark: '#616970', light: '#e4e7ea', line: '#1d2024', dark2: '#747b84', w: 1.16 },
  buddy: { fur: '#90c3f2', hi: '#b4dafb', dark: '#4f8de0', light: '#e2f2ff', line: '#1d4fb8', w: 1 }
};
for (const id of ['amelia', 'tommy', 'buddy', 'maniac']) { const c = FIGHTERS.find(f => f.id === id); c.hero = id; LIMB[id] = ['#888', '#888', '#888', '#888', '#888', '#888']; }
LIMB.maniac = ['#4b2478', '#23263a', '#15161f', '#2c3050', '#23263a', '#121320'];   // built like the Hooded Thief: sleeve, forearm, glove, thigh, shin, boot
WEAPON.maniac = function (tot, t, o) {   // blue fire off the knuckles
  ctx.save(); ctx.rotate(-tot); const h = o.hit ? 20 : 11; for (let i = 0; i < 4; i++) { const q = i * 3 - 4.5, w = Math.sin(t * 0.06 + i * 1.8) * 3; shape([[q - 2.8, 1], [q - 2 + w * 0.4, -h * 0.5, q + w, -h - (i % 2) * 5], [q + 2.4, -h * 0.4, q + 2.8, 1]], i % 2 ? '#8fd0ff' : '#2f7fe0', 0); } ctx.restore(); for (const q of [-2.6, 0.4, 3.2]) dot(q, 5, 1, '#f2c12e');
};
// Tommy lifts. Shapes that bulge and pinch in at the joints, a shadow down the back edge, and a line where two muscles meet (the way Captain Koon is drawn)
function hunk(pts, F, fl, inner, open) {   // open: only draw this much of the outline, so fur runs into fur
  shape(pts, fl || F.dark2, 0); if (!fl) { ctx.save(); ctx.beginPath(); pts.forEach((p, i) => p.length === 2 ? (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])) : ctx.quadraticCurveTo(p[0], p[1], p[2], p[3])); ctx.closePath(); ctx.clip(); ctx.save(); ctx.translate(2.6, -0.8); shape(pts, F.fur, 0); ctx.restore(); inner(); ctx.restore(); } if (open) stroke(open, F.line, 1.8); else shape(pts, null, 1.8, F.line);
}
function buff(u, l, a2, wr, leg, F, fl, o) {
  const K = F.line, D = F.dark, H = F.hi, band = (y, x0, x1) => stroke([[x0, y], [(x0 + x1) / 2, y + 2, x1, y]], D, 2.1);
  const low = leg ? [[-4.8, -3], [4.8, -3], [6.4, l * 0.35, 3.8, l + 1], [-3.8, l + 1], [-4.4, l * 0.75], [-10, l * 0.36, -4.8, -3]] : [[-4.6, -3], [4.6, -3], [8.6, l * 0.24, 3.7, l + 1], [-3.7, l + 1], [-7.6, l * 0.34, -4.6, -3]];
  const up = leg ? [[-7.6, -2], [-5, -8.6, 1, -8.6], [8.4, -8.8, 9.4, -2], [10.6, u * 0.5, 5, u - 1], [0, u + 5.4, -4.8, u - 1], [-9.6, u * 0.5, -7.6, -2]] : [[-6.6, -1], [-6.6, -8.4, 0.4, -8.4], [7.6, -8, 6.6, 0.4], [10.6, u * 0.56, 4.6, u - 1], [0, u + 5, -4.6, u - 1], [-8.4, u * 0.52, -6.6, -1]];
  ctx.save(); ctx.translate(0, u); ctx.rotate(a2); hunk(low, F, fl, () => { band(l * 0.26, -9, -1.6); band(l * 0.58, -7, -1); stroke(leg ? [[-1.6, l * 0.1], [-4.6, l * 0.45, -1.4, l * 0.74]] : [[1.2, l * 0.02], [4.4, l * 0.32, 1.6, l * 0.72]], F.dark2, 1.5); stroke(leg ? [[2.6, l * 0.1], [3.6, l * 0.4, 2.2, l * 0.8]] : [[4.2, l * 0.08], [5.6, l * 0.24, 4, l * 0.5]], H, 1.6); }); ctx.restore();
  hunk(up, F, fl, () => { band(u * 0.34, -10, -2); band(u * 0.66, -9, -2); if (leg) { stroke([[0.6, u * 0.12], [4.6, u * 0.42, 1.4, u * 0.86]], F.dark2, 1.6); stroke([[5, u * 0.08], [7.4, u * 0.36, 4.6, u * 0.66]], H, 1.9); } else { stroke([[-5.4, u * 0.2], [1.2, u * 0.42, 6.2, u * 0.02]], F.dark2, 1.7); stroke([[1, u * 0.4], [6.4, u * 0.56, 2.4, u * 0.9]], F.dark2, 1.5); stroke([[-1.6, -5.4], [3.4, -6.4, 4.6, -2.4]], H, 2); } }, leg && hip.now ? [[8.2, -6], [11.2, u * 0.4, 5, u - 1], [0, u + 5.4, -4.8, u - 1], [-8.6, u * 0.62, -7.6, u * 0.3]] : null);   // shoulder cap, then the bicep under it
  ctx.translate(0, u); ctx.rotate(a2); if (leg && !fl) { ctx.beginPath(); ctx.arc(1.2, 0.4, 3.4, -1.2, 1.5); ctx.strokeStyle = F.dark2; ctx.lineWidth = 1.5; ctx.stroke(); } ctx.translate(0, l); ctx.rotate(wr);
  if (leg) { shape([[-6.6, -4], [4.6, -5], [14, -3, 14, 2.4], [14, 4.8, 11, 4.8], [-6.6, 4.8], [-9.6, 1, -6.6, -4]], fl || F.light, 1.8, K); if (!fl) { stroke([[-6, 3], [6, 3]], '#b4bac2', 2); for (const q of [6, 10]) stroke([[q, 0.4], [q + 0.8, 4]], K, 1.1); } }
  else { const r = o.hit ? 8.4 : 7; dot(0, 2.6, r, fl || '#b4bac2', 1.8); if (!fl) { dot(0.9, 1.9, r - 1.7, F.light); for (const q of [-2.8, 0.2, 3]) stroke([[q, r - 2.6], [q, r + 0.8]], K, 1.1); if (o.front && o.hit) for (const q of [-3.8, 0, 3.8]) shape([[q - 1.3, r + 1.4], [q + 1.3, r + 1.4], [q + 0.3, r + 9]], '#fff', 0.9, K); } }
}
const hip = { leg: null, tail: null, wag() { const q = hip.tail; hip.tail = null; if (q && q[1] === ctx) { ctx.save(); ctx.setTransform(q[2]); q[0](); ctx.restore(); } },   // the cats: far leg, body, tail, near leg
  now: false, draw() { const q = hip.leg; if (!q || q[2] !== ctx) return; hip.leg = null; hip.now = true; ctx.save(); ctx.setTransform(q[1]); try { limb(...q[0]); } finally { ctx.restore(); hip.now = false; } } };
const limbB = limb, bar = (pts, c, w, line, e = 3) => { stroke(pts, line, w + e); stroke(pts, c, w); };
limb = function (c, x, y, a1, a2, wr, u, l, w, fill, col, isLeg, armId, time, legId, o = {}) {
  const F = FURRY[c.hero], fl = window.__metal.flat; if (!F) return limbB(c, x, y, a1, a2, wr, u, l, w, fill, col, isLeg, armId, time, legId, o);
  if (isLeg && x === 5 && c.hero === 'buddy') hip.wag();
  if (isLeg && x === 5 && !hip.now && (c.hero === 'tommy' || c.hero === 'amelia')) { hip.leg = [arguments, ctx.getTransform(), ctx]; return; }   // fur is not a shirt: the near leg goes in front of the tummy, so heroChest draws it
  ctx.save(); ctx.translate(x, y); ctx.rotate(a1);
  if (F) {   // soft arms and legs, stripes on the cats, and paws
    const B = c.hero === 'buddy', C = fl || F.fur, D = fl || F.dark, W = (isLeg ? 10.4 : 8.6) * F.w, K = F.line, shorts = B && isLeg, stripe = (q, n) => { if (fl || B) return; for (let i = 0; i < n; i++) stroke([[-W * 0.46, q + i * 4.6], [0, q + 1.4 + i * 4.6, W * 0.3, q + i * 4.6]], D, 1.9); };
    if (c.hero === 'tommy') { buff(u, l, a2, wr, isLeg, F, fl, o); ctx.restore(); return; }
    if (isLeg && !B) { shape([[-6, -2], [-4, -7.4, 1, -7.2], [6.6, -7, 6.8, -1], [7.2, u * 0.55, W * 0.45, u], [-W * 0.45, u], [-7, u * 0.5, -6, -2]], C, hip.now ? 0 : 1.7, K); if (hip.now) { stroke([[6.3, -4], [7.8, u * 0.5, W * 0.45, u]], K, 1.7); stroke([[-W * 0.45, u], [-6.4, u * 0.7, -6.2, u * 0.34]], K, 1.7); } if (!fl) stroke([[3.6, -5.6], [5.4, 0, 3.6, u * 0.6]], F.hi, 1.6); } else bar([[0, 0], [0, u]], C, W, K); stripe(u * 0.32, 2); if (shorts) { shape([[-W * 0.86, -4], [W * 0.86, -4], [W * 0.95, u * 0.78], [-W * 0.95, u * 0.78]], fl || '#ff8a3c', 1.7, K); if (!fl) { stroke([[-W * 0.8, u * 0.62], [W * 0.8, u * 0.62]], '#fff', 2); dot(-1, u * 0.22, 2.2, '#ffe14d'); } }
    ctx.translate(0, u); ctx.rotate(a2); bar([[0, 0], [0, l - 1]], C, W * 0.84, K); stroke([[0, -2], [0, 2]], C, W * 0.84); stripe(l * 0.2, 2); ctx.translate(0, l); ctx.rotate(wr);
    if (isLeg) { const n = B ? 21 : 13; shape([[-6, -4], [4, -5], [n, -3, n, 2.4], [n, 4.8, n - 3, 4.8], [-6, 4.8], [-9, 1, -6, -4]], fl || (B ? F.fur : F.light), 1.7, K); if (!fl) { for (const q of [n - 8, n - 4]) stroke([[q, 0.6], [q + 0.8, 4]], K, 1.1); if (B) dot(1, 1.6, 2.6, F.light); } }
    else { const r = (o.hit ? 7.6 : 6.4) * (B ? 0.95 : F.w); dot(0, 2.4, r, fl || (B ? F.fur : F.light), 1.7); if (!fl) { for (const q of [-2.4, 1.4]) stroke([[q, r - 1.4], [q, r + 1.2]], K, 1); if (!B && o.front && (o.hit || c.id === 'amelia')) for (const q of [-3.6, 0, 3.6]) shape([[q - 1.3, r + 1], [q + 1.3, r + 1], [q + 0.3, r + (o.hit ? 9 : 5)]], '#fff', 0.9, K); } }
  } ctx.restore();
};
const heroBackB = heroBack, heroChestB = heroChest;
heroBack = function (c, f, v, t, lean) { if (FURRY[c.hero]) hip.tail = [() => tail9(c, f, v, t, lean), ctx, ctx.getTransform()]; else if (c.hero !== 'maniac') heroBackB(c, f, v, t, lean); };
function tail9(c, f, v, t, lean) {
  const F = FURRY[c.hero], fl = window.__metal.flat, b = Math.min(1, v.speed / 8), C = fl || F.fur; if (c.hero === 'buddy') { dot(-15 - b * 2, -36 + Math.sin(t * 0.3) * 0.8, 7.4, fl || '#f4faff', 1.7); return; }
  const big = c.hero === 'tommy', s = Math.sin(t * (c.hero === 'amelia' ? 0.11 : 0.06)), W = big ? 10 : 7.4, P = [[big ? -8.6 : -6.4, -36], [-25 - b * 8, -31 - s * 2.4], [-32 - b * 7, -50 - s * 5 + b * 21], [-27 - b * 30 + s * 6 * (1 - b), -75 + b * 41 + s * 5 * b]], q = k => { const u = 1 - k; return [0, 1].map(i => u * u * u * P[0][i] + 3 * u * u * k * P[1][i] + 3 * u * k * k * P[2][i] + k * k * k * P[3][i]); };
  const N = 16, A = [], B2 = [], M = []; for (let i = 0; i <= N; i++) { const k = i / N, [x, y] = q(k), [x2, y2] = q(Math.min(1, k + 0.02)), [x1, y1] = q(Math.max(0, k - 0.02)), d = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / d, ny = (x2 - x1) / d, h = W * 0.5 * (1 + 0.42 * Math.max(0, 1 - k * 3.2)); A.push([x + nx * h, y + ny * h]); B2.push([x - nx * h, y - ny * h]); M.push([x, y, nx, ny, h]); }
  const e = M[N], tip = [[e[0] + e[2] * e[4] - e[3] * -e[4] * 0.9, e[1] + e[3] * e[4] - e[2] * e[4] * 0.9], [e[0] - e[2] * e[4] - e[3] * -e[4] * 0.9, e[1] - e[3] * e[4] - e[2] * e[4] * 0.9]], round = [[tip[0][0], tip[0][1], (tip[0][0] + tip[1][0]) / 2, (tip[0][1] + tip[1][1]) / 2], [tip[1][0], tip[1][1], B2[N][0], B2[N][1]]];
  hunk([...A, ...round, ...[...B2].reverse(), [M[0][0] + W * 0.62, M[0][1] + 1, A[0][0], A[0][1]]], F, fl, () => { for (const i of [5, 7, 9, 11, 13]) { const [x, y, nx, ny, h] = M[i]; stroke([[x + nx * h * 1.1, y + ny * h * 1.1], [x - nx * h * 1.1, y - ny * h * 1.1]], F.dark, 2.6); } stroke([[M[14][0], M[14][1]], [M[N][0], M[N][1]], [(tip[0][0] + tip[1][0]) / 2, (tip[0][1] + tip[1][1]) / 2]], F.dark, W * 1.3); }, [...A.slice(big ? 2 : 1), ...round, ...[...B2.slice(big ? 2 : 1)].reverse()]);   // no outline at the root, so the fur runs on into his back
}
const gauge = (c, f, t, x, y, r) => { const fl = window.__metal.flat, full = f.meter >= 100; dot(x, y, r + 1.4, '#14171d'); ctx.fillStyle = fl || (full && Math.floor(t / 6) % 2 ? '#fff' : c.color); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -1.57, -1.57 + 6.28 * Math.max(0.06, f.meter / 100)); ctx.fill(); };
heroChest = function (c, f, t) {
  const F = FURRY[c.hero], fl = window.__metal.flat, Q = q => fl || q;
  if (c.hero === 'tommy') {   // wide shoulders, narrow waist, a pale chest with the muscles drawn in
    const br = Math.sin(t * 0.06) * 0.5, P = [[-9.6, 0], [-10.4, -7], [-13, -15, -18 - br, -26], [-18, -34, -9, -36], [10, -36], [19, -34, 18 + br, -26], [14, -15, 10.8, -7], [11, 0, 6, 4], [0, 7.4, -6, 4], [-9.4, 3, -9.6, 0]];
    hunk(P, F, fl, () => { shape([[-3.6, 6], [-6, -6, -7.4, -18], [-10, -26, -5, -33], [3, -35, 10, -32], [15, -25, 11.6, -18], [9.4, -6, 6.6, 6]], F.light, 0); for (const [y, x] of [[-24, -9.4], [-17, -7.8], [-10, -6.4], [-3.4, -5.4]]) stroke([[-20, y - 1.4], [-13, y + 2, x, y]], F.dark, 2.3); const L = '#a4abb4'; stroke([[-8, -21], [-3, -15.4, 2, -18.4]], L, 1.8); stroke([[2.4, -18.4], [8, -15.4, 13.4, -21]], L, 1.8); stroke([[2, -29], [2.2, -18.6], [2, -1]], L, 1.5); for (const y of [-12.6, -8, -3.4]) { stroke([[-3.6, y], [-1, y + 1.5, 1.2, y]], L, 1.4); stroke([[3, y], [5.4, y + 1.5, 7.8, y]], L, 1.4); } stroke([[-6, -28], [-1, -30, 1, -27]], '#fff', 1.8); });
    hip.wag(); hip.draw(); shape([[-12, -36], [1, -30, 13, -36], [13, -31.6], [1, -25.6, -12, -31.6]], Q('#3a6ad0'), 1.4, F.line); gauge(c, f, t, -4.6, -25.4, 3.6);
  } else if (F && c.hero !== 'buddy') {   // cats: fluff, stripes, a paler tummy, a collar with a tag that fills up
    const T = c.hero === 'tommy', w = T ? 1.2 : 0.9, br = Math.sin(t * 0.06) * 0.6; shape([[-10 * w, 3], [-15 * w - (T ? br : 0), T ? -9 : -12, -11 * w, -28], [-7 * w, -36, 1, -36], [9 * w, -36, 12 * w, -28], [15 * w + (T ? br : 0), T ? -8 : -12, 10 * w, 3], [0, 6, -10 * w, 3]], fl || lit(-36, 4, F.hi, F.fur), 1.8, F.line);
    shape([[-2, 2], [-7 * w, -10, -4, -24], [3, -33, 8 * w, -23], [11 * w + (T ? br : 0), -10, 7 * w, 2]], Q(F.light), 0); if (!fl) { for (const y of [-24, -17, -10, -3]) stroke([[-12 * w - (y > -20 && T ? 1.6 : 0), y], [-8 * w, y + 2.4, -4.4 * w, y + 0.6]], F.dark, 2.2); for (const [x, y] of [[1, -20], [5, -22], [3, -15]]) stroke([[x - 1.6, y], [x, y + 3.4], [x + 1.8, y]], T ? '#fff' : '#ead8bc', 1.5); }
    hip.wag(); hip.draw(); shape([[-10 * w, -36], [1, -30, 11 * w, -36], [11 * w, -31.6], [1, -25.6, -10 * w, -31.6]], Q(T ? '#3a6ad0' : '#d8384a'), 1.4, F.line); gauge(c, f, t, 2, -24.5, 3.6);
  } else if (F) {   // Buddy: fluffy tummy, an open vest, a shell on a string
    shape([[-11, 2], [-14, -14, -11, -28], [-6, -36, 1, -36], [8, -36, 12, -28], [15, -14, 11, 2], [0, 5, -11, 2]], fl || lit(-36, 4, F.hi, F.fur), 1.8, F.line); shape([[-3, 0], [-6, -14, -2, -28], [3, -34, 7, -28], [10, -14, 7, 0]], Q(F.light), 0);
    for (const s of [-1, 1]) shape(s < 0 ? [[-7, -36], [-13, -30], [-15, -10, -12.6, 0], [-3.4, 0], [-5, -18, -2, -34]] : [[9, -36], [13.6, -30], [15.4, -10, 12.8, 0], [8.6, 0], [10.6, -18, 6.6, -34]], Q(s < 0 ? '#1e56c8' : '#2a66dc'), 1.6, F.line); if (!fl) { for (const [x, y] of [[-10, -20], [-9, -9], [12, -16]]) { for (let i = 0; i < 5; i++) dot(x + Math.cos(i * 1.257) * 2, y + Math.sin(i * 1.257) * 2, 1.3, '#fff'); dot(x, y, 1, '#ffe14d'); } } shape([[-12, -3], [12, -3], [12.4, 3], [-12.4, 3]], Q('#ff8a3c'), 1.5, F.line); if (!fl) { stroke([[-11, -0.6], [11, -0.6]], '#fff', 1.6); stroke([[-4, -35], [2, -24, 8, -35]], '#fff4d6', 1.7); } gauge(c, f, t, 2.4, -25, 3.6);
  } else if (c.hero === 'maniac') {   // cut like the Hooded Thief: slim suit, collar mantle, one strap, a sash
    const K = '#0e0f18'; shape([[-10, 1], [-13, -28], [-7, -35], [9, -35], [13, -27], [10, 1]], fl || lit(-35, 1, '#3a3f5e', '#1c1e2e'), 1.6, K); if (!fl) { stroke([[1, -20], [2, -6]], '#14151f', 1.5); stroke([[-8, -10], [-3, -7]], '#565d88', 1.3); stroke([[5, -7], [9, -10]], '#565d88', 1.3); }
    shape([[-14, -27], [-7, -36], [9, -36], [14, -26], [9, -22], [6, -25], [2, -18], [-3, -24], [-8, -21]], Q('#5a2a92'), 1.5, K); stroke([[-13, -27], [-8, -22], [-3, -25], [2, -19.4], [6, -26], [9, -23], [13, -26]], Q('#f2c12e'), 1.5); stroke([[-10, -22], [10, -3]], Q('#120f1c'), 3.8); stroke([[-10, -22], [10, -3]], Q('#7a42b0'), 1.6);
    shape([[-10, -2], [10, -2], [12, 8], [2, 5], [-9, 9]], Q('#5a2a92'), 1.4, K); shape([[-3, -4], [5, -4], [5, 3], [-3, 3]], Q('#f2c12e'), 1.3, K); for (const q of [-9, -3, 4, 10]) shape([[q - 2.6, -34], [q + (q < 0 ? -1 : 1), -41], [q + 2.6, -34]], Q('#f2c12e'), 1.1, K); gauge(c, f, t, 1.4, -13, 3.8);
  } else return heroChestB(c, f, t);
};
