// =========================================================
// EDITOR.JS - the stage picker, and the map maker: drag pieces around, press Play to try it, share it with a code.
// =========================================================
const Editor = {
  lv: null, sel: -1, cam: { x: 0, y: -120, z: 0.5 }, undo: [], redo: [], ptr: new Map(), drag: null, testing: false, st: null, open: false,
  KIND: { g: 'Ground', p: 'Platform', m: 'Mover', s: 'Spring', k: 'Spikes', d: 'Scenery', f: 'Start spot' },
  fresh: () => ({ n: 'My map', th: 'ruins', sc: 0, p: [['g', 0, 0, 1200, 260, 0], ['p', -300, -140, 220, 0, 0], ['p', 300, -140, 220, 0, 0], ['f', -330, 0, 0, 0, 0], ['f', -110, 0, 0, 0, 0], ['f', 110, 0, 0, 0, 0], ['f', 330, 0, 0, 0, 0]] }),
  start(m) { Editor.lv = JSON.parse(JSON.stringify(m)); Editor.undo = []; Editor.redo = []; Editor.sel = -1; Editor.enter(true); },
  enter(fit) { Editor.testing = false; G.demo = false; G.story = false; G.theater = false; G.mode = 'edit'; G.f = []; fx = []; shots = []; pops = []; G.cut = null; G.ev = {}; Editor.dirty(); $('eShare').hidden = true; show('edit'); $('eName').value = Editor.lv.n; if (fit) Editor.fit(); Editor.ui(); Sound.song(7); },
  back() { Editor.enter(false); },
  dirty() { const L = Editor.lv, st = Maps.build({ ...L, sc: 0, p: L.p.length ? L.p : [['d', 0, 9000, 0, 0, 0]] }, 'edit'); if (!L.p.some(q => 'gpm'.includes(q[0]))) st.plats = []; st.bits.forEach(b => { b.t = 0; }); Editor.st = st; Object.assign(G, { st, multi: true, scroll: null, plats: st.plats, bits: st.bits, t: 0 }); },
  save() { const L = Editor.lv; L.n = Maps.clean({ ...L, n: $('eName').value }).n; if (!L.id) L.id = 'm' + Date.now().toString(36) + Math.floor(Math.random() * 999); const ok = MyMaps.put(JSON.parse(JSON.stringify(L))); if (!ok) Editor.say('This device would not save the map. Use Share to keep its code.'); return ok; },
  say(s) { $('eMsg').textContent = s; $('eMsg').hidden = !s; clearTimeout(Editor.tm); if (s) Editor.tm = setTimeout(() => { $('eMsg').hidden = true; }, 3400); },
  mark() { Editor.undo.push(JSON.stringify([Editor.lv.p, Editor.lv.th, Editor.lv.sc])); if (Editor.undo.length > 80) Editor.undo.shift(); Editor.redo = []; },
  hop(a, b) { if (!a.length) return; b.push(JSON.stringify([Editor.lv.p, Editor.lv.th, Editor.lv.sc])); [Editor.lv.p, Editor.lv.th, Editor.lv.sc] = JSON.parse(a.pop()); Editor.sel = -1; Editor.dirty(); Editor.ui(); },
  fit() { const s = Editor.st, w = Math.max(900, s.hi - s.lo) + 200; Editor.cam.x = (s.lo + s.hi) / 2; Editor.cam.y = -110; Editor.cam.z = clamp(Math.min(W / w, H / 900), 0.12, 0.8); if (w > 2600) { Editor.cam.z = clamp(Math.min(W / 1900, H / 900), 0.2, 0.8); Editor.cam.x = 0; } },
  world: e => ({ x: (e.clientX - W / 2) / Editor.cam.z + Editor.cam.x, y: (e.clientY - H / 2) / Editor.cam.z + Editor.cam.y }),
  snap: v => Math.round(v / 10) * 10,
  // ---------------- pieces ----------------
  add(k) {
    const L = Editor.lv, c = Editor.cam; if (L.p.length >= LIMIT) return Editor.say('That is the most pieces a map can hold.'); if (k === 'f' && L.p.filter(q => q[0] === 'f').length >= 4) return Editor.say('There are already 4 start spots, one for each fighter.');
    Editor.mark(); const x = Editor.snap(c.x), y = Editor.snap(c.y), under = L.p.filter(q => 'gp'.includes(q[0]) && Math.abs(q[1] - x) < q[3] / 2 && q[2] > y - 200).sort((a, b) => a[2] - b[2])[0], fy = under ? under[2] : y;
    L.p.push({ g: ['g', x, y, 400, 220, 0], p: ['p', x, y, 220, 0, 0], i: ['p', x, y, 260, 0, 0, 1], m: ['m', x, y, 200, 160, 0], s: ['s', x, fy, 0, 0, 0], k: ['k', x, fy, 120, 0, 0], d: ['d', x, fy, 0, 0, 0], f: ['f', x, fy, 0, 0, 0] }[k]); Editor.sel = L.p.length - 1; Editor.dirty(); Editor.ui(); Sound.select();
  },
  copy() { const q = Editor.lv.p[Editor.sel]; if (!q) return; if (Editor.lv.p.length >= LIMIT) return Editor.say('That is the most pieces a map can hold.'); if (q[0] === 'f' && Editor.lv.p.filter(o => o[0] === 'f').length >= 4) return Editor.say('There are already 4 start spots, one for each fighter.'); Editor.mark(); const n = q.slice(); n[1] = clamp(n[1] + Math.max(80, q[3] + 60), -6000, 6000); Editor.lv.p.push(n); Editor.sel = Editor.lv.p.length - 1; Editor.dirty(); Editor.ui(); },
  del() { if (!Editor.lv.p[Editor.sel]) return; Editor.mark(); Editor.lv.p.splice(Editor.sel, 1); Editor.sel = -1; Editor.dirty(); Editor.ui(); Sound.tick(); },
  freeze() { const q = Editor.lv.p[Editor.sel]; if (!q) return; Editor.mark(); if (q[6]) q.length = 6; else q[6] = 1; Editor.dirty(); Editor.ui(); Sound.tick(); if (q[6]) Editor.say('Brr! That piece is slippery now.'); },
  look() { const q = Editor.lv.p[Editor.sel]; if (!q) return; Editor.mark(); if (q[0] === 'd') q[4] = (q[4] + 1) % 3; if (q[0] === 'm') { const r = Math.max(80, Math.hypot(q[4], q[5])); if (!q[5]) { q[4] = 0; q[5] = Math.min(400, r); } else { q[4] = r; q[5] = 0; } } Editor.dirty(); Editor.ui(); },
  box(q) { const [k, x, y, w, a] = q; return k === 'g' ? [x - w / 2, y - 6, w, a + 6] : 'pm'.includes(k) ? [x - w / 2, y - 6, w, 34] : k === 'k' ? [x - w / 2, y - 34, w, 40] : k === 's' ? [x - 44, y - 38, 88, 44] : k === 'f' ? [x - 32, y - 104, 64, 108] : [x - 48, y - 120, 96, 124]; },
  handles() { const q = Editor.lv.p[Editor.sel]; if (!q) return []; const [k, x, y, w, a, b] = q, o = []; if ('gpmk'.includes(k)) { const h = k === 'g' ? Math.min(a / 2, 110) : 10; const e = (isTouch() ? 12 : 0) / Editor.cam.z; o.push(['l', x - w / 2 - e, y + h], ['r', x + w / 2 + e, y + h]); } if (k === 'g') o.push(['b', x, y + a]); if (k === 'm') o.push(['m', x + a, y - b]); return o; },
  hit(p) { const pad = 12 / Editor.cam.z, L = Editor.lv.p, over = i => { const [x, y, w, h] = Editor.box(L[i]); return p.x > x - pad && p.x < x + w + pad && p.y > y - pad && p.y < y + h + pad; }; for (const ks of ['skf', 'pm', 'd', 'g']) for (let i = L.length - 1; i >= 0; i--) if (ks.includes(L[i][0]) && over(i)) return i; return -1; },
  // ---------------- fingers and mouse ----------------
  down(e) {
    const E = Editor; if (document.activeElement) document.activeElement.blur(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} E.ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); const p = E.world(e);
    if (E.ptr.size === 2) { if (E.drag && E.drag.moved && E.drag.i !== undefined) { E.lv.p[E.drag.i] = E.drag.q; E.undo.pop(); E.dirty(); } const [a, b] = [...E.ptr.values()]; E.drag = { t: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y) || 1, z: E.cam.z, w: E.world({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 }) }; return; }
    if (E.ptr.size > 2) return; const r = (e.pointerType === 'mouse' ? 16 : 28) / E.cam.z, h = E.handles().map(q => [...q, Math.hypot(q[1] - p.x, q[2] - p.y)]).filter(q => q[3] < r && !('lr'.includes(q[0]) && Math.abs(p.x - E.lv.p[E.sel][1]) < E.lv.p[E.sel][3] * 0.3)).sort((a, b) => a[3] - b[3])[0];
    if (h) { E.drag = { t: h[0], i: E.sel, q: E.lv.p[E.sel].slice(), p }; return; }
    const i = E.hit(p); E.sel = i; E.drag = i < 0 ? { t: 'pan', c: { ...E.cam }, sx: e.clientX, sy: e.clientY } : { t: 'move', i, q: E.lv.p[i].slice(), p }; E.ui();
  },
  move(e) {
    const E = Editor, d = E.drag; if (!E.ptr.has(e.pointerId) || !d) return; E.ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (d.t === 'pinch') { if (E.ptr.size < 2) return; const [a, b] = [...E.ptr.values()]; E.cam.z = clamp(d.z * Math.hypot(a.x - b.x, a.y - b.y) / d.d, 0.1, 1.4); E.cam.x = d.w.x - ((a.x + b.x) / 2 - W / 2) / E.cam.z; E.cam.y = d.w.y - ((a.y + b.y) / 2 - H / 2) / E.cam.z; return; }
    if (d.t === 'pan') { E.cam.x = clamp(d.c.x - (e.clientX - d.sx) / E.cam.z, -6400, 6400); E.cam.y = clamp(d.c.y - (e.clientY - d.sy) / E.cam.z, -1200, 700); return; }
    const p = E.world(e), dx = p.x - d.p.x, dy = p.y - d.p.y, S = E.snap; if (!d.moved) { if (Math.hypot(dx, dy) * E.cam.z < 5) return; E.mark(); d.moved = true; } const q = d.q.slice(), k = q[0];
    if (d.t === 'move') { q[1] = clamp(S(q[1] + dx), -6000, 6000); q[2] = clamp(S(q[2] + dy), -900, 400); if ('skdf'.includes(k)) { const u = E.lv.p.filter(o => 'gp'.includes(o[0]) && Math.abs(o[1] - q[1]) < o[3] / 2 && Math.abs(o[2] - q[2]) < 45).sort((a, b) => Math.abs(a[2] - q[2]) - Math.abs(b[2] - q[2]))[0]; if (u) q[2] = u[2]; } }
    else if (d.t === 'l' || d.t === 'r') { const min = k === 'k' ? 40 : 80, max = k === 'g' ? 1600 : 700, s = d.t === 'r' ? 1 : -1, w = clamp(Math.round((q[3] + dx * s) / 20) * 20, min, max); q[1] = Math.round(q[1] + s * (w - q[3]) / 2); q[3] = w; }
    else if (d.t === 'b') q[4] = clamp(S(q[4] + dy), 60, 600);
    else if (d.t === 'm') { let a = clamp(S(q[4] + dx), -500, 500), b = clamp(S(q[5] - dy), -400, 400); if (Math.abs(a) < 30) a = 0; if (Math.abs(b) < 30) b = 0; q[4] = a; q[5] = b; }
    E.lv.p[d.i] = q; E.dirty();
  },
  up(e) { const E = Editor; E.ptr.delete(e.pointerId); if (E.drag && E.drag.t === 'pinch' && E.ptr.size) { E.drag = null; return; } if (!E.ptr.size) { E.drag = null; E.ui(); } },
  wheel(e) { const E = Editor, a = E.world(e); E.cam.z = clamp(E.cam.z * Math.exp(-e.deltaY * 0.0014), 0.1, 1.4); const b = E.world(e); E.cam.x += a.x - b.x; E.cam.y += a.y - b.y; },
  key(e) {
    if (G.mode !== 'edit' || /INPUT|TEXTAREA/.test(e.target.tagName)) return; const E = Editor, q = E.lv.p[E.sel], z = (e.ctrlKey || e.metaKey) && e.code === 'KeyZ';
    if (z) { e.preventDefault(); e.shiftKey ? E.hop(E.redo, E.undo) : E.hop(E.undo, E.redo); } else if (e.code === 'Delete' || e.code === 'Backspace') { e.preventDefault(); E.del(); } else if ((e.ctrlKey || e.metaKey) && e.code === 'KeyD') { e.preventDefault(); E.copy(); }
    else if (q && /^Arrow/.test(e.code)) { e.preventDefault(); if (!e.repeat) E.mark(); q[1] = clamp(q[1] + ({ ArrowLeft: -10, ArrowRight: 10 }[e.code] || 0), -6000, 6000); q[2] = clamp(q[2] + ({ ArrowUp: -10, ArrowDown: 10 }[e.code] || 0), -900, 400); E.dirty(); }
  },
  // ---------------- drawing ----------------
  draw(t) {
    const E = Editor, vz = E.cam; ctx = mainCtx; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); cam.x = vz.x; cam.y = vz.y; cam.z = vz.z; Maps.bg(E.st, W, H);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(vz.z, vz.z); ctx.translate(-vz.x, -vz.y); const px = 1 / vz.z, l = vz.x - W / 2 * px, r = vz.x + W / 2 * px, u = vz.y - H / 2 * px, d = vz.y + H / 2 * px, dark = E.lv.th === 'space' || E.lv.th === 'moon' || E.lv.th === 'rooftop';
    ctx.strokeStyle = dark ? 'rgba(255,255,255,.13)' : 'rgba(40,20,50,.12)'; ctx.lineWidth = px; ctx.beginPath(); for (let x = Math.ceil(l / 100) * 100; x < r; x += 100) { ctx.moveTo(x, u); ctx.lineTo(x, d); } for (let y = Math.ceil(u / 100) * 100; y < d; y += 100) { ctx.moveTo(l, y); ctx.lineTo(r, y); } ctx.stroke();
    Maps.world(t); const L = E.lv.p; let n = 0;
    for (const q of L) { if (q[0] === 'm') { ctx.setLineDash([12, 10]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(q[1] - q[4], q[2] + q[5] + 10); ctx.lineTo(q[1] + q[4], q[2] - q[5] + 10); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 0.35; ctx.fillStyle = '#fff'; for (const s of [-1, 1]) ctx.fillRect(q[1] + s * q[4] - q[3] / 2, q[2] - s * q[5], q[3], 20); ctx.globalAlpha = 1; } }
    for (const q of L) if (q[0] === 'f') { n++; ctx.fillStyle = 'rgba(26,15,30,.8)'; rr(q[1] - 26, q[2] - 96, 52, 92, 20); ctx.fill(); ctx.strokeStyle = '#ffe14d'; ctx.lineWidth = 4; ctx.stroke(); text(n, q[1], q[2] - 36, 38, '#ffe14d'); }
    if (E.lv.sc) { const S0 = L.filter(q => q[0] === 'f'), cx = S0.length ? S0.reduce((a, q) => a + q[1], 0) / S0.length : (E.st.lo + E.st.hi) / 2; ctx.setLineDash([26, 16]); ctx.strokeStyle = '#ffe14d'; ctx.lineWidth = 5; ctx.strokeRect(cx - EDGE, -560, EDGE * 2, 860); ctx.setLineDash([]); text('FIGHT STARTS HERE, THEN SCROLLS \u25B6', cx, -578, Math.max(24, 13 * px), '#ffe14d'); ctx.strokeStyle = '#7fe3ff'; ctx.beginPath(); ctx.moveTo(E.st.hi + 85, -560); ctx.lineTo(E.st.hi + 85, 300); ctx.stroke(); text('REPEATS', E.st.hi + 85, -578, Math.max(24, 13 * px), '#7fe3ff'); }
    const q = L[E.sel]; if (q) { const [x, y, w, h] = E.box(q); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5 * px; ctx.strokeRect(x, y, w, h); ctx.strokeStyle = '#ff2f7a'; ctx.lineWidth = 3 * px; ctx.strokeRect(x, y, w, h); for (const [k, a, b] of E.handles()) { ctx.fillStyle = k === 'm' ? '#7fe3ff' : '#ffe14d'; ctx.strokeStyle = '#1a0f1e'; ctx.lineWidth = 3 * px; ctx.beginPath(); ctx.arc(a, b, 11 * px, 0, 7); ctx.fill(); ctx.stroke(); } }
    ctx.restore();
  },
  ui() {
    const E = Editor, L = E.lv, q = L.p[E.sel]; $('eUndo').disabled = !E.undo.length; $('eRedo').disabled = !E.redo.length; $('eTheme').lastChild.textContent = THEMES[L.th].name; $('eScroll').lastChild.textContent = SPEED_NAMES[L.sc]; $('eSel').hidden = !q; $('eAdd').hidden = !!q; if (!q) return;
    $('eKind').textContent = q[6] ? { g: 'Icy ground', p: 'Ice platform', m: 'Icy mover' }[q[0]] : E.KIND[q[0]]; $('eIce').hidden = !'gpm'.includes(q[0]); $('eIce').textContent = q[6] ? 'Melt it' : 'Make it icy'; $('eLook').hidden = !'dm'.includes(q[0]); $('eLook').textContent = q[0] === 'm' ? (q[5] ? 'Go sideways' : 'Go up and down') : 'Change look';
  },
  play() { const L = Editor.lv; if (!L.p.some(q => 'gpm'.includes(q[0]))) return Editor.say('Add some ground first, or everyone falls!'); Editor.save(); opts.stage = L.id; Editor.testing = true; fight(); }
};

// ---------------- the stage picker ----------------
const Stages = {
  open() { if (G.mode === 'edit' || !G.demo) demo(); show('stages'); $('sgCode').value = ''; $('sgMsg').textContent = ''; Stages.draw(); },
  draw() {
    const box = $('sgList'); box.textContent = ''; const card = (id, name, st, note) => {
      const d = document.createElement('div'); d.className = 'stg' + (opts.stage === id ? ' me' : ''); const b = document.createElement('button'); b.className = 'pic'; const c = document.createElement('canvas'); c.width = 320; c.height = 160; b.append(c); const s = document.createElement('span'); s.textContent = name; b.append(s); if (note) { const i = document.createElement('i'); i.textContent = note; b.append(i); }
      b.onclick = () => { opts.stage = id; Sound.select(); show('menu'); drawMenu(); }; d.append(b); box.append(d); if (st) Maps.thumb(c, st); else toCanvas(c, () => { ctx.fillStyle = '#ff4a3d'; ctx.fillRect(0, 0, 320, 160); ctx.lineJoin = 'round'; text('?', 160, 122, 120, '#ffe14d'); }); return d;
    }, small = (d, label, fn) => { const b = document.createElement('button'); b.className = 'sm'; b.textContent = label; b.onclick = () => fn(b); d.append(b); };
    card(-1, 'Random', null); for (const m of MyMaps.list) { const d = card(m.id, m.n, Maps.build(m, m.id), 'Yours'), r = document.createElement('div'); r.className = 'two'; d.append(r); small(r, 'Edit', () => Editor.start(m)); small(r, 'Delete', b => { if (!b.sure) { b.sure = true; b.textContent = 'Sure?'; setTimeout(() => { b.sure = false; b.textContent = 'Delete'; }, 2500); return; } MyMaps.list = MyMaps.list.filter(q => q !== m); MyMaps.keep(); if (opts.stage === m.id) opts.stage = -1; Stages.draw(); }); }
    STAGES.forEach((s, i) => { const name = s.name.toLowerCase().replace(/\b\w/g, q => q.toUpperCase()), d = card(i, name, s, s.note || (s.scroll ? 'Scrolls' : s.orb ? 'Real gravity' : s.multi ? 'Big' : '')); if (s.multi && !s.arena) small(d, 'Edit a copy', () => Editor.start({ ...s.lv, n: name.slice(0, 13) + ' remix' })); });
  },
  take(s) { const m = Maps.decode(s); if (!m) { $('sgMsg').textContent = 'That code did not work. Copy the whole thing, starting with URS1.'; return; } const c = MyMaps.add(m); opts.stage = c.id; $('sgCode').value = ''; Stages.draw(); $('sgMsg').textContent = 'Added "' + c.n + '". It is picked for your next fight.'; Sound.full(); }
};
$('bStage').onclick = () => { Sound.select(); Stages.from = ''; Stages.open(); }; $('sgBack').onclick = () => { if (Stages.from === 'make') Create.open(); else Menu.open(); }; $('sgNew').onclick = () => { Sound.select(); Editor.start(Editor.fresh()); };
$('sgAdd').onclick = () => Stages.take($('sgCode').value); $('sgCode').onkeydown = e => { if (e.key === 'Enter') Stages.take($('sgCode').value); };
document.querySelectorAll('#eAdd button').forEach(b => { b.onclick = () => Editor.add(b.dataset.k); });
$('eBack').onclick = () => { Editor.save(); Sound.select(); Stages.open(); }; $('ePlay').onclick = () => Editor.play(); $('eUndo').onclick = () => Editor.hop(Editor.undo, Editor.redo); $('eRedo').onclick = () => Editor.hop(Editor.redo, Editor.undo);
$('eCopy').onclick = () => Editor.copy(); $('eDel').onclick = () => Editor.del(); $('eLook').onclick = () => Editor.look(); $('eIce').onclick = () => Editor.freeze(); $('eDone').onclick = () => { Editor.sel = -1; Editor.ui(); };
$('eTheme').onclick = () => { Editor.mark(); Editor.lv.th = TH[(TH.indexOf(Editor.lv.th) + 1) % TH.length]; Editor.dirty(); Editor.ui(); Sound.select(); };
$('eScroll').onclick = () => { Editor.mark(); Editor.lv.sc = (Editor.lv.sc + 1) % 4; Editor.dirty(); Editor.ui(); Sound.select(); Editor.say(Editor.lv.sc ? 'The field moves by itself and repeats. Fall behind the left edge and you are out!' : 'The field stays still and the camera follows the fighters.'); };
$('eFit').onclick = () => Editor.fit(); $('eName').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
{
  const link = () => location.origin + location.pathname + '#m=' + Maps.code(Editor.lv), web = () => /^https?:/.test(location.protocol) && !/claude/i.test(location.hostname) && self.origin !== 'null', put = async (s, b, done) => { const o = b.textContent; try { await navigator.clipboard.writeText(s); b.textContent = done; } catch (e) { $('eCode').focus(); $('eCode').select(); b.textContent = 'Copy the marked text'; } setTimeout(() => { b.textContent = o; }, 2200); };
  $('eShareB').onclick = () => { Editor.save(); $('eCode').value = Maps.code(Editor.lv); $('eLink').hidden = !web(); $('eShare').hidden = false; }; $('eShareX').onclick = () => { $('eShare').hidden = true; };
  $('eCodeB').onclick = () => put(Maps.code(Editor.lv), $('eCodeB'), 'Copied!'); $('eLink').onclick = async () => { if (navigator.share && isTouch()) { try { await navigator.share({ title: Editor.lv.n, url: link() }); } catch (e) {} } else put(link(), $('eLink'), 'Copied!'); };
}
const inEdit = fn => e => { if (G.mode === 'edit') { e.preventDefault(); fn(e); } };
cv.addEventListener('pointerdown', inEdit(Editor.down)); cv.addEventListener('pointermove', inEdit(Editor.move)); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (Editor.lv) Editor.up(e); }); cv.addEventListener('wheel', inEdit(Editor.wheel), { passive: false }); cv.addEventListener('touchmove', inEdit(() => {}), { passive: false }); addEventListener('keydown', Editor.key);
if (/#m=URS1\./.test(location.hash)) addEventListener('load', () => { const s = location.hash; history.replaceState(null, '', location.pathname + location.search); Stages.open(); Stages.take(s); });
