import { COSMIC_SHARED_SKSL } from './cosmicShared.sksl';

export const COSMIC_PROCEDURAL_SKSL = `${COSMIC_SHARED_SKSL}
uniform float iTime;
uniform vec2 iResolution;
uniform vec3 color1;
uniform vec3 color2;
uniform vec3 color3;
uniform vec3 color4;
uniform float speed;
uniform float energyIntensity;
uniform float colorIntensity;
uniform float glow;
uniform float distortion;
uniform float particleDensity;
uniform float noiseScale;
uniform float turbulence;
uniform float fbmOctaves;

float fbm(vec3 p, float octaves) {
  float v = 0.0;
  float a = 0.5;
  for (float i = 0.0; i < 5.0; i += 1.0) {
    if (i < octaves) {
    v += a * (snoise3(p) * 0.5 + 0.5);
    p *= 2.1;
    a *= 0.5;
    }
  }
  return v;
}

vec4 main(vec2 fragCoord) {
  vec2 p = sphereUv(fragCoord, iResolution);
  float len = length(p);
  float mask = sphereMask(len);
  if (mask < 0.002) {
    return vec4(COSMIC_BACKDROP, 1.0);
  }

  float t = iTime * speed;
  vec3 q = vec3(p * noiseScale, t * 0.35);
  vec3 warp = vec3(
    snoise3(q + vec3(0.0, 0.0, t * 0.2)),
    snoise3(q + vec3(5.1, 1.3, 0.0)),
    snoise3(q + vec3(0.0, 8.2, 2.8))
  );
  q += warp * turbulence * 0.55;

  float d = fbm(q, clamp(fbmOctaves, 3.0, 5.0));
  float d2 = fbm(q * 1.9 + vec3(2.0, 8.0, t * 0.1), clamp(fbmOctaves, 3.0, 5.0));
  float density = mix(d, d2, 0.42) * energyIntensity;

  vec3 deep = color1 * (0.9 + 0.1 * colorIntensity);
  vec3 mid = mix(color2, color3, 0.5) * colorIntensity;
  vec3 hot = color3 * 1.15;
  vec3 peak = mix(color4, vec3(1.0), 0.55);

  vec3 interior = paletteMix(density, deep, mid, hot, peak);
  interior *= 0.55 + 0.75 * density;

  float rim = pow(1.0 - len, 2.5) * (0.35 + distortion * 0.4);
  rim *= 0.8 + 0.2 * sin(t * 1.1 + len * 8.0);
  vec3 rimCol = mix(color2, color4, 0.4) * rim;

  float edgeNoise = snoise3(vec3(p * 4.0, t * 0.5)) * 0.5 + 0.5;
  mask *= smoothstep(0.0, 0.08 + distortion * 0.12, edgeNoise + 0.35);

  vec3 col = interior * mask + rimCol;
  col = applyHalo(col, len, glow);
  col += addParticles(p, t, particleDensity, len);

  col = shoulder(col * energyIntensity);
  float grain = (hash21(floor(fragCoord * 0.5)) - 0.5) / 255.0;
  col = clamp(col + grain, 0.0, 1.0);
  return vec4(mix(COSMIC_BACKDROP, col, mask), 1.0);
}
`;