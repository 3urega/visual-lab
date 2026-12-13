# Foundation Pulse

## 1. Identificación y descripción

| Campo | Valor |
|--------|--------|
| ID | `foundation-pulse` |
| Familia | `foundation` |
| Ubicación | [`src/experiments/foundation/foundation-pulse/`](../src/experiments/foundation/foundation-pulse/) |

Experimento mínimo de validación (Fase A): demuestra que el stack **Skia + Reanimated** anima primitivas en un `Canvas` full-bleed. No es un efecto de producto; sirve como referencia de pulso, gradiente y halo.

## 2. Resultado visual esperado

Fondo oscuro con gradiente diagonal. Una esfera luminosa (círculo + `BlurMask`) se desplaza horizontalmente mientras pulsa su radio; núcleo blanco semitransparente en el centro del círculo.

## 3. Técnicas gráficas utilizadas

- `LinearGradient` en `Rect` (fondo).
- Primitiva `Circle` con color sólido.
- `BlurMask` con estilo `solid` (halo difuso).
- Animación de posición y radio vía `useDerivedValue` enlazado a Reanimated.

## 4. Cómo se construye el efecto

1. `phase` oscila 0→1 con `withRepeat` + `withTiming` (sin easing lineal, `Easing.inOut(sin)`).
2. `cx` deriva de `phase * travel * ancho útil`.
3. `pulseRadius` y `coreRadius` escalan con `phase`.
4. Tres capas: fondo, círculo con blur, núcleo interior.

Ver [`Component.tsx`](../src/experiments/foundation/foundation-pulse/Component.tsx).

## 5. Sistema de animación

- **Motor:** Reanimated 4 (`useSharedValue`, `withRepeat`, `withTiming`, `useDerivedValue`).
- **Hilo:** animación en UI thread; Skia lee valores derivados cada frame.
- **Sin** `useFrameCallback` ni shaders.

## 6. Interacción y gestos

Ninguna.

## 7. Parámetros configurables

| Parámetro | Tipo | Rol |
|-----------|------|-----|
| `radius` | number | Radio base del círculo |
| `glow` | number | Intensidad del `BlurMask` |
| `color` | color | Color del círculo principal |
| `travel` | number | Fracción del ancho para el recorrido horizontal |

Sin presets integrados.

## 8. Arquitectura y archivos relevantes

- [`index.ts`](../src/experiments/foundation/foundation-pulse/index.ts) — contrato `VisualExperiment`.
- [`meta.ts`](../src/experiments/foundation/foundation-pulse/meta.ts) — catálogo.
- [`types.ts`](../src/experiments/foundation/foundation-pulse/types.ts).

Registro: [`experimentCatalog.ts`](../src/core/experimentCatalog.ts), carga [`loadExperiment.ts`](../src/core/loadExperiment.ts).

## 9. Consideraciones de rendimiento

Muy ligero: pocas primitivas, sin paths complejos ni GPU shader custom. Adecuado como smoke test de FPS del loop JS (HUD del visor).

## 10. Limitaciones conocidas

- El “glow” es blur de Skia, no bloom HDR ni post-procesado.
- `travel` y `radius` se leen desde `parameters` en derivados sin espejo `SharedValue`; cambios en inspector pueden requerir re-render del padre (aceptable en este stub).
- Descripción en meta aún dice “stub Phase A”.

## 11. Posibilidades de reutilización y composición

- Patrón **pulso sinusoidal** (`phase` 0–1 con repeat reverse) reutilizable para respiración UI.
- **Órbita horizontal** como metáfora de “energía que recorre un eje”.
- Combinable como capa de fondo detrás de geometría más densa (bajo coste).

## 12. Referencias y atribuciones

Stack documentado en [`README.md`](../README.md) del Visual Lab. Sin atribución externa de shader.