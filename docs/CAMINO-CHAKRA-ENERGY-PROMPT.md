# Prompt — Integrar escenas energéticas de chakras en Camino (`apps/mobile`)

Copia el bloque **«PROMPT PARA EL AGENTE / EQUIPO»** al proyecto hermano **Camino de Conciencia** (monorepo `camino`, app React Native **Expo ~58** en `apps/mobile`).

---

## PROMPT PARA EL AGENTE / EQUIPO

### Rol

Eres un desarrollador senior en **Camino de Conciencia** (`camino/apps/mobile`, Expo Router, React Native 0.88, Skia 2.14, Reanimated 4.7). Debes integrar las **escenas energéticas animadas** de yantras que ya están aprobadas en el repositorio hermano **Visual Lab** (`../visual-lab` o ruta equivalente en el disco del equipo), **sin** traer la galería de experimentos ni el inspector del lab.

### Objetivo de producto

Mostrar en la app Android una **composición Skia en vivo** por programa de chakra:

- Ilustración raster **keyed** (PNG transparente).
- **FX-01** iluminación: aura, núcleo, anillos, bloom, reflejos en pétalos.
- **FX-02** plasma SkSL (filamentos, evaporación radial constante).
- **FX-03** partículas SkSL (motas orbitales, chispas).
- Movimiento contemplativo: respiración lenta, pulsos en anillos, sin gameplay.

Chakras **listos en el lab** (copiar primero estos dos):

| `chakraId`     | Asset Skia | Paleta definitivo (lab)        |
|----------------|------------|---------------------------------|
| `muladhara`    | `muladhara-keyed.png`    | `#c41e3a` / `#f0c878` |
| `svadhisthana` | `svadhisthana-keyed.png` | `#E65100` / `#f5d08a` |

Los maestros JPG/PNG en `concepts/` **no** se usan en runtime de producto; solo los `final/*-keyed.png`.

### Fuente de verdad (Visual Lab)

Ruta base del núcleo FX:

`visual-lab/src/experiments/sacred-geometry/chakra-yantras/`

Documentación (leer antes de copiar):

- `DEFINITIVE-FX.md` — parámetros definitivos.
- `INTEGRATION.md` — qué incluir / excluir.
- `visual-lab/docs/INTEGRATING-INTO-CAMINO.md` — proceso general.
- Assets: `visual-lab/assets/chakra-yantras/final/KEYING.md`.

### Qué copiar a Camino

**Destino sugerido:** `apps/mobile/src/visuals/chakra-energy/` (ajústalo si el equipo ya tiene convención; mantén módulo autocontenido).

#### Código (núcleo)

Desde `chakra-yantras/`:

```
rendering/ChakraEnergyScene.tsx
fx/chakraEnergyLighting.ts
fx/chakraArtworkLayout.ts
fx/parseHexColor.ts
fx/layers/BackgroundLayer.tsx
fx/layers/AmbientAuraLayer.tsx
fx/layers/CoreRadianceLayer.tsx
fx/layers/EmissiveArtworkLayer.tsx
fx/layers/HighlightLayer.tsx
fx/layers/PlasmaLayer.tsx
fx/layers/ParticleLayer.tsx
fx/shaders/muladharaPlasma.sksl.ts
fx/shaders/muladharaParticles.sksl.ts
hooks/useMuladharaEnergyAnimation.ts
hooks/useMuladharaPlasmaUniforms.ts
hooks/useMuladharaParticleUniforms.ts
presets/fx01Base.ts
presets/fx01PresetVariants.ts
presets/muladharaDefinitive.ts
presets/svadhisthanaDefinitive.ts
fxAssets.ts   → reescribir rutas require() a assets de mobile
```

Crear un **tipo reducido** `ChakraEnergyParams` (solo campos usados por `ChakraEnergyScene`; no hace falta `geometrySource`, SVG, ILD, overlay lineup).

#### Utilidades Skia del lab (o equivalente mínimo)

`ChakraEnergyScene` importa:

- `@/core/skia/canvasKitReady` — en **Android/iOS** puedes sustituir por `true` o un hook que en nativo devuelva siempre `true` (CanvasKit solo aplica a web del lab).
- `@/core/skia/runtimeEffect` — copiar `visual-lab/src/core/skia/runtimeEffect.ts` (compila SkSL con `Skia.RuntimeEffect.Make`).

#### Assets

Copiar a `apps/mobile/assets/chakras/` (o similar):

```
visual-lab/assets/chakra-yantras/final/muladhara-keyed.png
visual-lab/assets/chakra-yantras/final/svadhisthana-keyed.png
```

Actualizar `fxAssets.ts` con `require` a esas rutas.

**No copiar:** `Component.tsx`, `index.ts` del experimento, `geometry/`, escenas GVD/ILD/procedural, `layers/ReferenceCompareOverlay.tsx`, `conceptAssets.ts`, capturas, referencias de diseño (salvo necesidad documental).

### API pública en Camino (contrato estable)

Implementa un wrapper de producto, no el experimento del lab:

```tsx
export type ChakraEnergyIntensity = 'calm' | 'awakening' | 'radiant' | 'definitive';

export type ChakraEnergyVisualProps = {
  programId: 'muladhara' | 'svadhisthana'; // ampliar cuando existan más keyed
  intensity?: ChakraEnergyIntensity; // default 'definitive'
  width: number;
  height: number;
  paused?: boolean;
};

export function ChakraEnergyVisual(props: ChakraEnergyVisualProps): JSX.Element | null;
```

Mapeo de presets (valores ya calibrados en el lab):

- `definitive` → `muladharaDefinitiveParameters` / `svadhisthanaDefinitiveParameters`.
- `calm` | `awakening` | `radiant` → mismos overrides que `presets/fx01PresetVariants.ts` fusionados con el definitivo del chakra.

Opcional: alinear `primaryColor` / `goldColor` con `theme/tokens/program-themes.ts` **solo** si el equipo decide una única fuente de color; si no, conserva los hex del lab para paridad visual con Visual Lab.

### Pantalla spike (obligatoria en esta tarea)

1. Añadir ruta de prueba, p. ej. `app/(tabs)/spikes/chakra-energy.tsx` (el proyecto ya tiene spikes Skia en `app/(tabs)/spikes/`).
2. `useWindowDimensions()` → pasar `width` / `height` al componente.
3. Selector simple Muladhara / Svadhisthana y Calm / Definitivo / Radiant.
4. Validar en **dispositivo Android** con `expo run:android` o dev client (no asumir Expo Go si falta módulo nativo).

### Dependencias

En `apps/mobile` ya consta `@shopify/react-native-skia@2.14.0`. Verifica alineación con Visual Lab:

- `expo` ~58.1.x
- `react-native` 0.88.x
- `react-native-reanimated` 4.7.x

Si falta algo: `npx expo install @shopify/react-native-skia react-native-reanimated`.

### Criterios de aceptación

- [ ] Muladhara y Svadhisthana se ven **igual en intención** que en Visual Lab (preset definitivo, modo `energy-fx`).
- [ ] Animación fluida; `paused` congela respiración y relojes de shader.
- [ ] Sin damero ni fondo blanco en el arte (solo PNG keyed).
- [ ] SkSL compila en Android (plasma + partículas visibles).
- [ ] `tsc --noEmit` y `expo lint` sin errores en archivos tocados.
- [ ] Breve nota en README o comentario del spike: rutas copiadas, versión del lab, dispositivo probado.

### Restricciones

- **No** redibujar yantras con geometría procedural ni SVG de producción.
- **No** modificar los PNG keyed en la app; regenerar desde Visual Lab (`npm run key:muladhara` / `key:svadhisthana`) si hace falta.
- **No** portar el inspector de parámetros del Visual Lab a producto (solo presets cerrados).
- Prioridad **Android físico**; web opcional.

### Referencia de arquitectura de escena (orden de capas)

`ChakraEnergyScene`: Background → Aura → Core radiance → Plasma → Emissive PNG → Highlights → Particles (encima).

Calibración compartida futura de siete chakras: `chakraEnergyLighting.ts`, `chakraArtworkLayout.ts` (perfil por `chakraId`).

---

## Notas para quien pega el prompt

- Ajusta la ruta relativa `visual-lab` según tu clone local.
- Tras el spike, el siguiente paso de producto es incrustar `ChakraEnergyVisual` en la pantalla de programa / sesión, no dejar solo en spikes.