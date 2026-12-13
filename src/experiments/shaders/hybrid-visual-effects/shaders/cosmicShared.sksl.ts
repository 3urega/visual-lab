/** Shared SkSL helpers for cosmic sphere experiment (Visual Lab original). */
export const COSMIC_SHARED_SKSL = `
const vec3 COSMIC_BACKDROP = vec3(0.0196, 0.0196, 0.0314);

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

vec3 shoulder(vec3 x) {
  vec3 k = vec3(0.85);
  return min(x, k) + 0.18 * (vec3(1.0) - exp(-max(x - k, 0.0) * 4.5));
}

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec2 sphereUv(vec2 fragCoord, vec2 res) {
  vec2 c = res * 0.5;
  return (fragCoord - c) / min(res.x, res.y);
}

float sphereMask(float len) {
  return 1.0 - smoothstep(0.88, 1.02, len);
}

vec3 paletteMix(float d, vec3 deep, vec3 mid, vec3 hot, vec3 peak) {
  vec3 a = mix(deep, mid, smoothstep(0.08, 0.5, d));
  vec3 b = mix(a, hot, smoothstep(0.38, 0.78, d));
  return mix(b, peak, smoothstep(0.72, 0.96, d));
}

vec3 addParticles(vec2 p, float t, float density, float len) {
  float mask = smoothstep(1.05, 0.35, len);
  vec3 spark = vec3(0.0);
  for (float k = 0.0; k < 6.0; k += 1.0) {
    vec2 cell = floor(p * (8.0 + k * 2.0) + k * 3.7);
    vec2 f = fract(p * (8.0 + k * 2.0) + k * 3.7);
    float h = hash21(cell + vec2(t * 0.02 * (k + 1.0)));
    if (h > 0.92 - density * 0.12) {
      float b = smoothstep(0.0, 0.35, 0.35 - length(f - 0.5));
      spark += vec3(0.85, 0.92, 1.0) * b * (0.25 + 0.75 * h);
    }
  }
  return spark * mask * density;
}

vec3 applyHalo(vec3 col, float len, float glowAmt) {
  float halo = exp(-max(len - 0.72, 0.0) * 6.0) * glowAmt;
  return col + col * halo * 0.45;
}
`;