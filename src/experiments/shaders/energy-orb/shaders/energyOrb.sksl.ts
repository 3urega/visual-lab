/**
 * Energy Orb main SkSL — adapted from react-native-magic-orb orb.sksl.ts (MIT).
 * https://github.com/Ungkarl/react-native-magic-orb
 * Visual Lab extensions: breathingIntensity, pulseBoost, Nebula/Solar volumetric interiors.
 */
import { ENERGY_ORB_COMMON_SKSL } from './energyOrbCommon.sksl';

export const ENERGY_ORB_SKSL = `${ENERGY_ORB_COMMON_SKSL}
uniform float glowIntensity;

vec3 shoulder(vec3 x) {
  vec3 k = vec3(0.8);
  return min(x, k) + 0.2 * (vec3(1.0) - exp(-max(x - k, 0.0) * 5.0));
}

float ringDist(float a, float b) {
  return abs(fract(a - b + 0.5) - 0.5);
}

vec3 paletteColor(int i) {
  if (i == 0) return color1;
  if (i == 1) return color2;
  if (i == 2) return color3;
  if (i == 3) return color4;
  return color5;
}

float dither(vec2 p) {
  return (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
}

float fbm4(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  v += a * (snoise3(p) * 0.5 + 0.5);
  p *= 2.1;
  a *= 0.5;
  v += a * (snoise3(p) * 0.5 + 0.5);
  p *= 2.1;
  a *= 0.5;
  v += a * (snoise3(p) * 0.5 + 0.5);
  p *= 2.1;
  a *= 0.5;
  v += a * (snoise3(p) * 0.5 + 0.5);
  return v;
}

vec3 nebulaDomain(vec3 p, float t, float turb) {
  vec3 q = vec3(
    snoise3(p + vec3(0.0, 0.0, t * 0.17)),
    snoise3(p + vec3(5.2, 1.3, 0.0)),
    snoise3(p + vec3(0.0, 8.3, 2.8))
  );
  return p + q * turb;
}

vec3 nebulaInterior(vec2 uv, float len, float r0, float t) {
  float tInt = t * interiorMotion;
  vec3 p = vec3(uv * nebulaScale, tInt * 0.4);
  p = nebulaDomain(p, tInt, nebulaTurbulence);
  float d = fbm4(p);
  float dFine = fbm4(p * 1.85 + vec3(12.0, 3.0, tInt * 0.12));
  float density = mix(d, dFine, 0.42);
  density = clamp(density, 0.0, 1.0);

  vec3 deep = color1 * 1.15;
  vec3 mid = mix(color2, color3, smoothstep(0.25, 0.7, density));
  vec3 hot = vec3(1.0, 0.55, 0.92);
  vec3 col = mix(deep, mid, smoothstep(0.15, 0.55, density));
  col = mix(col, color3, smoothstep(0.5, 0.78, density));
  col = mix(col, hot, smoothstep(0.78, 0.96, density) * density);

  float core = exp(-len * 1.8) * 0.35;
  float energy = 0.38 + 0.85 * density + core;
  float pulse = 0.9 + 0.1 * sin(tInt * 1.2 + snoise3(p * 0.6) * 3.0);
  float depth = 1.0 - smoothstep(r0 * 0.15, r0 * 0.92, len) * 0.35;
  return col * energy * pulse * depth;
}

vec3 solarDomain(vec3 p, float t, float turb) {
  vec3 q1 = vec3(
    snoise3(p + vec3(t * 0.11, 0.0, 1.7)),
    snoise3(p + vec3(3.1, 2.4, t * 0.09)),
    snoise3(p + vec3(0.8, 5.6, 0.0))
  );
  p += q1 * turb * 0.55;
  vec3 q2 = vec3(
    snoise3(p + vec3(7.2, 0.0, t * 0.08)),
    snoise3(p + vec3(0.0, 4.3, 1.1)),
    snoise3(p + vec3(2.9, 8.1, t * 0.06))
  );
  return p + q2 * turb * 0.42;
}

vec3 solarInterior(vec2 uv, float len, float r0, float ang, float t) {
  float tPlasma = t * interiorMotion;
  vec3 p = vec3(uv * nebulaScale, tPlasma * 0.55);
  p = solarDomain(p, tPlasma, nebulaTurbulence);
  float base = fbm4(p);
  float gran = fbm4(p * 3.2 + vec3(tPlasma * 0.18, 0.0, 4.5));
  float fil = snoise3(p * 5.8 + vec3(0.0, tPlasma * 0.22, 9.0)) * 0.5 + 0.5;
  float density = clamp(mix(base, gran, clamp(solarGranulation, 0.0, 1.0)) + fil * 0.12, 0.0, 1.0);
  float hotspots = smoothstep(0.62, 0.92, density);

  vec3 dark = color1 * 1.05;
  vec3 mid = mix(color2, color3, smoothstep(0.22, 0.62, density));
  vec3 hot = vec3(1.0, 0.95, 0.7);
  vec3 col = mix(dark, mid, smoothstep(0.12, 0.5, density));
  col = mix(col, color3, smoothstep(0.42, 0.72, density));
  col = mix(col, hot, hotspots);

  float core = exp(-len * 2.4) * 0.42;
  float energy = 0.4 + 0.6 * density + core;
  float pulse = 0.88 + 0.12 * sin(tPlasma * 1.65 + gran * 5.5)
    + 0.06 * sin(tPlasma * 2.35 + base * 4.0);
  float depth = 1.0 - smoothstep(r0 * 0.12, r0 * 0.9, len) * 0.28;
  return col * energy * pulse * depth;
}

float solarProminence(float ang, float dr, float r0, float t) {
  if (dr < 0.0 || dr > r0 * 0.12) return 0.0;
  float tCor = t * interiorMotion * 0.4;
  float nAng = snoise3(vec3(cos(ang) * 2.1, sin(ang) * 2.1, tCor)) * 0.5 + 0.5;
  float gate = smoothstep(0.72, 0.88, nAng);
  if (gate < 0.01) return 0.0;
  float radial = 1.0 - smoothstep(0.0, r0 * 0.12, dr);
  float lobe = pow(radial, 1.6) * gate;
  return lobe * clamp(solarFlareIntensity, 0.0, 1.0);
}

vec4 main(vec2 fragCoord) {
  vec2 center = iResolution.xy * 0.5;
  float size = min(iResolution.x, iResolution.y);
  vec2 uv = (fragCoord - center) / size * 2.4;

  float ang = atan(uv.y, uv.x);
  float len = length(uv);
  float invLen = len > 0.0 ? 1.0 / len : 0.0;

  float midRadius = mix(innerRadius, 1.0, 0.5);
  float n0 = snoise3(vec3(uv * invLen * midRadius * noiseScale, iTime * noiseSpeed)) * 0.5 + 0.5;

  float amp = clamp(intensity, 0.0, 1.0);
  float minRadius = mix(innerRadius, 1.0, 0.5 - (amp * 0.5));
  float maxRadius = mix(innerRadius, 1.0, 0.5 + (amp * 0.5));
  float r0 = mix(minRadius, maxRadius, n0);

  float d0 = distance(uv, (r0 * invLen) * uv);
  float v0 = light1(1.0, 10.0, d0);
  v0 *= (1.0 + pulseBoost * 0.35);

  v0 *= smoothstep(r0 * 1.05, r0, len);
  float innerFade = smoothstep(r0 * 0.8, r0 * 0.95, len);
  v0 *= mix(innerFade, 1.0, 0.3);

  float a1 = 1.6 * sin(iTime * 0.31) + 1.1 * sin(iTime * 0.53 + 1.3) - 0.25 * iTime;
  float att1 = mix(2.5, 14.0, 0.5 + 0.5 * sin(iTime * 0.53));
  float s1 = smoothstep(0.1, 0.8, 0.5 + 0.5 * sin(iTime * 0.41));

  float a2 = 3.1 + 1.8 * sin(iTime * 0.27 + 2.0) + 0.9 * sin(iTime * 0.61 + 0.4) + 0.2 * iTime;
  float att2 = mix(3.0, 18.0, 0.5 + 0.5 * sin(iTime * 0.71 + 2.0));
  float s2 = smoothstep(0.1, 0.8, 0.5 + 0.5 * sin(iTime * 0.29 + 2.2));
  s2 = max(s2, 0.35 * (1.0 - s1));

  vec2 pos1 = vec2(cos(a1), sin(a1)) * r0;
  vec2 pos2 = vec2(cos(a2), sin(a2)) * r0;
  float v1 = light2(1.5 * s1, att1, distance(uv, pos1))
    + light2(1.25 * s2, att2, distance(uv, pos2));
  v1 *= light1(1.0, 50.0, d0);

  float v2 = smoothstep(1.0, mix(innerRadius, 1.0, n0 * 0.5), len);
  float v3 = smoothstep(innerRadius, mix(innerRadius, 1.0, 0.5), len);

  vec2 cdir = uv * invLen;
  float warp = 0.05 * snoise3(vec3(cdir * 0.7, iTime * 0.2 + 20.0));
  float u = ang / 6.2831853 + warp;
  float n = clamp(floor(colorCount + 0.5), 2.0, 5.0);
  float spacing = 1.0 / n;
  vec3 colSum = vec3(0.0);
  float kSum = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    if (fi < n) {
      float dir = mod(fi, 2.0) < 0.5 ? 1.0 : -1.0;
      float spd = 0.03 + 0.0075 * fi;
      float centerC = fi * spacing
        + dir * spd * iTime
        + 0.06 * sin(iTime * (0.19 + 0.05 * fi) + fi * 2.1);
      float blobSize = max(spacing, 0.25) * (0.7 + 0.2 * sin(iTime * (0.27 + 0.04 * fi) + fi * 1.3));
      float d = ringDist(u, centerC);
      float q = 1.0 + (d * d) / (blobSize * blobSize);
      float k = 1.0 / (q * q);
      colSum += paletteColor(i) * k;
      kSum += k;
    }
  }
  vec3 colBase = colSum / max(kSum, 0.0001);

  vec3 lightCol = (colBase + v1) * mix(1.0, v2 * v3, 0.1);
  lightCol = mix(vec3(0.0), lightCol, v0);

  float dr = len - r0;
  float reach = 5.4 + 1.3 * sin(iTime * 0.6);
  float rimSoft = 1.0 / (1.0 + dr * dr * 83.0);
  float glowOut = dr > 0.0 ? exp(-dr * reach) : 0.0;
  float breathAmt = clamp(breathingIntensity, 0.0, 1.0);
  float breathe = 1.0 - breathAmt * 0.15 + breathAmt * 0.15 * sin(iTime * 0.9);
  float patches = 0.75 + 0.5 * (snoise3(vec3(cdir * 1.3, iTime * 0.25)) * 0.5 + 0.5);
  if (interiorMode > 1.5) {
    float coronaPatch = 0.72 + 0.55 * (snoise3(vec3(cdir * 1.05, iTime * 0.18 + 3.0)) * 0.5 + 0.5);
    patches *= coronaPatch;
    reach *= 0.88 + 0.22 * coronaPatch;
  }
  float glow = (rimSoft * 0.45 + glowOut * 0.18) * 1.1 * breathe * patches * glowIntensity;
  if (interiorMode > 1.5) {
    glow *= max(solarCoronaBoost, 0.0);
  }
  glow *= (1.0 + pulseBoost * 0.5);
  glow *= 1.0 - smoothstep(0.95, 1.2, len);
  vec3 glowSrc = colBase + v1 * 0.5;
  if (interiorMode > 1.5) {
    glowSrc = mix(glowSrc, vec3(1.0, 0.85, 0.4), 0.45);
  }
  lightCol += glowSrc * glow;

  lightCol = shoulder(lightCol);

  if (interiorFill > 0.01 && len < r0 * 1.03) {
    float shellIn = 1.0 - smoothstep(r0 * 0.52, r0 * 0.96, len);
    float meetRing = smoothstep(r0 * 0.82, r0 * 0.96, len);
    if (interiorMode > 1.5) {
      vec3 sol = solarInterior(uv, len, r0, ang, iTime);
      lightCol = mix(lightCol, sol, shellIn * interiorFill);
      lightCol += sol * meetRing * 0.32 * interiorFill;
    } else if (interiorMode > 0.5) {
      vec3 neb = nebulaInterior(uv, len, r0, iTime);
      lightCol = mix(lightCol, neb, shellIn * interiorFill);
      lightCol += neb * meetRing * 0.28 * interiorFill;
    }
  }

  if (interiorMode > 1.5 && solarFlareIntensity > 0.01) {
    float prom = solarProminence(ang, dr, r0, iTime);
    if (prom > 0.001) {
      vec3 flareCol = mix(color2, vec3(1.0, 0.78, 0.35), 0.65);
      lightCol += flareCol * prom * 1.4;
    }
  }

  float centerMask = interiorFill > 0.01
    ? 1.0
    : smoothstep(0.0, innerRadius * 0.85, len);
  lightCol *= centerMask;
  lightCol = clamp(lightCol + dither(fragCoord), 0.0, 1.0);
  float alpha = max(max(lightCol.r, lightCol.g), lightCol.b);
  return vec4(lightCol, alpha);
}
`;