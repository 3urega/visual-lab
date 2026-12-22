# CHAKRA MOTION SYSTEM 01 — Especificación

| Campo | Valor |
|-------|-------|
| **Código** | `CMS-01` |
| **Fecha** | 2026-12-22 |
| **Estado** | Propuesta. La Fase A (auditoría) está hecha en este documento; no hay código escrito |
| **Destino** | Android, React Native. Posterior integración en `camino/apps/mobile` |
| **Primera entrega** | Tres escenas (`chakra-portal`, `chakra-opening`, `chakra-integration`) con Muladhara y Svadhisthana |
| **Siguiente acción** | Iteración `CMS-B0` (§11) |

Fuera de alcance: versión web, Canvas 2D, WebGL, Next.js, vídeo, cambios en el repo de Camino y sonido (§14, D5).

---

## 1. Resumen

1. **Se construye encima de `chakra-yantras`**, no al lado. Aura, núcleo, halo del arte, plasma, encuadre y assets ya existen y están aceptados.
2. **El trabajo nuevo** es: un reloj de escena que pause de verdad, una línea de tiempo para las secuencias, el revelado del yantra, un motor de partículas barato, niebla, ondas, cáusticas y los perfiles de movimiento.
3. **Antes de crear efectos hay que pasar por Android.** Ningún experimento del lab se ha validado en un dispositivo y la escena actual tiene un defecto que casi seguro la rompe en nativo (H1).
4. **Cada chakra se distingue por cómo se mueve.** Criterio de aceptación: en escala de grises, Muladhara y Svadhisthana deben seguir siendo reconocibles.

---

## 2. Auditoría (Fase A)

### 2.1 Versiones

| Paquete | Visual Lab | Camino `apps/mobile` |
|---------|------------|----------------------|
| expo | ~58.1.2 | ~58.1.2 |
| react-native | 0.88.2 | 0.88.2 |
| @shopify/react-native-skia | 2.14.0 | 2.14.0 |
| react-native-reanimated | 4.7.1 | 4.7.1 |
| react-native-worklets | 0.13.0 | 0.13.0 |
| react-native-svg | 15.16.0 | no instalado |
| react-native-gesture-handler | ~3.3.0 | no declarado |

**No hace falta ninguna dependencia nueva ni actualizar nada.** Las escenas no deben importar `react-native-svg` ni `gesture-handler`, porque Camino no los declara.

### 2.2 Camino ya tiene una copia del núcleo

`PORTABILITY-REGISTER.md` e `INTEGRATING-INTO-CAMINO.md` dicen que Camino no tiene Skia. Ya no es cierto: existe `apps/mobile/visuals/chakra-energy/`, en uso en la Home (`HomeFixedLowerBackdrop`) y en la jornada (`ActivityDayChakraBackdrop`).

Esa copia **ha divergido** del lab:

| Aspecto | Lab | Camino |
|---------|-----|--------|
| Directivas `'worklet'` en iluminación | No | Sí |
| Radios de aura (× tamaño) | 0.72 / 0.54 / 0.38 | 0.92 / 0.68 / 0.48 |
| Radio e intensidad de plasma | 0.50 / 0.52 | 0.62 / 0.62 |
| Partículas FX-03 | Activas | Eliminadas |
| Fondo desactivable (`includeBackground`) | No | Sí |

Consecuencia: la integración será una **reconciliación**, no una copia (§13).

### 2.3 Hallazgos que condicionan el diseño

| # | Hallazgo | Evidencia | Qué hacemos |
|---|----------|-----------|-------------|
| **H1** | Las funciones de `chakraEnergyLighting.ts` se llaman desde `useDerivedValue` sin ser worklets. En web funciona; en Android es muy probable que lance un error. No se ha ejecutado, pero Camino tuvo que añadir las directivas | `fx/chakraEnergyLighting.ts`, capas Aura, Core, Emissive y Highlight | Corregir en `CMS-B0`. Bloqueante |
| **H2** | `paused` no congela: lleva `iTime` a 0 y la respiración a 0.5, con salto visible al pausar y al reanudar. `useClock()` sigue corriendo y emitiendo uniforms en pausa | Los tres hooks `useMuladhara*` | Reloj propio (§5.1) |
| **H3** | La velocidad multiplica el tiempo absoluto. Cambiarla en marcha hace saltar la animación | Mismos hooks y shaders | El reloj acumula `dt × speed` |
| **H4** | Cada frame recalcula 18 blurs en Muladhara y 20 en Svadhisthana (14 + n.º de pétalos), tres de ellos sobre el PNG completo. Solo cambia su opacidad | `fx/layers/*` | Hornear los halos a textura (§6.7) |
| **H5** | Plasma y partículas se evalúan a pantalla completa aunque valen 0 fuera del símbolo. En 1080×2400 la zona útil es cerca de un tercio | `PlasmaLayer`, `ParticleLayer` | Limitar el `Rect` a la zona útil, sin cambio visual |
| **H6** | FX-03 recorre 40 partículas por píxel, hasta unas 560 llamadas a hash | `muladharaParticles.sksl.ts` | No usarlo en las escenas; motor con `Atlas` (§6.1) |
| **H7** | Hay rojos fijos en las capas (`#5a0a12`, `#ff5a3a`, `#8b1018`, `#ff3d2a`, `#ff8a50`…). Contaminarían los chakras verdes, azules y violetas | Aura, Core, Highlight | Paleta por props opcionales; por defecto, los valores actuales |
| **H8** | `useSkiaRuntimeEffect` compila en cada montaje, sin caché | `core/skia/runtimeEffect.ts` | Caché por módulo (§5.4) |
| **H9** | El HUD hace `setState` en cada frame dentro de la pantalla y re-renderiza el experimento. Altera lo que mide | `useFrameMetrics`, `app/experiment/[id].tsx` | Aislar el HUD y publicar 2 veces por segundo |
| **H10** | Si falta el PNG o CanvasKit, la escena devuelve `null` sin alternativa | `ChakraEnergyScene` | Estados de fallo definidos (§5.5) |

### 2.4 Reutilización

| Pieza | Decisión |
|-------|----------|
| `computeArtworkLayout`, `getChakraEnergyLayoutProfile` | Reutilizar tal cual |
| `chakraEnergyLighting.ts` | Reutilizar tras H1 |
| `AmbientAuraLayer`, `CoreRadianceLayer`, `HighlightLayer` | Reutilizar con paleta opcional (H7) |
| `EmissiveArtworkLayer` | Reutilizar como fuente del horneado de halos |
| `muladharaPlasma.sksl.ts` | Reutilizar el shader; uniforms desde el reloj de escena |
| `muladharaParticles.sksl.ts` (FX-03) | No usar en escenas. Se queda en `chakra-yantras` |
| `muladhara-keyed.png` (1024²), `svadhisthana-keyed.png` (1254²) | Assets de las escenas |
| `tryCompileRuntimeEffect` | Reutilizar, con caché encima |
| `useAppActive` | Hay 4 copias iguales. El sistema tendrá una; las antiguas no se tocan |
| `OrbitalParticles` (cosmic-mandala) | Solo la idea: usa varios valores derivados por partícula |
| `noise2` / `fbm` del plasma | Extraer a fragmento SkSL común para niebla y cáusticas |
| energy-orb, aurora-fields, hybrid, liquid-glass | No se usan. `nebula_color.png` sirve como fondo de prueba |

### 2.5 Lo que falta

- **Dispositivo Android.** El SDK está en `%LOCALAPPDATA%\Android\Sdk`, pero `adb` no está en el PATH y no hay dispositivo conectado ni AVD creado. La puerta A del lab (`PHASE-A-REPORT.md`, A1–A4) sigue abierta.
- **Arte de los cinco chakras restantes.** Sus `final/*.png` están pendientes; condiciona la Fase F.
- **Fondo artístico del Portal.** No hay ninguno en el lab. Camino tiene `assets/programs/{muladhara,svadhisthana}/background.png` (D3).

---

## 3. Principios

1. **El contenido manda.** La escena nunca intercepta toques, nunca retrasa la navegación y nunca es la única vía para avanzar.
2. **Todo sale de un reloj.** Ninguna primitive crea el suyo.
3. **El perfil describe, la escena compone, la primitive dibuja.** Ninguna primitive contiene `if (chakra === …)`.
4. **No se altera el look aceptado.** Cualquier cambio en `chakra-yantras` es opcional y mantiene los valores actuales por defecto.
5. **Android decide.** Una iteración no se acepta solo con la vista web.

---

## 4. Estructura

La familia `motion` ya existe en el contrato y está vacía.

```
src/experiments/motion/chakra-motion/
  index.ts                    API pública (lo único que importaría Camino)
  types.ts
  adapters/yantraFx.ts        ÚNICO punto que importa de chakra-yantras
  runtime/
    useSceneClock.ts          reloj pausable
    useSequence.ts            progreso, fin, reinicio
    timeline.ts               funciones puras (worklets)
    useSceneActivity.ts       AppState + paused
    useReducedMotionSetting.ts
    useQualityTier.ts
    effectCache.ts
  profiles/
    types.ts  registry.ts  muladhara.ts  svadhisthana.ts
  primitives/
    ParticleField.tsx         AmbientParticles + ParticleConvergence
    EnergyCore.tsx  PlasmaFlow.tsx  AtmosphericFog.tsx
    EnergyRings.tsx  SacredGeometryReveal.tsx
    BloomAura.tsx  WaterCaustics.tsx
  shaders/                    *.sksl.ts
  scenes/
    ChakraPortalScene.tsx  ChakraOpeningScene.tsx  ChakraIntegrationScene.tsx
  demos/
    portal/  opening/  integration/     meta.ts + index.ts + Demo.tsx
    DemoOverlay.tsx
  EXPERIMENT.md  DESIGN-BRIEF.md  ITERATIONS.md  DECISIONS.md  TODO.md  INTEGRATION.md
```

- Los tres ids se registran en `experimentCatalog.ts` y `loadExperiment.ts`; el selector de escena es la propia galería, más un acceso directo entre las tres demos.
- `adapters/yantraFx.ts` concentra el acoplamiento: en Camino, ese archivo apuntará a `visuals/chakra-energy`.
- Los documentos de memoria se crean en `CMS-B1`, según `WORKSHOP.md`.

---

## 5. Runtime

### 5.1 Reloj de escena

`useSceneClock({ running, speed })` devuelve `SharedValue<number>` en segundos.

- Usa `useFrameCallback` y acumula `min(dt, 50 ms) × speed`. El límite evita saltos al volver de segundo plano.
- Al pausar llama a `setActive(false)`: el callback se detiene, los uniforms dejan de cambiar y la GPU queda en reposo.
- Al reanudar continúa desde el mismo valor.
- `speed` es un shared value; cambiarlo no reinicia ni salta.

`running = !paused && appActive && !reduced`. La visibilidad por navegación la decide quien usa la escena mediante `paused` (por ejemplo con `useIsFocused`), para que el módulo no dependa de Expo Router.

### 5.2 Secuencias

Todo se deriva de un único `progress` de 0 a 1 calculado con el reloj:

```ts
segment(progress, start, end, easing): number  // 0..1, worklet pura
```

| Acción | Efecto |
|--------|--------|
| `paused` | Detiene el reloj; se conserva el punto exacto |
| `restart()` | Vuelve a 0 y rearma `onComplete` |
| `finish()` | Funde al estado final en 300 ms y completa |
| Desmontar | Cancela todo. **No** llama a `onComplete` |

`onComplete(reason)` se invoca **una vez por ejecución**, con `scheduleOnRN` (`runOnJS` está obsoleto en esta versión). `reason`: `'finished' | 'skipped' | 'reduced-motion' | 'fallback'`.

### 5.3 Movimiento reducido

`useReducedMotion()` de Reanimated solo lee el ajuste al arrancar la app. Se usará `AccessibilityInfo` con su evento `reduceMotionChanged`, igual que ya hace Camino.

### 5.4 Shaders y recursos

- `effectCache`: `Map<string, SkRuntimeEffect>` por módulo. Cada shader se compila una vez por sesión.
- Colores convertidos y arrays constantes se memorizan fuera del worklet.
- Las texturas horneadas pertenecen a la escena y se liberan al desmontar. Solo dependen de chakra, tamaño y calidad.
- El objeto `size` que recibe `useTexture` debe estar memorizado o la textura se regenera en cada render.
- Las escenas se exportan con `memo`: `useRSXformBuffer` reinicia su mapper en cada render.

### 5.5 Estados de fallo

| Situación | Comportamiento |
|-----------|----------------|
| Un shader no compila | Se omite esa capa; el resto sigue |
| El PNG no carga | Núcleo y aura sin yantra; la secuencia continúa |
| Nada listo tras 1,5 s en una secuencia | Estado estático y `onComplete('fallback')` |
| Ancho o alto 0 | No se dibuja y la secuencia no arranca |

### 5.6 Calidad

| Nivel | Partículas | Niebla | Halos | Cáusticas |
|-------|-----------|--------|-------|-----------|
| `high` | 64 | 3 octavas | Textura 1× | Completas |
| `balanced` | 40 | 2 octavas | Textura 0,5× | 1 capa |
| `low` | 24 | Gradiente móvil | Textura 0,5× | Desactivadas |

`auto` empieza en `balanced`. Si el intervalo p95 en el hilo UI supera 1,5 veces el presupuesto del refresco durante 2 s, baja un nivel. No vuelve a subir en esa sesión, para evitar oscilaciones visibles.

---

## 6. Primitives

Todas reciben `clock`, `layout`, `palette` y sus parámetros de perfil. Ninguna guarda estado React por frame.

| # | Primitive | Origen | Entrega |
|---|-----------|--------|---------|
| 6.1 | `ParticleField` | Nueva | 1 |
| 6.2 | `SacredGeometryReveal` | Nueva | 1 |
| 6.3 | `EnergyRings` | Nueva | 1 |
| 6.4 | `AtmosphericFog` | Nueva | 1 |
| 6.5 | `WaterCaustics` | Nueva | 1 (Fase D) |
| 6.6 | `PlasmaFlow`, `EnergyCore` | Envoltorios de FX-01/02 | 1 |
| 6.7 | `BloomAura` | FX-01 + horneado | 1 |
| 6.8 | `LightRays` | Nueva | Fase F, con Manipura |

**6.1 `ParticleField`** — Un solo `Atlas` con un sprite suave horneado y `useRSXformBuffer`: una llamada de dibujo para todas. La posición es función pura de `(índice, tiempo)`, sin simulación acumulada, así que pausar o reiniciar es exacto. Incluye `convergence` de 0 a 1, que interpola hacia el destino; por eso `AmbientParticles` y `ParticleConvergence` del encargo son un mismo componente. Trayectorias continuas: los saltos discretos de FX-03 no se trasladan.

**6.2 `SacredGeometryReveal`** — El yantra es un PNG, así que «desplegar sus elementos» se resuelve con un shader que recibe la imagen y una máscara polar:
- frente radial: bindu → anillo interior → disco → pétalos;
- desfase angular por sector según el número de pétalos (4 y 6);
- borde luminoso en el frente;
- deformación opcional (`warp`), que es la que da carácter acuático a Svadhisthana.

Con `reveal = 1` debe devolver el PNG idéntico y se sustituye por un `Image` normal.

**6.3 `EnergyRings`** — Shader con hasta tres frentes de onda: radio, anchura, amortiguación y ondulación del borde.

**6.4 `AtmosphericFog`** — Ruido de baja frecuencia en dos capas con deriva opuesta. Es la única capa a pantalla completa permanente, por lo que es la primera candidata a recorte.

**6.5 `WaterCaustics`** — Red de luz ondulante dentro del área del símbolo, en mezcla aditiva.

**6.7 `BloomAura`** — Los tres blurs del PNG se dibujan una vez en una textura; por frame solo cambia su opacidad. El horneado se prueba en Android en `CMS-B4`. Si falla, alternativa: un único blur con radio fijo.

---

## 7. Perfiles de chakra

```ts
type ChakraMotionProfile = {
  id: ChakraMotionId;
  palette: { shadow; deep; mid; bright; highlight; background: [string, string, string] };
  pulse: { shape: PulseShape; periodS: number; depth: number };
  particles: { behavior: ParticleBehavior; count: number; size: [number, number];
               speed: number; turbulence: number };
  field: { kind: 'plasma' | 'caustics' | 'none'; intensity: number; speed: number };
  waves: { count: number; speed: number; width: number; damping: number; ripple: number };
  reveal: { petals: number; stagger: number; edge: number; warp: number; spin: number };
  fog: { density: number; drift: [number, number] };
  timing: { openingS: number; integrationS: number };
  ambientLevel: number;   // intensidad de reposo tras una secuencia
};
```

`count` es el valor en `balanced`; el nivel de calidad lo escala.

### 7.1 Primera entrega

Valores iniciales, a calibrar visualmente:

| Parámetro | Muladhara — tierra | Svadhisthana — agua |
|-----------|--------------------|---------------------|
| Colores base | `#c41e3a` / `#f0c878` | `#E65100` / `#f5d08a` |
| Pulso | Doble latido grave y pausa larga, 6 s, profundo | Oleaje asimétrico sin pausa, 8 s, medio |
| Partículas | **Brasas**: nacen abajo, ascienden, se enfrían y se apagan | **Gotas de luz**: órbitas elípticas lentas, sin nacer ni morir |
| Turbulencia | Baja | Media, en remolino |
| Campo | Plasma radial existente | Cáusticas; plasma apagado |
| Ondas | 1 frente ancho, lento, muy amortiguado | 3 frentes finos con borde ondulado |
| Revelado | Del centro hacia fuera, los 4 pétalos casi a la vez, borde incandescente | En espiral, 6 pétalos en cadena, con refracción |
| Niebla | Densa, pegada a la base | Ligera, deriva horizontal |
| Apertura / integración | 6,0 s / 8,5 s | 5,5 s / 8,0 s |
| **Eje dominante** | Vertical, con peso | Circular, continuo |

### 7.2 Fase F

| Chakra | Firma cinética | Pieza nueva |
|--------|----------------|-------------|
| Manipura | Radiación desde el centro; ataque rápido y caída lenta; llamaradas acotadas | `LightRays` |
| Anahata | Apertura y cierre de pétalos; polen ligero a la deriva | Comportamiento `pollen` |
| Vishuddha | Ondas concéntricas regulares, vibración fina del borde | Modo resonancia en `EnergyRings` |
| Ajna | Órbitas simétricas en espejo; pulso focal corto | Comportamiento `orbital-mirror` |
| Sahasrara | Expansión radial continua, ascenso y luz envolvente | Comportamiento `ascend-radial` |

Un perfil se registra solo cuando está implementado. El selector de la demo crece con el registro; no se muestran chakras simulados con otra paleta.

---

## 8. Escenas

Orden común de capas, de atrás adelante: fondo → niebla → aura → núcleo → campo → ondas → yantra → destellos → partículas.

### 8.1 `chakra-portal`

Bucle continuo sin inicio ni fin.

- `background`: imagen, fondo del perfil o transparente. El modo transparente es necesario porque la Home de Camino pone su foto debajo del Canvas.
- **Parallax opcional**: recibe un `SharedValue<{x, y}>` de −1 a 1. La escena no elige la fuente; en la demo será `useAnimatedSensor`, incluido en Reanimated. Desplazamiento máximo: 12 px en el fondo y 5 px en el yantra.
- **Zona de lectura**: `contentSafeArea` (`'top' | 'bottom' | 'none'`) atenúa partículas y brillo donde irá el texto.
- Variación global de luminancia ≤ 15 % y ningún ciclo de menos de 4 s.

### 8.2 `chakra-opening`

| Fase | Tramo de `progress` |
|------|---------------------|
| 1. Resplandor central | 0,00 – 0,18 |
| 2. Revelado de la geometría | 0,12 – 0,50 |
| 3. Despliegue de pétalos | 0,30 – 0,68 |
| 4. Ondas expansivas | 0,50 – 0,85 |
| 5. Convergencia de partículas | 0,55 – 0,90 |
| 6. Estado completo → `onComplete` | 0,90 – 1,00 |
| 7. Reposo a `ambientLevel` | 1,5 s después |

El contenido de la jornada se monta desde el primer frame. `onComplete` informa; no autoriza.

### 8.3 `chakra-integration`

| Fase | Tramo de `progress` |
|------|---------------------|
| 1. Calma, yantra tenue (≈ 35 %) | 0,00 – 0,15 |
| 2. Convergencia | 0,12 – 0,55 |
| 3. Iluminación progresiva | 0,35 – 0,72 |
| 4. Expansión luminosa | 0,62 – 0,88 |
| 5. Equilibrio → `onComplete` | 0,82 – 1,00 |
| 6. Luz estable | Después |

Diferencia con la apertura: aquí el yantra está presente desde el inicio, no hay revelado y todo **recoge** en lugar de desplegar. La expansión es una sola, con subida de al menos 1,2 s. Sin confeti, explosiones, rebotes ni textos de recompensa.

---

## 9. API pública

```ts
type ChakraSceneProps = {
  chakra: ChakraMotionId;                 // crece con el registro
  width: number;
  height: number;
  intensity?: 'calm' | 'awakening' | 'radiant' | 'definitive';  // def. 'definitive'
  speed?: number;                         // 0.25–2, def. 1
  background?: 'profile' | 'transparent' | ImageSource;         // def. 'profile'
  paused?: boolean;
  reducedMotion?: 'system' | 'on' | 'off';                      // def. 'system'
  quality?: 'auto' | 'high' | 'balanced' | 'low';               // def. 'auto'
};

type ChakraPortalSceneProps = ChakraSceneProps & {
  parallax?: SharedValue<{ x: number; y: number }>;
  contentSafeArea?: 'top' | 'bottom' | 'none';
};

type ChakraSequenceProps = ChakraSceneProps & {
  onComplete?: (reason: SequenceEndReason) => void;
  ref?: Ref<{ restart(): void; finish(): void }>;
};
```

- `intensity` usa el mismo vocabulario que `ChakraEnergyVisual` en Camino.
- `isChakraMotionId(id)` permite a Camino mantener su fondo actual en chakras sin perfil.
- La raíz lleva `pointerEvents="none"` y se oculta a lectores de pantalla. El botón «Omitir» es de quien usa la escena y llama a `finish()`.

---

## 10. Demo y accesibilidad

### 10.1 Controles

| Control | Mecanismo |
|---------|-----------|
| Chakra, intensidad, calidad, fondo | `enum` existente |
| Velocidad | `number` existente |
| Pausa, movimiento reducido | `boolean` existente |
| Escena | Enlaces entre las tres demos |
| Reiniciar, omitir | Botones en `DemoOverlay` que usan el `ref` |
| Posición manual (0–1) | Solo en secuencias; permite revisar y capturar cada fase |

`DemoOverlay` incluye además un título y un botón reales de React Native para comprobar legibilidad y toques sobre la escena. No hay que ampliar `ParameterDefinition`.

### 10.2 Accesibilidad

| Requisito | Implementación |
|-----------|----------------|
| Movimiento reducido: Portal | Composición estática completa, reloj detenido |
| Movimiento reducido: secuencias | Fundido de 400 ms al estado final y `onComplete('reduced-motion')` |
| Cambio del ajuste con la app abierta | Se aplica sin reiniciar |
| Sin flashes | Ningún pulso global por encima de 1 Hz; ninguna subida de luz global en menos de 600 ms |
| Omitir | Disponible desde el primer frame |

El límite de flashes es más estricto que el de WCAG 2.3.1 (tres por segundo).

---

## 11. Plan de iteraciones

Cada iteración se cierra con ficha en `ITERATIONS.md`, captura y decisión. No se empieza la siguiente sin **aceptar** la anterior. `typecheck` limpio en todas.

### Fase A — Auditoría ✅

Este documento.

### Fase B — Base y primitives

| ID | Trabajo | Se acepta cuando |
|----|---------|------------------|
| **CMS-B0** | Corregir H1 y H9. Actualizar `PORTABILITY-REGISTER.md` e `INTEGRATING-INTO-CAMINO.md`. Build en dispositivo y medición de `chakra-yantras` | El yantra actual funciona en Android ≥ 60 s, puerta A1–A4 cerrada y línea base anotada |
| **CMS-B1** | Andamiaje, memoria del experimento y runtime completo (§5), con una escena mínima | Pausar 10 s y reanudar no salta; en pausa no hay frames nuevos; cambiar velocidad no salta |
| **CMS-B2** | `ParticleField` | 64 partículas con coste menor que FX-03 en la línea base |
| **CMS-B3** | `SacredGeometryReveal` | Revelado correcto con 4 y 6 pétalos; a 1, idéntico al PNG |
| **CMS-B4** | `BloomAura` horneada, H5 y H7 | Look definitivo sin diferencias apreciables y menos coste que la línea base |
| **CMS-B5** | `AtmosphericFog`, `EnergyRings` | Sin bandas visibles; ambas dentro de presupuesto juntas |

### Fase C — Muladhara

| ID | Trabajo | Se acepta cuando |
|----|---------|------------------|
| **CMS-C1** | Perfil + Portal + demo | Texto legible encima; 2 min en marcha sin distraer |
| **CMS-C2** | Apertura | Las 7 fases se distinguen; pausa, reinicio y omisión correctos en cualquier punto |
| **CMS-C3** | Integración | Se percibe serena y distinta de la apertura |

### Fase D — Svadhisthana

| ID | Trabajo | Se acepta cuando |
|----|---------|------------------|
| **CMS-D1** | Perfil, comportamiento `droplets`, `WaterCaustics` | Ninguna escena necesita condicionales por chakra |
| **CMS-D2** | Las tres escenas | **Prueba de grises**: vídeos sin color de ambos chakras, identificados sin ayuda |

### Fase E — Validación Android

| ID | Trabajo | Se acepta cuando |
|----|---------|------------------|
| **CMS-E1** | Protocolo completo (§12) en build release | Objetivos cumplidos o desviación aceptada por escrito |
| **CMS-E2** | `INTEGRATION.md`, registro de portabilidad, capturas y grabaciones | **Primera entrega cerrada** |

### Fase F — Extensión

`CMS-F1` Manipura → `F2` Anahata → `F3` Vishuddha → `F4` Ajna → `F5` Sahasrara. Requisito de entrada para cada uno: `final/<chakra>-keyed.png` aceptado y perfil de encuadre en `chakraArtworkLayout.ts`. Cada uno repite la prueba de grises contra los anteriores.

---

## 12. Rendimiento y validación

### 12.1 Objetivos

Son propuestas; se ratifican con la línea base de `CMS-B0`.

| Métrica | Gama media | Gama baja (`low`) |
|---------|-----------|-------------------|
| Intervalo p95 en hilo UI (60 Hz) | ≤ 20 ms | ≤ 34 ms |
| Frames de más de 32 ms | < 1 % | < 5 % |
| Primer frame visible | ≤ 400 ms | ≤ 700 ms |
| Memoria tras 20 montajes y desmontajes | ≤ +15 MB | ≤ +15 MB |
| Frames emitidos en pausa | 0 | 0 |
| Portal durante 10 min | Sin degradación progresiva | Sin degradación progresiva |

### 12.2 Protocolo

Medir siempre en release; el modo desarrollo distorsiona los resultados.

```powershell
$env:Path += ";$env:LOCALAPPDATA\Android\Sdk\platform-tools"
adb devices
npx expo run:android --variant release

adb shell dumpsys meminfo com.eurega.visuallab
adb shell screenrecord /sdcard/cms.mp4
adb pull /sdcard/cms.mp4
```

El HUD actual mide el bucle JS, no el render. En B0 se añade el intervalo del hilo UI; el coste de GPU se comprueba con Perfetto.

### 12.3 Lista por escena y chakra

- [ ] Arranca sin errores de shader ni de worklet
- [ ] Pausar y reanudar sin salto
- [ ] Segundo plano 30 s y volver: continúa donde estaba
- [ ] Salir a mitad de secuencia: sin `onComplete` ni avisos
- [ ] 20 montajes y desmontajes
- [ ] `restart()` y `finish()` al 10 %, 50 % y 90 %
- [ ] Movimiento reducido activado con la escena abierta
- [ ] Toques atraviesan la escena
- [ ] Fondo de imagen, de perfil y transparente
- [ ] Captura y grabación guardadas, con modelo y versión de Android

Capturas en `assets/chakra-motion/screenshots/` como `CMS-<ID>-<chakra>.png`.

---

## 13. Integración en Camino (futura)

No se ejecuta en este proyecto. Lo que se deja preparado:

1. Copiar `chakra-motion/` sin `demos/` ni documentos de memoria a `apps/mobile/visuals/chakra-motion/`.
2. Reapuntar `adapters/yantraFx.ts` a `visuals/chakra-energy` y resolver las diferencias de §2.2.
3. Llevar la caché de shaders a `lib/skia/`.

| Escena | Punto previsto | Atención |
|--------|----------------|----------|
| Portal | `HomeFixedLowerBackdrop` | Banda del 46 % de alto y foto debajo: `background="transparent"` |
| Apertura | `ActivityDayChakraBackdrop` | Al terminar puede quedarse como fondo ambiental, sin montar otro Canvas |
| Integración | `ActivityDayCompletionFooter` | `closeJourneyDay` navega nada más guardar. Hay que guardar primero, mostrar la escena y navegar con `onComplete` o al omitir |

---

## 14. Decisiones pendientes

Ninguna bloquea `CMS-B0`, salvo D1.

| # | Pregunta | Propuesta por defecto | Se necesita en |
|---|----------|-----------------------|----------------|
| **D1** | ¿Qué dispositivos son la referencia? | Uno de gama media y, si es posible, uno de gama baja | B0 |
| **D2** | ¿Qué calibración manda, la del lab o la de Camino? | La del lab para las escenas; la de Camino queda como variante de la banda de Home | B4 |
| **D3** | ¿Copiamos al lab los `background.png` de Camino para probar el Portal? | Sí, como assets de demo | C1 |
| **D4** | ¿La apertura se ve en cada jornada o solo la primera vez del día? | Decisión de producto; el componente sirve para ambas | Integración |
| **D5** | El encargo habla de escenas «audiovisuales» pero no define sonido. ¿Entra? | No en `CMS-01`; las fases de la secuencia permiten sincronizarlo después | Tras E2 |

## 15. Riesgos

| Riesgo | Respuesta |
|--------|-----------|
| Validar tarde en Android | B0 va primero y cada iteración se prueba en dispositivo |
| Texturas horneadas inestables en algún driver | Prueba aislada en B4 con alternativa definida |
| Niebla demasiado cara a pantalla completa | Menos octavas o gradiente móvil |
| El revelado del PNG parece una simple cortina | Desfase por pétalo y borde luminoso; si no basta, trazos vectoriales Skia encima, sin sustituir el arte |
| Los chakras se parecen demasiado | Prueba de grises como puerta, no como recomendación |
| El lab y Camino siguen divergiendo | Adaptador único y D2 resuelta antes de integrar |

## 16. Criterios de aceptación de la primera entrega

- [ ] Las tres escenas funcionan en Android físico con Muladhara y Svadhisthana
- [ ] Todo se renderiza con Skia en tiempo real, sin vídeo
- [ ] Prueba de grises superada
- [ ] Pausa, reanudación, reinicio, omisión y desmontaje correctos
- [ ] Movimiento reducido funcional y reactivo
- [ ] Rendimiento medido en release y documentado
- [ ] `INTEGRATION.md` completo
- [ ] Look definitivo de `chakra-yantras` sin cambios
- [ ] Ningún archivo modificado en Camino
