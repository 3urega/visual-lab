# Aurora Fields

## 1. Qué es una aurora generativa

Una aurora boreal real es plasma solar ionizado que excita la atmósfera en bandas verticales irregulares. En Visual Lab no simulamos física: **pintamos cortinas luminosas** con un único fragment shader SkSL que evalúa, por píxel, cuánta luz aporta cada “velo” superpuesto. El resultado debe leerse como **estructuras verticales onduladas**, no como un gradiente animado de pantalla completa.

Experimento: `aurora-fields` · familia `light` · código en [`src/experiments/shaders/aurora-fields/`](../../src/experiments/shaders/aurora-fields/).

## 2. Cómo se construyen las cortinas

En [`auroraFields.sksl.ts`](../../src/experiments/shaders/aurora-fields/shaders/auroraFields.sksl.ts), cada capa `i` (hasta 9; activas según uniform `layers`) define:

- **Centro horizontal** pseudoaleatorio (`hash11`) más deriva lenta con senos desfasados.
- **Ancho** variable por capa (evita paralelos perfectos).
- **Perfil transversal** tipo lóbulo: `1 / (1 + dx²)` con atenuación en los extremos.
- **Perfil vertical** `vert`: banda luminosa modulada por el uniform `height` (cuánto “cuelga” la aurora desde el cielo).
- **Color** mezclado procedural entre `color1`–`color4` según densidad local y ruido (`curtainPalette`).

Las contribuciones se **suman** y se comprimen con `aurora = sumCol / (1.0 + sumCol)` para que los solapamientos brillen sin aplanarse por `clamp`.

## 3. Desplazamientos y deformación

Coordenadas: `x` en [0,1], `ySky` desde la parte superior de la pantalla (`ySky = 1 - uv.y + viewOffset`).

- **Ondulación** (`waviness`): seno en `ySky` con fase temporal por capa.
- **Turbulencia** (`turbulence`): `snoise2` en el plano (y, tiempo) que deforma la coordenada horizontal antes de medir `dx` respecto al centro — pliegues orgánicos, no barras rígidas.
- **Desplazamiento horizontal implícito**: los centros de capa derivan con el tiempo.

## 4. Desfase temporal (efecto “cortina”)

Cada capa evalúa el tiempo **rezagado en profundidad vertical**:

` tLag = tMaster - ySky * depthLag * 0.22`

Inspirado en la técnica [Aurora Curtain](https://rnmotion.dev/animations/aurora-curtain): rayos que “se inclinan” respecto a su propio movimiento porque la parte alta y la baja del velo no comparten la misma fase. Las frecuencias por capa son distintas para reducir periodicidad mecánica.

## 5. Transparencia y luminosidad

No hay capas React con opacidad: la transparencia es **aritmética**. El fondo `BACKDROP` (~`#050508`) se suma al field; la compresión suave controla el brillo en zonas de solape. Pulso por capa (`sin` con fase propia) × `intensity`. Resplandor atmosférico (`glow`): término de baja frecuencia en `snoise2`, mezcla `color2`/`color3`, sin `BlurMask`. Grano fino en celdas fijas para dither en gradientes oscuros.

## 6. Ruido procedural

[`auroraFieldsCommon.sksl.ts`](../../src/experiments/shaders/aurora-fields/shaders/auroraFieldsCommon.sksl.ts) incluye **simplex 3D** (`snoise3`) y `snoise2` como proyección. Misma familia algorítmica que Energy Orb (linaje MIT magic-orb), **copiado localmente** sin acoplar experimentos.

Usos: turbulencia de cortinas, variación cromática, glow atmosférico, grano.

## 7. Uniforms y Reanimated

[`useAuroraFieldsAnimation.ts`](../../src/experiments/shaders/aurora-fields/hooks/useAuroraFieldsAnimation.ts):

- `useClock()` → `iTime` en segundos (multiplicado en shader por `speed`).
- Parámetros del inspector → `useSharedValue`, sincronizados en `useEffect` (sin `setState` por frame).
- `useAnimatedReaction` arma el objeto `uniforms` y llama `notifyChange` (redraw en web CanvasKit).
- Paleta hex → RGB en `syncPaletteToShared`.
- `paused` + `AppState` (`useAppActive`) congelan el reloj.

**Pan vertical** en [`Component.tsx`](../../src/experiments/shaders/aurora-fields/Component.tsx): `Gesture.Pan` actualiza `viewOffset` (0–0.35 normalizado) para “bajar” más cortina a la vista; compatible con Android (a diferencia del overscroll de ScrollView puro).

## 8. Ciclos continuos

El lab usa **tiempo lineal ilimitado** (`iTime` desde arranque), con frecuencias incommensurables por capa para evitar repetición evidente en sesiones cortas. Alternativa documentada en la comunidad (reloj maestro 14 s, fases enteras): ver Aurora Curtain; no la adoptamos aquí para alinear con Energy Orb, pero la doc permite calibrar un bucle si un producto lo exige.

## 9. Referencias y atribuciones

- Ideas de cortinas superpuestas, centros irregulares, desfase por profundidad y compresión `v/(1+v)`: [Aurora Curtain — React Native Motion](https://rnmotion.dev/animations/aurora-curtain).
- [BetMe Onboarding — Skia Aurora](https://github.com/ywrld14/betme-onboarding) (MIT): referencia pública RN + Skia; **implementación SkSL/TS de este experimento es original del Visual Lab**.
- [Reacticx Aurora](https://www.reacticx.com/components/aurora): inspiración visual citada por el ecosistema; no se copió código propietario.
- Simplex noise: patrón abierto alineado con react-native-magic-orb (MIT).

## 10. Reutilización en Camino de Conciencia

- **Fondos contemplativos** en sesiones de meditación o respiración (pantalla completa, bajo `speed`, preset Arctic Green).
- **Transiciones** entre etapas con cross-fade de presets (paleta Violet → Blue).
- **Capa atmosférica** detrás de mandalas u orbes (`Aurora Fields` como `Fill` de fondo, `energy-orb` centrado encima).
- Patrón reutilizable: `useClock` + `notifyChange` + shader fullscreen para cualquier “campo” luminoso.

## Validación

- Galería: `aurora-fields` registrado en `experimentCatalog.ts` y `loadExperiment.ts`.
- `npm run typecheck` en `visual-lab/`.
- **Android físico:** validar fluididad y gesto vertical en dispositivo cuando esté disponible; no probado en esta entrega si no hay hardware conectado.