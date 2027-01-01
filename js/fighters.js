// =========================================================
// FIGHTERS.JS - the roster, their numbers, and how they're drawn.
// To tune a fighter, change its numbers here. 1.0 = normal.
//   weight = harder to launch, speed = running, pow = how hard it hits, jump = jump height
// =========================================================
const FIGHTERS = [
  { id: 'amelia', name: 'AMELIA', head: 'amelia', color: '#c5e063', accent: '#d9b48a', weight: 0.9, speed: 1.18, pow: 0.93, jump: 1.08, metal: ['#cbb08d', '#86704f', '#3a2e22'],
    move: 'rush', l1: 'NINE LIVES', l2: 'FRENZY!!', bg: ['#46551a', '#c5e063'], tip: 'Fast claws. Runs through everybody.' },
  { id: 'tommy', name: 'TOMMY', head: 'tommy', color: '#f2d770', accent: '#cfd8dc', weight: 1.02, speed: 1, pow: 1, jump: 1.05, metal: ['#d9dcdf', '#8f969d', '#3c4248'],
    move: 'beam', l1: 'GOLDEN', l2: 'STARE!!', bg: ['#6b4a00', '#ffd94a'], tip: 'Giant eye beams across the stage.' },
  { id: 'buddy', name: 'BUDDY DUDE', head: 'bunny', color: '#64b5f6', accent: '#1e56c8', weight: 0.97, speed: 1.05, pow: 0.98, jump: 1.2, metal: ['#b9dcfb', '#4f8de0', '#1b3c86'],
    move: 'slam', l1: 'BUNNY', l2: 'BOMB!!', bg: ['#0d3a94', '#7cc4ff'], tip: 'Highest jump. Drops like a meteor.' },
  { id: 'maniac', name: 'MASKED MANIAC', head: 'maniac', color: '#2ee0d0', accent: '#f2c12e', cape: true, weight: 1.05, speed: 1.02, pow: 1.04, jump: 1, metal: ['#7d83a3', '#41455c', '#171824'],
    move: 'vortex', l1: 'BLUE FLAME', l2: 'VORTEX!!', bg: ['#2a0f55', '#2f7fe0'], tip: 'Pulls everyone in, then boom.' },
  { id: 'hound', name: 'HOUND', head: 'hound', color: '#00e5ff', accent: '#ffd740', weight: 1.1, speed: 1.08, pow: 1.02, jump: 0.97, metal: ['#c3ccd8', '#6f7a8a', '#262b35'],
    move: 'howl', l1: 'MEGA', l2: 'HOWL!!', bg: ['#00424d', '#00c8e0'], tip: 'Three rings of sound, each one bigger.' },
  { id: 'beanie', name: 'BEANIE', head: 'beanie', color: '#ff4081', accent: '#00e5ff', weight: 1, speed: 1.03, pow: 0.97, jump: 1.06, metal: ['#ffc1d6', '#d65f84', '#5c1f37'],
    move: 'rain', l1: 'POM-POM', l2: 'PANIC!!', bg: ['#7a0f3c', '#ff6fa3'], tip: 'Makes it rain giant pom-poms.' },
  { id: 'cube', name: 'CUBE', head: 'cube', color: '#00e676', accent: '#ffd740', weight: 1.25, speed: 0.88, pow: 1.14, jump: 0.94, metal: ['#a5c97a', '#56783c', '#1f2e16'],
    move: 'spikes', l1: 'CRYSTAL', l2: 'CRUNCH!!', bg: ['#06452a', '#28d98a'], tip: 'Slow and heavy. Hits like a truck.' },
  { id: 'visor', name: 'VISOR', head: 'visor', color: '#ffd740', accent: '#ff4081', weight: 1.04, speed: 1.06, pow: 1, jump: 1, metal: ['#ffe58a', '#d6a21c', '#5a4108'],
    move: 'orbital', l1: 'SKY LASER', l2: 'SURPRISE!!', bg: ['#6b1238', '#ffb52e'], tip: 'Calls a laser down from space.' }
];
const byId = id => FIGHTERS.find(f => f.id === id);

// ---- draw one fighter. f.x / f.y = the point between its feet ----
const SCALE = 1.18;
function drawFighter(f, t) {
  if (f.c.mine) { Mine.draw(f, t); return; }   // one you made yourself: see mine.js
  const c = f.c, s = SCALE * f.size, flash = f.flash > 0;
  const M = { light: c.metal[0], base: c.metal[1], dark: c.metal[2] };
  if (flash) M.flat = '#ffffff';
  window.__metal = M; window.__sawOn = false; window.__clampBolts = 0; window.__legFlame = false;
  const air = !f.ground, stun = f.stun > 0, run = f.ground && !stun ? Math.min(1, Math.abs(f.vx) / 6) : 0, a = f.atk, k = a ? a.t : 0;
  // --- pose: angles for shoulders / elbows / hips / knees. negative = forward ---
  const wc = Math.sin(f.walk) * run; let bob = run ? -Math.abs(Math.cos(f.walk)) * 4 : air ? 0 : Math.sin(t * 0.09 + f.slot) * 1.3;
  let lean = run * 0.2, sF = -0.5 + wc * 0.9, eF = -1.1, sB = -0.35 - wc * 0.9, eB = -1.1, h1 = -wc * 0.85, k1 = Math.max(0.1, wc * 1.1), h2 = wc * 0.85, k2 = Math.max(0.1, -wc * 1.1), spin = 0, drop = 0;
  if (air) { h1 = -0.75; k1 = 1.25; h2 = 0.25; k2 = 0.75; sF = f.vy > 0 ? -2.3 : -1.1; sB = f.vy > 0 ? 2.2 : 0.7; eF = -0.4; eB = -0.4; }
  if (f.crouch && !air && !a) { drop = 11; h1 = -1.15; k1 = 2.1; h2 = -0.9; k2 = 1.85; lean = 0.25; }
  if (f.ledge > 0) { sF = -2.9; sB = -2.7; eF = eB = -0.1; h1 = 0.1; k1 = 0.4; h2 = -0.2; k2 = 0.5; }
  if (a) {
    const st = a.d.st, p = k < st ? -(1 - Math.abs(k / st - 0.6)) : k < st + a.d.act ? 1 : Math.max(0, 1 - (k - st - a.d.act) / 9), out = Math.max(0, p), wind = Math.max(0, -p);
    if (a.k === 'jab') { const o = a.alt; if (o) { sB = lerp(0.6, -1.57, out); eB = lerp(-1.8, 0, out); } else { sF = lerp(0.6, -1.57, out); eF = lerp(-1.8, 0, out); } lean = 0.15 * out; }
    else if (a.k === 'side') { sF = lerp(0.9 + wind * 0.8, -1.75, out); eF = lerp(-1.6, 0, out); sB = lerp(-1, 0.9, out); lean = lerp(-0.35 * wind, 0.42, out); h1 = -0.6 * out; k1 = 0.5; h2 = 0.7 * out; }
    else if (a.k === 'up' || a.k === 'rise') { sF = lerp(-0.2, -3.05, out); eF = lerp(-1.6, 0, out); sB = lerp(-0.4, -2.8, out); lean = -0.12 * out; if (a.k === 'rise') spin = k * 0.33; }
    else if (a.k === 'down') { drop = 13; lean = -0.45; h1 = -1.05; k1 = 2.1; h2 = lerp(-0.4, -1.5, out); k2 = lerp(1.6, 0, out); sB = 0.9; }
    else if (a.k === 'nair') { spin = k * 0.62; h1 = -1; k1 = 1.6; h2 = -0.6; k2 = 1.4; sF = -1.6; sB = 1.6; }
    else if (a.k === 'fair') { h2 = lerp(0.7, -1.62, out); k2 = lerp(1.6, 0, out); h1 = 0.4; k1 = 1.2; lean = -0.3 * out; }
    else if (a.k === 'combo') { sF = lerp(0.9, -1.6, out); sB = lerp(0.7, -1.5, out); eF = lerp(-1.7, 0, out); eB = lerp(-1.7, 0, out); lean = lerp(-0.25 * wind, 0.4, out); h1 = -0.5 * out; k1 = 0.4; h2 = 0.6 * out; }
    else if (a.k === 'dash') { lean = 0.65; sF = -0.9; eF = -1.7; sB = 0.9; eB = -0.7; h1 = -0.8; k1 = 0.8; h2 = 0.9; k2 = 0.3; }
    else if (a.k === 'kick') { h2 = lerp(0.6, -1.3, out); k2 = lerp(1.7, 0, out); h1 = 0.05; k1 = 0.15; lean = -0.18 * out; sB = 0.7; }
    else if (a.k === 'round') { h2 = lerp(1 + wind * 0.3, -1.8, out); k2 = lerp(1.4, 0, out); h1 = 0.12; k1 = 0.15; lean = lerp(0.3 * wind, -0.5, out); sF = 0.7; eF = -0.5; sB = 1.3; }
    else if (a.k === 'flip') { spin = -Math.min(1, k / 22) * 6.283; h1 = -1.1; k1 = 0.5; h2 = -1.55; k2 = 0; sF = -2.2; sB = 2; }
    else if (a.k === 'slide') { drop = 22; lean = -0.75; h2 = -1.5; k2 = 0; h1 = -1; k1 = 2; sB = 1.5; eB = -0.2; sF = -0.6; }
    else if (a.k === 'spin') { const q = Math.sin(k * 0.85); h2 = -1.5 * q; h1 = 1.5 * q; k1 = k2 = 0.05; sF = 1.4 * q; sB = -1.4 * q; }
    else if (a.k === 'fly') { h2 = lerp(0.3, -1.42, out); k2 = lerp(1.6, 0, out); h1 = -0.5; k1 = 2; lean = -0.35 * out; sF = -0.8; sB = 1.7; eB = -0.2; }
    else if (a.k === 'stomp') { h1 = lerp(-1.5, 0.08, out); k1 = lerp(2.1, 0, out); h2 = lerp(-1.5, -0.08, out); k2 = lerp(2.1, 0, out); sF = -2.2; sB = 2.2; eF = eB = -0.7; }
    else if (a.k === 'dair') { h1 = lerp(-1.5, 0.05, out); k1 = lerp(2, 0, out); h2 = lerp(-1.5, -0.05, out); k2 = lerp(2, 0, out); sF = -2.6; sB = 2.6; }
  }
  if (f.blk > 0 && !stun && !air) { drop = 6; lean = 0.12; sF = -1.5; eF = -1.15; sB = -1.35; eB = -1.35; h1 = -0.65; k1 = 1.05; h2 = 0.35; k2 = 0.6; bob = 0; }
  if (stun) { lean = -0.5; sF = -1.9 + Math.sin(t * 0.8) * 0.4; sB = 1.7 + Math.cos(t * 0.8) * 0.4; eF = eB = -0.2; h1 = -0.9; h2 = 0.2; k1 = 0.5; k2 = 0.9; if (f.launch) spin = -t * 0.42 * (Math.sign(f.vx) * f.face || 1) * -1; }
  if (f.dsh > 0 && !a && !stun) { const q = Math.sin(t * 1.1); lean = 0.72; bob = 0; sF = 1.5; eF = -0.3; sB = 1.75; eB = -0.3; h1 = -1.15 * q - 0.2; k1 = 0.9 + 0.6 * q; h2 = 1.15 * q - 0.2; k2 = 0.9 - 0.6 * q; }
  if (f.dodge > 0) { spin = (24 - f.dodge) * 0.27 * (Math.sign(f.vx || 1) * f.face); h1 = -1.4; k1 = 2; h2 = -1.2; k2 = 2; }
  if (f.pow) {
    const m = f.pow.as || c.move, pt = f.pow.t;
    if (m === 'rush') { lean = 0.6; sF = -1.6 + Math.sin(pt * 1.4) * 0.8; sB = -1.6 + Math.cos(pt * 1.4) * 0.8; eF = eB = 0; }
    else if (m === 'slam' && f.vy > 0) { h1 = -0.1; h2 = 0.1; k1 = k2 = 0; sF = -2.8; sB = 2.8; }
    else if (m === 'howl') { lean = -0.4; sF = 0.8; sB = 1.1; }
    else if (m === 'beam') { lean = 0.25; sF = 0.7; sB = 0.9; }
    else if (m === 'strings' || m === 'timeout' || m === 'spear' || m === 'ink' || m === 'lava') { const q = f.scene ? -1.95 : pt < 12 ? -2.2 : -1.62; sF = q + Math.sin(pt * 0.4) * 0.1; eF = -0.15; sB = f.scene ? 2.2 : 0.9; eB = f.scene ? 0.5 : -0.9; lean = f.scene ? -0.08 : pt < 12 ? -0.25 : 0.2; }
    else { sF = -2.05 + Math.sin(pt * 0.4) * 0.15; sB = 2.3; eF = -0.4; eB = 0.5; }
  }
  if (f.ride && !stun) { h1 = -1.25; k1 = 1.35; h2 = -1; k2 = 1.2; bob = Math.abs(f.vx) > 1 ? Math.sin(t * 0.45) * 2 : 0; if (!a) { lean = 0.12; sB = -0.9; eB = -0.6; } }
  let hop = 0; if (f.win) { sF = -2.05 + Math.sin(t * 0.25) * 0.25; sB = 2.35 + Math.sin(t * 0.25) * 0.25; eF = -0.5; eB = 0.5; bob = 0; hop = -Math.abs(Math.sin(t * 0.13)) * 8; }

  const q9 = typeof AIR !== 'undefined' ? AIR.pose(f, t) : null; if (q9) {   // flying and falling: see air.js
    const w = q9.w, D = 0.01745, z = (v, d) => lerp(v, d * D, w); lean = z(lean, q9.t); sF = z(sF, -q9.a1); eF = z(eF, -q9.a2); sB = z(sB, -q9.b1); eB = z(eB, -q9.b2); h1 = z(h1, -q9.l1); k1 = z(k1, q9.k1); h2 = z(h2, -q9.m1); k2 = z(k2, q9.k2); spin = lerp(spin, q9.r, Math.min(1, w * 1.2)); bob *= 1 - w; drop *= 1 - w;
  }
  ctx.save(); ctx.translate(f.x, f.y + hop - (f.ride ? 30 : 0)); ctx.scale(f.face * s, s); ctx.lineJoin = 'round';
  if (f.inv > 0 && !f.dodge && !f.pow && Math.floor(t / 4) % 2) ctx.globalAlpha = 0.5;
  if (spin) { ctx.translate(0, -46); ctx.rotate(spin); ctx.translate(0, 46); }
  const v = { speed: Math.abs(f.vx) * 1.3, air, airF: a || f.pow ? 40 : 0, a: stun ? 2 : 0, gas: run > 0.5 };
  if (c.cape) { ctx.save(); ctx.translate(0, bob + drop); drawCape([-5, -64], v, t, 0); ctx.restore(); }
  ctx.translate(0, drop + bob * 0.4);
  if (c.hero) { heroBack(c, f, v, t, lean); }
  limb(c, -6, -64 + bob * 0.6, sB + lean * 0.4, eB, 0, 13, 12, 8.5, null, c.color, false, null, t * 16);
  ctx.save(); ctx.translate(0, -bob * 0.4);
  limb(c, -4, -34, h1, k1, -k1 * 0.4 * (run ? 0.6 : 1) - h1 * 0.3, 16, 13, 10.5, null, c.color, true, null, t * 16, null);
  limb(c, 5, -34, h2, k2, -k2 * 0.4 * (run ? 0.6 : 1) - h2 * 0.3, 16, 13, 10.5, null, c.color, true, null, t * 16, null);
  ctx.restore();
  // --- chest ---
  ctx.translate(0, -34 + bob * 0.6); ctx.rotate(lean);
  if (c.hero) heroChest(c, f, t); else {
  metalPoly([[-13, 1], [-18, -27], [-12, -35], [12, -35], [18, -27], [13, 1]], M);
  ctx.fillStyle = '#1b1f26'; ctx.fillRect(-10, -9, 20, 8);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = M.flat || '#5b6675'; ctx.fillRect(-9, -8 + i * 2.6, 18, 1.4); }
  rivet(-13, -28, M); rivet(13, -28, M);
  const full = f.meter >= 100, glow = flash ? '#fff' : full && Math.floor(t / 6) % 2 ? '#ffffff' : c.color;
  ctx.fillStyle = '#14171d'; ctx.beginPath(); ctx.arc(2, -20, 6.4, 0, 7); ctx.fill();
  ctx.fillStyle = glow; ctx.beginPath(); ctx.moveTo(2, -20); ctx.arc(2, -20, 4.8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.06, f.meter / 100)); ctx.closePath(); ctx.fill();   // the chest core is a power gauge
  if (c.cape) { ctx.fillStyle = c.accent; for (const q of [-10, -4, 4, 10]) { ctx.beginPath(); ctx.moveTo(q - 3, -33); ctx.lineTo(q, -40); ctx.lineTo(q + 3, -33); ctx.fill(); } }
  }
  // damage you can see: scratches, then sparks and smoke
  if (f.pct > 50 && !flash) { ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-11, -28); ctx.lineTo(-5, -22); ctx.moveTo(8, -13); ctx.lineTo(13, -18); ctx.stroke(); }
  ctx.fillStyle = ({ marionette: '#dcb184', moonfeather: '#e0d0ea', truce: '#8a5433', ruckus: '#955a35', powderkeg: '#dfa274', amelia: '#7a6650', tommy: '#949ba3', buddy: '#90c3f2' })[c.hero] || '#1b1f26'; ctx.fillRect(-3.5, -40, 7, 6);
  ctx.save(); ctx.translate(1, -51); ctx.rotate(-lean * 0.7); ctx.scale(1.42, 1.42); drawHead(c, v, t); ctx.restore();
  limb(c, 5, -29, sF - lean * 0.6, eF, 0, 14, 13, 9.5, null, c.accent, false, null, t * 16, null, { front: true, hit: a && k >= a.d.st && k <= a.d.st + a.d.act + 4, lean });
  ctx.restore();
}

// a head on its own (menus, HUD, cut-ins)
function drawFace(c, x, y, s, t, hype) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); drawHead(c, { speed: 1, air: !!hype, airF: hype ? 40 : 0, a: 0 }, t); ctx.restore();
}
