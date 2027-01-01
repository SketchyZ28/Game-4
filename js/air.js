// =========================================================
// AIR.JS - flying, falling and everything in between. One set of air physics and one set of air poses, for any land to use.
//   AIR.fly(f, wx, wy)   one frame of flight for fighter f in wind (wx, wy). Wind going up is a negative wy
//   AIR.set(f, 'hover')  which pose to fly in this frame. AIR.P has them all
// The physics is the real thing: drag grows with FRONTAL AREA and with the SQUARE of the speed of the air going past. Falling speed settles where drag equals weight (terminal velocity).
//   spread out (UP) = more area = slower      head first (DOWN) = less area = faster      forcefield (hold BLOCK) = a sail
//   PUNCH = rocket forward      KICK = a flip that pops you up
// =========================================================
const AIR = {
  U0: 30, K: TUNE.gravity / 900,   // in 30 of wind an ordinary belly-down body hangs still
  AREA: { hover: 1, spread: 1.4, dive: 0.52, tuck: 0.62, super: 0.8, star: 1.2 },
  // body angle r (1.57 is flat on your front), then the joints in degrees: a/b arms, l/m legs, second number is the elbow or knee
  P: {
    hover: { r: 1.38, t: -8, n: -28, a1: 96, a2: 46, b1: -96, b2: -50, l1: -8, k1: 62, m1: 16, k2: 48 },
    spread: { r: 1.5, t: -12, n: -34, a1: 112, a2: 4, b1: -112, b2: 4, l1: -34, k1: 14, m1: 34, k2: 12 },
    dive: { r: 2.6, t: 2, n: -6, a1: -24, a2: 8, b1: -38, b2: 8, l1: 3, k1: 4, m1: -5, k2: 6 },
    super: { r: 1.5, t: 0, n: -30, a1: 142, a2: 0, b1: -28, b2: 30, l1: 2, k1: 4, m1: -6, k2: 10 },
    tuck: { r: 0, t: 34, n: 14, l1: 96, k1: 124, m1: 84, k2: 118, a1: 70, a2: 104, b1: 62, b2: 104 },
    star: { r: 0, t: 0, n: -6, a1: 120, a2: 4, b1: -118, b2: 4, l1: 38, k1: 4, m1: -38, k2: 6 },
    chute: { r: 0, t: 0, n: -6, a1: 132, a2: 22, b1: -146, b2: -20, l1: 12, k1: 24, m1: -6, k2: 30 },
    flare: { r: -0.35, t: -8, n: 8, a1: 64, a2: 30, b1: 50, b2: 34, l1: 62, k1: 22, m1: 46, k2: 16 }
  },
  KEYS: ['r', 't', 'n', 'a1', 'a2', 'b1', 'b2', 'l1', 'k1', 'm1', 'k2'], MODES: ['', 'hover', 'spread', 'dive', 'super', 'tuck', 'star', 'chute', 'flare', 'tumble', 'flip'],
  set(f, m) { f.am = m; f.amT = G.t; },
  bub: f => !!(f.lastIn && (f.lastIn.hold || f.lastIn.blk) && !f.cpu),
  fly(f, wx, wy, o = {}) {
    if (!f.av || G.t - (f.avT || 0) > 2) f.av = [f.vx, f.vy]; f.avT = G.t; const i = f.cpu ? { x: o.cx || 0, y: o.cy || 0 } : f.lastIn || { x: 0, y: 0 }, v = f.av, b = f.buf || {}, g = TUNE.gravity; f.bubA = AIR.bub(f) && !f.trk; if (f.trk && --f.trk.n <= 0) f.trk = null;
    if (!f.cpu && !f.trk && !(f.trc > G.t) && !(f.stun > 0) && !o.calm) {   // tricks: the same buttons as on the ground
      if (b.atk > 6) { f.trk = { k: 'super', n: 24 }; f.trc = G.t + 44; v[0] += f.face * 9; v[1] *= 0.5; Sound.swing(); Game.pop(f.x, f.y - 120, 'ROCKET PUNCH!', f.c.color); }
      else if (b.kick > 6) { f.trk = { k: 'flip', n: 28 }; f.trc = G.t + 50; v[1] = Math.min(v[1], 0) - 8.5; Sound.jump(); Game.pop(f.x, f.y - 120, 'FLIP!', f.c.color); }
    }
    const m = f.trk ? f.trk.k : f.stun > 0 ? 'tumble' : i.y < -0.4 ? 'spread' : i.y > 0.4 ? 'dive' : 'hover', A = (f.bubA ? 2.1 : AIR.AREA[m] || 1) * (f.c.id === 'nutt' ? 1.15 : 1), rx = wx - v[0], ry = wy - v[1], sp = Math.hypot(rx, ry);
    v[0] += AIR.K * A * sp * rx * (o.side || 0.55) + i.x * 0.5; v[1] += g + AIR.K * A * sp * ry; v[0] = clamp(v[0], -26, 26); v[1] = clamp(v[1], -24, 24); if (Math.abs(i.x) > 0.3 && !f.trk) f.face = Math.sign(i.x);
    Object.assign(f, { vx: v[0], vy: v[1] - g * G.st.grav, ground: null, atk: null, dodge: 0, blk: 0, airDodge: 0, jumps: 0, rise: 0, ride: false, coy: 0 }); if (!o.keep) AIR.set(f, o.mode && !f.trk ? o.mode : m); return m;
  },
  // what to draw: the pose a land asked for, or your own when you fall a long way
  mode(f) {
    if (f.am && G.t - f.amT < 3) return f.am; if (f.scene || !(f.slot >= 0) || f.ground || f.stun > 0 || f.pow || f.atk || f.dodge > 0 || f.ride || f.ledge > 0 || f.clm || f.jet || f.win || G.mode !== 'fight') { f.ft9 = 0; return ''; }
    f.ft9 = f.vy > 7 ? (f.ft9 || 0) + 1 : 0; return f.ft9 > 4 && f.iy > 0.5 && !f.cpu ? 'dive' : f.ft9 > 26 ? 'hover' : '';
  },
  pose(f, t) {   // eases every joint toward the pose, so nobody snaps from one to the next
    const m = AIR.mode(f); let q = f.a9; if (!m && !(q && q.w > 0.04)) { f.a9 = null; return null; } if (!q) q = f.a9 = { w: 0, tk: t - 1, ...AIR.P.hover, r: 0 }; if (q.tk === t) return q; const dt = Math.min(3, Math.max(1, t - q.tk)); q.tk = t; q.w = lerp(q.w, m ? 1 : 0, 1 - Math.pow(0.78, dt)); if (!m) { q.r = lerp(q.r, Math.round(q.r / 6.283) * 6.283, 0.25); return q; }
    const s = m === 'tumble' || m === 'flip' ? AIR.P[m === 'flip' ? 'tuck' : 'star'] : AIR.P[m] || AIR.P.hover, e = 1 - Math.pow(0.8, dt); for (const k of AIR.KEYS) if (k !== 'r') q[k] = lerp(q[k], s[k], e);
    if (m === 'tumble') { q.r += 0.19 * dt; for (const [k, p] of [['a1', 0], ['b1', 2], ['l1', 1], ['m1', 3]]) q[k] += Math.sin(t * 0.55 + p) * 17; } else if (m === 'flip') q.r -= 0.27 * dt; else { const lean = (m === 'chute' ? 0.1 : 0.035) * clamp(f.vx * f.face, -9, 9) + Math.sin(t * 0.11 + (f.slot || 0)) * 0.05, to = s.r + lean, r = q.r - Math.round((q.r - to) / 6.283) * 6.283; q.r = lerp(r, to, e); if (m === 'hover' || m === 'spread') { q.a1 += Math.sin(t * 0.5) * 1.6; q.l1 += Math.sin(t * 0.43) * 1.6; } } return q;
  },
  // a bubble round somebody using their forcefield as a sail
  sail(f, t) { const r = 62 * (f.size || 1) + Math.sin(t * 0.4) * 3, y = f.y - 46 * (f.size || 1), c = f.c.color; glow(f.x, y, r * 1.4, 'rgba(140,220,255,.5)'); dot(f.x, y, r, 'rgba(160,230,255,.2)', 5, '#8fe0ff'); ctx.beginPath(); ctx.arc(f.x, y, r - 9, 0.5, 2.6); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 6; ctx.stroke(); for (const s of [-1, 1]) stroke([[f.x + s * r * 0.9, y + 8], [f.x + s * (r + 12), y - 26 - (t * 3) % 30]], 'rgba(255,255,255,.6)', 4); },
  pack: () => G.f.filter(f => f.am && G.t - f.amT < 3 || f.bubA).map(f => [f.slot, Math.max(0, AIR.MODES.indexOf(f.am && G.t - f.amT < 3 ? f.am : '')), f.bubA ? 1 : 0]),
  unpack(a) { for (const f of G.f) { const q = (a || []).find(q => q[0] === f.slot); f.bubA = !!(q && q[2]); if (q && q[1]) AIR.set(f, AIR.MODES[q[1]]); else f.am = ''; } }
};
const poseAir = Mine.pose;
Mine.pose = (f, ch, t) => { const q = AIR.pose(f, t), b = poseAir(f, ch, t); if (!q || q.w < 0.3) return b; const p = { ...Kit.P0 }; for (const k of AIR.KEYS) if (k !== 'r') p[k] = q[k]; p.f = ['flip', 'super', 'star'].includes(f.am) || f.am === 'tumble' ? 'shout' : 'happy'; if (p.w !== undefined) p.w = 60; return { a: { d: 900, wind: Math.min(0.9, Math.abs(f.vy) / 9 + 0.3), trail: 'none' }, u: (t * 0.02) % 1, p, spin: q.r * Math.min(1, q.w * 1.2) }; };
const stepAir = Story.step; Story.step = () => { stepAir(); if (S) for (const f of G.f) if (f.bubA && G.t - (f.avT || 0) > 1) f.bubA = false; };
