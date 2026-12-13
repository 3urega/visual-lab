/** FX-02 — energía que se evapora hacia afuera (plumas radiales, sin giro cíclico). */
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

  float t = iTime * max(iSpeed, 0.006) * 0.48;
  float outT = t * (0.62 + iTurbulence * 0.48) * 3.0;

  float side = (fbm(uv * 1.75 + vec2(outT * 0.028, 0.0)) - 0.5) * 0.22 * iTurbulence;
  float upBias = smoothstep(-0.35, 0.55, uv.y);

  float fil = 0.0;
  float streaks = 0.0;

  for (int k = 0; k < 5; k++) {
    float fk = float(k);
    float rScale = 2.55 + fk * 0.52;
    float rFlow = r * rScale - outT * (0.2 + fk * 0.055);
    float aCoord = ang * (1.35 + fk * 0.26) + side * (1.15 + fk * 0.28);

    vec2 samp = vec2(aCoord, rFlow + fk * 0.35);
    float n = fbm(samp + vec2(fk * 1.9, outT * 0.03));
    float nAhead = fbm(samp + vec2(0.0, 0.16 + fk * 0.02));

    float wisp = smoothstep(0.4, 0.55, n) * (1.0 - smoothstep(0.55, 0.8, n));
    float streak = smoothstep(0.015, 0.2, n - nAhead) * wisp;

    fil += wisp * (0.27 - fk * 0.038);
    streaks += streak * (0.34 - fk * 0.048);
  }

  float emit = fil + streaks * 1.75;

  float innerSource = smoothstep(0.15, 0.27, r) * (1.0 - smoothstep(0.27, 0.4, r));
  float tendril = fbm(vec2(ang * 3.2 + side, r * 4.8 - outT * 0.38));
  emit += innerSource * smoothstep(0.42, 0.72, tendril) * 0.42;

  float escapeBand = smoothstep(0.3, 0.55, r) * (1.0 - smoothstep(0.72, 1.0, r));
  emit *= 0.38 + escapeBand * (0.92 + fil * 0.55);
  emit *= 0.72 + upBias * 0.28;

  float outerFade = 1.0 - smoothstep(0.62, 0.98, r);
  emit *= outerFade;
  emit *= smoothstep(0.06, 0.15, r);

  vec3 crimson = vec3(0.92, 0.14, 0.12);
  vec3 amber = vec3(1.0, 0.45, 0.12);
  vec3 gold = vec3(1.0, 0.78, 0.32);
  vec3 paleMist = vec3(1.0, 0.62, 0.28);

  float heat = clamp(emit * 1.35, 0.0, 1.0);
  float radialTint = mix(heat, heat * 0.82, smoothstep(0.38, 0.9, r));
  vec3 col = mix(crimson, amber, smoothstep(0.1, 0.58, radialTint));
  col = mix(col, gold, smoothstep(0.45, 0.88, radialTint) * 0.72);
  col = mix(col, paleMist, smoothstep(0.55, 0.95, r) * emit * 0.45);

  float alpha = emit * iIntensity * (0.62 + outerFade * 0.22);
  alpha *= smoothstep(0.0, 0.1, r);

  return vec4(col * alpha, alpha);
}
`;