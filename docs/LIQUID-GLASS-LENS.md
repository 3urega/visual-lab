# Liquid Glass Lens — notas técnicas

Experimento `liquid-glass-lens` en Visual Lab: lente circular interactiva con **SkSL RuntimeEffect**, refracción, blur y iluminación en GPU.

## Qué es un shader aquí

Un **shader** es un programa que se ejecuta por píxel en la GPU. Skia compila **SkSL** (`Skia.RuntimeEffect.Make`) y lo aplica con el nodo `<Shader>` de React Native Skia. El resultado de cada píxel depende de **uniforms** (resolución, posición de la lente, intensidades) y de un **shader hijo** `iChannel0` que aporta el color de fondo.

## Qué hace el SkSL

Archivo: [`liquidGlassLens.sksl.ts`](../src/experiments/shaders/liquid-glass-lens/shaders/liquidGlassLens.sksl.ts)

- Superelipse (`pow` 8) centrada en `iMouse` para definir la máscara de la lente (`rb1` interior, `rb2` borde, `rb3` halo exterior).
- **Refracción / ampliación:** coordenadas UV remapeadas con `zoom` derivado de `magnification` y `refractionIntensity`.
- **Blur:** kernel 9×9 que muestrea `iChannel0` dentro de la lente; radio escalado por `blurIntensity`.
- **Aberración cromática:** función `sampleChannel` desplaza R y B en X respecto a G.
- **Specular / borde:** gradiente sobre `m2` modulado por `specularIntensity` y `edgeGlow`.
- **Mezcla:** `mix` entre color original y color “iluminado” según `transition`.

## Refracción

El fondo se lee a través de UV distorsionadas hacia el centro de la lente (`lens`). El factor `roundedBox` aumenta la distorsión hacia el borde del vidrio; `refractionIntensity` escala ese término. `magnification` controla el zoom base (valores menores = más ampliación).

## Desenfoque

Bucle anidado sobre vecinos en espacio UV; el paso del offset depende de `blurIntensity`. Solo se acumula dentro de la máscara de la lente antes de combinar con el borde specular.

## Iluminación del borde

`rb2` dibuja un anillo fino; `rb3` (× `edgeGlow`) alimenta un gradiente vertical suave que simula reflexión especular (`specularIntensity`). El interior `rb1` recibe el gradiente principal.

## Gesto → uniforms

[`Component.tsx`](../src/experiments/shaders/liquid-glass-lens/Component.tsx):

1. `Gesture.Pan().onUpdate` escribe `lensX` / `lensY` (`useSharedValue`) con **clamp** al radio.
2. Parámetros del inspector se copian a shared values en `useEffect` (sin `setState` en el pan).
3. `useDerivedValue` construye el objeto `uniforms` leído por `<Shader uniforms={uniforms}>`.
4. Reanimated + Skia propagan los cambios en el hilo de UI; el gesto no dispara re-render de React por frame.

## Fondo (`iChannel0`)

No se usa una foto estática: [`buildBackdropImage.ts`](../src/experiments/shaders/liquid-glass-lens/utils/buildBackdropImage.ts) rasteriza gradientes, círculos, arcos y una cuadrícula tenue en `SkImage` vía `Surface.MakeOffscreen`, para que la refracción sea visible. Esa imagen alimenta `<ImageShader>` hijo del RuntimeEffect.

## Adaptaciones propias vs referencia

| Referencia | Visual Lab |
|------------|--------------|
| [alexandrius/liquid-glass-rn-skia](https://github.com/alexandrius/liquid-glass-rn-skia) — `App.js`, imagen `insta.png` | Módulo de experimento, inspector, presets, fondo procedural |
| [Shadertoy 3cdXDX](https://www.shadertoy.com/view/3cdXDX) (Dominaants) — lógica GLSL | Port/adaptación SkSL + uniforms extra |
| `glassDimensions` fijo | `lensRadius` del inspector |
| Sin aberración / presets | 7 parámetros + 4 presets |

El repositorio de referencia **no incluye LICENSE** en la raíz; se mantiene atribución explícita en el SkSL y en este documento. El código del lab es una **adaptación** integrada en la arquitectura de experimentos, no un fork del repo.

## Referencias y atribuciones

- Dominaants — Shadertoy *Liquid Glass*: https://www.shadertoy.com/view/3cdXDX  
- Alexandrius — *liquid-glass-rn-skia*: https://github.com/alexandrius/liquid-glass-rn-skia  
- Shopify React Native Skia — RuntimeEffect: https://shopify.github.io/react-native-skia/

## Validación

- Galería: `liquid-glass-lens` registrado en `experimentCatalog.ts` y `loadExperiment.ts`.
- `npm run typecheck` en `visual-lab/`.
- Web: `/experiment/liquid-glass-lens` (CanvasKit).
- **Android físico:** verificar en dispositivo con `npm run android`; no verificado por el agente si no hay `adb`/emulador en la sesión.