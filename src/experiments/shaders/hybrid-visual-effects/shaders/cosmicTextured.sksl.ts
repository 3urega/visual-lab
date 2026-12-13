import { COSMIC_SHARED_SKSL } from './cosmicShared.sksl';

export const COSMIC_TEXTURED_SKSL = `${COSMIC_SHARED_SKSL}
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
uniform float textureScale;
uniform float textureContrast;
uniform float textureBlend;
uniform float textureMotion;
uniform shader iChannel0;
uniform shader iChannel1;

vec4 main(vec2 fragCoord) {
  vec2 p = sphereUv(fragCoord, iResolution);
  float len = length(p);
  float mask = sphereMask(len);
  if (mask < 0.002) {
    return vec4(COSMIC_BACKDROP, 1.0);
  }

  float t = iTime * speed;
  vec2 texUv = p * textureScale + vec2(t * textureMotion * 0.04, -t * textureMotion * 0.03);
  texUv = texUv * 0.5 + 0.5;

  vec2 px = texUv * iResolution.xy;
  vec3 n0 = vec3(iChannel0.eval(px).rgb);
  vec3 n1 = vec3(iChannel1.eval(px * 0.8 + vec2(t * 8.0)).rgb);

  n0 = pow(n0, vec3(0.85 + textureContrast * 0.35));
  n1 = pow(n1, vec3(1.1 + textureContrast * 0.25));
  vec3 texCol = mix(n0, n0 * (0.6 + n1 * 1.4), textureBlend);

  vec3 deep = color1;
  vec3 grade = paletteMix(length(texCol) * energyIntensity, deep, color2, color3, color4);
  vec3 interior = mix(texCol, grade * colorIntensity, 0.62);

  float shade = 1.0 - len * 0.35 + distortion * (snoise3(vec3(p * 3.0, t)) * 0.5 + 0.5) * 0.25;
  vec3 col = interior * shade * mask;

  float rim = pow(1.0 - len, 3.0) * (0.3 + glow * 0.25);
  col += mix(color3, color4, 0.5) * rim;

  col = applyHalo(col, len, glow);
  col += addParticles(p, t, particleDensity, len) * 0.85;
  col = shoulder(col * energyIntensity);

  return vec4(mix(COSMIC_BACKDROP, clamp(col, 0.0, 1.0), mask), 1.0);
}
`;