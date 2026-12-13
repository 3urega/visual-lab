# Liquid Glass Lens

## 1. Identificación y descripción

| Campo | Valor |
|--------|--------|
| ID | `liquid-glass-lens` |
| Familia | `shaders` |
| Ubicación | [`src/experiments/shaders/liquid-glass-lens/`](../src/experiments/shaders/liquid-glass-lens/) |

Lente interactiva de “cristal líquido” sobre un fondo contrastado generado por código: refracción, blur, aberración cromática y brillos en borde vía **SkSL RuntimeEffect**.

Notas técnicas legadas: [`LIQUID-GLASS-LENS.md`](../LIQUID-GLASS-LENS.md).

## 2. Resultado visual esperado

Fondo procedural (gradientes, círculos, arcos, cuadrícula). Una región tipo superelipse sigue el dedo/ratón; dentro se ve el fondo distorsionado, ampliado y desenfocado con franjas RGB y halo en el borde.

## 3. Técnicas gráficas utilizadas

- `Skia.RuntimeEffect` + child `ImageShader` (`iChannel0`).
- Máscara superelipse (`pow` 8) y capas `rb1` / `rb2` / `rb3`.
- Kernel 9×9 de muestreo UV con zoom radial.
- Aberración cromática (muestreo R/G/B desplazado en X).
- Fondo: `Surface.Make` (web) / offscreen imperativo → `makeNonTextureImage()`.

## 4. Cómo se construye el efecto

1. `buildBackdropImage` rasteriza escena rica a `SkImage` (memo por tamaño).
2. Shader full-screen `Fill` + `ImageShader` como entrada.
3. Uniforms: resolución, posición lente (`iMouse`), dimensiones, intensidades.
4. Pan actualiza `lensX` / `lensY` en UI thread; parámetros del inspector copiados a `SharedValue` en `useEffect`.

Ver [`Component.tsx`](../src/experiments/shaders/liquid-glass-lens/Component.tsx), [`liquidGlassLens.sksl.ts`](../src/experiments/shaders/liquid-glass-lens/shaders/liquidGlassLens.sksl.ts).

## 5. Sistema de animación

- Posición de lente: continua vía gesto (no `iTime` global).
- Parámetros animables solo cuando el usuario mueve sliders (sin loop temporal propio del shader).

## 6. Interacción y gestos

- `Gesture.Pan`: arrastre de lente con clamp al radio.
- Sin tap ni pausa.

## 7. Parámetros configurables

`lensRadius`, `refractionIntensity`, `magnification`, `blurIntensity`, `chromaticAberration`, `edgeGlow`, `specularIntensity`.

**Presets:** Crystal Clear, Liquid Glass, Magnifying Lens, Ethereal.

## 8. Arquitectura y archivos relevantes

- [`compileLiquidGlassEffect.ts`](../src/experiments/shaders/liquid-glass-lens/utils/compileLiquidGlassEffect.ts) — compilación con reintento en web.
- [`buildBackdropImage.ts`](../src/experiments/shaders/liquid-glass-lens/utils/buildBackdropImage.ts).
- Fallback declarativo: [`RefractionBackdrop.tsx`](../src/experiments/shaders/liquid-glass-lens/layers/RefractionBackdrop.tsx) si falta effect/imagen.

## 9. Consideraciones de rendimiento

Blur 9×9 por píxel dentro de la lente: coste GPU notable en web. Un solo `RuntimeEffect` por sesión. Regenerar backdrop solo al cambiar tamaño canvas.

## 10. Limitaciones conocidas

- Web depende de CanvasKit (`WithSkiaWeb`) y superficie CPU para backdrop.
- Si `RuntimeEffect.Make` falla, se muestra fallback (en dev, mensaje).
- Inspiración [alexandrius/liquid-glass-rn-skia](https://github.com/alexandrius/liquid-glass-rn-skia) / Shadertoy Dominaants; repo referencia sin LICENSE en raíz — atribución en SkSL.

## 11. Posibilidades de reutilización y composición

- Patrón **post-procesado localizado** (lupa sobre cualquier `SkImage`).
- Fondo intercambiable (captura de otra capa Skia, textura de mandala rasterizada).
- Uniforms de borde/brillo reutilizables para UI “glass” en Camino.

## 12. Referencias y atribuciones

- Shadertoy [3cdXDX](https://www.shadertoy.com/view/3cdXDX) (Dominaants).
- [alexandrius/liquid-glass-rn-skia](https://github.com/alexandrius/liquid-glass-rn-skia) — adaptación SkSL en Visual Lab.