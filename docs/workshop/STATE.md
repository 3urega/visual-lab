# Estado del Workshop

Última actualización: 2026-12-22

| Campo | Valor |
|--------|--------|
| **Experimento activo (lab)** | **CMS-01** — `chakra-motion-runtime` + `chakra-yantras` |
| **Fase** | CMS-B1 implementado (revisar) · CMS-B0 Android pendiente |
| **Última decisión** | B1 runtime + escena sonda en galería familia Movimiento |

## Cerrado

- CHAKRA-01 Muladhara — `muladharaDefinitiveParameters`
- CHAKRA-02 Svadhisthana — `svadhisthanaDefinitiveParameters`

## Código compartido (todos los chakras FX)

- `fx/chakraEnergyLighting.ts` — brillo bindu y aura (`'worklet'` desde CMS-B0)
- `rendering/ChakraEnergyScene.tsx`
- Shaders plasma/partículas con `primaryColor` / `goldColor`

## CMS-01 Chakra Motion System

- Spec aprobada: [`docs/CHAKRA-MOTION-SYSTEM-01.md`](../CHAKRA-MOTION-SYSTEM-01.md)
- **CMS-B0:** implementado en repo; iteración **revisar** hasta Android (ver `ITERATIONS.md` CMS-B0)
- **CMS-B1:** `src/experiments/motion/chakra-motion/` + galería `chakra-motion-runtime` (iteración **revisar**)

## Siguiente acción (una)

Probar **Chakra Motion — runtime** (`npm run web` o Android): pausa 10 s, cambio de `speed`, Reiniciar/Omitir → captura `CMS-B1-runtime.png` y anotar en `chakra-motion/ITERATIONS.md`. En paralelo: cerrar CMS-B0 en físico si aún no está.