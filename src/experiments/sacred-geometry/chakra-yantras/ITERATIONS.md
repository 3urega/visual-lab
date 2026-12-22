# Iteraciones — CHAKRA-01 Muladhara

## Referencias de imagen (rutas reales)

| Uso | Ruta |
|-----|------|
| Objetivo Muladhara (comparación **externa**) | `assets/chakra-yantras/references/muladhara-target-reference.png` |
| G1 procedural | `assets/chakra-yantras/screenshots/CHAKRA-01-G1.png` |
| GVD variant A/B/C | `assets/chakra-yantras/screenshots/CHAKRA-01-GVD-variant-a.png` (etc.) |
| GVD comparativa | `assets/chakra-yantras/screenshots/CHAKRA-01-GVD-compare.png` |
| GVD2 comparativa C1/C2/C3 | `assets/chakra-yantras/screenshots/CHAKRA-01-GVD2-compare.png` |
| ILD conceptos A/B/C | `assets/chakra-yantras/concepts/muladhara-concept-{a,b,c}-{isolated,ambient}.jpg` |

## CHAKRA-01-G0 — Scaffold inicial

| Campo | Valor |
|--------|--------|
| **Decisión** | **Descartada** (como vía artística) — scaffold útil; ver ILD |

---

## CHAKRA-01-G1 — Proporciones (procedural Skia)

| Campo | Valor |
|--------|--------|
| **Decisión** | **Descartada** (como vía artística) — baseline técnico G1; insuficiente vs referencia |

---

## CHAKRA-01-GVD1 — Diseño vectorial generativo

| Campo | Valor |
|--------|--------|
| **Fase** | Geometría |
| **Objetivo** | Tres variantes SVG independientes, previsualizadas con `react-native-svg`; comparativa en visor; sin traducción Skia ni iluminación |
| **Modificado** | `geometry/muladhara/variants/*.svg`, visor compare/variant, Metro SVG transformer, presets GVD, `react-native-svg@15.16.0` |
| **No tocar** | Traducción Skia; glow/shaders; `selected.svg` definitivo sin humano |
| **Capturas** | `CHAKRA-01-GVD-variant-{a,b,c}.png`, `CHAKRA-01-GVD-compare.png` |
| **Evaluación** | (1) Silueta general: **C** más cercana en alcance de pétalos y disco; A más equilibrada y legible; B más ancha pero menos elegante. (2) Pétalos: curvas Bézier mejor que G1; aún faltan punta más afilada y vientre más pleno vs referencia. (3) Simetría: correcta (pétalo maestro + rotate). (4) Disco: dominante en las tres. (5) Cuadrado/triángulo: legibles; triángulo aún pequeño respecto al arte. (6) Jerarquía: clara. (7) Equilibrio anillos/loto: aceptable. **Ronda refinamiento:** ajustados A y C (pétalos más largos). |
| **Recomendación** | Seguir con **variant C** como base para GVD2 (refinar punta y vientre del pétalo y escala del triángulo), sin cerrar Geometría. |
| **Decisión** | **Descartada** (como vía artística) — cerrada con redirección ILD 2026-12-13 |

---

## CHAKRA-01-GVD2 — Refinamiento variant C

| Campo | Valor |
|--------|--------|
| **Fase** | Geometría (GVD) |
| **Base** | `variant-c.svg` sin modificar; A/B intactos |
| **Objetivo** | Loto de cuatro pétalos grandes, orgánicos e integrados con el disco |
| **Archivos** | `variant-c1.svg`, `variant-c2.svg`, `variant-c3.svg`; preset `GVD2 — comparar C1/C2/C3` (`svgCompareSet: c-refine`) |
| **Captura** | `assets/chakra-yantras/screenshots/CHAKRA-01-GVD2-compare.png` |
| **Diferencias geométricas** | **C1:** vientre más ancho (controles laterales ~±70 px del eje), curvas suaves, punta en x≈454; disco r=98. **C2:** mayor alcance (punta x≈476), vientre voluminoso (controles x≈432), perfil más puntiagudo; disco r=96 (más espacio al loto). **C3:** base de pétalo más interior (x≈328), disco r=104 solapando raíces de pétalos; cuadrado interior algo más compacto para jerarquía disco/loto. Mismo stroke 2.2 y viewBox en las tres. |
| **Evaluación** | Las tres superan a C en masa de pétalo; aún por debajo de la referencia en punta afilada y vientre “carnoso”. C3 integra mejor disco y loto; C2 aporta mayor extensión radial; C1 es la transición más suave. |
| **Recomendación** | Explorar elección entre **C2** (presencia) y **C3** (integración) para una ronda GVD3 o copia a `selected.svg` tras tu OK — **sin** auto-selección. |
| **Decisión** | **Descartada** (como vía artística) — sin GVD3; ver CHAKRA-01-ILD1 |

---

## CHAKRA-01-ILD1 — Conceptos artísticos (Image-led)

| Campo | Valor |
|--------|--------|
| **Fase** | Concepto artístico (WORKSHOP ILD etapa 1) |
| **Objetivo** | Tres direcciones A/B/C con calidad de ilustración; aislado prioritario; ambient como acabado |
| **Modificado** | `assets/chakra-yantras/concepts/*`, `conceptAssets.ts`, escenas `MuladharaArt*`, presets ILD, `WORKSHOP.md`, memoria experimento |
| **No tocar** | Vectorización; Skia definitivo; nuevos SVG geométricos; referencia objetivo en escena |
| **Generación** | Cursor **GenerateImage** (6 JPG); prompts en `CONCEPT-PROMPTS.md` |
| **Visor** | Default `ILD — comparar A/B/C (aislado)`; `artAssetKind` / `art-concept` para detalle |
| **Captura comparativa** | `assets/chakra-yantras/screenshots/CHAKRA-01-ILD-compare-isolated.png` |
| **Evaluación** | Calidad artística alcanzada (ilustración, no diagrama). **A** descartada (demasiados pétalos). **B** gran riqueza ornamental pero recargada y oro dominante. **C** favorita: 4 pétalos, geometría central, luz cinematográfica; más cercana a referencia. |
| **Decisión** | **Aceptar dirección C** como base artística (no asset definitivo). Ornamentación de B solo como refinamiento ILD2. |

---

## CHAKRA-01-ILD2 — Asset definitivo (planificado)

| Campo | Valor |
|--------|--------|
| **Fase** | ILD etapa 2 — refinamiento + recurso final |
| **Base** | Concepto C ILD1 + refinamientos documentados en `concepts/ART-DIRECTION.md` |
| **Objetivo** | Un aislado alta resolución, **transparencia real**; núcleo integrado; rojo profundo; filigrana sutil en pétalos |
| **No hacer** | Vectorización; Skia producción; GVD |
| **Prompt** | `concepts/CONCEPT-PROMPTS.md` — bloque ILD2 C2 |
| **Generación** | 2026-12-13 — `muladhara-concept-c2-isolated.jpg` (GenerateImage + anclas C/B/referencia) |
| **Visor** | Preset **ILD2 — C2 refinamiento** |
| **Notas** | Salida JPG (sin alpha nativa); recorte manual o nueva pasada para PNG transparente. Revisar núcleo (evitar sol/estrella) y balance oro/rojo. |
| **Retoque** | Gradación JPG; alpha PNG; pasada IA núcleo → `muladhara-concept-c2-retouched.jpg` |
| **Decisión** | **Aceptar base C2** — maestro definitivo |

---

## CHAKRA-01-FX-01 — Iluminación energética (Skia)

| Campo | Valor |
|--------|--------|
| **Fase** | FX — iluminación (puerta antes de FX-02 plasma) |
| **Objetivo** | Ilustración C2 viva: aura, núcleo, anillos, pétalos; sin redibujar geometría procedural |
| **Asset** | `final/muladhara-keyed.png` (matte suave; original JPG intacto) |
| **Código** | `MuladharaEnergyScene`, `fx/layers/*`, `geometrySource: energy-fx` |
| **Presets** | FX-01 Calm / Awakening / Radiant |
| **No hacer** | Plasma, partículas, vectorización |
| **Captura** | `assets/chakra-yantras/screenshots/CHAKRA-01-FX01.png` (pendiente dispositivo / usuario) |
| **Rendimiento** | Revisar PerformanceHud en Android físico (`npm run android`); web = iteración visual |
| **Decisión** | **Aceptar** — iluminación FX-01 validada en lab |

---

## CHAKRA-01-FX-02 — Plasma (SkSL)

| Campo | Valor |
|--------|--------|
| **Objetivo** | Filamentos orgánicos rojo/naranja/dorado alrededor del yantra, sin tapar la ilustración |
| **Código** | `muladharaPlasma.sksl.ts`, `PlasmaLayer`, `useMuladharaPlasmaUniforms` |
| **Captura** | `CHAKRA-01-FX02.png` (pendiente) |
| **Evaluación** | Filamentos orgánicos — OK director. **Ronda 2:** sin giro cíclico, vapor lento. **Ronda 3:** más espectacular — plumas que evaporan **hacia afuera** (advección radial + estrías). |
| **Decisión** | **Aceptar** (base) — movimiento refinado 2026-12-13, pendiente re-OK si hace falta |

---

## CHAKRA-01-FX-03 — Partículas (SkSL)

| Campo | Valor |
|--------|--------|
| **Objetivo** | Motas orbitales y chispas ligeras; sin coste React por partícula |
| **Código** | `muladharaParticles.sksl.ts`, `ParticleLayer`, `useMuladharaParticleUniforms` |
| **Orden capas** | Tras `HighlightLayer` (última capa FX) |
| **Captura** | `CHAKRA-01-FX03.png` (pendiente) |
| **Evaluación** | Ronda 1: órbita lenta + chisporroteo. Ronda 2: más glints, trayectorias menos predecibles, intensidad por mota. |
| **Decisión** | **Aceptar** — incluido en look definitivo (`DEFINITIVE-FX.md`) |

---

## CHAKRA-02-SVADHISTHANA — ILD2 (emblema único)

| Campo | Valor |
|--------|--------|
| **Método** | Sin ILD1 A/B/C — modelo cliente = emblema dorado |
| **Referencias** | `references/svadhisthana-target-reference.png`, `concepts/svadhisthana-emblem-source.png` |
| **Maestro interino** | `concepts/svadhisthana-concept-retouched.png` (copia inicial; retoque fino opcional) |
| **Keyed** | `final/svadhisthana-keyed.png` (`scripts/key-svadhisthana-emblem.mjs`) |
| **Lab** | Presets CHAKRA-02, `chakraId`, `ChakraArt*`, FX preview `svadhisthana-definitive` |
| **Geometría** | 6 pétalos, hexagrama, luna, agua — según emblema + matriz |
| **Captura** | `CHAKRA-02-compare-emblem-master.png` (pendiente) |
| **Evaluación** | Emblema aceptado como modelo; keyed interino válido para lab |
| **Decisión** | **Aceptar** — `svadhisthanaDefinitiveParameters`; retoque fino 2048 opcional más adelante |

---

## CHAKRA-02-FX — Stack energético (heredado)

| Campo | Valor |
|--------|--------|
| **Alcance** | FX-01 iluminación + FX-02 plasma + FX-03 partículas (paridad Muladhara) |
| **Escena** | `ChakraEnergyScene.tsx` · `chakraId` + `getChakraMasterKeyed` |
| **Calibración** | `chakraEnergyLighting.ts`, `chakraArtworkLayout.ts` (6 pétalos sacral) |
| **Presets** | `CHAKRA-02 — definitivo`, `svadhisthana-fx-calm/awakening/radiant` |
| **Captura** | `CHAKRA-02-FX-definitivo.png` (pendiente Android) |
| **Decisión** | **Aceptar** en lab — validar en dispositivo cuando convenga |

---

## CMS-B0 — Base Android (CHAKRA-MOTION-SYSTEM-01)

| Campo | Valor |
|--------|--------|
| **Fase** | Integración (puerta técnica previa a CMS-B1) |
| **Objetivo** | Corregir worklets en iluminación FX; HUD sin re-render del experimento; línea base Android |
| **Modificado** | `fx/chakraEnergyLighting.ts` (`'worklet'`), `useFrameMetrics` / `useUiFrameMetrics`, `PerformanceHud`, `docs/PORTABILITY-REGISTER.md`, `docs/INTEGRATING-INTO-CAMINO.md` |
| **No tocar** | Presets, shaders, look definitivo, pausa actual (`paused`) — reloj en CMS-B1 |
| **Captura** | `assets/chakra-motion/screenshots/CMS-B0-*.png` — **pendiente** |
| **Evaluación** | `npm run typecheck` OK. Build Gradle `assembleRelease` iniciado en Windows: falló por límite de ruta (`MAX_PATH`) en caché sandbox de Cursor + sin dispositivo/emulador para `expo run:android`. |
| **Línea base** | Pendiente: modelo Android, 60 s Muladhara + Svadhisthana (definitivo), HUD JS + UI thread |
| **Decisión** | **Revisar** — código listo; **no aceptar** hasta validación física A1–A4 y baseline anotada |