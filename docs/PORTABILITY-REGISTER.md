# Registro de portabilidad — experimentos

Actualizar al validar en Android o al cambiar dependencias.

| ID | Portabilidad | Stack principal | Android físico | Notas |
|----|--------------|-----------------|----------------|-------|
| `foundation-pulse` | Portable | Skia + Reanimated | Pendiente | Stub mínimo; bajo riesgo |
| `mandala-rotation` | Portable | Skia + Reanimated | Pendiente | Geometría 2D |
| `cosmic-mandala` | Portable | Skia | Pendiente | Capas vectoriales |
| `chakra-yantras` | Adaptable | Skia + Reanimated + react-native-svg (preview GVD) | Pendiente | Muladhara GVD; Skia nativo tras aprobación SVG |
| `energy-orb` | Portable | Skia SkSL + Reanimated | Pendiente | `notifyChange` para web; patrón válido en nativo |
| `aurora-fields` | Adaptable | SkSL fullscreen | Pendiente | Coste GPU; verificar shader compile + pan en físico |
| `liquid-glass-lens` | Adaptable | SkSL + ImageShader | Pendiente | Backdrop rasterizado; gestos |
| `hybrid-visual-effects` | Adaptable | SkSL + texturas PNG | Pendiente | 3 effects; assets NASA CC0 |
| `chakra-motion-runtime` | Adaptable | Skia + Reanimated + Worklets | Pendiente | CMS-01; acopla `chakra-yantras` vía adapter |

Leyenda **Android físico:** «Validado» solo tras prueba documentada en el `INTEGRATION.md` del experimento.

## Dependencias del lab (referencia Camino)

| Paquete | Visual Lab | Camino `apps/mobile` (estado actual) |
|---------|------------|--------------------------------------|
| `expo` | ~58.1.2 | ~58.1.2 |
| `react-native` | 0.88.2 | 0.88.2 |
| `@shopify/react-native-skia` | 2.14.0 | 2.14.0 (`apps/mobile`; spike `visuals/chakra-energy`) |
| `react-native-reanimated` | 4.7.1 | 4.7.1 |
| `react-native-worklets` | 0.13.0 | 0.13.0 |
| `react-native-gesture-handler` | ~3.3.0 | (ver mobile al integrar gestos) |

Integrar cualquier experimento Skia en Camino implica **añadir Skia** y un **development build**, no Expo Go limitado si el SDK no incluye el módulo necesario.