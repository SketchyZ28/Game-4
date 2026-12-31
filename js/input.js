// =========================================================
// INPUT.JS - keyboard, touch and controllers, all turned into the same thing:
//   { x, y, jump, atk, dodge, pow, kick, hold, blk }  (hold = dodge is held down, blk = the block-only button is held)  (buttons are "just pressed")
// Player 1 = keyboard, touch and the first controller. Every other controller gets its own player.
// Wheels, pedals and handbrakes are ignored.
// =========================================================
const Input = (() => {
  const keys = {}, pressed = {}, pads = {};            // pads: gamepad index -> player slot
  const touch = { x: 0, y: 0, atk: false, jump: false, dodge: false, pow: false, kick: false };
  const hold = { dodge: false, block: false, jump: false };           // touch buttons being held down
  addEventListener('keydown', e => {
    Sound.init(); if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = Ctl.keys[e.code];
    if (e.code === 'KeyP' || e.code === 'Escape') { if (!e.repeat) onPause(); return; }
    if (k && Game.on()) { e.preventDefault(); if (!e.repeat) { keys[k + e.code] = 1; if (k.length > 1) pressed[k] = 1; } }
  });
  addEventListener('keyup', e => { const k = Ctl.keys[e.code]; if (k) delete keys[k + e.code]; });
  addEventListener('blur', () => { for (const k in keys) delete keys[k]; });
  const held = k => Object.keys(keys).some(q => q.startsWith(k) && Ctl.keys[q.slice(k.length)] === k);

  // ---- touch: stick on the left, four buttons on the right ----
  const box = document.getElementById('touch'), stick = document.getElementById('stick'), nub = document.getElementById('nub');
  let sid = null, sx = 0, sy = 0;
  const showTouch = () => document.body.classList.add('touch');
  if (matchMedia('(pointer: coarse)').matches) showTouch();
  addEventListener('touchstart', () => { showTouch(); Sound.init(); }, { passive: true });
  addEventListener('pointerdown', () => Sound.init());
  const zone = document.getElementById('zone');
  const moveStick = e => { const R = 52; let dx = e.clientX - sx, dy = e.clientY - sy; const d = Math.hypot(dx, dy); if (d > R) { sx += dx * (1 - R / d); sy += dy * (1 - R / d); dx *= R / d; dy *= R / d; } touch.x = Math.abs(dx) < 11 ? 0 : dx / R; touch.y = Math.abs(dy) < 15 ? 0 : dy / R; stick.style.left = sx + 'px'; stick.style.top = sy + 'px'; nub.style.transform = `translate(${dx}px,${dy}px)`; };
  const endStick = e => { if (e.pointerId !== sid) return; sid = null; touch.x = touch.y = 0; nub.style.transform = ''; stick.classList.remove('on'); };
  zone.addEventListener('pointerdown', e => { if (sid !== null) return; sid = e.pointerId; try { zone.setPointerCapture(sid); } catch (x) {} sx = e.clientX; sy = e.clientY; stick.classList.add('on'); moveStick(e); });
  zone.addEventListener('pointermove', e => { if (e.pointerId === sid) moveStick(e); });
  zone.addEventListener('pointerup', endStick); zone.addEventListener('pointercancel', endStick);
  box.querySelectorAll('[data-b]').forEach(b => {
    b.addEventListener('pointerdown', e => { e.preventDefault(); touch[b.dataset.b] = true; if (b.dataset.b in hold) hold[b.dataset.b] = true; b.classList.add('dn'); try { b.setPointerCapture(e.pointerId); } catch (x) {} });
    for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, () => { b.classList.remove('dn'); if (b.dataset.b in hold) hold[b.dataset.b] = false; });
  });
  document.addEventListener('contextmenu', e => { if (e.target.closest('#touch')) e.preventDefault(); });

  // ---- controllers ----
  const prev = {};
  function list() {
    let g = []; try { g = navigator.getGamepads ? [...navigator.getGamepads()] : []; } catch (e) {}
    return g.filter(p => p && p.connected && p.buttons.length >= 10 && p.axes.length >= 2 && !/wheel|moza|g25|g27|g29|pedal|shifter|brake|simucube|fanatec/i.test(p.id));
  }
  function readPads() {
    const out = [];
    for (const p of list()) {
      const b = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > 0.5)), was = prev[p.index] || {}, now = {}, dz = v => Math.abs(v) < 0.28 ? 0 : v;
      let x = dz(p.axes[0] || 0), y = dz(p.axes[1] || 0); if (b(14)) x = -1; if (b(15)) x = 1; if (b(12)) y = -1; if (b(13)) y = 1;
      Object.assign(now, { a: b(0), b: b(1), x: b(2), y: b(3), lb: b(4) || b(6), rt: b(5) || b(7), start: b(9), l: x < -0.5, r: x > 0.5, u: y < -0.5, d: y > 0.5 });
      for (const k in Ctl.pad) now['_' + k] = Ctl.pad[k].some(b); p.buttons.forEach((q, i) => { now['#' + i] = b(i); if (now['#' + i] && !was['#' + i] && Ctl.wait && Ctl.tab === 'p' && !document.getElementById('ctl').hidden) Ctl.gotPad(i); });
      const hit = k => now[k] && !was[k]; prev[p.index] = now;
      if (pads[p.index] === undefined && (hit('a') || hit('b') || hit('x') || hit('y') || hit('start'))) { Sound.init(); const s = Menu.joinPad(Object.keys(pads).length); if (s >= 0) { pads[p.index] = s; continue; } }
      if (pads[p.index] !== undefined) out.push({ slot: pads[p.index], x, y, hit, now, pad: p });
    }
    return out;
  }
  let frame = [];
  return {
    poll() { frame = readPads(); return frame; },
    get(slot) {   // called once per game step; presses are used up
      const o = { x: 0, y: 0, jump: false, atk: false, dodge: false, pow: false, kick: false, hold: false, blk: false };
      if (slot === 0) {
        o.hold = held('dodge') || hold.dodge; o.blk = held('block') || hold.block; o.jh = held('jump') || hold.jump;
        o.x = (held('r') ? 1 : 0) - (held('l') ? 1 : 0) || touch.x; o.y = (held('d') ? 1 : 0) - (held('u') ? 1 : 0) || touch.y;
        for (const k of ['jump', 'atk', 'dodge', 'pow', 'kick']) { if (pressed[k] || touch[k]) o[k] = true; pressed[k] = touch[k] = false; }
      }
      for (const p of frame) if (p.slot === slot) {
        if (p.x || p.y) { o.x = p.x; o.y = p.y; }
        for (const k of ['jump', 'atk', 'dodge', 'pow', 'kick']) if (p.hit('_' + k)) o[k] = true; if (p.now._dodge) o.hold = true; if (p.now._block) o.blk = true; if (p.now.lb) o.lb = true; if (p.now._jump) o.jh = true;
      }
      if (Net.host) Net.fill(slot, o);
      return o;
    },
    used() { frame = frame.map(p => ({ ...p, hit: () => false })); },   // presses count once even if two steps run in a frame
    rumble(slot, ms, k) { for (const p of frame) if (p.slot === slot && p.pad.vibrationActuator) try { p.pad.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: k, weakMagnitude: k }).catch(() => {}); } catch (e) {} }
  };
})();
