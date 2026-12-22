# Decisiones — Chakra Yantras

Formato: **aceptada** | **revisable** | **descartada** — con fecha y motivo breve.

## Producto y proceso

| Fecha | Decisión | Estado | Notas |
|--------|-----------|--------|--------|
| 2026-12-13 | Desarrollar en Visual Lab antes que en la app Camino | Aceptada | Preproducción visual; ver `INTEGRATION.md` para extracción |
| 2026-12-13 | Muladhara primero; otros chakras después del cierre de integración | Aceptada | `ChakraYantraId` solo `muladhara` por ahora |
| 2026-12-13 | Fases con puerta (WORKSHOP); no apilar efectos sobre geometría no aceptada | Aceptada | Ver [`WORKSHOP.md`](../../../../WORKSHOP.md) |

## Lab / assets

| Fecha | Decisión | Estado | Notas |
|--------|-----------|--------|--------|
| 2026-12-13 | PNG de referencia en `assets/chakra-yantras/` | Aceptada | Objetivo Muladhara: comparación externa; no `require()` en app |
| 2026-12-13 | Overlay lineup siete solo preset `compare-lineup` | Aceptada | Composición explícita; ver WORKSHOP «Referencias fuera del render» |
| 2026-12-13 | ~~Overlay opcional muladhara en visor~~ | Descartada | Sustituida 2026-12-13 (corrección G1) |
| 2026-12-13 | Licencia de referencias pendiente antes de distribución pública | Aceptada | [`REFERENCES.md`](../../../../assets/chakra-yantras/REFERENCES.md) |

## Técnica (scaffold)

| Fecha | Decisión | Estado | Notas |
|--------|-----------|--------|--------|
| 2026-12-13 | Geometría paramétrica Skia (`SkPath` / `MakeFromSVGString`) en código | Revisable | Reevaluar al **aceptar** fase Geometría; no sustituir por SVG estático sin decisión explícita |
| 2026-12-13 | Boceto con glow + respiración en escena inicial | Revisable | Implementación provisional hasta fases 3–4 |
| 2026-12-13 | Portabilidad `adaptable` hasta validar Android físico | Aceptada | `meta.ts` + registro de portabilidad |

## GVD — Vector generativo (2026-12-13)

| Fecha | Decisión | Estado | Notas |
|--------|-----------|--------|--------|
| 2026-12-13 | `react-native-svg@15.16.0` para **previsualización** en lab (Expo `npx expo install`) | Aceptada | No sustituye renderer Skia en producto |
| 2026-12-13 | Archivos `.svg` en `geometry/muladhara/variants/` como fuente de verdad | Aceptada | Subconjunto Skia-friendly en GVD-SCHEMA |
| 2026-12-13 | Traducción a Skia tras aprobación; conservar apariencia del SVG elegido | Aceptada | Iteración GVD-Skia futura |
| 2026-12-13 | Metro `react-native-svg-transformer` para importar `.svg` como componente | Aceptada | Sin parser geométrico propio |

## G1 — Geometría (2026-12-13)

| Fecha | Decisión | Estado | Notas |
|--------|-----------|--------|--------|
| 2026-12-13 | Pétalos como `lotusPetalLocal` + rotaciones cardinales (no vértice común en el centro) | Revisable | Cierre pendiente de revisión G1 |
| 2026-12-13 | Parámetro `geometryOnly` para iteraciones de forma sin blur/animación en render | Aceptada | Preset sculpt; trazo uniforme; sin raster objetivo en escena |
| 2026-12-13 | Capturas de iteración sin píxeles de `references/` en el frame | Aceptada | Protocolo workshop |

## ILD — Image-led Design (2026-12-13)

| Fecha | Decisión | Estado | Notas |
|--------|-----------|--------|--------|
| 2026-12-13 | Creación artística del loto vía **ILD** (concepto → selección → preparación → integración) | Aceptada | Objetivo visual sin cambio; cambia el proceso |
| 2026-12-13 | **No** más refinamiento GVD3/GVD4 ni SVG de primitivas como “ilustración terminada” | Aceptada | GVD/procedural quedan en visor como archivo |
| 2026-12-13 | Recurso prioritario: JPG **aislado** por concepto; `ambient` solo referencia de acabado | Aceptada | `assets/chakra-yantras/concepts/` |
| 2026-12-13 | Híbrido raster + vector + Skia permitido en producto | Aceptada | SVG/Skia son herramientas, no meta |
| 2026-12-13 | Vectorización e implementación Skia definitiva **después** de OK humano sobre un concepto | Aceptada | Puerta WORKSHOP etapa 2 |
| 2026-12-13 | ILD1 **A** descartado (multi-pétalo) | Aceptada | No identidad Muladhara |
| 2026-12-13 | ILD1 **B** como referencia ornamental, no como base | Aceptada | Oro/recarga; aportar filigrana a ILD2 |
| 2026-12-13 | **Dirección artística C** como base Muladhara | Aceptada | Evoluciona a **C2** retocado |
| 2026-12-13 | **C2** como maestro a retocar (no sustituto nuevo) | Aceptada | `muladhara-concept-c2-retouched.jpg` + alpha PNG |
| 2026-12-13 | GVD oculto en visor lab (presets/inspector) | Aceptada | Solo ILD (+ G1 archivo interno) |
| 2026-12-13 | Sistema producción siete chakras (ART-DIRECTION, MATRIX, SPEC, prompts) | Aceptada | `assets/chakra-yantras/CHAKRA-*.md`; campaña sin generar |
| 2026-12-13 | `final/muladhara.png` desde maestro C2 alpha | Aceptada | No editar JPG maestro |
| 2026-12-13 | FX-01 Skia sobre PNG keyed; capas separadas | Aceptada | `FX-01.md` |
| 2026-12-13 | FX-02 plasma SkSL anular alrededor del artwork | Aceptada | Validado por dirección; `FX-02.md` |
| 2026-12-13 | FX-02 movimiento: vapor lento ascendente (no giro polar) | Aceptada | Refinamiento post-Radiant; mismo FX-02 |
| 2026-12-13 | FX-02 plumas radiales evaporando hacia afuera | Aceptada | Más espectacular; sin pulso uniforme de aura |
| 2026-12-13 | **Look definitivo** = `defaultParameters` al recargar | Aceptada | `muladharaDefinitiveParameters` · `DEFINITIVE-FX.md` |
| 2026-12-13 | Stack FX Muladhara (FX-01–03) cerrado en lab | Aceptada | Plasma constante + aura que respira; partículas |
| 2026-12-13 | CHAKRA-02 Svadhisthana — emblema dorado como modelo único | Aceptada | Sin ILD1 A/B/C; ver `ITERATIONS.md` CHAKRA-02 |
| 2026-12-13 | CHAKRA-02 maestro + keyed aceptados (interino) | Aceptada | `svadhisthanaDefinitiveParameters` |
| 2026-12-13 | FX multi-chakra compartido (`ChakraEnergyScene`, `chakraEnergyLighting`) | Aceptada | Un solo punto para brillo del centro |
| 2026-12-13 | CHAKRA-02 paridad FX-01–03 (plasma/partículas + perfil 6 pétalos) | Aceptada | `chakraArtworkLayout`, presets `svadhisthana-fx-*` |
| 2026-12-13 | Keyed con fondo transparente (estándar 7 chakras) | Aceptada | `KEYING.md`; `key-muladhara` + decontaminación bordes |
| 2026-12-13 | Svadhisthana — damero del PNG cliente no es alpha | Aceptada | `isFakeCheckerboardBackground`; lab usa `svadhisthana-keyed.png` |
| 2026-12-22 | CMS-B0 — `'worklet'` en `chakraEnergyLighting.ts` | Aceptada | Paridad con Camino; evita error en `useDerivedValue` en Android |
| 2026-12-22 | CMS-B0 — HUD métricas en `PerformanceHud` (JS + UI, 500 ms) | Aceptada | No re-renderiza pantalla experimento; ver `frameMetricsUtils.ts` |

## Descartadas (objetivo artístico Muladhara)

| Fecha | Decisión | Motivo |
|--------|-----------|--------|
| 2026-12-13 | G0/G1 procedural como fuente de ilustración final | Calidad ornamental insuficiente; utilidad técnica conservada |
| 2026-12-13 | GVD1/GVD2 SVG elemental como ilustración final | Composición de primitivas; no sustituye ilustración profesional |
| 2026-12-13 | Overlay del objetivo Muladhara en el visor | Corrección G1; comparación externa |