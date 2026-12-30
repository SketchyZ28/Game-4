// THE MUSIC ROOM: play any tune in the game. A boss tune opens up once you have met that boss.
const Juke = {
  back: 'menu',
  met(id) { SAVE.heard = { ...SAVE.heard, [id]: 1 }; keep(); },
  has: s => !s.bad || !!(SAVE.heard && SAVE.heard[s.id]) || record(s.tune).cleared > 0,
  open() { Soundtrack.heat = 1; show('juke'); $('jkVol').value = SAVE.vol === undefined ? 1 : SAVE.vol; $('jkSay').textContent = 'Pick a tune. The game has opinions about all of them.'; Juke.on = null; Juke.draw(); },
  draw() {
    const box = $('jkList'); box.textContent = '';
    for (const s of Soundtrack) if (!s.bad) {
      const d = document.createElement('div'), h = document.createElement('small'), land = LANDS.find(l => l.level === s.tune); h.textContent = land ? land.name : 'The Land'; d.append(h);
      for (const q of Soundtrack.filter(z => z.tune === s.tune)) { const b = document.createElement('button'), ok = Juke.has(q); b.textContent = ok ? q.title : '??? (go annoy this boss first)'; b.disabled = !ok; b.classList.toggle('on', Juke.on === q.id); b.onclick = () => Juke.play(q); d.append(b); }
      box.append(d);
    }
  },
  play(q) { Sound.init(); if (Sound.muted) $('mute').click(); Juke.on = q.id; Sound.song(q.id); $('jkSay').textContent = q.say; const l = [...$('jkList').querySelectorAll('button')], i = l.indexOf(document.activeElement); Juke.draw(); if (i >= 0) $('jkList').querySelectorAll('button')[i].focus({ preventScroll: true }); },
  // ---- the band digs in when a fight starts, and eases off when you are just walking ----
  calm: 0, heat() { const fight = !G.story || S.lock || S.en.some(e => e.stocks > 0 && G.f.some(f => !(f.dead > 0) && Math.abs(f.x - e.x) < 520)); Juke.calm = fight ? 200 : Juke.calm - 1; Soundtrack.heat = Juke.calm > 0 ? 1 : 0; }
};
$('jukeB').onclick = () => { Sound.select(); Juke.open(); }; $('jkBack').onclick = () => Menu.open();
$('jkVol').oninput = () => { SAVE.vol = +$('jkVol').value; keep(); Sound.song(Sound.now); };
{ const s0 = Story.step, m0 = startMatch; Story.step = () => { s0(); if (S) Juke.heat(); }; const b0 = Story.start; Story.start = (...a) => { b0(...a); if (G.mode === 'fight') Soundtrack.heat = 0; }; startMatch = function (...a) { Juke.calm = 0; if (!(a[2] || {}).demo) Soundtrack.heat = 1; return m0.apply(this, a); }; }
