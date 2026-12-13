# Integración en Camino — Energy Orb

## Portabilidad

**Portable** (validación Android en lab: pendiente documentar dispositivo).

## Dependencias npm (Camino)

```bash
npx expo install @shopify/react-native-skia react-native-reanimated react-native-worklets react-native-gesture-handler
```

Alinear versiones con [`visual-lab/package.json`](../../../../package.json).

## Archivos a copiar

- `Component.tsx` → renombrar/export `EnergyOrb.tsx`
- `types.ts`, `hooks/`, `shaders/`, `utils/` (hex, compile, palettes)
- Excluir: `meta.ts`, `index.ts` (contrato galería)

## Props sugeridas (producto)

| Prop | Tipo | Notas |
|------|------|-------|
| `width`, `height` | number | Obligatorios |
| `preset` | `'aurora' \| 'solar' \| 'nebula' \| 'cyberpunk'` | Mapear `builtinPresets` |
| `paused` | boolean | |
| `onPulse` | opcional gesto tap | Ya usa `pulseBoost` interno |

## Android

- Probar compilación SkSL en físico (`RuntimeEffect.Make`).
- `notifyChange(uniforms)` necesario en web; en nativo el patrón sigue siendo seguro.
- Atribución MIT: react-native-magic-orb (ver `docs/ENERGY-ORB.md`).

## Riesgos

- Camino aún **sin Skia** en `apps/mobile` — añadir antes del spike.
- Coste GPU en presets Nebula/Solar (interior FBM).