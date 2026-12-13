# Brief de diseño — Muladhara

## Identidad del símbolo

Yantra **Muladhara** (chakra raíz): estructura clara y simétrica, sensación de **peso luminoso** en rojos profundos y **ornamentación dorada**, con halo que sugiere energía contenida.

Elementos obligatorios en la composición:

1. **Cuatro pétalos** cardinales alrededor del centro
2. **Cuadrado** alineado al centro
3. **Triángulo** interior (vértice hacia abajo, convención del yantra raíz)
4. **Círculos / anillos** que enmarcan el núcleo
5. **Bindu** (punto central) legible sin competir con el triángulo

## Referencias en el repo

Documentación de assets: [`assets/chakra-yantras/REFERENCES.md`](../../../../assets/chakra-yantras/REFERENCES.md)

| Asset | Uso |
|--------|-----|
| `references/muladhara-target-reference.png` | Objetivo principal — comparar **fuera del visor** con capturas en `screenshots/` |
| `references/seven-chakras-lineup-reference.png` | Paleta global; overlay en escena **solo** preset `compare-lineup` (composición explícita) |

Durante ILD el visor muestra los **conceptos artísticos** (preset ILD) o, en modo archivo, salida procedural/SVG sin usar el PNG objetivo en escena.

## Dirección artística ILD (2026-12-13)

Referencia: `muladhara-target-reference.png`. Buscar ilustración digital de alta calidad, no diagrama vectorial básico.

| Concepto | Intención |
|--------|-----------|
| **A** | Loto orgánico — pétalos voluminosos, naturales, suaves |
| **B** | Yantra ornamental — geometría sagrada integrada con ornamentación interior |
| **C** | Loto ceremonial — **dirección elegida (ILD1)**; ver refinamientos en `concepts/ART-DIRECTION.md` |

Materialidad: rojo profundo, carmesí, escarlata; acentos naranja y oro; sensación ceremonial y cinematográfica.

**No** perseguir obligatoriamente SVG único: composición híbrida (raster + vector + Skia) es válida tras aprobación del concepto.

## Referencia estética externa

[Drops of Jupiter — Root Chakra Collection](https://dropsofjupiter.ca/collections/root-chakra-collection) — tono y materialidad (no es asset del bundle).

## Dirección por fase (resumen)

| Fase | Criterio |
|------|-----------|
| Geometría | Silueta y proporciones reconocibles vs `muladhara-target-reference.png`; equilibrio de masas |
| Material | Rojos calientes / granate + dorados; trazos con jerarquía clara |
| Iluminación | Halo radial, bloom suave, profundidad sin aplastar el dibujo |
| Movimiento | Respiración lenta; evitar “icono GIF” |
| Integración | Rendimiento estable en Android físico |

## Restricciones técnicas (lab)

- Skia + Reanimated; sin `fetch` de assets en runtime
- Referencias vía `require()` local
- Animación con shared values / uniforms (no `setState` por frame)