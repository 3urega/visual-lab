# CHAKRA-01 Muladhara — look definitivo (lab)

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
- `rendering/MuladharaEnergyScene.tsx`
- FX: iluminación + plasma (evaporación constante) + partículas — ver `FX-01.md`, `FX-02.md`, `FX-03.md`

## Valores FX (definitivo)

Los numéricos viven en `presets/fx01Base.ts` (`fx01Defaults`), fusionados en `muladharaDefinitiveParameters`.

Presets **Calm / Awakening / Radiant** son variantes de laboratorio; **no** sustituyen el default sin decisión.

## Integración Camino

Usar `muladharaDefinitiveParameters` como baseline al extraer el núcleo (ver `INTEGRATION.md`). No copiar la galería ni el inspector.