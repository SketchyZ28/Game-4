// =========================================================
// ART.JS - shared art carried over from the other two games:
//   * robot limbs, plates, servos and hydraulics  (Spare Parts Smash, world-and-art.js)
//   * the eight riders' heads and the Maniac's cape (Throttle Bots, riders.js)
// New artwork from the kids goes in drawHead().
// =========================================================
const OUTLINE = 'rgba(8,6,12,0.9)';
function metalGrad(x0, x1, M) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, M.light); g.addColorStop(0.45, M.base); g.addColorStop(1, M.dark);
  return g;
}
function metalPoly(pts, M, lightFrom) {
  ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath();
  const xs = pts.map(p => p[0]);
  ctx.fillStyle = M.flat || metalGrad(Math.min(...xs), Math.max(...xs), M); ctx.fill();
  ctx.strokeStyle = OUTLINE; ctx.lineWidth = 1.3; ctx.stroke();
}
function rivet(x, y, M) { ctx.fillStyle = M.light; ctx.beginPath(); ctx.arc(x, y, 1.1, 0, Math.PI * 2); ctx.fill(); }
function ballJoint(r, M) {
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r);
  g.addColorStop(0, M.flat || '#eceff1'); g.addColorStop(0.5, M.flat || '#78838f'); g.addColorStop(1, M.flat || '#1e232b');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = OUTLINE; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#14171d'; ctx.beginPath(); ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2); ctx.fill();
}

// bolted coupling flange: where a limb mounts (lit bolts = clamping animation)
function socketFlange(r, M, litBolts = 0) {
  ctx.fillStyle = M.flat || '#3b4450'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = OUTLINE; ctx.lineWidth = 1; ctx.stroke();
  for (let k = 0; k < 6; k++) {
    const a = k / 6 * Math.PI * 2;
    ctx.fillStyle = k < litBolts ? '#fff59d' : (M.flat || '#aab4c0');
    ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72, 1.1, 0, Math.PI * 2); ctx.fill();
  }
}
// empty socket with torn wire bundle (after a limb gets ripped off)
function tornSocket(r, time, dir = 1) {
  ctx.fillStyle = '#0b0d11'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5d6670'; ctx.lineWidth = 1.5; ctx.stroke();
  const sway = Math.sin(time * 0.006) * 1.5;
  [['#ff1744', -2, 9], ['#ffd740', 0, 12], ['#2979ff', 2, 8]].forEach(([col, ox, len]) => {
    ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(ox, 0);
    ctx.quadraticCurveTo(ox + dir * 3 + sway, len * 0.6, ox + dir * 1 + sway * 1.5, len); ctx.stroke();
    ctx.fillStyle = '#e0e0e0'; ctx.fillRect(ox + dir * 1 + sway * 1.5 - 0.6, len - 0.6, 1.4, 1.4);
  });
  if (Math.floor(time / 90) % 5 === 0) { ctx.fillStyle = '#fff59d'; ctx.beginPath(); ctx.arc(1, 10, 2.2, 0, Math.PI * 2); ctx.fill(); }
}

function servoDisc(r, ang, M) {
  ballJoint(r, M);
  ctx.save(); ctx.rotate(ang);
  ctx.strokeStyle = M.flat || 'rgba(230,235,240,0.75)'; ctx.lineWidth = 1.1;
  for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.35, Math.sin(a) * r * 0.35); ctx.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85); ctx.stroke(); }
  ctx.restore();
}
// telescoping hydraulic cylinder from a to b: barrel stays put, chrome rod slides
function hydraulic(ax, ay, bx, by, barrelLen, M) {
  const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx);
  ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang);
  const bl = Math.min(barrelLen, len - 2);
  ctx.fillStyle = M.flat || '#e3e8ec'; ctx.fillRect(bl - 1, -1, len - bl + 1, 2);               // chrome rod
  ctx.fillStyle = M.flat || 'rgba(255,255,255,0.9)'; ctx.fillRect(bl, -1, len - bl, 0.6);
  const g = ctx.createLinearGradient(0, -2.4, 0, 2.4); g.addColorStop(0, '#78838f'); g.addColorStop(0.5, '#3b4450'); g.addColorStop(1, '#161a20');
  ctx.fillStyle = M.flat || g; ctx.fillRect(0, -2.4, bl, 4.8);                                     // barrel
  ctx.strokeStyle = OUTLINE; ctx.lineWidth = 0.8; ctx.strokeRect(0, -2.4, bl, 4.8);
  ctx.fillStyle = M.flat || '#ff9100'; ctx.fillRect(bl - 2, -2.4, 1.2, 4.8);                       // seal ring
  ctx.restore();
  ctx.fillStyle = M.flat || '#9aa4b0';
  [[ax, ay], [bx, by]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 1.7, 0, Math.PI * 2); ctx.fill(); });
}

function drawLimb(x, y, upperAngle, bendAngle, wristAngle, upperLen, lowerLen, width, fill, stroke, isLeg, armId, time, legId) {
  const M = window.__metal || { light: '#b0bccb', base: '#6b7686', dark: '#2b313c' };
  const neon = stroke || '#00e5ff';
  ctx.save(); ctx.translate(x, y); ctx.rotate(upperAngle);

  // upper: steel strut
  const uw = width * 0.78;
  metalPoly([[-uw / 2, 0], [uw / 2, 0], [uw * 0.42, upperLen], [-uw * 0.42, upperLen]], M);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-uw * 0.4, upperLen * 0.5, uw * 0.8, 1.2);

  ctx.save();
  ctx.translate(0, upperLen); ctx.rotate(bendAngle);
  const lowerW = isLeg && legId === 'heavyTreads' ? width + 2 : width - 1.5;
  // lower: armored plate (shin / forearm)
  const lw0 = lowerW * 0.95, lw1 = lowerW * (isLeg ? 1.12 : 1.05);
  metalPoly([[-lw0 / 2, 0], [lw0 / 2, 0], [lw1 / 2, lowerLen], [-lw1 / 2, lowerLen]], M);
  rivet(-lw0 * 0.25, 3, M); rivet(lw0 * 0.25, 3, M);
  // thin neon energy line - the only neon on the limb
  if (!M.flat) { ctx.fillStyle = neon; ctx.globalAlpha = 0.85; ctx.fillRect(lw0 * 0.18, 4, 1.4, lowerLen - 8); ctx.globalAlpha = 1; }
  // knee / elbow servo (spokes turn with the joint)
  servoDisc(width * (isLeg ? 0.44 : 0.38), -bendAngle * 1.5, M);

  ctx.translate(0, lowerLen); ctx.rotate(wristAngle || 0);
  if (isLeg) {
    if (legId === 'jetBoots') {
      metalPoly([[-lowerW / 2 - 3, -4], [lowerW / 2 + 5, -4], [lowerW / 2 + 6, 4], [-lowerW / 2 - 3, 4]], M);
      ctx.fillStyle = '#ff9100'; ctx.fillRect(-lowerW / 2 - 3, -4, lowerW + 8, 1.5);
      ctx.fillStyle = '#263238'; ctx.fillRect(-4, 4, 8, 4);
      ctx.fillStyle = '#ff9100'; ctx.globalAlpha = 0.6; ctx.fillRect(-3, 7, 6, 1.5); ctx.globalAlpha = 1;
      if (window.__legFlame) {
        const len = 10 + Math.random() * 12;
        const g = ctx.createLinearGradient(0, 8, 0, 8 + len);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#ffd740'); g.addColorStop(1, 'rgba(255,23,68,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-4, 8); ctx.lineTo(4, 8); ctx.lineTo(0, 8 + len); ctx.closePath(); ctx.fill();
      }
    } else if (legId === 'rollerSkates') {
      metalPoly([[-lowerW / 2 - 2, -3], [lowerW / 2 + 6, -3], [lowerW / 2 + 6, 3], [-lowerW / 2 - 2, 3]], { light: '#ff80ab', base: '#e91e63', dark: '#880e4f', flat: M.flat });
      const spin = (time || 0) * 0.03;
      [-3, 6].forEach(wx => {
        ctx.fillStyle = '#ffd740'; ctx.beginPath(); ctx.arc(wx, 6, 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#7a4a00'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(wx + Math.cos(spin) * 3, 6 + Math.sin(spin) * 3); ctx.lineTo(wx - Math.cos(spin) * 3, 6 - Math.sin(spin) * 3); ctx.stroke();
      });
    } else if (legId === 'iceSkates') {
      metalPoly([[-lowerW / 2 - 2, -3], [lowerW / 2 + 5, -3], [lowerW / 2 + 5, 3], [-lowerW / 2 - 2, 3]], { light: '#ffffff', base: '#cfd8dc', dark: '#78909c', flat: M.flat });
      ctx.fillStyle = '#90a4ae'; ctx.fillRect(-2, 3, 2, 4); ctx.fillRect(6, 3, 2, 4);
      ctx.strokeStyle = '#e1f5fe'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-6, 8); ctx.lineTo(12, 8); ctx.quadraticCurveTo(15, 8, 14, 5); ctx.stroke();
    } else if (legId === 'heavyTreads') {
      ctx.fillStyle = '#1c1f24'; ctx.beginPath(); ctx.moveTo(-lowerW / 2 - 4, -3); ctx.lineTo(lowerW / 2 + 8, -3); ctx.lineTo(lowerW / 2 + 10, 3); ctx.lineTo(lowerW / 2 + 6, 7); ctx.lineTo(-lowerW / 2 - 4, 7); ctx.closePath(); ctx.fill();
      for (let k = 0; k < 3; k++) { ctx.fillStyle = '#5d6670'; ctx.beginPath(); ctx.arc(-lowerW / 2 + k * 6, 2, 2.2, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#ffd740'; ctx.fillRect(-lowerW / 2 - 4, -4, lowerW + 12, 1.5);
    } else if (legId === 'mechWalkers') {
      ctx.strokeStyle = M.flat || '#37474f'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(11, 4); ctx.moveTo(0, 0); ctx.lineTo(4, 6); ctx.moveTo(0, 0); ctx.lineTo(-6, 3); ctx.stroke(); ctx.lineCap = 'butt';
    } else if (legId === 'zoomies') {
      ctx.fillStyle = M.flat || M.base; ctx.beginPath(); ctx.ellipse(3, 1, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = OUTLINE; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#ff80ab'; [0, 4, 8].forEach(tx => { ctx.beginPath(); ctx.arc(tx, 4, 1.5, 0, Math.PI * 2); ctx.fill(); });
    } else if (legId === 'hover') {
      metalPoly([[-lowerW / 2 - 3, -3], [lowerW / 2 + 4, -3], [lowerW / 2 + 2, 3], [-lowerW / 2 - 1, 3]], M);
      const hg = ctx.createRadialGradient(0, 7, 1, 0, 7, 10); hg.addColorStop(0, neon); hg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hg; ctx.globalAlpha = 0.7 + Math.sin((time || 0) * 0.02) * 0.2; ctx.fillRect(-10, 2, 20, 12); ctx.globalAlpha = 1;
    } else if (legId === 'slime') {
      ctx.fillStyle = M.flat || 'rgba(0,230,118,0.85)'; ctx.beginPath(); ctx.ellipse(2, 1, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(-2, -1, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = M.flat || 'rgba(0,230,118,0.85)'; ctx.fillRect(5, 4, 2, 3 + Math.abs(Math.sin((time || 0) * 0.004)) * 3);
    } else {
      // plain cyber boot: chunky steel with a small toe light
      metalPoly([[-lowerW / 2 - 2, -3], [lowerW / 2 + 4, -3], [lowerW / 2 + 7, 3], [-lowerW / 2 - 2, 3]], M);
      ctx.fillStyle = '#14171d'; ctx.fillRect(-lowerW / 2 - 2, 3, lowerW + 9, 2);
      ctx.fillStyle = neon; ctx.fillRect(lowerW / 2 + 2, -1, 3, 2);
    }
  } else {
    if (armId === 'saw') {
      // industrial grinder: motor housing + toothed steel disc
      metalPoly([[-5, 0], [5, 0], [5, 8], [-5, 8]], M);
      const sawing = !!window.__sawOn;
      ctx.save(); ctx.translate(0, 9); ctx.rotate((time || 0) * (sawing ? 0.16 : 0.035));
      if (sawing && !M.flat) { ctx.fillStyle = 'rgba(255,215,64,0.25)'; ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = M.flat || '#b0bec5'; ctx.beginPath();
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r = k % 2 ? 8 : 11; ctx[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = OUTLINE; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#455a64'; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(0, 0, 6, -0.4, 0.6); ctx.stroke();
      ctx.restore();
    } else if (armId === 'flamethrower') {
      metalPoly([[-6, 0], [6, 0], [5, 13], [-5, 13]], { light: '#ffab91', base: '#bf360c', dark: '#4e1405', flat: M.flat });
      ctx.fillStyle = '#ffd740'; ctx.fillRect(-6, 4, 12, 2);
      metalPoly([[-3, 13], [3, 13], [4, 19], [-4, 19]], M);
      ctx.fillStyle = '#ff6d00'; ctx.globalAlpha = 0.6 + Math.random() * 0.4; ctx.beginPath(); ctx.arc(0, 20, 2, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    } else if (armId === 'laserBlaster') {
      metalPoly([[-5, 0], [5, 0], [6, 16], [-6, 16]], M);
      ctx.fillStyle = '#14171d'; ctx.fillRect(-6, 6, 12, 2); ctx.fillRect(-6, 10, 12, 2);
      ctx.fillStyle = '#00e5ff'; ctx.fillRect(-2, 16, 4, 3);
      ctx.globalAlpha = 0.5; ctx.fillRect(-3, 19, 6, 1); ctx.globalAlpha = 1;
    } else if (armId === 'novaWand') {
      metalPoly([[-2.5, 0], [2.5, 0], [2.5, 12], [-2.5, 12]], { light: '#fff59d', base: '#c6a700', dark: '#5d4b00', flat: M.flat });
      ctx.fillStyle = '#ffd740'; ctx.beginPath();
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 3 : 7; ctx[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, 16 + Math.sin(a) * r); }
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#ff8f00'; ctx.lineWidth = 1; ctx.stroke();
    } else if (armId === 'crystalBlade') {
      ctx.fillStyle = M.flat || '#5d4037'; ctx.fillRect(-2, 0, 4, 4);
      ctx.fillStyle = '#ffd740'; ctx.fillRect(-8, 3, 16, 3);
      ctx.beginPath(); ctx.moveTo(-3, 6); ctx.lineTo(3, 6); ctx.lineTo(3, 24); ctx.lineTo(0, 29); ctx.lineTo(-3, 24); ctx.closePath();
      const bg = ctx.createLinearGradient(-3, 0, 3, 0); bg.addColorStop(0, '#e1f5fe'); bg.addColorStop(0.5, '#4fc3f7'); bg.addColorStop(1, '#0277bd');
      ctx.fillStyle = M.flat || bg; ctx.fill(); ctx.strokeStyle = '#01579b'; ctx.lineWidth = 1; ctx.stroke();
    } else if (armId === 'balloonGun') {
      metalPoly([[-6, 0], [6, 0], [5, 11], [-5, 11]], M);
      ctx.fillStyle = '#ff4081'; ctx.beginPath(); ctx.arc(0, 15, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(-1.5, 13.5, 1.5, 0, Math.PI * 2); ctx.fill();
    } else {
      // steel fist
      metalPoly([[-lowerW / 2 - 1, -1], [lowerW / 2 + 1, -1], [lowerW / 2 + 2, 7], [-lowerW / 2, 7]], M);
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-lowerW / 2, 3, lowerW + 2, 1);
    }
  }
  ctx.restore();
  // hydraulic actuator spanning the knee / elbow - extends and compresses as the joint bends
  {
    const side = isLeg ? 1 : -1;
    const ax = side * width * 0.58, ay = upperLen * 0.22;
    const lx = side * width * 0.52, ly = lowerLen * 0.42;
    const cb = Math.cos(bendAngle), sb = Math.sin(bendAngle);
    const bx = lx * cb - ly * sb, by = upperLen + lx * sb + ly * cb;
    hydraulic(ax, ay, bx, by, upperLen * 0.55, M);
  }
  ctx.restore();
  // shoulder servo on top (horn turns with the arm)
  if (!isLeg) { ctx.save(); ctx.translate(x, y); socketFlange(width * 0.78, M, window.__clampBolts || 0); servoDisc(width * 0.46, upperAngle, M); ctx.restore(); }
}

// heads: the four from Spare Parts Smash. (x forward, y down, centred on the head)
// ---- the family's riders: Amelia and Tommy (the cats) and Buddy Dude (the kids' bunny) ----
// Front-facing cartoon heads, nudged forward. Ears sweep back with speed and in the air, eyes go wide when it's scary,
// whiskers sway, Buddy's ears bounce.
function drawCritterHead(kind, v, t, scared, hype) {
  const sp = Math.min(1, (v.speed || 0) / 8), back = Math.min(0.9, sp * 0.5 + (v.air ? 0.35 : 0));
  ctx.save(); ctx.translate(2, -1); ctx.scale(1.15, 1.15); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (kind === 'bunny') {
    const BL = '#1e56c8', FACE = '#93c5f3', bob = Math.sin(t * 0.35) * 0.06 * sp + (v.air ? 0 : Math.sin(t * 0.9) * 0.02);
    ctx.lineWidth = 1.6; ctx.strokeStyle = BL; ctx.fillStyle = FACE;
    [[-5.5, -1], [4.5, 1]].forEach(([ex, side], k) => {   // tall rounded ears, swept back by the wind
      ctx.save(); ctx.translate(ex, -7); ctx.rotate(-back * 0.9 - bob * (k ? 1.4 : 1));
      ctx.beginPath(); ctx.moveTo(-3.4, 2); ctx.lineTo(-3.4, -12); ctx.quadraticCurveTo(-3.4, -17, 0, -17); ctx.quadraticCurveTo(3.4, -17, 3.4, -12); ctx.lineTo(3.4, 2); ctx.fill(); ctx.stroke();
      if (k) { ctx.strokeStyle = '#4f8de0'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(0.6, -11, 1.8, 2.4, 3.6); ctx.stroke(); ctx.beginPath(); ctx.arc(-0.8, -11, 1.8, -0.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-1.4, -8.6); ctx.quadraticCurveTo(0, -9.4, 1.2, -8.4); ctx.stroke(); }   // the cross mark
      ctx.restore();
    });
    ctx.strokeStyle = BL; ctx.lineWidth = 1.6; ctx.fillStyle = FACE;
    ctx.beginPath(); ctx.moveTo(-10, 2); ctx.quadraticCurveTo(-12, -6, -5, -8.5); ctx.lineTo(5, -8.5); ctx.quadraticCurveTo(12.5, -6, 11.5, 2); ctx.quadraticCurveTo(10, 9, 0.5, 9.5); ctx.quadraticCurveTo(-9, 9, -10, 2); ctx.fill(); ctx.stroke();
    const big = scared ? 1.25 : 1;
    // every few seconds he side-eyes to the left (like in the kids' drawing), holds it, and looks back
    // glide over (~half a second), hold, glide back: the mirror image of where he normally looks
    const cyc = t % 360, gl = scared ? 0 : Math.min(1, Math.max(0, Math.min((cyc - 190) / 28, (318 - cyc) / 28)));
    const look = 1.9 - 3.8 * gl * gl * (3 - 2 * gl);
    [[-4.6, 0], [4.8, 0]].forEach(([ex, ey]) => {   // white eyes, pupils with the deep blue ring, glancing forward
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex, ey, 3.6 * big, 2.7 * big, 0, 0, 7); ctx.fill(); ctx.strokeStyle = BL; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 3.6 * big, 2.7 * big, 0, 0, 7); ctx.clip();   // the pupil tucks right into the corner of the eye
      ctx.fillStyle = '#1a1a22'; ctx.beginPath(); ctx.arc(ex + look, ey, 2.1 * big, 0, 7); ctx.fill(); ctx.strokeStyle = BL; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + look - 0.5, ey - 0.8, 0.55, 0, 7); ctx.fill();
      ctx.restore(); ctx.strokeStyle = BL; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.ellipse(ex, ey, 3.6 * big, 2.7 * big, 0, 0, 7); ctx.stroke();
    });
    ctx.strokeStyle = '#1a1a22'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-5.6, -4.4); ctx.lineTo(-4.6, -4.2); ctx.moveTo(3.8, -4.8); ctx.lineTo(4.8, -5.3); ctx.stroke();   // little brows
    ctx.strokeStyle = BL; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-1.6, 4.6); ctx.lineTo(-0.6, 4.2); ctx.moveTo(0.6, 6.6); ctx.quadraticCurveTo(2.4, 5.8, 3.4, 3.8); ctx.stroke();   // the smirk
    ctx.restore(); return;
  }
  const cat = kind === 'amelia'
    ? { fur: '#6e5c47', dark: '#3a2e22', line: '#1c1712', inner: '#c98a8a', eye: '#c3dc62', nose: '#9c6262', muzzle: '#b89a78' }
    : { fur: '#8f969d', dark: '#4f565d', line: '#1d2024', inner: '#d39a9e', eye: '#efd977', nose: '#d58a8e', muzzle: '#d9dcdf' };
  ctx.lineWidth = 1.5; ctx.strokeStyle = cat.line;
  [-1, 1].forEach(s => {   // pointed ears, swept back with speed
    ctx.save(); ctx.translate(s * 6.5, -6.5); ctx.rotate(s * 0.15 - back * 0.7);
    ctx.fillStyle = cat.fur; ctx.beginPath(); ctx.moveTo(-4, 2); ctx.lineTo(s * 1.2, -8.5); ctx.lineTo(4, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = cat.inner; ctx.beginPath(); ctx.moveTo(-2.3, 1); ctx.lineTo(s * 1, -5.6); ctx.lineTo(2.3, 1); ctx.closePath(); ctx.fill();
    ctx.restore();
  });
  ctx.fillStyle = cat.fur; ctx.beginPath();   // the face
  ctx.moveTo(-10, -3); ctx.quadraticCurveTo(-10, -9, -3, -9); ctx.lineTo(3, -9); ctx.quadraticCurveTo(10, -9, 10, -3); ctx.lineTo(11, 3); ctx.quadraticCurveTo(8, 10, 0, 10); ctx.quadraticCurveTo(-8, 10, -11, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = cat.dark; ctx.lineWidth = 1.1; for (const sx of [-2.6, 0, 2.6]) { ctx.beginPath(); ctx.moveTo(sx, -8.6); ctx.lineTo(sx * 0.8, -5.6); ctx.stroke(); }   // tabby stripes
  if (kind === 'amelia') {   // her tan nose stripe and the crooked white blaze
    ctx.fillStyle = cat.muzzle; ctx.beginPath(); ctx.moveTo(-1.4, -6); ctx.lineTo(1.4, -6); ctx.lineTo(1.8, 3); ctx.lineTo(-1.8, 3); ctx.fill();
    ctx.fillStyle = '#f2efe8'; ctx.beginPath(); ctx.moveTo(1, 4); ctx.quadraticCurveTo(7, 1, 8, 4); ctx.quadraticCurveTo(5, 7, 3, 9.6); ctx.quadraticCurveTo(0, 7, 1, 4); ctx.fill();
  } else { ctx.fillStyle = cat.muzzle; ctx.beginPath(); ctx.ellipse(-2, 5, 3.6, 2.6, 0, 0, 7); ctx.ellipse(2, 5, 3.6, 2.6, 0, 0, 7); ctx.fill(); }
  const big = kind === 'tommy' ? 1.25 : 1, wide = scared ? 1.25 : 1;
  [-4.6, 4.6].forEach(ex => {
    ctx.fillStyle = cat.eye; ctx.strokeStyle = cat.line; ctx.lineWidth = 1;
    ctx.beginPath(); kind === 'tommy' ? ctx.arc(ex, -1, 3.2 * wide, 0, 7) : ctx.ellipse(ex, -1, 3.4 * wide, 2.4 * wide, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#121214'; ctx.beginPath();
    if (kind === 'tommy') ctx.arc(ex + 0.4, -1, 2.2 * wide * (hype ? 0.8 : 1), 0, 7); else ctx.ellipse(ex + 0.3, -1, (scared ? 1.6 : 1) * 0.95, 2.2 * wide, 0, 0, 7);
    ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 1.1, -2.1, 0.75 * big, 0, 7); ctx.fill();
  });
  ctx.fillStyle = cat.nose; ctx.beginPath(); ctx.moveTo(-1.6, 2.6); ctx.lineTo(1.6, 2.6); ctx.lineTo(0, 4.4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = cat.line; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, 4.4); ctx.quadraticCurveTo(-1.2, 6, -2.4, 5.2); ctx.moveTo(0, 4.4); ctx.quadraticCurveTo(1.2, 6, 2.4, 5.2); ctx.stroke();
  const sw = Math.sin(t * 0.25) * sp * 1.4 - sp * 1.2;   // whiskers sway and stream back
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 0.6;
  for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(s * 3.5, 4.6 + k * 0.6); ctx.quadraticCurveTo(s * 8, 4 + k * 1.2 + sw * 0.4, s * 13, 3.4 + k * 2 + sw); ctx.stroke(); }
  ctx.restore();
}

// ---- MASKED MANIAC: dark helmet, teal visor, gold crown band, living blue flame hair ----
function drawManiacHead(v, t, scared, hype) {
  const sp = Math.min(1, (v.speed || 0) / 8), back = sp * 0.9 + (v.air ? 0.3 : 0);
  ctx.save(); ctx.translate(1, -1); ctx.scale(1.1, 1.1); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // aura
  const au = ctx.createRadialGradient(0, -6, 4, 0, -6, 26); au.addColorStop(0, 'rgba(90,170,255,0.35)'); au.addColorStop(1, 'rgba(90,170,255,0)');
  ctx.fillStyle = au; ctx.beginPath(); ctx.arc(0, -6, 26 + Math.sin(t * 0.2) * 2, 0, 7); ctx.fill();
  // hair of blue napalm: fat sticky gobs of fire roll up off his head, licking to a point as they burn out. Each colour is a size smaller
  // than the one before it, so it goes from deep blue at the edge to white hot at the root. It streams back with speed
  { const gobs = [], fx = -back * 1.05, fy = -(1 - back * 0.42), fl = Math.hypot(fx, fy), dx = fx / fl, dy = fy / fl;
    for (let i = 0; i < 26; i++) {
      const lane = (i * 5) % 7 - 3, u = (t * (0.016 + (i % 4) * 0.0022) + i * 0.381) % 1, L = (23 + (i % 3) * 5 - Math.abs(lane) * 2.6) * (1 + back * 0.25), sw = Math.sin(t * 0.13 + i * 2.1 + u * 5) * (0.5 + u * 3.6);
      const r = (5.6 - Math.abs(lane) * 0.42) * Math.pow(1 - u, 0.72) * Math.min(1, 0.55 + u * 3);
      gobs.push([lane * 1.75 * (1 + u * 0.25) + fx * L * u - dy * sw, -6.6 + Math.abs(lane) * 0.7 + fy * L * u + dx * sw, r, u, i]);
    }
    const layer = (k, col, most, lift) => {   // one colour: every gob is a drop, round behind and pointed where it's going
      ctx.fillStyle = col; ctx.beginPath();
      for (const [x, y, r0, u, i] of gobs) { if (u > most) continue; const r = r0 * k * (1 - u / most * (most < 1 ? 0.7 : 0)), px = x - dx * r0 * lift, py = y - dy * r0 * lift, tip = r * (1.9 + u * 1.7), b = Math.sin(t * 0.21 + i) * r * 0.5; if (r < 0.25) continue;
        ctx.moveTo(px - dy * r, py + dx * r); ctx.quadraticCurveTo(px - dy * r + dx * r * 1.1, py + dx * r + dy * r * 1.1, px + dx * tip - dy * b, py + dy * tip + dx * b); ctx.quadraticCurveTo(px + dy * r + dx * r * 1.1, py - dx * r + dy * r * 1.1, px + dy * r, py - dx * r); ctx.arc(px, py, r, Math.atan2(-dx, dy), Math.atan2(dx, -dy), true); }
      ctx.fill();
    };
    layer(1.16, '#12349c', 1, 0); layer(0.92, '#2468e4', 1, 0.1); layer(0.66, '#4fb0ff', 0.9, 0.2); layer(0.46, '#c4efff', 0.7, 0.32); layer(0.3, '#ffffff', 0.46, 0.4);
    for (let i = 0; i < 6; i++) { const u = (t * 0.02 + i * 0.29) % 1, L = 26 + (i % 3) * 7, q = Math.sin(t * 0.1 + i * 3) * (3 + u * 5) + (i - 2.5) * 1.8; ctx.fillStyle = u < 0.6 ? '#9adcff' : '#3f8cf0'; ctx.beginPath(); ctx.arc(fx * L * (0.45 + u) - dy * q, -8 + fy * L * (0.45 + u) + dx * q, 0.7 * (1 - u) + 0.15, 0, 7); ctx.fill(); }   // spat-off embers
  }
  // helmet
  const hg = ctx.createRadialGradient(-2, -4, 2, 0, 0, 12); hg.addColorStop(0, '#454a5c'); hg.addColorStop(1, '#22242e');
  ctx.fillStyle = hg; ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-9, -6); ctx.quadraticCurveTo(-10, -11, 0, -11); ctx.quadraticCurveTo(10, -11, 9.5, -5); ctx.lineTo(9.5, 4); ctx.lineTo(6, 9); ctx.lineTo(-6, 9); ctx.lineTo(-9.5, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#111'; for (const [dx, dy, rd] of [[-2.2, -7.6, 0.8], [0, -8, 0.8], [2.2, -7.6, 0.8], [-1.2, -6, 0.55], [1.2, -6, 0.55], [0, -4.8, 0.45]]) { ctx.beginPath(); ctx.arc(dx, dy, rd, 0, 7); ctx.fill(); }
  // gold wavy crown band over the top
  ctx.strokeStyle = '#f2c12e'; ctx.lineWidth = 1.6; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const a = Math.PI * (1 + k / 12), x = Math.cos(a) * 9.6, y = -3 + Math.sin(a) * 8.6 + (k % 2 ? -0.7 : 0.4); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  // a little of it sticks and burns along the rim
  for (let i = 0; i < 3; i++) { const a = Math.PI * [1.2, 1.44, 1.83][i], fx = Math.cos(a) * 9.4, fy = -3.4 + Math.sin(a) * 8.6, h = [3.4, 2.2, 2.8][i] + Math.sin(t * 0.23 + i * 1.9) * 1.5; for (const [k, c] of [[1, '#2468e4'], [0.55, '#9adcff']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(fx - 1.5 * k, fy); ctx.quadraticCurveTo(fx - 1.2 * k - back, fy - h * 0.6 * k, fx - back * 2.4 * k + Math.sin(t * 0.17 + i) * 0.7, fy - h * k * 1.5); ctx.quadraticCurveTo(fx + 1.6 * k, fy - h * 0.5 * k, fx + 1.5 * k, fy); ctx.quadraticCurveTo(fx, fy + 1.1 * k, fx - 1.5 * k, fy); ctx.fill(); } }
  // the teal visor slits (wider and brighter when it's hype or scary)
  const glow = 0.75 + 0.25 * Math.sin(t * 0.15) + (hype || scared ? 0.3 : 0);
  ctx.fillStyle = '#2ee0d0'; ctx.shadowColor = '#2ee0d0'; ctx.shadowBlur = 6 * glow;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 1.4, -3.2); ctx.lineTo(s * 6, -5.6); ctx.lineTo(s * 5.6, -1.2); ctx.lineTo(s * 3.6, -0.6); ctx.lineTo(s * 3.4, 6.4); ctx.lineTo(s * 1.6, 6.4); ctx.closePath(); ctx.fill(); }
  ctx.shadowBlur = 0; ctx.restore();
}
// his cape: off the shoulders, pointing away from the wind (in the world, so it whips round in flips), fluttering
function drawCape(sh, v, t, a) {
  const sp = Math.min(1, (v.speed || 0) / 7) + (v.air ? 0.25 : 0), wx = -(0.25 + sp * 1.2), wy = 1 - Math.min(0.85, sp * 0.7);
  const wl = Math.hypot(wx, wy), c = Math.cos(-a), s = Math.sin(-a), dx = (wx * c - wy * s) / wl, dy = (wx * s + wy * c) / wl, nx = -dy, ny = dx, L = 46;
  const P = (u, side) => { const fl = Math.sin(t * (0.25 + sp * 0.2) - u * 5 + side) * (1.5 + u * 5 * (0.4 + sp)); const wdt = (5 + u * 12) * side; return [sh[0] + dx * L * u + nx * (wdt + fl), sh[1] + dy * L * u + ny * (wdt + fl)]; };
  const g = ctx.createLinearGradient(sh[0], sh[1], sh[0] + dx * L, sh[1] + dy * L); g.addColorStop(0, '#8a46d0'); g.addColorStop(1, '#341258');
  ctx.fillStyle = g; ctx.strokeStyle = '#120a1c'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
  ctx.beginPath(); let p = P(0, -1); ctx.moveTo(p[0], p[1]);
  for (let k = 1; k <= 8; k++) { p = P(k / 8, -1); ctx.lineTo(p[0], p[1]); }
  for (let k = 0; k <= 6; k++) { const u = k / 6, a1 = P(1, -1 + u * 2), j = k % 2 ? 0 : 5; ctx.lineTo(a1[0] - dx * j, a1[1] - dy * j); }   // ragged hem
  for (let k = 8; k >= 0; k--) { p = P(k / 8, 1); ctx.lineTo(p[0], p[1]); }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,8,30,0.5)'; ctx.lineWidth = 1; for (const sd of [-0.4, 0.3]) { ctx.beginPath(); const q0 = P(0.35, sd), q1 = P(0.95, sd); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke(); }
}

function drawHead(rider, v, t) {
  const neon = rider.color, metal = '#b0bec5', edge = '#15171c';
  const scared = Math.abs(v.a) > 1.2 && v.air, hype = v.air && v.airF > 30;
  if (rider.head === 'amelia' || rider.head === 'tommy' || rider.head === 'bunny') { drawCritterHead(rider.head, v, t, scared, hype); return; }
  if (rider.head === 'maniac') { drawManiacHead(v, t, scared, hype); return; }
  if (rider.head === 'cube') {
    ctx.fillStyle = metal; ctx.fillRect(-10, -10, 20, 18); ctx.strokeStyle = edge; ctx.lineWidth = 1.6; ctx.strokeRect(-10, -10, 20, 18);
    ctx.fillStyle = '#4fc3f7'; ctx.beginPath(); ctx.moveTo(1, -6); ctx.lineTo(11, -6); ctx.lineTo(11, 1); ctx.lineTo(4, 1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#80d8ff'; ctx.beginPath(); ctx.moveTo(-3, -10); ctx.lineTo(0, -16); ctx.lineTo(3, -10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = neon; ctx.shadowColor = neon; ctx.shadowBlur = 6;
    if (scared) { ctx.beginPath(); ctx.arc(6.5, -2.5, 2.6, 0, 7); ctx.fill(); } else ctx.fillRect(4.5, hype ? -4 : -3.5, 5, hype ? 2 : 3);
    ctx.shadowBlur = 0;
    return;
  }
  rr(-10, -9, 21, 17, 5); ctx.fillStyle = metal; ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#90a4ae'; ctx.fillRect(-10, 2, 21, 3);
  if (rider.head === 'hound') {
    ctx.fillStyle = '#90a4ae'; ctx.strokeStyle = edge; ctx.lineWidth = 1.2;
    const flop = v.air ? -3 : Math.min(4, v.speed * 0.4);   // ears blow back with speed
    [[-8, -8, -11 - flop, -21, -2, -9], [0, -9, 2 - flop, -22, 8, -8]].forEach(([a, b, c, d, e, f]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.lineTo(e, f); ctx.closePath(); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = '#90a4ae'; ctx.fillRect(10, -2, 6, 6); ctx.fillStyle = edge; ctx.beginPath(); ctx.arc(15, -1, 1.4, 0, 7); ctx.fill();
  } else if (rider.head === 'beanie') {
    ctx.fillStyle = '#ff4081'; ctx.beginPath(); ctx.arc(0, -7, 11, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#ffd740'; ctx.fillRect(-11.5, -9, 23, 4);
    const bob = Math.sin(t * 0.3) * (v.speed > 1 ? 1.5 : 0.3);
    ctx.beginPath(); ctx.arc(-1 - v.speed * 0.3, -20 + bob, 4, 0, 7); ctx.fill();
  } else {
    ctx.strokeStyle = edge; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-5, -9); ctx.lineTo(-9 - v.speed * 0.5, -17); ctx.stroke();
    ctx.fillStyle = neon; ctx.beginPath(); ctx.arc(-9 - v.speed * 0.5, -17, 2, 0, 7); ctx.fill();
  }
  rr(0, -5, 10, 8, 2); ctx.fillStyle = '#0b1a22'; ctx.fill();
  ctx.fillStyle = neon; ctx.shadowColor = neon; ctx.shadowBlur = 6;
  if (scared) { ctx.beginPath(); ctx.arc(5.5, -1, 3.2, 0, 7); ctx.fill(); ctx.fillStyle = '#0b1a22'; ctx.beginPath(); ctx.arc(5.5, -1, 1.2, 0, 7); ctx.fill(); }
  else if (hype) { ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(5.5, -4); ctx.lineTo(9, 0); ctx.lineWidth = 2; ctx.strokeStyle = neon; ctx.stroke(); }
  else if (v.gas) { rr(2.5, -2.5, 6, 2.8, 1); ctx.fill(); }
  else { rr(2.5, -3.5, 6, 4.2, 1.5); ctx.fill(); }
  ctx.shadowBlur = 0;
  servo(-5, 0, 2.6);
}
