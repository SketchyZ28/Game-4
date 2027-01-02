// =========================================================
// NET.JS - play together on several phones and tablets.
// One device is the MAIN SCREEN: it runs the whole game. Every other device joins with a code or QR,
// sends only its buttons, and gets back a small description of the scene 30 times a second, which it draws itself.
// A controller paired to a phone plays for that phone, so cheap controllers that can't tell themselves apart still work.
// =========================================================
const Net = {
  host: false, guest: false, code: '', peer: null, R: [], slot: -1, evs: [], seq: 0, sent: 0, pet: null,
  B: ['jump', 'atk', 'dodge', 'pow', 'kick'],
  lib: src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); }),
  blocked: () => !window.RTCPeerConnection || /claude/i.test(location.hostname) || self.origin === 'null',
  async load() { if (!window.Peer) await Net.lib('js/lib/peerjs.min.js'); if (!window.qrcode) await Net.lib('js/lib/qrcode.js'); },
  cfg: () => window.URS_PEER || {},
  awake() { try { navigator.wakeLock && navigator.wakeLock.request('screen').catch(() => {}); } catch (e) {} },

  // ================= MAIN SCREEN =================
  async open() {
    show('net'); Net.list(); if (Net.host) return; if (Net.blocked()) { $('nMsg').textContent = 'This copy of the game is not allowed to connect to other devices. Open the game from its own web page (GitHub Pages) on every device instead.'; $('nJoin').hidden = true; return; }
    $('nMsg').textContent = 'Getting a code...'; try { await Net.load(); } catch (e) { $('nMsg').textContent = 'Could not load the connection code. Check the internet and try again.'; return; } Net.start(0);
  },
  start(n) {
    if (Net.guest) return;
    const L = 'BCDFGHJKLMNPRSTVWXZ', code = Array.from({ length: 4 }, () => L[Math.floor(Math.random() * L.length)]).join(''), p = new Peer('ursmash-' + code.toLowerCase(), Net.cfg()); Net.peer = p;
    p.on('open', () => { if (Net.guest) return p.destroy(); Net.host = true; Net.code = code; $('nMsg').textContent = 'Scan this with each phone or iPad, or open the game there and type the code.'; $('nCode').textContent = code; Net.qr(location.origin + location.pathname + '?j=' + code); Net.list(); Net.awake(); });
    p.on('connection', c => { setTimeout(() => { if (!c.open && !Net.R.some(r => r.on)) Net.fixBox('nFix'); }, 12000); c.on('open', () => { $('nFix').hidden = true; }); c.on('data', d => Net.fromGuest(c, d)); c.on('close', () => { const r = Net.R.find(q => q.c === c); if (r) r.last = 0; }); });
    p.on('disconnected', () => { if (!p.destroyed) setTimeout(() => { try { if (!p.destroyed) p.reconnect(); } catch (e) {} }, 1500); });
    p.on('error', e => { if (e.type === 'unavailable-id' && n < 4) { p.destroy(); Net.start(n + 1); } else if (!Net.host) $('nMsg').textContent = 'Could not get a code. Check the internet, then go back and try again.'; });
  },
  qr(url) { const q = qrcode(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(), c = $('nQr'), g = c.getContext('2d'), k = Math.floor(c.width / (n + 6)), o = (c.width - n * k) / 2; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#1a0f1e'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect(o + x * k, o + y * k, k, k); c.hidden = false; $('nLink').textContent = url.replace(/^https?:\/\//, ''); },
  list() { const on = Net.R.filter(r => r.on); $('nList').innerHTML = [`<li>Player 1: this screen</li>`].concat(on.map(r => `<li>Player ${r.slot + 1}: joined${r.slot === 4 ? ' (story mode only)' : ''}</li>`)).join(''); $('phones').textContent = on.length ? 'Phones and iPads (' + on.length + ')' : 'Phones and iPads'; $('nGo').textContent = on.length ? 'Pick fighters' : 'Back'; },
  claim(r) {   // find a seat: the one they had before, then one in the game being played, then any free one
    const free = slots.filter((s, i) => i > 0 && s.cpu), live = s => !G.demo && G.f.some(f => f.slot === s.slot && f.cpu), s = free.find(q => q.slot === r.slot) || free.find(live) || free.find(q => !q.off && q.slot < 4) || free[0]; if (!s) return false;
    r.slot = s.slot; r.on = true; s.cpu = false; s.off = false; if (r.id) s.id = r.id; if (!G.demo) for (const f of G.f) if (f.slot === s.slot) f.cpu = false; Net.redraw(); Sound.select(); return true;
  },
  drop(r) { r.on = false; const s = slots[r.slot]; s.cpu = true; if (!G.demo) for (const f of G.f) if (f.slot === r.slot) f.cpu = true; r.x = r.y = r.h = 0; r.p = {}; Net.redraw(); },
  redraw() { Net.list(); drawMenu(); Story.crewCards(); },
  fromGuest(c, d) {
    if (!d || typeof d !== 'object' || typeof d.id !== 'string') return; let r = Net.R.find(q => q.cid === d.id); if (!r) { if (Net.R.length > 24) return; r = { cid: d.id, slot: -1, on: false, p: {}, n: null, x: 0, y: 0, q: -1, id: null, pk: 0 }; Net.R.push(r); }
    if (r.c !== c) { r.c = c; r.q = -1; r.n = null; } if (!(d.q > r.q)) return; r.q = d.q; r.last = performance.now(); r.lk = d.lk; r.h = d.h | 0; r.x = clamp(+d.x || 0, -1, 1); r.y = clamp(+d.y || 0, -1, 1);
    if (Array.isArray(d.got)) r.got = d.got;
    if (Array.isArray(d.b)) { if (r.n) Net.B.forEach((k, i) => { if (d.b[i] > r.n[i]) r.p[k] = true; }); if (r.n && d.b[5] > r.n[5] && r.on) onPause(); r.n = d.b; }
    if (d.pk !== r.pk && byId(d.pick) && Friends.has(byId(d.pick))) { r.pk = d.pk; r.id = d.pick; if (r.on) { slots[r.slot].id = d.pick; Net.redraw(); } }
    if (!r.on) Net.claim(r);
  },
  fill(slot, o) { for (const r of Net.R) if (r.on && r.slot === slot) { if (r.h & 1) o.hold = true; if (r.h & 2) o.blk = true; if (r.h & 4) o.jh = true; if (r.x || r.y) { o.x = r.x; o.y = r.y; } for (const k of Net.B) if (r.p[k]) { o[k] = true; r.p[k] = false; } } },
  tick(now) {   // main screen, once per drawn frame
    if (!Net.host) return; for (const r of Net.R) if (r.on && now - r.last > 3500) Net.drop(r); if (now - Net.sent < 31) return; Net.sent = now; const on = Net.R.filter(r => r.c && r.c.open && now - r.last < 3500); if (!on.length) { Net.evs = []; return; }
    const w = Net.pack(); for (const r of on) { delete w.L; if (w.lk && r.lk !== w.lk) w.L = G.st.lv; w.you = r.on ? r.slot : -1; w.me = r.on ? slots[r.slot].id : null; try { r.c.send(w); } catch (e) {} Net.sendMine(r); } Net.evs = [];
  },
  pack() {
    const r = v => Math.round(v * 10) / 10, w = { q: ++Net.seq }; if (G.mode === 'scene') { w.m = 'over'; w.tx = 'Story time! Watch the main screen.'; return w; } if (G.demo || G.theater || G.mode === 'menu' || G.mode === 'edit') { w.m = 'menu'; w.fr = Friends.list; return w; }
    w.m = G.mode; if (G.mode === 'over') { w.tx = G.story ? $('endT').textContent : $('rname').textContent + ' wins!'; return w; }
    w.g = [G.t, G.count, G.over, G.evT, EVENTS.indexOf(G.ev), G.roll ? [G.roll.t, G.roll.i] : 0, G.cut ? [G.f.indexOf(G.cut.f), G.cut.t] : 0, STAGES.indexOf(G.st), G.story ? 1 : 0, G.style, r(cam.sh)];
    w.f = G.f.map(f => [f.slot, f.c.id, f.cpu ? 1 : 0, r(f.x), r(f.y), r(f.vx), r(f.vy), f.face, f.ground ? 1 : 0, f.atk ? [f.atk.k, f.atk.t, f.atk.alt ? 1 : 0] : 0, f.stun, f.launch ? 1 : 0, f.dodge, f.inv, f.flash, f.ledge, f.crouch ? 1 : 0, Math.round(f.size * 100) / 100, r(f.pct), r(f.meter), f.stocks, f.dead, f.pow ? f.pow.t : -1, r(f.walk), f.beam || 0, f.strs ? f.strs.filter(o => o.stocks > 0 && !(o.dead > 0)).map(o => [r(o.x), r(o.y), o.size]) : 0, f.ride ? 1 : 0, f.pet ? [r(f.pet.x), r(f.pet.y), r(f.pet.vx), f.pet.face, f.pet.dash, f.pet.level, f.pet.kind || 0] : 0, f.hp || 0, f.pal ? [r(f.pal.x), r(f.pal.y), r(f.pal.vx), f.pal.face, f.pal.dash, f.pal.level, f.pal.kind] : 0, f.blk, f.dsh || 0, f.bump || 0]);
    if (G.multi) { if (G.scroll) w.sx = r(G.scroll.x); if (w.g[7] < 0) w.lk = G.st.key || (G.st.key = 'k' + Date.now().toString(36)); const b = G.bits.map((q, i) => q.t > 0 ? [i, q.t] : 0).filter(Boolean); if (b.length) w.bt = b; }
    { const j = G.f.map(f => f.wear || 0), q = JSON.stringify(j); if (q !== Net.wrK || (Net.wrN = (Net.wrN || 0) + 1) % 30 === 0) { Net.wrK = q; w.wr = j; } }   // costumes: only when they change, and every so often for late guests
    if (SAVE.draft && G.f.some(f => f.c.id === 'original')) w.dr = SAVE.draft;
    w.p = G.multi ? [] : G.plats.map((p, i) => p.mx ? [i, r(p.x)] : 0).filter(Boolean);
    w.s = shots.map(s => { const o = {}; for (const k of ['k', 'x', 'y', 'r', 'max', 'big', 't', 'd', 's', 'h', 'c', 'vx', 'vy', 'a', 'ok', 'gp']) if (s[k] !== undefined) o[k] = typeof s[k] === 'number' ? Math.round(s[k] * 100) / 100 : s[k]; return o; });
    const fresh = (a, n) => { const o = []; for (const p of a) if (!p.nt) { p.nt = 1; if (o.length < n) { const c = {}; for (const k in p) if (k !== 'nt') c[k] = typeof p[k] === 'number' ? Math.round(p[k] * 100) / 100 : p[k]; o.push(c); } } return o; }; w.x = fresh(fx, 26); w.o = fresh(pops, 8); if (fx.aim) w.am = [r(fx.aim.x), r(fx.aim.k), fx.aim.ok || 0]; w.e = Net.evs.slice(0, 8);
    if (G.story && S) w.S = { L: S.L.id, ...(S.L.pack ? S.L.pack() : {}), cx: S.cx || 0, e: S.en.map(e => [Math.round(e.seed * 1000), e.kind, r(e.x), r(e.y), e.face, e.flash, e.ground ? 1 : 0, r(e.t), e.stun, e.st, e.n, r(e.vy), e.mad ? 1 : 0, r(e.pct), r(e.hp)]), i: S.items.filter(i => Math.abs(i.x - cam.x) < 1500).map(i => [i.k, Math.round(i.x), Math.round(i.y), i.t % 6283, i.drop ? 1 : 0, i.hatch || 0]), l: S.lock ? S.L.waves.indexOf(S.lock) : -1, v: S.lives, g: S.got, o: S.go, d: S.done, c: S.clear, t: S.tips[0] || 0, b: S.boss ? Math.round(S.boss.seed * 1000) : 0, pt: SAVE.pet ? [SAVE.pet.lv, SAVE.pet.xp] : 0 };
    return w;
  },

  // ================= A PHONE OR TABLET THAT JOINED =================
  me: { q: 0, b: [0, 0, 0, 0, 0, 0], pick: null, pk: 0, x: 0, y: 0 }, cid: '', last: null, at: 0, gap: 34,
  async join(code) {
    code = (code || '').toUpperCase().replace(/[^A-Z]/g, ''); if (code.length !== 4) { $('nMsg').textContent = 'The code is 4 letters.'; return; } if (Net.R.some(r => r.on)) { $('nMsg').textContent = 'Other devices have joined this one, so it has to stay the main screen.'; return; }
    Net.host = false; if (Net.peer) { try { Net.peer.destroy(); } catch (e) {} Net.peer = null; }
    Net.guest = true; Net.code = code; Net.muteMusic(); show('guest'); Net.panel('Connecting to ' + code + '...'); try { Net.cid = sessionStorage.getItem('urs-cid') || ''; } catch (e) {} if (!Net.cid) { Net.cid = Math.random().toString(36).slice(2, 12); try { sessionStorage.setItem('urs-cid', Net.cid); } catch (e) {} }
    if (Net.blocked()) { Net.panel('This copy of the game is not allowed to connect. Open it from its own web page instead.'); return; } try { await Net.load(); } catch (e) { Net.panel('Could not load. Check the internet and reload the page.'); return; } Net.dial(); Net.awake();
  },
  hangUp() { clearTimeout(Net.retry); clearTimeout(Net.wait); Net.con = null; if (Net.peer) { const p = Net.peer; Net.peer = null; try { p.destroy(); } catch (e) {} } },
  dial() {   // two steps: look the code up online, then link straight to the main screen. Either one can be blocked, so say which
    Net.hangUp(); const run = Net.run = {}, live = () => Net.run === run; let found = false;
    const again = (m, ms = 2500) => { if (!live()) return; Net.run = null; Net.hangUp(); Net.toMenu(); Net.panel(m); Net.retry = setTimeout(Net.dial, ms); };
    const stuck = () => { if (live() && found) Net.fixBox('gFix'); again(found ? (Net.fixed ? 'Still blocked. Tap Fix connection on the main screen too. Trying again...' : 'Found the main screen, but the link to it is blocked. Tap Fix connection here and on the main screen. Trying again...') : 'Could not look up the code. Check the internet on this device. Trying again...', 9000); };
    Net.lose = again; Net.wait = setTimeout(stuck, 15000); const p = Net.peer = new Peer(Net.cfg());
    p.on('open', () => {
      if (!live() || Net.con) return; found = true; const c = p.connect('ursmash-' + Net.code.toLowerCase(), { reliable: false, serialization: 'json' });
      c.on('open', () => { if (!live()) return; clearTimeout(Net.wait); Net.con = c; Net.at = performance.now(); Net.last = 0; $('gFix').hidden = true; Net.panel('Connected!'); }); c.on('data', w => { if (Net.con === c) Net.fromHost(w); });
      c.on('close', () => { if (Net.con === c) again('Lost the main screen. Trying again...'); else stuck(); });
    });
    p.on('error', e => { if (!live() || Net.con) return; if (e.type === 'peer-unavailable') again('No game with the code ' + Net.code + '. Check the main screen. Trying again...'); else stuck(); });
  },
  // ---- Fix connection: browsers hide a device's home network address from web pages, and some routers can't pass the
  // stand-in name along. They stop hiding it once the page may use the microphone. We ask, then switch it straight off: no sound is used.
  fixed: false,
  fixBox(id) { const b = $(id); if (!b.hidden) return; b.hidden = false; if (!Net.fixed) b.lastChild.textContent = 'Do this on both devices. Your browser will ask about the microphone. The game turns it off right away and never records or sends sound. Allowing it lets the devices see each other on your Wi-Fi.'; },
  async fix(id) {
    const say = m => { $(id).lastChild.textContent = m; }, manual = ' Tap the icon to the left of the web address, open the site settings, set Microphone to Allow, then reload this page.' + (Net.guest ? '' : ' You will get a new code to scan.');
    try { const s = await navigator.mediaDevices.getUserMedia({ audio: true }); s.getTracks().forEach(t => t.stop()); }
    catch (e) { const ok = await Net.allowed(); if (!ok) { say((e.name === 'NotFoundError' ? 'This device has no microphone, so the browser did not ask.' : 'The browser said no.') + manual); return; } }
    Net.fixed = true; Net.showIp(id); if (Net.guest) { Net.panel('Connecting to ' + Net.code + '...'); Net.dial(); }
  },
  async allowed() { try { return (await navigator.permissions.query({ name: 'microphone' })).state === 'granted'; } catch (e) { return false; } },
  async showIp(id) { const a = await Net.ip(); $(id).lastChild.textContent = (a.length ? 'Done here. This device is ' + a.join(' or ') + '. The first three numbers should match on both devices; if not, they are on different networks.' : 'Done here, but this browser still hides its address.') + (Net.guest ? ' Now do the same on the main screen.' : ' Now do the same on the phone or iPad.'); },
  ip: () => new Promise(ok => { const p = new RTCPeerConnection(), a = new Set(), end = () => { p.close(); ok([...a]); }; p.createDataChannel('x'); p.onicecandidate = e => { if (!e.candidate) return end(); const v = e.candidate.candidate.split(' ')[4]; if (/^\d+\.\d+\.\d+\.\d+$/.test(v)) a.add(v); }; p.createOffer().then(o => p.setLocalDescription(o)); setTimeout(end, 3000); }),
  muteMusic() { Sound.song = () => {}; try { window.Game.Music.setVolume(0); } catch (e) {} },
  panel(m) { $('gMsg').textContent = m; },
  known(a) { if (!Array.isArray(a) || a.join() === Friends.seen.join()) return; Friends.seen = a.filter(q => typeof q === 'string').slice(0, 20); [...$('gTiles').children].forEach((b, i) => { b.hidden = !!FIGHTERS[i].needs && !Friends.seen.includes(FIGHTERS[i].id); }); },
  toMenu() { if (!G.demo) { demo(); } if ($('guest').hidden && $('ctl').hidden) show('guest'); },
  fromHost(w) {
    if (w && Array.isArray(w.my)) { Net.takeMine(w.my); return; }
    if (!w || !(w.q > (Net.last || 0))) return; Net.last = w.q; { const t = performance.now(); Net.gap = lerp(Net.gap, clamp(t - Net.at, 30, 120), 0.1); Net.at = t; } Net.slot = w.you; $('gYou').textContent = w.you < 0 ? 'All seats are full' : 'You are Player ' + (w.you + 1); if (w.me && !Net.me.pick) Net.mine(w.me);
    if (w.fr) Net.known(w.fr);
    const seated = w.f && w.f.some(f => f[0] === w.you); if (w.m === 'menu' || w.m === 'over' || !seated && !w.f) { Net.toMenu(); Net.panel(w.you < 0 ? 'Someone has to leave before you can play.' : w.m === 'over' ? w.tx + (w.tx.startsWith('Story time') ? '' : ' Pick a fighter for the next one.') : 'Pick your fighter. Player 1 starts the game on the main screen.'); return; }
    if (!$('guest').hidden) show(null); Net.unpack(w); G.wait = seated ? '' : 'You are in the next round!';
  },
  mine(id) { Net.me.pick = id; [...$('gTiles').children].forEach((b, i) => b.classList.toggle('me', FIGHTERS[i].id === id)); },
  unpack(w) {
    if (w.L && w.lk && Net.lk !== w.lk) { Net.lst = Maps.build(w.L, 'net'); Net.lk = w.lk; } if (w.lk && Net.lk !== w.lk) return;   // a map made by a player: wait until it arrives
    const g = w.g, st = w.lk ? Net.lst : STAGES[g[7]], story = !!g[8], lv = w.S && LEVELS[w.S.L] || NOTEBOOK; if (G.demo || (story && S && S.L !== lv) || G.st !== st || G.story !== story || g[0] < G.t - 200) { G.demo = false; G.theater = false; G.f = []; G.st = st; G.story = story; fx = []; pops = []; shots = []; S = null; G.plats = story ? Story.plats(lv) : st.plats.map(p => ({ ...p, bx: p.x, dx: 0 })); cam.x = w.f[0] ? w.f[0][3] : 0; cam.y = -170; G.bits = story ? Story.bits(lv) : []; G.multi = !story && !!st.multi; if (!story) Maps.begin(st); }
    G.mode = w.m; [G.t, G.count, G.over, G.evT] = g; G.ev = EVENTS[g[4]] || {}; G.roll = g[5] ? { t: g[5][0], i: g[5][1] } : null; G.style = g[9]; cam.sh = Math.max(cam.sh, g[10]);
    const now = performance.now(), go = (o, x, y) => { if (o.x === undefined || Math.hypot(x - o.x, y - o.y) > 260) { o.x = x; o.y = y; } o.ax = o.x; o.ay = o.y; o.bx2 = x; o.by2 = y; o.at = now; };
    Draft.net = w.dr || null; G.f = w.f.map(a => { const f = G.f.find(q => q.slot === a[0]) || { slot: a[0] }; f.c = byId(a[1]) || FIGHTERS[0]; f.cpu = !!a[2]; go(f, a[3], a[4]); f.vx = a[5]; f.vy = a[6]; f.face = a[7]; f.ground = a[8] ? G.plats[0] : null; f.atk = a[9] ? { k: a[9][0], d: ATK[a[9][0]], t: a[9][1], alt: a[9][2] } : null; [f.stun, f.launch, f.dodge, f.inv, f.flash, f.ledge, f.crouch, f.size, f.pct, f.meter, f.stocks, f.dead] = a.slice(10, 22); f.pow = a[22] >= 0 ? { t: a[22] } : null; f.walk = a[23]; f.beam = a[24]; f.strs = a[25] ? a[25].map(q => ({ x: q[0], y: q[1], size: q[2], stocks: 1 })) : null; f.ride = !!a[26];
      if (a[27]) { const p = f.pet || (f.pet = {}); go(p, a[27][0], a[27][1]);[p.vx, p.face, p.dash, p.level, p.kind] = a[27].slice(2); } else f.pet = null; if (a[29]) { const p = f.pal || (f.pal = {}); go(p, a[29][0], a[29][1]);[p.vx, p.face, p.dash, p.level, p.kind] = a[29].slice(2); } else f.pal = null; f.hp = a[28]; f.blk = a[30] || 0; f.dsh = a[31] || 0; f.bump = a[32] || 0; return f; }); G.f.forEach((f, i) => { if (w.wr) Net.wrG = w.wr; f.wear = Net.wrG && Net.wrG[i] || null; });
    G.cut = g[6] ? { f: G.f[g[6][0]], t: g[6][1], at: now, t0: g[6][1] } : null; for (const [i, x] of w.p) if (G.plats[i]) G.plats[i].x = x; if (G.multi) { if (G.scroll && isFinite(w.sx)) go(G.scroll, w.sx, 0); for (const [i, q] of w.bt || []) if (G.bits[i]) G.bits[i].t = q; Maps.place(); } shots = w.s; const aim = w.am ? { x: w.am[0], k: w.am[1], ok: w.am[2] || 0 } : null; fx.push(...w.x); fx.aim = aim; pops.push(...w.o);
    for (const [k, ...a] of w.e || []) if (typeof Sound[k] === 'function' && Net.snd.includes(k)) Sound[k](...a);
    if (story && w.S) { const s = w.S, old = S ? S.en : []; if (!w.S.pt) Net.pet = null; S = { L: lv, en: s.e.map(a => { const e = old.find(q => q.uid === a[0]) || { uid: a[0], seed: a[0] / 1000 }; e.kind = a[1]; go(e, a[2], a[3]);[e.face, e.flash, e.ground, e.t, e.stun, e.st, e.n, e.vy, e.mad, e.pct, e.hp] = a.slice(4); e.size = FOES[e.kind].size; e.stocks = 1; return e; }), items: s.i.map(a => ({ k: a[0], x: a[1], y: a[2], t: a[3], drop: a[4], hatch: a[5] })), lock: s.l < 0 ? null : lv.waves[s.l], lives: s.v, got: s.g, go: s.o, done: s.d, clear: s.c, tips: s.t ? [s.t] : [], pages: [] }; S.cx = s.cx || []; S.boss = S.en.find(e => e.uid === s.b) || null; if (lv.unpack) lv.unpack(s); for (const p of G.plats) if (p.pi) p.y = p.by + Math.sin(G.t * 0.03 + p.x) * p.pi; Net.pet = s.pt ? { lv: s.pt[0], xp: s.pt[1] } : null; }
  },
  loop(now, dt) {   // replaces the normal game loop on a phone that joined
    const fr = Input.poll(), m = Net.me; if (!$('guest').hidden) { for (const p of fr) { let i = FIGHTERS.findIndex(f => f.id === m.pick); const n = i, cols = getComputedStyle($('gTiles')).gridTemplateColumns.split(' ').length; if (p.hit('r')) i++; if (p.hit('l')) i--; if (p.hit('d')) i += cols; if (p.hit('u')) i -= cols; if (i !== n) { const go = Math.sign(i - n); i = (i + FIGHTERS.length) % FIGHTERS.length; while (!Friends.has(FIGHTERS[i])) i = (i + go + FIGHTERS.length) % FIGHTERS.length; Net.mine(FIGHTERS[i].id); m.pk++; Sound.select(); } } }
    else for (const p of fr) if (p.hit('start')) m.b[5]++;
    const o = Input.get(0); Input.used(); let ch = Math.abs(o.x - m.x) > 0.08 || Math.abs(o.y - m.y) > 0.08 || (!o.x && m.x) || (!o.y && m.y); Net.B.forEach((k, i) => { if (o[k]) { m.b[i]++; ch = true; } }); const hd = (o.hold ? 1 : 0) | (o.blk ? 2 : 0) | (o.jh ? 4 : 0); if (hd !== m.h) { m.h = hd; ch = true; } m.x = o.x; m.y = o.y;
    if (Net.con && Net.con.open && (ch || now - Net.sent > 60)) { Net.sent = now; try { Net.con.send({ id: Net.cid, q: ++m.q, x: Math.round(m.x * 100) / 100, y: Math.round(m.y * 100) / 100, b: m.b.slice(), pick: m.pick, pk: m.pk, h: m.h, lk: Net.lk || '', got: Net.got || [] }); } catch (e) {} }
    if (Net.con && now - Net.at > 5000) Net.lose('Lost the main screen. Trying again...');
    acc += dt; let n = 0; while (acc >= 1000 / 60 && n < 5) { if (G.demo) step(); ticks++; acc -= 1000 / 60; n++; } if (n === 5) acc = 0;
    if (!G.demo) { const mv = q => { if (q.at === undefined) return; const k = Math.min(1.25, (now - q.at) / Net.gap); q.x = q.ax + (q.bx2 - q.ax) * k; q.y = q.ay + (q.by2 - q.ay) * k; }; if (G.mode === 'fight' && !G.cut) { for (const f of G.f) { mv(f); if (f.pet) mv(f.pet); if (f.pal) mv(f.pal); } if (S && G.story) S.en.forEach(mv); if (G.multi && G.scroll) { mv(G.scroll); Maps.place(); } } if (G.cut) G.cut.t = Math.min(CUT, G.cut.t0 + (now - G.cut.at) * 0.06); }
    render(ticks); if (!G.demo) { if (G.mode === 'pause') text('PAUSED', W / 2, H * 0.4, Math.min(W * 0.12, 80), '#ffe14d'); if (G.wait) text(G.wait, W / 2, H * 0.3, Math.min(W * 0.05, 30), '#fff'); const f = G.f.find(q => q.slot === Net.slot); if (f) { $('pw').style.setProperty('--p', f.meter + '%'); $('pw').classList.toggle('full', f.meter >= 100); } }
    else if (!$('guest').hidden) [...$('gTiles').children].forEach((b, i) => { if (ticks % FIGHTERS.length === i || FIGHTERS[i].id === m.pick) toCanvas(b.firstChild, () => { ctx.translate(86, 168); ctx.scale(0.98, 0.98); drawFighter(dummy(FIGHTERS[i], { slot: i, win: FIGHTERS[i].id === m.pick }), ticks); }); });
  },
  snd: ['note', 'jump', 'swing', 'dodge', 'hit', 'ko', 'full', 'power', 'boom', 'tick']
};
for (const k of Net.snd) { const f = Sound[k]; Sound[k] = (...a) => { if (Net.host && Net.evs.length < 8 && !G.demo) Net.evs.push([k, ...a]); f(...a); }; }
FIGHTERS.forEach(c => { const b = document.createElement('button'); b.className = 'tile'; b.style.setProperty('--c', c.color); b.style.setProperty('--b', c.bg[0]); b.setAttribute('aria-label', c.name); b.innerHTML = `<canvas width="176" height="176"></canvas><span>${c.name}</span>`; b.hidden = !!c.needs; b.onclick = () => { Net.mine(c.id); Net.me.pk++; Sound.select(); }; $('gTiles').append(b); });
for (const id of ['nFix', 'gFix']) $(id).firstChild.onclick = () => Net.fix(id);
Net.allowed().then(y => { Net.fixed = y; if (y) for (const id of ['nFix', 'gFix']) Net.showIp(id); });
$('phones').onclick = () => Net.open(); $('nGo').onclick = () => Menu.open(); $('nJoinGo').onclick = () => Net.join($('nIn').value); $('nIn').onkeydown = e => { if (e.key === 'Enter') Net.join($('nIn').value); };
$('gLeave').onclick = () => { location.href = location.pathname; };
{ const j = new URLSearchParams(location.search).get('j'); if (j) addEventListener('load', () => Net.join(j)); }

// ================= joined phones: the main screen sends its home-made fighters over in small pieces =================
Net.sendMine = r => {   // one piece per message, over and over until that phone says it has them
  const need = G.f.map(f => f.c).filter((c, i, a) => c.mine && !c.raw && a.indexOf(c) === i && !(r.got || []).includes(c.id + '@' + c.mine.ver)); if (!need.length) return; const c = need[0], s = c.str || (c.str = JSON.stringify({ ch: { ...c.mine, story: {} }, cfg: c.cfg })), n = Math.ceil(s.length / 7000); r.pc = ((r.pc || 0) + 1) % n; try { r.c.send({ my: [c.id, c.mine.ver, r.pc, n, s.slice(r.pc * 7000, r.pc * 7000 + 7000)] }); } catch (e) {}
};
Net.takeMine = a => {
  const [id, ver, i, n, s] = a, key = id + '@' + ver; if (typeof s !== 'string' || !(n > 0 && n < 400) || (Net.got || []).includes(key)) return; const q = Mine.far[key] || (Mine.far[key] = { n: 0, p: [] }); if (q.p[i] === undefined) { q.p[i] = s; q.n++; } if (q.n < n) return;
  try { const o = JSON.parse(q.p.join('')), ch = Kit.norm(o.ch); ch.ver = ver; const F = Mine.fighter(ch, o.cfg || {}); if (F.id !== id) throw 0; const k = FIGHTERS.findIndex(f => f.id === id); if (k >= ROSTER) FIGHTERS[k] = F; else FIGHTERS.push(F); LOOK[id] = 0; Net.got = [...(Net.got || []).filter(x => !x.startsWith(id + '@')), key]; } catch (e) {} delete Mine.far[key];
};
