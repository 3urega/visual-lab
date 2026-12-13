# GVD — esquema SVG Muladhara

Fuente geométrica de verdad para CHAKRA-01 (fase Generative Vector Design). Previsualización con `react-native-svg`; producción futura en Skia nativo **sin alterar** la geometría aprobada.

## viewBox

`0 0 512 512` — centro lógico `(256, 256)`. Mantener `viewBox` en Android (no eliminar en optimizaciones).

## Capas (ids)

| id | Elemento | Notas |
|----|-----------|--------|
| `petal-master` | Un `<path>` en dirección +X | Réplicas con `transform="rotate(90\|180\|270 256 256)"` sobre el **mismo** `d` |
| `disk` | `<circle>` | Disco central dominante |
| `ring-outer` | `<circle>` | Anillo exterior |
| `ring-inner` | `<circle>` | Anillo interior |
| `square` | `<path>` o `<rect>` | Cuadrado axis-aligned |
| `triangle` | `<path>` | Triángulo invertido (vértice abajo) |
| `bindu` | `<circle>` | Centro geométrico |

## Permitido

- `stroke` / `fill` **sólidos**
- `g` + `transform` (rotate, translate, scale)
- `path`, `circle`, `rect`

## Evitar (dificultan traducción Skia fiel)

- `<image>`, `<filter>`, `<mask>`, gradientes, `foreignObject`, texto como geometría del símbolo

## Archivos

- `variants/variant-a.svg` — orgánico / elegante (GVD1, no tocar)
- `variants/variant-b.svg` — ornamental / voluminoso (GVD1, no tocar)
- `variants/variant-c.svg` — más cercano a referencia (GVD1 base)
- `variants/variant-c1.svg` — C anchos y suaves (GVD2)
- `variants/variant-c2.svg` — C largos y puntiagudos (GVD2)
- `variants/variant-c3.svg` — C integración disco (GVD2)
- `selected.svg` — vacío hasta decisión humana

## Import en el lab

Metro + `react-native-svg-transformer`: `import VariantA from './variants/variant-a.svg'`.