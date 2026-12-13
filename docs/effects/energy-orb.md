# Energy Orb

## 1. Identificación y descripción

| Campo | Valor |
|--------|--------|
| ID | `energy-orb` |
| Familia | `shaders` |
| Ubicación | [`src/experiments/shaders/energy-orb/`](../src/experiments/shaders/energy-orb/) |

Esfera energética: anillo orgánico deformado por ruido 3D, colores vivos en el perímetro, highlights errantes y halo. Preset **Nebula** añade interior cósmico frío; preset **Solar** añade **plasma incandescente** (granulación, corona, prominencias).

Notas técnicas: [`ENERGY-ORB.md`](../ENERGY-ORB.md). Shader basado en [react-native-magic-orb](https://github.com/Ungkarl/react-native-magic-orb) (MIT).

## 2. Resultado visual esperado

**General:** volumen percibido sin raymarching — anillo luminoso con núcleo oscuro (salvo Nebula).

**Nebula (`interiorMode: 1`, `interiorFill: 1`):** nubes y filamentos violeta–índigo–magenta, animación interior más lenta que el borde.

**Solar (`interiorMode: 2`, `interiorFill: 1`):** disco de plasma naranja–dorado con granulación visible, corona cálida y prominencias esporádicas en el limbo.

## 3. Técnicas gráficas utilizadas

- `RuntimeEffect` SkSL: `snoise3`, deformación del radio por dirección.
- Mezcla de 2–3 colores en el anillo (blobs angulares).
- `shoulder` tone mapping, dither, halo exterior.
- Interiores: `interiorMode` 1 → FBM + `nebulaDomain`; 2 → `solarDomain`, granulación, corona/prominencias.
- Tiempo: `useClock` + `useAnimatedReaction` + `notifyChange` (redraw web).

## 4. Cómo se construye el efecto

1. Canvas centrado: `Rect` con `Shader` tamaño `orbSize`.
2. `useEnergyOrbAnimation` publica uniforms cada frame.
3. SkSL calcula `r0`, máscara `v0`, highlights `a1/a2`, `colBase`, `glow`.
4. Si `interiorFill > 0`, mezcla `nebulaInterior` o `solarInterior` según `interiorMode`, antes de `centerMask`.

Ver [`energyOrb.sksl.ts`](../src/experiments/shaders/energy-orb/shaders/energyOrb.sksl.ts).

## 5. Sistema de animación

- `useClock()` (ms desde primer frame) → `iTime` escalado por `speed`.
- `interiorMotion` desacopla animación del interior (Nebula/Solar).
- `useFrameCallback` para decaimiento de `pulseBoost`.
- Pausa: inspector `paused` + `AppState` detienen avance.

## 6. Interacción y gestos

- **Tap:** `pulseBoost = 1` (pulso luminoso temporal).
- **Pausar animación** (boolean en inspector).

## 7. Parámetros configurables

Inspector: speed, wobble speed, distortion intensity, noise scale, inner radius, glow intensity, breathing intensity, paused.

**Ocultos (presets):** `paletteColor1–3`, `interiorFill`, `interiorMode`, `nebulaScale`, `nebulaTurbulence`, `interiorMotion`, `solarGranulation`, `solarFlareIntensity`, `solarCoronaBoost`.

**Presets:** Aurora, Solar, Nebula, Cyberpunk.

## 8. Arquitectura y archivos relevantes

- [`hooks/useEnergyOrbAnimation.ts`](../src/experiments/shaders/energy-orb/hooks/useEnergyOrbAnimation.ts).
- [`utils/compileEnergyOrbEffect.ts`](../src/experiments/shaders/energy-orb/utils/compileEnergyOrbEffect.ts).
- [`energyOrbCommon.sksl.ts`](../src/experiments/shaders/energy-orb/shaders/energyOrbCommon.sksl.ts).

## 9. Consideraciones de rendimiento

Shader pesado por píxel (bucle de colores + ruido). Interiores Nebula/Solar añaden FBM y múltiples `snoise3` en el disco; Solar es algo más costoso. Probar preset Solar en Android físico cuando haya dispositivo. HUD mide loop JS, no FPS Skia.

## 10. Limitaciones conocidas

- No es esfera 3D real; interior “vacío” en presets con `interiorFill: 0`.
- Upstream magic-orb declara web experimental; lab usa CanvasKit con `notifyChange`.
- Colores del anillo limitados a 3 slots visibles en presets (shader soporta hasta 5).

## 11. Posibilidades de reutilización y composición

- **Indicador de estado** / asistente (metáfora Apple Intelligence).
- Orb + mandala floral detrás (escala y paleta coherentes).
- Reutilizar `useClock` + `notifyChange` como patrón para cualquier shader animado en web.

## 12. Referencias y atribuciones

- [Ungkarl/react-native-magic-orb](https://github.com/Ungkarl/react-native-magic-orb) — MIT.
- Interiores Nebula/Solar: extensiones propias Visual Lab.