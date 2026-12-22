# Informe — Puerta de validación Fase A

Completar tras probar en **Android físico**.

## Entorno

| Campo | Valor |
|-------|-------|
| Fecha | 2026-12-22 (actualizado CMS-B0) |
| Máquina de build | Windows — `JAVA_HOME` Android Studio JBR 17 |
| `expo` | ~58.1.2 (`package-lock` generado en scaffold) |
| Dispositivo Android (modelo) | **No conectado en entorno del agente** |
| Versión Android | — |

## Checklist puerta A

- [ ] **A1** — Dev build instala y arranca sin crash nativo (Skia + Reanimated)
- [ ] **A2** — Foundation Pulse anima de forma estable ≥ 30 s
- [ ] **A3** — HUD muestra intervalo JS + UI thread (avg / p95); hint “no Skia FPS” (implementado CMS-B0, validar en físico)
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

## CI / agente (2026-12-22 — CMS-B0)

- `npm run typecheck` OK tras CMS-B0.
- `expo run:android --variant release` — sin dispositivo ni emulador (`adb devices` vacío).
- `android/gradlew assembleRelease` — compilación nativa avanzó; falló en CMake/Ninja por **ruta > 260 caracteres** (caché Gradle bajo `%TEMP%\cursor-sandbox-cache\…`). En build local, usar `GRADLE_USER_HOME` corto o habilitar rutas largas en Windows.
- **Acción:** conectar móvil, `adb devices`, `npm run android` desde `visual-lab/`, completar A1–A4, baseline chakra-yantras (CMS-B0).