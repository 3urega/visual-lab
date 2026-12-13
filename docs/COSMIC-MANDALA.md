# Cosmic Mandala — notas técnicas

Experimento `cosmic-mandala` en Visual Lab: mandala floral por **coronas radiales** (Skia + Reanimated).

## Reconstrucción floral (fase estática)

La composición orbital anterior queda desmontada mientras `STATIC_GEOMETRY = true` en [`Component.tsx`](../src/experiments/sacred-geometry/cosmic-mandala/Component.tsx).

### Sistema de coordenadas

- [`utils/mandalaLayout.ts`](../src/experiments/sacred-geometry/cosmic-mandala/utils/mandalaLayout.ts): `R_MAX = min(width, height) * 0.38 * geometryScale`.

### Coronas A–E ([`layers/FloralMandala.tsx`](../src/experiments/sacred-geometry/cosmic-mandala/layers/FloralMandala.tsx))

| Corona | Contenido |
|--------|-----------|
| **A** Núcleo | Disco + gradiente, anillos finos, punto luminoso |
| **B** (8) | Perfil `delicate` + nervio + gradiente suave |
| **C** (12) | Perfil `ornamental` + nervio y arco + offset π/12 |
| **D** | Flower of Life + 12 vesicas tenues |
| **E** (8+8) | Perfil `elongated` + `delicate` secundario; ornamentos nervio/arco/punto en E principal |

### Pétalos de loto

[`utils/createPetalPath.ts`](../src/experiments/sacred-geometry/cosmic-mandala/utils/createPetalPath.ts): **`createLotusPetalPath(params, profile)`** con perfiles `delicate` | `ornamental` | `elongated`. Silueta sin vértices polares; punta redondeada.

[`utils/createPetalOrnament.ts`](../src/experiments/sacred-geometry/cosmic-mandala/utils/createPetalOrnament.ts): nervio, arco interior, punto decorativo (niveles `midrib` / `arc` / `full`).

[`layers/RadialPetalRing.tsx`](../src/experiments/sacred-geometry/cosmic-mandala/layers/RadialPetalRing.tsx): contorno dorado, relleno translúcido opcional con `RadialGradient`, ornamentos con el mismo `transform` que el pétalo.

### Estilo (refinamiento ornamental)

- Rellenos B/C/E: ~0.10–0.18 de opacidad; prioridad en trazo `accent`.
- Corona D y borde exterior con opacidades reducidas para no competir con la flor.
- Ocho puntos luminosos en el anillo interior (corona B).

### Inspector (sin cambios)

`symmetry`, `ringCount`, `particleCount` sin efecto visual en fase estática.

## Validación

1. `npm run typecheck` en `visual-lab/`.
2. Web: `/experiment/cosmic-mandala` — silueta de loto, coronas diferenciadas, línea delicada sobre relleno translúcido.

## Fase posterior

`STATIC_GEOMETRY = false`: animación y glow contenido; sin órbitas ni partículas dominantes.