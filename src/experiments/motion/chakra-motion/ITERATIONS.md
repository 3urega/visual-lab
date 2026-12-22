# Iteraciones — Chakra Motion

## CMS-B1 — Runtime y escena sonda

| Campo | Valor |
|--------|--------|
| **Qué queremos** | Andamiaje `chakra-motion/`, runtime §5 operativo, escena mínima en galería |
| **Modificar** | `runtime/*`, perfiles, `RuntimeProbeScene`, `chakra-motion-runtime` en catálogo |
| **No tocar** | Presets definitivos yantra, shaders FX existentes, Camino |
| **Esperado** | Pausa/reanudar exacta; `speed` sin salto; secuencia con reinicio/omitir |
| **Captura** | `assets/chakra-motion/screenshots/CMS-B1-runtime.png` — pendiente |
| **Evaluación** | — |
| **Decisión** | **revisar** |

### Cómo probar (manual)

1. Abrir **Chakra Motion — runtime** en la galería (familia Movimiento).
2. Dejar correr; pausar 10 s; reanudar — el punto en órbita y el arco no deben saltar.
3. Subir/bajar **Velocidad reloj** — tiempo acumulado continúa sin discontinuidad.
4. **Reiniciar** / **Omitir** — `onComplete` una vez por ciclo (ver HUD).
5. **Movimiento reducido → Forzar ON** — progreso a 1 y razón `reduced-motion`.