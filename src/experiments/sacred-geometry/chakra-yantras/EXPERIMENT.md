# CHAKRA-01 — Chakra Yantras (Muladhara primero)

## Objetivo

Desarrollar yantras de chakra con acabado luminoso y vivo, listos para integrarse en **Camino de Conciencia** como componentes Skia + Reanimated, empezando por **Muladhara** (raíz).

## Alcance

- Un experimento en Visual Lab (`chakra-yantras`) con arquitectura `geometry` / `rendering` / `effects` / `presets`
- Muladhara completo (concepto artístico → preparación de assets → integración) antes de abrir el siguiente chakra
- **Image-led Design Pipeline** (ILD) como método vigente para la ilustración del loto; G0/GVD como archivo técnico
- Overlay de referencia y capturas solo para desarrollo en el lab

## Pipeline vigente (Muladhara)

1. **ILD — concepto:** comparar `assets/chakra-yantras/concepts/` (A/B/C, aislado prioritario).
2. **Selección humana** — puerta antes de vectorizar o Skia definitivo.
3. **Preparación:** SVG, raster HD o híbrido según resultado y rendimiento.
4. **FX definitivo (lab):** `energy-fx` + `muladharaDefinitiveParameters` — ver [`DEFINITIVE-FX.md`](./DEFINITIVE-FX.md).
5. **Integración Camino:** extraer núcleo FX; geometría ILD/GVD no es fuente de producto.

## Fuera de alcance (ahora)

- Copiar el experimento a `camino/apps/mobile`
- Los seis chakras restantes (fases posteriores al cierre de Muladhara)
- Distribución pública de PNG de referencia hasta confirmar licencia

## Código principal

| Área | Ruta |
|------|------|
| Conceptos ILD | `conceptAssets.ts`, `rendering/MuladharaArt*.tsx`, `assets/chakra-yantras/concepts/` |
| Layout (archivo) | `geometry/muladharaLayout.ts` |
| Escena procedural | `rendering/MuladharaScene.tsx` |
| Efectos | `effects/glowLayers.ts` |
| Animación | `hooks/useChakraYantraAnimation.ts` |
| Referencias bundle | `referenceAssets.ts` → `assets/chakra-yantras/` |

## Enlaces

- Brief: [`DESIGN-BRIEF.md`](./DESIGN-BRIEF.md)
- Iteraciones: [`ITERATIONS.md`](./ITERATIONS.md)
- Estado global: [`docs/workshop/STATE.md`](../../../../docs/workshop/STATE.md)
- Protocolo: [`WORKSHOP.md`](../../../../WORKSHOP.md)