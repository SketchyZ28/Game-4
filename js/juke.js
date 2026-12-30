// THE MUSIC ROOM: play any tune in the game. A boss tune opens up once you have met that boss.
Soundtrack.sung = id => record(id).cleared > 0;   // a finished duet stays finished
const Juke = {
  back: 'menu',
  met(id) { SAVE.heard = { ...SAVE.heard, [id]: 1 }; keep(); },
  has: s => !s.bad || !!(SAVE.heard && SAVE.heard[s.id]) || record(s.tune).cleared > 0,
  open() { Soundtrack.heat = 1; show('juke'); $('jkSay').textContent = 'Pick a tune. The game has opinions about all of them.'; Juke.on = null; Juke.draw(); },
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
// ---- the mixer: the same sliders on this screen, the pause screen and Controls ----
const Mixer = {
  rows: [['vol', 'Music', 1], ['sfx', 'Sound effects', 1], ['back', 'Fight behind the menu', 0.15]],
  show() { for (const i of document.querySelectorAll('.mix input')) { const [k, , d] = Mixer.rows[i.dataset.i], v = SAVE[k] === undefined ? d : SAVE[k]; i.value = v; i.nextElementSibling.textContent = Math.round(v * 100) + '%'; } },
  set(k, v) { SAVE[k] = v; keep(); Mixer.show(); if (k === 'vol') Sound.song(Sound.now); },
  build() {
    for (const box of document.querySelectorAll('.mix')) {
      Mixer.rows.forEach(([k, n, d], i) => { const l = document.createElement('label'), s = document.createElement('span'), r = document.createElement('input'), o = document.createElement('b'); s.textContent = n; Object.assign(r, { type: 'range', min: 0, max: k === 'back' ? 1 : 2, step: 0.05 }); r.dataset.i = i; r.oninput = () => { Sound.init(); Mixer.set(k, +r.value); }; r.onchange = () => { if (k === 'sfx') Sound.try(); }; l.append(s, r, o); box.append(l); });
      const b = document.createElement('button'); b.textContent = 'Sound back to normal'; b.onclick = () => { for (const [k] of Mixer.rows) delete SAVE[k]; keep(); Mixer.show(); Sound.song(Sound.now); Sound.select(); }; box.append(b);
    } Mixer.show();
  }
};
Mixer.build();
{ const s0 = Story.step, m0 = startMatch; Story.step = () => { s0(); if (S) Juke.heat(); }; const b0 = Story.start; Story.start = (...a) => { b0(...a); if (G.mode === 'fight') Soundtrack.heat = 0; }; startMatch = function (...a) { Juke.calm = 0; if (!(a[2] || {}).demo) Soundtrack.heat = 1; return m0.apply(this, a); }; }
