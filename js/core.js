// =========================================================
// CORE.JS - canvas, screen size, small helpers, sound effects.
// Load this first.
// =========================================================
const BUILD = '2026-12-30e  v2.5';
window.Game = window.Game || { mode: 'battle' };
const cv = document.getElementById('c');
let ctx = cv.getContext('2d');           // the art functions draw to whatever ctx points at
const mainCtx = ctx;
let W = 0, H = 0, DPR = 1;
const SAFE = { l: 0, t: 0, r: 0, b: 0 };   // room for the notch and the status bar
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  const s = getComputedStyle(document.documentElement); for (const k in SAFE) SAFE[k] = parseFloat(s.getPropertyValue('padding-' + { l: 'left', t: 'top', r: 'right', b: 'bottom' }[k])) || 0;
}
addEventListener('resize', resize); resize();

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const seeded = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function servo(x, y, r, col = '#546e7a') {
  ctx.fillStyle = '#15171c'; ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = '#cfd8dc'; ctx.beginPath(); ctx.arc(x, y, r * 0.35, 0, 7); ctx.fill();
}

// ---- sound: starts on the first tap / key / button ----
const Sound = (() => {
  let AC = null, muted = false, song = 7;
  const music = () => window.Game.Music;
  function init() {
    if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    playSong(song);
  }
  // n is a number (the first ten songs, music.js) or a name from songs.js
  const level = () => muted ? 0 : 0.2 * (typeof SAVE === 'undefined' || SAVE.vol === undefined ? 1 : SAVE.vol);
  function playSong(n) { song = n; if (AC && music()) { const v = level(), s = typeof n === 'string' && window.Soundtrack.find(q => q.id === n); music().setVolume(v); if (v > 0) music().start(s ? s.no : typeof n === 'number' ? n : 7); } }
  function tone(f1, f2, dur, type = 'square', vol = 0.1) {
    if (!AC || muted) return;
    const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur);
  }
  function noise(dur, vol, freq) {
    if (!AC || muted) return;
    const n = Math.floor(AC.sampleRate * dur), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    s.buffer = b; s.connect(f); f.connect(g); g.connect(AC.destination); s.start();
  }
  return {
    init, song: playSong, get now() { return song; }, get muted() { return muted; },
    toggle() { muted = !muted; if (AC) playSong(song); return muted; },
    jump: () => tone(280, 560, 0.1, 'triangle', 0.09), swing: () => noise(0.09, 0.09, 2400), dodge: () => noise(0.13, 0.08, 1400),
    hit(d) { noise(0.06 + d * 0.008, 0.16 + d * 0.006, 500 + d * 60); tone(190 - d * 3, 50, 0.08 + d * 0.006, 'square', 0.07); },
    ko() { noise(0.7, 0.4, 700); tone(500, 40, 0.6, 'sawtooth', 0.12); },
    full() { [660, 880, 1320].forEach((f, i) => setTimeout(() => tone(f, f, 0.12, 'square', 0.05), i * 70)); },
    power() { tone(110, 880, 0.5, 'sawtooth', 0.1); noise(0.4, 0.15, 3000); },
    boom() { noise(0.5, 0.4, 900); tone(120, 28, 0.5, 'sine', 0.25); },
    tick: () => tone(900, 900, 0.03, 'square', 0.04), select: () => tone(520, 780, 0.07, 'square', 0.05)
  };
})();
