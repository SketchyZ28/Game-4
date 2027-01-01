// =========================================================
// LIGHT.JS - dark places, and lamps that push the dark back. Lamps light the walls, and the side of a fighter that faces them.
// For a land: Light.LANDS.<level> = { air: how much of the dark covers the view (outdoors: little), dark(x): 0 to 1, color: the dark, lamps(l, r): [[x, y, reach, 'r,g,b', strength, sparks?]] }.
// Power moves, full power meters and fire are lamps too, in any dark place.
// On a slow phone the light on the fighters goes first. The dark and the lamps stay, they cost almost nothing.
// =========================================================
const Light = {
  LANDS: {}, L: null, lamps: [], k: 0,
  rgb: c => { const q = parseInt((c || '#ffffff').slice(1, 7), 16); return `${q >> 16},${q >> 8 & 255},${q & 255}`; },
  flick: (t, i) => SAVE.still ? 1 : 1 + Math.sin(t * 0.23 + i * 1.7) * 0.05 + Math.sin(t * 0.37 + i * 2.9) * 0.05 + Math.sin(t * 0.071 + i) * 0.04,
  // ---- once a frame, when the land is drawn and the fighters are not ----
  world(t, vh) {
    Light.L = null; Light.lamps.length = 0; const D = G.story && S && Light.LANDS[S.L.id]; if (!D || FLIP < 0) return; const l = cam.x - W / 2 / cam.z, r = cam.x + W / 2 / cam.z, a = D.dark(l), b = D.dark(r), m = D.dark(cam.x); if (Math.max(a, b, m) < 0.02) return; Light.L = D;
    D.lamps(l - 420, r + 420).forEach(([x, y, R, c, s, sp], i) => Light.lamps.push({ x, y, R: R * Light.flick(t, x), c, s, sp }));
    for (const f of G.f) if (f.stocks > 0 && !(f.dead > 0)) { if (f.pow && !f.en) Light.lamps.push({ x: f.x, y: f.y - 50, R: 420, c: Light.rgb(f.c.color), s: 1, own: f }); else if (f.meter >= 100 && !f.en) Light.lamps.push({ x: f.x, y: f.y - 50, R: 230 + Math.sin(t * 0.2) * 16, c: Light.rgb(f.c.color), s: 0.7, own: f }); }
    for (const s of shots) if (s.x !== undefined && s.y !== undefined && Light.lamps.length < 22) Light.lamps.push({ x: s.x, y: s.y, R: 190, c: /^#[0-9a-f]{6}/i.test(s.c || '') ? Light.rgb(s.c) : '255,210,140', s: 0.7 });
    for (const p of fx) if (p.k === 'boom' && Light.lamps.length < 26) Light.lamps.push({ x: p.x, y: p.y, R: p.r * 5 + 60, c: /^#[0-9a-f]{6}/i.test(p.c || '') ? Light.rgb(p.c) : '255,220,160', s: 1 - p.t / p.life });
    for (const q of S.items || []) if (q.k === 'gem' && q.x > l - 40 && q.x < r + 40 && Light.lamps.length < 60) Light.lamps.push({ x: q.x, y: q.y, R: 62, c: '90,210,255', s: 0.95, gem: 1 }); for (const q of G.bits) if (q.k === 'k' && q.x > l - 80 && q.x < r + 80) Light.lamps.push({ x: q.x, y: q.y - 14, R: 76, c: '255,240,240', s: 0.85, gem: 1 });   // prizes and spikes are always easy to see
    // the dark, on a small canvas with holes in it
    const q = 7, w = Math.ceil(W / q), h = Math.ceil(H / q), c = Light.cv || (Light.cv = document.createElement('canvas')); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, 0); for (let i = 0; i <= 8; i++) gr.addColorStop(i / 8, `rgba(${D.color},${D.dark(l + (r - l) * i / 8) * (D.air || 1)})`); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const k = cam.z / q, X = x => (x - cam.x) * k + w / 2, Y = y => ((y - cam.y) * cam.z + vh / 2 + 14 - (isTouch() || G.story ? 0 : 20)) / q; g.globalCompositeOperation = 'destination-out'; for (const o of Light.lamps) { const R = o.R * k, x = X(o.x), y = Y(o.y), z = g.createRadialGradient(x, y, 0, x, y, R); z.addColorStop(0, `rgba(0,0,0,${o.s})`); z.addColorStop(0.35, `rgba(0,0,0,${o.s * 0.72})`); z.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = z; g.fillRect(x - R, y - R, R * 2, R * 2); }
    ctx.save(); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.imageSmoothingEnabled = true; ctx.drawImage(c, 0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const o of Light.lamps) if (o.x > l - o.R && o.x < r + o.R) glow(o.x, o.y, o.R * 0.8, `rgba(${o.c},${0.2 * o.s * Math.max(D.dark(o.x), 0.25)})`); ctx.restore(); Light.sparks(t);
  },
  sparks(t) { if (SAVE.still) return; for (const o of Light.lamps) if (o.sp) for (let i = 0; i < 6; i++) { const u = (t * 0.0085 * (0.7 + seeded(i + o.x) * 0.6) + seeded(i * 7 + o.x)) % 1, x = o.x + Math.sin(t * 0.04 + i * 2.1 + o.x) * 9 * (0.4 + u * 1.6) + (seeded(i + 3) - 0.5) * 16, y = o.y - 16 - u * (70 + seeded(i) * 90); ctx.globalAlpha = Math.sin(u * 3.14) * 0.95; dot(x, y, 4.2 * (1 - u * 0.6), u < 0.4 ? '#ffe9a0' : u < 0.7 ? '#ffa83c' : '#ff5a2a'); } ctx.globalAlpha = 1; },
  // ---- a fighter, a monster or a pet: drawn on its own little canvas, darkened, then lit from the nearest lamps ----
  on: () => Light.L && !Grain.mown && Sky.res > 0.6,
  lit(f, draw, R = 130) {
    const D = Light.L, dk = D && Light.on() ? D.dark(f.x) : 0; if (dk < 0.06 || f.flash > 0 || Math.abs(f.x - cam.x) > W / 2 / cam.z + 200) return draw(); const big = R * Math.max(1, f.size || 1), cy = f.y - 52 * (f.size || 1), keep = ctx, m = keep.getTransform(), s = Math.min(Math.abs(m.a), 2), n = Math.min((f.size || 1) > 1.6 ? 720 : 480, Math.ceil(big * 2 * s)), z = n / (big * 2);
    const mk = k => { const c = Light[k] || (Light[k] = document.createElement('canvas')); if (c.width < n || c.height < n) c.width = c.height = n; const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, c.width, c.height); return g; };
    const g = mk('a'); ctx = g; g.save(); g.setTransform(z, 0, 0, z, (big - f.x) * z, (big - cy) * z); try { draw(); } finally { ctx = keep; g.restore(); }
    const near = Light.lamps.filter(o => o.own !== f && !o.gem).map(o => { const dx = o.x - f.x, dy = o.y - cy, d = Math.hypot(dx, dy); return { o, dx: dx / (d || 1), dy: dy / (d || 1), v: o.s * Math.pow(Math.max(0, 1 - d / (o.R * 1.25)), 1.2) }; }).filter(q => q.v > 0.04).sort((a, b) => b.v - a.v).slice(0, 2), sum = Math.min(1, near.reduce((a, q) => a + q.v * 1.4, Light.lamps.some(o => o.own === f) ? 0.5 : 0));
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 1; g.fillStyle = `rgba(${D.color},${dk * 0.62 * (1 - sum)})`; g.fillRect(0, 0, n, n);
    for (const q of near) { const gx = n / 2, gr = g.createLinearGradient(gx + q.dx * n * 0.24, gx + q.dy * n * 0.24, gx - q.dx * n * 0.2, gx - q.dy * n * 0.2); gr.addColorStop(0, `rgba(${q.o.c},${q.v * 0.3 * dk / 0.6})`); gr.addColorStop(0.55, `rgba(${q.o.c},0)`); gr.addColorStop(1, `rgba(${D.color},${q.v * 0.4})`); g.fillStyle = gr; g.fillRect(0, 0, n, n); }
    for (const q of near) { const b = mk('b'), e = (3 + 3 * q.v) * z * Math.max(1, (f.size || 1) * 0.8); b.drawImage(Light.a, 0, 0, n, n, 0, 0, n, n); b.globalCompositeOperation = 'source-in'; b.fillStyle = `rgba(${q.o.c},1)`; b.fillRect(0, 0, n, n); b.globalCompositeOperation = 'destination-out'; b.drawImage(Light.a, 0, 0, n, n, -q.dx * e, -q.dy * e, n, n); g.globalCompositeOperation = 'source-over'; g.globalAlpha = Math.min(1, q.v * 1.5); g.drawImage(Light.b, 0, 0, n, n, 0, 0, n, n); g.globalAlpha = 1; }
    ctx.drawImage(Light.a, 0, 0, n, n, f.x - big, cy - big, big * 2, big * 2);
  }
};
Light.LANDS.ruins = { color: '12,6,20', dark: x => clamp((x - 4560) / 260, 0, 1) * 0.6, lamps: (l, r) => RUINS.deco.filter(([x, k]) => k === 2 && x > l && x < r).map(([x, , y]) => [x, (y || 0) - 112, 430, '255,160,66', 1, 1]).concat(Array.from({ length: 10 }, (_, i) => [RUINS.inside[0] + 240 + i * 460, -60, 210, '255,226,160', 0.34]), Array.from({ length: 9 }, (_, i) => [RUINS.inside[0] + 410 + i * 460, -250, 175, i % 2 ? '127,255,208' : '255,200,110', 0.8])).filter(q => q[0] > l && q[0] < r) };   // torches, and the spots where the sunbeams land
