# Integración en Camino — Chakra Yantras

**Memoria del lab (no copiar a Camino):** `EXPERIMENT.md`, `DESIGN-BRIEF.md`, `ITERATIONS.md`, `DECISIONS.md`, `TODO.md` en esta carpeta. Capturas en `assets/chakra-yantras/screenshots/`.

## Portabilidad

**Adaptable** hasta validar Muladhara en Android físico y congelar geometría/efectos.

## Dependencias npm (Camino)

- `@shopify/react-native-skia` @ 2.14.0 (alinear con Visual Lab)
- `react-native-reanimated` @ 4.7.1
- `react-native-svg` @ 15.16.0 — solo si se reutiliza preview GVD; **núcleo producto = Skia** tras GVD-Skia

## Archivos a copiar (tras fase Muladhara)

- `fx/chakraEnergyLighting.ts`, `fx/`, `rendering/ChakraEnergyScene.tsx`, hooks energía
- `presets/muladharaDefinitive.ts`, `fxAssets.ts`
- Archivo lab (no producto): `geometry/`, visor ILD/GVD, `effects/glowLayers.ts` procedural
- Excluir: parámetros de overlay de referencia si no aplican en producto

## Assets

- Referencias de diseño: [`assets/chakra-yantras/REFERENCES.md`](../../../../assets/chakra-yantras/REFERENCES.md)
- Exports futuros: `camino/packages/visual-assets/chakras/` (paquete aún no creado)

## Props sugeridas

| Prop | Tipo | Notas |
|------|------|-------|
| `chakraId` | `'muladhara' \| …` | Factory cuando existan los 7 |
| `preset` | string | Por defecto **`muladhara-definitive`** / `muladharaDefinitiveParameters` |
| `paused` | boolean | Respiración / pulsación |

## Android

- Dispositivo probado: pendiente
- Rendimiento: pendiente (blur + capas)
- Pasos: dev client con Skia en `apps/mobile`

## Riesgos / adaptaciones

- Overlay de referencia es solo laboratorio; no empaquetar en Camino.
- Licencia de PNG de referencia: confirmar antes de distribución pública.