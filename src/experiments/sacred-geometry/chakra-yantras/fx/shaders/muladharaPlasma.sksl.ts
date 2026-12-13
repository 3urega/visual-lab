/** FX-02 — vapor lento (humo que se evapora, sin giro cíclico). */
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

  float t = iTime * max(iSpeed, 0.006) * 0.42;

  float sway = (fbm(uv * 1.35 + vec2(t * 0.022, 0.0)) - 0.5) * 0.14 * iTurbulence;
  vec2 drift = vec2(sway, -t * 0.11 - r * 0.028);
  vec2 p = uv + drift;

  float warp = fbm(p * 2.0 + vec2(t * 0.018, t * 0.014));
  float riseShear = fbm(vec2(p.x * 1.5 + warp * 0.35, p.y * 2.4 - t * 0.09));

  float fil = 0.0;
  for (int k = 0; k < 4; k++) {
    float fk = float(k);
    vec2 q = p * (1.15 + fk * 0.28);
    q += vec2(fk * 0.85, -t * (0.045 + fk * 0.012));
    q.x += warp * (0.22 + fk * 0.06);

    float layer = fbm(q + vec2(riseShear * 0.65, -t * 0.035));
    float soft = smoothstep(0.48, 0.64, layer) * (1.0 - smoothstep(0.64, 0.82, layer));
    float wisp = soft * (0.26 - fk * 0.05);
    fil += wisp;
  }

  float ring = smoothstep(0.18, 0.3, r) * (1.0 - smoothstep(0.66, 0.96, r));
  float lift = 0.68 + 0.32 * smoothstep(-0.25, 0.62, uv.y);
  float breathe = 0.86 + 0.14 * riseShear;

  fil *= ring * lift * breathe;
  fil *= smoothstep(0.0, 0.11, r);

  vec3 crimson = vec3(0.92, 0.14, 0.12);
  vec3 amber = vec3(1.0, 0.45, 0.12);
  vec3 gold = vec3(1.0, 0.78, 0.32);
  float heat = clamp(fil * 1.25 + riseShear * 0.18, 0.0, 1.0);
  vec3 col = mix(crimson, amber, smoothstep(0.12, 0.62, heat));
  col = mix(col, gold, smoothstep(0.5, 0.92, heat) * 0.65);

  float alpha = fil * iIntensity * (0.5 + warp * 0.28);
  alpha *= smoothstep(0.0, 0.12, r);

  return vec4(col * alpha, alpha);
}
`;