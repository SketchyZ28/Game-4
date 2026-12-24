// =========================================================
// POWERS.JS - the POWER MOVES. The meter fills when you land hits AND when you take them
// (same idea as Spare Parts Smash). Each one: step(f, t) runs every frame, returns true when finished.
// =========================================================
const POWERS = {
  // AMELIA: runs through everybody, turns round at the edges, big finish
  rush: { step(f, t) {
    const m = Game.floor(); if (t === 1) f.vy = 0; f.vy = Math.min(f.vy, 1);
    if (t < 46) { f.vx = f.face * 17; if (Math.abs(f.x + f.vx - m.x) > m.w / 2 - 20 && Math.sign(f.vx) === Math.sign(f.x - m.x)) { f.face *= -1; f.vx *= -1; }
      if (t % 6 === 0) { Game.area(f, f.x, f.y - 50, 82, 4, 3, 0, 60, f.face); Sound.swing(); } fx.push({ k: 'slash', x: f.x, y: f.y - 50, a: rand(-1, 1), t: 0, life: 12, c: f.c.color }); return false; }
    if (t === 46) { f.vx = 0; Game.area(f, f.x, f.y - 50, 135, 12, 8.5, 0.085, 48, f.face); Game.blast(f.x, f.y - 50, 135, f.c.color); }
    return t > 62; } },
  // TOMMY: golden eye beam
  beam: { step(f, t) {
    f.vx *= 0.7; f.vy = Math.min(f.vy, 0.6) * 0.5; const e = Game.floor();
    if (t === 8) { f.beam = 1; Sound.boom(); }
    if (t >= 8 && t < 56) { Game.shake(4); if (t % 6 === 0) for (const o of Game.foes(f)) if ((o.x - f.x) * f.face > 0 && Math.abs(o.y - 48 * o.size - (f.y - 96)) < 82) Game.hit(f, o, t >= 50 ? 13 : 3, t >= 50 ? 9 : 1.6, t >= 50 ? 0.085 : 0, 28, f.face); }
    if (t === 56) f.beam = 0; return t > 66; } },
  // BUDDY DUDE: huge leap, then a meteor
  slam: { step(f, t) {
    const m = Game.floor(), o = Game.nearest(f);
    if (t < 26) { f.vy = -17 + t * 0.6; const tx = clamp(o ? o.x : f.x, m.x - m.w / 2 + 40, m.x + m.w / 2 - 40); f.vx = clamp((tx - f.x) * 0.16, -24, 24); f.ground = null; return false; }
    if (t < 34) { f.vy = 0; f.vx = 0; return false; }
    f.vx = 0; f.vy = 30; f.fallThru = f.y < m.y - 34;
    if (f.ground || f.y >= m.y) { f.y = m.y; f.vy = 0; Game.area(f, f.x, f.y - 40, 250, 24, 9, 0.085, 62); Game.blast(f.x, f.y - 10, 250, f.c.color); Game.shake(24); return true; }
    return t > 90; } },
  // MASKED MANIAC: vortex that drags everyone in
  vortex: { step(f, t) {
    f.vx *= 0.8; f.vy = 0; if (t === 1) f.y -= 1; const cx = f.x, cy = f.y - 50;
    if (t < 66) { for (const o of Game.foes(f)) { const dx = cx - o.x, dy = cy - (o.y - 45), d = Math.hypot(dx, dy); if (d < 430 && !(o.inv > 0)) { o.vx += dx / (d + 30) * 1.7; o.vy += dy / (d + 30) * 1.7; o.vx *= 0.93; o.vy *= 0.93; if (o.ground && dy < -20) o.ground = null; } }
      if (t % 11 === 0) Game.area(f, cx, cy, 130, 2.5, 1, 0, 90); fx.push({ k: 'swirl', x: cx, y: cy, a: rand(0, 6.28), r: 330, t: 0, life: 30, c: pick(['#2f7fe0', '#8fd0ff', '#8a46d0']) }); return false; }
    if (t === 66) { Game.area(f, cx, cy, 205, 17, 9, 0.085, 0, 0, true); Game.blast(cx, cy, 205, '#4aa3ff'); Game.shake(20); }
    return t > 80; } },
  // HOUND: three rings of sound
  howl: { step(f, t) {
    f.vx *= 0.7; if (t === 8 || t === 24 || t === 42) { shots.push({ k: 'ring', by: f, x: f.x + f.face * 18, y: f.y - 95, r: 20, max: t === 42 ? 400 : 270, big: t === 42, t: 0, hit: new Set() }); Game.shake(t === 42 ? 16 : 7); Sound.power(); }
    return t > 58; } },
  // BEANIE: it's raining pom-poms
  rain: { step(f, t) {
    f.vx *= 0.8; const m = Game.floor();
    if (t < 72 && t % 5 === 0) { const o = pick(Game.foes(f)); shots.push({ k: 'pom', by: f, x: clamp((o && Math.random() < 0.62 ? o.x + o.vx * 14 : m.x + rand(-1, 1) * m.w / 2) + rand(-50, 50), m.x - m.w / 2 - 60, m.x + m.w / 2 + 60), y: m.y - 660, vy: 11, r: rand(26, 40), c: pick(['#ff4081', '#ffd740', '#00e5ff', '#fff']), t: 0 }); }
    return t > 78; } },
  // CUBE: crystals burst out of the floor both ways
  spikes: { step(f, t) {
    const m = Game.floor(); f.vx = 0; if (t < 12 && !f.ground) { f.vy = 26; return false; } if (t === 12) { Sound.boom(); Game.shake(14); f.spk = new Set(); f.spx = clamp(f.x, m.x - m.w / 2, m.x + m.w / 2); }
    if (t > 12 && t % 3 === 0) { const n = (t - 12) / 3; for (const s of [-1, 1]) { const x = f.spx + s * (30 + n * 52); if (Math.abs(x - m.x) < m.w / 2 - 12) { shots.push({ k: 'crystal', x, y: m.y, h: 105 + seeded(x) * 75, s, t: 0 }); if (n % 2 === 0) Sound.tick(); for (const o of Game.foes(f)) if (!f.spk.has(o) && Math.abs(o.x - x) < 46 && o.y > m.y - 165) { f.spk.add(o); Game.hit(f, o, 24, 9, 0.088, 68, s); } } } }
    return t > 60; } },
  // VISOR: space laser follows the nearest fighter, then fires
  orbital: { step(f, t) {
    f.vx *= 0.8; const o = Game.nearest(f), m = Game.floor(); if (t === 1) f.tx = o ? o.x : f.x;
    if (t < 46) { if (o) f.tx = lerp(f.tx, clamp(o.x, m.x - m.w / 2 - 120, m.x + m.w / 2 + 120), 0.13); if (t % 9 === 0) Sound.tick(); fx.aim = { x: f.tx, k: t / 46 }; return false; }
    if (t === 52) { fx.aim = null; shots.push({ k: 'column', x: f.tx, t: 0 }); Sound.boom(); Game.shake(24); for (const q of Game.foes(f)) if (Math.abs(q.x - f.tx) < 88) Game.hit(f, q, 26, 9.5, 0.088, 72, Math.sign(q.x - f.tx) || 1); }
    return t > 68; } }
};
