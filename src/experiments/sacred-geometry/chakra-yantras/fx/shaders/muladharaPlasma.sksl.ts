/** FX-02 — filamentos de plasma orgánicos alrededor del yantra (SkSL). */
export const MULADHARA_PLASMA_SKSL = `
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 iCenter;
uniform float iArtRadius;
uniform float iIntensity;
uniform float iSpeed;
uniform float iTurbulence;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise2(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

vec4 main(vec2 fragCoord) {
  vec2 uv = (fragCoord - iCenter) / max(iArtRadius, 1.0);
  float r = length(uv);
  float ang = atan(uv.y, uv.x);

  float t = iTime * max(iSpeed, 0.02);
  float n = fbm(vec2(ang * 1.8, r * 2.6 - t * 0.35) + vec2(t * 0.1, 0.0));
  float warp = fbm(uv * 2.2 + vec2(t * 0.12, -t * 0.08));

  float fil = 0.0;
  for (int k = 0; k < 5; k++) {
    float fk = float(k);
    float arms = 2.8 + fk * 0.55;
    float phase = t * (0.65 + fk * 0.12) + n * 3.2 + warp * iTurbulence * 4.0;
    float strand = sin(ang * arms + phase + sin(r * 3.5 - t) * 0.9);
    float radial = sin(r * (7.0 + fk) - t * 1.35 + warp * 2.0);
    float band = smoothstep(0.42, 0.98, abs(strand));
    float pulse = 0.45 + 0.55 * smoothstep(-0.15, 0.85, radial);
    fil += band * pulse * (0.14 + 0.07 * fk);
  }

  float ring = smoothstep(0.2, 0.32, r) * (1.0 - smoothstep(0.7, 0.98, r));
  float coreCouple = smoothstep(0.32, 0.48, r) * (0.65 + 0.35 * sin(t * 1.7 + ang * 2.0));
  fil *= ring * coreCouple;

  vec3 crimson = vec3(0.92, 0.14, 0.12);
  vec3 amber = vec3(1.0, 0.45, 0.12);
  vec3 gold = vec3(1.0, 0.78, 0.32);
  float heat = clamp(fil * 1.35 + n * 0.25, 0.0, 1.0);
  vec3 col = mix(crimson, amber, smoothstep(0.15, 0.65, heat));
  col = mix(col, gold, smoothstep(0.55, 0.95, heat) * 0.75);

  float alpha = fil * iIntensity * (0.55 + warp * 0.35);
  alpha *= smoothstep(0.0, 0.12, r);

  return vec4(col * alpha, alpha);
}
`;