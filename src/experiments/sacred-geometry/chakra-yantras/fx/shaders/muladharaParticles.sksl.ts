/** FX-03 — motas orbitales y chispas (SkSL, sin React por partícula). */
export const MULADHARA_PARTICLES_SKSL = `
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 iCenter;
uniform float iArtRadius;
uniform float iDensity;
uniform float iSpeed;
uniform float iBreath;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec4 main(vec2 fragCoord) {
  float artR = max(iArtRadius, 1.0);
  vec2 uv = fragCoord - iCenter;
  float rNorm = length(uv) / artR;

  float region = smoothstep(0.12, 0.2, rNorm) * (1.0 - smoothstep(0.82, 1.02, rNorm));
  region *= smoothstep(0.0, 0.08, iDensity);

  vec3 premul = vec3(0.0);
  float alphaSum = 0.0;

  float t = iTime;
  float spd = max(iSpeed, 0.02) * (0.75 + iBreath * 0.35);

  for (int i = 0; i < 32; i++) {
    float fi = float(i);
    float h1 = hash21(vec2(fi * 1.73, 4.2));
    float h2 = hash21(vec2(fi * 2.41, 9.7));
    float h3 = hash21(vec2(fi * 3.07, 1.1));

    float spawn = step(h3, 0.22 + iDensity * 0.78);
    if (spawn < 0.5) {
      continue;
    }

    float kind = step(0.86, h2);
    float orbitR = mix(0.2, 0.76, h1);
    orbitR += sin(t * 0.9 + fi * 0.55) * 0.025;

    float dir = h2 > 0.5 ? 1.0 : -1.0;
    float omega = (0.28 + h1 * 0.95) * dir * (1.0 + kind * 1.6);
    float ang = h2 * 6.28318 + t * spd * omega * 4.2;
    ang += sin(t * 1.7 + fi) * 0.06;

    vec2 pos = iCenter + vec2(cos(ang), sin(ang)) * orbitR * artR;
    float pr = length(pos - iCenter) / artR;
    float localMask = smoothstep(0.1, 0.18, pr) * (1.0 - smoothstep(0.75, 0.95, pr));

    float d = length(fragCoord - pos);
    float baseSize = mix(1.1, 3.6, h1) * (0.9 + 0.2 * iBreath);
    float size = baseSize * mix(1.0, 0.65, kind);

    float core = smoothstep(size, 0.0, d);
    float halo = smoothstep(size * 4.0, 0.0, d) * mix(0.22, 0.42, kind);

    float twinkle = 0.5 + 0.5 * sin(t * (3.5 + h1 * 5.0) + fi * 1.3);
    twinkle *= 0.65 + 0.35 * sin(t * 11.0 + h2 * 40.0);

    vec3 crimson = vec3(1.0, 0.38, 0.18);
    vec3 gold = vec3(1.0, 0.84, 0.42);
    vec3 whiteSpark = vec3(1.0, 0.96, 0.82);
    vec3 col = mix(crimson, gold, smoothstep(0.25, 0.85, h1));
    col = mix(col, whiteSpark, kind);

    float a = (core + halo) * twinkle * localMask * region * (0.35 + 0.65 * iDensity);
    a *= mix(1.0, 1.35, kind);

    premul += col * a;
    alphaSum += a;
  }

  alphaSum = min(alphaSum, 0.92);
  return vec4(premul, alphaSum);
}
`;