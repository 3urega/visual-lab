# Visual Lab

Laboratorio de **preproducción visual** para Camino de Conciencia: **Expo**, **React Native Skia** y **Reanimated**, con regla **Android First**. Proyecto hermano del monorepo; no incluye lógica de producto ni backend.

**Política de portabilidad:** [`docs/PORTABILITY-POLICY.md`](docs/PORTABILITY-POLICY.md) · Registro: [`docs/PORTABILITY-REGISTER.md`](docs/PORTABILITY-REGISTER.md) · Integración en Camino: [`docs/INTEGRATING-INTO-CAMINO.md`](docs/INTEGRATING-INTO-CAMINO.md)

**Taller de experimentos:** [`WORKSHOP.md`](WORKSHOP.md) · estado: [`docs/workshop/STATE.md`](docs/workshop/STATE.md)

## Estado: Fase A (MVP 0.1)

- Repositorio y scaffold con **development build**
- Contrato `VisualExperiment`, registry, tema “observatorio”
- Galería mínima + visor full-bleed
- Experimento stub **Foundation Pulse** (Skia + Reanimated)
- **Performance HUD** con métricas del loop JS (no FPS de render Skia)

Las fases B (inspector, presets) y C (tres experimentos) están **pendientes** de la puerta de validación A.

## Requisitos

- Node 20+
- Android Studio / SDK para builds locales
- Dispositivo Android con depuración USB (recomendado para Fase A)

## Versiones (alineación Camino `apps/mobile`)

| Paquete | Versión |
|---------|---------|
| expo | ~58.1.2 |
| react-native | 0.88.2 |
| react | 19.3.0 |
| @shopify/react-native-skia | 2.14.0 |
| react-native-reanimated | 4.7.1 |
| react-native-worklets | 0.13.0 |
| expo-dev-client | ~58.0.22 |

Instalar o corregir dependencias:

```bash
npx expo install --check
```

## Arranque local

### Opción 1 — Navegador (rápida, sin Android Studio)

Recomendada para ver **galería, rutas y Skia/Reanimated** en el PC:

```bash
cd visual-lab
npm install
npm run web
```

Abre la URL que muestra Metro (por defecto `http://localhost:8081`). En web se carga **CanvasKit** vía `WithSkiaWeb` (`app/_layout.web.tsx`). El binario debe estar en `public/canvaskit.wasm` (generar con `npx setup-skia-web` tras `npm install`; requiere `expo.web.bundler: "metro"` en `app.json`). La primera vez puede tardar unos segundos en “Cargando motor gráfico…”.

**Nota:** el HUD de métricas en web refleja el loop JS del navegador; la **puerta A** del plan sigue pidiendo validación en **Android físico** para rendimiento real.

### Opción 2 — Teléfono Android (Expo Go o dev client)

```bash
npm start
```

- **Expo Go** (SDK 58 incluye Skia): escanea el QR con la app Expo Go en el mismo Wi‑Fi.
- **Dev client** (objetivo del proyecto): primero una vez `npm run android` con el móvil conectado por USB (o emulador); luego `npm run dev` para iterar con hot reload.

### Opción 3 — Emulador Android

Android Studio instalado → AVD creado → `npm run android`.

```bash
npm install
npm run android
```

La primera ejecución genera `android/` (Expo prebuild) y compila el cliente de desarrollo.

Tras el primer build nativo, Metro con dev client:

```bash
npm run dev
```

## Scripts

| Comando | Uso |
|---------|-----|
| `npm run android` | `expo run:android` — build + instalación en dispositivo/emulador |
| `npm run dev` | Metro con dev client (Android: escanea QR / USB; web: pulsa **`w`** en la terminal) |
| `npm run dev:web` | Igual que `dev` pero abre el navegador al arrancar |
| `npm run dev:clear` | `dev` con caché Metro limpia (tras cambios en `metro.config.js` o Skia web) |
| `npm run typecheck` | `tsc --noEmit` |

## Arquitectura (resumen)

- `app/` — Expo Router (galería, `experiment/[id]`)
- `src/core/` — contrato, registry, tipos de preset
- `src/experiments/` — experimentos autocontenidos
- `src/hooks/useFrameMetrics.ts` / `useUiFrameMetrics.ts` — métricas JS + UI (HUD; no GPU)

## Añadir un experimento

Ver [`docs/ADDING_AN_EXPERIMENT.md`](docs/ADDING_AN_EXPERIMENT.md): carpeta autocontenida, `meta.ts` con `portability`, `INTEGRATION.md`, registro en catálogo y validación Android.

## Rendimiento

El HUD muestra:

- **Frame interval (JS) avg / p95** — `requestAnimationFrame`
- **Derived FPS (JS loop)** — derivado, no GPU/Skia
- **Slow frames** — intervalos &gt; 20 ms

## Licencia

Uso interno Eurega / Camino de Conciencia.