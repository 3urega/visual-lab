# Visual Lab Workshop

Protocolo de trabajo para que cada experimento evolucione por fases hasta convertirse en componente real de Camino, con **memoria persistente** entre sesiones.

## Las cuatro piezas

| Pieza | Función |
|--------|---------|
| **Dirección** | Qué queremos conseguir, aspecto buscado y restricciones |
| **Construcción incremental** | Iteraciones pequeñas con objetivo visual y técnico concreto |
| **Evaluación y decisiones** | Comparar con referencias, aceptar o descartar y registrar por qué |
| **Memoria** | Estado actual, decisiones, pendientes y siguiente paso |

## Punto de entrada

Al abrir sesión de trabajo en un experimento activo, leer en este orden:

1. [`docs/workshop/STATE.md`](docs/workshop/STATE.md) — situación global del taller
2. `src/experiments/.../<id>/TODO.md` — siguiente acción concreta
3. Si toca implementar: la ficha en `ITERATIONS.md`

Al cerrar una sesión que haya tocado el experimento, actualizar `STATE.md`, `ITERATIONS.md`, `DECISIONS.md` y `TODO.md`.

## Fases de un yantra (puerta obligatoria)

No se avanza de fase hasta **aceptar** la anterior. Si una fase posterior obliga a cambiar la base, se vuelve atrás y se registra en `DECISIONS.md`.

| Fase | Objetivo |
|------|-----------|
| **1. Geometría** | Forma equilibrada: pétalos, cuadrado, triángulo, círculos, bindu |
| **2. Material y color** | Rojos, dorados, gradientes y trazos con identidad propia |
| **3. Iluminación** | Glow, bloom, halos y luz radial; profundidad |
| **4. Movimiento** | Pulsación, respiración, partículas; organismo energético |
| **5. Integración** | Android físico, rendimiento, componente reutilizable para Camino |

## Ficha de iteración

Cada entrada en `ITERATIONS.md` debe incluir:

- **Qué queremos conseguir**
- **Qué vamos a modificar**
- **Qué no debemos tocar**
- **Resultado esperado**
- **Captura** (ruta en `assets/<experiment>/screenshots/`)
- **Evaluación**
- **Decisión:** aceptar | revisar | descartar

Convención de capturas: `<CODIGO>-<ID>.png` (ej. `CHAKRA-01-G1.png`).

## Image-led Design Pipeline (ILD)

Cuando la calidad buscada es de **ilustración ornamental** y la geometría paramétrica o SVG elemental no alcanza el objetivo artístico:

| Etapa | Qué | Puerta |
|-------|-----|--------|
| **1. Concepto artístico** | Generación o encargo de ilustraciones (IA externa o integrada); tres direcciones compositivas distintas | Referencia objetivo **fuera** del render |
| **2. Selección** | Usuario elige concepto aislado (`isolated`) como fuente prioritaria | **Aprobación humana obligatoria** |
| **3. Preparación** | Vectorización, segmentación, raster HD o **híbrido** (lo que conserve calidad y rendimiento) | No forzar todo a SVG |
| **4. Integración** | `react-native-svg` / assets raster / Skia (luz, partículas, animación con Reanimated) | Tras etapa 2 |

Recursos típicos en `assets/<experiment>/concepts/`:

- **Símbolo aislado** — transparente o fondo eliminable; sin texto ni perspectiva.
- **Referencia de acabado** (`ambient`) — atmósfera cinematográfica; **no** es geometría fuente.

El lab expone comparativas (presets ILD), escalas de preview y conserva versiones descartadas. **No** vectorizar ni traducir a Skia definitivo hasta aprobación.

## Generative Vector Design (dentro de Geometría)

Ciclo para yantras complejos cuando el sculpt procedural **sí** basta o cuando ya existe una silueta aprobada por otro medio:

**Nota CHAKRA-01:** G0–GVD2 quedan como archivo técnico; la creación artística del loto pasó a ILD (2026-12-13).

1. **Diseño:** la IA escribe archivos `.svg` con capas nombradas ([`GVD-SCHEMA.md`](src/experiments/sacred-geometry/chakra-yantras/geometry/muladhara/GVD-SCHEMA.md)).

1. **Diseño:** la IA escribe archivos `.svg` con capas nombradas ([`GVD-SCHEMA.md`](src/experiments/sacred-geometry/chakra-yantras/geometry/muladhara/GVD-SCHEMA.md)).
2. **Previsualización:** `react-native-svg` en el lab (no sustituye Skia en producto).
3. **Evaluación:** comparar variantes y la referencia **fuera** del visor; criterio = calidad visual.
4. **Refinar** curvas en los `.svg` hasta propuesta digna de aprobación humana.
5. **Implementación (iteración posterior):** traducir `selected.svg` a paths Skia **sin alterar** la geometría aprobada.
6. **Acabado:** iluminación y animación solo tras cerrar Geometría.

## Referencias fuera del render

Las imágenes en `assets/<experiment>/references/` orientan al equipo y a la evaluación. **No** forman parte del frame del experimento en el visor, salvo un preset o parámetro **explícito** de composición imagen + geometría (p. ej. prueba de paleta global).

- La comparación con el objetivo de diseño se hace **fuera** de la escena (visor de archivos, Figma, etc.).
- Las capturas de iteración deben mostrar **solo** la salida procedural/vectorial del experimento.

## Papeles en el equipo

- **Dirección artística / criterio visual:** brief y revisión de resultados (humano u otro asistente). Entrega iteraciones con criterios de aceptación.
- **Cursor (implementación):** ejecuta la ficha acordada, no rediseña el símbolo por iniciativa propia; valida con `typecheck` y, cuando corresponda, `npm run android`; actualiza la memoria al terminar.

## Dónde vive la memoria por experimento

Junto al código en `src/experiments/<familia>/<id>/`:

| Archivo | Responsabilidad |
|---------|-----------------|
| `EXPERIMENT.md` | Objetivo y alcance |
| `DESIGN-BRIEF.md` | Dirección artística |
| `ITERATIONS.md` | Historial de iteraciones |
| `DECISIONS.md` | Decisiones aceptadas y descartadas |
| `TODO.md` | Estado actual y siguiente acción |

Referencias de diseño y capturas: `assets/<slug>/` (ver `REFERENCES.md` del asset). La guía de copia a producto sigue siendo `INTEGRATION.md`.

## Regla Android First

Las decisiones de portabilidad siguen [`docs/PORTABILITY-POLICY.md`](docs/PORTABILITY-POLICY.md). La fase **Integración** incluye validación documentada en `INTEGRATION.md`.

## Futuro (no implementado aquí)

Este protocolo puede reutilizarse en otros proyectos de experimentación visual; no requiere un agente ni framework aparte del repo y las reglas de Cursor.