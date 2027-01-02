// =========================================================
// VIEW.JS - camera, effects, HUD and the power move cut-in
// =========================================================
const FONT = '"Bowlby One", "Arial Black", Impact, sans-serif';
const isTouch = () => document.body.classList.contains('touch');
function text(s, x, y, size, fill, edge = '#1a0f1e', ew = size * 0.22, align = 'center') { ctx.font = `${size}px ${FONT}`; ctx.textAlign = align; ctx.lineJoin = 'round'; if (ew) { ctx.strokeStyle = edge; ctx.lineWidth = ew; ctx.strokeText(s, x, y); } ctx.fillStyle = fill; ctx.fillText(s, x, y); }

let FLIP = 1;   // -1 while the story is inside the lake's reflection (js/lake.js)
function render(t) {
  Sky.watch();
  if (G.mode === 'edit') { Editor.draw(t); return; } if (G.mode === 'scene') { Plot.draw(t); return; }
  ctx = mainCtx; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (G.cut && !G.demo && !G.theater && !(G.count > 0)) { const v0 = H > W && isTouch() ? H * 0.66 : H; cam.sh = 0; banner(t, v0); cutIn(G.cut, t, v0); return; }   // a cutscene covers the whole screen, so nothing behind it gets drawn
  const vh = H > W && isTouch() && !G.demo ? H * 0.66 : H, m = G.plats[0]; if (!m) return;
  if (G.story) Story.camera(vh); else if (Orb.on()) Orb.camera(vh); else if (G.multi) Maps.camera(vh); else {
  // --- camera: keep everyone in view ---
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const f of G.f) { if (f.stocks <= 0 || f.dead > 0) continue; const px = clamp(f.x, m.x - m.w / 2 - 330, m.x + m.w / 2 + 330), py = clamp(f.y, -560, 260); x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py - 110); y1 = Math.max(y1, py + 20); }
  if (x0 > x1) { x0 = -300; x1 = 300; y0 = -200; y1 = 0; }
  const zt = clamp(Math.min(W / (x1 - x0 + 400), vh / (y1 - y0 + 300)), Math.min(W / 1720, vh / 960), Math.min(W / 760, vh / 520));
  cam.z = lerp(cam.z, zt, 0.06); cam.x = lerp(cam.x, (x0 + x1) / 2, 0.08); cam.y = lerp(cam.y, (y0 + y1) / 2 - 10, 0.08);
  }
  const hud = isTouch() || G.story ? 0 : 20, sh = cam.sh; cam.sh = sh > 0.4 ? sh * 0.88 : 0; const jx = sh ? rand(-sh, sh) : 0, jy = sh ? rand(-sh, sh) : 0;
  if (G.story) Story.bg(vh); else if (Orb.on()) Realm.bg(H); else if (G.multi) Maps.bg(G.st, W, H); else drawBg(G.st, cam, W, H);
  ctx.save(); ctx.translate(W / 2 + jx, vh / 2 + 14 - hud + jy); FLIP = G.story && S && S.fk !== undefined ? (Math.abs(S.fk) < 0.06 ? 0.06 : S.fk) : 1; ctx.scale(cam.z, cam.z * FLIP); ctx.translate(-cam.x, -cam.y);
  Light.vh = vh; Grain.begin(); const ice = !!G.ev.ice; if (G.story) { Story.world(t); Routes.under(t); } else if (Orb.on()) Orb.world(t); else if (G.multi) Maps.world(t); else for (const p of G.plats) drawPlat(p, G.st, ice, t);
  drawShots(t, true);
  for (const f of G.f) if (f.stocks > 0 && !(f.dead > 0)) Orb.face(f, () => { shadow(f); if (!f.en) Pets.draw(f, t); });
  for (const f of G.f) if (f.stocks > 0 && !(f.dead > 0)) Orb.face(f, () => {
    if (f.meter >= 100) { ctx.save(); ctx.globalAlpha = 0.45 + 0.2 * Math.sin(t * 0.25); const s = f.size, g = ctx.createRadialGradient(f.x, f.y - 50 * s, 10, f.x, f.y - 50 * s, 90 * s); g.addColorStop(0, f.c.color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y - 50 * s, 90 * s, 0, 7); ctx.fill(); ctx.restore(); }
    Light.lit(f, () => drawFighter(f, t)); drawGuard(f, t); if (f.beam) beam(f, t); drawStrings(f, t); swoosh(f);
  });
  Grain.front(); if (G.story && S) Routes.over(t); drawShots(t, false); drawFx(); if (G.multi) Maps.chaser(t, vh);
  for (const f of G.f) if (f.stocks > 0 && !(f.dead > 0) && !G.demo && !(G.story && f.cpu)) { const y = f.y - (f.ride ? 36 : 0) - 142 * f.size - (f.c.head === 'maniac' ? 32 : 0), tag = f.cpu ? 'CPU' : 'P' + (f.slot + 1), z = Math.max(15, 13 / cam.z); if (FLIP < 0) { ctx.save(); ctx.translate(f.x, y - 12); ctx.scale(1, -1); text(tag, 0, 0, z, f.cpu ? '#e9e0ea' : f.c.color); ctx.restore(); } else { const [tx, ty] = Orb.tag(f, y); text(tag, tx, ty, z, f.cpu ? '#e9e0ea' : f.c.color); if (!f.cpu) { ctx.fillStyle = f.c.color; ctx.beginPath(); ctx.moveTo(tx - 7, ty + 6); ctx.lineTo(tx + 7, ty + 6); ctx.lineTo(tx, ty + 15); ctx.fill(); } } }
  pops = pops.filter(p => { p.t++; const k = p.t < 7 ? p.t / 7 * 1.25 : p.t < 11 ? 1.25 - (p.t - 7) * 0.06 : 1; ctx.save(); ctx.translate(p.x, p.y - p.t * 0.5); if (FLIP < 0) ctx.scale(1, -1); ctx.rotate(p.r); ctx.scale(k, k); ctx.globalAlpha = clamp((54 - p.t) / 12, 0, 1); if (p.big) burst(0, -12, 74, 50, '#fff', p.x); text(p.s, 0, 0, p.big ? 42 : 24, p.big ? '#ff4a3d' : p.c); ctx.restore(); return p.t < 54; });
  ctx.restore();
  if (G.demo) return;
  if (G.story) Story.hud(t, vh); else if (!G.theater) { bubbles(vh); hudCards(t); } banner(t, vh); if (G.cut) cutIn(G.cut, t, vh);
  if (G.count > 0) { const n = Math.ceil((G.count - 20) / 50), k = ((G.count - 20) % 50) / 50, s = Math.min(W, vh) * 0.3; if (n > 0) text(n, W / 2, vh * 0.55, s * (0.8 + k * 0.5), '#ffe14d'); else text('SMASH!', W / 2, vh * 0.55, Math.min(W * 0.16, 130), '#ff5a4d'); }
  if (G.over) text('GAME!', W / 2, vh * 0.52, Math.min(W * 0.18, 160), '#ffe14d');
}
function shadow(f) { let b = null; for (const p of G.plats) if (p.y >= f.y - 2 && Math.abs(f.x - p.x) < p.w / 2 && (!b || p.y < b.y)) b = p; if (!b) return; const k = Math.max(0.3, 1 - (b.y - f.y) / 420) * f.size; ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(f.x, b.y + 4, 34 * k, 6 * k, 0, 0, 7); ctx.fill(); }
function swoosh(f) {   // a bright arc where the attack is hitting
  const a = f.atk; if (!a || a.t < a.d.st || a.t > a.d.st + a.d.act + 3) return; const s = f.size, d = a.d, k = 1 - (a.t - d.st) / (d.act + 4);
  ctx.save(); ctx.translate(f.x, f.y - 50 * s); ctx.scale(f.face * s, s); ctx.globalAlpha = k * 0.85; ctx.strokeStyle = f.c.color; ctx.lineCap = 'round';
  const arc = (r, p, q, w) => { ctx.lineWidth = w * (0.4 + k); ctx.beginPath(); ctx.arc(0, 0, r, p, q); ctx.stroke(); };
  if ('side fair dash combo round fly'.includes(a.k)) { arc(72, -1, 0.7, 15); ctx.strokeStyle = '#fff'; arc(74, -0.7, 0.5, 5); } else if (a.k === 'up' || a.k === 'rise' || a.k === 'flip') { arc(82, -2.4, -0.7, 14); ctx.strokeStyle = '#fff'; arc(84, -2.1, -1, 5); } else if (a.k === 'nair' || a.k === 'spin') { const o = a.t * 0.6; arc(58, o, o + 4.6, 10); } else if (a.k === 'down' || a.k === 'slide') { ctx.translate(0, 38); ctx.scale(1, 0.3); arc(66, -1.2, 1.2, 14); } else if (a.k === 'dair' || a.k === 'stomp') { arc(66, 0.8, 2.3, 13); } else { arc(56, -0.45, 0.3, 8); }
  ctx.restore();
}
function beam(f, t) {
  const y = f.y - 96 * f.size, x = f.x + f.face * 18, L = 1500 * f.face, h = 58 + Math.sin(t * 0.9) * 9, r = (c, k) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.quadraticCurveTo(x + f.face * 60, y - h * k, x + f.face * 150, y - h * k); ctx.lineTo(x + L, y - h * k); ctx.lineTo(x + L, y + h * k); ctx.lineTo(x + f.face * 150, y + h * k); ctx.quadraticCurveTo(x + f.face * 60, y + h * k, x, y + 6); ctx.fill(); };
  r('rgba(255,170,30,.35)', 1.35); r('#ffc72e', 1); r('#fff3b0', 0.66); r('#fff', 0.36);
}
function burst(x, y, rx, ry, c, seed) { ctx.fillStyle = c; ctx.strokeStyle = '#1a0f1e'; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, k = i % 2 ? 0.76 : 1.08 + seeded(i + Math.round(seed)) * 0.26; ctx.lineTo(x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k); } ctx.closePath(); ctx.fill(); ctx.stroke(); }

function drawShots(t, behind) {
  for (const s of shots) {
    if (behind !== (s.k === 'crystal' || s.k === 'geyser')) continue; ctx.save(); if (SHOTART[s.k]) { G.cur = s; SHOTART[s.k](s, t); ctx.restore(); continue; }
    if (s.k === 'ring') { ctx.globalAlpha = clamp((s.max - s.r) / 90, 0, 1); ctx.strokeStyle = '#00e5ff'; ctx.lineWidth = s.big ? 26 : 15; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.283, r = s.r + Math.sin(a * 14 + t) * 6; ctx.lineTo(s.x + Math.cos(a) * r, s.y + 46 + Math.sin(a) * r); } ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth *= 0.35; ctx.stroke(); }
    else if (s.k === 'pom') { ctx.fillStyle = s.c; ctx.strokeStyle = '#1a0f1e'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 32; i++) { const a = i / 32 * 6.283 + t * 0.1, r = s.r * (i % 2 ? 0.86 : 1.06); ctx.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(s.x - s.r * 0.3, s.y - s.r * 0.35, s.r * 0.3, 0, 7); ctx.fill(); }
    else if (s.k === 'crystal') { const k = s.t < 5 ? s.t / 5 : clamp((44 - s.t) / 12, 0, 1), h = s.h * k, tl = s.s * 20; const g = ctx.createLinearGradient(s.x - 24, 0, s.x + 24, 0); g.addColorStop(0, '#d6fff0'); g.addColorStop(0.5, '#28d98a'); g.addColorStop(1, '#0a6b45'); ctx.fillStyle = g; ctx.strokeStyle = '#06452a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s.x - 25, s.y + 4); ctx.lineTo(s.x - 15 + tl * 0.7, s.y - h * 0.72); ctx.lineTo(s.x + tl, s.y - h); ctx.lineTo(s.x + 17 + tl * 0.6, s.y - h * 0.66); ctx.lineTo(s.x + 25, s.y + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (s.k === 'column') { const w = 92 * clamp((26 - s.t) / 14, 0, 1); for (const [c, k] of [['rgba(255,64,129,.4)', 1.3], ['#ff5c8f', 1], ['#ffe08a', 0.65], ['#fff', 0.36]]) { ctx.fillStyle = c; ctx.fillRect(s.x - w * k, -1500, w * 2 * k, 1500 + (G.multi ? Maps.floor({ x: s.x, y: s.y || 0 }) : G.plats[0]).y); } }
    ctx.restore();
  }
  if (!behind && fx.aim) { const a = fx.aim, y = (G.multi ? Maps.floor({ x: a.x, y: 0 }) : G.plats[0]).y, r = 100 - a.k * 48; ctx.save(); ctx.strokeStyle = '#ff2f5e'; ctx.lineWidth = 4; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.moveTo(a.x, -1500); ctx.lineTo(a.x, y); ctx.stroke(); ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(a.x, y, r, r * 0.26, 0, 0, 7); ctx.stroke(); ctx.restore(); }
}
function drawFx() {
  const aim = fx.aim;
  fx = fx.filter(p => {
    p.t++; const k = p.t / p.life; if (k >= 1) return false; ctx.save(); if (p.ra) { ctx.translate(p.x, p.y); ctx.rotate(p.ra); ctx.translate(-p.x, -p.y); }
    if (p.k === 'spark') { p.x += p.vx; p.y += p.vy; p.vx *= 0.94; p.vy = p.vy * 0.94 + 0.25; ctx.strokeStyle = p.c; ctx.lineWidth = p.r * (1 - k); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 2.2, p.y - p.vy * 2.2); ctx.stroke(); }
    else if (p.k === 'smoke') { p.x += p.vx || 0; ctx.globalAlpha = (1 - k) * 0.6; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y - k * 9, p.r * (0.6 + k), 0, 7); ctx.fill(); }
    else if (p.k === 'star') { ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = 1 - k * 0.6; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#ffb300'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i < 12; i++) { const r = p.r * (0.7 + k * 0.6) * (i % 2 ? 0.42 : 1.1); ctx.lineTo(Math.cos(i * 0.5236) * r, Math.sin(i * 0.5236) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (p.k === 'boom') { ctx.globalAlpha = 1 - k; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * Math.min(1, 0.4 + k * 1.3), 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.65 * (1 - k), 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9 * (1 - k); ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.5 + k * 0.8), 0, 7); ctx.stroke(); }
    else if (p.k === 'shred') { ctx.globalAlpha = 1 - k; for (let i = 0; i < 9; i++) { const a = i * 0.7, d = p.r * (0.4 + k * 3); ctx.save(); ctx.translate(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d * 0.7 + k * k * 90); ctx.rotate(a + k * 6); ctx.fillStyle = i % 2 ? '#fffdf5' : p.c; ctx.fillRect(-8, -6, 16, 12); ctx.strokeStyle = '#2d2a26'; ctx.lineWidth = 2; ctx.strokeRect(-8, -6, 16, 12); ctx.restore(); } }
    else if (p.k === 'zip') { ctx.globalAlpha = (1 - k) * 0.8; ctx.lineCap = 'round'; for (const [y, l, w, q] of [[-74, 46, 5, p.c], [-52, 70, 7, '#fff'], [-31, 56, 5, p.c], [-13, 38, 4, '#fff']]) { ctx.strokeStyle = q; ctx.lineWidth = w * (1 - k); ctx.beginPath(); ctx.moveTo(p.x - p.d * (18 + k * 14), p.y + y); ctx.lineTo(p.x - p.d * (18 + l), p.y + y); ctx.stroke(); } }
    else if (p.k === 'halo') { ctx.globalAlpha = 1 - k; ctx.strokeStyle = p.c; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(p.x, p.y, 20 + k * 34, 5 + k * 7, 0, 0, 7); ctx.stroke(); }
    else if (p.k === 'slash') { ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = 1 - k; ctx.lineCap = 'round'; for (const q of [-18, 0, 18]) { ctx.strokeStyle = q ? p.c : '#fff'; ctx.lineWidth = 6 * (1 - k); ctx.beginPath(); ctx.moveTo(-62, q - 12); ctx.quadraticCurveTo(0, q + 12, 62, q - 12); ctx.stroke(); } }
    else if (p.k === 'swirl') { const r = p.r * (1 - k); ctx.globalAlpha = Math.min(1, k * 3); ctx.strokeStyle = p.c; ctx.lineWidth = 9 * (1 - k) + 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(p.x, p.y, r, r * 0.7, 0, p.a + k * 5, p.a + k * 5 + 1.3); ctx.stroke(); }
    else if (p.k === 'ko') { ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = 1 - k; const L = 900 * Math.min(1, k * 4), w = 95 * (1 - k); for (const [c, q] of [[p.c, 1], ['#fff', 0.5]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-200, -w * q); ctx.lineTo(L, -w * q * 0.25); ctx.lineTo(L, w * q * 0.25); ctx.lineTo(-200, w * q); ctx.fill(); } }
    ctx.restore(); return true;
  });
  fx.aim = aim;
}
// fighters launched off the screen show up in a bubble at the edge
function bubbles(vh) {
  for (const f of G.f) { if (f.stocks <= 0 || f.dead > 0) continue; const sx = W / 2 + (f.x - cam.x) * cam.z, sy = vh / 2 + (f.y - 50 - cam.y) * cam.z; if (sx > -10 && sx < W + 10 && sy > -10 && sy < vh + 10) continue; const x = clamp(sx, 36, W - 36), y = clamp(sy, 110, vh - 40); ctx.fillStyle = f.c.color; ctx.strokeStyle = '#1a0f1e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 26, 0, 7); ctx.fill(); ctx.stroke(); faceOf(f, x, y + 3, 1.05, G.t); }
}
const heat = p => p < 40 ? '#ffffff' : p < 80 ? '#ffe14d' : p < 120 ? '#ff9a3c' : '#ff4a3d';
function hudCards(t) {
  const n = G.f.length, top = isTouch(), right = 58, area = top ? W - right - 8 - SAFE.l - SAFE.r : Math.min(W - 24, 960), cw = Math.min(top ? 186 : 226, (area - (n - 1) * 6) / n), k = cw / 226, ch = 78 * k, x0 = top ? 8 + SAFE.l : (W - (cw * n + 6 * (n - 1))) / 2, y = top ? 8 + SAFE.t : H - ch - 12 - SAFE.b;
  G.f.forEach((f, i) => {
    const x = x0 + i * (cw + 6); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); if (f.stocks <= 0) ctx.globalAlpha = 0.4;
    rr(0, 0, 226, 78, 14); ctx.fillStyle = 'rgba(26,15,30,.84)'; ctx.fill(); ctx.strokeStyle = f.cpu ? 'rgba(255,255,255,.28)' : f.c.color; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); rr(2, 2, 72, 74, 12); ctx.clip(); ctx.fillStyle = f.c.bg[0]; ctx.fillRect(0, 0, 76, 78); faceOf(f, 36, 48, 2, t); ctx.restore();
    text(Math.round(f.pct) + '%', 214, 38, f.flash ? 38 : 33, heat(f.pct), '#1a0f1e', 6, 'right');
    for (let s = 0; s < f.stocks; s++) { ctx.fillStyle = f.c.color; ctx.beginPath(); ctx.arc(87 + s * 13, 14, 5, 0, 7); ctx.fill(); }
    const full = f.meter >= 100; rr(82, 48, 134, 18, 9); ctx.fillStyle = '#0d0710'; ctx.fill(); if (f.meter > 3) { rr(84, 50, Math.max(14, 130 * f.meter / 100), 14, 7); ctx.fillStyle = full && Math.floor(t / 7) % 2 ? '#fff' : f.c.color; ctx.fill(); }
    if (full) text('POWER!', 149, 63, 14, '#1a0f1e', '', 0); ctx.restore();
  });
}
function banner(t, vh) {
  const y = SAFE.t + (isTouch() ? 84 : 26), r = G.roll;
  if (r) { const e = EVENTS[r.i], done = r.t >= 66, k = Math.min(1, r.t / 10) * clamp((150 - r.t) / 10, 0, 1), w = Math.min(W * 0.82, 520), h = done ? 88 : 66; ctx.save(); ctx.translate(W / 2, y + 40); ctx.scale(k, 1); ctx.rotate(-0.02); rr(-w / 2, -h / 2, w, h, 12); ctx.fillStyle = done ? e.c : '#fff'; ctx.fill(); ctx.strokeStyle = '#1a0f1e'; ctx.lineWidth = 6; ctx.stroke(); text(e.n, 0, done ? 4 : 13, Math.min(w * 0.085, 42), '#1a0f1e', '', 0); if (done) text(e.s, 0, 31, Math.min(w * 0.04, 18), '#1a0f1e', '', 0); ctx.restore(); }
  else if (G.evT > 0) { const w = 190; rr(W / 2 - w / 2, y, w, 26, 13); ctx.fillStyle = 'rgba(26,15,30,.84)'; ctx.fill(); rr(W / 2 - w / 2 + 3, y + 3, Math.max(20, (w - 6) * G.evT / (TUNE.randomTime * 60)), 20, 10); ctx.fillStyle = G.ev.c; ctx.fill(); text(G.ev.n, W / 2, y + 18, 13, '#fff', '#1a0f1e', 4); }
}
