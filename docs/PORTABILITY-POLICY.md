# Política de portabilidad — Visual Lab

Visual Lab es un **entorno de preproducción visual** para Camino de Conciencia. No es un showroom web independiente: lo que se aprueba aquí debe poder, en principio, vivir en **React Native + Android** (y luego en `apps/mobile`).

> **Precisión:** que un experimento funcione en el APK de Visual Lab **no garantiza** el mismo comportamiento en Camino. Hay que **reconciliar versiones** (Expo, Skia, Reanimated, worklets) y volver a validar en el monorepo destino.

## Regla fundamental: Android First

1. Diseñar y probar pensando en **dispositivo Android real** (no solo navegador).
2. Web sirve para iteración rápida; **no sustituye** la puerta de validación Android.
3. Evitar APIs o patrones que solo existan en CanvasKit/web sin equivalente nativo documentado.

## Tres niveles de portabilidad

| Estado | Significado | Integración en Camino |
|--------|-------------|------------------------|
| **Portable** | RN + dependencias soportadas en Android; núcleo visual extraíble sin reescritura conceptual. | Copiar módulo + assets + alinear deps; prueba en `apps/mobile`. |
| **Adaptable** | La idea y gran parte del código sirven; hace falta ajuste (rendimiento, gestos, imágenes web, tamaño de shader, etc.). | Planificar spike de adaptación antes de producto. |
| **Solo laboratorio** | Exploración visual no asumida en Android (p. ej. APIs solo browser, Pixi, DOM). | No integrar; solo aprendizaje / referencia artística. |

El registro vivo por experimento está en [`PORTABILITY-REGISTER.md`](./PORTABILITY-REGISTER.md).

## Qué es portable (tres situaciones)

| Tipo | Ejemplo | Acción en Camino |
|------|---------|------------------|
| **Código React Native** | Componente Skia, hooks Reanimated, SkSL en string | Copiar carpeta del experimento (núcleo), registrar deps |
| **Assets exportados** | PNG, `.riv`, Lottie JSON, audio | Copiar con licencia + `TEXTURES.md` / atribución |
| **Solo navegador** | Pixi en canvas, APIs sin RN | No trasladar; buscar alternativa nativa |

## Tecnologías y estrategia

| Tecnología | ¿Android RN / Expo? | Estrategia en el lab |
|------------|---------------------|----------------------|
| Skia (`@shopify/react-native-skia`) | Sí (dev client / prebuild) | Código + SkSL; validar compilación en físico |
| Reanimated | Sí | Mismo patrón worklets; evitar `setState` por frame |
| Rive | Sí (runtime Nitro — verificar versión en destino) | `.riv` + wrapper; spike de compatibilidad Camino |
| Lottie | Sí | JSON + `lottie-react-native` |
| Three.js / R3F | Con adaptación (Expo GL, etc.) | Solo tras spike; clasificar **Adaptable** hasta validar |
| PixiJS | No asumir | **Solo laboratorio** o investigar Skia equivalente |
| VisionCamera | Sí | Integración nativa aparte |

## Separación: galería vs componente integrable

Lo que **no** debe exportarse a Camino tal cual:

- Galería Expo Router (`app/`, `ExperimentCard`, rutas).
- Inspector, presets de laboratorio, HUD de diagnóstico (opcional en producto).

Lo que **sí** debe poder extraerse:

```
src/experiments/<nombre>/
  Component.tsx          # o renombrar a <Nombre>.tsx al extraer
  types.ts               # props públicas del componente
  shaders/ | layers/
  hooks/
  utils/
  assets/ | textureAssets + require()
  INTEGRATION.md         # instrucciones Camino (plantilla)
```

API objetivo en producto (ejemplo):

```tsx
<EnergyOrb preset="nebula" intensity={0.8} animated width={w} height={h} />
```

Props: dimensiones, preset o parámetros, `animated` / `paused`, sin acoplar al inspector del lab.

## Requisitos por experimento (checklist)

Antes de marcar **Portable**, documentar en `INTEGRATION.md` del experimento:

- [ ] Ejecutado en **Android físico** (modelo + OS anotados).
- [ ] Núcleo visual **sin import** de `@/components/ExperimentInspector` ni rutas.
- [ ] Dependencias listadas (y comparadas con [`apps/mobile/package.json`](../../camino/apps/mobile/package.json) en Camino).
- [ ] Assets locales con licencia ([`TEXTURES.md`](../assets/) o equivalente).
- [ ] Parámetros configurables vía **props** (el inspector del lab solo refleja el mismo contrato).
- [ ] Rendimiento: notas con HUD JS + observación cualitativa en Android (térmica, FPS percibido).
- [ ] Pasos de integración en Camino (deps, alias, pantalla de prueba).

## Alineación de versiones (Visual Lab ↔ Camino)

Mantener tabla en [`README.md`](../README.md). Al integrar:

```bash
# En apps/mobile (Camino), alinear con el lab:
npx expo install @shopify/react-native-skia react-native-reanimated react-native-worklets
```

Comprobar que Skia/Reanimated coinciden con Visual Lab antes de copiar shaders.

## Flujo recomendado

```mermaid
flowchart LR
  idea[Idea visual]
  lab[Visual Lab experimento]
  android[Validacion Android]
  classify[Clasificar portabilidad]
  extract[INTEGRATION.md + modulo]
  camino[Spike en apps/mobile]
  idea --> lab --> android --> classify --> extract --> camino
```

## Nuevos experimentos

Leer [`ADDING_AN_EXPERIMENT.md`](./ADDING_AN_EXPERIMENT.md): incluye esta política y la plantilla `INTEGRATION.md`.