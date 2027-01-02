// =========================================================
// STAGES.JS - the arenas: platforms to stand on + the painted background.
// plats: x = centre, y = top, w = width. solid = the main floor, others you can drop through.
// =========================================================
const STAGES = [
  { id: 'rooftop', name: 'SUNSET ROOFTOP', grav: 1, song: 3, sky: ['#2b1055', '#b13a7a', '#ff7a45', '#ffd27a'], body: ['#5a3550', '#2c1730'], top: '#ffb35c',
    plats: [{ x: 0, y: 0, w: 960, solid: true }, { x: -270, y: -135, w: 210 }, { x: 270, y: -135, w: 210 }, { x: 0, y: -262, w: 220 }] },
  { id: 'moon', name: 'MOON BASE', grav: 0.72, song: 5, sky: ['#05060f', '#0e1430', '#27305c', '#5a5f86'], body: ['#8d93a8', '#3b3f52'], top: '#e6ebf7',
    plats: [{ x: 0, y: 0, w: 1040, solid: true }, { x: -330, y: -165, w: 200 }, { x: 330, y: -165, w: 200 }] },
  { id: 'scrapyard', name: 'SCRAPYARD LIFT', grav: 1, song: 2, sky: ['#12343b', '#2c6e63', '#e0a458', '#f7e1a0'], body: ['#7a4a2b', '#2f1c12'], top: '#e8a13c',
    plats: [{ x: 0, y: 0, w: 820, solid: true }, { x: 0, y: -150, w: 230, mx: 300, sp: 0.011 }, { x: -300, y: -270, w: 170 }, { x: 300, y: -270, w: 170 }] }
];

const bgCache = {};
function paintBg(st, bare) {   // painted once: [sky, far layer]. bare = only the sun, moon or Earth, for the living skies (js/sky.js)
  const key = st.th || st.id; if (bgCache[key] && !bare) return bgCache[key]; if (st.th) st = { ...st, id: st.th };
  const keep = ctx, mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; ctx = c.getContext('2d'); return c; };
  const sky = mk(1280, 720), g = ctx.createLinearGradient(0, 0, 0, 720);
  st.sky.forEach((c, i) => g.addColorStop([0, 0.42, 0.75, 1][i], c)); ctx.fillStyle = g; if (!bare) ctx.fillRect(0, 0, 1280, 720);
  if (!bare && (st.id === 'space' || st.id === 'moon' || st.id === 'rooftop')) for (let i = 0; i < (st.id === 'rooftop' ? 90 : 420); i++) { ctx.globalAlpha = 0.25 + seeded(i) * 0.75; ctx.fillStyle = i % 9 ? '#fff' : '#ffd9a8'; const r = seeded(i + 900) * 1.5 + 0.4; ctx.beginPath(); ctx.arc(seeded(i + 40) * 1280, seeded(i + 400) * (st.id === 'rooftop' ? 280 : 640), r, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  if (st.id === 'harbor') { const m = ctx.createRadialGradient(900, 250, 6, 900, 250, 330); m.addColorStop(0, 'rgba(250,250,226,.9)'); m.addColorStop(0.15, 'rgba(244,246,216,.8)'); m.addColorStop(0.2, 'rgba(220,238,206,.26)'); m.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = m; ctx.fillRect(500, 0, 780, 620); }   // the moon behind the fog
  if (st.id === 'lake') { for (let i = 0; i < (bare ? 0 : 160); i++) { ctx.globalAlpha = 0.3 + seeded(i) * 0.7; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(seeded(i + 40) * 1280, seeded(i + 400) * 400, seeded(i + 900) * 1.5 + 0.5, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; const m = ctx.createRadialGradient(880, 210, 30, 880, 210, 330); m.addColorStop(0, 'rgba(255,244,206,.75)'); m.addColorStop(1, 'rgba(255,244,206,0)'); ctx.fillStyle = m; ctx.fillRect(500, 0, 780, 560); dot(880, 210, 88, '#fff6d8'); for (const [x, y, r] of [[850, 180, 19], [916, 240, 14], [890, 160, 9], [842, 246, 11]]) dot(x, y, r, '#ecdfb4'); }   // a very big moon
  if (st.id === 'moon') {
    if (!bare) for (let i = 0; i < 90; i++) { const u = seeded(i + 5), x = u * 1400 - 60, y = 470 - u * 420 + (seeded(i + 77) - 0.5) * 110, r = 40 + seeded(i + 31) * 80, m = ctx.createRadialGradient(x, y, 0, x, y, r); m.addColorStop(0, ['rgba(160,150,230,.10)', 'rgba(240,200,170,.09)', 'rgba(220,100,160,.06)'][i % 3]); m.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = m; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
    const e = ctx.createRadialGradient(930, 150, 8, 960, 190, 105); e.addColorStop(0, '#bfe9ff'); e.addColorStop(0.5, '#2f7fd6'); e.addColorStop(1, '#0a1c4a'); ctx.fillStyle = e; ctx.beginPath(); ctx.arc(960, 190, 92, 0, 7); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(95,180,110,.75)'; [[920, 150, 34, 22], [980, 215, 40, 26], [1015, 140, 20, 30]].forEach(q => { ctx.beginPath(); ctx.ellipse(...q, 0.5, 0, 7); ctx.fill(); });
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; [[890, 185, 960], [940, 120, 1000], [930, 245, 1010]].forEach(([a, b, c]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 14, c, b + 4); ctx.stroke(); }); ctx.restore();
  } else if (st.id !== 'space' && st.id !== 'ember' && st.id !== 'candy' && st.id !== 'blue' && st.id !== 'castle' && st.id !== 'theater' && st.id !== 'harbor' && st.id !== 'lake' && st.id !== 'kitchen' && st.id !== 'music' && st.id !== 'atlas' && st.id !== 'album' && st.id !== 'wood' && st.id !== 'flight' && st.id !== 'garden') {
    const sx = st.id === 'rooftop' ? 640 : 300, sy = st.id === 'rooftop' ? 455 : 330, s = ctx.createRadialGradient(sx, sy, 20, sx, sy, 380);
    s.addColorStop(0, 'rgba(255,245,200,.95)'); s.addColorStop(0.3, 'rgba(255,215,130,.4)'); s.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = s; ctx.fillRect(0, 0, 1280, 720);
    ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(sx, sy, 84, 0, 7); ctx.fill();
    if (!bare) for (let i = 0; i < 16; i++) { ctx.fillStyle = `rgba(255,${200 - i * 3},${170 - i * 3},.13)`; const x = seeded(i + 60) * 1280, y = 90 + seeded(i + 61) * 300, w = 90 + seeded(i + 62) * 200; ctx.beginPath(); ctx.ellipse(x, y, w, 9 + seeded(i) * 12, 0, 0, 7); ctx.fill(); }
  }
  if (bare) { ctx = keep; return sky; } const far = mk(2000, 620);
  if (['ruins', 'site', 'space', 'ember', 'candy', 'blue', 'castle', 'theater', 'harbor', 'lake', 'kitchen', 'music', 'atlas', 'album', 'wood', 'flight', 'garden'].includes(st.id)) Maps.paint(st.id);
  else if (st.id === 'rooftop') for (let L = 0; L < 2; L++) for (let i = 0; i < 34; i++) {
    const x = i * 62 - 20 + seeded(i + L * 50) * 22, h = (L ? 130 : 220) + seeded(i * 3 + L * 9) * (L ? 170 : 260), w = 50 + seeded(i + 8 + L) * 36, y = 620 - h;
    ctx.fillStyle = L ? '#3a1a45' : '#7a3565'; ctx.fillRect(x, y, w, h); if (i % 4 === 0) ctx.fillRect(x + w / 2 - 2, y - 40, 4, 40);
    ctx.fillStyle = L ? '#ffcf70' : '#ff9d6a'; for (let a = 8; a < w - 8; a += 11) for (let b = 12; b < h - 8; b += 16) if (seeded(a * 7 + b * 3 + i * 11 + L) > 0.62) ctx.fillRect(x + a, y + b, 5, 8);
  } else if (st.id === 'moon') {
    for (let L = 0; L < 2; L++) { ctx.fillStyle = L ? '#4a5070' : '#333a5a'; ctx.beginPath(); ctx.moveTo(0, 620); for (let x = 0; x <= 2000; x += 40) ctx.lineTo(x, 430 + L * 70 - Math.sin(x * 0.006 + L * 2) * 50 - seeded(x + L) * 34); ctx.lineTo(2000, 620); ctx.fill(); }
    [[520, 470, 90], [700, 490, 60], [1450, 475, 80]].forEach(([x, y, r]) => { ctx.fillStyle = '#8f97b8'; ctx.beginPath(); ctx.arc(x, y + 30, r, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#ffd98a'; for (let k = -2; k < 3; k++) ctx.fillRect(x + k * r * 0.33 - 5, y + 2, 10, 13); });
  } else {
    for (let L = 0; L < 2; L++) for (let i = 0; i < 22; i++) { ctx.fillStyle = L ? '#3b2a22' : '#5f5a45'; const x = i * 100 + seeded(i + L) * 50 - 40, w = 90 + seeded(i + 3 + L) * 90, h = (L ? 80 : 150) + seeded(i * 2 + L) * 160; ctx.beginPath(); ctx.moveTo(x - 30, 620); ctx.lineTo(x + 8, 620 - h); ctx.lineTo(x + w * 0.4, 620 - h - 26); ctx.lineTo(x + w, 620 - h * 0.7); ctx.lineTo(x + w + 40, 620); ctx.fill(); }
    [[420, 1], [1500, -1]].forEach(([x, d]) => { ctx.strokeStyle = '#2b1f1a'; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(x, 620); ctx.lineTo(x, 90); ctx.lineTo(x + d * 330, 60); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + d * 280, 65); ctx.lineTo(x + d * 280, 270); ctx.stroke(); ctx.fillStyle = '#2b1f1a'; ctx.beginPath(); ctx.arc(x + d * 280, 290, 34, Math.PI, 0); ctx.fill(); });
  }
  ctx = keep; return bgCache[key] = [sky, far];
}
function drawBg(st, cam, vw, vh) {
  const [sky, far] = paintBg(st), k = Math.max(vw / 1280, vh / 720);
  if (!Sky.draw(st, vw, vh, Maps.small)) ctx.drawImage(sky, (vw - 1280 * k) / 2, (vh - 720 * k) / 2, 1280 * k, 720 * k);
  const fw = vw * 1.7, fh = fw * 0.31; ctx.drawImage(far, (vw - fw) / 2 - cam.x * 0.16 * k, vh - fh * 0.88 - cam.y * 0.1 * k, fw, fh);
  ctx.fillStyle = st.sky[3]; ctx.globalAlpha = Maps.small ? 0.18 : Sky.hz(st, 0.18); ctx.fillRect(0, 0, vw, vh); ctx.globalAlpha = 1;   // haze pushes the scenery back so fighters pop
}
function drawPlat(p, st, ice, t) {
  const x = p.x - p.w / 2, y = p.y;
  if (p.solid) {
    const d = 190, g = ctx.createLinearGradient(0, y, 0, y + d); g.addColorStop(0, st.body[0]); g.addColorStop(1, st.body[1]);
    ctx.fillStyle = g; ctx.strokeStyle = '#120a14'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + p.w, y); ctx.lineTo(x + p.w - 14, y + 58); ctx.lineTo(x + p.w - 120, y + 120); ctx.lineTo(x + p.w - 210, y + d); ctx.lineTo(x + 210, y + d); ctx.lineTo(x + 120, y + 120); ctx.lineTo(x + 14, y + 58); ctx.closePath(); ctx.fill(); ctx.save(); ctx.clip(); Grain.lay(p, st, d); ctx.restore(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 3; for (let q = x + 90; q < x + p.w - 60; q += 90) { ctx.beginPath(); ctx.moveTo(q, y + 20); ctx.lineTo(q, y + 56); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(x + 14, y + 58); ctx.lineTo(x + p.w - 14, y + 58); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let q = x + 26; q < x + p.w; q += 90) { ctx.beginPath(); ctx.arc(q, y + 38, 3.4, 0, 7); ctx.fill(); }
    if (st.id === 'moon') { ctx.fillStyle = 'rgba(0,0,0,.16)'; [[-300, 84, 34], [60, 92, 50], [280, 80, 28]].forEach(([a, b, r]) => { ctx.beginPath(); ctx.ellipse(a, y + b, r, r * 0.4, 0, 0, 7); ctx.fill(); }); }
  } else {
    ctx.fillStyle = st.body[0]; ctx.strokeStyle = '#120a14'; ctx.lineWidth = 4; rr(x, y, p.w, 20, 8); ctx.fill(); ctx.stroke();
    if (p.mx) { ctx.fillStyle = '#ff9100'; [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(p.x + s * p.w * 0.32 - 8, y + 21); ctx.lineTo(p.x + s * p.w * 0.32, y + 38 + Math.random() * 9); ctx.lineTo(p.x + s * p.w * 0.32 + 8, y + 21); ctx.fill(); }); }
  }
  ctx.fillStyle = ice ? '#d8f6ff' : st.top; rr(x, y - 2, p.w, p.solid ? 14 : 9, 5); ctx.fill(); ctx.strokeStyle = '#120a14'; ctx.lineWidth = p.solid ? 4 : 3; ctx.stroke();
  if (ice) { ctx.fillStyle = '#d8f6ff'; for (let q = x + 20; q < x + p.w - 14; q += 34) { ctx.beginPath(); ctx.moveTo(q, y + 7); ctx.lineTo(q + 6, y + 18 + seeded(q) * 14); ctx.lineTo(q + 12, y + 7); ctx.fill(); } }
}
