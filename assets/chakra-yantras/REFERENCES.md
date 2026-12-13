# Chakra Yantras — referencias de diseño

Imágenes en repo para **dirección y comparación externa**. No forman parte del frame del experimento salvo el preset explícito `compare-lineup` (lineup de siete).

## muladhara-target-reference.png

| Campo | Valor |
|--------|--------|
| Ruta | `assets/chakra-yantras/references/muladhara-target-reference.png` |
| Propósito | Objetivo visual principal — yantra **Muladhara** (4 pétalos, cuadrado, triángulo, halo rojo/dorado) |
| Origen | Material aportado por el equipo (captura / arte de referencia del proyecto) |
| Uso en lab | **Solo documentación y comparación fuera del visor** (p. ej. junto a `screenshots/CHAKRA-01-G1.png`). No `require()` en el bundle del experimento. |

## seven-chakras-lineup-reference.png

| Campo | Valor |
|--------|--------|
| Ruta | `assets/chakra-yantras/references/seven-chakras-lineup-reference.png` |
| Propósito | Línea de los siete chakras — paleta, bloom y acabado global para fases posteriores |
| Origen | Material aportado por el equipo |
| Uso en lab | Overlay **solo** con preset `Compare seven lineup` (`geometryOnly: false`); composición explícita |

## Sistema de producción (siete chakras)

| Documento | Contenido |
|-----------|-----------|
| [`CHAKRA-ART-DIRECTION.md`](./CHAKRA-ART-DIRECTION.md) | Estética común y criterios |
| [`CHAKRA-ASSET-MATRIX.md`](./CHAKRA-ASSET-MATRIX.md) | Identidad por programa |
| [`CHAKRA-PROMPT-TEMPLATE.md`](./CHAKRA-PROMPT-TEMPLATE.md) | Plantilla A/B/C |
| [`CHAKRA-PRODUCTION-PROMPTS.md`](./CHAKRA-PRODUCTION-PROMPTS.md) | Seis prompts listos (sin generar) |
| [`CHAKRA-ASSET-SPEC.md`](./CHAKRA-ASSET-SPEC.md) | PNG, resolución, nombres |
| [`final/`](./final/) | Entregables aprobados |

## concepts/ (ILD)

| Campo | Valor |
|--------|--------|
| Ruta | `assets/chakra-yantras/concepts/` |
| Propósito | Propuestas artísticas Muladhara (A/B/C): **aislado** + **acabado ambiental** |
| Uso en lab | Visor con presets **ILD** (`require` vía `conceptAssets.ts`). No usar `ambient` como geometría fuente. |
| Documentación | [`concepts/README.md`](./concepts/README.md), [`CONCEPT-PROMPTS.md`](./concepts/CONCEPT-PROMPTS.md) |

## Referencia estética externa

- [Drops of Jupiter — Root Chakra Collection](https://dropsofjupiter.ca/collections/root-chakra-collection) — referencia de tono y materialidad (no es asset del bundle).

## Licencia

**Pendiente de confirmar** antes de publicar en Camino o en `packages/visual-assets`. Uso restringido a desarrollo interno del monorepo hasta entonces.

## Integración futura

Tras validar Muladhara en Android, los exports listos para producto vivirán aquí o en `camino/packages/visual-assets/chakras/` según [`INTEGRATION.md`](../../src/experiments/sacred-geometry/chakra-yantras/INTEGRATION.md).