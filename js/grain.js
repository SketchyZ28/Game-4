// =========================================================
// GRAIN.JS - texture for the ground, and grass. Both are made by the graphics card, from the same kind of noise as the sky. There are no picture files.
//  1. Grain: a tile of stone, earth, wood, metal and so on. Each is made ONCE, the first time a land needs it, and then it's only a pattern laid over the normal drawing.
//  2. Grass: one strip as wide as the screen, drawn every frame. Every piece of ground cuts what it needs from it. It bends in the wind, and around feet.
// If the phone can't do it, or it gets slow, the game looks the way it did before.
// =========================================================
const Grain = {
  ok: true, gl: null, cv: null, tiles: {}, live: false, mown: false, list: [], key: '', T: 0,
  // land: [texture, how strong, how far down it starts, size]
  LANDS: { ruins: [0, 0.62, 0, 1], castle: [0, 0.5, 38, 1], space: [8, 0.6, 0, 1], moon: [8, 0.5, 0, 1.2], ember: [8, 0.75, 0, 1], wood: [1, 0.7, 31, 1], garden: [1, 0.7, 20, 1], site: [4, 0.6, 0, 1], rooftop: [4, 0.5, 0, 1], scrapyard: [3, 0.75, 0, 1], harbor: [2, 0.6, 0, 1], kitchen: [2, 0.42, 26, 1], theater: [5, 0.55, 44, 1], music: [5, 0.5, 32, 1], candy: [7, 0.5, 30, 0.9], lake: [9, 0.5, 30, 1.3], atlas: [6, 0.5, 20, 1.2], album: [6, 0.32, 24, 1.2], flight: [6, 0.4, 24, 1.2], blue: [6, 0.35, 0, 1.3], paper: [6, 0.28, 16, 1.3] },
  // grass: h height, w width, s space between, lean, n noise (0 rolling, 1 patches, 2 tufts, 3 wild), c how much the noise matters, tip (0 plain, 1 seeds, 2 glowing, 3 flowers, 4 stripes), curl, wind, colors: root, blade, tip, ink
  GRASS: {
    jungle: { h: 84, w: 5, s: 13, lean: 0.42, n: 3, c: 0.8, tip: 3, curl: 1, wind: 0.6, col: ['#2c5a34', '#5f9c46', '#b4dc6a', '#1c2e1c'] },
    bug: { h: 66, w: 6.4, s: 13, lean: 0.3, n: 3, c: 0.85, tip: 0, curl: 0.8, wind: 0.6, col: ['#2f6a2c', '#5aaa3c', '#c4ee78', '#16301c'] },
    meadow: { h: 26, w: 3.2, s: 8.5, lean: 0.25, n: 0, c: 0.5, tip: 3, curl: 0.5, wind: 0.8, col: ['#4a8a42', '#7fbc5c', '#c8ec8a', '#2a4a22'] },
    dry: { h: 74, w: 3.3, s: 13, lean: 0.34, n: 2, c: 0.9, tip: 1, curl: 0.7, wind: 1.3, col: ['#8a4a20', '#d09040', '#f8d880', '#3a1e10'] },
    desert: { h: 42, w: 3, s: 13, lean: 0.5, n: 1, c: 1, tip: 1, curl: 0.8, wind: 0.7, col: ['#a8743a', '#d8ac5a', '#fff0b8', '#4a2e14'] },
    pine: { h: 54, w: 3.8, s: 11, lean: 0.2, n: 3, c: 0.7, tip: 0, curl: 0.3, wind: 0.6, col: ['#1e4438', '#3f7a5c', '#8ac49a', '#122820'] },
    weeds: { h: 52, w: 3.6, s: 14, lean: 0.5, n: 1, c: 1, tip: 1, curl: 1, wind: 0.8, col: ['#4a4a26', '#8a8a42', '#d8c878', '#241c12'] },
    marsh: { h: 60, w: 3.8, s: 14, lean: 0.24, n: 1, c: 1, tip: 1, curl: 0.4, wind: 1, col: ['#2a5a50', '#5f9a74', '#d8c088', '#12262a'] },
    moonlit: { h: 58, w: 3.4, s: 11, lean: 0.36, n: 3, c: 0.8, tip: 2, curl: 0.9, wind: 0.5, col: ['#22357a', '#5a7ad0', '#d8fbff', '#10183c'] },
    alien: { h: 64, w: 4.2, s: 15, lean: 0.55, n: 2, c: 1, tip: 2, curl: 1.8, wind: 0.35, col: ['#3a1e5a', '#8a4ac0', '#7affd8', '#170a26'] },
    ash: { h: 42, w: 3.6, s: 14, lean: 0.5, n: 1, c: 1, tip: 2, curl: 1, wind: 1, col: ['#1a1014', '#4a3038', '#ff9a3c', '#0c0608'] },
    sugar: { h: 36, w: 4.6, s: 15, lean: 0.4, n: 2, c: 0.8, tip: 4, curl: 1.8, wind: 0.5, col: ['#d84a8a', '#ff8ac0', '#ffffff', '#5a1a40'] }
  },
  GROWS: { garden: 'bug', ruins: 'jungle', wood: 'dry', atlas: 'meadow', scrapyard: 'weeds', harbor: 'marsh', lake: 'moonlit', space: 'alien', ember: 'ash', candy: 'sugar' },
  kind(p, st, ice) { if (ice || p.ice || p.w < 90) return ''; const k = Grain.GROWS[st.th || st.id]; return k === 'meadow' && G.story ? { 4: 'desert', 5: 'pine', 6: 'desert' }[p.sd] || k : k; },
  VS: 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }',
  // ---------------- the ground tiles: a height map lit from the top left. They repeat without a seam ----------------
  TILE: `
precision highp float; uniform float K;
float h(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float n(vec2 p, vec2 f){ p *= f; vec2 i = floor(p), q = fract(p); q = q*q*(3.0-2.0*q); return mix(mix(h(mod(i, f)), h(mod(i+vec2(1,0), f)), q.x), mix(h(mod(i+vec2(0,1), f)), h(mod(i+vec2(1,1), f)), q.x), q.y); }
float fbm(vec2 p, vec2 f){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p, f); f *= 2.0; a *= 0.5; } return s; }
vec3 vor(vec2 p, float f){ p *= f; vec2 i = floor(p), q = fract(p); float a = 9.0, b = 9.0, id = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), c = mod(i + g, f); float d = length(g + vec2(h(c), h(c + 71.0)) - q); if (d < a) { b = a; a = d; id = h(c + 19.0); } else if (d < b) b = d; } return vec3(a, b, id); }
float hgt(vec2 p){
  vec2 w = vec2(fbm(p, vec2(5.0)), fbm(p + 0.37, vec2(5.0))) * 0.09;
  if (K < 0.5) { vec3 v = vor(p + w, 4.0); return fbm(p, vec2(5.0)) * 0.9 + n(p, vec2(70.0)) * 0.1 + smoothstep(0.0, 0.07, v.y - v.x) * 0.2 - smoothstep(0.66, 0.86, n(p, vec2(34.0))) * 0.22; }
  if (K < 1.5) { vec3 v = vor(p + w * 0.5, 13.0); return fbm(p, vec2(7.0)) * 0.9 + n(p, vec2(90.0)) * 0.12 + (v.z > 0.62 ? sqrt(max(0.0, 0.16 - v.x * v.x)) * 1.1 : 0.0); }
  if (K < 2.5) { float r = sin(6.2832 * (p.y * 9.0 + 2.6 * fbm(p, vec2(2.0, 3.0)))); return r * 0.14 + fbm(p, vec2(3.0, 40.0)) * 0.5 - smoothstep(0.7, 0.9, n(p, vec2(5.0, 60.0))) * 0.25; }
  if (K < 3.5) { float r = smoothstep(0.46, 0.6, fbm(p, vec2(4.0))); return n(p, vec2(5.0, 190.0)) * 0.1 + r * (fbm(p, vec2(26.0)) * 0.9 - 0.25) + fbm(p, vec2(3.0)) * 0.2; }
  if (K < 4.5) { vec3 v = vor(p, 17.0); return fbm(p, vec2(4.0)) * 0.5 + n(p, vec2(130.0)) * 0.16 - (v.z > 0.55 ? smoothstep(0.2, 0.08, v.x) * 0.3 : 0.0); }
  if (K < 5.5) return fbm(p + vec2(w.x * 0.5, 0.0), vec2(11.0, 1.0)) * 1.1 + sin(p.x * 6.2832 * 80.0) * sin(p.y * 6.2832 * 80.0) * 0.035;
  if (K < 6.5) { vec3 a = vor(p + w * 0.4, 4.0), b = vor(p.yx + w, 7.0); return (a.y - a.x) * 0.34 + (b.y - b.x) * 0.16 + fbm(p, vec2(24.0)) * 0.1; }
  if (K < 7.5) { vec3 a = vor(p + w * 0.4, 13.0), b = vor(p + 0.3, 29.0); return fbm(p, vec2(8.0)) * 0.4 - (a.z > 0.4 ? smoothstep(0.34, 0.16, a.x) * 0.36 : 0.0) - smoothstep(0.3, 0.14, b.x) * 0.16; }
  if (K < 8.5) { vec3 v = vor(p + w, 5.0), c = vor(p, 15.0); return fbm(p, vec2(6.0)) * 1.1 + smoothstep(0.0, 0.1, v.y - v.x) * 0.22 - (c.z > 0.5 ? smoothstep(0.34, 0.2, c.x) * 0.3 : 0.0); }
  vec3 v = vor(p + w * 1.6, 5.0), u = vor(p.yx - w, 8.0); return exp(-(v.y - v.x) * 9.0) * 0.3 + exp(-(u.y - u.x) * 9.0) * 0.16;
}
void main(){
  vec2 p = gl_FragCoord.xy / 512.0; float e = 1.0 / 512.0, c = hgt(p), s = (c - hgt(p + vec2(-e, e) * 1.4)) * 7.0 + (c - hgt(p + vec2(-e, e) * 5.0)) * 2.2 + (fbm(p + 0.5, vec2(3.0)) - 0.48) * 0.9;
  if (K > 8.5) s = c * 2.4 - 0.12; float a = clamp(abs(s), 0.0, 0.85); vec3 col = s > 0.0 ? vec3(1.0, 0.97, 0.9) : vec3(0.07, 0.03, 0.08);
  if (K > 2.5 && K < 3.5) { float r = smoothstep(0.46, 0.6, fbm(p, vec2(4.0))); col = mix(col, s > 0.0 ? vec3(1.0, 0.56, 0.24) : vec3(0.3, 0.09, 0.03), r); a = max(a, r * 0.42); }
  gl_FragColor = vec4(col * a, a);
}`,
  // ---------------- the grass: three rows of blades, each a curve with an ink edge, like the rest of the game. Top half = behind the fighters, bottom half = in front of their feet ----------------
  BLADES: `
precision highp float; uniform vec4 V, A, N, P, Q; uniform vec3 W, c0, c1, c2, c3;   // V = left, units per dot, half the picture, units under the ground. A = h w s lean. N = noise, how much, tip, curl. P = feet, Q = how hard. W = time, wind, 0
float h(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float n(float x, float k){ float i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f); return mix(h(vec2(i, k)), h(vec2(i + 1.0, k)), f); }
float tall(float x){ float a = n(x * 0.016, 3.0), b = n(x * 0.07, 9.0), v;
  if (N.x < 0.5) v = 0.55 + a * 0.6; else if (N.x < 1.5) v = smoothstep(0.38, 0.62, a) * (0.6 + b * 0.5); else if (N.x < 2.5) v = pow(1.0 - abs(2.0 * n(x * 0.028, 5.0) - 1.0), 1.6) * (0.8 + b * 0.4) + 0.12; else v = 0.25 + a * 0.75 * (0.45 + b * 0.9); return mix(0.85, v, N.y); }
void main(){
  bool fr = gl_FragCoord.y < V.z; float y = (fr ? gl_FragCoord.y : gl_FragCoord.y - V.z) * V.y - V.w, x = V.x + gl_FragCoord.x * V.y, px = V.y * 0.8; vec4 o = vec4(0.0);
  for (int l = 0; l < 3; l++) {
    float L = float(l) + (fr ? 5.0 : 0.0), s = A.z * (1.0 + 0.22 * L * (fr ? 0.3 : 1.0)), base = -2.0 - (fr ? float(l) * 2.0 : 0.0); if (fr && l == 2) break;
    for (int j = -5; j <= 5; j++) {
      float id = floor(x / s) + float(j), r = h(vec2(id, L * 7.0 + 1.0)), r2 = h(vec2(id, L * 7.0 + 2.0)), r3 = h(vec2(id, L * 7.0 + 3.0)); if (fr && r3 > 0.6) continue;
      float root = (id + 0.15 + 0.7 * r2) * s, H = A.x * (0.5 + 0.6 * r) * tall(root) * (fr ? 0.4 : 1.0 - 0.13 * float(2 - l) + 0.1); if (H < 3.5) continue;
      float push = 0.0, near = 0.0; for (int k = 0; k < 4; k++) { float d = root - (k == 0 ? P.x : k == 1 ? P.y : k == 2 ? P.z : P.w), g = exp(-d * d / 1400.0) * (k == 0 ? Q.x : k == 1 ? Q.y : k == 2 ? Q.z : Q.w); push += sign(d) * g; near += g; }
      H *= 1.0 - min(near, 1.0) * 0.34; float u = (y - base) / H; if (u < 0.0 || u > 1.14) continue;
      float sway = (sin(W.x * 1.7 + root * 0.021 + r * 2.4) * 0.1 + (n(root * 0.0055 - W.x * 0.55, 7.0) - 0.4) * 0.62 + sin(W.x * 5.0 + r * 40.0) * 0.025) * W.y, lean = (r2 - 0.5) * 2.0 * A.w + sway + push * 1.1, cu = (r3 - 0.5) * N.w;
      float c = root + clamp(H * (lean * u * u + cu * u * u * u * 0.6), -s * 4.2, s * 4.2), sl = lean * 2.0 * u + cu * 1.8 * u * u, hw = A.y * (0.75 + 0.5 * r) * (1.0 - pow(min(u, 1.0), 1.7)) * (u > 1.0 ? 0.0 : 1.0), head = 0.0;
      if (N.z > 0.5 && N.z < 1.5 && r > 0.45) { head = smoothstep(0.74, 0.84, u) * smoothstep(1.08, 0.97, u); hw = max(hw, head * A.y * 1.25 * (0.8 + 0.2 * sin(u * H * 1.5))); }
      float d = abs(x - c) / sqrt(1.0 + sl * sl) - hw; if (u > 1.0 && head < 0.01) d = length(vec2(x - c, y - base - H));
      if (N.z > 2.5 && N.z < 3.5 && r > 0.7 && r3 > 0.72 && !fr) { vec2 q = vec2(x - root - clamp(H * (lean + cu * 0.6), -s * 4.2, s * 4.2), y - base - H * 0.99); float a = atan(q.y, q.x), f = length(q) - 3.6 - 1.3 * cos(a * 5.0 + r * 6.0); if (f < d) { d = f; head = length(q) < 1.7 ? 3.0 : 2.0; } }
      float ink = smoothstep(px, -px, d - 1.15), fil = smoothstep(px, -px, d); if (ink <= 0.0) continue;
      vec3 g = mix(c0, c1, smoothstep(0.0, 0.45, u)); g = mix(g, c2, smoothstep(0.4, 1.05, u) * (0.45 + 0.55 * r)); g *= (fr ? 1.04 : 0.72 + 0.14 * float(l)) + (x - c > 0.0 ? -0.07 : 0.07);
      if (N.z > 0.5 && N.z < 1.5) g = mix(g, c2 * (0.86 + 0.14 * r3), head); if (N.z > 3.5) g = mix(g, c2, step(0.5, fract(u * H / 9.0)) * 0.85);
      if (head > 2.5) g = vec3(1.0, 0.82, 0.25); else if (head > 1.5) g = r2 < 0.34 ? vec3(1.0, 0.98, 0.94) : r2 < 0.67 ? vec3(1.0, 0.62, 0.72) : vec3(1.0, 0.86, 0.36);
      if (N.z > 1.5 && N.z < 2.5) g = mix(g, c2, smoothstep(0.55, 0.95, u));
      vec3 cc = mix(c3, g, fil); o = vec4(cc * ink + o.rgb * (1.0 - ink), ink + o.a * (1.0 - ink));
      if (N.z > 1.5 && N.z < 2.5 && u > 0.5) o.rgb += c2 * 0.25 * smoothstep(0.5, 1.0, u) * ink * (0.6 + 0.4 * sin(W.x * 2.0 + r * 30.0));
    }
  }
  gl_FragColor = o;
}`,
  prog(fs, names) {
    const gl = Grain.gl, P = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, Grain.VS], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn('grain', gl.getShaderInfoLog(o)); return null; } gl.attachShader(P, o); }
    gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null; const u = {}; for (const k of names) u[k] = gl.getUniformLocation(P, k); return { P, u };
  },
  start() {
    Grain.cv = document.createElement('canvas'); const gl = Grain.gl = Grain.cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!gl) return Grain.ok = false; Grain.cv.addEventListener('webglcontextlost', () => { Grain.ok = false; });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    Grain.pt = Grain.prog(Grain.TILE, ['K']); Grain.pg = Grain.prog(Grain.BLADES, ['V', 'A', 'N', 'P', 'Q', 'W', 'c0', 'c1', 'c2', 'c3']); return Grain.ok = !!(Grain.pt && Grain.pg);
  },
  size(w, h) { const c = Grain.cv; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } Grain.gl.viewport(0, 0, w, h); },
  tile(k) {
    if (Grain.tiles[k]) return Grain.tiles[k]; if (!Grain.ok || (!Grain.gl && !Grain.start())) return null; const gl = Grain.gl; Grain.size(512, 512); Grain.key = ''; gl.useProgram(Grain.pt.P); gl.uniform1f(Grain.pt.u.K, k); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const c = document.createElement('canvas'); c.width = c.height = 512; c.getContext('2d').drawImage(Grain.cv, 0, 0); return Grain.tiles[k] = c;
  },
  // lay the texture over a piece of ground that has just been drawn. Whoever calls it has already clipped to the shape
  lay(p, st, d, top) {
    const K = Grain.LANDS[st.th || st.id]; if (!K) return; const c = Grain.tile(K[0]); if (!c) return; const x = p.x - p.w / 2, y = p.y, m = ctx.getTransform(), vis = Grain.live ? [cam.x - W / 2 / cam.z - 60, cam.x + W / 2 / cam.z + 60, cam.y + H / cam.z + 60] : [x, x + p.w, y + d], a = Math.max(x, vis[0]), b = Math.min(x + p.w, vis[1]), y0 = y + Math.max(K[2], top || 0), y1 = Math.min(y + d, vis[2]); if (b <= a || y1 <= y0) return;
    const q = 400 / 512 * K[3]; ctx.save(); ctx.globalAlpha *= K[1]; ctx.translate(x, y); ctx.scale(q, q); ctx.fillStyle = c.pat || (c.pat = ctx.createPattern(c, 'repeat')); ctx.fillRect((a - x) / q, (y0 - y) / q, (b - a) / q, (y1 - y0) / q); ctx.restore();
  },
  // ---------------- grass, every frame ----------------
  begin() { Grain.list.length = 0; Grain.key = ''; Grain.live = true; if (!SAVE.still) Grain.T = (performance.now() / 1000) % 2000; },
  strip(kind) {
    if (Grain.key === kind) return true; if (!Grain.ok || Grain.mown || (!Grain.gl && !Grain.start())) return false; const k = Grain.GRASS[kind], gl = Grain.gl, u = Grain.pg.u, ww = W / cam.z + 80, hh = k.h * 1.45 + 16, r = Math.min(1.5, cam.z * DPR, 1500 / ww) * (Sky.res > 0.6 ? 1 : 0.6), w = Math.ceil(ww * r), h = Math.ceil(hh * r);
    Grain.size(w, h * 2); gl.useProgram(Grain.pg.P); const x0 = cam.x - ww / 2, f = G.f.filter(o => o.stocks > 0 && !(o.dead > 0) && o.ground && Math.abs(o.x - cam.x) < ww / 2 + 40).slice(0, 4), at = i => f[i] ? f[i].x : -1e5, on = i => f[i] ? 1 : 0;
    gl.uniform4f(u.V, x0, 1 / r, h, 12); gl.uniform4f(u.A, k.h, k.w, k.s, k.lean); gl.uniform4f(u.N, k.n, k.c, k.tip, k.curl); gl.uniform4f(u.P, at(0), at(1), at(2), at(3)); gl.uniform4f(u.Q, on(0), on(1), on(2), on(3)); gl.uniform3f(u.W, Grain.T, k.wind, 0);
    k.col.forEach((c, i) => { const q = parseInt(c.slice(1), 16); gl.uniform3f(u['c' + i], (q >> 16) / 255, (q >> 8 & 255) / 255, (q & 255) / 255); }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); Grain.key = kind; Grain.S = [x0, r, w, h]; return true;
  },
  cut(kind, p, front) {   // the strip's own slice for this piece of ground
    if (!Grain.strip(kind)) return; const [x0, r, w, h] = Grain.S, a = Math.max(p.x - p.w / 2 + 3, x0), b = Math.min(p.x + p.w / 2 - 3, x0 + w / r); if (b - a < 4) return; const y = p.y + (front ? 9 : 2); ctx.drawImage(Grain.cv, (a - x0) * r, front ? h : 0, (b - a) * r, h, a, y + 12 - h / r, b - a, h / r);
  },
  grow(p, st, ice) { if (!Grain.live) return; const k = Grain.kind(p, st, ice); if (!k) return; Grain.cut(k, p, false); Grain.list.push([k, p]); },
  front() { for (const [k, p] of Grain.list) Grain.cut(k, p, true); Grain.live = false; }
};
// every land's ground goes through Maps.block, so this is the last thing to wrap it. The old lands call Grain.lay themselves, inside their own ragged shapes
const blockGr = Maps.block;
Maps.block = (p, st, ice, t) => { blockGr.call(Maps, p, st, ice, t); const th = st.th; if (['album', 'atlas', 'wood', 'flight', 'paper', 'garden'].includes(th)) { const d = Math.min(p.d || 900, th === 'flight' && p.y < -900 ? 1700 : 900); Grain.lay({ ...p, x: p.x, w: p.w - 5 }, st, d - 3, 0); } Grain.grow(p, st, ice); };
