import { COSMIC_SHARED_SKSL } from './cosmicShared.sksl';

export const COSMIC_HYBRID_SKSL = `${COSMIC_SHARED_SKSL}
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
uniform float textureMotion;
uniform float textureInfluence;
uniform float proceduralInfluence;
uniform float layerBlend;
uniform float surfaceDetail;
uniform float noiseScale;
uniform float turbulence;
uniform shader iChannel0;
uniform shader iChannel1;

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * (snoise3(p) * 0.5 + 0.5);
    p *= 2.1;
    a *= 0.5;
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
  vec3 wq = vec3(p * noiseScale, t * 0.3);
  vec2 warp = vec2(
    snoise3(wq),
    snoise3(wq + vec3(9.0, 2.0, 0.0))
  ) * (0.04 + distortion * 0.06) * turbulence;

  vec2 texUv = p * textureScale + warp + vec2(t * textureMotion * 0.035);
  texUv = texUv * 0.5 + 0.5;
  vec2 px = texUv * iResolution.xy;

  vec3 texBase = vec3(iChannel0.eval(px).rgb);
  vec3 fil = vec3(iChannel1.eval(px * 0.75 + vec2(t * 6.0)).rgb);
  vec3 texCol = mix(texBase, texBase * (0.5 + fil * 1.6), layerBlend * 0.65);

  float proc = fbm3(vec3(p * (1.8 + surfaceDetail), t * 0.4) + vec3(warp, 0.0));
  vec3 procCol = paletteMix(proc * energyIntensity, color1, color2, color3, color4);

  vec3 interior = mix(procCol * proceduralInfluence, texCol * colorIntensity, textureInfluence);
  interior = mix(interior, interior * procCol, layerBlend * 0.35);

  float rim = pow(1.0 - len, 2.8) * (0.25 + surfaceDetail * 0.35);
  interior += mix(color3, color4, 0.45) * rim * distortion;

  vec3 col = interior * mask;
  col = applyHalo(col, len, glow);
  col += addParticles(p, t, particleDensity, len);
  col = shoulder(col * energyIntensity);

  return vec4(mix(COSMIC_BACKDROP, clamp(col, 0.0, 1.0), mask), 1.0);
}
`;