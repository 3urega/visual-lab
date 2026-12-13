# Cosmic Mandala

## 1. Identificación y descripción

| Campo | Valor |
|--------|--------|
| ID | `cosmic-mandala` |
| Familia | `geometry` |
| Ubicación | [`src/experiments/sacred-geometry/cosmic-mandala/`](../src/experiments/sacred-geometry/cosmic-mandala/) |

Mandala floral multicorona con pétalos Bézier, ornamentos, arcos y paletas temáticas. Diseñado para escena completa (anillos, partículas, núcleo, atmósfera); **en la build actual solo la geometría floral estática está activa.**

Documentación técnica ampliada legada: [`COSMIC-MANDALA.md`](../COSMIC-MANDALA.md).

## 2. Resultado visual esperado

**Implementado hoy (`STATIC_GEOMETRY = true`):** fondo con gradiente de paleta; mandala floral centrado (coronas A–E), pétalos con perfiles `delicate` / `ornamental` / `elongated`, gradientes radiales y opacidades bajas, arcos y ornamentos.

**No visible ahora (código presente, rama desactivada):** rotación de anillos, pulso del núcleo, partículas orbitales, glow atmosférico; pan/pinch de cámara sobre la escena.

## 3. Técnicas gráficas utilizadas

| Técnica | Estado |
|---------|--------|
| Paths Bézier (`createLotusPetalPath`) | Implementado |
| Instanciación radial (`RadialPetalRing`, `transform` translate+rotate) | Implementado |
| `RadialGradient` en pétalos | Implementado |
| Layout por coronas (`mandalaLayout`, `computeMandalaLayout`) | Implementado |
| Paletas (`resolvePalette`, 4 temas) | Implementado |
| `usePhaseClock` + capas animadas | **Experimental** (rama `STATIC_GEOMETRY`) |
| Pan / pinch + `withDecay` | **Experimental** (solo en rama no estática) |

## 4. Cómo se construye el efecto

**Activo:** [`FloralMandala.tsx`](../src/experiments/sacred-geometry/cosmic-mandala/layers/FloralMandala.tsx) compone coronas, genera paths en `useMemo`, dibuja con `Path` + gradientes. Parámetro inspector `symmetry` / `ringCount` influyen en layout donde estén cableados en layout (escala vía `geometryScale`).

**Inactivo:** [`Component.tsx`](../src/experiments/sacred-geometry/cosmic-mandala/Component.tsx) líneas 103–142 — `AtmosphericGlow`, `RotatingRings`, `OrbitalParticles`, `CentralCore` con fases Reanimated.

## 5. Sistema de animación

- **Activo:** ninguno (fase fija).
- **Preparado:** [`usePhaseClock.ts`](../src/experiments/sacred-geometry/cosmic-mandala/hooks/usePhaseClock.ts) — `withRepeat` lineal 0→1 con reinicio suave al cambiar velocidad.
- Inspectors exponen `rotationSpeed`, `pulseSpeed`, `particleSpeed` pero **no tienen efecto** con `STATIC_GEOMETRY = true`.

## 6. Interacción y gestos

- Código: `Gesture.Pan` (rotación vista + decay), `Gesture.Pinch` (escala 0.65–1.85), `Gesture.Simultaneous`.
- **Con geometría estática:** gestos no transforman el mandala (rama estática ignora `sceneTransform`).

## 7. Parámetros configurables

Symmetry, ring count, rotation/pulse/particle speeds, geometry scale, core intensity, glow, particle count/speed, paleta enum (4 opciones). Cuatro presets: Cosmic Gold, Ethereal Violet, Celestial Blue, Sacred Energy.

Ver [`index.ts`](../src/experiments/sacred-geometry/cosmic-mandala/index.ts).

## 8. Arquitectura y archivos relevantes

| Pieza | Ruta |
|--------|------|
| Orquestación | `Component.tsx` |
| Geometría floral | `layers/FloralMandala.tsx`, `layers/RadialPetalRing.tsx` |
| Utilidades | `utils/createPetalPath.ts`, `createPetalOrnament.ts`, `buildArcPath.ts`, `mandalaLayout.ts` |
| Capas futuras | `layers/AtmosphericGlow.tsx`, `RotatingRings.tsx`, `OrbitalParticles.tsx`, `CentralCore.tsx` |

## 9. Consideraciones de rendimiento

Mandala floral: muchos `Path` y gradientes; coste CPU/GPU de tessellation moderado-alto en web (CanvasKit). Partículas orbitales (si se activan) añaden O(`particleCount`) círculos animados.

## 10. Limitaciones conocidas

- Flag `STATIC_GEOMETRY` hardcoded `true`.
- Meta/descripción del experimento menciona animaciones no visibles en galería.
- Parámetros de movimiento en inspector pueden confundir al usuario.
- `ringCount` y parte de simetría pueden no remapear toda la geometría floral sin trabajo adicional.

## 11. Posibilidades de reutilización y composición

- **Biblioteca de pétalos y coronas** para símbolos de etapa/jornada en Camino.
- Paletas (`cosmicGold`, etc.) como tokens de mood.
- Al activar capas: escena en capas (fondo → glow → anillos → floral → partículas → núcleo).
- Combinación con Energy Orb como “sol interior” (patrón documentado en composición).

## 12. Referencias y atribuciones

Implementación propia del Visual Lab. Sin shader externo.