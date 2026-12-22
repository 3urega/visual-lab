# De Visual Lab a Camino de Conciencia

## Qué copiar y qué no

| Incluir | Excluir |
|---------|---------|
| `src/experiments/<id>/` (Component, hooks, shaders, utils) | `app/`, galería, `ExperimentInspector` |
| Assets referenciados con `require()` | `parameterDefinitions` solo si no usas inspector en Camino |
| `INTEGRATION.md` del experimento | HUD `useFrameMetrics` (opcional en dev) |

## Pasos típicos (spike)

1. Leer `INTEGRATION.md` del experimento y [`PORTABILITY-REGISTER.md`](./PORTABILITY-REGISTER.md).
2. En `camino/apps/mobile`, alinear dependencias con Visual Lab (`npx expo install …`).
3. Copiar carpeta a algo como `apps/mobile/src/visuals/<nombre>/` (ruta a definir por el equipo).
4. Pantalla de prueba temporal en Expo Router.
5. `expo run:android` en dispositivo físico.
6. Comparar versiones nativas si algo falla (Skia compile, gestos, imágenes).

## Contrato de componente

El lab usa:

```tsx
<Component parameters={p} width={w} height={h} />
```

En Camino, preferir API explícita:

```tsx
<EnergyOrb width={w} height={h} preset="nebula" paused={false} />
```

Mapear presets del lab (`builtinPresets`) a objetos de props o a un `presetId` documentado.

## Skia en Camino

**`apps/mobile` ya incluye `@shopify/react-native-skia@2.14.0`** (alineado con Visual Lab). Existe un spike integrado en `visuals/chakra-energy/` (`ChakraEnergyVisual`), usado en Home y jornada. Sigue siendo obligatorio un **development build** (no asumir Expo Go para validación final).

Para experimentos nuevos del lab, alinear deps:

```bash
cd camino/apps/mobile
npx expo install @shopify/react-native-skia react-native-reanimated react-native-worklets
```

La copia en Camino puede **divergir** del lab (calibración Home, capas omitidas); reconciliar antes de extraer CMS/chakra-motion. Ver [`CHAKRA-MOTION-SYSTEM-01.md`](./CHAKRA-MOTION-SYSTEM-01.md) §2.2.

## Verificación cruzada

| Comprobación | Visual Lab | Camino |
|--------------|------------|--------|
| Misma versión Expo/RN | `package.json` | `apps/mobile/package.json` |
| SkSL compila | Sí en dispositivo | Repetir en dispositivo |
| Assets en bundle | Metro `require` | Mismas rutas o mover a `assets/` mobile |
| Rendimiento | HUD JS + UI thread (orientativo) | Misma nota + percepción usuario |

## Documentación de producto

Efectos aprobados pueden resumirse en el monorepo Camino (`docs/02-architecture/…`) cuando pasen de spike a decisión de arquitectura.