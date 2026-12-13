# Informe — Puerta de validación Fase A

Completar tras probar en **Android físico**.

## Entorno

| Campo | Valor |
|-------|-------|
| Fecha | 2025-12-10 |
| Máquina de build | Windows (agente Cursor) |
| `expo` | ~58.1.2 (`package-lock` generado en scaffold) |
| Dispositivo Android (modelo) | **No conectado en entorno del agente** |
| Versión Android | — |

## Checklist puerta A

- [ ] **A1** — Dev build instala y arranca sin crash nativo (Skia + Reanimated)
- [ ] **A2** — Foundation Pulse anima de forma estable ≥ 30 s
- [ ] **A3** — HUD muestra intervalo JS (avg / p95) sin etiquetar como “Skia FPS”
- [ ] **A4** — Navegación galería → detalle → atrás
- [x] **A5** — `npm run typecheck` y `npx expo install --check` OK (`expo-doctor` 20/20)

## Métricas observadas (detalle del experimento)

| Métrica | Valor aproximado |
|---------|------------------|
| Frame interval (JS) avg | |
| Frame interval p95 | |
| Derived FPS (JS loop) | |
| Slow frames (>20 ms) | |

## Notas

- Bloqueadores:
- Capturas / enlaces:
- Decisión: ¿Continuar con Fase B?

## CI / agente

- `expo prebuild` completó y generó `android/` correctamente.
- `npm run android` falló: *No Android connected device found*; `adb` no está en PATH del agente y no hay emulador arrancable (`emulator ENOENT`).
- **Acción en tu máquina:** conectar el dispositivo físico, USB debugging, `npm run android` desde `visual-lab/`, completar A1–A4 y marcar este informe.