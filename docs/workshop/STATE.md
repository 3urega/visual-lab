# Estado del Workshop

Última actualización: 2026-12-22

| Campo | Valor |
|--------|--------|
| **Experimento activo (lab)** | `chakra-yantras` + inicio **CMS-01** |
| **Fase** | CMS-B0 código cerrado · **puerta Android pendiente** |
| **Última decisión** | CMS-B0 worklets + HUD (revisar hasta físico) |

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
- **Siguiente tras aceptar B0:** `CMS-B1` (andamiaje `chakra-motion/` + reloj de escena)

## Siguiente acción (una)

Conectar Android físico → `npm run android` (o build release) → presets definitivo Muladhara/Svadhisthana 60 s + capturas `CMS-B0-*` → marcar CMS-B0 **aceptar** y abrir CMS-B1.