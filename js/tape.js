// =========================================================
// TAPE.JS - play your own songs in the game. The files are kept on this device (IndexedDB) and are never sent anywhere, not even to phones that join.
// Sound.song() in core.js asks Tape.take() first. The Songbook always keeps its own music, because that land moves in time with it.
// =========================================================
const Tape = {
  list: [], mode: 'off', order: [], at: -1, el: null, gain: null, url: null, fails: 0, want: false, prev: false, MODES: { off: 'Off', fight: 'In fights', all: 'Everywhere' },
  // ---- the shelf they are kept on ----
  db: () => new Promise((ok, no) => { const r = indexedDB.open('urs-songs', 1); r.onupgradeneeded = () => r.result.createObjectStore('s', { keyPath: 'id', autoIncrement: true }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }),
  async io(how, fn) { const d = await Tape.db(); try { return await new Promise((ok, no) => { const t = d.transaction('s', how), q = fn(t.objectStore('s')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } },
  save() { try { localStorage.setItem('urs-tape', Tape.mode); } catch (e) {} },
  say: s => { $('tpSay').textContent = s; },
  test: f => new Promise(ok => { const a = new Audio(), u = URL.createObjectURL(f), end = v => { clearTimeout(T); a.onloadedmetadata = a.onerror = null; a.removeAttribute('src'); URL.revokeObjectURL(u); ok(v); }, T = setTimeout(() => end(true), 7000); a.preload = 'metadata'; a.onloadedmetadata = () => end(a.duration > 0); a.onerror = () => end(false); a.src = u; }),
  async add(files) {
    let good = 0, bad = [], full = false; Tape.say('Adding...'); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    for (const f of files) { if (!await Tape.test(f)) { bad.push(f.name); continue; } const s = { name: f.name.replace(/\.[^.]+$/, '').replace(/_/g, ' ').slice(0, 70), blob: f }; try { s.id = await Tape.io('readwrite', o => o.add(s)); Tape.list.push(s); good++; } catch (e) { full = true; break; } }
    const first = good && Tape.mode === 'off'; if (first) { Tape.mode = 'fight'; Tape.save(); } Tape.shuffle();
    Tape.say(full ? 'This device is out of room for songs. Take one off and try again.' : (good ? `Added ${good} song${good > 1 ? 's' : ''}.${first ? ' Yours play in fights now.' : ''} ` : '') + (bad.length ? `This one will not play here: ${bad[0]}${bad.length > 1 ? ' (and ' + (bad.length - 1) + ' more)' : ''}. Songs saved inside a music app are locked to that app. MP3 files work best.` : good ? pick(['Excellent taste. Probably.', 'The game is pretending not to be jealous.', 'Oh, we are playing THIS now? Okay.']) : ''));
    Tape.draw(); Sound.song(Sound.now);
  },
  async drop(s) { try { await Tape.io('readwrite', o => o.delete(s.id)); } catch (e) { Tape.say('That did not work. Try again.'); return; } const cur = Tape.now === s; Tape.list = Tape.list.filter(q => q !== s); Tape.shuffle(); Tape.say(s.name + ' is off the list.'); if (cur) { Tape.stop(true); Tape.prev = false; } Tape.draw(); Sound.song(Sound.now); },
  // ---- playing ----
  shuffle() { Tape.order = Tape.list.map((s, i) => i); for (let i = Tape.order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [Tape.order[i], Tape.order[j]] = [Tape.order[j], Tape.order[i]]; } Tape.at = Tape.now ? Tape.order.indexOf(Tape.list.indexOf(Tape.now)) : -1; },
  mine(n) { if (!Tape.list.length || Net.guest) return false; if (Tape.prev) return !$('juke').hidden; if (Tape.mode === 'off' || String(n).startsWith('song') || !$('juke').hidden && Juke.on) return false; return Tape.mode === 'all' || !(n === 7 || n === 5 || n === 'map'); },
  take(n, v) {   // true: yours is playing, so the game's own tune stays quiet
    const on = Tape.mine(n); Tape.want = on && v > 0; if (!Tape.want) { if (Tape.el) Tape.el.pause(); return on; } if (!Tape.el) Tape.wire(); Tape.gain.gain.setTargetAtTime(v * 1.5, Sound.ac.currentTime, 0.05);
    if (!Tape.now) Tape.next(); else if (Tape.el.paused && !document.hidden) Tape.go(); return true;
  },
  wire() { const a = Tape.el = new Audio(), C = Sound.ac; Tape.gain = C.createGain(); C.createMediaElementSource(a).connect(Tape.gain); Tape.gain.connect(C.destination); a.onended = () => { if (Tape.prev) Tape.prev = false; Tape.next(); }; a.onplaying = () => { Tape.fails = 0; }; a.onerror = () => { if (a.getAttribute('src') && ++Tape.fails < Tape.list.length) Tape.next(); else if (a.getAttribute('src')) { Tape.mode = 'off'; Tape.prev = false; Tape.say('Those songs stopped working on this device. Try adding them again.'); Tape.draw(); Sound.song(Sound.now); } }; },
  load(s) { if (Tape.url) URL.revokeObjectURL(Tape.url); Tape.now = s; Tape.url = URL.createObjectURL(s.blob); Tape.el.src = Tape.url; Tape.go(); Tape.draw(); },
  go() { const p = Tape.el.play(); if (p) p.catch(() => {}); },
  next() { if (!Tape.list.length || !Tape.el) return; if (++Tape.at >= Tape.order.length) { const last = Tape.now; Tape.now = null; Tape.shuffle(); Tape.at = 0; if (Tape.order.length > 1 && Tape.list[Tape.order[0]] === last) Tape.order.push(Tape.order.shift()); } Tape.load(Tape.list[Tape.order[Tape.at]]); },
  stop(all) { if (Tape.el) { Tape.el.pause(); if (all) { Tape.el.removeAttribute('src'); Tape.el.load(); } } if (all) Tape.now = null; },
  hear(s) { Sound.init(); if (Sound.muted) $('mute').click(); if (Tape.prev && Tape.now === s) { Tape.prev = false; Tape.draw(); Sound.song(Sound.now); return; } Tape.prev = true; Juke.on = null; Juke.draw(); if (!Tape.el) Tape.wire(); Tape.now = s; Tape.at = Tape.order.indexOf(Tape.list.indexOf(s)); Tape.load(s); Sound.song(Sound.now); Tape.draw(); },
  // ---- the panel on the Sound screen ----
  draw() {
    $('tpMode').textContent = 'Play mine: ' + Tape.MODES[Tape.mode]; $('tpMode').hidden = !Tape.list.length; const box = $('tpList'); box.textContent = '';
    for (const s of Tape.list) { const d = document.createElement('div'), b = document.createElement('button'), x = document.createElement('button'), on = Tape.prev && Tape.now === s; b.textContent = (on ? '■ ' : '▶ ') + s.name; b.classList.toggle('on', on); b.setAttribute('aria-label', (on ? 'Stop ' : 'Play ') + s.name); b.onclick = () => Tape.hear(s); x.textContent = 'Remove'; x.setAttribute('aria-label', 'Remove ' + s.name); x.onclick = () => Tape.drop(s); d.append(b, x); box.append(d); }
    for (const b of document.querySelectorAll('.tpNext')) { b.hidden = !Tape.want || Tape.list.length < 2; b.title = Tape.now ? Tape.now.name : ''; }
  },
  async build() {
    try { Tape.mode = localStorage.getItem('urs-tape') || 'off'; } catch (e) {} if (!Tape.MODES[Tape.mode]) Tape.mode = 'off'; if (!('indexedDB' in window)) { $('tape').hidden = true; return; }
    $('tpAdd').onclick = () => { Sound.init(); Sound.select(); $('tpFile').click(); }; $('tpFile').onchange = () => { const f = [...$('tpFile').files]; $('tpFile').value = ''; if (f.length) Tape.add(f); };
    $('tpMode').onclick = () => { const k = Object.keys(Tape.MODES); Tape.mode = k[(k.indexOf(Tape.mode) + 1) % 3]; Tape.prev = false; Juke.on = null; Juke.draw(); Tape.save(); Tape.say({ off: "Back to the game's own music.", fight: "Yours in every fight and land. The game's own on the menus.", all: 'Yours everywhere.' }[Tape.mode] + (Tape.mode === 'off' ? '' : ' The Songbook keeps its own, because the whole land moves to the beat.')); Tape.draw(); Sound.song(Sound.now); };
    for (const m of document.querySelectorAll('.mix')) { const b = document.createElement('button'); b.className = 'tpNext'; b.textContent = 'Next song'; b.hidden = true; b.onclick = () => { Tape.next(); Tape.draw(); }; m.append(b); }
    document.addEventListener('visibilitychange', () => { if (!Tape.el) return; if (document.hidden) Tape.el.pause(); else if (Tape.want) Tape.go(); });
    try { Tape.list = await Tape.io('readonly', o => o.getAll()) || []; } catch (e) { Tape.list = []; } Tape.shuffle(); Tape.draw(); if (Tape.mode !== 'off' && Tape.list.length) Sound.song(Sound.now);
  }
};
Tape.build();
{ const p0 = Juke.play, o0 = Juke.open, b0 = $('jkBack').onclick; Juke.play = q => { Tape.prev = false; p0(q); Tape.draw(); }; Juke.open = () => { Tape.prev = false; o0(); Tape.draw(); }; $('jkBack').onclick = () => { Tape.prev = false; Juke.on = null; b0(); }; }
