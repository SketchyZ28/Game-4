// =========================================================
// PATHS.JS - the extra ways through each land: high paths, hidden rooms, swinging things and treasure chests.
// The pieces themselves (climb, secret, cave, swing, chests, high, low) are explained in routes.js. Load this after all the lands.
// To give another land its own: add() some platforms, gems and pieces here.
// =========================================================
{
  const add = (L, o) => { for (const k in o) L[k] = Array.isArray(o[k]) ? [...(L[k] || []), ...o[k]] : o[k]; }, K = '#1c1420';

  // ---- The Lost Ruins: a vine up over the boulder, logs on ropes, and a crystal cave inside the big rock ----
  add(LEVELS.ruins, {
    high: -560, low: 210,
    climb: [[4850, -410, -10, 'vine'], [6300, -410, -20, 'vine'], [2640, -130, 270, 'vine'], [3200, -130, 270, 'vine']],
    plats: [[4920, -400, 260], [5300, -430, 180], [5660, -400, 180], [6090, -400, 440], [2920, 280, 620]],
    swing: [[1395, -560, 440, 'log', 0, 0.62], [5140, -860, 390, 'log', 1.2, 0.46], [5480, -860, 390, 'log', 3.4, 0.5]],
    secret: [[5910, -640, 6250, -384, 'carving']], cave: [[2712, 70, 3130, 292, 'crystal']], chests: [[6080, -400], [2920, 280]],
    gems: [[4880, -460, 4], [5250, -500, 4], [5600, -470, 4], [5990, -450, 3], [6120, -450, 3], [2760, 230, 4], [2980, 230, 4]],
    cover(k, x, y, w, h) {
      ctx.fillStyle = '#7a6850'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = K; ctx.lineWidth = 7; ctx.strokeRect(x, y, w, h); for (let q = 1; q < 4; q++) stroke([[x + 6, y + q * h / 4], [x + w - 6, y + q * h / 4]], 'rgba(28,20,32,.35)', 4); const cx = x + w / 2, cy = y + h * 0.5;
      shape([[cx - 78, cy + 74], [cx - 86, cy - 66], [cx - 40, cy - 96], [cx + 40, cy - 96], [cx + 86, cy - 66], [cx + 78, cy + 74]], '#a08a66', 6, K); for (const s of [-1, 1]) { shape([[cx + s * 20, cy - 38], [cx + s * 58, cy - 46], [cx + s * 54, cy - 10], [cx + s * 24, cy - 10]], '#20131a', 4, K); dot(cx + s * 39, cy - 26, 6, '#7fffd0'); } shape([[cx - 11, cy - 20], [cx + 11, cy - 20], [cx + 17, cy + 16], [cx - 17, cy + 16]], '#8d7a58', 4, K); shape([[cx - 46, cy + 34], [cx + 46, cy + 34], [cx + 38, cy + 58], [cx - 38, cy + 58]], '#20131a', 4, K); for (let q = -3; q < 4; q++) stroke([[cx + q * 12, cy + 34], [cx + q * 12, cy + 57]], '#a08a66', 4); ctx.fillStyle = '#6f9f48'; ctx.beginPath(); ctx.ellipse(cx - 44, cy - 92, 40, 13, -0.2, 0, 7); ctx.fill();
    },
    room(k, x, y, w, h, t) {
      ctx.fillStyle = '#1c2630'; ctx.beginPath(); ctx.moveTo(x, y + h); for (let i = 0; i <= 12; i++) ctx.lineTo(x + w * i / 12, y + 24 - Math.sin(i / 12 * 3.14) * 20 + seeded(i) * 16); ctx.lineTo(x + w, y + h); ctx.fill(); ctx.strokeStyle = K; ctx.lineWidth = 6; ctx.stroke(); for (let i = 0; i < 9; i++) { const a = x + 24 + i * (w - 48) / 8, up = i % 2, L = 34 + seeded(i + 3) * 40, c = ['#7fffd0', '#8fc4ff', '#ff9ad4'][i % 3], b = up ? y + 22 : y + h - 8, d = up ? 1 : -1; glow(a, b + d * L * 0.5, 46 + Math.sin(t * 0.05 + i) * 8, ['rgba(127,255,208,.4)', 'rgba(143,196,255,.4)', 'rgba(255,154,212,.4)'][i % 3]); shape([[a - 11, b], [a - 7, b + d * L * 0.6], [a, b + d * L], [a + 8, b + d * L * 0.55], [a + 11, b]], c, 4, K); stroke([[a - 3, b + d * 6], [a - 1, b + d * L * 0.6]], 'rgba(255,255,255,.75)', 3); }
    }
  });

  // ---- Goldgate Castle: chains up to the ramparts, spiked balls, a locked-up tower room, and the cellar ----
  add(LEVELS.castle, {
    high: -580, low: 200,
    climb: [[4790, -430, -10, 'chain'], [6910, -420, -10, 'chain'], [2790, -80, 250, 'ladder'], [3180, -80, 250, 'ladder']],
    plats: [[4880, -420, 260], [5890, -430, 240], [6680, -420, 500], [2985, 260, 480, 1]], lift: [[5230, -430, 140, 80, 0.02], [5560, -450, 140, 70, 0.017], [6240, -440, 140, 80, 0.021]],
    swing: [[3370, -560, 430, 'mace', 0.6, 0.6], [5400, -900, 400, 'mace', 0, 0.42], [6070, -900, 410, 'mace', 2.2, 0.46]],
    secret: [[6470, -650, 6860, -404, 'tower']], cave: [[2752, 40, 3222, 272, 'cellar']], chests: [[6660, -420], [2985, 260]],
    gems: [[4830, -480, 4], [5180, -500, 3], [5510, -520, 3], [5830, -490, 4], [6190, -510, 3], [6530, -470, 3], [6730, -470, 3], [2850, 210, 3], [3060, 210, 3]],
    cover(k, x, y, w, h) {
      ctx.fillStyle = '#7f72b8'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(29,19,54,.35)'; ctx.lineWidth = 4; ctx.beginPath(); for (let q = 0; q * 42 < h; q++) { ctx.moveTo(x, y + q * 42); ctx.lineTo(x + w, y + q * 42); for (let c = 0; c * 84 < w; c++) { const a = x + c * 84 + (q & 1) * 42; if (a < x + w) { ctx.moveTo(a, y + q * 42); ctx.lineTo(a, Math.min(y + h, y + q * 42 + 42)); } } } ctx.stroke(); ctx.strokeStyle = '#1d1336'; ctx.lineWidth = 7; ctx.strokeRect(x, y, w, h); for (let q = 0; q < 5; q++) { ctx.fillStyle = '#7f72b8'; ctx.fillRect(x - 6 + q * (w - 44) / 4, y - 40, 56, 42); ctx.strokeRect(x - 6 + q * (w - 44) / 4, y - 40, 56, 40); }
      const cx = x + w / 2; shape([[cx - 44, y + h - 40], [cx - 44, y + 100], [cx, y + 44, cx + 44, y + 100], [cx + 44, y + h - 40]], '#1d1336', 6, '#1d1336'); for (const q of [-22, 0, 22]) stroke([[cx + q, y + 78], [cx + q, y + h - 42]], '#ffd24a', 6); for (const s of [-1, 1]) shape([[cx + s * 100 - 30, y + 46], [cx + s * 100 + 30, y + 46], [cx + s * 100 + 30, y + 150], [cx + s * 100, y + 124], [cx + s * 100 - 30, y + 150]], '#c43a5a', 5, '#1d1336');
    },
    room(k, x, y, w, h, t) {
      const N = '#1d1336'; ctx.fillStyle = '#2a1f4a'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(140,110,210,.25)'; ctx.lineWidth = 3; ctx.beginPath(); for (let q = 1; q * 40 < h; q++) { ctx.moveTo(x, y + q * 40); ctx.lineTo(x + w, y + q * 40); } ctx.stroke(); ctx.strokeStyle = N; ctx.lineWidth = 7; ctx.strokeRect(x, y, w, h);
      for (const [q, r] of [[0.24, 44], [0.4, 38], [0.74, 46]]) { const a = x + w * q, b = y + h - 12 - r; dot(a, b, r, '#a86a3a', 5); dot(a, b, r * 0.76, '#c48a50', 4); for (const c of [-0.4, 0, 0.4]) stroke([[a + c * r, b - r * 0.66], [a + c * r, b + r * 0.66]], 'rgba(60,30,20,.5)', 3); dot(a, b + r * 0.3, 5, N); } glow(x + w * 0.58, y + 66, 90 + Math.sin(t * 0.2) * 8, 'rgba(255,190,90,.6)'); shape([[x + w * 0.58 - 5, y + 98], [x + w * 0.58 + 5, y + 98], [x + w * 0.58 + 4, y + 72], [x + w * 0.58 - 4, y + 72]], '#fff4dc', 3, N); shape([[x + w * 0.58 - 6, y + 70], [x + w * 0.58, y + 48 + Math.sin(t * 0.4) * 3], [x + w * 0.58 + 6, y + 70]], '#ffb52e', 2, N);
    }
  });
  add(LEVELS.cook, { chests: [[3010, -70], [6300, -430]] });
}
