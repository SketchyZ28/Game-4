// =========================================================
// MAPS.JS - big battle maps built out of pieces: the ones that come with the game, and the ones made in the editor.
// Everything that lets a fight happen on more than one floor, or on a field that scrolls by itself, lives here.
// A map: { n: name, th: theme, sc: scroll speed 0-3, p: pieces }
// A piece: [kind, x, y, w, a, b]. Up is negative y. x = centre, y = top.
//   g ground (a = how deep)   p thin platform   m moving platform (a, b = how far it swings sideways / up)
//   s spring   k spikes   d scenery (a = which one)   f where fighters start
// =========================================================
const THEMES = {
  ruins:   { name: 'Ancient ruins', grav: 1, song: 5, sky: ['#17364f', '#3f8f96', '#f2c983', '#fff0c2'], body: ['#b9a47c', '#5d5140'], top: '#7fb651' },
  site:    { name: 'Construction site', grav: 1, song: 2, sky: ['#2b6cb8', '#6db8ea', '#ffd49a', '#fff0d2'], body: ['#a8a29a', '#5a554f'], top: '#ffc21f' },
  space:   { name: 'Asteroid field', grav: 0.7, song: 3, sky: ['#070312', '#26104a', '#7a1f6e', '#e8743f'], body: ['#7d6a86', '#2a2036'], top: '#b9a3c9' },
  paper:   { name: 'Notebook', grav: 1, song: 4, sky: ['#fdf9ec', '#fdf9ec', '#fdf9ec', '#fdf9ec'], body: ['#fffdf5', '#e9dfc4'], top: '#79c96a' },
  ember:   { name: 'Volcano', grav: 1, song: 2, sky: ['#14070f', '#4a1220', '#b8401c', '#ff9a3c'], body: ['#5a4650', '#241a22'], top: '#8a7078' },
  candy:   { name: 'Candy land', grav: 1, song: 7, sky: ['#ff8fc0', '#ffb8d8', '#ffdcae', '#fff4d6'], body: ['#f7d3a0', '#c98a5a'], top: '#ff9cc4' },
  blue:    { name: 'Blueprint', grav: 1, song: 3, sky: ['#14397c', '#1d4ea4', '#2a63c0', '#3a78d6'], body: ['#2459b0', '#123070'], top: '#dcecff' },
  rooftop: { name: 'City rooftops', grav: 1, song: 3 }, moon: { name: 'Moon', grav: 0.72, song: 5 }, scrapyard: { name: 'Scrapyard', grav: 1, song: 2 }
};
for (const k of ['rooftop', 'moon', 'scrapyard']) { const s = STAGES.find(q => q.id === k); Object.assign(THEMES[k], { sky: s.sky, body: s.body, top: s.top }); }
const TH = Object.keys(THEMES), SPEEDS = [0, 1.3, 2, 2.8], SPEED_NAMES = ['Stays still', 'Slow', 'Medium', 'Fast'], EDGE = 760, LIMIT = 120;

const BUILTIN = [
  { n: 'Ancient Ruins', th: 'ruins', sc: 0, p: [
    ['g', -1100, 0, 520, 260], ['g', 0, 60, 1000, 300], ['g', 1100, 0, 520, 260], ['g', -1270, -180, 180, 180], ['g', 1270, -180, 180, 180],
    ['m', -670, -20, 180, 0, 120], ['m', 670, -20, 180, 0, 120], ['p', -320, -90, 220, 0, 0], ['p', 320, -90, 220, 0, 0], ['g', 0, -210, 300, 80], ['p', -1010, -170, 200, 0, 0], ['p', 1010, -170, 200, 0, 0],
    ['s', -900, 0, 0, 0, 0], ['s', 900, 0, 0, 0, 0], ['k', 0, 60, 140, 0, 0], ['d', -440, 60, 0, 0, 0], ['d', 440, 60, 0, 0, 0], ['d', -1090, 0, 0, 1, 0], ['d', 1090, 0, 0, 1, 0], ['d', -110, -210, 0, 2, 0], ['d', 110, -210, 0, 2, 0], ['d', -1250, -180, 0, 2, 0], ['d', 1250, -180, 0, 2, 0],
    ['f', -380, 60, 0, 0, 0], ['f', -190, 60, 0, 0, 0], ['f', 190, 60, 0, 0, 0], ['f', 380, 60, 0, 0, 0]] },
  { n: 'Girder Dash', th: 'site', sc: 2, p: [
    ['g', 0, 0, 1240, 240], ['p', -300, -140, 220, 0, 0], ['p', 220, -140, 240, 0, 0], ['g', 900, -60, 360, 300], ['g', 1330, -140, 300, 380], ['s', 1130, -60, 0, 0, 0], ['p', 1420, -330, 220, 0, 0],
    ['m', 1700, -120, 220, 110, 0], ['g', 2240, 0, 640, 240], ['k', 2240, 0, 160, 0, 0], ['p', 2240, -150, 300, 0, 0], ['p', 2060, -290, 200, 0, 0], ['m', 2720, -60, 200, 0, 130], ['g', 3170, -40, 560, 280], ['p', 3170, -190, 240, 0, 0], ['p', 3560, -130, 200, 0, 0], ['g', 3960, 0, 460, 240], ['s', 4120, 0, 0, 0, 0], ['p', 3960, -290, 260, 0, 0],
    ['d', -520, 0, 0, 0, 0], ['d', 480, 0, 0, 1, 0], ['d', 830, -60, 0, 2, 0], ['d', 2470, 0, 0, 0, 0], ['d', 3010, -40, 0, 1, 0], ['d', 3850, 0, 0, 2, 0], ['f', -330, 0, 0, 0, 0], ['f', -110, 0, 0, 0, 0], ['f', 110, 0, 0, 0, 0], ['f', 330, 0, 0, 0, 0]] },
  { n: 'Meteor Drift', th: 'space', sc: 1, p: [
    ['g', 0, 0, 980, 240], ['p', -260, -170, 200, 0, 0], ['p', 260, -170, 200, 0, 0], ['g', 740, -90, 260, 150], ['g', 1130, 20, 320, 200], ['m', 1130, -170, 200, 120, 40], ['g', 1560, -70, 300, 170], ['s', 1650, -70, 0, 0, 0], ['p', 1600, -330, 220, 0, 0],
    ['g', 2060, 10, 440, 230], ['p', 2060, -170, 220, 0, 0], ['g', 2500, -110, 220, 130], ['m', 2800, -60, 190, 0, 130], ['g', 3200, 0, 520, 240], ['k', 3360, 0, 120, 0, 0], ['p', 3200, -180, 240, 0, 0], ['g', 3650, -80, 240, 150],
    ['d', -400, 0, 0, 0, 0], ['d', 390, 0, 0, 1, 0], ['d', 1040, 20, 0, 2, 0], ['d', 2200, 10, 0, 0, 0], ['d', 3030, 0, 0, 1, 0], ['d', 3680, -80, 0, 2, 0], ['f', -280, 0, 0, 0, 0], ['f', -100, 0, 0, 0, 0], ['f', 100, 0, 0, 0, 0], ['f', 280, 0, 0, 0, 0]] },
  { n: 'Notebook Dash', th: 'paper', sc: 2, p: [
    ['g', 0, 0, 1300, 300], ['p', -260, -140, 220, 0, 0], ['p', 260, -140, 220, 0, 0], ['p', 0, -270, 220, 0, 0], ['g', 980, 0, 380, 300], ['k', 980, 0, 120, 0, 0], ['p', 980, -150, 240, 0, 0], ['g', 1480, -80, 380, 300], ['s', 1610, -80, 0, 0, 0], ['g', 1880, -260, 260, 480], ['m', 2250, -170, 200, 130, 0], ['g', 2760, 0, 700, 300], ['p', 2620, -140, 200, 0, 0], ['p', 2920, -270, 200, 0, 0], ['g', 3370, -40, 260, 300], ['p', 3370, -200, 200, 0, 0],
    ['d', -560, 0, 0, 0, 0], ['d', 560, 0, 0, 1, 0], ['d', 1360, -80, 0, 1, 0], ['d', 2480, 0, 0, 0, 0], ['d', 3040, 0, 0, 2, 0], ['f', -330, 0, 0, 0, 0], ['f', -110, 0, 0, 0, 0], ['f', 110, 0, 0, 0, 0], ['f', 330, 0, 0, 0, 0]] }
];

const Maps = {
  // ---------------- reading maps (never trust one that came from somewhere else) ----------------
  clean(m) {
    if (!m || typeof m !== 'object' || !Array.isArray(m.p)) return null; const num = (v, a, b) => { v = Math.round(+v); return isFinite(v) ? clamp(v, a, b) : 0; }, p = [];
    for (const q of m.p.slice(0, LIMIT)) {
      if (!Array.isArray(q) || typeof q[0] !== 'string' || !'gpmskdf'.includes(q[0]) || q[0].length !== 1) continue; const k = q[0], o = [k, num(q[1], -6000, 6000), num(q[2], -900, 400), 0, 0, 0];
      if ('gpmk'.includes(k)) o[3] = num(q[3], k === 'k' ? 40 : 80, k === 'g' ? 1600 : 700); if (k === 'g') o[4] = num(q[4], 60, 600); if (k === 'm') { o[4] = num(q[4], -500, 500); o[5] = num(q[5], -400, 400); } if (k === 'd') o[4] = num(q[4], 0, 2); p.push(o);
    }
    return { n: String(m.n || 'My map').replace(/[^\p{L}\p{N} '!?.-]/gu, '').trim().slice(0, 20) || 'My map', th: TH.includes(m.th) ? m.th : 'ruins', sc: num(m.sc, 0, 3), p };
  },
  code: m => 'URS1.' + btoa(unescape(encodeURIComponent(JSON.stringify(Maps.clean(m))))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
  decode(s) { const q = /URS1\.([\w-]{8,24000})/.exec(String(s)); if (!q) return null; try { return Maps.clean(JSON.parse(decodeURIComponent(escape(atob(q[1].replace(/-/g, '+').replace(/_/g, '/')))))); } catch (e) { return null; } },
  // ---------------- a map becomes a stage ----------------
  build(m, id) {
    m = Maps.clean(m) || Maps.clean(BUILTIN[0]); const T = THEMES[m.th], mk = (q, off, i) => { const [k, x, y, w, a, b] = q; return { k, x: x + off, y, w, a, b, sd: i + 1 }; };
    let L = m.p.map((q, i) => mk(q, 0, i)); const flat = L.filter(q => 'gpm'.includes(q.k)); if (!flat.length) { const g = mk(['g', 0, 0, 900, 240, 0], 0, 0); L.push(g); flat.push(g); }
    const ext = () => { const f = L.filter(q => 'gpm'.includes(q.k)), r = q => q.w / 2 + (q.k === 'm' ? Math.abs(q.a) : 0); return [Math.min(...f.map(q => q.x - r(q))), Math.max(...f.map(q => q.x + r(q)))]; };
    let [lo, hi] = ext(), len = 0; const starts = L.filter(q => q.k === 'f');
    if (m.sc) { const one = hi - lo + 170, need = 2200 + Math.max(...flat.map(q => q.w + 2 * Math.abs(q.k === 'm' ? q.a : 0))), n = Math.min(12, Math.ceil(need / one)), base = L.slice(); for (let i = 1; i < n; i++) L.push(...base.filter(q => q.k !== 'f').map(q => ({ ...q, x: q.x + i * one }))); len = one * n; }
    const P = q => ({ x: q.x, y: q.y, w: q.w, bx: q.x, by: q.y, solid: q.k === 'g', d: q.a, mx: q.k === 'm' ? q.a : 0, my: q.k === 'm' ? q.b : 0, sp: q.k === 'm' ? Math.min(0.022, 2.4 / Math.max(60, Math.hypot(q.a, q.b))) : 0, sd: q.sd });
    const pl = L.filter(q => 'gpm'.includes(q.k)); return { id, name: m.n.toUpperCase(), grav: T.grav, song: T.song, sky: T.sky, body: T.body, top: T.top, th: m.th, multi: true, lv: m, scroll: SPEEDS[m.sc], len, lo, hi, starts,
      plats: [...pl.filter(q => q.k === 'g'), ...pl.filter(q => q.k !== 'g')].map(P), bits: L.filter(q => 'skd'.includes(q.k)).map(q => ({ ...q, bx: q.x, t: 0 })) };
  },
  // ---------------- while fighting ----------------
  begin(st) {
    G.multi = !!st.multi; Maps.nextSky = SKYFALL.first * 60; G.bits = G.multi ? st.bits.map(b => ({ ...b })) : []; if (!G.multi) { G.scroll = null; return; }
    const S0 = Maps.spots(4), cx = S0.reduce((a, s) => a + s.x, 0) / 4; G.scroll = st.scroll ? { x: cx, v: st.scroll } : null; Maps.box = { l: Math.min(...st.plats.map(p => p.x - p.w / 2 - Math.abs(p.mx))), r: Math.max(...st.plats.map(p => p.x + p.w / 2 + Math.abs(p.mx))), t: Math.min(...st.plats.map(p => p.y - Math.abs(p.my))), b: Math.max(...st.plats.map(p => p.y + Math.abs(p.my))) };
    G.f.forEach((f, i) => { const s = Maps.spots(G.f.length)[i]; f.x = s.x; f.face = s.x <= cx ? 1 : -1; Maps.stand(f, s.y); if (f.pet) { f.pet.x = f.x; f.pet.y = f.y - 60; } }); cam.x = cx; cam.y = (G.f[0] ? G.f[0].y : 0) - 140;
  },
  spots(n) {
    const st = G.st, a = st.starts; if (a.length) return Array.from({ length: n }, (_, i) => ({ x: a[i % a.length].x + Math.floor(i / a.length) * 60, y: a[i % a.length].y }));
    const mid = (st.lo + st.hi) / 2, p = st.plats.reduce((b, q) => (Math.min(q.w, 700) - Math.abs(q.bx - mid) * 0.3 > Math.min(b.w, 700) - Math.abs(b.bx - mid) * 0.3 ? q : b)); return Array.from({ length: n }, (_, i) => ({ x: p.bx + (n > 1 ? lerp(-0.36, 0.36, i / (n - 1)) : 0) * Math.min(p.w, 1200), y: p.by }));
  },
  stand(f, y) { let b = null; for (const p of G.plats) if (Math.abs(f.x - p.x) < p.w / 2 && p.y >= y - 24 && (!b || p.y < b.y)) b = p; f.ground = b; f.y = b ? b.y : y; },
  floor(o) {   // the floor that matters most to whoever is asking
    const g = o && o.ground; if (g && g.solid) return g; const x = o && isFinite(o.x) ? o.x : cam.x, y = o && isFinite(o.y) ? o.y : 0; let b = null, d = 1e9, any = G.plats[0] && G.plats[0].solid;
    for (const p of G.plats) { if (any && !p.solid) continue; const q = Math.max(0, Math.abs(x - p.x) - p.w / 2) + (p.y < y - 40 ? (y - p.y) * 1.5 : (p.y - y) * 0.4); if (q < d) { d = q; b = p; } } return b;
  },
  place() {   // where every piece is right now, from the clock and how far the field has scrolled
    const st = G.st, s = G.scroll, back = s ? s.x - 1050 : 0;
    for (const p of G.plats) { const lap = s ? Math.max(0, Math.ceil((back - (p.bx + p.w / 2 + Math.abs(p.mx))) / st.len)) : 0, k = p.sp ? Math.sin(G.t * p.sp) : 0, nx = p.bx + lap * st.len + k * p.mx, ny = p.by - k * p.my; p.dx = Math.abs(nx - p.x) > 200 ? 0 : nx - p.x; p.dy = ny - p.y; p.x = nx; p.y = ny; }
    for (const b of G.bits) b.x = b.bx + (s ? Math.max(0, Math.ceil((back - b.bx - b.w / 2) / st.len)) * st.len : 0);
  },
  step() { if (G.scroll && !G.over) G.scroll.x += G.scroll.v; Maps.place(); if (G.st.th === 'space' && !G.over) Maps.sky(); for (const b of G.bits) if (b.t > 0) b.t--; },
  sky() {   // asteroid field: every now and then something falls out of the sky
    if (--Maps.nextSky > 0) return; Maps.nextSky = rand(SKYFALL.min, SKYFALL.max) * 60; const n = Math.random() < SKYFALL.shower ? 5 : 1 + Math.floor(Math.random() * 2), c = G.scroll ? G.scroll.x + 90 : cam.x, near = G.plats.filter(p => Math.abs(p.x - c) < 640 + p.w / 2); if (!near.length) return;
    if (n === 5) Game.pop(c, cam.y - 170, 'METEOR SHOWER!', '#ff9a4a', true); if (!G.demo) Sound.power();
    for (let i = 0; i < n; i++) { const p = pick(near), a = Math.max(p.x - p.w / 2 + 20, c - 620), b = Math.min(p.x + p.w / 2 - 20, c + 620), x = a < b ? rand(a, b) : p.x, d = Math.random() < 0.5 ? -1 : 1; shots.push({ k: 'meteor', by: Maps.env, x: x - d * 4.5 * 56, y: -9999, a: x, vx: d * 4.5, vy: 15, h: p.y, s: Math.floor(Math.random() * 4), t: -i * 16 }); }
  },
  back(f) {   // a knocked out fighter drops in over solid ground
    let x, y; if (G.scroll) { const s = G.scroll.x + 260; let b = null, d = 1e9; for (const p of G.plats) { const q = Math.max(0, Math.abs(s - p.x) - p.w / 2 + 50) + Math.abs(p.sp ? 200 : 0); if (q < d) { d = q; b = p; } } x = clamp(s + (f.slot - 1.5) * 50, b.x - b.w / 2 + 40, b.x + b.w / 2 - 40); y = b.y; }
    else { const s = Maps.spots(4)[f.slot % 4]; x = s.x; y = s.y; } return { x, y: y - 430 };
  },
  walls(f, ox) {   // sides and undersides of every block
    for (const p of G.plats) {
      if (!p.solid) continue; const top = p.y, bot = p.y + p.d, hw = p.w / 2 + 14, h = 80 * f.size; if (Math.abs(f.x - p.x) >= hw || f.y <= top + 6 || f.y - h >= bot) continue;
      if (f.ground && f.ground !== p && f.y - top <= 28) { f.ground = p; f.y = top; continue; }   // small steps
      const s = Math.sign(ox - p.x) || 1, side = Math.abs(ox - p.x) >= hw - 3 || f.ground || f.vy >= 0 || f.y - h < bot - 40;
      if (side) { f.x = p.x + s * hw; if (f.vx * s < 0) f.vx = f.launch ? -f.vx * 0.5 : 0; } else { f.vy = 2; f.y = bot + h; }
    }
  },
  ledge(f, ix) {
    if (f.ground || f.stun || f.pow || f.dodge || f.noLedge || f.ledge || f.vy <= -1) return;
    for (const p of G.plats) { if (!p.solid) continue; const ex = Math.abs(f.x - p.x) - p.w / 2, s = Math.sign(f.x - p.x); if (ex <= -4 || ex >= 40 || f.y <= p.y + 24 || f.y >= p.y + 132 || ix * -s < 0) continue; const nx = p.x + s * (p.w / 2 + 14); if (G.plats.some(q => q.solid && q !== p && Math.abs(nx - q.x) < q.w / 2 && q.y < p.y + 80 && q.y + q.d > p.y - 60)) continue; f.ledge = 16; f.atk = null; f.face = -s; f.x = nx; f.y = p.y + 84; return; }
  },
  env: { slot: -1, x: 0, y: 0, en: true, cpu: true, c: { id: 'spikes', color: '#ff5a4d', pow: 1, boom: 'OUCH!' }, dealt: 0, kos: 0, meter: 0, pow: null, stocks: 1 },
  touch(f) {   // springs and spikes
    if (f.ledge || f.pow) return; for (const b of G.bits) {
      if (b.k === 's' && f.vy >= 0 && Math.abs(f.x - b.x) < 44 && f.y > b.y - 20 && f.y < b.y + 12) { f.vy = -21.5 * Math.sqrt(G.st.grav * (G.ev.grav || 1)); f.ground = null; f.coy = 0; f.jumps = 1; f.rise = 1; f.airDodge = 1; f.launch = false; f.y = b.y - 20; b.t = 16; Sound.jump(); dust(f); return; }
      if (b.k === 'k' && !(f.inv > 0) && Math.abs(f.x - b.x) < b.w / 2 + 8 && f.y > b.y - 24 && f.y < b.y + 12) { const l = f.last, lt = f.lastT, e = Maps.env; e.x = b.x; e.y = b.y; Game.hit(e, f, 9, 7.5, 0.03, 80, Math.sign(f.x - b.x) || 1); f.last = l; f.lastT = lt; f.inv = Math.max(f.inv, 22); return; }
    }
  },
  out(f) {
    const s = G.scroll, b = Maps.box; if (f.y > b.b + 520 || f.y < b.t - 640) return true; if (!s) return f.x < b.l - 400 || f.x > b.r + 400;
    if (f.x > s.x + EDGE && !f.launch) { f.x = Math.max(s.x + EDGE, f.x - 14); f.vx = Math.min(f.vx, s.v); } return f.x < s.x - EDGE - 50 || f.x > s.x + EDGE + 420;
  },
  camera(vh) {
    if (G.scroll) { const v = G.f.filter(f => f.stocks > 0 && !(f.dead > 0)), y = v.length ? v.reduce((a, f) => a + clamp(f.y, -460, 200), 0) / v.length : 0; cam.z = Math.min(W / 1560, vh / 860); cam.x = G.scroll.x; cam.y = lerp(cam.y, clamp(y - 60, -200, 30), 0.05); return; }
    const b = Maps.box, live = G.f.filter(f => f.stocks > 0 && !(f.dead > 0)), lim = f => [clamp(f.x, b.l - 330, b.r + 330), clamp(f.y, b.t - 300, b.b + 260)], fit = a => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const f of a) { const [x, y] = lim(f); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y - 110); y1 = Math.max(y1, y + 20); } return [x0, x1, y0, y1]; };
    if (!live.length) return; const min = Math.min(W / 2100, vh / 1000), max = Math.min(W / 800, vh / 540), zof = q => Math.min(W / (q[1] - q[0] + 400), vh / (q[3] - q[2] + 300)); let q = fit(live);
    if (zof(q) < min) { const me = live.filter(f => Net.guest ? f.slot === Net.slot : !f.cpu), a = me.length ? me : [live[0]]; const n = live.filter(f => !a.includes(f)).sort((m, k) => Math.abs(m.x - a[0].x) - Math.abs(k.x - a[0].x)); let set = a; for (const f of n) { const t = fit([...set, f]); if (zof(t) >= min) { set = [...set, f]; q = t; } } if (set === a) q = fit(a); }   // too spread out: stay with the people, and whoever is close to them
    cam.z = lerp(cam.z, clamp(zof(q), min, max), 0.06); cam.x = lerp(cam.x, (q[0] + q[1]) / 2, 0.08); cam.y = lerp(cam.y, (q[2] + q[3]) / 2 + 30, 0.08);
  },
  // ---------------- CPU players on big maps ----------------
  roam(f) {
    const o = { x: 0, y: 0, jump: false, atk: false, dodge: false, pow: false }, a = f.ai, L = G.level, R = Math.random(), s = G.scroll, sy = f.y, e = Game.nearest(f); a.t--; if (G.over || f.stun) return o;
    let gx = e ? e.x : f.x, gy = e ? e.y : f.y, flee = false; if (s) { const lag = s.x - f.x; if (lag > 230 || (a.run && lag > -120)) { flee = true; a.run = 1; gx = s.x + 330; gy = f.y; } else a.run = 0; if (gx < s.x - 520) gx = s.x - 200; }
    const dx = gx - f.x, dy = gy - f.y, ad = Math.abs(dx), dir = Math.sign(dx) || f.face, spk = x => G.bits.some(b => b.k === 'k' && Math.abs(b.x - x) < b.w / 2 + 26 && Math.abs(b.y - sy) < 40);
    const has = (x, up = 30, dn = 430) => G.plats.some(p => Math.abs(x - p.x) < p.w / 2 - 6 && p.y > sy - up && p.y < sy + dn); if (ad > 52) o.x = dir * (L === 0 && !flee ? 0.78 : 1); if (a.back > 0 && !flee) { a.back--; o.x = -dir * 0.7; }
    const w0 = L && f.ground && shots.find(q => q.k === 'meteor' && q.t > 14 && q.t < 116 && Math.abs(q.a - f.x) < 105 && Math.abs(q.h - f.y) < 90); if (w0) { const u = Math.sign(f.x - w0.a) || 1; o.x = has(f.x + u * 80) ? u : -u; }   // that spot is about to be hit
    const w = Math.sign(o.x);
    if (f.ground) {
      const wall = w && G.plats.some(p => p.solid && p !== f.ground && p.y < sy - 28 && p.y + p.d > sy - 70 && Math.abs(f.x + w * 56 - p.x) < p.w / 2 + 14);
      if (w && (wall || spk(f.x + w * 70))) o.jump = true;
      else if (w && !has(f.x + w * 62)) { let go = false; for (let q = 110; q < 520 && !go; q += 50) go = has(f.x + w * q, 230); if (go || (s && flee)) o.jump = true; else o.x = 0; }
      if (dy < -95 && !flee && R < (e && e.ground ? 0.045 : 0.012) && G.plats.some(p => p.y < sy - 60 && p.y > sy - 330 && Math.abs(p.x - f.x) < p.w / 2 + 120)) o.jump = true;
      if (dy > 70 && !f.ground.solid && ad < 260 && G.plats.some(p => p !== f.ground && p.y > sy + 20 && Math.abs(f.x - p.x) < p.w / 2)) { o.y = 1; o.x = 0; }
      if (dy < -95 && ad < 60 && a.t % 90 < 45) o.x = (f.slot % 2 ? 1 : -1);   // under them: look for a way up
      if (o.x && Math.abs(f.vx) < 0.4) { if (++a.stk > 22) { o.jump = true; a.stk = 0; } } else a.stk = 0;
    } else if (!has(f.x, 0, 620)) {   // nothing underneath: head for the closest thing to land on
      let b = null, d = 1e9; for (const p of G.plats) { const q = Math.max(0, Math.abs(f.x - p.x) - p.w / 2 + 40) + (p.y < sy ? (sy - p.y) * 0.9 : 0) + (Math.sign(p.x - f.x) === (s ? 1 : w) ? -60 : 0) + (s && p.x + p.w / 2 < s.x - 500 ? 900 : 0); if (q < d) { d = q; b = p; } }
      const tx = clamp(f.x, b.x - b.w / 2 + 45, b.x + b.w / 2 - 45); o.x = Math.abs(tx - f.x) > 8 ? Math.sign(tx - f.x) : 0; if (f.vy > 1 && f.y > b.y - 130) { if (f.jumps && R < 0.35) o.jump = true; else if (!f.jumps && f.rise && f.vy > 3 && f.y > b.y - 20 && R < [0.14, 0.32, 0.5][L]) { o.atk = true; o.y = -1; } } return o;
    } else { if (w && !has(f.x + w * 90, 60, 620) && f.vy > 0) o.x = 0; if (dy < -80 && f.vy > 0 && f.jumps && R < (e && e.ground ? 0.1 : 0.03)) o.jump = true; if (G.plats.some(p => p.solid && p.y < sy - 10 && p.y > sy - 260 && Math.abs(f.x + w * 40 - p.x) < p.w / 2 + 14 && p.y + p.d > sy) && f.vy > 1 && f.jumps) o.jump = true; }
    if (!e) return o; const ex = e.x - f.x, ey = e.y - f.y, ax = Math.abs(ex);
    if (f.meter >= 100 && !(e.inv > 0) && R < [0.012, 0.035, 0.07][L] && ax < 480 && Math.abs(ey) < 260 && f.ground) o.pow = true;
    if (e.atk && ax < 110 && Math.abs(ey) < 90 && R < [0.004, 0.02, 0.06][L]) { o.dodge = true; o.x = Math.sign(ex); }
    if (a.t <= 0 && !(e.inv > 12) && ax < 105 && Math.abs(ey) < 150) {
      a.t = [48, 24, 13][L] + rand(0, [42, 22, 10][L]); if (R < 0.18) a.back = 20; const q = Math.sign(ex) || 1; o.jump = false; o.atk = true;
      if (f.ground) { if (ey < -60) { o.x = 0; o.y = -1; } else if (Math.abs(ey) < 60) { if (e.pct > 75 ? R < 0.75 : R < 0.35) o.x = q; else if (R < 0.55) { o.x = 0; o.y = 1; } else { o.x = 0; f.face = q; } } else o.atk = false; }
      else if (ey < -70) { o.y = f.rise && f.jumps ? -1 : 0; o.x = 0; } else if (ax > 40) o.x = q; else o.x = 0;
    }
    return o;
  },
  // ---------------- drawing ----------------
  world(t) {
    const ice = !!G.ev.ice, l = cam.x - W / 2 / cam.z - 80, r = cam.x + W / 2 / cam.z + 80, see = (x, w) => x + w > l && x - w < r;
    for (const b of G.bits) if (b.k === 'd' && see(b.x, 120)) Maps.deco(G.st.th, b, t);
    for (const p of G.plats) if (see(p.x, p.w / 2)) p.solid ? Maps.block(p, G.st, ice, t) : Maps.thin(p, G.st, ice, t);
    for (const b of G.bits) if (b.k !== 'd' && see(b.x, 200)) Maps.bit(b, t);
  },
  chaser(t, vh) {   // what's behind you on a scrolling map
    if (!G.scroll) return; const x = G.scroll.x - EDGE, l = cam.x - W / 2 / cam.z - 60, h = vh / cam.z + 200, y0 = cam.y - h / 2, c = { paper: ['#f49ab0', '#fff'], space: ['#ff7a3c', '#ffe08a'], ember: ['#d9400f', '#ffb545'], candy: ['#ff7db5', '#fff4f9'], blue: ['#0b1a3a', '#7fe3ff'], site: ['#c9a477', '#efdcba'], ruins: ['#5f7d4a', '#a4c47c'], moon: ['#8d93a8', '#dfe5f5'], rooftop: ['#7a3565', '#ff9d6a'], scrapyard: ['#5a4030', '#e0a458'] }[G.st.th];
    for (const [q, k, a] of [[c[0], 1, 1], [c[1], 0.55, 0.8]]) { ctx.globalAlpha = a; ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(l, y0); for (let i = 0; i <= 16; i++) { const y = y0 + h * i / 16; ctx.quadraticCurveTo(x - 40 + k * 70 + Math.sin(i * 2.4 + t * 0.09) * 26, y - h / 32, x - 60 + k * 40 + Math.sin(i * 1.7 - t * 0.07) * 18, y); } ctx.lineTo(l, y0 + h); ctx.fill(); } ctx.globalAlpha = 1;
  },
  block(p, st, ice, t) {
    const th = st.th, x = p.x - p.w / 2, y = p.y, w = p.w, d = p.d, sd = (p.sd || 1) * 13; const INK = '#1c1420';
    ctx.lineJoin = 'round'; ctx.save();
    if (th === 'paper') {
      ctx.fillStyle = '#fffdf5'; ctx.fillRect(x, y, w, d); ctx.strokeStyle = '#d9cfb4'; ctx.lineWidth = 2; ctx.beginPath(); for (let q = y + 26; q < y + d - 6; q += 15) { ctx.moveTo(x + 3, q); ctx.lineTo(x + w - 3, q + (seeded(q + sd) - 0.5) * 4); } ctx.stroke(); ctx.strokeStyle = '#5b5145'; ctx.lineWidth = 5; ctx.strokeRect(x, y, w, d);
      ctx.fillStyle = ice ? '#d8f6ff' : '#79c96a'; ctx.fillRect(x, y - 3, w, 17); pencil(ice ? '#9fd9ee' : '#3f9142', 4); ctx.beginPath(); for (let q = 6; q < w - 12; q += 13) { ctx.moveTo(x + q, y + 13 + seeded(q + sd) * 6); ctx.lineTo(x + q + 8, y - 8 - seeded(q + sd + 3) * 8); } ctx.stroke(); ctx.strokeStyle = '#2d2a26'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 1); ctx.lineTo(x + w, y - 1); ctx.stroke(); ctx.restore(); return;
    }
    const g = ctx.createLinearGradient(0, y, 0, y + d); g.addColorStop(0, st.body[0]); g.addColorStop(1, st.body[1]);
    const rock = th === 'space' || th === 'moon'; const o = new Path2D(); o.moveTo(x, y); o.lineTo(x + w, y);
    if (rock) { const n = Math.max(3, Math.round(w / 90)); o.lineTo(x + w - 6 + seeded(sd) * 10, y + d * 0.3); for (let i = n; i >= 0; i--) { const u = i / n, e = Math.sin(u * Math.PI); o.lineTo(x + 12 + (w - 24) * u + (seeded(sd + i) - 0.5) * 24, y + d * (0.42 + 0.58 * Math.pow(e, 0.6) * (0.72 + 0.28 * seeded(sd + i * 3)))); } o.lineTo(x - 4 + seeded(sd + 5) * 10, y + d * 0.3); }
    else if (th === 'ruins') { o.lineTo(x + w, y + d - 30); const n = Math.max(2, Math.round(w / 70)); for (let i = n; i >= 0; i--) { const q = x + w * i / n; o.lineTo(q, y + d - seeded(sd + i) * 34); if (i) o.lineTo(q - w / n * 0.5, y + d - seeded(sd + i) * 34); } o.lineTo(x, y + d - 30); }
    else { o.lineTo(x + w, y + d); o.lineTo(x, y + d); }
    o.closePath(); ctx.fillStyle = g; ctx.fill(o); ctx.save(); ctx.clip(o);
    if (th === 'ruins') {   // carved stone blocks
      ctx.strokeStyle = 'rgba(40,28,18,.5)'; ctx.lineWidth = 3; const vl = cam.x - W / 2 / cam.z - 100, vr = cam.x + W / 2 / cam.z + 10, vb = cam.y + H / cam.z; for (let r = 0, q = y; q < y + d && q < vb; q += 48, r++) for (let c = -(r % 2) * 46; c < w; c += 92) { if (x + c < vl || x + c > vr) continue; const s = seeded(sd + r * 31 + c), bx = x + c; ctx.fillStyle = s > 0.66 ? 'rgba(255,244,210,.16)' : s < 0.3 ? 'rgba(40,30,20,.14)' : 'rgba(0,0,0,0)'; ctx.fillRect(bx, q, 92, 48); ctx.strokeRect(bx, q, 92, 48); if (s > 0.82) { ctx.save(); ctx.strokeStyle = 'rgba(60,42,26,.55)'; ctx.beginPath(); const a = bx + 46, b = q + 24; for (let i = 0; i < 9; i++) ctx.lineTo(a + [16, -16, -16, 12, 12, -8, -8, 4, 4][i], b + [-13, -13, 13, 13, -7, -7, 7, 7, 0][i]); ctx.stroke(); ctx.restore(); } }
      ctx.fillStyle = '#4f7d3a'; for (let q = 14; q < w; q += 58) { if (x + q < vl || x + q > vr) continue; const L = 30 + seeded(sd + q) * Math.min(90, d * 0.5); ctx.strokeStyle = '#4f7d3a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + q, y); ctx.quadraticCurveTo(x + q + Math.sin(t * 0.03 + q) * 5, y + L * 0.6, x + q + 4, y + L); ctx.stroke(); for (let i = 14; i < L; i += 15) { ctx.beginPath(); ctx.ellipse(x + q + (i % 2 ? 7 : -5), y + i, 7, 4, i, 0, 7); ctx.fill(); } }
    } else if (th === 'site') {   // concrete with a steel frame
      ctx.strokeStyle = '#e8762c'; ctx.lineWidth = 11; const n = Math.max(1, Math.round(w / 190)), k = w / n; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(x + i * k + 6, y + 48); ctx.lineTo(x + (i + 1) * k - 6, y + d - 8); ctx.moveTo(x + (i + 1) * k - 6, y + 48); ctx.lineTo(x + i * k + 6, y + d - 8); ctx.stroke(); }
      ctx.strokeStyle = '#c95a1b'; ctx.lineWidth = 14; for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.moveTo(x + i * k, y); ctx.lineTo(x + i * k, y + d); ctx.stroke(); } ctx.fillStyle = '#d9662a'; ctx.fillRect(x, y + d - 15, w, 15); ctx.fillStyle = 'rgba(255,255,255,.45)'; for (let i = 0; i <= n; i++) for (const q of [58, d - 8]) { ctx.beginPath(); ctx.arc(x + i * k, y + q, 3.4, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#8f8a83'; ctx.fillRect(x, y, w, 44); ctx.fillStyle = '#ffc21f'; ctx.fillRect(x, y + 14, w, 17); ctx.fillStyle = '#241c17'; for (let q = -20; q < w; q += 40) { ctx.beginPath(); ctx.moveTo(x + q, y + 31); ctx.lineTo(x + q + 17, y + 14); ctx.lineTo(x + q + 37, y + 14); ctx.lineTo(x + q + 20, y + 31); ctx.fill(); }
    } else if (th === 'blue') {   // a technical drawing of some ground
      const vl = cam.x - W / 2 / cam.z - 60, vr = cam.x + W / 2 / cam.z + 20, a = Math.max(x, vl), b = Math.min(x + w, vr), dd = Math.min(d, 900); ctx.strokeStyle = 'rgba(220,236,255,.17)'; ctx.lineWidth = 2; ctx.beginPath(); for (let q = Math.ceil((a - x) / 30) * 30; x + q < b; q += 30) { ctx.moveTo(x + q, y); ctx.lineTo(x + q, y + dd); } for (let q = 30; q < dd; q += 30) { ctx.moveTo(a, y + q); ctx.lineTo(b, y + q); } ctx.stroke(); ctx.strokeStyle = 'rgba(220,236,255,.6)'; ctx.lineWidth = 2.6; ctx.beginPath(); for (let q = Math.ceil((a - x) / 22) * 22; x + q < b; q += 22) { ctx.moveTo(x + q, y + 40); ctx.lineTo(x + q + 16, y + 14); } ctx.moveTo(a, y + 42); ctx.lineTo(b, y + 42); ctx.stroke();
      const my = y + Math.min(d * 0.62, 104); if (w > 150) { stroke([[x + 16, my], [x + w - 16, my]], '#dcecff', 2.6); for (const s of [-1, 1]) { const e = x + w / 2 + s * (w / 2 - 16); shape([[e, my], [e - s * 13, my - 6], [e - s * 13, my + 6]], '#dcecff', 0); } const s = Math.round(w) + ' mm', mx = clamp(x + w / 2, x + 80, x + w - 80); ctx.fillStyle = '#1d4a98'; ctx.fillRect(mx - 52, my - 14, 104, 28); ctx.fillStyle = '#dcecff'; ctx.textAlign = 'center'; ctx.font = '800 20px "Barlow Semi Condensed", sans-serif'; ctx.fillText(s, mx, my + 7); }
    } else if (th === 'candy') {   // layer cake. It looks great until you get further down
      const vl = cam.x - W / 2 / cam.z - 60, vr = cam.x + W / 2 / cam.z + 20, L = ['#f7d3a0', '#ff9cc4', '#f7d3a0', '#8a4a2c', '#e6bd84', '#c9789a', '#8f7a4a', '#5f5a34', '#4a4628']; for (let q = 0, i = 0; q < Math.min(d, 900); q += i % 2 ? 26 : 62, i++) { ctx.fillStyle = L[Math.min(i, L.length - 1)]; ctx.fillRect(x, y + q, w, 64); } for (let q = 10; q < w; q += 34) { if (x + q < vl || x + q > vr) continue; const s = seeded(sd + q), a = x + q, b = y + 34 + s * 190; ctx.fillStyle = 'rgba(120,60,20,.28)'; ctx.beginPath(); ctx.ellipse(a, b, 6 + s * 6, 4, 0, 0, 7); ctx.fill(); if (d > 220) { ctx.fillStyle = s > 0.5 ? 'rgba(110,140,60,.75)' : 'rgba(40,30,16,.5)'; ctx.beginPath(); ctx.ellipse(a + 9, y + 262 + s * Math.min(d - 260, 200), 10 + s * 12, 8, s, 0, 7); ctx.fill(); } }
      ctx.fillStyle = '#ff9cc4'; ctx.beginPath(); ctx.moveTo(x - 4, y - 2); for (let q = 0, i = 0; q < w; q += 38, i++) { const h = 18 + seeded(sd + i * 3) * 34, e = Math.min(w, q + 38); ctx.bezierCurveTo(x + q, y + h * 1.3, x + e, y + h * 1.3, x + e, y + 6); } ctx.lineTo(x + w + 4, y - 2); ctx.fill(); ctx.strokeStyle = 'rgba(58,18,48,.55)'; ctx.lineWidth = 3; ctx.stroke(); for (let q = 8; q < w; q += 22) { if (x + q < vl || x + q > vr) continue; const s = seeded(sd + q + 2); ctx.save(); ctx.translate(x + q, y + 14 + s * 8); ctx.rotate(s * 6); ctx.fillStyle = ['#ffe14d', '#7fe3ff', '#fff', '#b8f24a'][Math.floor(s * 40) % 4]; ctx.fillRect(-5, -1.8, 10, 3.6); ctx.restore(); }
    } else if (th === 'ember') {   // black rock columns with fire in the cracks
      const vl = cam.x - W / 2 / cam.z - 80, vr = cam.x + W / 2 / cam.z + 20; ctx.lineWidth = 4; for (let c = 0, i = 0; c < w; c += 62, i++) { if (x + c < vl || x + c > vr) continue; const s = seeded(sd + i), h = 26 + s * 44; ctx.fillStyle = s > 0.6 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.16)'; ctx.fillRect(x + c, y, 62, d); ctx.strokeStyle = 'rgba(14,8,12,.75)'; ctx.beginPath(); ctx.moveTo(x + c, y); ctx.lineTo(x + c, y + d); for (let q = y + h; q < y + Math.min(d, 700); q += 92) { ctx.moveTo(x + c, q); ctx.lineTo(x + c + 31, q + 10); ctx.lineTo(x + c + 62, q); } ctx.stroke(); if (s < 0.42) { const a = x + c + 14, b = y + 34 + s * 90, p = [[a, b], [a + 16, b + 26], [a + 6, b + 48], [a + 24, b + 84]]; ctx.lineCap = 'round'; for (const [k, z] of [['rgba(255,90,30,.35)', 13], ['#ff7a2e', 5], ['#ffd98a', 2]]) { ctx.strokeStyle = k; ctx.lineWidth = z * (1 + 0.15 * Math.sin(t * 0.06 + i)); ctx.beginPath(); p.forEach(q => ctx.lineTo(...q)); ctx.stroke(); } ctx.lineWidth = 4; } }
    } else if (rock) {
      for (let i = 0; i < w / 60; i++) { const a = x + seeded(sd + i) * w, b = y + 34 + seeded(sd + i + 50) * d * 0.55, r = 9 + seeded(sd + i + 90) * 20; ctx.fillStyle = 'rgba(0,0,0,.24)'; ctx.beginPath(); ctx.ellipse(a, b, r, r * 0.6, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(a, b, r, r * 0.6, 0, 0.3, 2.8); ctx.stroke(); }
      if (th === 'space') { ctx.lineCap = 'round'; for (let i = 0; i < Math.max(1, w / 230); i++) { const a = x + (i + 0.5) * 230 * Math.min(1, w / 230); for (const [c, z] of [['rgba(255,110,40,.35)', 13], ['#ff8a3c', 5], ['#ffe39a', 2]]) { ctx.strokeStyle = c; ctx.lineWidth = z * (1 + 0.15 * Math.sin(t * 0.06 + i)); ctx.beginPath(); ctx.moveTo(a, y + d * 0.18); for (let q = 1; q < 6; q++) ctx.lineTo(a + (seeded(sd + i * 9 + q) - 0.5) * 80, y + d * (0.18 + q * 0.13)); ctx.stroke(); } } }
    } else if (th === 'rooftop') {
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(x, y + 22, w, 8); const n = Math.max(1, Math.floor((w - 30) / 62)), m = (w - n * 62) / 2; for (let r = 46; r < d - 34; r += 58) for (let i = 0; i < n; i++) { ctx.fillStyle = seeded(sd + r + i * 7) > 0.45 ? '#ffcf70' : '#3a2142'; ctx.fillRect(x + m + i * 62 + 14, y + r, 34, 36); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x + m + i * 62 + 29, y + r, 4, 36); }
    } else { for (let q = 0; q < w; q += 110) { ctx.fillStyle = ['rgba(90,140,130,.35)', 'rgba(200,110,50,.28)', 'rgba(60,40,30,.3)'][Math.floor(seeded(sd + q) * 3)]; ctx.fillRect(x + q, y + 20, 110, d); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 3; ctx.strokeRect(x + q, y + 20, 110, d); ctx.fillStyle = 'rgba(255,255,255,.4)'; for (const s of [12, 98]) { ctx.beginPath(); ctx.arc(x + q + s, y + 34, 3.4, 0, 7); ctx.fill(); } } }
    ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(o);
    ctx.fillStyle = ice ? '#d8f6ff' : st.top; rr(x - 3, y - 2, w + 6, 13, 5); ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
    if (th === 'ruins' && !ice) { ctx.fillStyle = st.top; for (let q = 4; q < w - 8; q += 17) { ctx.beginPath(); ctx.moveTo(x + q, y); ctx.lineTo(x + q + 5, y - 8 - seeded(q + sd) * 7); ctx.lineTo(x + q + 10, y); ctx.fill(); } }
    ctx.restore();
  },
  thin(p, st, ice, t) {
    const th = st.th, x = p.x - p.w / 2, y = p.y, w = p.w, K = '#1c1420'; ctx.save(); ctx.lineJoin = 'round';
    if (th === 'paper') { ctx.fillStyle = p.sp ? '#ffd23a' : '#f7a64a'; ctx.strokeStyle = '#2d2a26'; ctx.lineWidth = 4; rr(x + 20, y, w - 46, 20, 3); ctx.fill(); ctx.stroke(); shape([[x + w - 27, y], [x + w, y + 10], [x + w - 27, y + 20]], '#f3dcb8', 4, '#2d2a26'); shape([[x + w - 9, y + 7], [x + w, y + 10], [x + w - 9, y + 13]], '#2d2a26', 0); rr(x, y, 22, 20, 5); ctx.fillStyle = '#ff8fb0'; ctx.fill(); ctx.stroke(); }
    else if (th === 'ruins') { if (p.sp) { ctx.strokeStyle = '#5a4a30'; ctx.lineWidth = 5; ctx.beginPath(); for (const s of [0.12, 0.88]) { ctx.moveTo(x + w * s, y); ctx.lineTo(x + w * s, y - 1400); } ctx.stroke(); } shape([[x, y], [x + w, y], [x + w - 7, y + 15], [x + w - 22, y + 24], [x + w * 0.6, y + 21], [x + w * 0.4, y + 27], [x + 20, y + 22], [x + 5, y + 14]], '#c4af86', 4, K); ctx.strokeStyle = 'rgba(60,42,26,.5)'; ctx.lineWidth = 3; ctx.beginPath(); for (let q = 34; q < w - 20; q += 44) { ctx.moveTo(x + q, y + 8); ctx.lineTo(x + q - 4, y + 20); } ctx.stroke(); }
    else if (th === 'site') { if (p.sp) { ctx.strokeStyle = '#3a3430'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 14, y); ctx.lineTo(p.x, y - 130); ctx.lineTo(x + w - 14, y); ctx.moveTo(p.x, y - 130); ctx.lineTo(p.x, y - 1500); ctx.stroke(); ctx.fillStyle = '#ffc21f'; ctx.strokeStyle = K; ctx.beginPath(); ctx.arc(p.x, y - 130, 13, 0, 7); ctx.fill(); ctx.stroke(); } ctx.fillStyle = p.sp ? '#ffc21f' : '#e8762c'; ctx.strokeStyle = K; ctx.lineWidth = 4; ctx.fillRect(x, y, w, 25); ctx.strokeRect(x, y, w, 25); ctx.fillStyle = 'rgba(60,20,0,.45)'; for (let q = 18; q < w - 10; q += 30) { ctx.beginPath(); ctx.arc(x + q, y + 15, 6, 0, 7); ctx.fill(); } }
    else if (th === 'blue') { ctx.fillStyle = '#2b62b8'; ctx.strokeStyle = '#dcecff'; ctx.lineWidth = 4; ctx.fillRect(x, y, w, 24); ctx.strokeRect(x, y, w, 24); ctx.lineWidth = 2.4; ctx.beginPath(); for (let q = 0; q < w - 10; q += 26) { ctx.moveTo(x + q, y + 23); ctx.lineTo(x + Math.min(w, q + 13), y + 4); ctx.lineTo(x + Math.min(w, q + 26), y + 23); } ctx.stroke(); if (p.sp) for (const s of [-1, 1]) { const q = p.x + s * w * 0.32; dot(q, y + 34, 9, '#29c5ff', 3); } }
    else if (th === 'candy') { if (p.sp) { ctx.strokeStyle = '#3a1230'; ctx.lineWidth = 3; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p.x + s * w * 0.36, y); ctx.lineTo(p.x + s * w * 0.3, y - 74); ctx.stroke(); dot(p.x + s * w * 0.3, y - 96, 24, s < 0 ? '#ff7da0' : '#7fe3ff', 4); } } ctx.fillStyle = '#fff4f9'; ctx.strokeStyle = '#3a1230'; ctx.lineWidth = 5; rr(x, y, w, 24, 12); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#ff5c8f'; for (let q = -20; q < w; q += 38) { ctx.beginPath(); ctx.moveTo(x + q, y + 26); ctx.lineTo(x + q + 18, y - 2); ctx.lineTo(x + q + 36, y - 2); ctx.lineTo(x + q + 18, y + 26); ctx.fill(); } ctx.restore(); rr(x, y, w, 24, 12); ctx.stroke(); }
    else if (th === 'ember') { shape([[x, y], [x + w, y], [x + w - 9, y + 17], [x + w * 0.72, y + 29], [x + w * 0.4, y + 24], [x + w * 0.2, y + 31], [x + 8, y + 15]], '#5a4650', 4, K); stroke([[x + w * 0.25, y + 9], [x + w * 0.36, y + 19], [x + w * 0.52, y + 12], [x + w * 0.7, y + 21]], '#ff7a2e', 3.4); if (p.sp) EMBER.fire(p.x, y + 30, -26, 12, t); }
    else if (th === 'space') { shape([[x, y], [x + w, y], [x + w - 12, y + 18], [x + w * 0.7, y + 26], [x + w * 0.45, y + 36], [x + w * 0.2, y + 24], [x + 10, y + 17]], '#8b7796', 4, K); if (p.sp) { ctx.fillStyle = '#5ef0ff'; for (const s of [0.25, 0.75]) { ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.ellipse(x + w * s, y + 31, 16, 6 + Math.sin(t * 0.3) * 2, 0, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; } }
    else { ctx.fillStyle = st.body[0]; ctx.strokeStyle = K; ctx.lineWidth = 4; rr(x, y, w, 20, 8); ctx.fill(); ctx.stroke(); if (p.sp) { ctx.fillStyle = '#ff9100'; for (const s of [-1, 1]) { const q = p.x + s * w * 0.32; ctx.beginPath(); ctx.moveTo(q - 8, y + 21); ctx.lineTo(q, y + 42 + Math.sin(t * 0.7 + s) * 5); ctx.lineTo(q + 8, y + 21); ctx.fill(); } } }
    if (th !== 'paper' && (th !== 'candy' || ice)) { ctx.fillStyle = ice ? '#d8f6ff' : st.top; ctx.strokeStyle = K; ctx.lineWidth = 3; rr(x, y - 2, w, 9, 4); ctx.fill(); ctx.stroke(); } else if (ice) { ctx.fillStyle = '#d8f6ff'; ctx.fillRect(x, y - 2, w, 7); } ctx.restore();
  },
  bit(b, t) {
    ctx.save(); ctx.translate(b.x, b.y); ctx.lineJoin = 'round';
    if (b.k === 's') { const h = b.t > 0 ? 20 + Math.sin(b.t * 0.6) * b.t : 20; ctx.strokeStyle = '#cfd6e4'; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 6; i++) ctx.lineTo(i % 2 ? 17 : -17, -h * i / 6); ctx.stroke(); ctx.fillStyle = '#ff4a5e'; ctx.strokeStyle = '#1c1420'; ctx.lineWidth = 4; rr(-40, -h - 11, 80, 14, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffe14d'; ctx.fillRect(-18, -h - 7, 36, 5); }
    else { const n = Math.max(2, Math.round(b.w / 26)), k = b.w / n; ctx.strokeStyle = '#1c1420'; ctx.lineWidth = 3; for (let i = 0; i < n; i++) { const a = -b.w / 2 + i * k; ctx.fillStyle = '#e8edf5'; ctx.beginPath(); ctx.moveTo(a + 1, 2); ctx.lineTo(a + k / 2, -30); ctx.lineTo(a + k - 1, 2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ff4a3d'; ctx.beginPath(); ctx.moveTo(a + k / 2 - 4, -20); ctx.lineTo(a + k / 2, -30); ctx.lineTo(a + k / 2 + 4, -20); ctx.fill(); } } ctx.restore();
  },
  deco(th, b, t) {
    const v = b.a || 0, K = '#1c1420', box = (x, y, w, h, c, l = 4) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); ctx.strokeStyle = K; ctx.lineWidth = l; ctx.strokeRect(x, y, w, h); }, circ = (x, y, r, c, l = 4) => dot(x, y, r, c, l); ctx.save(); ctx.translate(b.x, b.y); ctx.lineJoin = 'round'; ctx.strokeStyle = K; ctx.lineWidth = 4;
    if (th === 'ruins') {
      if (v === 0) { const h = 150 + seeded(b.sd) * 90; box(-30, -16, 60, 16, '#cbb78f'); box(-21, -h, 42, h - 16, '#d8c59c'); ctx.strokeStyle = 'rgba(70,50,30,.4)'; ctx.lineWidth = 3; ctx.beginPath(); for (const q of [-10, 0, 10]) { ctx.moveTo(q, -20); ctx.lineTo(q, -h + 6); } ctx.stroke(); if (seeded(b.sd + 1) > 0.4) box(-34, -h - 18, 68, 20, '#cbb78f'); else shape([[-23, -h], [-10, -h - 16], [2, -h - 3], [12, -h - 20], [23, -h]], '#d8c59c', 4, K); }
      else if (v === 1) { shape([[-62, 0], [-56, -110], [-34, -146], [34, -146], [56, -110], [62, 0]], '#b7a37b', 5, K); shape([[-50, -112], [0, -98], [50, -112], [44, -92], [0, -82], [-44, -92]], '#8d7a58', 3, K); for (const s of [-1, 1]) { box(s * 24 - 11, -80, 22, 13, '#33281c', 3); ctx.fillStyle = '#7fffd0'; ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t * 0.05); ctx.fillRect(s * 24 - 6, -77, 12, 7); ctx.globalAlpha = 1; } shape([[-9, -74], [9, -74], [14, -42], [-14, -42]], '#a5916a', 3, K); box(-28, -30, 56, 13, '#33281c', 3); }
      else { box(-6, -74, 12, 74, '#6f5a3c'); shape([[-18, -92], [18, -92], [10, -72], [-10, -72]], '#8d7a58', 4, K); for (const [c, s] of [['#ff8a2a', 1], ['#ffe07a', 0.55]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-14 * s, -92); ctx.quadraticCurveTo(-16 * s, -114, Math.sin(t * 0.2) * 5, -92 - 46 * s - Math.sin(t * 0.31) * 5); ctx.quadraticCurveTo(16 * s, -112, 14 * s, -92); ctx.fill(); } }
    } else if (th === 'site') {
      if (v === 0) { shape([[-17, -6], [-6, -54], [6, -54], [17, -6]], '#ff7a1f', 4, K); shape([[-13, -22], [-10, -36], [10, -36], [13, -22]], '#fff', 0); box(-25, -8, 50, 8, '#ff7a1f'); }
      else if (v === 1) { for (const [x, y] of [[-34, 0], [34, 0], [0, -34]]) { circ(x, y - 17, 17, '#8f9aa6'); circ(x, y - 17, 10, '#2e3238', 0); } }
      else { ctx.lineWidth = 7; ctx.strokeStyle = '#ffc21f'; ctx.beginPath(); for (const x of [-52, 52]) { ctx.moveTo(x, 0); ctx.lineTo(x, -170); } ctx.moveTo(-52, 0); ctx.lineTo(52, -85); ctx.moveTo(52, 0); ctx.lineTo(-52, -85); ctx.stroke(); box(-62, -92, 124, 11, '#a9713d'); box(-62, -178, 124, 11, '#a9713d'); }
    } else if (th === 'blue') {   // outlines only: a pylon, a street lamp, a figure label
      const L = '#dcecff'; ctx.strokeStyle = L; ctx.lineWidth = 3.4; if (v === 0) { const h = 170 + seeded(b.sd) * 90; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-10, -h); ctx.lineTo(10, -h); ctx.lineTo(34, 0); for (let i = 0; i < 4; i++) { const a = i / 4, c = (i + 1) / 4, wa = 34 - 24 * a, wc = 34 - 24 * c; ctx.moveTo(-wa, -h * a); ctx.lineTo(wc, -h * c); ctx.moveTo(wa, -h * a); ctx.lineTo(-wc, -h * c); ctx.moveTo(-wc, -h * c); ctx.lineTo(wc, -h * c); } ctx.stroke(); dot(0, -h - 10, 7, Math.sin(t * 0.1 + b.sd) > 0 ? '#ff4a5e' : '#5a2a4a'); }
      else if (v === 1) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.quadraticCurveTo(0, -176, 30, -176); ctx.stroke(); shape([[18, -178], [48, -178], [54, -164], [12, -164]], '#2b62b8', 3, L); glow(33, -150, 60, 'rgba(255,240,170,.4)'); ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(14, -162); ctx.lineTo(-10, -6); ctx.moveTo(52, -162); ctx.lineTo(78, -6); ctx.stroke(); ctx.setLineDash([]); }
      else { ctx.beginPath(); ctx.arc(0, -92, 42, 0, 7); ctx.moveTo(-58, -92); ctx.lineTo(58, -92); ctx.moveTo(0, -150); ctx.lineTo(0, -34); ctx.stroke(); ctx.save(); ctx.translate(0, -92); ctx.rotate(t * 0.01); ctx.beginPath(); for (let q = 0; q < 32; q++) { const a = q / 32 * 6.283, k = q % 4 < 2 ? 31 : 24; ctx.lineTo(Math.cos(a) * k, Math.sin(a) * k); } ctx.closePath(); ctx.stroke(); ctx.restore(); ctx.fillStyle = L; ctx.textAlign = 'center'; ctx.font = '800 19px "Barlow Semi Condensed", sans-serif'; ctx.fillText('FIG. ' + (1 + Math.floor(b.sd) % 9), 0, -10); }
    } else if (th === 'candy') {
      const K2 = '#3a1230', s = 1 + seeded(b.sd) * 0.4; if (v === 0) { ctx.scale(s, s); shape([[-5, 0], [-4, -110], [4, -110], [5, 0]], '#fff', 4, K2); const c = ['#ff5c9d', '#5fc9e8', '#ffb347', '#9be07f'][Math.floor(b.sd) % 4]; dot(0, -138, 39, c, 5); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < 26; i++) { const a = i * 0.46 + t * 0.006, r = 2 + i * 1.3; ctx.lineTo(Math.cos(a) * r, -138 + Math.sin(a) * r); } ctx.stroke(); }
      else if (v === 1) { for (const [x, r, c] of [[-40, 24, '#ff7da0'], [34, 27, '#7fd6a0'], [-4, 34, '#ffd23a']]) { ctx.beginPath(); ctx.moveTo(x - r, 0); ctx.bezierCurveTo(x - r * 0.95, -r * 2, x + r * 0.95, -r * 2, x + r, 0); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = K2; ctx.lineWidth = 4; ctx.stroke(); for (let i = 0; i < 6; i++) dot(x - r * 0.5 + seeded(i + x) * r, -5 - seeded(i + 3) * r, 2, '#fff'); } }
      else { for (const x of [-34, 34]) shape([[x - 5, 0], [x - 5, -70], [x + 5, -70], [x + 5, 0]], '#fff4f9', 4, K2); shape([[-62, -136], [62, -136], [62, -62], [-62, -62]], '#fff4f9', 5, K2); dot(-34, -99, 20, '#ffe14d', 4); dot(-41, -104, 3, K2); dot(-28, -104, 3, K2); stroke([[-45, -95], [-34, -82, -23, -95]], K2, 3.4); ctx.textAlign = 'center'; ctx.fillStyle = '#e2407f'; ctx.font = '800 20px "Baloo 2", sans-serif'; ctx.fillText('SMILE!', 21, -92); }
    } else if (th === 'ember') {
      if (v === 0) { for (const [q, h, a] of [[-30, 70, -8], [-4, 128, 4], [26, 88, 12]]) { shape([[q - 18, 0], [q - 9 + a, -h * 0.7], [q + a, -h], [q + 10 + a, -h * 0.6], [q + 18, 0]], '#33262f', 4, K); stroke([[q - 2, -6], [q + 3 + a * 0.4, -h * 0.35], [q + a * 0.7, -h * 0.62]], '#ff7a2e', 4); } }
      else if (v === 1) { const s = Math.sin(t * 0.05 + b.sd) * 4; box(-5, -190, 10, 190, '#6b4a30'); box(-46, -186, 92, 9, '#6b4a30'); shape([[-38, -178], [38, -178], [38 + s, -84], [s, -58], [-38 + s, -84]], '#a3211a', 4, K); shape([[-15 + s * 0.5, -98], [-20, -128], [-8, -143], [10, -143], [20, -128], [15 + s * 0.5, -98]], '#ffb545', 3, K); for (const q of [-5, 4]) stroke([[q, -143], [q, -130]], K, 2.6); }
      else { shape([[-26, 0], [-12, -34], [12, -34], [26, 0]], '#33262f', 4, K); shape([[-32, -58], [32, -58], [20, -32], [-20, -32]], '#57424c', 4, K); EMBER.fire(0, -54, 46, 19, t + b.sd); }
    } else if (th === 'space') {
      if (v === 0) { ctx.rotate(-0.22); box(-24, -58, 48, 44, '#d9dee8'); for (const s of [-1, 1]) { box(s * 58 - 26, -52, 52, 32, '#2f6fd6'); ctx.strokeStyle = '#8fc0ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s * 58, -52); ctx.lineTo(s * 58, -20); ctx.moveTo(s * 58 - 26, -36); ctx.lineTo(s * 58 + 26, -36); ctx.stroke(); } circ(0, -36, 9, Math.sin(t * 0.1) > 0 ? '#ff5a4d' : '#5a1a1a'); }
      else if (v === 1) { ctx.globalAlpha = 0.35 + 0.12 * Math.sin(t * 0.05); ctx.fillStyle = '#5ef0ff'; ctx.beginPath(); ctx.arc(0, -40, 60, 0, 7); ctx.fill(); ctx.globalAlpha = 1; for (const [x, h, q] of [[-24, 56, -8], [0, 96, 4], [25, 66, 12]]) { shape([[x - 13, 0], [x - 9 + q, -h * 0.75], [x + q, -h], [x + 11 + q, -h * 0.7], [x + 13, 0]], '#3bd7ee', 4, K); shape([[x - 4, -4], [x + q - 2, -h * 0.8], [x + q + 3, -h * 0.7], [x + 3, -4]], '#c8fbff', 0); } }
      else { shape([[-48, 0], [-40, -44], [-14, -62], [22, -58], [46, -30], [50, 0]], '#c9d0dc', 4, K); shape([[-26, -20], [-20, -42], [8, -48], [14, -22]], '#6fd8ff', 4, K); shape([[50, 0], [46, -30], [78, -20], [84, 0]], '#ff5a4d', 4, K); for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.45; circ(-40 - i * 7 + Math.sin(t * 0.04 + i) * 6, -56 - i * 24 - (t * 0.3 % 24), 9 + i * 5, '#7a6f86', 0); } }
    } else if (th === 'paper') {
      const q = boil(t + b.sd * 5); if (v === 0) { pencil('#8a6a4a', 5); ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(-5, -110); ctx.moveTo(8, 0); ctx.lineTo(5, -110); ctx.stroke(); pencil('#5fae6b', 4); scrib(0, -140, 52, 44, b.sd * 7 + q, 30); }
      else if (v === 1) { pencil('#3f9142', 5); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-6, -30, 0, -56); ctx.stroke(); pencil('#ff6b8f', 5); for (let i = 0; i < 6; i++) { const a = i * 1.047 + q * 0.05; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 17, -66 + Math.sin(a) * 17, 11, 8, a, 0, 7); ctx.stroke(); } dot(0, -66, 8, '#ffd23a'); }
      else { pencil('#c98a4a', 5); ctx.strokeRect(-46, -80, 92, 80); ctx.beginPath(); ctx.moveTo(-60, -78); ctx.lineTo(0, -132); ctx.lineTo(60, -78); ctx.moveTo(-12, 0); ctx.lineTo(-12, -38); ctx.lineTo(14, -38); ctx.lineTo(14, 0); ctx.stroke(); }
    } else if (th === 'moon') {
      if (v === 0) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -120); ctx.stroke(); shape([[2, -118], [62, -112 + Math.sin(t * 0.06) * 3], [62, -78], [2, -82]], '#ff5a7a', 4, K); circ(30, -98, 8, '#fff', 0); } else if (v === 1) { ctx.fillStyle = '#c4cbe0'; ctx.beginPath(); ctx.arc(0, 0, 62, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); for (const x of [-34, 0, 34]) circ(x, -20, 8, '#ffd98a', 3); } else { ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(0, -50); ctx.lineTo(18, 0); ctx.stroke(); ctx.translate(0, -62); ctx.rotate(-0.6); ctx.fillStyle = '#e6ebf7'; ctx.beginPath(); ctx.ellipse(0, 0, 40, 16, 0, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    } else if (th === 'rooftop') {
      if (v === 0) { for (const x of [-28, 28]) box(x - 4, -46, 8, 46, '#4a2a2a'); box(-42, -116, 84, 72, '#a5623f'); shape([[-50, -116], [0, -152], [50, -116]], '#6d3a2c', 4, K); } else if (v === 1) { box(-38, -46, 76, 46, '#8d93a8'); circ(0, -23, 17, '#3b3f52'); ctx.translate(0, -23); ctx.rotate(t * 0.12); for (let i = 0; i < 4; i++) { ctx.rotate(1.571); ctx.fillStyle = '#cfd6e4'; ctx.fillRect(2, -3, 12, 6); } } else { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -130); for (const y of [-118, -96, -74]) { ctx.moveTo(-26, y); ctx.lineTo(26, y); } ctx.stroke(); circ(0, -132, 6, Math.sin(t * 0.1) > 0 ? '#ff5a4d' : '#6b1f1f'); }
    } else { if (v === 0) for (let i = 0; i < 4; i++) { ctx.fillStyle = '#2b2b30'; rr(-34 + (i % 2) * 5, -20 * (i + 1), 66, 20, 9); ctx.fill(); ctx.stroke(); } else if (v === 1) { box(-24, -66, 48, 66, '#4f9a86'); ctx.beginPath(); ctx.moveTo(-24, -44); ctx.lineTo(24, -44); ctx.moveTo(-24, -22); ctx.lineTo(24, -22); ctx.stroke(); } else { shape([[-62, -8], [-56, -34], [-28, -38], [-14, -62], [26, -62], [40, -36], [62, -30], [62, -8]], '#c2562f', 5, K); shape([[-18, -38], [-8, -54], [20, -54], [28, -38]], '#2f3a3a', 3, K); circ(-34, -9, 11, '#222'); circ(36, -9, 11, '#222'); } }
    ctx.restore();
  },
  // skies and far scenery for the new themes: painted once
  paint(th, far, mk) {
    if (th === 'blue') {   // a whole city in thin lines
      ctx.strokeStyle = 'rgba(220,236,255,.13)'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let q = 0; q <= 2000; q += 25) { ctx.moveTo(q, 0); ctx.lineTo(q, 620); } for (let q = 0; q < 620; q += 25) { ctx.moveTo(0, q); ctx.lineTo(2000, q); } ctx.stroke();
      for (let L = 0; L < 2; L++) for (let i = 0; i < 15; i++) { const w = 80 + seeded(i + L * 20) * 70, h = 130 + seeded(i * 3 + L) * (L ? 190 : 330), x = i * 136 + seeded(i + 5) * 30; ctx.fillStyle = L ? 'rgba(20,58,130,.96)' : 'rgba(34,82,164,.9)'; ctx.strokeStyle = L ? 'rgba(220,236,255,.75)' : 'rgba(220,236,255,.38)'; ctx.lineWidth = L ? 3 : 2; ctx.fillRect(x, 620 - h, w, h); ctx.strokeRect(x, 620 - h, w, h); ctx.beginPath(); for (let q = 22; q < h - 10; q += 30) for (let r = 12; r < w - 20; r += 26) if (seeded(q + r + i) > 0.4) ctx.rect(x + r, 620 - h + q, 13, 15); if (seeded(i + L) > 0.55) { ctx.moveTo(x + w / 2, 620 - h); ctx.lineTo(x + w / 2, 620 - h - 46); ctx.moveTo(x + w / 2 - 14, 620 - h - 30); ctx.lineTo(x + w / 2 + 14, 620 - h - 30); } ctx.stroke(); }
    } else if (th === 'candy') {
      for (let i = 0; i < 9; i++) for (let q = 0; q < 5; q++) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.arc(90 + i * 225 + q * 30, 70 + seeded(i) * 130 - (q % 2) * 14, 24 + seeded(i + q) * 14, 0, 7); ctx.fill(); }
      for (let L = 0; L < 2; L++) { ctx.fillStyle = L ? '#f79cc0' : '#ffc9b0'; ctx.beginPath(); ctx.moveTo(0, 620); for (let x = 0; x <= 2000; x += 20) ctx.lineTo(x, (L ? 500 : 400) - Math.abs(Math.sin(x * (L ? 0.006 : 0.0045) + L)) * (L ? 70 : 110)); ctx.lineTo(2000, 620); ctx.fill();
        if (!L) for (const x of [420, 1500]) { for (const [w, h, y, c] of [[300, 90, 420, '#ffe0ee'], [220, 80, 330, '#ffb3d4'], [140, 70, 250, '#ffe0ee'], [70, 50, 180, '#ffb3d4']]) { ctx.fillStyle = c; ctx.fillRect(x - w / 2, y - 10, w, h + 60); ctx.fillStyle = '#fff'; for (let q = 0; q < w / 26; q++) { ctx.beginPath(); ctx.arc(x - w / 2 + 13 + q * 26, y - 6, 14, 0, 7); ctx.fill(); } } ctx.fillStyle = '#ff5c8f'; ctx.fillRect(x - 3, 110, 6, 60); ctx.beginPath(); ctx.moveTo(x + 3, 110); ctx.lineTo(x + 50, 126); ctx.lineTo(x + 3, 142); ctx.fill(); } else for (let i = 0; i < 15; i++) { const x = 60 + i * 135, y = 470 + seeded(i) * 40, r = 24 + seeded(i + 3) * 16; ctx.fillStyle = '#fff0f6'; ctx.fillRect(x - 3, y, 6, 130); ctx.fillStyle = ['#ff7db5', '#8fd8e8', '#ffcf7a', '#a8e0a0'][i % 4]; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0.4, 5); ctx.stroke(); } }
    } else if (th === 'ember') {
      for (let L = 0; L < 2; L++) { ctx.fillStyle = L ? '#2a141c' : '#5a1f22'; ctx.beginPath(); ctx.moveTo(0, 620); for (let x = 0; x <= 2000; x += 34) ctx.lineTo(x, (L ? 520 : 400) - Math.abs(Math.sin(x * (L ? 0.013 : 0.0071) + L)) * (L ? 90 : 110) - seeded(x + L) * 34); ctx.lineTo(2000, 620); ctx.fill(); if (L) break;
        const g = ctx.createRadialGradient(1000, 270, 10, 1000, 270, 260); g.addColorStop(0, 'rgba(255,190,90,.85)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(700, 0, 600, 540); ctx.fillStyle = '#3a161e'; ctx.beginPath(); ctx.moveTo(540, 620); ctx.lineTo(780, 430); ctx.lineTo(900, 270); ctx.lineTo(1090, 270); ctx.lineTo(1215, 420); ctx.lineTo(1480, 620); ctx.fill(); ctx.fillStyle = '#ffb545'; ctx.beginPath(); ctx.moveTo(900, 270); ctx.lineTo(940, 292); ctx.lineTo(1000, 280); ctx.lineTo(1050, 296); ctx.lineTo(1090, 270); ctx.lineTo(1070, 258); ctx.lineTo(920, 258); ctx.fill(); ctx.lineCap = 'round'; for (const p of [[[960, 290], [935, 360], [965, 420], [900, 510], [930, 620]], [[1040, 290], [1070, 360], [1050, 430], [1130, 530], [1110, 620]]]) for (const [c, w] of [['#e2551a', 20], ['#ffc85a', 8]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); p.forEach(q => ctx.lineTo(...q)); ctx.stroke(); } for (let i = 0; i < 12; i++) { ctx.fillStyle = `rgba(40,16,24,${0.5 - i * 0.03})`; ctx.beginPath(); ctx.arc(1000 + i * 38 + seeded(i) * 40, 226 - i * 6 + seeded(i + 4) * 24, 28 + i * 5, 0, 7); ctx.fill(); } }
      ctx.strokeStyle = '#ff7a2e'; ctx.lineWidth = 3; for (let i = 0; i < 16; i++) { const x = i * 125 + seeded(i) * 60; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(x, 540); ctx.lineTo(x + 12, 570); ctx.lineTo(x + 2, 600); ctx.stroke(); } ctx.globalAlpha = 1;
    } else if (th === 'ruins') {
      for (let i = 0; i < 5; i++) { const x = 180 + i * 420, h = 210 + seeded(i + 3) * 130; ctx.fillStyle = '#9cc0a8'; for (let q = 0; q < 6; q++) { const w = 330 - q * 50; ctx.fillRect(x - w / 2, 620 - 90 - (q + 1) * h / 6, w, h / 6 + 2); } ctx.fillRect(x - 32, 620 - 90 - h - 34, 64, 36); ctx.fillStyle = '#6f9a86'; ctx.fillRect(x - 13, 620 - 90 - h - 24, 26, 26); ctx.fillStyle = 'rgba(80,120,105,.55)'; ctx.fillRect(x - 24, 620 - 90 - h, 48, h); }
      ctx.fillStyle = '#4c7f63'; ctx.beginPath(); ctx.moveTo(0, 620); for (let x = 0; x <= 2000; x += 26) ctx.lineTo(x, 520 - Math.abs(Math.sin(x * 0.021)) * 34 - seeded(x) * 30); ctx.lineTo(2000, 620); ctx.fill();
      for (let i = 0; i < 9; i++) { const x = 90 + i * 225, h = 150 + seeded(i + 8) * 150; ctx.fillStyle = '#2f5a49'; ctx.fillRect(x - 17, 620 - h, 34, h); ctx.fillRect(x - 27, 620 - h - 15, 54, 16); if (i % 3 === 0) { ctx.fillRect(x + 208, 620 - h, 34, h); ctx.fillRect(x - 30, 620 - h - 34, 290, 22); } }
      ctx.fillStyle = '#234a3a'; ctx.beginPath(); ctx.moveTo(0, 620); for (let x = 0; x <= 2000; x += 20) ctx.lineTo(x, 578 - Math.abs(Math.sin(x * 0.034 + 1)) * 22 - seeded(x + 7) * 20); ctx.lineTo(2000, 620); ctx.fill();
    } else if (th === 'site') {
      for (let i = 0; i < 26; i++) { ctx.fillStyle = '#9fc6df'; const h = 130 + seeded(i) * 210; ctx.fillRect(i * 80, 620 - h, 66, h); }
      for (let i = 0; i < 6; i++) { const x = 60 + i * 340, n = 4 + Math.floor(seeded(i + 4) * 4); ctx.strokeStyle = '#5f8198'; ctx.lineWidth = 9; for (let q = 0; q <= n; q++) { ctx.beginPath(); ctx.moveTo(x, 620 - q * 58); ctx.lineTo(x + 190, 620 - q * 58); ctx.stroke(); } for (let q = 0; q < 4; q++) { ctx.beginPath(); ctx.moveTo(x + q * 63, 620); ctx.lineTo(x + q * 63, 620 - n * 58 - (q % 2) * 26); ctx.stroke(); } ctx.fillStyle = '#7d9fb4'; for (let q = 0; q < n - 1; q++) if (seeded(i * 7 + q) > 0.4) ctx.fillRect(x + 4, 620 - (q + 1) * 58, 60 + seeded(q + i) * 120, 54); }
      for (const [x, d] of [[330, 1], [1120, -1], [1680, 1]]) { ctx.strokeStyle = '#d99a1c'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(x, 620); ctx.lineTo(x, 70); ctx.moveTo(x - d * 110, 110); ctx.lineTo(x + d * 330, 110); ctx.moveTo(x, 66); ctx.lineTo(x + d * 300, 106); ctx.moveTo(x, 66); ctx.lineTo(x - d * 100, 106); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); for (let y = 120; y < 620; y += 24) { ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y + 24); } ctx.moveTo(x + d * 260, 112); ctx.lineTo(x + d * 260, 290); ctx.stroke(); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(x + d * 260 - 40, 290, 80, 17); ctx.fillStyle = '#5b4632'; ctx.fillRect(x - d * 116 - 22, 112, 44, 40); }
    } else {
      const g = ctx.createRadialGradient(820, 210, 20, 880, 280, 270); g.addColorStop(0, '#ffb36b'); g.addColorStop(0.6, '#b8406a'); g.addColorStop(1, '#3a1150'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(880, 280, 235, 0.5, 5.6); ctx.lineTo(930, 210); ctx.lineTo(905, 270); ctx.lineTo(985, 300); ctx.closePath(); ctx.fill();   // a planet that came apart
      ctx.strokeStyle = 'rgba(255,190,120,.5)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(760, 180); ctx.lineTo(830, 260); ctx.lineTo(800, 330); ctx.lineTo(870, 420); ctx.stroke();
      for (let i = 0; i < 90; i++) { const far1 = i < 50, a = seeded(i), x = far1 ? 1060 + a * 420 - 60 : seeded(i + 20) * 2000, y = far1 ? 130 + seeded(i + 60) * 330 : 60 + seeded(i + 70) * 520, r = far1 ? 5 + (1 - a) * 26 * seeded(i + 90) : 8 + seeded(i + 90) * 30; ctx.fillStyle = far1 ? '#a8486c' : ['#3c2552', '#4d2f63', '#2c1a40'][i % 3]; ctx.beginPath(); for (let q = 0; q < 8; q++) ctx.lineTo(x + Math.cos(q * 0.785) * r * (0.7 + seeded(i * 9 + q) * 0.5), y + Math.sin(q * 0.785) * r * (0.6 + seeded(i * 7 + q) * 0.4)); ctx.fill(); }
    }
  },
  bg(st, vw, vh) {   // the far scenery repeats (every other copy is mirrored) so it never runs out
    if (st.th === 'paper') return Story.bg(vh); const [sky, far] = paintBg(st), k = Math.max(vw / 1280, vh / 720), fh = Math.max(vh * 0.62, 230), fw = fh / 0.31; ctx.drawImage(sky, (vw - 1280 * k) / 2, (vh - 720 * k) / 2, 1280 * k, 720 * k);
    const s = cam.x * 0.13 * cam.z * 1.6 + fw * 40 - fw * 0.1, i0 = Math.floor(s / fw), y = vh - fh * 0.93 - clamp(cam.y * 0.1 * k, -90, 60); for (let i = i0; i * fw - s < vw; i++) { ctx.save(); ctx.translate(i * fw - s, y); if (i % 2) { ctx.translate(fw, 0); ctx.scale(-1, 1); } ctx.drawImage(far, 0, 0, fw + 1, fh); ctx.restore(); }
    ctx.fillStyle = st.th === 'space' ? '#1a0a2e' : st.sky[3]; ctx.globalAlpha = 0.2; ctx.fillRect(0, 0, vw, vh); ctx.globalAlpha = 1;
  },
  thumb(cv0, st) {   // a little picture of a stage
    const k = [W, H, cam.x, cam.y, cam.z, G.st, G.plats, G.bits, G.t, G.multi, G.scroll, G.ev], keep = ctx, lo = st.multi ? st.lo : -620, hi = st.multi ? st.hi : 620; ctx = cv0.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); W = cv0.width; H = cv0.height; let a = lo, b = hi; if (b - a > 3000) { a = Math.max(lo, -900); b = a + 2600; }
    cam.x = (a + b) / 2; cam.z = Math.min(W / (b - a + 120), H / 760); cam.y = -90; G.st = st; G.plats = st.plats.map(p => ({ ...p })); G.bits = st.bits || []; G.ev = {}; G.scroll = null; if (st.multi) Maps.bg(st, W, H); else drawBg(st, cam, W, H);
    ctx.save(); ctx.translate(W / 2, H * 0.56); ctx.scale(cam.z, cam.z); ctx.translate(-cam.x, -cam.y); if (st.multi) Maps.world(0); else for (const p of G.plats) drawPlat(p, st, false, 0); ctx.restore(); [W, H, cam.x, cam.y, cam.z, G.st, G.plats, G.bits, G.t, G.multi, G.scroll, G.ev] = k; ctx = keep;
  }
};
BUILTIN.forEach((m, i) => STAGES.push(Maps.build(m, 'big' + i)));

// ---- falling rocks and space junk (asteroid field maps only). Numbers are seconds; shower = chance of five at once ----
const SKYFALL = { first: 6, min: 5, max: 11, shower: 0.16, dmg: 11 };
SHOT.meteor = s => {   // 60 frames of warning, then it comes down
  if (s.t < 60) return true; if (s.t === 60) s.y = s.h - 15 * 56; s.x += s.vx; s.y += s.vy; const at = Maps.env, smash = r => { at.x = s.x; for (const o of Game.foes(at)) if (Math.hypot(o.x - s.x, o.y - 46 * o.size - s.y) < r + 26 * o.size) { const l = o.last, lt = o.lastT; if (Game.hit(at, o, SKYFALL.dmg, 7.5, 0.045, 62, Math.sign(o.x - s.x) || 1)) { o.last = l; o.lastT = lt; } } };
  const hit = Game.foes(at).some(o => !(o.inv > 0) && Math.hypot(o.x - s.x, o.y - 46 * o.size - s.y) < 30 + 26 * o.size), land = G.plats.some(p => Math.abs(s.x - p.x) < p.w / 2 && s.y >= p.y - 14 && s.y < p.y + 24); if (hit || land) { smash(74); Game.blast(s.x, s.y, 62, s.s % 2 ? '#8fd0ff' : '#ff8a3c'); fx.push({ k: 'shred', x: s.x, y: s.y, c: s.s % 2 ? '#c9d0dc' : '#8b6a72', r: 26, t: 0, life: 28 }); Game.shake(8); return false; } return s.y < 700;
};
SHOTART.meteor = (s, t) => {
  if (s.t < 0) return; if (s.t < 118) { const k = Math.min(1, s.t / 60); ctx.save(); ctx.translate(s.a, s.h + 2); ctx.globalAlpha = 0.35 + 0.3 * Math.abs(Math.sin(t * 0.25)); ctx.fillStyle = '#ff3d2e'; ctx.beginPath(); ctx.ellipse(0, 0, 66 - 22 * k, 13 - 3 * k, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = '#ffe14d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 66 - 22 * k, 13 - 3 * k, 0, 0, 7); ctx.stroke(); if (Math.floor(t / 9) % 2) text('!', 0, -26, 40, '#ffe14d'); ctx.restore(); }
  if (s.t < 60 || s.y < -5000) return; const a = Math.atan2(s.vy, s.vx), K = '#1c1420'; ctx.translate(s.x, s.y); ctx.save(); ctx.rotate(a);
  for (const [c, l, w] of s.s % 2 ? [['rgba(120,200,255,.35)', 110, 20], ['rgba(235,250,255,.7)', 62, 10]] : [['rgba(255,90,30,.45)', 170, 32], ['#ff9a2e', 120, 22], ['#ffe79a', 74, 12]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(8, -w); ctx.quadraticCurveTo(-l * 0.5, -w * 0.7, -l - Math.sin(t * 0.9) * 14, 0); ctx.quadraticCurveTo(-l * 0.5, w * 0.7, 8, w); ctx.fill(); } ctx.restore(); ctx.rotate(s.t * 0.13);
  if (s.s % 2 === 0) { ctx.beginPath(); for (let i = 0; i < 9; i++) ctx.lineTo(Math.cos(i * 0.698) * 32 * (0.8 + seeded(i + s.s * 9) * 0.36), Math.sin(i * 0.698) * 32 * (0.8 + seeded(i + 4 + s.s * 9) * 0.36)); ctx.closePath(); ctx.fillStyle = '#6d4a55'; ctx.fill(); ctx.strokeStyle = K; ctx.lineWidth = 5; ctx.stroke(); dot(-9, -7, 8, '#3f2834'); dot(11, 8, 6, '#3f2834'); stroke([[-4, 14], [6, -2], [18, -12]], '#ff8a3c', 4); }
  else if (s.s === 1) { ctx.fillStyle = '#d9dee8'; ctx.strokeStyle = K; ctx.lineWidth = 4; ctx.fillRect(-16, -16, 32, 32); ctx.strokeRect(-16, -16, 32, 32); ctx.fillStyle = '#2f6fd6'; ctx.fillRect(18, -13, 36, 26); ctx.strokeRect(18, -13, 36, 26); stroke([[36, -12], [36, 12]], '#8fc0ff', 2); stroke([[-16, 0], [-32, -12]], K, 5); dot(-2, 0, 6, '#ff5a4d', 3); }
  else { shape([[-30, -18], [16, -18], [32, 0], [16, 18], [-30, 18]], '#c9d0dc', 5, K); shape([[-30, -10], [-44, -20], [-44, 20], [-30, 10]], '#6d7482', 4, K); ctx.fillStyle = '#ff5a4d'; ctx.fillRect(-14, -16, 9, 32); dot(9, 0, 7, '#6fd8ff', 3); }
};

// ---- maps the players made, saved on this device ----
const MyMaps = {
  list: (() => { try { return (JSON.parse(localStorage.getItem('urs-maps')) || []).map(m => { const c = Maps.clean(m); return c && { ...c, id: String(m.id) }; }).filter(Boolean); } catch (e) { return []; } })(),
  keep() { try { localStorage.setItem('urs-maps', JSON.stringify(MyMaps.list)); return true; } catch (e) { return false; } },
  get: id => MyMaps.list.find(m => m.id === id),
  add(m) { const c = { ...Maps.clean(m), id: 'm' + Date.now().toString(36) + Math.floor(Math.random() * 999) }; MyMaps.list.unshift(c); MyMaps.keep(); return c; },
  put(m) { const i = MyMaps.list.findIndex(q => q.id === m.id); if (i < 0) MyMaps.list.unshift(m); else MyMaps.list[i] = m; return MyMaps.keep(); }
};
const stageOf = v => typeof v === 'string' ? (MyMaps.get(v) ? Maps.build(MyMaps.get(v), v) : null) : STAGES[v] || null;
