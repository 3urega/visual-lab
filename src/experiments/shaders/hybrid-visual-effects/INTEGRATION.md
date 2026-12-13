# Integración en Camino — Hybrid Visual Effects

## Portabilidad

**Adaptable** — tres shaders + texturas; elegir un modo (`hybrid` o `procedural`) para producto, no los tres en app.

## Dependencias

Skia, Reanimated, gesture-handler; assets PNG locales.

## Archivos

- Carpeta completa excepto `parameterDefinitions` / galería si se simplifica API a un solo `renderMode` fijo.
- Copiar `assets/hybrid-visual-effects/*.png` + `TEXTURES.md`.

## Props sugeridas

| Prop | Tipo |
|------|------|
| `renderMode` | `'procedural' \| 'textured' \| 'hybrid'` (o fijar en producto) |
| `preset` | nebula / aurora / solar / ethereal |
| `energyIntensity`, `glow`, … | mismos que `types.ts` |

## Android

Validar carga `useImage(require(...))` y dos `ImageShader` hijos en físico.

## Riesgos

Triple compilación SkSL; tamaño bundle por texturas ~1.5 MB.