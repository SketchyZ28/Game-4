// =========================================================
// ROUTES.JS - ways to move that any land can use: things to climb, hidden places, and a camera that follows you up high.
// In a land:  climb: [[x, top, bottom, 'towel' | 'vine' | 'chain' | 'ladder' | 'noodle']]   push up to climb, down to go back down, jump to let go
//             secret: [[left, top, right, bottom, 'look']]                                  a cover over a hidden place. It fades when you are behind it
//             high: -620                                                                    how far up the camera may go (leave out for the usual)
// L.cover(look, left, top, w, h, t) can draw the cover. Without it you get a plain dark panel.
// =========================================================
const Routes = {
  step() {
    const L = S.L; if (!L.climb && !L.secret) return; const lead = Story.leader();
    for (const f of G.f) {
      if (f.dead > 0 || f.hole || f.pow || f.stun > 0) { f.clm = 0; continue; } const iy = f.cpu ? 0 : f.iy || 0, c = (L.climb || []).find(([x, a, b]) => Math.abs(f.x - x) < 30 && f.y > a - 8 && f.y <= b + 26);
      if (f.nc > 0) f.nc--; if (c && !f.clm && !f.nc && !f.atk && iy < -0.5 && f.y > c[1] + 6) { f.clm = 1; f.ride = false; Sound.tick(); }
      if (!f.clm) continue; if (!c || f.atk || f.dodge > 0) { f.clm = 0; continue; }
      if (f.vy < -6) { f.clm = 0; f.nc = 14; continue; }   // jumped off
      f.x = lerp(f.x, c[0], 0.3); f.vx = 0; f.ground = null; f.jumps = 1; f.rise = 1; f.airDodge = 1; f.vy = iy < -0.4 ? -6.2 : iy > 0.4 ? 6 : -TUNE.gravity * G.st.grav; f.walk += Math.abs(iy) * 0.2; if (f.vy < -4 && G.t % 14 === 0) Sound.tick();
      if (f.y <= c[1] + 8 && iy < 0) { f.clm = 0; f.nc = 16; f.y = c[1] - 12; f.vy = -3; }   // up and over the top
      if (f.y >= c[2] - 4 && iy > 0) { f.clm = 0; f.nc = 10; }
    }
    if (lead) for (const f of G.f) if (f.cpu && !(f.dead > 0)) { f.lost = lead.ground && lead.y < f.y - 330 ? (f.lost || 0) + 1 : 0; if (f.lost > 80) { f.lost = 0; const p = f.pct; Story.fell(f); f.pct = p; } }   // friends catch up when you go up without them
  },
  rope(x, a, b, k, t) {
    const sw = y => Math.sin(t * 0.03 + x) * 5 * (y - a) / (b - a || 1);
    if (k === 'ladder') { for (const s of [-15, 15]) stroke([[x + s, a - 10], [x + s, b]], '#3a2418', 8); for (const s of [-15, 15]) stroke([[x + s, a - 10], [x + s, b]], '#c89050', 4); for (let y = a + 14; y < b; y += 30) { stroke([[x - 15, y], [x + 15, y]], '#3a2418', 7); stroke([[x - 15, y], [x + 15, y]], '#e0aa68', 3.4); } return; }
    if (k === 'towel') { ctx.beginPath(); ctx.moveTo(x - 22, a); ctx.lineTo(x + 22, a); ctx.lineTo(x + 21 + sw(b), b); ctx.lineTo(x - 21 + sw(b), b); ctx.closePath(); ctx.fillStyle = '#fff4e0'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(224,65,47,.85)'; for (let y = a + 16; y < b; y += 44) ctx.fillRect(x - 40, y, 90, 13); ctx.fillStyle = 'rgba(224,65,47,.35)'; ctx.fillRect(x - 9 + sw((a + b) / 2), a, 13, b - a); ctx.restore(); ctx.strokeStyle = PK; ctx.lineWidth = 5; ctx.stroke(); return; }
    const pts = []; for (let i = 0; i <= 12; i++) { const y = a + (b - a) * i / 12; pts.push([x + sw(y) + (k === 'vine' || k === 'noodle' ? Math.sin(i * 1.4) * 5 : 0), y]); } const [e, c, w] = { vine: ['#1f3d22', '#5fae4a', 9], chain: ['#1c1420', '#a8b0c0', 8], noodle: ['#7a4a14', '#ffe08a', 13] }[k] || ['#1c1420', '#d8b070', 8]; stroke(pts, e, w + 5); stroke(pts, c, w);
    if (k === 'vine') pts.forEach(([px, y], i) => { const s = i % 2 ? 1 : -1; shape([[px, y], [px + s * 18, y - 14, px + s * 24, y + 2], [px + s * 10, y + 10, px, y]], '#7ac85a', 3, '#1f3d22'); }); if (k === 'chain') for (let y = a; y < b; y += 18) dot(x + sw(y), y, 4, '#4a5060');
  },
  under(t) { for (const c of S.L.climb || []) if (Math.abs(c[0] - cam.x) < W / 2 / cam.z + 90) { Routes.rope(...c.slice(0, 3), c[3], t); if (G.level < 2 && Story.humans().some(f => Math.abs(f.x - c[0]) < 120 && f.y > c[2] - 90 && !f.clm)) { const y = c[2] - 150 + Math.sin(t * 0.12) * 8; shape([[c[0] - 13, y + 14], [c[0], y - 4], [c[0] + 13, y + 14]], '#ffe14d', 4); shape([[c[0] - 13, y + 32], [c[0], y + 14], [c[0] + 13, y + 32]], '#ffe14d', 4); } } },
  over(t) {   // drawn in front of the fighters
    (S.L.secret || []).forEach(([a, y0, b, y1, look], i) => { if (b < cam.x - W / 2 / cam.z - 60 || a > cam.x + W / 2 / cam.z + 60) return; const V = S.L._cv || (S.L._cv = {}), inn = Story.humans().some(f => !(f.dead > 0) && f.x > a - 16 && f.x < b + 16 && f.y > y0 && f.y - 60 < y1); V[i] = lerp(V[i] === undefined ? 1 : V[i], inn ? 0.08 : 1, 0.12); ctx.save(); ctx.globalAlpha = V[i]; if (S.L.cover) S.L.cover(look, a, y0, b - a, y1 - y0, t); else { ctx.fillStyle = '#1c1420'; ctx.fillRect(a, y0, b - a, y1 - y0); } ctx.restore(); });
  },
  camY(y) { const hi = S.L.high || -190; return y > -270 || hi === -190 ? clamp(y * 0.7, -190, 0) : Math.max(hi, y + 81); }
};
