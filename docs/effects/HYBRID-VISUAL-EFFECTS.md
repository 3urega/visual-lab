# Hybrid Visual Effects

## 1. Objetivo

Comparar **tres implementaciones del mismo concepto**: una esfera energética cósmica (inspirada en Energy Orb, sin modificarlo) usando:

| Modo | Enfoque |
|------|---------|
| `procedural` | Solo SkSL + ruido |
| `textured` | Texturas PNG locales + SkSL de composición |
| `hybrid` | Texturas deformadas + capas procedurales |

Código: [`src/experiments/shaders/hybrid-visual-effects/`](../../src/experiments/shaders/hybrid-visual-effects/).

## 2. Diferencias entre métodos

- **Procedural:** máximo control matemático, cero memoria de textura, coste GPU en FBM por píxel.
- **Textured:** detalle fotográfico rápido (nebulosa NASA), riesgo de aspecto “sticker” sin máscara y shading — mitigado con máscara esférica, grading y rim.
- **Hybrid:** textura aporta riqueza de color; FBM aporta vida y filamentos; un solo pass evita parches obvios.

## 3. Arquitectura por modo

- **Procedural:** `cosmicProcedural.sksl.ts` → un `Rect` centrado + `Shader`.
- **Textured / Hybrid:** mismo `Rect` + `Shader` con dos hijos `ImageShader` (`iChannel0` nebula, `iChannel1` filamentos).
- Selector de modo: chips en [`Component.tsx`](../../src/experiments/shaders/hybrid-visual-effects/Component.tsx) + `renderMode` en inspector (`resolveParameterDefinitions` filtra controles).

## 4. Técnicas de shader

- Simplex 3D (`snoise3`), FBM hasta 5 octavas (procedural), domain warp (procedural/hybrid).
- Máscara esférica `sphereMask`, rim, `applyHalo`, partículas hash (`addParticles`), `shoulder`.
- Textured: muestreo `iChannel0.eval(px)`, contraste, mezcla con filamentos, tinte por paleta.

## 5. Texturas

Ver [`assets/hybrid-visual-effects/TEXTURES.md`](../../assets/hybrid-visual-effects/TEXTURES.md).

- `nebula_color.png` — recorte Hubble/NASA dominio público, 1024².
- `filament_noise.png` — derivado + ruido lab, 512².

## 6. Composición de capas (hybrid)

1. Base nebula (textura)  
2. Deformación UV (ruido animado)  
3. Energía FBM × `proceduralInfluence`  
4. Iluminación (`glow`, rim)  
5. Partículas  
6. Acabado (`surfaceDetail`, `layerBlend`)

## 7. Animación

[`useHybridVisualAnimation.ts`](../../src/experiments/shaders/hybrid-visual-effects/hooks/useHybridVisualAnimation.ts): `useClock`, `useAnimatedReaction`, `notifyChange`. Parámetros → `useSharedValue` en `useEffect`. Sin `setState` por frame.

## 8. Limitaciones

- Tres compilaciones SkSL al cargar el módulo; fallo en web muestra mensaje dev.
- Partículas son sparks en shader, no sistema de partículas CPU.
- `fbmOctaves` > 5 no soportado (bucle fijo).
- Inspector filtrado requiere `resolveParameterDefinitions` (opcional en `VisualExperiment`).

## 9. Rendimiento observado

- **Procedural:** más costoso en GPU (FBM multi-octava en todo el disco).
- **Textured:** suele ser más barato por píxel (muestreo de textura).
- **Hybrid:** intermedio-alto (textura + FBM).
- HUD del lab mide **intervalo del bucle JS**, no FPS de Skia — ver panel técnico y `PerformanceHud`.

## 10. Ventajas / inconvenientes

| Enfoque | Ventaja | Inconveniente |
|---------|---------|----------------|
| Procedural | Escalable, sin assets, tinte total | Más difícil igualar foto-realismo |
| Textured | Detalle inmediato | Assets, UV, seam/banding |
| Hybrid | Mejor acabado artístico | Más uniforms y tuning |

## 11. Reutilización en Camino de Conciencia

- **Procedural:** orbes de estado, iconografía ligera.
- **Textured:** fondos con fotografía controlada (misma paleta de presets).
- **Hybrid:** momentos “hero” (inicio de sesión, hitos del camino).

## Conclusión técnica

- Efectos **abstractos y parametrizables** → procedural.  
- **Look editorial** con arte fijo → textured.  
- **Producto contemplativo premium** → hybrid, con texturas CC0 y capa procedimental fina.

## Validación

- `npm run typecheck`  
- Galería: `hybrid-visual-effects`  
- Android físico: pendiente de verificación en dispositivo cuando esté disponible