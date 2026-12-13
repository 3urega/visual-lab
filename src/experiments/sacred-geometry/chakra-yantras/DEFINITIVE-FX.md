# Look definitivo FX (lab)

## CHAKRA-01 Muladhara

**Decisión 2026-12-13:** la vista al **abrir o recargar** el experimento `chakra-yantras` es el acabado aprobado para producto (hasta integración Camino).

## Fuente de verdad en código

| Qué | Ruta |
|-----|------|
| Parámetros | `presets/muladharaDefinitive.ts` → `muladharaDefinitiveParameters` |
| Registro experimento | `index.ts` → `defaultParameters` |
| Preset equivalente | `Muladhara — definitivo` (`id: muladhara-definitive`) |

## Assets

| Rol | Archivo |
|-----|---------|
| Maestro (no editar) | `assets/chakra-yantras/concepts/muladhara-concept-c2-retouched.jpg` |
| Render Skia | `assets/chakra-yantras/final/muladhara-keyed.png` |

## Escena

- `geometrySource: energy-fx`
- `rendering/ChakraEnergyScene.tsx` (`chakraId: muladhara`)
- FX: iluminación + plasma (evaporación constante) + partículas — ver `FX-01.md`, `FX-02.md`, `FX-03.md`

## Valores FX (definitivo)

Los numéricos viven en `presets/fx01Base.ts` (`fx01Defaults`), fusionados en `muladharaDefinitiveParameters`.

Presets **Calm / Awakening / Radiant** son variantes de laboratorio; **no** sustituyen el default sin decisión.

## Integración Camino

Usar `muladharaDefinitiveParameters` como baseline al extraer el núcleo (ver `INTEGRATION.md`). No copiar la galería ni el inspector.

---

## CHAKRA-02 Svadhisthana

**Decisión 2026-12-13:** mismo stack FX-01–03 que Muladhara; paleta sacral y perfil de encuadre en `fx/chakraArtworkLayout.ts`.

| Qué | Ruta |
|-----|------|
| Parámetros | `presets/svadhisthanaDefinitive.ts` |
| Preset | `CHAKRA-02 — definitivo` |
| Keyed Skia | `assets/chakra-yantras/final/svadhisthana-keyed.png` |
| Perfil layout | `getChakraEnergyLayoutProfile('svadhisthana')` — 6 destellos en pétalos |

Valores numéricos FX: `fx01Defaults` (compartidos). Variantes Calm / Awakening / Radiant en presets `svadhisthana-fx-*`.