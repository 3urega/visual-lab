# Energy Orb — notas técnicas

Experimento `energy-orb` en Visual Lab: esfera energética animada con **SkSL RuntimeEffect**, deformación orgánica y halo luminoso.

## 1. Qué es un shader aquí

Un **shader** es un programa GPU que calcula el color de cada píxel. Skia compila **SkSL** (`Skia.RuntimeEffect.Make`) y React Native Skia lo aplica con `<Shader>` dentro de un `Rect` / `Fill`. No hay geometría 3D en CPU: volumen y movimiento son **ilusiones matemáticas** en el fragment shader.

## 2. Superficie orgánica

Archivos: [`energyOrb.sksl.ts`](../src/experiments/shaders/energy-orb/shaders/energyOrb.sksl.ts), [`energyOrbCommon.sksl.ts`](../src/experiments/shaders/energy-orb/shaders/energyOrbCommon.sksl.ts).

El borde del anillo no es un círculo fijo. El radio `r0` mezcla `innerRadius` y `1.0` según ruido **simplex 3D** (`snoise3`) muestreado por **dirección** (`uv * invLen`), no por píxel arbitrario. Así cada rayo desde el centro cruza el borde una sola vez y la forma no se rompe con `distortionIntensity` alto (patrón del orb moderno de la referencia).

## 3. Papel del ruido

`snoise3` aporta:

- Deformación del contorno (`n0` → `minRadius` / `maxRadius` → `r0`).
- Curvatura lenta del reparto de colores en el anillo (`warp` sobre el ángulo).
- Parches del halo exterior (`patches`).

`wobbleSpeed` escala `iTime` en el término de ruido (`noiseSpeed`). `noiseScale` escala el espacio de muestreo.

## 4. Sensación de volumen

No hay raymarching 3D. El volumen se sugiere con:

- **Anillo** (`v0`, `light1`) con fade interior/exterior.
- **Núcleo oscuro** (`centerMask` con `innerRadius`) en presets sin relleno (`interiorFill == 0`).
- **Highlights** que recorren el perímetro (`a1`, `a2`, `light2`).
- **Tone mapping** `shoulder` para highlights sin recorte duro.
- **Halo** fuera del borde (`glow`, `glowIntensity`).

## 5. Núcleo interior

Por defecto, `centerMask = smoothstep(0, innerRadius * 0.85, len)` deja el interior negro (anillo tipo “donut”). `innerRadius` controla hasta dónde llega la luz del borde.

### Preset Nebula — interior volumétrico

Cuando `interiorMode == 1` y `interiorFill > 0` (preset **Nebula** en [`index.ts`](../src/experiments/shaders/energy-orb/index.ts)):

1. Tras el anillo y el halo (`shoulder`), si `len < r0 * 1.03` se evalúa `nebulaInterior`:
   - **FBM** 4 octaves sobre `snoise3` (dos escalas mezcladas para nubes y filamentos).
   - **Domain warping** (`nebulaDomain`) con tres desplazamientos de ruido.
   - Paleta procedural: `color1` profundo → `color2`/`color3` → hotspots rosa (`vec3(1, 0.55, 0.92)`).
   - Animación con `iTime * interiorMotion` (independiente del `noiseSpeed` del anillo).
2. Mezcla con el shell existente (`shellIn`, `meetRing`) para unir filamentos al borde sin romper el anillo.
3. `centerMask` se desactiva (`1.0`) para no vaciar el interior; el anillo sigue gobernado por `v0` fuera del relleno.

Parámetros ocultos (no en inspector): `interiorMode`, `nebulaScale`, `nebulaTurbulence`, `interiorMotion`. Preset **Nebula:** `interiorMode: 1`, `interiorFill: 1`. Aurora y Cyberpunk: `interiorMode: 0`, `interiorFill: 0`.

### Preset Solar — plasma estelar

Cuando `interiorMode == 2` y `interiorFill > 0` (solo preset **Solar**):

1. **`solarInterior`:** doble domain warp (`solarDomain`), FBM base + capa de granulación (`solarGranulation` sobre FBM a alta frecuencia) y filamentos finos con `snoise3`.
2. Paleta caliente procedural: rojo-anaranjado (`color1`) → naranja/dorado → casi blanco en picos (`vec3(1, 0.95, 0.7)`); pulsaciones desincronizadas respecto a Nebula.
3. **Corona:** el bloque de halo (`glow`) multiplica por `solarCoronaBoost`, tinta el aporte hacia dorado y modula `reach` / `patches` con ruido angular lento.
4. **Prominencias:** `solarProminence` en banda radial `dr ∈ (0, 0.12·r0)` cuando el ruido angular supera umbral; intensidad `solarFlareIntensity` (lenguas cortas, no rayos rectos).

Reutiliza `nebulaScale`, `nebulaTurbulence` e `interiorMotion` como parámetros de plasma (valores de preset más altos que Nebula). Parámetros solo Solar: `solarGranulation`, `solarFlareIntensity`, `solarCoronaBoost`.

Coste GPU: ~2× FBM en el disco respecto al anillo solo; en Solar conviene vigilar el HUD del lab.

## 6. Iluminación

- Iluminación base del anillo: `v0`, gradientes `v2`/`v3`.
- Dos highlights errantes con atenuación `light2`.
- Halo: `rimSoft`, `glowOut`, modulado por `breathingIntensity` (pulso lento) y `pulseBoost` (tap).
- Dither anti-banding en gradientes suaves.

## 7. Animación de uniforms

[`useEnergyOrbAnimation.ts`](../src/experiments/shaders/energy-orb/hooks/useEnergyOrbAnimation.ts):

- `useClock()` (Skia + Reanimated) proporciona milisegundos desde el primer frame; `iTime = (ms / 1000) * speed`.
- `useAnimatedReaction` recompone el objeto `uniforms` cada frame y llama a `notifyChange(uniforms)` para que **CanvasKit en web** vuelva a dibujar (el mapper de Skia solo observa shared values registrados en el árbol).
- Decaimiento de `pulseBoost` con `useFrameCallback` dedicado.

Colores (`color1`–`color5` como RGB 0–1) se sincronizan desde hex en `useEffect` al cambiar presets o parámetros ocultos de paleta.

## 8. Reanimated

Sin `setState` por frame. Parámetros del inspector → `useSharedValue` (copia en `useEffect`). Gestos y tiempo viven en el hilo de UI; Skia consume `uniforms` como `SharedValue`.

## 9. Web vs Android

| Aspecto | Web (CanvasKit) | Android (nativo) |
|---------|-----------------|------------------|
| RuntimeEffect | Soportado; compilación con reintento en [`compileEnergyOrbEffect.ts`](../src/experiments/shaders/energy-orb/utils/compileEnergyOrbEffect.ts) | Igual |
| Referencia npm | [react-native-magic-orb](https://github.com/Ungkarl/react-native-magic-orb) declara web en roadmap, no garantizado | Probado por el autor en Expo 58 |
| Pausa | Inspector `paused` + `AppState` en background | Igual |
| Coste | Bucle de mezcla de colores + ruido 3D por píxel; monitorizar HUD del lab | Suele ser más estable |

Si la compilación falla en web, el componente muestra “Compilando shader…” en desarrollo; no se sustituye por una imagen estática animada.

**Android físico:** validar con `npm run android` en el dispositivo del equipo cuando esté disponible.

## 10. Adaptación de la referencia

- **Origen:** [Ungkarl/react-native-magic-orb](https://github.com/Ungkarl/react-native-magic-orb) — **licencia MIT**.
- **Portado:** `common.sksl` + `orb.sksl` (shader `Orb`, no `ClassicOrb`).
- **Extensiones Visual Lab:** `breathingIntensity`, `pulseBoost` (tap), interiores Nebula/Solar (`interiorMode`), integración galería/inspector/presets Aurora · Solar · Nebula · Cyberpunk.
- **No instalado** el paquete npm; sin dependencia nueva.

Inspiración visual citada por el autor: animaciones tipo Apple Intelligence / Siri.

## Archivos clave

| Pieza | Ruta |
|-------|------|
| Componente | [`Component.tsx`](../src/experiments/shaders/energy-orb/Component.tsx) |
| Presets / inspector | [`index.ts`](../src/experiments/shaders/energy-orb/index.ts) |
| Registro | [`experimentCatalog.ts`](../src/core/experimentCatalog.ts), [`loadExperiment.ts`](../src/core/loadExperiment.ts) |

## Interacción

- **Tap:** impulso en `pulseBoost` → brillo y anillo reaccionan; decaimiento exponencial.
- **Pausar animación:** booleano en inspector; detiene el frame callback.