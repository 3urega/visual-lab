# Chakra Motion System — experimento lab

| Campo | Valor |
|--------|--------|
| **Id galería** | `chakra-motion-runtime` |
| **Spec** | [`docs/CHAKRA-MOTION-SYSTEM-01.md`](../../../../docs/CHAKRA-MOTION-SYSTEM-01.md) |
| **Fase CMS** | B1 — runtime + escena sonda |

## Objetivo

Validar **un único reloj** (`useSceneClock`), secuencia (`useSequence`), perfiles stub y acoplamiento yantra aislado en `adapters/yantraFx.ts` antes de primitives y las tres escenas narrativas.

## No es todavía

- Portal / apertura / integración (CMS-C*)
- Primitives de partículas, bloom horneado, etc. (CMS-B2–B5)
- Demos registradas por escena (vienen con C1–C3)

## Referencia técnica

Runtime §5 de la spec. El experimento de galería muestra `RuntimeProbeScene` (órbita + arco de progreso + pulso del perfil).