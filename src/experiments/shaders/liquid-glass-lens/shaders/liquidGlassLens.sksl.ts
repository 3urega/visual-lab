/**
 * Liquid glass lens SkSL — adapted for Visual Lab.
 *
 * Inspired by:
 * - Dominaants, Shadertoy https://www.shadertoy.com/view/3cdXDX
 * - alexandrius/liquid-glass-rn-skia
 */
export const LIQUID_GLASS_LENS_SKSL = `
uniform float2 iResolution;
uniform float2 iMouse;
uniform shader iChannel0;

uniform float2 glassDimensions;
uniform float refractionIntensity;
uniform float magnification;
uniform float blurIntensity;
uniform float chromaticAberration;
uniform float edgeGlow;
uniform float specularIntensity;

half4 main(float2 fragCoord) {
  float2 uv = fragCoord / iResolution.xy;

  float2 mouse = iMouse.xy;
  float2 pixel_dist = fragCoord - mouse;
  float2 norm_dist = pixel_dist / (glassDimensions * 0.5);
  float roundedBox = pow(abs(norm_dist.x), 8.0) + pow(abs(norm_dist.y), 8.0);

  float rb1 = clamp((1.0 - roundedBox) * 8.0, 0.0, 1.0);
  float rb2 = clamp((0.95 - roundedBox * 0.95) * 16.0, 0.0, 1.0)
            - clamp(pow(0.9 - roundedBox * 0.95, 1.0) * 16.0, 0.0, 1.0);
  float rb3 = (clamp((1.5 - roundedBox * 1.1) * 2.0, 0.0, 1.0)
            - clamp(pow(1.0 - roundedBox * 1.1, 1.0) * 2.0, 0.0, 1.0)) * edgeGlow;

  float ca = chromaticAberration / iResolution.x;
  float2 pxBase = uv * iResolution.xy;

  half4 fragColor;
  float transition = smoothstep(0.0, 1.0, rb1 + rb2);

  if (transition > 0.0) {
    float zoom = max(0.05, magnification - roundedBox * refractionIntensity * 0.5);
    float2 lens = (uv - 0.5) * zoom + 0.5;

    half4 blurredColor = half4(0.0);
    float total = 0.0;
    float stepPx = 0.5 + blurIntensity * 0.12;
    for (float x = -4.0; x <= 4.0; x += 1.0) {
      for (float y = -4.0; y <= 4.0; y += 1.0) {
        float2 offset = float2(x, y) * stepPx / iResolution.xy;
        float2 sampleUv = offset + lens;
        float2 samplePx = sampleUv * iResolution.xy;
        half r = iChannel0.eval(samplePx + float2(ca, 0)).r;
        half g = iChannel0.eval(samplePx).g;
        half b = iChannel0.eval(samplePx - float2(ca, 0)).b;
        half a = iChannel0.eval(samplePx).a;
        blurredColor += half4(r, g, b, a);
        total += 1.0;
      }
    }
    blurredColor /= total;

    float2 m2 = (uv - mouse / iResolution.xy);
    float gradient = clamp((clamp(m2.y, 0.0, 0.2) + 0.1) / 2.0, 0.0, 1.0)
      + clamp((clamp(-m2.y, -1000.0, 0.2) * rb3 + 0.1) / 2.0, 0.0, 1.0);
    gradient *= specularIntensity;

    half4 lighting = clamp(
      blurredColor + half4(rb1) * gradient + half4(rb2) * 0.3 * specularIntensity,
      0.0,
      1.0
    );
    half r0 = iChannel0.eval(pxBase + float2(ca, 0)).r;
    half g0 = iChannel0.eval(pxBase).g;
    half b0 = iChannel0.eval(pxBase - float2(ca, 0)).b;
    half a0 = iChannel0.eval(pxBase).a;
    half4 originalColor = half4(r0, g0, b0, a0);
    fragColor = mix(originalColor, lighting, transition);
  } else {
    half r0 = iChannel0.eval(pxBase + float2(ca, 0)).r;
    half g0 = iChannel0.eval(pxBase).g;
    half b0 = iChannel0.eval(pxBase - float2(ca, 0)).b;
    half a0 = iChannel0.eval(pxBase).a;
    fragColor = half4(r0, g0, b0, a0);
  }

  return fragColor;
}
`;