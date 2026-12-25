const HEAD = `#version 300 es
precision highp float;
uniform mat3 uView;      // 南・西・天頂 → 右・上・前
uniform float uSidereal; // 恒星時
uniform vec2 uHalf;      // 画面の半分の幅と高さ（投影した面での長さ）
uniform float uShift;    // 水平線から画面の真ん中までの高さ（投影した面での長さ）
uniform vec2 uSize;      // 画面の大きさ（画素）
uniform float uDpr;
uniform float uTime;
uniform vec3 uSun;       // 太陽の向き
uniform float uReveal;
const float PI = 3.14159265;
const float SL = 0.419452, CL = 0.907777; // 宮古島の緯度（北緯 24.8 度）

float square(float x) { return x * x; } // pow は負の数で値が決まらない
// low から high にかけて 1 から 0 に下がる。
float fall(float low, float high, float x) { return 1.0 - smoothstep(low, high, x); }
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float sum = 0.0, scale = 0.5;
  for (int i = 0; i < 5; i++) { sum += noise(p) * scale; p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.03 + 17.7; scale *= 0.5; }
  return sum;
}
vec3 toHorizontal(vec3 e, float t) {
  float s = sin(t), c = cos(t), m = e.x * c + e.y * s;
  return vec3(m * SL - e.z * CL, e.x * s - e.y * c, m * CL + e.z * SL);
}
vec3 toEquatorial(vec3 h, float t) {
  float s = sin(t), c = cos(t), m = h.x * SL + h.z * CL;
  return vec3(c * m + s * h.y, s * m - c * h.y, h.z * SL - h.x * CL);
}
// 水平線の上の 1 点を中心に、広い空を歪みの少ない形で平らにする。水平線はまっすぐになる。
vec4 project(vec3 h) {
  vec3 v = uView * h;
  float w = 2.0 / max(1.0 + v.z, 0.05);
  return vec4((v.xy * w - vec2(0.0, uShift)) / uHalf, v.z, 1.0);
}
// 空がどれだけ暗いか。明るいうちは星を隠す。
float darkness() { return 1.0 - smoothstep(-0.25, -0.09, uSun.z); }
// 水平線に近いほど、空気で暗くなる。
float extinction(float up) { return exp(-0.085 / max(up + 0.03, 0.03)); }
// 水平線の近くに浮かぶ、薄い雲。
float cloud(vec3 h) {
  float up = max(h.z, 0.0);
  float at = atan(h.y, h.x);
  // 1 周したところで切れ目が出ないように、円の上で模様を取る。
  vec2 p = vec2(cos(at), sin(at)) * 3.4 + vec2(uTime * 0.0016, 0.0);
  float shape = fbm(p + vec2(0.0, up * 15.0)) * 0.62 + fbm(p * 2.7 + vec2(up * 46.0, 7.0)) * 0.38;
  return smoothstep(0.47, 0.70, shape) * smoothstep(0.0, 0.035, up) * exp(-square(up / 0.24));
}
`;

export const SCREEN = `${HEAD}
out vec2 vPlane;
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vPlane = p * uHalf + vec2(0.0, uShift);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

/** 空と海。海には、波で揺れた空を映す。 */
export const SCENE = `${HEAD}
in vec2 vPlane;
out vec4 color;
uniform sampler2D uMilkyWay;
uniform float uIsland; // 島の方角
uniform vec4 uGlow[12]; // 触った所（海の上の位置）・触ってからの秒数・強さ

vec3 direction() {
  float r = dot(vPlane, vPlane) / 4.0, z = (1.0 - r) / (1.0 + r);
  return vec3(vPlane * (1.0 + z) / 2.0, z) * uView;
}

// 肉眼では見分けられない星。天の川の濃い所ほど多い。
float dust(vec2 uv, float rows, float rich) {
  float row = floor(uv.y * rows);
  vec2 p = vec2(uv.x * floor(rows * 2.0 * max(0.05, sin((row + 0.5) / rows * PI))), uv.y * rows), cell = floor(p);
  vec2 at = vec2(hash(cell + 3.1), hash(cell + 8.7)) * 0.8 + 0.1;
  vec2 away = (p - cell - at) / max(length(vec2(dFdx(uv.y), dFdy(uv.y))) * rows, 1e-4);
  return exp(-dot(away, away) * 1.3) * step(1.0 - rich, hash(cell + rows)) * (0.2 + 0.8 * square(hash(cell + 5.5)));
}
vec3 milkyWay(vec3 h, float fine) {
  vec3 e = toEquatorial(h, uSidereal);
  vec2 uv = vec2(0.5 - atan(e.y, e.x) / (2.0 * PI), 0.5 - asin(clamp(e.z, -1.0, 1.0)) / PI);
  vec3 c = textureLod(uMilkyWay, vec2(uv.x, uv.y * 2048.0 / 1720.0), 0.0).rgb;
  c = c * c;
  float light = max(dot(c, vec3(0.3, 0.5, 0.2)) - 0.013, 0.0);
  vec3 tint = c / max(dot(c, vec3(0.3, 0.5, 0.2)), 1e-3);
  // 一番明るい所は元の絵で色が飛んでいるので、まわりに合わせた暖かい色にする。
  tint = mix(tint, vec3(1.13, 0.97, 0.82), smoothstep(0.30, 0.62, light));
  // 薄い所は青く、濃い所は元の色に近づける。
  vec3 glow = mix(vec3(0.42, 0.62, 1.20), tint * vec3(1.10, 0.96, 0.94), smoothstep(0.01, 0.20, light) * 0.80);
  float lift = 1.05 * (1.0 - exp(-pow(light, 0.80) * 2.0));
  float rich = clamp(0.03 + light * 5.0, 0.0, 0.8) * fine;
  float grain = dust(uv, 900.0, rich) * 0.5 + dust(uv, 520.0, rich * 0.6) * 0.8;
  return glow * lift + mix(vec3(0.72, 0.85, 1.0), vec3(1.0, 0.85, 0.70), hash(floor(uv * 700.0))) * grain * (0.10 + lift * 0.9);
}

// 沖に見える、低くて平らな島。高さを角度で返す。
float offIsland(float at) { return mod(at - uIsland + PI, 2.0 * PI) - PI; }
float island(float at) {
  float x = offIsland(at);
  float body = smoothstep(-0.36, -0.20, x) * fall(0.06, 0.27, x);
  return body * (0.0065 + 0.0055 * noise(vec2(x * 9.0, 2.0)) + 0.0022 * noise(vec2(x * 60.0, 5.0)) + 0.0010 * noise(vec2(x * 260.0, 8.0))) - 0.0008;
}
// 島の明かり。
vec3 lamps(vec3 h) {
  float x = offIsland(atan(h.y, h.x)), cell = floor(x * 46.0);
  if (x < -0.27 || x > 0.12 || hash(vec2(cell, 3.0)) < 0.42) return vec3(0.0);
  vec2 at = vec2((cell + 0.2 + 0.6 * hash(vec2(cell, 1.0))) / 46.0, 0.0012 + 0.0040 * hash(vec2(cell, 7.0)));
  float d = length(vec2(x, h.z) - at) / max(uHalf.y / uSize.y * 2.0, 0.0011);
  return mix(vec3(1.0, 0.62, 0.28), vec3(0.85, 0.95, 1.0), step(0.8, hash(vec2(cell, 9.0)))) * (exp(-d * d * 0.9) + 0.10 * exp(-d * 0.42)) * (0.35 + 0.65 * hash(vec2(cell, 5.0)));
}

vec3 sky(vec3 h, float fine) {
  float up = max(h.z, 0.0), low = exp(-up * 5.5);
  vec2 around = normalize(h.xy + 1e-5);
  float toward = clamp(dot(around, normalize(uSun.xy + 1e-5)) * 0.5 + 0.5, 0.0, 1.0);
  float veil = cloud(h);

  vec3 night = mix(vec3(0.006, 0.014, 0.046), vec3(0.020, 0.062, 0.115), low);
  float air = fbm(around * 1.7 + vec2(up * 5.0, uTime * 0.004));
  night += vec3(0.010, 0.070, 0.072) * smoothstep(0.28, 0.78, air) * exp(-square((up - 0.15) / 0.17)) * 0.85;
  night += vec3(0.075, 0.095, 0.105) * exp(-up * 9.0);
  night += milkyWay(h, fine) * extinction(up) * uReveal * (0.80 + 0.4 * air);
  night = mix(night, vec3(0.030, 0.050, 0.078) + night * 0.12, veil * 0.82);

  float rise = smoothstep(-0.31, -0.02, uSun.z), day = smoothstep(-0.05, 0.22, uSun.z);
  vec3 dusk = mix(vec3(0.030, 0.070, 0.21), vec3(0.16, 0.22, 0.40), low);
  dusk += vec3(1.05, 0.42, 0.13) * exp(-up * 8.0) * pow(toward, 3.0);
  dusk += vec3(0.48, 0.17, 0.27) * exp(-up * 3.8) * pow(toward, 1.4) * 0.6;
  dusk = mix(dusk, mix(vec3(0.17, 0.15, 0.27), vec3(1.0, 0.46, 0.30), pow(toward, 2.2)), veil * 0.7);
  vec3 noon = mix(vec3(0.07, 0.27, 0.62), vec3(0.50, 0.74, 0.90), exp(-up * 3.4));
  noon = mix(noon, vec3(0.96, 0.98, 1.0), veil * 0.85);
  vec3 c = mix(night * mix(1.0, darkness(), rise), dusk, rise * 0.95);
  c = mix(c, noon, day);
  float disc = dot(h, uSun);
  float ridge = island(atan(h.y, h.x));
  vec3 land = mix(vec3(0.004, 0.008, 0.014), mix(vec3(0.05, 0.05, 0.09), vec3(0.09, 0.19, 0.17), day), rise) + c * 0.16;
  c = mix(c, land, fall(ridge - 0.0004, ridge + 0.0012, h.z));
  c += lamps(h) * (1.0 - smoothstep(-0.12, 0.03, uSun.z));
  return c + step(ridge, h.z) * vec3(1.0, 0.86, 0.66) * (smoothstep(0.99985, 0.99995, disc) * 3.0 + 0.45 * exp((disc - 1.0) * 380.0)) * smoothstep(-0.05, 0.01, uSun.z);
}

// 波の高さ。1 画素に収まらない細かい波は、ちらつくので省く。
float swell(vec2 p, vec4 keep) {
  float t = uTime;
  float h = noise(p * 0.22 + vec2(0.16, 0.10) * t) * 1.5 * keep.x;
  h += noise(mat2(0.86, 0.5, -0.5, 0.86) * p * 0.55 + vec2(-0.21, 0.26) * t) * 0.62 * keep.y;
  h += noise(mat2(0.5, 0.86, -0.86, 0.5) * p * 1.35 + vec2(0.42, 0.21) * t) * 0.23 * keep.z;
  h += noise(p * 3.3 + vec2(-0.5, 0.6) * t) * 0.075 * keep.w;
  return h;
}

vec3 sea(vec3 h) {
  float down = max(-h.z, 0.0006);
  vec2 p = h.xy / down * 3.0; // 目の高さは 3 m
  float far = length(p);
  // 1 画素が、海の上でどれだけの長さになるか。
  float foot = 3.0 / (down * down) * uHalf.y * 2.0 / uSize.y;
  vec4 keep = 1.0 - smoothstep(vec4(0.10), vec4(0.42), foot * vec4(0.22, 0.55, 1.35, 3.3));
  float e = 0.05 + far * 0.004;
  float a = swell(p, keep), b = swell(p + vec2(e, 0.0), keep), c = swell(p + vec2(0.0, e), keep);
  vec3 n = normalize(vec3((a - b) / e * 0.15, (a - c) / e * 0.15, 1.0));
  vec3 r = reflect(h, n);
  // 省いた波の分は、映る所を上下にずらした横の筋で表す。
  float at = atan(h.y, h.x), depth = log(down);
  float rough = 1.0 - dot(keep, vec4(0.25));
  float streak = noise(vec2(at * 90.0 + uTime * 0.10, depth * 34.0 + uTime * 0.7)) * 0.6 + noise(vec2(at * 210.0 - uTime * 0.16, depth * 78.0 - uTime * 0.9)) * 0.4;
  r.z = abs(r.z) + 0.004 + rough * (0.02 + 0.17 * streak * streak);
  float facing = clamp(dot(-h, n), 0.0, 1.0);
  float mirror = 0.03 + 0.97 * pow(1.0 - facing, 4.2);

  // 水の色。明るいうちは、近くの浅い所ほど青緑になる。
  float rise = smoothstep(-0.30, 0.02, uSun.z), day = smoothstep(-0.04, 0.24, uSun.z);
  float shoal = exp(-far * 0.021) * (0.72 + 0.55 * fbm(p * 0.05 + 3.0) * keep.x);
  vec3 water = vec3(0.002, 0.014, 0.024) + vec3(0.0, 0.020, 0.024) * shoal;
  water = mix(water, vec3(0.014, 0.075, 0.13) + vec3(0.0, 0.10, 0.11) * shoal, rise);
  water = mix(water, mix(vec3(0.0, 0.16, 0.42), vec3(0.02, 0.66, 0.68), clamp(shoal, 0.0, 1.0)) * (0.9 + 0.25 * (a - 1.2)), day);
  vec3 light = mix(water, sky(normalize(r), 0.0), mirror);

  // ウミホタル。触った所から、水の動きに乗って青く光る。
  float shine = 0.0;
  for (int i = 0; i < 12; i++) {
    float age = uGlow[i].z;
    if (uGlow[i].w <= 0.0) continue;
    vec2 q = p - uGlow[i].xy;
    float reach = (0.35 + 0.75 * (1.0 - exp(-age * 1.1))) * (0.5 + length(uGlow[i].xy) * 0.075);
    float d = length(q) / reach + (a - 1.2) * 0.42;
    float life = exp(-age * 0.85) * uGlow[i].w;
    float ring = exp(-square((d - 1.05) * 2.4)) * 0.30;
    shine += (exp(-d * d * 1.6) + ring) * life;
  }
  if (shine > 0.002) {
    vec2 s = p * (6.0 + 90.0 / (1.0 + far)), cell = floor(s);
    float grain = fall(0.0, 0.62, length(s - cell - vec2(hash(cell), hash(cell + 4.0)))) * step(0.62, hash(cell + 9.0));
    grain *= 0.55 + 0.45 * sin(uTime * 5.0 + hash(cell + 2.0) * 40.0);
    light += (vec3(0.005, 0.17, 0.42) * smoothstep(0.75, 1.55, a) + vec3(0.18, 0.72, 1.0) * grain * 0.9) * shine;
  }
  // 水平線の近くは、空気でかすむ。
  vec3 mist = sky(normalize(vec3(h.xy, 0.012)), 0.0);
  return mix(light, mist, fall(0.0, 0.012, down) * 0.55);
}

void main() {
  vec3 h = direction();
  float edge = fwidth(h.z);
  vec3 c = h.z > edge ? sky(h, 1.0) : h.z < -edge ? sea(h) : mix(sea(vec3(h.xy, -edge)), sky(vec3(h.xy, edge), 0.0), h.z / edge * 0.5 + 0.5);
  c = 1.0 - exp(-c * 1.6);
  c += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * 0.012;
  color = vec4(c, 1.0);
}`;

const LIGHT = `
layout(location = 0) in float aTurn; // 赤経
layout(location = 1) in vec2 aLight; // 等級・色
layout(location = 2) in float aRise; // 赤緯
vec3 place() {
  float a = aTurn * 6.28318531, d = aRise * 1.57079633;
  return vec3(cos(d) * cos(a), cos(d) * sin(a), sin(d));
}
float magnitude() { return aLight.x * 10.2 - 2.0; }
vec3 tint() {
  float t = aLight.y * 2.55 - 0.4;
  vec3 c = mix(vec3(0.60, 0.74, 1.0), vec3(1.0, 0.98, 0.95), smoothstep(-0.3, 0.45, t));
  return mix(c, vec3(1.0, 0.62, 0.32), smoothstep(0.45, 1.9, t));
}
const vec4 NOWHERE = vec4(3.0, 3.0, 0.0, 1.0);
`;

/** 星。`uMirror` が 1 のときは、海に映った光の筋。 */
export const STAR = `${HEAD}${LIGHT}
uniform float uMirror;
out vec4 vColor;
out vec3 vShape;
void main() {
  vec3 h = toHorizontal(place(), uSidereal);
  float m = magnitude(), seed = hash(vec2(aTurn, aRise) * 91.0);
  if (h.z < 0.004) { gl_Position = NOWHERE; return; }
  gl_Position = project(uMirror > 0.5 ? vec3(h.xy, -h.z) : h);
  if (gl_Position.z < -0.3) { gl_Position = NOWHERE; return; }
  gl_Position.z = 0.0;
  float beat = sin(uTime * (3.0 + 4.0 * seed) + seed * 400.0);
  float shimmer = 1.0 + beat * mix(0.08, 0.38, exp(-h.z * 3.5));
  float strength = min(1.8 * pow(10.0, -0.19 * (m - 2.1)), 1.3) * extinction(h.z) * shimmer * darkness() * uReveal * (1.0 - cloud(h) * 0.9);
  float radius = (0.60 + 2.7 * pow(10.0, -0.19 * (m + 1.5))) * max(uDpr, 1.15);
  float spread = m < 2.6 ? 13.0 : 3.2;
  if (uMirror > 0.5) {
    radius *= 0.9;
    spread = 34.0;
    strength *= 0.30 * fall(0.05, 0.75, h.z);
  }
  gl_PointSize = max(radius * spread, 3.0 * uDpr);
  vShape = vec3(gl_PointSize * 0.5 / radius, m < 2.6 ? 0.30 : 0.0, seed);
  vColor = vec4(tint(), strength);
}`;

export const STAR_LIGHT = `${HEAD}
uniform float uMirror;
in vec4 vColor;
in vec3 vShape;
out vec4 color;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  if (uMirror > 0.5) {
    // 波で縦に伸びて、ちぎれて揺れる。
    float t = uTime * 1.4 + vShape.z * 60.0;
    float sway = (noise(vec2(p.y * 7.0 - t, vShape.z * 90.0)) - 0.5) * 0.30 * (0.25 + abs(p.y));
    float broken = smoothstep(0.30, 0.75, noise(vec2(p.y * 11.0 - t * 1.6, vShape.z * 50.0 + 5.0)));
    float line = exp(-square((p.x - sway) * vShape.x * 0.55)) * exp(-p.y * p.y * 4.5);
    color = vec4(vColor.rgb * line * broken * vColor.a, 0.0);
    return;
  }
  float d = length(p), r = d * vShape.x;
  float core = exp(-r * r * 1.25), halo = vShape.y * exp(-r * 0.60) * fall(0.4, 1.0, d);
  color = vec4(mix(vColor.rgb, vec3(1.0), core * 0.5) * (core + halo) * vColor.a, 0.0);
}`;

/** 空が回った跡。星 1 つを 1 本の帯にする。 */
export const TRAIL = `${HEAD}${LIGHT}
uniform float uTrail; // 跡の長さ（恒星時）
uniform float uSteps;
out vec4 vColor;
out float vSide;
void main() {
  float t = min(float(gl_VertexID / 2) / uSteps, 1.0), side = float(gl_VertexID % 2) * 2.0 - 1.0;
  vec3 h = toHorizontal(place(), uSidereal - uTrail * t);
  vec4 a = project(h), b = project(toHorizontal(place(), uSidereal - uTrail * t - 0.004));
  vec2 along = (b.xy - a.xy) * uSize;
  float m = magnitude(), width = (0.7 + 1.1 * pow(10.0, -0.2 * (m + 1.0))) * uDpr + 0.5;
  vec2 across = vec2(-along.y, along.x) / max(length(along), 1e-4) * width * side;
  gl_Position = vec4(a.xy + across / uSize * 2.0, 0.0, 1.0);
  float strength = min(1.1 * pow(10.0, -0.17 * (m - 2.0)), 1.0) * extinction(h.z) * darkness() * step(0.0, h.z);
  vColor = vec4(tint(), a.z < -0.3 ? 0.0 : strength * pow(max(1.0 - t, 0.0), 1.3) * min(1.0, abs(uTrail) * 14.0));
  vSide = side;
}`;

export const TRAIL_LIGHT = `#version 300 es
precision highp float;
in vec4 vColor;
in float vSide;
out vec4 color;
void main() { color = vec4(vColor.rgb * vColor.a * (1.0 - vSide * vSide), 0.0); }`;

/** 流れ星。 */
export const METEOR = `${HEAD}
uniform vec3 uFrom;
uniform vec3 uTo;
out vec3 vAlong; // 端からの長さ・真ん中からの離れ方・全体の長さ
void main() {
  vec4 a = project(toHorizontal(uFrom, uSidereal)), b = project(toHorizontal(uTo, uSidereal));
  vec2 p = a.xy * uSize * 0.5, q = b.xy * uSize * 0.5, along = q - p;
  float size = max(length(along), 1e-3), side = float(gl_VertexID / 2) * 2.0 - 1.0, t = float(gl_VertexID % 2), reach = 12.0 * uDpr;
  along /= size;
  vec2 at = mix(p - along * reach, q + along * reach, t) + vec2(-along.y, along.x) * side * reach;
  vAlong = vec3(mix(-reach, size + reach, t), side * reach, size) / uDpr;
  gl_Position = min(a.z, b.z) < -0.2 ? vec4(3.0, 3.0, 0.0, 1.0) : vec4(at / uSize * 2.0, 0.0, 1.0);
}`;

export const METEOR_LIGHT = `#version 300 es
precision highp float;
in vec3 vAlong;
uniform float uStrength;
out vec4 color;
float square(float x) { return x * x; } // pow は負の数で値が決まらない
void main() {
  float at = vAlong.x, away = vAlong.y, size = vAlong.z, t = clamp(at / size, 0.0, 1.0);
  float body = exp(-square(away / (0.35 + 1.1 * t))) * t * t * step(0.0, at) * step(at, size);
  float head = exp(-(square(at - size) + away * away) / 5.0) + 0.25 * exp(-length(vec2(at - size, away)) * 0.5);
  color = vec4(mix(vec3(0.55, 0.95, 0.85), vec3(1.0), t) * (body + head) * uStrength, 0.0);
}`;
