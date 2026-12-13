/**
 * Visual Lab home — «Observatorio profundo» (shell UI, no experimento de catálogo).
 */
export const LAB_OBSERVATORY_SKSL = `
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 iFocal;

const vec3 BACKDROP = vec3(0.0235, 0.0314, 0.0588);
const vec3 COL_ACCENT = vec3(0.478, 0.659, 1.0);
const vec3 COL_WARM = vec3(0.769, 0.643, 1.0);
const vec3 COL_GLOW = vec3(0.431, 0.906, 0.784);

float hash11(float p) {
  return fract(sin(p * 127.1) * 43758.5453);
}

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
  p3 += dot(p3, p3.yxz + 19.19);
  return -1.0 + 2.0 * fract(vec3(p3.x + p3.y, p3.x + p3.z, p3.y + p3.z) * p3.zyx);
}

float snoise3(vec3 p) {
  const float K1 = 0.333333333;
  const float K2 = 0.166666667;
  vec3 i = floor(p + (p.x + p.y + p.z) * K1);
  vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
  vec3 e = step(vec3(0.0), d0 - d0.yzx);
  vec3 i1 = e * (1.0 - e.zxy);
  vec3 i2 = 1.0 - e.zxy * (1.0 - e);
  vec3 d1 = d0 - (i1 - K2);
  vec3 d2 = d0 - (i2 - K1);
  vec3 d3 = d0 - 0.5;
  vec4 h = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
  vec4 n = h * h * h * h * vec4(dot(d0, hash33(i)), dot(d1, hash33(i + i1)), dot(d2, hash33(i + i2)), dot(d3, hash33(i + 1.0)));
  return dot(vec4(31.316), n);
}

float snoise2(vec2 p) {
  return snoise3(vec3(p.x, p.y, 0.0));
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  vec2 shift = vec2(100.0);
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 4; i++) {
    v += a * (snoise2(p) * 0.5 + 0.5);
    p = rot * p * 2.0 + shift;
    a *= 0.5;
  }
  return v;
}

float stars(vec2 uv, float t) {
  vec2 gv = fract(uv) - 0.5;
  vec2 id = floor(uv);
  float n = hash21(id);
  float size = step(0.985, n);
  float tw = 0.65 + 0.35 * sin(t * (2.0 + n * 8.0) + n * 6.283);
  float d = length(gv);
  float star = size * smoothstep(0.12, 0.0, d) * tw;
  return star;
}

float shootingStar(vec2 uv, float t) {
  float cycle = 9.0;
  float phase = mod(t, cycle);
  if (phase > 1.2) {
    return 0.0;
  }
  float p = phase / 1.2;
  vec2 start = vec2(0.15 + 0.1 * sin(t * 0.3), 0.85);
  vec2 dir = normalize(vec2(0.92, -0.38));
  vec2 head = start + dir * p * 0.55;
  float along = dot(uv - head, dir);
  float perp = abs(dot(uv - head, vec2(-dir.y, dir.x)));
  float trail = smoothstep(0.0, -0.35, along) * smoothstep(0.0, 0.35, along + 0.35);
  trail *= smoothstep(0.012, 0.0, perp);
  return trail * (1.0 - p);
}

vec3 nebula(vec2 uv, float t) {
  vec2 q = uv * 2.2 + vec2(t * 0.012, t * 0.008);
  float n = fbm(q);
  float n2 = fbm(q * 1.7 + vec2(5.2, 1.1) - t * 0.01);
  float m = smoothstep(0.25, 0.85, n * 0.55 + n2 * 0.45);
  vec3 col = mix(BACKDROP, COL_ACCENT * 0.35, m);
  col = mix(col, COL_WARM * 0.28, smoothstep(0.5, 0.95, n2) * 0.7);
  return col;
}

vec3 auroraVeil(vec2 uv, float t) {
  float y = uv.y;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float seed = hash11(fi * 17.0);
    float center = 0.35 + 0.3 * seed + 0.02 * sin(t * (0.2 + fi * 0.05) + fi);
    float xWarp = 0.06 * sin(y * 6.0 + t * (0.4 + fi * 0.1) + seed * 6.28);
    float dx = (uv.x - center - xWarp) / 0.18;
    float band = 1.0 / (1.0 + dx * dx * 3.0);
    band *= smoothstep(0.15, 0.45, y) * (1.0 - smoothstep(0.55, 0.92, y));
    vec3 layerCol = mix(COL_GLOW, COL_WARM, fi * 0.35) * band * (0.15 + seed * 0.1);
    sum += layerCol;
  }
  return sum;
}

vec3 centerHalo(vec2 uv, vec2 focal, float t) {
  vec2 c = focal;
  float dist = length(uv - c);
  float breath = 0.5 + 0.5 * sin(t * 0.55);
  float ring = smoothstep(0.22, 0.19, abs(dist - (0.14 + breath * 0.02)));
  ring *= 0.35 + 0.25 * sin(t * 0.8 + dist * 12.0);
  float halo = exp(-dist * 4.5) * (0.25 + breath * 0.15);
  vec3 ringCol = mix(COL_ACCENT, COL_WARM, 0.45) * ring;
  vec3 haloCol = COL_WARM * halo * 0.5;
  return ringCol + haloCol;
}

vec3 focalGlow(vec2 uv, vec2 focal, float t) {
  vec2 d = uv - focal;
  float r = length(d);
  float spot = exp(-r * 6.0) * 0.12;
  float rays = pow(max(0.0, sin(atan(d.y, d.x) * 8.0 + t * 0.3)), 6.0) * exp(-r * 3.0) * 0.08;
  return (COL_ACCENT * spot + COL_WARM * rays);
}

vec4 main(vec2 fragCoord) {
  vec2 uv = fragCoord / iResolution;
  vec2 aspect = vec2(iResolution.x / iResolution.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;

  float t = iTime;
  vec2 focal = clamp(iFocal, vec2(0.08), vec2(0.92));

  vec3 col = nebula(p * 0.5 + 0.5, t);

  vec2 starUv = uv * vec2(iResolution.x / iResolution.y * 120.0, 120.0);
  col += vec3(0.9, 0.95, 1.0) * stars(starUv, t) * 0.85;

  col += auroraVeil(uv, t);

  col += centerHalo(uv, focal, t);
  col += focalGlow(uv, focal, t);

  col += vec3(1.0, 0.95, 0.85) * shootingStar(uv, t) * 0.9;

  vec2 vigUv = (uv - 0.5) * 1.15;
  float vig = 1.0 - dot(vigUv, vigUv) * 1.35;
  col *= clamp(vig, 0.35, 1.0);

  float grain = (hash21(floor(fragCoord * 0.5)) - 0.5) * 0.035;
  col += grain;

  return vec4(col, 1.0);
}
`;