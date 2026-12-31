// =========================================================
// BODIES.JS - real bodies for Amelia, Tommy, Buddy Dude and the Masked Maniac. They used to borrow a robot's.
// Their heads are still drawn in art.js. Everything below the chin is here.
// =========================================================
const FURRY = {   // fur, dark, light, line, how thick, claws
  amelia: { fur: '#7a6650', hi: '#957f64', dark: '#4a3a2b', light: '#cdb492', paw: '#f8f5ee', line: '#1c1712', dark2: '#66543f', w: 0.92 },
  tommy: { fur: '#949ba3', hi: '#b2b9c0', dark: '#616970', light: '#e4e7ea', line: '#1d2024', dark2: '#747b84', w: 1.16 },
  buddy: { fur: '#90c3f2', hi: '#b4dafb', dark: '#4f8de0', light: '#e2f2ff', line: '#1b449e', dark2: '#6ba4e2', w: 1 }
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
const surf = (x, y, r, a = 0, c1 = '#ff5a6e') => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); for (let i = 0; i < 5; i++) { ctx.rotate(1.2566); ctx.beginPath(); ctx.ellipse(0, -r * 0.62, r * 0.42, r * 0.6, 0, 0, 7); ctx.fillStyle = c1; ctx.fill(); } dot(0, 0, r * 0.3, '#ffe14d'); ctx.restore(); };   // a flower for the shirt
const TEAL = ['#17a398', '#0f7a78', '#4fd0c0'], SHORTS = ['#ff8a3c', '#d9641c', '#fff1d8'];
const claw = (x, y, L, a, K) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); shape([[-1.5, 0], [-1.3, L * 0.55, 1.5, L], [1.9, L * 0.45, 1.6, 0]], '#fbfdff', 1, K); ctx.restore(); };   // hooked, like the real thing
function buff(u, l, a2, wr, leg, F, fl, o) {
  const B = F === FURRY.buddy, K = F.line, D = F.dark, H = F.hi, band = (y, x0, x1) => B ? 0 : stroke([[x0, y - 1], [(x0 + x1) / 2 + 2, y + 2.4, x1 + 6.4, y - 0.4]], D, 2.1);
  const wide = (q, k) => q.map(p => p.map((v, i) => i % 2 ? v : v * k)), low = wide(leg ? [[-4.8, -3], [4.8, -3], [6.4, l * 0.35, 3.8, l + 1], [-3.8, l + 1], [-4.4, l * 0.75], [-10, l * 0.36, -4.8, -3]] : [[-4.6, -3], [4.6, -3], [8.6, l * 0.24, 3.7, l + 1], [-3.7, l + 1], [-7.6, l * 0.34, -4.6, -3]], leg ? (B ? 0.92 : 1.1) : B ? 0.74 : 0.8);
  const up = wide(leg ? [[-7.6, -2], [-5, -8.6, 1, -8.6], [8.4, -8.8, 9.4, -2], [10.6, u * 0.5, 5, u - 1], [0, u + 5.4, -4.8, u - 1], [-9.6, u * 0.5, -7.6, -2]] : [[-6.6, -1], [-6.6, -8.4, 0.4, -8.4], [7.6, -8, 6.6, 0.4], [10.6, u * 0.56, 4.6, u - 1], [0, u + 5, -4.6, u - 1], [-8.4, u * 0.52, -6.6, -1]], leg ? (B ? 0.96 : 1.17) : B ? 0.72 : 0.78);
  ctx.save(); ctx.translate(0, u); ctx.rotate(a2); hunk(low, F, fl, () => { band(l * 0.26, -9, -1.6); band(l * 0.58, -7, -1); stroke(leg ? [[-1.6, l * 0.1], [-4.6, l * 0.45, -1.4, l * 0.74]] : [[1.2, l * 0.02], [4.4, l * 0.32, 1.6, l * 0.72]], F.dark2, 1.5); stroke(leg ? [[2.6, l * 0.1], [3.6, l * 0.4, 2.2, l * 0.8]] : [[4.2, l * 0.08], [5.6, l * 0.24, 4, l * 0.5]], H, 1.6); }); ctx.restore();
  hunk(up, F, fl, () => { band(u * 0.34, -10, -2); band(u * 0.66, -9, -2); if (leg) { stroke([[0.6, u * 0.12], [4.6, u * 0.42, 1.4, u * 0.86]], F.dark2, 1.6); stroke([[5, u * 0.08], [7.4, u * 0.36, 4.6, u * 0.66]], H, 1.9); } else { stroke([[-5.4, u * 0.2], [1.2, u * 0.42, 6.2, u * 0.02]], F.dark2, 1.7); stroke([[1, u * 0.4], [6.4, u * 0.56, 2.4, u * 0.9]], F.dark2, 1.5); stroke([[-1.6, -5.4], [3.4, -6.4, 4.6, -2.4]], H, 2); } }, leg && hip.now ? wide([[8.2, -6], [11.2, u * 0.4, 5, u - 1], [0, u + 5.4, -4.8, u - 1], [-8.6, u * 0.62, -7.6, u * 0.3]], 1.17) : null);   // shoulder cap, then the bicep under it
  if (B) {   // sleeve or shorts leg, over the fur
    const C = leg ? SHORTS : TEAL, y1 = leg ? u + 2.4 : u * 0.72, P = leg ? [[-9.6, -7], [-3, -11, 5, -10.4], [9.6, -8, 10.4, -1], [12, y1 * 0.55, 10.4, y1], [0, y1 + 3, -9.4, y1], [-11, y1 * 0.5, -9.6, -7]] : [[-6.4, 0], [-6.6, -8, 0.4, -8.2], [7, -8, 7, 0], [9.4, y1 * 0.6, 8.6, y1], [0, y1 + 2.6, -8, y1], [-8, y1 * 0.5, -6.4, 0]], cut = P.slice(leg ? 2 : 0);
    hunk(P, { ...F, fur: C[0], dark2: C[1] }, fl, () => { if (leg) { shape([[4.4, -12], [8.4, -12], [8, y1 + 4], [3.4, y1 + 4]], C[2], 0); stroke([[5.8, -12], [5.6, y1 + 4]], '#17a398', 1.4); surf(-3.4, y1 * 0.42, 5, 0.4, '#ffd24a'); stroke([[-10, y1 - 2.4], [0, y1 + 0.6, 11, y1 - 2.4]], C[1], 1.2); } else { surf(1.6, y1 * 0.3, 4.6, 0.5); stroke([[-9, y1 - 2.2], [0, y1 + 0.4, 9, y1 - 2.2]], C[2], 1.5); } }, leg && hip.now ? [[9.7, -5], [12, y1 * 0.55, 10.4, y1], [0, y1 + 3, -9.4, y1], [-10.6, y1 * 0.7, -10.2, y1 * 0.4]] : null);
  }
  ctx.translate(0, u); ctx.rotate(a2); if (leg && !fl && !B) { ctx.beginPath(); ctx.arc(1.2, 0.4, 3.4, -1.2, 1.5); ctx.strokeStyle = F.dark2; ctx.lineWidth = 1.5; ctx.stroke(); } ctx.translate(0, l); ctx.rotate(wr);
  if (leg && B) {   // big rabbit feet: a heel, a long foot, round toes
    hunk([[-6, -5], [0, -7, 5, -4.6], [13, -4.6, 18, -2.6], [23.4, -1, 22.4, 2.6], [21.4, 5, 18, 5], [-5, 5], [-9.6, 4, -8.8, -0.6], [-8, -4, -6, -5]], { ...F, fur: F.fur, dark2: F.dark2 }, fl, () => { shape([[-9, 3], [7, 1.6, 24, 3], [24, 8], [-9, 8]], F.light, 0); }); if (!fl) for (const q of [14.4, 18.4]) stroke([[q, -1.4], [q - 1.2, 1.4, q, 4]], K, 1.4); return;
  }
  // one outline round the whole paw: every piece is drawn fat and dark first, then filled on top, so the lines inside vanish
  const el = (x, y, rx, ry, a, c, g = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx + g, ry + g, a, 0, 7); ctx.fillStyle = c; ctx.fill(); }, SH = '#b4bac2';
  if (leg) {   // back paw: ankle, long foot, toes, a claw on each
    const toes = [[12.6, -1.9, 3.7, 2.5], [12.8, 2.9, 3.9, 2.3], [14.6, 0.5, 3.9, 2.4]], foot = [[-6.8, -4], [0, -7, 5, -4.6], [10, -4.6, 12.6, -2.4], [13, 5, 6, 5], [-6.4, 5], [-10, 1.6, -6.8, -4]]; for (const [x, y, a] of [[15, -2.4, -1.62], [15.4, 3, -1.36], [17, 0.6, -1.5]]) claw(x, y, 6.6, a, K);
    shape(foot, K, 3, K); for (const [x, y, rx, ry] of toes) el(x, y, rx, ry, 0, K, 0.9); shape(foot, fl || F.light, 0); for (const [x, y, rx, ry] of toes) el(x, y, rx, ry, 0, fl || F.light);
    if (!fl) { stroke([[-6.4, 3.4], [4, 3.4]], SH, 2); for (const y of [-0.8, 1.8]) stroke([[11, y + 0.1], [14.8, y]], K, 1.3); }
  } else if (B) { const r = o.hit ? 7 : 5.8; if (!fl) { ctx.save(); ctx.lineCap = 'butt'; shape([[-3.2, -3.4], [3.2, -3.4], [3.2, -0.2], [-3.2, -0.2]], '#ff5a6e', 1.2, K); ctx.restore(); } dot(0, 3, r, fl || F.dark2, 1.7); if (!fl) dot(0.8, 2.3, r - 1.5, F.fur); ctx.beginPath(); ctx.ellipse(-r * 0.62, 2.4, 2.1, 3.4, 0.5, 0, 7); ctx.fillStyle = fl || F.fur; ctx.fill(); ctx.strokeStyle = K; ctx.lineWidth = 1.4; ctx.stroke(); if (!fl) for (const q of [-0.6, 2.6]) stroke([[q, r - 0.4], [q + 0.2, r + 2.4]], K, 1.2); }
  else {   // front paw: a pad, a thumb claw, three toes
    const r = o.hit ? 6.8 : 5.7, L = o.hit ? 11 : 6.4, toes = [-1, 1, 0].map(q => [q * r * 0.66, r * 0.6 + 2 + (q ? 0 : 1.4), q * -0.24]); claw(-r * 0.7, 1.4, L * 0.7, 0.75, K); for (const [x, y, a] of toes) claw(x, y + 1.6, L, a, K);
    el(0, 2, r, r, 0, K, 0.9); for (const [x, y, a] of toes) el(x, y, r * 0.42, r * 0.56, a, K, 0.9); el(0, 2, r, r, 0, fl || SH); for (const [x, y, a] of toes) el(x, y, r * 0.42, r * 0.56, a, fl || F.light); if (!fl) { el(0.7, 1.6, r - 1.4, r - 1.2, 0, F.light); for (const q of [-1, 1]) stroke([[q * r * 0.32, r * 0.62 + 1.4], [q * r * 0.36, r * 1.02 + 2.2]], K, 1.3); }
  }
}
const hip = { leg: null, tail: null, wag() { const q = hip.tail; hip.tail = null; if (q && q[1] === ctx) { ctx.save(); ctx.setTransform(q[2]); q[0](); ctx.restore(); } },   // the cats: far leg, body, tail, near leg
  now: false, draw() { const q = hip.leg; if (!q || q[2] !== ctx) return; hip.leg = null; hip.now = true; ctx.save(); ctx.setTransform(q[1]); try { limb(...q[0]); } finally { ctx.restore(); hip.now = false; } } };
const MASK9 = {   // armor for the Masked Maniac: shoulder plate, arm guards, and boots worth stomping in
  K: '#0e0f18', P: { fur: '#5a2a92', dark2: '#3a1766', line: '#0e0f18' }, D: { fur: '#343a5a', dark2: '#1e2134', line: '#0e0f18' }, G: '#f2c12e',
  top(leg, u, fl, o) { if (leg || !o.front) return; const M = MASK9; hunk([[-7.4, 2.4], [-8.6, -8.4, 0, -9.4], [8.8, -8.6, 7.8, 2.4], [0, 5.4, -7.4, 2.4]], M.P, fl, () => { stroke([[-3, -6.4], [1, -7.6, 4.6, -5]], '#9a62d8', 1.6); }); stroke([[-7, 2], [0, 5, 7.4, 2]], fl || M.G, 2); },
  low(leg, l, fl, t) { const M = MASK9; if (!leg) { hunk([[-5, l * 0.22], [5, l * 0.22], [6, l * 0.5, 4.6, l * 0.96], [-4.6, l * 0.96], [-6, l * 0.5, -5, l * 0.22]], M.P, fl, () => { stroke([[1.6, l * 0.3], [2.6, l * 0.55, 1.6, l * 0.86]], '#9a62d8', 1.5); }); for (const q of [0.24, 0.94]) stroke([[-5, l * q], [5, l * q]], fl || M.G, 1.8); return; }
    hunk([[-6.4, -1.4], [-4, -6, 1, -6.6], [6.6, -6, 6.8, -0.6], [7, l * 0.5, 5.4, l + 1], [-5.4, l + 1], [-7.6, l * 0.45, -6.4, -1.4]], M.D, fl, () => { shape([[1.4, -7], [7, -4], [6, l + 2], [2.6, l + 2]], '#454c74', 0); });   // tall shaft with a knee point
    shape([[-6.8, -1.6], [0, 1.6, 7, -1.4], [6.8, 2.4], [0, 5.2, -7, 2.2]], fl || M.P.fur, 1.4, M.K); stroke([[-6.4, -1.4], [0, 1.8, 6.6, -1.2]], fl || M.G, 1.5); shape([[-1.6, -6.4], [1.4, -10.4], [4.6, -6.2], [1.6, -2.6]], fl || M.G, 1.3, M.K); if (!fl) { stroke([[-6.6, l * 0.72], [6, l * 0.72]], '#14151f', 3.4); shape([[0.6, l * 0.72 - 2], [4.6, l * 0.72 - 2], [4.6, l * 0.72 + 2], [0.6, l * 0.72 + 2]], M.G, 1, M.K); } },
  boot(fl, t) { const M = MASK9; ctx.translate(0, -2.2); shape([[-7.6, 3.4], [15.4, 3.4], [15, 7], [-8, 7]], fl || '#14151f', 1.6, M.K); if (!fl) { stroke([[-6, 5.3], [13.6, 5.3]], '#2f7fe0', 1.9); stroke([[-4.6, 5.3], [12.4, 5.3]], '#9adcff', 0.8); }   // blue light in the tread
    hunk([[-6.4, -4], [0, -6, 5.4, -4.2], [11, -3.4, 15.8, 3.6], [-7.4, 3.6], [-8.4, 0, -6.4, -4]], M.D, fl, () => { stroke([[-2, -5], [4, 0, 3, 5]], '#14151f', 1.4); stroke([[4, -3], [8.6, -2, 10.6, 0.6]], '#6a73a4', 1.5); });
    shape([[8, -2.4], [13.4, -1.4, 18, 3.8], [8.6, 3.8], [9.6, 0.6, 8, -2.4]], fl || M.G, 1.5, M.K); shape([[-6.6, -3], [-8.4, 0, -7.8, 3.6], [-3.8, 3.6], [-3.6, -1.4]], fl || M.P.fur, 1.4, M.K); shape([[-7.4, -1.6], [-12.6, -3.4], [-7.8, 1.6]], fl || M.G, 1.2, M.K); }   // toe cap, heel guard, spur
};
const limbB = limb, bar = (pts, c, w, line, e = 3) => { stroke(pts, line, w + e); stroke(pts, c, w); };
limb = function (c, x, y, a1, a2, wr, u, l, w, fill, col, isLeg, armId, time, legId, o = {}) {
  const F = FURRY[c.hero], fl = window.__metal.flat; if (!F) { limbB(c, x, y, a1, a2, wr, u, l, w, fill, col, isLeg, armId, time, legId, o); if (c.hero !== 'maniac') return; ctx.save(); ctx.translate(x, y); ctx.rotate(a1); MASK9.top(isLeg, u, fl, o); ctx.translate(0, u); ctx.rotate(a2); MASK9.low(isLeg, l, fl, time); ctx.translate(0, l); ctx.rotate(wr); if (isLeg) MASK9.boot(fl, time); ctx.restore(); return; }

  if (isLeg && x === 5 && !hip.now && F) { hip.leg = [arguments, ctx.getTransform(), ctx]; return; }   // fur is not a shirt: the near leg goes in front of the tummy, so heroChest draws it
  ctx.save(); ctx.translate(!isLeg && x === 5 && c.hero !== 'buddy' ? 1.5 : x, y); ctx.rotate(a1);   // (the cats stand side on, so the near arm hangs from the middle)
  if (F) {   // soft arms and legs, stripes on the cats, and paws
    const B = c.hero === 'buddy', C = fl || F.fur, D = fl || F.dark, W = (isLeg ? 10.4 : 8.6) * F.w, K = F.line, shorts = B && isLeg, stripe = (q, n) => { if (fl || B) return; for (let i = 0; i < n; i++) stroke([[-W * 0.46, q + i * 4.6], [0, q + 1.4 + i * 4.6, W * 0.3, q + i * 4.6]], D, 1.9); };
    if (c.hero !== 'amelia') { buff(u, l, a2, wr, isLeg, F, fl, o); ctx.restore(); return; }
    if (isLeg && !B) { shape([[-6, -2], [-4, -7.4, 1, -7.2], [6.6, -7, 6.8, -1], [7.2, u * 0.55, W * 0.45, u], [-W * 0.45, u], [-7, u * 0.5, -6, -2]], C, hip.now ? 0 : 1.7, K); if (hip.now) { stroke([[6.3, -4], [7.8, u * 0.5, W * 0.45, u]], K, 1.7); stroke([[-W * 0.45, u], [-6.4, u * 0.7, -6.2, u * 0.34]], K, 1.7); } if (!fl) stroke([[3.6, -5.6], [5.4, 0, 3.6, u * 0.6]], F.hi, 1.6); } else bar([[0, 0], [0, u]], C, W, K); stripe(u * 0.32, 2); if (shorts) { shape([[-W * 0.86, -4], [W * 0.86, -4], [W * 0.95, u * 0.78], [-W * 0.95, u * 0.78]], fl || '#ff8a3c', 1.7, K); if (!fl) { stroke([[-W * 0.8, u * 0.62], [W * 0.8, u * 0.62]], '#fff', 2); dot(-1, u * 0.22, 2.2, '#ffe14d'); } }
    ctx.translate(0, u); ctx.rotate(a2); bar([[0, 0], [0, l - 1]], C, W * 0.84, K); stroke([[0, -2], [0, 2]], C, W * 0.84); stripe(l * 0.2, 2); ctx.translate(0, l); ctx.rotate(wr);
    if (isLeg) { const n = B ? 21 : 13; shape([[-6, -4], [4, -5], [n, -3, n, 2.4], [n, 4.8, n - 3, 4.8], [-6, 4.8], [-9, 1, -6, -4]], fl || (B ? F.fur : F.paw), 1.7, K); if (!fl) { for (const q of [n - 8, n - 4]) stroke([[q, 0.6], [q + 0.8, 4]], K, 1.1); if (B) dot(1, 1.6, 2.6, F.light); } }
    else { const r = (o.hit ? 7.6 : 6.4) * (B ? 0.95 : F.w); dot(0, 2.4, r, fl || (B ? F.fur : F.paw), 1.7); if (!fl) { for (const q of [-2.4, 1.4]) stroke([[q, r - 1.4], [q, r + 1.2]], K, 1); if (!B && o.front && (o.hit || c.id === 'amelia')) for (const q of [-3.6, 0, 3.6]) shape([[q - 1.3, r + 1], [q + 1.3, r + 1], [q + 0.3, r + (o.hit ? 9 : 5)]], '#fff', 0.9, K); } }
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
  if (c.hero === 'tommy' || c.hero === 'amelia') {   // the cats face the way they fight, and only their heads look at you. So: pale fur down the front, stripes like a rainbow over the back, the collar under the chin (the same as in Throttle Bots)
    const br = Math.sin(t * 0.06) * 0.5;
    const T = c.hero === 'tommy', w = T ? 1 : 0.84, q = p => p.map(a => a.map((v, i) => i % 2 ? v : v * w)), L = T ? '#a4abb4' : '#b59a76';
    const P = T ? [[-8.6, 1], [-12.4, -8, -12.6, -20], [-12.4, -31, -5, -35.6], [5, -36.4], [12.6, -33.6, 14 + br, -26], [14.8 + br, -18.6, 11, -14.4], [9.8, -6, 11, 1], [5, 6.4, -2, 5.6], [-7.8, 4.8, -8.6, 1]] : [[-8.6, 1], [-12.6, -9, -11.8, -20], [-11, -31, -5, -35.6], [5, -36.4], [11.6, -33, 12.4 + br, -25], [12, -14, 12.6 + br, -8], [12.6, -2, 10, 2], [5, 6.4, -2, 5.6], [-7.8, 4.8, -8.6, 1]];
    hunk(q(P), F, null, () => {
      shape(q([[4, -38], [18, -38], [18, 8], [3.4, 8], [6.6, 0, 4.6, -8], [3.4, -15, 5.6, -21], [7, -28, 4, -38]]), F.light, 0);   // the pale front
      // stripes like a rainbow (Sketchy's drawing): arcs one inside the other, following the curve of the back, open toward the front
      const Z = T ? '#474e56' : '#3b2d20'; stroke(q([[-3.2, -5], [-9.6, -8.6, -8.3, -16.2], [-6.8, -24, 1.8, -27]]), Z, 2.5); stroke(q([[1, -8.4], [-3.8, -11.2, -3, -16.2], [-2, -20.8, 4, -21.8]]), Z, 2.3);
      if (T) { stroke(q([[4.6, -17.6], [8.6, -13.8, 14, -17]]), L, 1.7); for (const y of [-10.4, -6, -1.6]) stroke(q([[6, y], [8.4, y + 1.5, 12, y - 0.2]]), L, 1.4); stroke(q([[7, -30], [11, -29.4, 12.2, -25]]), '#ffffff', 1.6); }
      else for (const [a, b] of [[8, -28], [10.6, -22], [8, -16], [10.4, -10], [8, -4]]) stroke(q([[a - 1.6, b], [a, b + 3], [a + 1.6, b - 0.2]]), '#ead8bc', 1.4);   // fluff
    });
    hip.wag(); hip.draw(); const v = T ? 1 : 0.9, C = T ? '#3a6ad0' : '#d8384a', C2 = T ? '#7fa4f2' : '#f27d88';
    shape([[-9.4 * v, -38.4], [1, -33.4, 10.6 * v, -39], [11.6 * v, -34.4], [1.4, -28.4, -10 * v, -33.8]], Q(C), 1.4, F.line); if (!fl) stroke([[-7.6 * v, -36.8], [1, -32.4, 8.8 * v, -37.2]], C2, 1.2); gauge(c, f, t, 11 * v, -29.6, 3.7);
  } else if (F) {   // Buddy, from the skin out: fur, shorts, near leg, waistband, shirt
    const K = F.line, T0 = { ...F, fur: TEAL[0], dark2: TEAL[1] }, S0 = { ...F, fur: SHORTS[0], dark2: SHORTS[1] }, sw = Math.sin(t * 0.09) * 0.8 - Math.min(4, Math.abs(f.vx || 0) * 0.4);
    hunk([[-10, 0], [-11, -16, -10, -28], [-6, -36, 1, -36], [8, -36, 11.4, -28], [13, -16, 11, 0]], F, fl, () => { shape([[-2, 2], [-5.4, -14, -3, -28], [3, -35, 8, -28], [12, -14, 9, 2]], F.light, 0); stroke([[-1.6, -20], [2, -16.6, 3.6, -19]], '#b9d8f2', 1.6); stroke([[3.6, -19], [6, -16.6, 10, -20]], '#b9d8f2', 1.6); stroke([[3.4, -12], [3.6, -5]], '#b9d8f2', 1.4); });
    hip.wag(); hunk([[-11.6, -5], [12, -5], [12.6, 1, 11, 6], [0, 9, -10.4, 6], [-13, 1, -11.6, -5]], S0, fl, () => {}); hip.draw(); hunk([[-12, -7.4], [0, -5.4, 12.6, -7.4], [12.8, -2.8], [0, -0.8, -12.2, -2.8]], { ...F, fur: SHORTS[2], dark2: '#dcc6a0' }, fl, () => {}); if (!fl) { stroke([[3, -3.6], [1.4 + sw * 0.4, 1, 2 + sw, 4.4]], K, 2.6); stroke([[3, -3.6], [1.4 + sw * 0.4, 1, 2 + sw, 4.4]], '#fff', 1.3); stroke([[4, -3.6], [6.4 + sw * 0.4, 0, 6 + sw, 3]], K, 2.6); stroke([[4, -3.6], [6.4 + sw * 0.4, 0, 6 + sw, 3]], '#fff', 1.3); }
    if (!fl) { stroke([[-4, -34], [2.6, -21, 8.6, -34]], K, 2.6); stroke([[-4, -34], [2.6, -21, 8.6, -34]], '#e8cf9a', 1.3); shape([[0.8, -28], [4.8, -28], [3, -21.4]], '#fff', 1.2, K); }
    hunk([[-7, -36.4], [-12.6, -33, -13.4, -26], [-15 + sw * 0.5, -14, -14.6 + sw, 0.6], [-9 + sw, 3, -3.4 + sw * 0.6, 0.6], [-4.4, -14, -2.4, -25], [-3, -31, -1, -35]], T0, fl, () => { surf(-9, -25, 5.4, 0.2); surf(-9.6 + sw * 0.6, -9.4, 5.8, 0.9, '#fff1d8'); surf(-3.6, -17, 3.4, 0.5, '#ffd24a'); stroke([[-15 + sw, -1.6], [-9 + sw, 0.6, -3 + sw * 0.6, -1.6]], TEAL[2], 1.3); });
    hunk([[8.4, -36.4], [13.4, -33, 14, -26], [15.4, -14, 14.4 - sw * 0.3, 0.6], [12, 2.4, 9.4, 0.6], [11.6, -14, 9.4, -25], [8.8, -31, 6, -35]], T0, fl, () => { surf(13, -22, 4.6, 0.4, '#fff1d8'); surf(13, -8, 4.4, 1.1); });
    for (const P of [[[-7.6, -37], [-1, -36], [-2.6, -25.6], [-6.4, -28], [-9.4, -26.4], [-12, -33]], [[8.6, -37], [5.4, -36], [8, -26], [10.4, -28.4], [13, -27], [13.6, -33]]]) shape(P, Q(TEAL[2]), 1.4, K);
    gauge(c, f, t, 3.4, -14.4, 3.7);
  } else if (c.hero === 'maniac') {   // cut like the Hooded Thief: slim suit, collar mantle, one strap, a sash
    const K = '#0e0f18'; shape([[-10, 1], [-13, -28], [-7, -35], [9, -35], [13, -27], [10, 1]], fl || lit(-35, 1, '#3a3f5e', '#1c1e2e'), 1.6, K); if (!fl) { stroke([[1, -20], [2, -6]], '#14151f', 1.5); stroke([[-8, -10], [-3, -7]], '#565d88', 1.3); stroke([[5, -7], [9, -10]], '#565d88', 1.3); }
    shape([[-14, -27], [-7, -36], [9, -36], [14, -26], [9, -22], [6, -25], [2, -18], [-3, -24], [-8, -21]], Q('#5a2a92'), 1.5, K); stroke([[-13, -27], [-8, -22], [-3, -25], [2, -19.4], [6, -26], [9, -23], [13, -26]], Q('#f2c12e'), 1.5); stroke([[-10, -22], [10, -3]], Q('#120f1c'), 3.8); stroke([[-10, -22], [10, -3]], Q('#7a42b0'), 1.6);
    shape([[-10, -2], [10, -2], [12, 8], [2, 5], [-9, 9]], Q('#5a2a92'), 1.4, K); shape([[-3, -4], [5, -4], [5, 3], [-3, 3]], Q('#f2c12e'), 1.3, K); for (const q of [-9, -3, 4, 10]) shape([[q - 2.6, -34], [q + (q < 0 ? -1 : 1), -41], [q + 2.6, -34]], Q('#f2c12e'), 1.1, K); gauge(c, f, t, 1.4, -13, 3.8);
  } else return heroChestB(c, f, t);
};
