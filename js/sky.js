// =========================================================
// SKY.JS - living skies, drawn by the graphics card. The Milky Way, the stars and the clouds come from the Throttle Bots sky (Game-3 lab, sky.js).
// Each land keeps its own four sky colors. LOOKS says what goes on top of them. The painted sun, moon or Earth still goes over it.
// If the phone can't do it, or it gets slow, the painted sky comes back by itself.
// =========================================================
const Sky = {
  ok: true, gl: null, cv: null, slow: 0, res: 1, last: 0, extra: {},
  // mw: Milky Way, st: stars, cl: clouds, cv: how open the sky is, ch: how stretched the clouds are, sun: where the light is, ray: light shafts, glow: haze low down, sp: how fast it drifts, hz: how much haze goes over it
  LOOKS: {
    garden: { mw: 0.9, st: 0, cl: 0.6, cv: 0.5, ch: 4.5, sun: [0.68, 0.24], ray: 0.45, sp: 0.8, hz: 0.1 },
    wood: { mw: 0, st: 0, cl: 0.45, cv: 0.54, ch: 4.5, sun: [0.3, 0.42], ray: 0.3, sp: 0.6, hz: 0 },
    flight: { mw: 1, st: 0.1, cl: 0.7, cv: 0.55, ch: 5, sun: [0.74, 0.2], ray: 0.5, sp: 1, hz: 0.1 },
    album: { mw: 0.6, st: 0.2, cl: 0.5, cv: 0.5, ch: 3, sun: [0.3, 0.3], ray: 0.4, sp: 0.8, hz: 0.12 },
    atlas: { mw: 0.7, st: 0, cl: 1, cv: 0.5, ch: 3.2, sun: [0.72, 0.24], ray: 0.4, sp: 0.8, hz: 0.12 },
    music: { mw: 0.7, st: 1, cl: 0.6, cv: 0.52, ch: 3.6, sun: [0.5, 0.2], ray: 0.3, sp: 0.9, hz: 0.1 },
    lake: { mw: 1, st: 1, cl: 0.25, cv: 0.58, ch: 4.6, sun: [0.69, 0.7], ray: 0.06, sp: 0.6, hz: 0 }, space: { mw: 1.15, st: 1, cl: 0.42, cv: 0.5, ch: 1.5, sun: [0.3, 0.1], ray: 0, sp: 0.3, hz: 0.06, neb: 1 }, moon: { mw: 1.2, st: 1, cl: 0, cv: 1, ch: 1, sun: [0.1, 0.9], ray: 0, sp: 0.3, hz: 0.1 },
    theater: { mw: 0.55, st: 0.9, cl: 0.45, cv: 0.55, ch: 3.4, sun: [0.7, 0.7], ray: 0.12, sp: 0.8, hz: 0.12 }, rooftop: { mw: 0.35, st: 0.6, cl: 0.85, cv: 0.5, ch: 4, sun: [0.5, 0.37], ray: 0.24, sp: 1, hz: 0.14 }, castle: { mw: 0.3, st: 0.5, cl: 0.9, cv: 0.47, ch: 3.4, sun: [0.7, 0.45], ray: 0.3, sp: 0.8, hz: 0 },
    harbor: { mw: 0.2, st: 0.25, cl: 0.95, cv: 0.42, ch: 3, sun: [0.7, 0.65], ray: 0.16, sp: 2.2, hz: 0 }, ember: { mw: 0.25, st: 0.5, cl: 0.85, cv: 0.47, ch: 2.6, sun: [0.5, 0.42], ray: 0.06, sp: 1.6, hz: 0, dark: 1 },
    candy: { mw: 0, st: 0, cl: 1, cv: 0.44, ch: 2.4, sun: [0.75, 0.8], ray: 0.12, sp: 0.8, hz: 0 }, ruins: { mw: 0, st: 0, cl: 0.6, cv: 0.5, ch: 3, sun: [0.24, 0.6], ray: 0.4, sp: 0.8, hz: 0 }, site: { mw: 0, st: 0, cl: 1, cv: 0.49, ch: 2.6, sun: [0.24, 0.54], ray: 0.2, sp: 1.2, hz: 0.12 }, scrapyard: { mw: 0, st: 0, cl: 0.9, cv: 0.48, ch: 3, sun: [0.24, 0.54], ray: 0.3, sp: 1, hz: 0.14 }
  },
  VS: 'attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }',
  FS: `
precision highp float;
varying vec2 v; uniform float t, asp, cam; uniform vec3 c0, c1, c2, c3; uniform vec4 A, B; uniform vec4 L;   // A = mw st cl cover, B = stretch ray speed dark, L = sun x y, nebula, 0
float h(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }
void main() {
  float y = 1.0 - v.y; vec2 p = vec2(v.x * asp, v.y), q = p + vec2(cam * 0.3, 0.0), sp = L.xy;
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.42, y)); col = mix(col, c2, smoothstep(0.42, 0.75, y)); col = mix(col, c3, smoothstep(0.75, 1.0, y));
  float night = 1.0 - smoothstep(0.42, 0.8, y);
  if (A.y > 0.0) {
    float across = q.y - 0.68 + (q.x - 0.9) * 0.3, band = exp(-pow(across * 3.0, 2.0)) * A.x, core = exp(-pow(across * 7.0, 2.0)) * A.x;
    if (A.x > 0.0) {
      float dust = fbm(q * 4.0 + vec2(0.0, 3.0)), fine = fbm(q * 13.0);
      vec3 mw = vec3(0.38, 0.36, 0.6) * band * (0.35 + dust * 0.9) * 0.62 + vec3(0.95, 0.82, 0.6) * core * (0.25 + fine * 0.8) * 0.52
        + vec3(0.85, 0.3, 0.55) * band * smoothstep(0.56, 0.8, fbm(q * 2.2 + 11.0)) * 0.42 + vec3(0.2, 0.7, 0.75) * band * smoothstep(0.58, 0.82, fbm(q * 2.6 + 23.0)) * 0.32;
      float lane = smoothstep(0.52, 0.72, fbm(vec2(q.x * 3.0, across * 9.0) + 5.0)) * exp(-pow(across * 5.0, 2.0)) * min(A.x, 1.0);
      col = col * (1.0 - lane * 0.55 * night) + mw * night;
    }
    for (int k = 0; k < 3; k++) {
      float s = 46.0 + float(k) * 52.0; vec2 g = floor(q * s), f = fract(q * s) - 0.5; float hs = h(g + float(k) * 17.0), on = step(0.966 - band * 0.05 - core * 0.035, hs), tw = 0.6 + 0.4 * sin(t * (1.5 + hs * 4.0) + hs * 40.0);
      col += (hs > 0.995 ? vec3(0.7, 0.8, 1.0) : (hs > 0.99 ? vec3(1.0, 0.8, 0.6) : vec3(1.0, 0.96, 0.9))) * on * (1.0 - smoothstep(0.0, 0.2, length(f))) * tw * (1.0 - float(k) * 0.25) * night * A.y;
    }
    float cyc = floor(t / 7.0), ph = fract(t / 7.0) * 7.0;   // a shooting star every few seconds
    if (ph < 0.8) { vec2 hd = vec2(0.2 + h(vec2(cyc, 1.0)) * 0.6, 0.75 + h(vec2(cyc, 2.0)) * 0.2) * vec2(asp, 1.0) + normalize(vec2(1.0, -0.45)) * ph * 0.5, d = normalize(vec2(1.0, -0.45)), rel = p - hd; float al = dot(rel, -d), off = length(rel + d * al); col += vec3(1.0, 0.95, 0.85) * exp(-off * 500.0) * (1.0 - smoothstep(0.0, 0.2, al)) * step(0.0, al) * (1.0 - ph / 0.8) * 1.6 * A.y; }
  }
  vec2 sd = (v - sp) * vec2(asp, 1.0); float sl = length(sd); col += c3 * exp(-sl * 3.2) * (0.16 + B.w * 0.3);
  if (A.z > 0.0) {
    vec2 cp = vec2(p.x * 1.15 + t * 0.012 * B.z + cam, p.y * B.x + t * 0.004 * B.w), dir = normalize(sp - v) * vec2(1.0, B.x * 0.5);
    float d = fbm(cp), d2 = fbm(cp + dir * 0.09), c = smoothstep(A.w, A.w + 0.2, d), lit = clamp(0.5 + (d - d2) * 6.0, 0.0, 1.0);
    vec3 dk = mix(mix(col, c0, 0.45), c0 * 0.45, B.w), lt = mix(mix(col, c3, 0.72) + 0.05, mix(c1, c3, 0.45), B.w);
    if (L.z > 0.0) { dk = col + vec3(0.32, 0.05, 0.3) * 0.5; lt = col + vec3(0.12, 0.3, 0.46) * 0.8; }
    col = mix(col, mix(dk, lt, lit), c * A.z * smoothstep(0.12, 0.4, v.y + B.w * 0.3));
    float a = atan(sd.y, sd.x), sh = smoothstep(0.35, 0.9, n(vec2(a * 7.0, t * 0.05))) * (0.6 + 0.4 * n(vec2(a * 19.0, -t * 0.04)));
    col += mix(c3, vec3(1.0, 0.97, 0.88), 0.5) * sh * (1.0 - c * 0.7) * exp(-sl * 2.2) * smoothstep(0.05, 0.16, sl) * B.y;
  }
  col += (h(gl_FragCoord.xy) - 0.5) / 160.0;   // no stripes in the smooth parts
  gl_FragColor = vec4(col, 1.0);
}`,
  start() {
    Sky.cv = document.createElement('canvas'); const gl = Sky.gl = Sky.cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' }); if (!gl) return Sky.ok = false; Sky.cv.addEventListener('webglcontextlost', () => { Sky.ok = false; });
    const P = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, Sky.VS], [gl.FRAGMENT_SHADER, Sky.FS]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn('sky', gl.getShaderInfoLog(o)); return Sky.ok = false; } gl.attachShader(P, o); } gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return Sky.ok = false;
    gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); Sky.U = {}; for (const k of ['t', 'asp', 'cam', 'c0', 'c1', 'c2', 'c3', 'A', 'B', 'L']) Sky.U[k] = gl.getUniformLocation(P, k); return true;
  },
  on: () => Sky.ok && !SAVE.still, hz: (st, d) => Sky.on() && Sky.LOOKS[st.th || st.id] ? Sky.LOOKS[st.th || st.id].hz : d,
  // the sky for a stage. False = paint the old one
  draw(st, vw, vh, thumb) {
    const id = st.th || st.id, K = Sky.LOOKS[id]; if (!K || thumb || !Sky.on() || (!Sky.gl && !Sky.start())) return false; const gl = Sky.gl, now = performance.now(), hh = Math.round(clamp(vh * 0.72, 220, 460) * Sky.res), ww = Math.round(hh * vw / vh);
    if (Sky.cv.width !== ww || Sky.cv.height !== hh) { Sky.cv.width = ww; Sky.cv.height = hh; Sky.last = 0; } if (now - Sky.last > 30 || Sky.id !== id) {   // 30 times a second is plenty for a sky
      Sky.last = now; Sky.id = id; gl.viewport(0, 0, ww, hh); const U = Sky.U; gl.uniform1f(U.t, (now / 1000) % 3000); gl.uniform1f(U.asp, vw / vh); gl.uniform1f(U.cam, cam.x * 0.00016); st.sky.forEach((c, i) => { const q = parseInt(c.slice(1), 16); gl.uniform3f(U['c' + i], (q >> 16) / 255, (q >> 8 & 255) / 255, (q & 255) / 255); }); gl.uniform4f(U.A, K.mw, K.st, K.cl, K.cv); gl.uniform4f(U.B, K.ch, K.ray, K.sp, K.dark || 0); gl.uniform4f(U.L, K.sun[0], K.sun[1], K.neb || 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    ctx.drawImage(Sky.cv, 0, 0, vw, vh); const E = Sky.extra[id] || (Sky.extra[id] = paintBg(st, true)), k = Math.max(vw / 1280, vh / 720); ctx.drawImage(E, (vw - 1280 * k) / 2, (vh - 720 * k) / 2, 1280 * k, 720 * k); return true;
  },
  // every frame in a fight: if frames keep coming late, make the sky and the grass rougher, then mow the grass, and then stop the sky
  watch() { const now = performance.now(), d = now - (Sky.f || now); Sky.f = now; if (!Sky.on() || !Sky.gl || d > 180 || document.hidden) return; Sky.slow = lerp(Sky.slow || 16, d, 0.02); if (Sky.slow > 27 && now - (Sky.cut || 0) > 4000) { Sky.cut = now; Sky.slow = 16; if (Sky.res > 0.6) Sky.res = 0.55; else if (!Grain.mown) Grain.mown = true; else Sky.ok = false; } }
};
