// =========================================================
// PETS.JS - baby pets. From the notebook: "as a baby, they can only help by hurting enemies".
// Placeholder critters for now (the 7 starter pets come later). LEVEL sets how strong a pet is.
// =========================================================
const Pets = {
  make: f => ({ x: f.x - 40, y: -60, vx: 0, vy: 0, cd: 120 + f.slot * 30, dash: 0, face: 1, level: 1 }),
  step(f) {
    const p = f.pet; if (!p) return; const o = Game.nearest(f); if (p.cd > 0) p.cd--;
    if (p.dash > 0) { p.dash--; const d = o && Math.hypot(o.x - p.x, o.y - 45 * o.size - p.y); if (o && d < 34) { if (Game.hit(f, o, 1 + p.level, 1.4, 0, 60, Math.sign(p.vx) || 1)) Game.pop(p.x, p.y - 20, 'CHOMP!', f.c.color); p.dash = 0; } }
    else if (o && !p.cd && !o.inv && !f.pow && Math.hypot(o.x - p.x, o.y - 45 - p.y) < 250) { const dx = o.x - p.x, dy = o.y - 45 - p.y, d = Math.hypot(dx, dy) || 1; p.vx = dx / d * 13; p.vy = dy / d * 13; p.dash = 24; p.cd = 230; }
    else { p.vx = lerp(p.vx, (f.x - f.face * 58 - p.x) * 0.1, 0.2); p.vy = lerp(p.vy, (f.y - 74 + Math.sin(G.t * 0.07 + f.slot) * 9 - p.y) * 0.1, 0.2); }
    p.x += p.vx; p.y += p.vy; if (Math.abs(p.vx) > 0.6) p.face = Math.sign(p.vx); else p.face = f.face;
  },
  draw(f, t) {
    const p = f.pet, c = f.c, fl = Math.sin(t * 0.5) * 0.5; if (!p) return;
    ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.face, 1); if (p.dash) ctx.rotate(Math.sin(t) * 0.3); ctx.strokeStyle = '#15171c'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
    ctx.fillStyle = c.accent; for (const s of [-1, 1]) { ctx.save(); ctx.translate(-4, -2); ctx.rotate(-0.6 + s * fl); ctx.beginPath(); ctx.ellipse(-11, 0, 11, 5, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }   // stubby wings
    ctx.fillStyle = c.metal[1]; for (const s of [-6, 6]) { ctx.beginPath(); ctx.moveTo(s - 5, -9); ctx.lineTo(s + (s > 0 ? 3 : -3), -21); ctx.lineTo(s + 5, -8); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = c.metal[0]; ctx.beginPath(); ctx.arc(0, 0, 13, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(3, 6, 7, 5, 0, 0, 7); ctx.fill();
    for (const e of [1, 9]) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(e, -2, 4, 0, 7); ctx.fill(); ctx.fillStyle = '#15171c'; ctx.beginPath(); ctx.arc(e + 1, -2, 2.3, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#ff9d3c'; ctx.beginPath(); ctx.moveTo(10, 2); ctx.lineTo(17, 5); ctx.lineTo(10, 7); ctx.fill(); ctx.restore();
  }
};
