// =========================================================
// CONTROLS.JS - everybody can set up the controls their own way: move and resize the touch buttons,
// change keys, change controller buttons. Saved on each device by itself.
// =========================================================
const Ctl = {
  ACTS: [['l', 'Left'], ['r', 'Right'], ['u', 'Up'], ['d', 'Down'], ['jump', 'Jump'], ['atk', 'Hit'], ['kick', 'Kick'], ['dodge', 'Dodge / block'], ['block', 'Block only'], ['pow', 'Power']],
  KEYS0: { KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', Space: 'jump', KeyJ: 'atk', KeyF: 'atk', KeyZ: 'atk', KeyI: 'kick', KeyH: 'kick', KeyV: 'kick', KeyK: 'dodge', KeyG: 'dodge', KeyX: 'dodge', KeyB: 'block', KeyL: 'pow', KeyE: 'pow', KeyC: 'pow' },
  PAD0: { jump: [0], atk: [2], kick: [3], dodge: [1, 4, 6], block: [], pow: [5, 7] },
  PADS: ['A', 'B', 'X', 'Y', 'Left bumper', 'Right bumper', 'Left trigger', 'Right trigger', 'Back', 'Start', 'Left stick press', 'Right stick press', 'Up', 'Down', 'Left', 'Right'],
  // touch buttons: distance from the right and bottom edge to the button, and its size. L = phone sideways, P = phone upright
  SPOT: { L: { pw: [116, 120, 78], bd: [204, 18, 70], ba: [108, 22, 86], bj: [18, 64, 86], bk: [22, 160, 72], bg: [204, 104, 66] }, P: { pw: [116, 120, 78], bd: [22, 164, 70], ba: [108, 22, 86], bj: [18, 64, 86], bk: [112, 206, 72], bg: [22, 246, 66] } },
  keys: null, pad: null, t: null, wait: null, cool: 0, from: 'menu', tab: 't',
  load() {
    let s = {}; try { s = JSON.parse(localStorage.getItem('urs-controls')) || {}; } catch (e) {} const ok = new Set(Ctl.ACTS.map(a => a[0])), num = (v, a, b, d) => isFinite(+v) && v !== null ? clamp(+v, a, b) : d;
    Ctl.keys = s.keys && typeof s.keys === 'object' ? Object.fromEntries(Object.entries(s.keys).filter(([k, v]) => ok.has(v))) : { ...Ctl.KEYS0 }; Ctl.pad = {}; for (const k in Ctl.PAD0) Ctl.pad[k] = s.pad && Array.isArray(s.pad[k]) ? s.pad[k].filter(n => n >= 0 && n < 20) : Ctl.PAD0[k].slice();
    const t = s.t || {}; Ctl.t = { size: num(t.size, 0.6, 1.6, 1), dim: num(t.dim, 0.2, 1, 0.86), flip: !!t.flip, bg: !!t.bg, L: {}, P: {} }; for (const o of ['L', 'P']) for (const b in Ctl.SPOT.L) { const q = t[o] && t[o][b]; if (Array.isArray(q)) Ctl.t[o][b] = [num(q[0], 0, 1, 0.5), num(q[1], 0, 1, 0.5)]; }
  },
  save() { try { localStorage.setItem('urs-controls', JSON.stringify({ keys: Ctl.keys, pad: Ctl.pad, t: Ctl.t })); } catch (e) {} },
  side: () => innerHeight > innerWidth ? 'P' : 'L',
  apply() {   // put the touch buttons where this player wants them
    const o = Ctl.side(), T = Ctl.t, W0 = innerWidth, H0 = innerHeight; for (const id in Ctl.SPOT[o]) {
      const b = document.getElementById(id), [r, q, s0] = Ctl.SPOT[o][id], s = s0 * T.size, at = T[o][id]; b.style.setProperty('--s', s + 'px'); b.style.opacity = T.dim; b.style.fontSize = Math.max(11, Math.round((id === 'bd' ? 13 : 14) * Math.min(1.25, T.size))) + 'px';
      let x = W0 - (r + s0 / 2) * T.size, y = H0 - (q + s0 / 2) * T.size; if (T.flip) x = W0 - x; if (at) { x = at[0] * W0; y = at[1] * H0; } x = clamp(x, s / 2 + 2, W0 - s / 2 - 2); y = clamp(y, s / 2 + 2, H0 - s / 2 - 2); b.style.left = x - s / 2 + 'px'; b.style.top = y - s / 2 + 'px'; b.style.right = b.style.bottom = 'auto';
    }
    document.getElementById('bg').hidden = !T.bg; document.getElementById('bd').textContent = T.bg ? 'DODGE' : 'BLOCK'; document.body.classList.toggle('flip', T.flip); const st = document.getElementById('stick'); st.style.left = T.flip ? W0 - 104 + 'px' : '104px'; st.style.top = H0 - 104 + 'px';
  },
  keyName: c => ({ Space: 'Space', ArrowLeft: 'Left arrow', ArrowRight: 'Right arrow', ArrowUp: 'Up arrow', ArrowDown: 'Down arrow', ShiftLeft: 'Left Shift', ShiftRight: 'Right Shift', ControlLeft: 'Left Ctrl', ControlRight: 'Right Ctrl', AltLeft: 'Left Alt', AltRight: 'Right Alt', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Backquote: '`' })[c] || c.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Numpad '),
  names: a => Object.keys(Ctl.keys).filter(k => Ctl.keys[k] === a).map(Ctl.keyName).join(', ') || 'Not set',
  // ---------------- the screen ----------------
  open(from) { Ctl.from = from; Ctl.wait = null; Ctl.go(isTouch() ? 't' : Ctl.tab === 't' ? 'k' : Ctl.tab); show('ctl'); },
  close() { Ctl.wait = null; document.body.classList.remove('tedit'); Ctl.save(); drawHow(); if (Net.guest) { show(G.demo ? 'guest' : null); return; } if (Ctl.from === 'pause' && G.mode === 'pause') show('pause'); else Menu.open(); },
  go(t) { Ctl.tab = t; Ctl.wait = null; for (const k of ['t', 'k', 'p']) { $('ct_' + k).hidden = k !== t; $('cb_' + k).classList.toggle('on', k === t); } Ctl.draw(); },
  draw() {
    const T = Ctl.t; $('cSize').value = T.size; $('cDim').value = 1.2 - T.dim; $('cFlip').textContent = T.flip ? 'Left-handed' : 'Right-handed'; $('cBlock').textContent = T.bg ? 'Its own button' : 'Hold dodge';
    const list = (box, acts, val) => { box.textContent = ''; for (const [a, n] of acts) { const b = document.createElement('button'), on = Ctl.wait === a; b.className = on ? 'on' : ''; const s = document.createElement('span'), v = document.createElement('b'); s.textContent = n; v.textContent = on ? (Ctl.tab === 'k' ? 'Press a key...' : 'Press a button...') : val(a); b.append(s, v); b.onclick = () => { if (performance.now() < Ctl.cool) return; Ctl.wait = on ? null : a; Ctl.armed = performance.now(); b.blur(); Ctl.draw(); }; box.append(b); } };
    if (Ctl.tab === 'k') list($('cKeys'), Ctl.ACTS, Ctl.names); if (Ctl.tab === 'p') list($('cPads'), Ctl.ACTS.slice(4), a => Ctl.pad[a].map(i => Ctl.PADS[i] || 'Button ' + (i + 1)).join(', ') || 'Not set');
  },
  gotKey(c) { const a = Ctl.wait; if (c !== 'Escape') { for (const k in Ctl.keys) if (Ctl.keys[k] === a) delete Ctl.keys[k]; Ctl.keys[c] = a; } Ctl.wait = null; Ctl.save(); Ctl.draw(); Sound.select(); },
  gotPad(i) { const a = Ctl.wait; if (performance.now() - Ctl.armed < 250) return; if (i === 9) { Ctl.wait = null; Ctl.draw(); return; } for (const k in Ctl.pad) Ctl.pad[k] = Ctl.pad[k].filter(n => n !== i); Ctl.pad[a] = [i]; Ctl.wait = null; Ctl.cool = performance.now() + 350; Ctl.save(); Ctl.draw(); Sound.select(); },
  init() {
    $('ctlB').onclick = () => Ctl.open('menu'); $('pCtl').onclick = () => Ctl.open('pause'); $('gCtl').onclick = () => Ctl.open('guest'); $('cBack').onclick = () => Ctl.close(); for (const k of ['t', 'k', 'p']) $('cb_' + k).onclick = () => { Sound.select(); Ctl.go(k); };
    $('cSize').oninput = e => { Ctl.t.size = +e.target.value; Ctl.apply(); }; $('cDim').oninput = e => { Ctl.t.dim = 1.2 - e.target.value; Ctl.apply(); }; const flip = () => { Ctl.t.flip = !Ctl.t.flip; for (const o of ['L', 'P']) for (const b in Ctl.t[o]) Ctl.t[o][b][0] = 1 - Ctl.t[o][b][0]; };
    $('cFlip').onclick = () => { flip(); Ctl.apply(); Ctl.draw(); Sound.select(); }; $('cBlock').onclick = () => { Ctl.t.bg = !Ctl.t.bg; Ctl.apply(); Ctl.draw(); Sound.select(); };
    $('cMove').onclick = () => { document.body.classList.add('tedit', 'touch'); Ctl.apply(); }; $('cDone').onclick = $('cDone').onpointerup = () => { document.body.classList.remove('tedit'); Ctl.save(); Ctl.draw(); }; $('cPut').onclick = () => { Ctl.t[Ctl.side()] = {}; Ctl.apply(); };
    $('cReset').onclick = () => { if (Ctl.tab === 'k') Ctl.keys = { ...Ctl.KEYS0 }; else if (Ctl.tab === 'p') for (const k in Ctl.PAD0) Ctl.pad[k] = Ctl.PAD0[k].slice(); else Ctl.t = { size: 1, dim: 0.86, flip: false, bg: false, L: {}, P: {} }; Ctl.wait = null; Ctl.save(); Ctl.apply(); Ctl.draw(); Sound.select(); };
    // dragging the touch buttons around
    const box = $('touch'), ed = () => document.body.classList.contains('tedit'); let d = null; const stop = e => { e.preventDefault(); e.stopPropagation(); };
    box.addEventListener('pointerdown', e => { if (!ed()) return; stop(e); const b = e.target.closest('[data-b]'); if (!b || d) return; const r = b.getBoundingClientRect(); d = { b, id: e.pointerId, x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 }; try { b.setPointerCapture(e.pointerId); } catch (x) {} b.classList.add('dn'); }, true);
    box.addEventListener('pointermove', e => { if (!d || e.pointerId !== d.id) return; stop(e); Ctl.t[Ctl.side()][d.b.id] = [clamp((e.clientX - d.x) / innerWidth, 0, 1), clamp((e.clientY - d.y) / innerHeight, 0, 1)]; Ctl.apply(); }, true);
    for (const n of ['pointerup', 'pointercancel']) box.addEventListener(n, e => { if (!d || e.pointerId !== d.id) return; stop(e); d.b.classList.remove('dn'); d = null; Ctl.save(); }, true);
    addEventListener('keydown', e => { if (!Ctl.wait || Ctl.tab !== 'k' || $('ctl').hidden) return; e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) Ctl.gotKey(e.code); }, true); addEventListener('resize', Ctl.apply); Ctl.apply(); drawHow();
  }
};
Ctl.load();
function drawHow() { const f = a => Ctl.names(a).split(', ')[0], mv = Ctl.names('l') === 'A, Left arrow' ? 'arrows or WASD move' : ['l', 'r', 'u', 'd'].map(f).join(' ') + ' move'; $('hKeys').textContent = `Keyboard: ${mv}, ${f('jump')} jump, tap a direction twice to dash, ${f('atk')} hit, ${f('kick')} kick, ${f('dodge')} dodge (hold it to block), ${f('pow')} power.`; }
addEventListener('load', () => Ctl.init());

// ---------------- blocking: builds up, peaks, then fades ----------------
const BLOCK = { rise: 15, peak: 36, fade: 115, low: 0.3 };   // steps (60 = one second): full strength from rise to peak, almost nothing left after peak + fade
const blockPower = t => t < BLOCK.rise ? BLOCK.low + (1 - BLOCK.low) * t / BLOCK.rise : t < BLOCK.peak ? 1 : Math.max(0.08, 1 - (t - BLOCK.peak) / BLOCK.fade);
function blockHit(by, o, dmg, v, dir) {   // returns true when the hit is dealt with here; false = guard is broken or a power move went through
  const s = blockPower(o.blk), late = o.blk > BLOCK.peak, x = o.x + (Math.sign(by.x - o.x) || o.face) * 34 * o.size, y = o.y - 52 * o.size;
  if (by.pow || (late && s < 0.36 && dmg >= 6)) { o.blk = 0; o.dcd = 40; if (!by.pow) Game.pop(o.x, o.y - 130 * o.size, 'GUARD BREAK!', '#ff5a4d', true); if (!by.pow) o.brk = 26; return false; }
  if (s >= 1) {   // caught at the peak: nothing gets through, and whoever hit you is left open
    Game.pop(o.x, o.y - 130 * o.size, 'PERFECT BLOCK!', '#ffe14d', true); fx.push({ k: 'halo', x, y, c: '#ffe14d', t: 0, life: 18 }); Game.spark(x, y, '#ffe14d', 18, 11); Game.gain(o, 9); G.stop = Math.max(G.stop, 8); Sound.full(); if (!o.cpu) Input.rumble(o.slot, 120, 0.8);
    const boss = by.en && FOES[by.kind] && FOES[by.kind].boss; if (by !== Maps.env && !boss && Math.hypot(by.x - o.x, by.y - o.y) < 170) { by.stun = 26; by.launch = false; by.atk = null; by.vx = -dir * 6; if (by.en) by.st = by.st === 'fuse' ? 'fuse' : by.st; }
  } else { const leak = dmg * (1 - s); o.pct = Math.min(o.en ? 1e6 : 999, o.pct + leak); by.dealt += leak; o.last = by; o.lastT = G.t; o.vx = dir * (1.5 + v * 0.45 * (1 - s)); o.blk += Math.round(dmg * 1.6); Game.gain(o, leak * TUNE.meterTake + 1); Game.gain(by, leak); fx.push({ k: 'halo', x, y, c: '#8fd0ff', t: 0, life: 12 }); Game.spark(x, y, '#bfe6ff', 7, 6); G.stop = Math.max(G.stop, 3); Sound.tick(); if (G.story) Story.onHit(by, o, leak); }
  o.inv = Math.max(o.inv, 9); return true;
}
function drawGuard(f, t) {   // the bubble: small and blue while it builds, big and gold at its best, then red and cracking
  if (!(f.blk > 0)) return; const p = blockPower(f.blk), up = f.blk < BLOCK.rise, top = p >= 1, s = f.size, r = (40 + 26 * p) * s * (top ? 1 + Math.sin(t * 0.5) * 0.025 : 1), c = top ? '255,225,77' : up ? '120,200,255' : p > 0.6 ? '255,190,80' : p > 0.36 ? '255,130,60' : '255,70,60', y = f.y - 52 * s - (f.ride ? 30 : 0);
  ctx.save(); ctx.translate(f.x, y); const g = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r); g.addColorStop(0, `rgba(${c},.06)`); g.addColorStop(1, `rgba(${c},${0.2 + 0.32 * p})`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = `rgba(${c},.95)`; ctx.lineWidth = 2.5 + 4 * p; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * 0.82, -2.5, -1.7); ctx.stroke();
  if (top) { ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r + 5, t * 0.1, t * 0.1 + 4.4); ctx.stroke(); } if (!up && p < 0.7) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2.4; const n = p < 0.36 ? 6 : 3; for (let i = 0; i < n; i++) { const a = i * 1.1 + 0.4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(Math.cos(a + 0.16) * r * 0.76, Math.sin(a + 0.16) * r * 0.76); ctx.lineTo(Math.cos(a - 0.08) * r * 0.52, Math.sin(a - 0.08) * r * 0.52); ctx.stroke(); } } ctx.restore();
}
