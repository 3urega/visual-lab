/** FX-03 — motas lentas, trayectorias irregulares, destellos visibles (SkSL). */
export const MULADHARA_PARTICLES_SKSL = `
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 iCenter;
uniform float iArtRadius;
uniform float iDensity;
uniform float iSpeed;
uniform float iBreath;
uniform float iVisibility;
uniform vec3 iColorDeep;
uniform vec3 iColorMid;
uniform vec3 iColorBright;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float cracklePop(float t, float fi, float h1) {
  float rate = 0.55 + h1 * 1.15;
  float u = t * rate + fi * 2.17;
  float slot = floor(u);
  float f = fract(u);
  float gate = step(0.62, hash21(vec2(slot, fi + 19.4)));
  float attack = smoothstep(0.0, 0.07, f);
  float decay = 1.0 - smoothstep(0.05, 0.3, f);
  float spike = attack * decay * gate;
  spike *= 0.5 + 0.5 * hash21(vec2(slot + 3.1, fi * 1.33));
  return spike;
}

float glintShimmer(float t, float fi, float h1) {
  float rate = 0.95 + h1 * 1.25;
  float u = t * rate + fi * 1.47;
  float slot = floor(u);
  float f = fract(u);
  float gate = step(0.38, hash21(vec2(slot, fi + 41.2)));
  float attack = smoothstep(0.0, 0.09, f);
  float decay = 1.0 - smoothstep(0.07, 0.38, f);
  return attack * decay * gate * (0.45 + 0.55 * hash21(vec2(slot + 1.7, fi)));
}

float wander(float fi, float t, float rate) {
  float slot = floor(t * rate + fi * 0.31);
  return hash21(vec2(fi * 1.57 + slot * 0.41, fi + slot * 1.13));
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

  for (int i = 0; i < 40; i++) {
    float fi = float(i);
    float h1 = hash21(vec2(fi * 1.73, 4.2));
    float h2 = hash21(vec2(fi * 2.41, 9.7));
    float h3 = hash21(vec2(fi * 3.07, 1.1));
    float h4 = hash21(vec2(fi * 0.67, 14.8));

    float spawn = step(h3, 0.26 + iDensity * 0.74);
    if (spawn < 0.5) {
      continue;
    }

    float isCrackle = step(0.86, h2);
    float isGlint = (1.0 - isCrackle) * step(0.52, h4);

    float orbitR = mix(0.2, 0.74, h1);
    orbitR += (wander(fi, t, 0.11 + h2 * 0.07) - 0.5) * 0.1;
    orbitR += sin(t * 0.19 + fi * 0.67 + h2 * 4.9) * 0.022;

    float localMask = smoothstep(0.08, 0.16, orbitR) * (1.0 - smoothstep(0.76, 0.96, orbitR));

    float dir = h2 > 0.5 ? 1.0 : -1.0;
    float omega = (0.035 + h1 * 0.14) * dir * (0.65 + h3 * 1.05);
    float ang = h2 * 6.28318 + t * spd * omega * 1.1;
    ang += (wander(fi + 7.0, t, 0.09 + h1 * 0.06) - 0.5) * 2.1;
    ang += sin(t * (0.27 + h1 * 0.41) + fi * 1.45) * (0.08 + h3 * 0.14);

    vec2 jitter = vec2(
      (wander(fi + 22.0, t, 0.13 + h2 * 0.05) - 0.5) * 0.11,
      (wander(fi + 33.0, t, 0.1 + h1 * 0.04) - 0.5) * 0.1
    );
    jitter.y -= t * spd * 0.03 * (0.25 + h1 * 0.55);

    vec2 pos = iCenter + vec2(cos(ang), sin(ang)) * orbitR * artR + jitter * artR;

    float d = length(fragCoord - pos);
    float baseSize = mix(1.0, 3.0, h1) * (0.92 + 0.12 * iBreath);
    float size = baseSize;
    size *= mix(1.0, 0.62, isCrackle);
    size = max(size * mix(1.0, 0.78, isGlint), mix(1.15, 1.55, isGlint));

    float core = smoothstep(size, 0.0, d);
    float halo = smoothstep(size * 3.8, 0.0, d) * mix(0.18, 0.42, max(isCrackle, isGlint));

    float lumBase = 0.35 + 0.65 * hash21(vec2(fi, 11.7));
    float lumWalk = 0.68 + 0.32 * wander(fi + 5.0, t, 0.055 + h1 * 0.045);
    float intensity = lumBase * lumWalk;
    intensity = mix(intensity, max(intensity, 0.72), isGlint);

    float driftGlow = 0.68 + 0.32 * sin(t * (0.42 + h1 * 0.75) + fi * 1.05);
    float crackle = cracklePop(t, fi, h1);
    float shimmer = glintShimmer(t, fi + 60.0, h1);

    float twinkle = driftGlow;
    twinkle = mix(twinkle, 0.12 + crackle * 0.92, isCrackle);
    twinkle = mix(twinkle, driftGlow * (0.62 + shimmer * 1.05), isGlint);

    vec3 warmGlint = mix(iColorMid, iColorBright, 0.72);
    vec3 col = mix(iColorDeep, iColorMid, smoothstep(0.2, 0.88, h1));
    col = mix(col, iColorBright, smoothstep(0.65, 0.95, h1) * 0.35);
    float glintMix = min(1.0, max(isCrackle * crackle, isGlint * shimmer * 1.1));
    col = mix(col, warmGlint, glintMix);
    col = mix(col, vec3(1.0, 0.97, 0.88), glintMix * 0.62);

    float a = (core + halo) * twinkle * intensity * localMask * region * (0.34 + 0.66 * iDensity);
    a *= max(iVisibility, 0.35);
    a *= mix(1.0, 0.75 + crackle * 0.65, isCrackle);
    a *= mix(1.0, 1.45 + lumBase * 0.35, isGlint);

    premul += col * a;
    alphaSum += a;
  }

  alphaSum = min(alphaSum, 0.88);
  return vec4(premul, alphaSum);
}
`;