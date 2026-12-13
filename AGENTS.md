# Visual Lab — agentes

## Android First (obligatorio)

Antes de experimentos nuevos o librerías:

1. Leer [`docs/PORTABILITY-POLICY.md`](docs/PORTABILITY-POLICY.md)
2. Clasificar en `meta.ts`: `portability`, `primaryStack`
3. Mantener [`docs/PORTABILITY-REGISTER.md`](docs/PORTABILITY-REGISTER.md)
4. Añadir `INTEGRATION.md` en la carpeta del experimento

Web (`npm run web`) es desarrollo; **no** sustituye `npm run android` en dispositivo real.

## Extracción a Camino

[`docs/INTEGRATING-INTO-CAMINO.md`](docs/INTEGRATING-INTO-CAMINO.md) — copiar núcleo del experimento, no la galería ni el inspector.

Funcionar en Visual Lab **no garantiza** Camino: reconciliar `package.json` con `camino/apps/mobile`.

## Comandos

```bash
npm install
npm run typecheck
npm run android   # validación portable
npm run web       # iteración rápida
```

## Workshop (experimentos en evolución)

[`WORKSHOP.md`](WORKSHOP.md) · estado actual [`docs/workshop/STATE.md`](docs/workshop/STATE.md)

Iteraciones, brief y decisiones viven en `src/experiments/<familia>/<id>/` (`EXPERIMENT.md`, `DESIGN-BRIEF.md`, `ITERATIONS.md`, `DECISIONS.md`, `TODO.md`). Al cerrar sesión, actualizar memoria; no avanzar de fase sin aceptar la anterior.

## Añadir experimento

[`docs/ADDING_AN_EXPERIMENT.md`](docs/ADDING_AN_EXPERIMENT.md)

## Stack alineado (referencia)

Expo ~58, RN 0.88, Skia 2.14, Reanimated 4.7 — ver [`README.md`](README.md).

---

Below: Expo SDK generic notes (from template).

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md