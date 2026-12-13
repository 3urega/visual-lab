# Mandala Rotation

## 1. Identificación y descripción

| Campo | Valor |
|--------|--------|
| ID | `mandala-rotation` |
| Familia | `geometry` |
| Ubicación | [`src/experiments/sacred-geometry/mandala-rotation/`](../src/experiments/sacred-geometry/mandala-rotation/) |

Mandala radial simétrico: radios desde un centro, anillos circulares y rotación continua con halo configurable.

## 2. Resultado visual esperado

Gradiente de fondo. Conjunto de **segmentos** (líneas radiales) y tres circunferencias (exterior, interior, media) girando como un bloque; núcleo difuso con `BlurMask` fijo en pantalla (no rota con el grupo exterior).

## 3. Técnicas gráficas utilizadas

- Geometría polar: ángulo `2π * index / segments`.
- `Group` con `origin` en el centro y `transform` rotatorio (`useDerivedValue`).
- `BlurMask` aplicado al grupo de líneas y anillos.
- `Line` con `strokeCap` round, `Circle` en modo stroke y fill.

## 4. Cómo se construye el efecto

1. `segmentIndexes` genera N radios entre `innerRadius` y `outerRadius`.
2. Grupo hijo con blur dibuja radios + 3 círculos.
3. `rotation` avanza de 0 a `2π` en bucle; duración depende de `rotationSpeed`.
4. Círculo central con blur debajo del grupo rotatorio (capa independiente).

Ver [`Component.tsx`](../src/experiments/sacred-geometry/mandala-rotation/Component.tsx).

## 5. Sistema de animación

- `useSharedValue` + `withRepeat(withTiming(2π, linear))`.
- `useEffect` reinicia la animación al cambiar `rotationSpeed`.
- `transform` del `Group` enlazado con `useDerivedValue`.

## 6. Interacción y gestos

Ninguna.

## 7. Parámetros configurables

| Parámetro | Descripción |
|-----------|-------------|
| `segments` | Número de radios |
| `innerRadius` / `outerRadius` | Extensión radial |
| `strokeWidth` | Grosor de trazos |
| `color` / `accentColor` | Paleta principal y acentos |
| `glow` | Blur del grupo |
| `rotationSpeed` | Velocidad angular (mapea a duración del giro) |

**Presets:** Soft Lotus, Sharp Mandala, Slow Meditation, Fast Trance ([`index.ts`](../src/experiments/sacred-geometry/mandala-rotation/index.ts)).

## 8. Arquitectura y archivos relevantes

- [`index.ts`](../src/experiments/sacred-geometry/mandala-rotation/index.ts) — parámetros y presets.
- [`meta.ts`](../src/experiments/sacred-geometry/mandala-rotation/meta.ts).

## 9. Consideraciones de rendimiento

Coste ~O(`segments`) líneas por frame. Valores altos (24+ segmentos) siguen siendo modestos. Sin animación por partícula.

## 10. Limitaciones conocidas

- Rotación uniforme (no contrarrotación por anillo).
- Halo vía `BlurMask`, no shader de bloom.
- Núcleo central no participa de la rotación (diseño actual).

## 11. Posibilidades de reutilización y composición

- Plantilla de **simetría radial N-fold** para iconografía espiritual.
- Velocidad de giro desacoplada por capa → ver Cosmic Mandala (`RotatingRings`) cuando esté activo.
- Superponible sobre fondo shader (Energy Orb / Liquid Glass) como capa vectorial.

## 12. Referencias y atribuciones

Implementación propia del lab. Inspiración genérica en mandalas y geometría sagrada.