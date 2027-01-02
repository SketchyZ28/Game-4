// =========================================================
// VISTA.JS - the view in The Field Guide, after photos from a real overlook: ridges, a river, pink fog, a valley full of trees in fall, and pine branches close up.
// The graphics card paints the valley and the leaves ONCE, when the land opens. After that they are pictures that slide past at different speeds, so it costs almost nothing while you play.
// If the phone can't do it, the old painted trees come back.
// =========================================================
const Vista = {
  ok: true, made: {}, VIEWS: {},   // VIEWS: land -> how to paint it (js/views.js adds more)
  // change the season here. leaf = the tree colors, in sunlight. More of one color = list it twice
  SKY: ['#5f93dc', '#a9c8ee', '#ffdcb4', '#ffae84'],
  LEAF: ['#ffc60a', '#ff8c10', '#ff5416', '#e0203a', '#ffdc1e', '#a6b824'],
  SHADE: '#10322c', FOG: '#ffc4b4', RIDGE: ['#8d93cc', '#a8607c', '#b0402a'],
  COMMON: `
precision highp float; uniform vec3 C[6]; uniform vec3 sh, fogc, r0, r1, r2; uniform vec4 B; uniform vec2 R;
float h(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float n(vec2 p, float per){ vec2 i = floor(p), q = fract(p); q = q*q*(3.0-2.0*q); float a = mod(i.x, per), b = mod(i.x + 1.0, per); return mix(mix(h(vec2(a, i.y)), h(vec2(b, i.y)), q.x), mix(h(vec2(a, i.y + 1.0)), h(vec2(b, i.y + 1.0)), q.x), q.y); }
float fbm(vec2 p, float per){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * n(p, per); p *= 2.0; per *= 2.0; a *= 0.5; } return s; }
vec3 hue(float r){ return r < 0.24 ? C[0] : r < 0.46 ? C[1] : r < 0.62 ? C[2] : r < 0.74 ? C[3] : r < 0.88 ? C[4] : C[5]; }
`,
  // the valley: x goes round (0 to 4), y goes up (0 to 1). Rows of treetops from far to near, each one a ragged ball lit from the left
  VALLEY: `
float river(float v){ return 1.05 + 0.62 * sin(v * 3.3 + 0.5) * v + 0.1 * sin(v * 9.0); }
void main(){
  vec2 p = vec2(gl_FragCoord.x + B.x, gl_FragCoord.y) / R.y; float X = p.x, y = p.y, w = 6.28318 / 4.0; vec4 o = vec4(0.0); float px = 1.0 / R.y;
  float a = 0.80 + 0.045 * sin(X * w + 1.0) + 0.03 * sin(X * w * 2.0 + 4.0), b = 0.71 + 0.13 * pow(0.5 + 0.5 * sin(X * w + 3.9), 2.0) + 0.035 * sin(X * w * 3.0), c = 0.60 + 0.24 * pow(0.5 + 0.5 * sin(X * w + 2.3), 3.0) + 0.02 * sin(X * w * 4.0 + 1.0);
  a += fbm(vec2(X * 30.0, 1.0), 120.0) * 0.006; b += fbm(vec2(X * 40.0, 2.0), 160.0) * 0.014; c += fbm(vec2(X * 36.0, 3.0), 144.0) * 0.024;
  vec3 col = r0; float A = smoothstep(-px, px, a - y); col = mix(col, fogc, smoothstep(a, a - 0.2, y) * 0.5); o = vec4(col, A);
  float t = fbm(vec2(X * 90.0, y * 150.0), 360.0); vec3 k = mix(r1 * 0.84, r1 * 1.16, smoothstep(0.35, 0.65, t)); k = mix(k, hue(n(vec2(X * 100.0, y * 150.0 + 40.0), 400.0)) * (0.7 + 0.5 * t), 0.5); k = mix(k, fogc, smoothstep(b, b - 0.2, y) * 0.5); float q = smoothstep(-px, px, b - y); o = vec4(mix(o.rgb, k, q), max(o.a, q));
  t = fbm(vec2(X * 56.0, y * 92.0), 224.0); float lit = smoothstep(0.42, 0.62, t); k = mix(r2 * 0.66, mix(r2 * 1.2, hue(n(vec2(X * 60.0, y * 90.0), 240.0)), 0.8), lit); k = mix(k, fogc, smoothstep(c, c - 0.24, y) * 0.72); q = smoothstep(-px, px, c - y); o = vec4(mix(o.rgb, k, q), max(o.a, q));
  float far = 0.575, v = clamp((far - y) / far, 0.0, 1.0);
  if (y < far) { float rip = n(vec2(X * 24.0, v * v * 190.0), 96.0), rk = smoothstep(0.74, 0.8, n(vec2(X * 64.0 , pow(v, 0.7) * 120.0), 256.0)) * smoothstep(0.52, 0.66, n(vec2(X * 6.0, v * 9.0), 24.0)); vec3 wa = mix(mix(vec3(1.0, 0.78, 0.7), vec3(0.62, 0.74, 0.94), smoothstep(0.0, 0.4, v)), vec3(0.27, 0.38, 0.58), smoothstep(0.35, 1.0, v)); wa += (rip - 0.5) * 0.16; wa = mix(wa, vec3(0.16, 0.16, 0.2), rk * 0.85); float dr = abs(mod(X, 4.0) - river(v)), rr = mix(0.05, 0.27, pow(v, 0.8)); vec3 bank = mix(vec3(0.2, 0.24, 0.16), vec3(0.5, 0.36, 0.18), fbm(vec2(X * 40.0, y * 60.0), 160.0)); wa = mix(wa, bank, smoothstep(rr * 0.9, rr * 1.02, dr + (rip - 0.5) * 0.03)); o = vec4(wa, 1.0); }
  for (int i = 0; i < 22; i++) {
    float f = float(i) / 21.0, vv = pow(f, 1.45), r = mix(0.011, 0.088, vv), cnt = floor(4.0 / (r * 1.28)), s = 4.0 / cnt, base = far * (1.0 - vv * 1.02) - r * 0.25;
    if (y > base + r * 2.6 + 0.05) continue;
    for (int j = -1; j <= 1; j++) {
      float id = floor(X / s + h(vec2(f, 2.0))) + float(j), m = mod(id, cnt), h1 = h(vec2(m, f * 91.0 + 1.0)), h2 = h(vec2(m, f * 91.0 + 2.0)), h3 = h(vec2(m, f * 91.0 + 3.0)); float cx = (id + 0.5 - h(vec2(f, 2.0)) + (h1 - 0.5) * 0.6) * s, mx = mod(cx, 4.0), rw = mix(0.05, 0.27, pow(vv, 0.8)); float d0 = abs(mx - river(vv)); if (d0 < rw + r * 0.6) continue;
      float land = (fbm(vec2(mx * 2.0, 5.0), 8.0) - 0.4) * 0.09 * (0.3 + vv) + smoothstep(rw, rw + 0.7, d0) * 0.03; vec2 cc = vec2(cx, base + land + (h2 - 0.5) * r * 0.5), e = (p - cc) / (r * (0.86 + 0.34 * h3)); e.y *= 0.9; float L = length(e); float un = length(vec2(e.x, (e.y + 0.75) * 0.85) + (n(p * 90.0, 999.0) - 0.5) * 0.5); o.rgb = mix(o.rgb, sh * 0.55, 0.9 * smoothstep(1.02, 0.78, un)); float pine = step(h3, smoothstep(0.5, 0.72, n(vec2(mx * 2.5 , vv * 5.0 + 9.0), 10.0)) * 0.75 + 0.06); if (L > 1.45 + pine * 0.6) continue;
      float rag = fbm(e * 3.2 + h1 * 40.0, 999.0), leaf = n(e * 11.0 + h2 * 30.0, 999.0), edge = 0.78 + rag * 0.5 + (leaf - 0.5) * 0.16; float in0 = smoothstep(edge, edge - px / r * 2.2 - 0.03, L); if (pine > 0.5) { float tw = (1.75 - e.y) * 0.27 * (0.72 + 0.42 * fract(-e.y * 2.6 + h1)) + (leaf - 0.5) * 0.16; in0 = smoothstep(0.0, 0.05 + px / r, tw - abs(e.x)) * step(-1.1, e.y); } if (in0 <= 0.0) continue;
      float sun = smoothstep(0.40, 0.60, n(vec2(mx * 1.5, vv * 2.4 + 3.0), 6.0) * 0.75 + h1 * 0.3 - smoothstep(0.4, 0.85, vv) * 0.07 + 0.05), up = e.y * 0.75 - e.x * 0.5 + (rag - 0.45) * 1.7 + (leaf - 0.5) * 0.55; vec3 al = hue(fract(h2 * 0.34 + n(vec2(mx * 4.0, vv * 6.0), 16.0) * 1.5)); if (pine > 0.5) { al = mix(vec3(0.1, 0.3, 0.16), vec3(0.2, 0.42, 0.2), h2); up = 0.15 - e.x * 1.1 + (leaf - 0.5) * 1.3; }
      float lt = smoothstep(-0.35, 0.75, up); vec3 dk = mix(sh, al * 0.3, 0.45), md = al * 0.84, hi = min(al * 1.08 + vec3(0.08, 0.07, 0.0), 1.0); vec3 g = mix(mix(dk, md, smoothstep(0.1, 0.5, lt)), hi, smoothstep(0.55, 0.95, lt)); vec3 cool = mix(sh * 0.8, mix(al, vec3(0.2, 0.3, 0.36), 0.34) * 0.62, lt); g = mix(cool, g, pine > 0.5 ? sun * 0.75 : sun); g = mix(g, fogc, (1.0 - smoothstep(0.0, 0.3, vv)) * 0.4);
      o = vec4(mix(o.rgb, g, in0), max(o.a, in0));
    }
  }
  gl_FragColor = vec4(o.rgb * o.a, o.a);
}`,
  // one bunch of leaves with an ink edge, for trees close up. Eight in a row: the six colors, and two mixed
  CLUMP: `
void main(){
  vec2 g = (gl_FragCoord.xy + vec2(B.x, 0.0)) / R.y; float id = floor(g.x); vec2 e = (vec2(fract(g.x), g.y) - 0.5) * 2.24; e.y *= 1.06; vec4 o = vec4(0.0); vec3 al = id < 5.5 ? C[0] : C[5]; if (id > 0.5 && id < 1.5) al = C[1]; if (id > 1.5 && id < 2.5) al = C[2]; if (id > 2.5 && id < 3.5) al = C[3]; if (id > 3.5 && id < 4.5) al = C[4]; if (id > 5.5) al = mix(C[1], C[3], 0.4);
  for (int l = 0; l < 7; l++) for (int i = 0; i < 26; i++) {
    float f = float(l) * 26.0 + float(i) + id * 400.0, a = h(vec2(f, 1.0)) * 6.283, q = sqrt(h(vec2(f, 2.0))) * (0.9 - float(l) * 0.035); vec2 c = vec2(cos(a), sin(a)) * q * (0.86 + 0.14 * sin(a * 5.0 + id)) + vec2(-0.03, 0.035) * float(l), d = e - c; if (dot(d, d) > 0.045) continue;
    float z = a + (h(vec2(f, 3.0)) - 0.5) * 2.4; d = mat2(cos(z), -sin(z), sin(z), cos(z)) * d; float len = 0.13 + 0.05 * h(vec2(f, 4.0)), u = d.x / len; if (abs(u) > 1.3) continue; float wd = 0.062 * (1.0 - u * u) * (1.0 + 0.28 * cos(u * 16.0)), D = abs(d.y) - wd, px = 2.6 / R.y; float ink = smoothstep(px, -px, D - 0.016) * step(abs(u), 1.12), fil = smoothstep(px, -px, D) * step(abs(u), 1.0); if (ink <= 0.0) continue;
    float up = c.y * 0.6 - c.x * 0.4 + float(l) * 0.1 + (h(vec2(f, 5.0)) - 0.5) * 0.4, lt = smoothstep(-0.5, 0.95, up); vec3 b = mix(al, hue(h(vec2(f, 6.0))), id > 6.5 ? 0.75 : 0.28), k = mix(mix(b * 0.34 + sh * 0.16, b * 0.86, smoothstep(0.0, 0.55, lt)), min(b * 1.12 + vec3(0.1, 0.09, 0.02), 1.0), smoothstep(0.55, 1.0, lt)); k *= abs(d.y) < 0.006 ? 0.8 : d.y > 0.0 ? 1.05 : 0.95;
    vec3 cc = mix(vec3(0.17, 0.07, 0.05), k, fil); o = vec4(mix(o.rgb, cc, ink), max(o.a, ink));
  }
  gl_FragColor = vec4(o.rgb * o.a, o.a);
}`,
  FOGS: `void main(){ vec2 p = gl_FragCoord.xy / R; vec2 q = vec2(p.x * 6.0, p.y * 2.6); float w = fbm(q * 1.3 + 7.0, 999.0); w = fbm(vec2(p.x * 7.0, p.y * 3.0 + 4.0), 7.0); float d = fbm(vec2(p.x * 6.0, p.y * 2.6 + w * 0.9), 6.0), top = 0.5 + 0.4 * n(vec2(p.x * 9.0, 1.0), 9.0), a = smoothstep(0.3, 0.62, d + 0.16) * smoothstep(top + 0.1, top - 0.4, p.y) * smoothstep(0.0, 0.3, p.y); vec3 c = mix(fogc * 0.95, min(fogc * 1.08 + 0.06, 1.0), smoothstep(0.4, 0.75, d + p.y * 0.25)); a *= 0.9; gl_FragColor = vec4(c * a, a); }`,
  make(th = 'wood') {
    if (Vista.made[th]) return Vista.made[th]; if (!Vista.ok) return null; const V = Vista.VIEWS[th]; const cv0 = document.createElement('canvas'), gl = cv0.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!gl) { Vista.ok = false; return null; }
    const keep = Grain.gl, rgb = s => { const q = parseInt(s.slice(1), 16); return [(q >> 16) / 255, (q >> 8 & 255) / 255, (q & 255) / 255]; }; Grain.gl = gl; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const shot = (fs, w, h, cut) => { const g = Grain.prog(Vista.COMMON + fs, ['C[0]', 'sh', 'fogc', 'r0', 'r1', 'r2', 'B', 'R']); if (!g) return null; const out = document.createElement('canvas'), o = out.getContext('2d'); out.width = w; out.height = h; const n = cut || 1, s = w / n; cv0.width = s; cv0.height = h; gl.viewport(0, 0, s, h); gl.useProgram(g.P); gl.uniform3fv(g.u['C[0]'], V.leaf.flatMap(rgb)); gl.uniform3f(g.u.sh, ...rgb(V.shade)); gl.uniform3f(g.u.fogc, ...rgb(V.fog)); V.ridge.forEach((c, i) => gl.uniform3f(g.u['r' + i], ...rgb(c))); gl.uniform2f(g.u.R, w, h); for (let i = 0; i < n; i++) { gl.uniform4f(g.u.B, i * s, 0, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); o.drawImage(cv0, i * s, 0); } return out; };   // cut: painted in slices, so a slow phone never gets one huge job
    let M = null; try { const valley = shot(V.scene, 2560, 640, 8), clump = V.clump && shot(V.clump, 2048, 256, 8), fog = V.nofog ? null : shot(Vista.FOGS, 1024, 200); if (valley) M = { valley, clump, fog, ...(V.more ? V.more(shot) : {}) }; } finally { Grain.gl = keep; } const lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); if (!M) { Vista.ok = false; return null; }
    if (V.near) V.near(M); Vista.made[th] = M; const O = Vista.order = (Vista.order || []).filter(q => q !== th && Vista.made[q]); O.push(th); while (O.length > 3) { const q = O.shift(); if (q === 'wood') { O.push(q); continue; } const m = Vista.made[q]; delete Vista.made[q]; for (const k in m) for (const c of [].concat(m[k])) if (c && c.getContext) c.width = c.height = 1; } return M;   // only the last three views are kept, or a phone runs out of room
  },
  // ---------------- pine branches, painted once with plain strokes ----------------
  pines(v) {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1180; c.height = 800; let sd = v * 977 + 5; const R = () => seeded(sd++ * 1.37), line = (a, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); a.forEach(q => g.lineTo(...q)); g.stroke(); }; g.lineCap = g.lineJoin = 'round'; if (v) { g.translate(1180, 0); g.scale(-1, 1); }
    const tuft = (x, y, a, s) => { for (let i = 0; i < 21; i++) { const z = a + (R() - 0.5) * 3.9, l = s * (0.6 + R() * 0.6), b = R(); g.strokeStyle = b > 0.9 ? '#4c7340' : b > 0.6 ? '#1f3a2a' : '#0e1e1c'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(z) * l * 0.6, y + Math.sin(z) * l * 0.6 + 1, x + Math.cos(z) * l, y + Math.sin(z) * l + 3); g.stroke(); } };
    const cone = (x, y) => { g.fillStyle = '#1c100e'; g.beginPath(); g.ellipse(x, y + 8, 7, 10, 0.2, 0, 7); g.fill(); g.strokeStyle = '#6a3c26'; g.lineWidth = 1.6; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x, y + 2 + i * 5, 5, 0.4, 2.7); g.stroke(); } };
    const limb = (x, y, a, l, w, d) => { const n = Math.max(4, Math.round(l / 24)), pts = [[x, y]], kids = []; for (let i = 1; i <= n; i++) { a += (R() - 0.5) * 0.42 + 0.012; x += Math.cos(a) * l / n; y += Math.sin(a) * l / n; pts.push([x, y]); const u = i / n; if (d < 3 && u > 0.16 && R() < (d ? 0.3 : 0.62)) kids.push([x, y, a + (i % 2 ? 1 : -1) * (0.5 + R() * 0.55), l * (0.28 + R() * 0.24) * (1.15 - u * 0.5), w * (1 - u * 0.6) * 0.5, d + 1]); if (d > 0 && u > 0.45 && R() < 0.62) kids.push([x, y, a]); }
      for (let i = 1; i < pts.length; i++) { const k = w * (1 - (i - 1) / n * 0.75); line([pts[i - 1], pts[i]], '#120b0c', k + 3); } for (let i = 1; i < pts.length; i++) { const k = w * (1 - (i - 1) / n * 0.75); line([pts[i - 1], pts[i]], '#2c1b19', k); if (k > 7) line([[pts[i - 1][0], pts[i - 1][1] - k * 0.26], [pts[i][0], pts[i][1] - k * 0.26]], i % 3 ? '#6a3626' : '#8a4a2e', k * 0.24); }
      for (const q of kids) if (q.length > 3) limb(...q); for (const q of kids) if (q.length === 3) { tuft(...q, 25); if (R() > 0.86) cone(q[0], q[1]); } tuft(x, y, a, 30); };
    limb(-30, v ? 30 : 84, v ? 0.2 : 0.06, v ? 640 : 760, v ? 17 : 30, 0); limb(-30, -24, v ? 0.5 : 0.34, v ? 380 : 470, 15, 0); if (!v) limb(-20, 200, 0.02, 250, 13, 0); return c;
  },
  bark() {   // a red pine trunk, leaning a little
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 150; c.height = 1000; const L = y => 34 + Math.sin(y * 0.006) * 9 - y * 0.008, Rr = y => 108 + Math.sin(y * 0.006 + 0.5) * 8 + y * 0.022; g.beginPath(); for (let y = 0; y <= 1000; y += 20) g.lineTo(L(y), y); for (let y = 1000; y >= 0; y -= 20) g.lineTo(Rr(y), y); g.closePath(); const q = g.createLinearGradient(20, 0, 130, 0); [['#6e3a28', 0], ['#8a4a30', 0.3], ['#4a2820', 0.62], ['#20120f', 1]].forEach(([k, o]) => q.addColorStop(o, k)); g.fillStyle = q; g.fill(); g.save(); g.clip(); g.lineCap = 'round';
    for (let i = 0; i < 260; i++) { const y = seeded(i) * 1000, x = 22 + seeded(i + 400) * 112, l = 18 + seeded(i + 800) * 46; g.strokeStyle = i % 3 ? 'rgba(20,9,8,.62)' : 'rgba(206,120,76,.4)'; g.lineWidth = 2 + seeded(i + 90) * 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (seeded(i + 50) - 0.5) * 16, y + l / 2, x + (seeded(i + 60) - 0.5) * 9, y + l); g.stroke(); } g.restore(); g.strokeStyle = '#120b0c'; g.lineWidth = 5; g.stroke(); return c;
  },
  // ---------------- the whole view ----------------
  bg(vw, vh, th = 'wood', look = WOOD_LOOK) {
    const V = Vista.VIEWS[th], M = Vista.make(th); if (!M) return false; const st = { ...look, sky: V.sky }, T = SAVE.still ? 0 : performance.now() / 1000;
    if (!Sky.draw(st, vw, vh, Maps.small)) { const g = ctx.createLinearGradient(0, 0, 0, vh); V.sky.forEach((c, i) => g.addColorStop([0, 0.36, 0.62, 0.8][i], c)); ctx.fillStyle = g; ctx.fillRect(0, 0, vw, vh); }
    const tile = (c, y, h, sp, off, a = 1) => { const q = DPR, w = Math.round(c.width * h / c.height * q) / q; let x = -Math.round((((cam.x * sp * cam.z + off) % w + w) % w) * q) / q; ctx.globalAlpha = a; for (; x < vw; x += w) ctx.drawImage(c, x, y, w, h); ctx.globalAlpha = 1; };
    const dy = clamp(cam.y * 0.1, -70, 40), h = Math.round(Math.max(vh * 1.02, 320)), y0 = Math.round(vh * (V.hz || 0.49) - h * 0.425 - dy - 10); if (V.behind) V.behind(M, vw, vh, y0, h, T, tile); ctx.fillStyle = V.floor; ctx.fillRect(0, y0 + h - 2, vw, Math.max(0, vh - y0 - h + 4)); tile(M.valley, y0, h, 0.13, h * V.start); if (V.live) V.live(M, vw, vh, y0, h, T, -cam.x * 0.13 * cam.z - h * V.start);
    const fh = Math.round(h * 0.2); if (M.fog) tile(M.fog, y0 + h * 0.29, fh, 0.14, 300 + T * 6, 0.9); if (M.fog) tile(M.fog, y0 + h * 0.37, fh * 0.7, 0.16, 900 - T * 4, 0.55);
    const g = ctx.createLinearGradient(0, vh * 0.3, 0, vh); g.addColorStop(0, V.haze[0]); g.addColorStop(1, V.haze[1]); ctx.fillStyle = g; ctx.fillRect(0, vh * 0.3, vw, vh * 0.7);   // morning haze, so the fighters stand out
    if (Maps.small || !M.pineL) return true; const ph = clamp(vh * 0.64, 250, 560), pw = ph * 1180 / 800, gap = Math.max(vw * 1.25, pw * 2.1), s = cam.x * 0.5 * cam.z, i0 = Math.floor((s - pw) / gap);   // the branches are close, so they go past faster
    for (let i = i0; i * gap - s - ph * 0.12 < vw; i++) { const x = i * gap - s, w = ph * 0.2; if (M.trunk) ctx.drawImage(M.trunk, x - w * 0.48, -4 - dy * 0.2, w, vh + 30); }
    for (let i = i0; i * gap - s < vw; i++) for (const [c, o, d] of [[M.pineL, 0, 1], [M.pineR, gap - pw, -1]]) { const x = i * gap - s + o; if (x > vw || x + pw < 0) continue; const k = Math.sin(T * 0.9 + i * 2 + d) * 0.008 + Math.sin(T * 0.37 + i) * 0.008 + clamp((typeof S !== 'undefined' && S && S.gw || 0) * 0.02, -0.04, 0.04) * d; ctx.save(); ctx.translate(d > 0 ? x : x + pw, Math.min(-6, -dy * 0.7 - 6)); ctx.transform(1, k, 0, 1, 0, 0); ctx.drawImage(c, d > 0 ? 0 : -pw, 0, pw, ph); ctx.restore(); }
    return true;
  },
  // a treetop from bunches of leaves: [x, y, size] each. c = which color (0 to 5), 7 = mixed
  leaves(list, c, t, sd = 0) { const M = Vista.make('wood'); if (!M) return false; list.forEach(([x, y, r, k], i) => { const a = Math.sin((SAVE.still ? 0 : t) * 0.035 + i * 1.7 + sd) * 0.05; ctx.save(); ctx.translate(x, y); ctx.rotate(a + (i * 2.4 + sd) % 6.28 * 0.16); ctx.drawImage(M.clump, (k === undefined ? c : k) * 256, 0, 256, 256, -r * 1.24, -r * 1.24, r * 2.48, r * 2.48); ctx.restore(); }); return true; }
};
Vista.VIEWS.wood = { sky: Vista.SKY, leaf: Vista.LEAF, shade: Vista.SHADE, fog: Vista.FOG, ridge: Vista.RIDGE, scene: Vista.VALLEY, clump: Vista.CLUMP, floor: '#0d2028', start: 0.35, haze: ['rgba(255,206,184,0)', 'rgba(255,214,150,.1)'], near(M) { M.pineL = Vista.pines(0); M.pineR = Vista.pines(1); M.trunk = Vista.bark(); } };
const bgVi = Maps.bg; Maps.bg = (st, vw, vh) => { const th = st.th; if (Vista.VIEWS[th] && Vista.bg(vw, vh, th, st)) return; bgVi.call(Maps, st, vw, vh); };
