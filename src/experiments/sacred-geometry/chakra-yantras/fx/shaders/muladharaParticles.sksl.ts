/** FX-03 — motas orbitales lentas + chisporroteo sutil (SkSL). */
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

float cracklePop(float t, float fi, float h1) {
  float rate = 0.55 + h1 * 1.15;
  float u = t * rate + fi * 2.17;
  float slot = floor(u);
  float f = fract(u);
  float gate = step(0.78, hash21(vec2(slot, fi + 19.4)));
  float attack = smoothstep(0.0, 0.06, f);
  float decay = 1.0 - smoothstep(0.05, 0.28, f);
  float spike = attack * decay * gate;
  spike *= 0.45 + 0.55 * hash21(vec2(slot + 3.1, fi * 1.33));
  return spike;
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
  float spd = max(iSpeed, 0.015) * (0.55 + iBreath * 0.18);

  for (int i = 0; i < 32; i++) {
    float fi = float(i);
    float h1 = hash21(vec2(fi * 1.73, 4.2));
    float h2 = hash21(vec2(fi * 2.41, 9.7));
    float h3 = hash21(vec2(fi * 3.07, 1.1));

    float spawn = step(h3, 0.22 + iDensity * 0.78);
    if (spawn < 0.5) {
      continue;
    }

    float isCrackle = step(0.9, h2);

    float orbitR = mix(0.22, 0.74, h1);
    orbitR += sin(t * 0.28 + fi * 0.55) * 0.018;

    float dir = h2 > 0.5 ? 1.0 : -1.0;
    float omega = (0.06 + h1 * 0.16) * dir;
    float ang = h2 * 6.28318 + t * spd * omega * 1.15;
    ang += sin(t * 0.45 + fi * 0.9) * 0.035;

    vec2 pos = iCenter + vec2(cos(ang), sin(ang)) * orbitR * artR;
    float pr = length(pos - iCenter) / artR;
    float localMask = smoothstep(0.1, 0.18, pr) * (1.0 - smoothstep(0.75, 0.95, pr));

    float d = length(fragCoord - pos);
    float baseSize = mix(1.0, 3.2, h1) * (0.92 + 0.12 * iBreath);
    float size = baseSize * mix(1.0, 0.52, isCrackle);

    float core = smoothstep(size, 0.0, d);
    float halo = smoothstep(size * 3.5, 0.0, d) * mix(0.18, 0.28, isCrackle);

    float driftGlow = 0.72 + 0.28 * sin(t * (0.55 + h1 * 0.9) + fi * 1.1);
    float crackle = cracklePop(t, fi, h1);
    float twinkle = mix(driftGlow, 0.08 + crackle * 0.92, isCrackle);

    vec3 crimson = vec3(1.0, 0.38, 0.18);
    vec3 gold = vec3(1.0, 0.84, 0.42);
    vec3 warmGlint = vec3(1.0, 0.9, 0.68);
    vec3 col = mix(crimson, gold, smoothstep(0.25, 0.85, h1));
    col = mix(col, warmGlint, isCrackle * crackle);

    float a = (core + halo) * twinkle * localMask * region * (0.32 + 0.68 * iDensity);
    a *= mix(1.0, 0.75 + crackle * 0.45, isCrackle);

    premul += col * a;
    alphaSum += a;
  }

  alphaSum = min(alphaSum, 0.78);
  return vec4(premul, alphaSum);
}
`;