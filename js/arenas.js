// =========================================================
// ARENAS.JS - battle maps where the map itself does something. Each one is an ordinary map (js/maps.js) plus one trick:
//   bed     THE FLOWER BED    zinnias sink when you stand on them and throw you when you jump. Now and then the sprinkler comes round
//   wheel   HARBOR WHEEL      a ferris wheel over the water. Every so often it changes its mind
//   scale   TREASURE SCALE    two gold pans on one chain: the heavy side goes down. A falling chest sends the other side flying
//   hole    FALL FOREVER      the hole in the lake is the hole in the sky, and the doors at the two ends are one door
// A piece is known by its place in the list below (p.sd, counting from 1). Everything is worked out from the clock and from where the fighters are, so a phone that joined sees the same.
// =========================================================
const ARK = '#1c1420', MORE = {};   // MORE: the maps in js/arenas2.js
const Arena = {
  st: {}, at: -1, on: () => !G.story && G.st && G.st.arena || '',
  live: () => G.f.filter(f => f.stocks > 0 && !(f.dead > 0)),
  rides: (f, p) => Math.abs(f.x - p.x) < p.w / 2 + 6 && Math.abs(f.y - (p.oy === undefined ? p.y : p.oy)) < 18 && f.vy > -3,
  me: f => !f.cpu && !G.demo,
  // ---------------- where the pieces are ----------------
  place() {
    const k = Arena.on(), A = Arena.st; if (!k) return; if (A.g !== G.plats) { Arena.st = { g: G.plats, sag: [0, 0, 0, 0, 0, 0], d: 0, v: 0, t: G.t }; return Arena.place(); }
    const n = clamp(G.t - A.t, 0, 6); A.t = G.t; for (let i = 0; i < n; i++) Arena.tick(k, A);
    for (const p of G.plats) { const q = Arena.spot(k, A, p); if (!q) { p.ox = undefined; continue; } const x0 = p.ox === undefined ? q[0] : p.ox, y0 = p.ox === undefined ? q[1] : p.oy; if (n || p.ox === undefined) { p.dx = q[0] - x0; p.dy = q[1] - y0; p.ox = q[0]; p.oy = q[1]; } p.x = q[0]; p.y = q[1]; }
  },
  spot(k, A, p) {
    if (MORE[k]) return MORE[k].spot ? MORE[k].spot(p, p.sd - 1, A) : null;
    const i = p.sd - 1; if (k === 'bed') return i < 5 ? [p.bx + Math.sin(G.t * 0.013 + i * 2) * 14, p.by + A.sag[i]] : null;
    if (k === 'wheel') { if (i >= 8) return null; const a = Arena.turn(G.t) + i * 0.7854; return [Math.sin(a) * 400, WHEEL.y + Math.cos(a) * 340 + 34]; }
    if (k === 'scale') return i < 2 ? [p.bx, p.by + (i ? A.d : -A.d)] : null;
    return null;
  },
  turn: t => Math.sin(t * 0.0022) * 2.9 + t * 0.0016,
  tick(k, A) {
    if (MORE[k]) return MORE[k].tick && MORE[k].tick(A);
    const L = Arena.live(); if (k === 'bed') for (const p of G.plats) { const i = p.sd - 1; if (i > 4) continue; let w = 0; for (const f of L) if (Arena.rides(f, p)) w += 62 * (f.size || 1); A.sag[i] = lerp(A.sag[i], Math.min(150, w), w > A.sag[i] ? 0.045 : 0.13); }
    if (k === 'scale') { let w = 0; for (const p of G.plats) { if (p.sd > 2) continue; for (const f of L) if (Arena.rides(f, p)) w += (p.sd === 2 ? 1 : -1) * (f.size || 1); } const c = Arena.chest(); if (c && c.h <= 0) w += c.s * 2.2; A.v += (clamp(w * 88, -190, 190) - A.d) * 0.0024; A.v *= 0.955; A.d = clamp(A.d + A.v, -200, 200); }
  },
  // ---------------- the clock of each map ----------------
  rain() { const c = G.t % 1500; return G.demo || c < 1080 ? null : { k: Math.min(1, (c - 1080) / 60, (1500 - c) / 60), s: Math.floor(G.t / 1500) % 2 ? -1 : 1, t: c - 1080 }; },   // which way the sprinkler is blowing
  chest() { const c = G.t % 1020, n = Math.floor(G.t / 1020), s = seeded(n * 7 + 3) < 0.5 ? -1 : 1; if (c < 540) return null; const q = c - 540; return { s, n, t: q, h: q < 100 ? 760 : Math.max(0, 760 - 0.5 * 0.72 * (q - 100) ** 2), gone: q > 440 ? (q - 440) / 40 : 0 }; },   // h: how high above its pan
  // ---------------- what it does to you ----------------
  each(f) {
    const k = Arena.on(); if (!k || G.over) return; const A = Arena.st; if (MORE[k]) return MORE[k].each && MORE[k].each(f, A);
    if (k === 'bed') {
      const p = f.ground; if (p && p.sd < 6) { f.bed = p.sd; } else if (f.bed) { const s = A.sag[f.bed - 1]; f.bed = 0; if (f.vy < -6 && s > 24 && !(f.stun > 0)) { f.vy *= 1 + Math.min(0.5, s / 190); dust(f); if (s > 45) { Game.pop(f.x, f.y - 30, 'BOING!', '#ff9ac8'); Sound.jump(); } } }
      const r = Arena.rain(); if (r && !f.ledge && !f.blk) f.vx += r.s * r.k * (f.ground ? 0.16 : 0.3);
    }
    if (k === 'scale') { const c = Arena.chest(); if (c && c.h <= 0 && f.chest !== c.n) { f.chest = c.n; const pan = G.plats.find(p => p.sd === (c.s > 0 ? 1 : 2)), under = G.plats.find(p => p.sd === (c.s > 0 ? 2 : 1)); if (c.t < 160 && f.ground === pan) { f.ground = null; f.coy = 0; f.vy = -23 * Math.sqrt(G.st.grav); f.jumps = 1; f.rise = 1; f.airDodge = 1; f.y -= 20; Game.pop(f.x, f.y - 60, 'WHEEE!', '#ffe14d', true); Sound.jump(); } else if (c.t < 160 && Math.abs(f.x - under.x) < 62 && Math.abs(f.y - under.y) < 150 && !(f.inv > 0)) { const e = Maps.env, l = f.last, lt = f.lastT; e.x = under.x; e.y = under.y; Game.hit(e, f, 14, 9, 0.09, 72, Math.sign(f.x - under.x) || 1); f.last = l; f.lastT = lt; } } }
    if (k === 'hole') Arena.through(f, true);
  },
  // the two doors. o: anything with x, y, vx, vy
  through(o, man) {
    let hop = 0; if (Math.abs(o.x) < HOLE.w && o.y > HOLE.bot && o.vy > 0) { o.y -= HOLE.bot - HOLE.top; hop = 1; } else if (Math.abs(o.x) < HOLE.w && o.y < HOLE.top && o.vy < 0) { o.y += HOLE.bot - HOLE.top; hop = 1; }
    else if (Math.abs(o.x) > HOLE.side && o.vx * o.x > 0 && o.y > HOLE.y0 && o.y < HOLE.y1) { o.x = -Math.sign(o.x) * (HOLE.side - 4); hop = 2; } if (!hop) { if (man && o.ground) o.laps = 0; return 0; }
    if (!man) return hop; o.laps = (o.laps || 0) + 1; if (!G.demo) Sound.dodge(); for (let i = 0; i < 6; i++) fx.push({ k: 'spark', x: o.x + rand(-30, 30), y: o.y - 50 + rand(-40, 40), vx: rand(-3, 3), vy: rand(-3, 3), t: 0, life: 24, c: pick(['#7fe3ff', '#c9b8ff', '#fff']) });
    if (o.pet) { o.pet.x = o.x; o.pet.y = o.y - 40; } if (hop === 1 && o.laps > 4 && !(o.stun > 0)) { o.laps = 0; const s = o.face || 1; o.vx = s * 15; o.vy = -9; o.jumps = 1; o.rise = 1; Game.pop(o.x, o.y + 90, 'HICCUP!', '#c9b8ff', true); }   // nobody hides in there all day
    return hop;
  },
  shots() { if (Arena.on() === 'hole') for (const s of shots) if (isFinite(s.vx) && isFinite(s.y) && s.k !== 'meteor' && (s.hops || 0) < 3 && Arena.through({ get x() { return s.x; }, set x(v) { s.x = v; }, get y() { return s.y; }, set y(v) { s.y = v; }, vx: s.vx || 0, vy: s.vy || 0 })) s.hops = (s.hops || 0) + 1; if (!G.demo && !G.over) Arena.news(); },
  news() {   // say what is about to happen
    const k = Arena.on(), say = (x, y, s, c) => { Game.pop(x, y, s, c, true); Sound.tick(); }; if (MORE[k]) return MORE[k].news && MORE[k].news(say); if (k === 'bed' && G.t % 1500 === 1030) say(cam.x, cam.y - 150, 'SPRINKLER!', '#7fe3ff'); if (k === 'scale') { const c = Arena.chest(); if (c && c.t === 1) say(c.s * 430, -330, 'LOOK UP!', '#ffe14d'); if (c && c.h <= 0 && c.t === 146) { cam.sh = Math.max(cam.sh, 12); Sound.boom(); } }
    if (k === 'wheel' && G.t > 60) { const a = Arena.turn(G.t) - Arena.turn(G.t - 1), b = Arena.turn(G.t - 1) - Arena.turn(G.t - 2); if (a * b < 0) say(0, WHEEL.y - 60, 'ALL CHANGE!', '#ffe14d'); }
  },
  // ---------------- drawing ----------------
  behind(t) { const k = Arena.on(); const T = SAVE.still ? 0 : t; if (MORE[k]) MORE[k].behind && MORE[k].behind(T); else if (k) Arena.art[k](T); },
  plat(p, t) { const k = Arena.on(), i = p.sd - 1; if (MORE[k]) return !!(MORE[k].plat && MORE[k].plat(p, i, t)); if (k === 'bed' && i < 5) return Arena.flower(p, i, t), true; if (k === 'wheel' && i < 8) return Arena.car(p, i, t), true; if (k === 'scale' && i < 2) return Arena.pan(p, i, t), true; return false; },
  over(t) { const k = Arena.on(); if (MORE[k]) return MORE[k].over && MORE[k].over(SAVE.still ? 0 : t); if (k === 'bed') Arena.water(t); if (k === 'scale') Arena.gold(t); if (k === 'hole') Arena.rims(t); },
  art: {
    bed(t) { for (const p of G.plats) if (p.sd < 6) { const i = p.sd - 1, s = Arena.st.sag ? Arena.st.sag[i] : 0, gy = Math.abs(p.bx) < 600 ? 60 : 300; GDN.stalk(p.bx, gy + 20, p.y + 20, 20, t); GDN.leaf(p.bx + 4, lerp(gy, p.y, 0.4), 96, -0.45 + s * 0.003); ctx.save(); ctx.translate(p.bx - 4, lerp(gy, p.y, 0.62)); ctx.scale(-1, 1); GDN.leaf(0, 0, 84, -0.35 + s * 0.003); ctx.restore(); } GDN.bee(Math.sin(t * 0.011) * 620, -470 + Math.sin(t * 0.031) * 60, 1, t, Math.cos(t * 0.011) > 0 ? 1 : -1); GDN.swal(Math.sin(t * 0.006 + 2) * 760, -300 + Math.sin(t * 0.02) * 90, 0.6, t, Math.cos(t * 0.006 + 2) > 0 ? 1 : -1); },
    wheel(t) {
      const a = Arena.turn(G.t), Y = WHEEL.y, R = 400, Q = 340, on = (k, r = 1) => [Math.sin(k) * R * r, Y + Math.cos(k) * Q * r]; for (const s of [-1, 1]) { stroke([[0, Y], [s * 300, 420]], ARK, 32); stroke([[0, Y], [s * 300, 420]], '#3a6a7a', 23); stroke([[s * -4, Y], [s * 295, 420]], '#8ac0c0', 5); } stroke([[-170, 190], [170, 190]], ARK, 20); stroke([[-170, 190], [170, 190]], '#3a6a7a', 12);
      for (const [r, w] of [[1, 15], [0.62, 10]]) { ctx.beginPath(); ctx.ellipse(0, Y, R * r, Q * r, 0, 0, 7); ctx.strokeStyle = ARK; ctx.lineWidth = w + 7; ctx.stroke(); ctx.strokeStyle = r === 1 ? '#d8482f' : '#e8a43a'; ctx.lineWidth = w; ctx.stroke(); } for (let i = 0; i < 8; i++) { const k = a + i * 0.7854; stroke([on(k, 0.06), on(k)], ARK, 14); stroke([on(k, 0.06), on(k)], '#f0e0b8', 7); stroke([on(k, 0.62), on(k + 0.39, 1), on(k + 0.7854, 0.62)], 'rgba(240,224,184,.55)', 4); }
      for (let i = 0; i < 40; i++) { const [x, y] = on(a + i / 40 * 6.283), h = (i + Math.floor(t / 9)) % 4 === 0; if (h) glow(x, y, 34, 'rgba(255,226,140,.55)'); dot(x, y, h ? 7.5 : 5.5, h ? '#fff6c8' : ['#ffcf4a', '#ff8a5a', '#8af0e0'][i % 3], 2, ARK); } glow(0, Y, 150, 'rgba(255,220,130,.4)'); dot(0, Y, 46, '#d8482f', 6, ARK); dot(0, Y, 30, '#ffcf4a', 4, ARK); for (let i = 0; i < 5; i++) { const k = a * 1.5 + i * 1.257; dot(Math.cos(k) * 15, Y + Math.sin(k) * 15, 4, '#fff6c8'); }
      ctx.fillStyle = 'rgba(20,70,84,.9)'; ctx.fillRect(-2600, 400, 5200, 700); ctx.strokeStyle = 'rgba(190,240,230,.55)'; ctx.lineWidth = 4; for (let j = 0; j < 4; j++) { ctx.beginPath(); for (let x = -1500; x <= 1500; x += 30) ctx.lineTo(x, 402 + j * 42 + Math.sin(x * 0.012 + t * 0.03 * (j % 2 ? -1 : 1) + j * 2) * 7); ctx.globalAlpha = 1 - j * 0.22; ctx.stroke(); } ctx.globalAlpha = 1;
      for (let i = 0; i < 22; i++) { const y = 414 + (i % 8) * 22, x = Math.sin(i * 2.4 + t * 0.006) * (360 + i * 4); stroke([[x - 18, y], [x + 18, y]], ['rgba(255,216,120,.5)', 'rgba(255,140,100,.45)', 'rgba(255,246,200,.5)'][i % 3], 4); }   // its lights on the water
    },
    scale(t) {
      const A = Arena.st, d = A.d || 0, r = d / 430 * 0.72, X = Math.cos(r) * 430, Y = -470, L = [-X, Y - Math.sin(r) * 430], R = [X, Y + Math.sin(r) * 430]; stroke([[0, 120], [0, Y]], ARK, 52); stroke([[0, 120], [0, Y]], '#b8862a', 42); stroke([[-10, 120], [-10, Y]], '#ffe08a', 7); for (const y of [-60, -200, -340]) { ctx.fillStyle = '#8a5a1a'; ctx.strokeStyle = ARK; ctx.lineWidth = 4; rr(-31, y, 62, 18, 6); ctx.fill(); ctx.stroke(); }
      G.plats.forEach(p => { if (p.sd > 2) return; const e = p.sd === 1 ? L : R; for (const s of [-1, 0, 1]) { const a = [e[0], e[1] + 14], b = [p.x + s * (p.w / 2 - 26), p.y - (s ? 4 : -2)], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 17); if (!s) continue; for (let i = 0; i < n; i++) { const x = lerp(a[0], b[0], i / n), y = lerp(a[1], b[1], i / n); ctx.beginPath(); ctx.ellipse(x, y, i % 2 ? 4 : 7, 9, Math.atan2(b[1] - a[1], b[0] - a[0]) + 1.57, 0, 7); ctx.strokeStyle = ARK; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = '#ffce4a'; ctx.lineWidth = 3; ctx.stroke(); } } });
      ctx.save(); ctx.translate(0, Y); ctx.rotate(r); shape([[-450, -4], [-420, 30, -230, 2], [-90, -26, 0, 26], [90, -26, 230, 2], [420, 30, 450, -4], [420, -30, 230, -24], [90, -52, 0, -34], [-90, -52, -230, -24], [-420, -30, -450, -4]], lit(-50, 30, '#ffe79a', '#b07a1a'), 6, ARK); for (const s of [-1, 1]) { dot(s * 430, 4, 21, '#ffce4a', 5, ARK); dot(s * 430, 4, 9, '#e0342b', 3, ARK); } ctx.restore(); dot(0, Y, 40, '#ffce4a', 6, ARK); dot(0, Y, 24, '#3fa6ff', 5, ARK); dot(-7, Y - 8, 7, 'rgba(255,255,255,.85)'); stroke([[0, Y - 40], [0, Y - 74]], ARK, 18); stroke([[0, Y - 40], [0, Y - 74]], '#ffce4a', 10); dot(0, Y - 84, 15, '#e0342b', 5, ARK);
    },
    hole(t) {
      const c = ctx.createLinearGradient(0, HOLE.top, 0, HOLE.bot); c.addColorStop(0, 'rgba(160,210,255,.34)'); c.addColorStop(0.3, 'rgba(150,170,255,.07)'); c.addColorStop(0.75, 'rgba(150,170,255,.07)'); c.addColorStop(1, 'rgba(160,210,255,.4)'); ctx.fillStyle = c; ctx.fillRect(-HOLE.w, HOLE.top, HOLE.w * 2, HOLE.bot - HOLE.top); for (let i = 0; i < 26; i++) { const x = (seeded(i) - 0.5) * HOLE.w * 1.9, v = 3 + seeded(i + 40) * 5, h = HOLE.bot - HOLE.top, y = HOLE.top + (t * v + seeded(i + 80) * h) % h; stroke([[x, y], [x, y + 18 + v * 5]], `rgba(220,236,255,${0.14 + seeded(i + 9) * 0.3})`, 2.6); }
      Arena.ring(0, HOLE.top, HOLE.w, 46, t, 1); for (const s of [-1, 1]) Arena.ring(s * HOLE.side, (HOLE.y0 + HOLE.y1) / 2 - 20, 44, 172, t, 1);
    }
  },
  ring(x, y, a, b, t, back) {   // a round door with the night on the other side. a, b: how wide and how tall
    if (back) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 7); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, '#ffffff'); g.addColorStop(0.28, '#9fe6ff'); g.addColorStop(0.62, '#5a4ae0'); g.addColorStop(1, '#1a0f4a'); ctx.translate(x, y); ctx.scale(a, b); ctx.fillStyle = g; ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.scale(a, b); for (let i = 0; i < 5; i++) { ctx.beginPath(); for (let q = 0; q < 22; q++) { const k = q * 0.24 + i * 1.257 - t * 0.05, r = q / 22; ctx.lineTo(Math.cos(k) * r, Math.sin(k) * r); } ctx.strokeStyle = ['#ff8fc0', '#7fe3ff', '#ffe14d', '#b8f24a', '#c9b8ff'][i]; ctx.globalAlpha = 0.6; ctx.lineWidth = 0.07; ctx.stroke(); } ctx.restore(); ctx.globalAlpha = 1; }
    ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, back ? 0 : 0.02, back ? 7 : 3.12); ctx.strokeStyle = ARK; ctx.lineWidth = 17; ctx.stroke(); ctx.strokeStyle = '#bfe6ff'; ctx.lineWidth = 10; ctx.stroke(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.setLineDash([26, 40]); ctx.lineDashOffset = -t * 1.4; ctx.stroke(); ctx.setLineDash([]);
  },
  rims(t) { t = SAVE.still ? 0 : t; Arena.ring(0, HOLE.bot, HOLE.w, 52, t, 1); Arena.ring(0, HOLE.top, HOLE.w, 46, t); },
  flower(p, i, t) { const s = Arena.st.sag ? Arena.st.sag[i] : 0, k = p.w / 232, v = Arena.st.v0 || 0; ctx.fillStyle = 'rgba(20,40,10,.22)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 30, p.w * 0.42, 15, 0, 0, 7); ctx.fill(); shape([[p.x - 34, p.y + 14], [p.x - 26, p.y + 46, p.x, p.y + 52], [p.x + 26, p.y + 46, p.x + 34, p.y + 14]], '#4a8a36', 5, ARK); GDN.bloom(p.x, p.y + 8, k, [0, 1, 2, 3, 4][i] % ZIN.length, 0.27 + s * 0.0004, Math.sin(t * 0.012 + i) * 0.12); },
  car(p, i, t) { const C = ['#ff7a5a', '#ffcf4a', '#6ad8c8', '#c48af0', '#ff9ac8', '#8ac85a', '#5aa8f0', '#f0a04a'][i], x = p.x, y = p.y, w = p.w / 2; stroke([[x, y - 34], [x - w + 12, y + 2]], ARK, 9); stroke([[x, y - 34], [x + w - 12, y + 2]], ARK, 9); stroke([[x, y - 34], [x - w + 12, y + 2]], '#f0e0b8', 4); stroke([[x, y - 34], [x + w - 12, y + 2]], '#f0e0b8', 4); shape([[x - w, y], [x - w + 10, y + 52, x - w * 0.5, y + 56], [x + w * 0.5, y + 56], [x + w - 10, y + 52, x + w, y]], lit(y, y + 56, C, mix8(C, '#4a1a3a', 0.45)), 6, ARK); for (let q = 0; q < 5; q++) { const a = x - w + 14 + q * (p.w - 28) / 4; if (q % 2) { ctx.fillStyle = 'rgba(255,255,255,.34)'; ctx.fillRect(a - 11, y + 9, 22, 40); } } ctx.fillStyle = '#fff4d8'; ctx.strokeStyle = ARK; ctx.lineWidth = 5; rr(x - w - 7, y - 5, p.w + 14, 15, 7); ctx.fill(); ctx.stroke(); dot(x, y - 36, 9, '#ffcf4a', 4, ARK); },
  pan(p, i, t) { const x = p.x, y = p.y, w = p.w / 2; shape([[x - w, y], [x - w * 0.8, y + 62, x - 60, y + 66], [x + 60, y + 66], [x + w * 0.8, y + 62, x + w, y]], lit(y, y + 66, '#ffdf7a', '#a86e18'), 6, ARK); stroke([[x - w * 0.74, y + 22], [x - w * 0.5, y + 46, x - 50, y + 50]], 'rgba(255,255,255,.6)', 5); for (let q = -2; q < 3; q++) { const a = x + q * w * 0.3; dot(a, y + 34, 10, ['#e0342b', '#3fa6ff', '#4ac86a'][(q + 2) % 3], 4, ARK); dot(a - 3, y + 31, 3, 'rgba(255,255,255,.8)'); } ctx.fillStyle = '#ffe79a'; ctx.strokeStyle = ARK; ctx.lineWidth = 5; rr(x - w - 8, y - 4, p.w + 16, 16, 8); ctx.fill(); ctx.stroke(); },
  gold(t) {   // the chest: first its shadow, then the chest
    const c = Arena.chest(); if (!c) return; const p = G.plats.find(q => q.sd === (c.s > 0 ? 2 : 1)); if (!p) return; const x = p.x, land = c.h <= 0, y = p.y - c.h; if (!land) { ctx.globalAlpha = 0.25 + 0.35 * (1 - c.h / 760); ctx.fillStyle = '#2a0a14'; ctx.beginPath(); ctx.ellipse(x, p.y + 3, 40 + 30 * (1 - c.h / 760), 10, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; if (c.t < 100) { if (Math.floor(t / 8) % 2) { ctx.save(); ctx.translate(x, p.y - 210); shape([[-26, -34], [26, -34], [0, 14]], '#ffe14d', 5, ARK); ctx.restore(); } return; } }
    ctx.save(); ctx.globalAlpha = 1 - clamp(c.gone, 0, 1); ctx.translate(x, y); if (land) { const q = clamp((c.t - 146) / 14, 0, 1); ctx.scale(1 + 0.2 * (1 - q), 1 - 0.24 * (1 - q)); } glow(0, -50, 120, 'rgba(255,214,90,.5)'); shape([[-58, 0], [-58, -52], [58, -52], [58, 0]], lit(-52, 0, '#b0622a', '#6a3414'), 6, ARK); shape([[-64, -50], [-60, -100, 0, -102], [60, -100, 64, -50]], lit(-102, -50, '#d07a38', '#8a4a1c'), 6, ARK); for (const q of [-40, 40]) { ctx.fillStyle = '#ffce4a'; ctx.strokeStyle = ARK; ctx.lineWidth = 3.4; ctx.fillRect(q - 8, -94, 16, 94); ctx.strokeRect(q - 8, -94, 16, 94); } dot(0, -48, 15, '#ffce4a', 5, ARK); ctx.fillStyle = ARK; ctx.fillRect(-3, -52, 6, 11); if (land) for (let i = 0; i < 7; i++) dot(-78 + i * 26, -5, 8, i % 2 ? '#ffe79a' : '#ffce4a', 3, ARK); ctx.restore();
  },
  water(t) { const r = Arena.rain(); if (!r) return; const l = cam.x - W / 2 / cam.z, w = W / cam.z, y0 = cam.y - H / 2 / cam.z, h = H / cam.z; ctx.save(); ctx.globalAlpha = r.k; ctx.fillStyle = 'rgba(150,220,255,.13)'; ctx.fillRect(l, y0, w, h); for (let i = 0; i < 70; i++) { const v = 15 + seeded(i) * 9, x = l + ((r.s * (t * v * 0.8) + seeded(i + 50) * w) % w + w) % w, y = y0 + (t * v * 0.55 + seeded(i + 90) * h) % h; stroke([[x, y], [x + r.s * v * 2, y + v * 1.3]], i % 3 ? 'rgba(206,240,255,.75)' : 'rgba(255,255,255,.9)', 3); } for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(cam.x - r.s * w * 0.1, y0 + h * 1.15, h * (0.72 + i * 0.02), 3.5, 5.9); ctx.strokeStyle = ['#ff5a5a', '#ffa03a', '#ffe14d', '#7ad85a', '#4aa8ff', '#a86af0'][i]; ctx.globalAlpha = r.k * 0.2; ctx.lineWidth = h * 0.021; ctx.stroke(); } ctx.restore(); }
};
const WHEEL = { y: -170 }, HOLE = { w: 215, top: -700, bot: 330, side: 1010, y0: -290, y1: 30 };
[
  ['bed', 'The flower bed', { th: 'garden', p: [['p', -780, -120, 210], ['p', -430, -215, 220], ['p', 0, -330, 240], ['p', 430, -215, 220], ['p', 780, -120, 210], ['g', 0, 60, 1000, 240], ['g', -1120, 30, 300, 260], ['g', 1120, 30, 300, 260], ['d', -420, 60, 0, 0], ['d', 420, 60, 0, 2], ['d', -1120, 30, 0, 1], ['d', 1120, 30, 0, 1]], f: [-330, -110, 110, 330] }, 'Flowers bounce'],
  ['wheel', 'Harbor wheel', { th: 'harbor', p: [...Array.from({ length: 8 }, (_, i) => ['p', Math.round(Math.sin(i * 0.7854) * 400), Math.round(-136 + Math.cos(i * 0.7854) * 340), 170]), ['g', -690, 40, 300, 300], ['g', 690, 40, 300, 300], ['p', -720, -150, 170], ['p', 720, -150, 170], ['p', 0, -150, 150], ['d', -760, 40, 0, 0], ['d', 760, 40, 0, 1], ['d', -620, 40, 0, 2]], f: [[-283, 104], [283, 104], [-283, -376], [283, -376]] }, 'It turns'],
  ['scale', 'Treasure scale', { th: 'castle', p: [['p', -430, -40, 400], ['p', 430, -40, 400], ['g', 0, 120, 210, 260], ['g', -850, 10, 200, 320], ['g', 850, 10, 200, 320], ['p', 0, -250, 190], ['d', -890, 10, 0, 0], ['d', 890, 10, 0, 0], ['d', -60, 120, 0, 2]], f: [-510, -350, 350, 510] }, 'The heavy side sinks'],
  ['hole', 'Fall forever', { th: 'lake', p: [['m', 0, -170, 190, 250, 0], ['g', -610, 0, 700, 260], ['g', 610, 0, 700, 260], ['p', -560, -160, 230], ['p', 560, -160, 230], ['p', -760, -310, 190], ['p', 760, -310, 190], ['d', -400, 0, 0, 0], ['d', 400, 0, 0, 1], ['d', -840, 0, 0, 2], ['d', 840, 0, 0, 0]], f: [-560, -380, 380, 560] }, 'A hole with no bottom']
].forEach(([k, n, m, note]) => { const s = Maps.build({ n, th: m.th, sc: 0, p: [...m.p.map(q => [...q, 0, 0, 0].slice(0, 6)), ...m.f.map(x => x.length ? ['f', ...x, 0, 0, 0] : ['f', x, k === 'bed' ? 60 : k === 'scale' ? -40 : 0, 0, 0, 0])] }, 'arena-' + k); STAGES.push(Object.assign(s, { arena: k, note })); });
// ---------------- hooks ----------------
const plAr = Maps.place, woAr = Maps.world, thAr = Maps.thin, tuAr = Maps.touch, ssAr = stepShots, baAr = Maps.back;
Maps.place = () => { plAr.call(Maps); Arena.place(); };
Maps.thin = (p, st, ice, t) => { if (Arena.on() && Arena.plat(p, t)) return; thAr.call(Maps, p, st, ice, t); };
Maps.world = t => { if (!Arena.on()) return woAr.call(Maps, t); if (Maps.small || Arena.st.g !== G.plats) Arena.place(); Arena.behind(t); woAr.call(Maps, t); Arena.over(t); };
Maps.touch = f => { tuAr.call(Maps, f); if (Arena.on()) Arena.each(f); };
stepShots = () => { ssAr(); if (Arena.on()) Arena.shots(); };
Maps.back = f => { const q = baAr.call(Maps, f); if (Arena.on() === 'scale') { const p = G.plats.find(p => p.sd === (q.x < 0 ? 1 : 2)); q.y = p.y - 430; } if (Arena.on() === 'wheel') { q.x = (f.slot % 2 ? 1 : -1) * (660 + (f.slot > 1 ? 50 : 0)); q.y = -390; } return q; };
const ouAr = Maps.out; Maps.out = f => ouAr.call(Maps, f) || (Arena.on() === 'scale' && (Math.abs(f.x) > 1160 || f.y < -760 || f.y > 480));   // the scale hangs in the open: not far to fly
// up on a flower, in a car or in a pan, the floor that matters is the thing you are standing on. A shot remembers the one it started on
const flAr = Maps.floor; Maps.floor = o => {
  const k = Arena.on(); if (k === 'keys' && o) { const g = o.ground || o.by && o.by.ground, p = g && g.sd < 13 ? g : G.plats.find(q => q.sd < 13 && Math.abs(q.x - (isFinite(o.x) ? o.x : 0)) <= 50) || G.plats[0]; return { ...p, x: 0, w: 1200, bx: 0 }; } if (!k || k === 'hole' || !o) return flAr.call(Maps, o); if (o.ground) return o.ground;
  if (o.gp) { const p = G.plats.find(q => q.sd === o.gp); if (p) return p; } const near = (x, y) => { let b = null, d = 1e9; for (const p of G.plats) { const q = Math.max(0, Math.abs(x - p.x) - p.w / 2) + (p.y < y - 40 ? (y - p.y) * 1.5 : Math.abs(p.y - y) * 0.4); if (q < d) { d = q; b = p; } } return b; };
  if (o.by && o.k) { const p = o.by.ground || near(o.x, isFinite(o.y) ? o.y : o.by.y); o.gp = p.sd; return p; } return isFinite(o.x) && isFinite(o.y) ? near(o.x, o.y) : flAr.call(Maps, o);
};
