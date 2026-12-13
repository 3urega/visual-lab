import { AURORA_FIELDS_COMMON_SKSL } from './auroraFieldsCommon.sksl';

export const AURORA_FIELDS_SKSL = `${AURORA_FIELDS_COMMON_SKSL}

vec3 curtainPalette(float d, float ySky, float fi) {
  float n = snoise2(vec2(ySky * 4.5 + fi * 0.7, d * 2.0 + fi)) * 0.5 + 0.5;
  vec3 a = mix(color1, color2, smoothstep(0.1, 0.45, d));
  vec3 b = mix(a, color3, smoothstep(0.35, 0.72, d + n * 0.2));
  return mix(b, color4, smoothstep(0.65, 0.95, d + n * 0.15) * d);
}

vec3 evalLayer(float fi, float x, float ySky, float tMaster) {
  float seed = hash11(fi * 13.71 + 2.0);
  float seed2 = hash11(fi * 7.31 + 11.0);
  float depthLag = 0.65 + fi * 0.38;
  float tLag = tMaster - ySky * depthLag * 0.22;

  float center = 0.12 + 0.76 * seed
    + 0.035 * sin(tLag * (0.27 + fi * 0.041) + fi * 1.7)
    + 0.02 * cos(tLag * (0.19 + fi * 0.033) + seed2 * 6.28);

  float width = 0.032 + 0.11 * seed2 * seed2;

  float wave = sin(ySky * (7.5 + fi * 0.4) + tLag * (1.05 + fi * 0.08) + fi * 2.1);
  float turb = (snoise2(vec2(ySky * 2.8 + fi * 0.5, tLag * 0.31)) * 0.5 + 0.5);
  float xWarp = waviness * (wave + turbulence * (turb - 0.5) * 0.7) * 0.11;

  float cx = x - xWarp;
  float dx = (cx - center) / max(width, 0.015);
  float lateral = 1.0 / (1.0 + dx * dx * 2.8);
  lateral *= 1.0 - smoothstep(2.2, 3.4, abs(dx));

  float h = clamp(height, 0.35, 1.0);
  float bandLow = 1.0 - h;
  float bandHigh = 1.0 - h * 0.12;
  float vert = smoothstep(bandLow - 0.06, bandLow + 0.14, ySky);
  vert *= 1.0 - smoothstep(bandHigh - 0.05, bandHigh + 0.2, ySky);

  float dens = lateral * vert;
  dens *= 0.82 + 0.18 * sin(tLag * (0.71 + fi * 0.11) + seed * 12.0);

  float dNorm = clamp(dens * (1.15 + seed * 0.35), 0.0, 1.2);
  vec3 col = curtainPalette(dNorm, ySky, fi);
  return col * dens * intensity * (0.55 + 0.45 * seed);
}

vec4 main(vec2 fragCoord) {
  vec2 uv = fragCoord / iResolution;
  float x = uv.x;
  float yTop = 1.0 - uv.y;
  float ySky = yTop + viewOffset;
  ySky = clamp(ySky, -0.15, 1.25);

  float tMaster = iTime * speed;
  float layerCount = clamp(layers, 3.0, 9.0);

  vec3 sumCol = vec3(0.0);
  float sumLuma = 0.0;

  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    if (fi < layerCount) {
      vec3 layerCol = evalLayer(fi, x, ySky, tMaster);
      float l = max(max(layerCol.r, layerCol.g), layerCol.b);
      sumCol += layerCol;
      sumLuma += l;
    }
  }

  vec3 aurora = sumCol / (1.0 + sumCol);

  float atmos = glow * (0.12 + 0.88 * (snoise2(vec2(x * 1.3, ySky * 0.8 + tMaster * 0.05)) * 0.5 + 0.5));
  atmos *= smoothstep(0.0, 0.35 + height * 0.4, ySky) * (1.0 - smoothstep(0.75, 1.05, ySky));
  vec3 glowCol = mix(color2, color3, 0.45) * atmos * (0.4 + sumLuma * 0.15);

  vec3 finalCol = BACKDROP + aurora + glowCol;

  float grain = (fract(sin(dot(floor(fragCoord * 0.5), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.04;
  finalCol += grain;

  float alpha = clamp(max(max(finalCol.r, finalCol.g), finalCol.b), 0.0, 1.0);
  return vec4(clamp(finalCol, 0.0, 1.0), alpha);
}
`;