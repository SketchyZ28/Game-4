// =========================================================
// LINES.JS - how thick every outline in the game is, in one place.
// THIN.k: 1 = the old thick lines, 0.45 = as fine as the character maker draws. Fighters made in the maker keep the thickness they were given there.
// =========================================================
const THIN = {
  k: 0.64, skip: 0, mode: '', seen: new Map(),   // mode: 'all' inside shape() and dot(), 'under' inside stroke(), where a dark line often lies under a bright one
  dark(c) { if (typeof c !== 'string') return false; let d = THIN.seen.get(c); if (d === undefined) { d = false; if (c[0] === '#' && c.length === 7) { const n = parseInt(c.slice(1), 16); d = (n >> 16) * 0.2126 + (n >> 8 & 255) * 0.7152 + (n & 255) * 0.0722 < 92; } if (THIN.seen.size > 900) THIN.seen.clear(); THIN.seen.set(c, d); } return d; },
  to(w, c) { if (THIN.k >= 1 || w < 0.8 || !(THIN.mode === 'all' || THIN.dark(c))) return w; const q = 1 - THIN.k; return THIN.mode === 'under' ? w - Math.min(w * q * 0.45, q * 3.4) : Math.max(Math.min(w, 0.75), w - Math.min(w * q, q * 5.6)); }
};
for (const m of ['stroke', 'strokeRect']) { const P = CanvasRenderingContext2D.prototype, old = P[m]; P[m] = function (...a) { if (THIN.skip) return old.apply(this, a); const w = this.lineWidth, n = THIN.to(w, this.strokeStyle); if (n === w) return old.apply(this, a); this.lineWidth = n; old.apply(this, a); this.lineWidth = w; }; }
