# Integración en Camino — Chakra Motion

## Portabilidad

**Adaptable** — depende de `visuals/chakra-energy` (o copia del núcleo yantra del lab).

## Dependencias npm (Camino)

- `@shopify/react-native-skia` @ 2.14.0
- `react-native-reanimated` @ 4.7.1
- `react-native-worklets` @ 0.13.0

## Archivos a copiar (tras CMS-E2)

- `src/experiments/motion/chakra-motion/` **sin** `demos/`, `EXPERIMENT.md`, `ITERATIONS.md`, `DECISIONS.md`, `TODO.md`, `DESIGN-BRIEF.md`
- Renombrar ruta sugerida: `apps/mobile/visuals/chakra-motion/`
- Ajustar imports en `adapters/yantraFx.ts` hacia `visuals/chakra-energy`

## Props sugeridas (futuro)

| Prop | Tipo | Notas |
|------|------|--------|
| `chakra` | `ChakraMotionId` | Perfil de movimiento |
| `paused` | `boolean` | Reloj de escena |
| `speed` | `number` | Multiplicador del reloj |
| `reducedMotion` | `system \| on \| off` | Accesibilidad |
| `quality` | `QualityTier` | Partículas / niebla |
| `onSequenceComplete` | `(reason) => void` | Una vez por ejecución |

## Android

- Dispositivo probado: pendiente (CMS-B1)
- Rendimiento: escena sonda ligera; primitives en B2+

## Riesgos / adaptaciones

- `useQualityTier` `auto` aún no degrada por p95 (lab).
- Tres escenas y primitives no incluidas en B1.