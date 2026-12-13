# Añadir un experimento (Android First)

## 1. Crear carpeta

`src/experiments/<familia>/<id>/` con:

- `meta.ts` — incluye **`portability`** y **`primaryStack`**
- `types.ts` — parámetros = futuras **props** del componente
- `Component.tsx` — núcleo visual (sin lógica de galería)
- `index.ts` — export `VisualExperiment<P>`
- `INTEGRATION.md` — plantilla [abajo](#plantilla-integrationmd)
- Registrar en `experimentCatalog.ts` y `loadExperiment.ts`

## 2. Checklist de portabilidad (obligatorio)

- [ ] Stack acotado a tecnologías de [`PORTABILITY-POLICY.md`](./PORTABILITY-POLICY.md)
- [ ] Sin `fetch` de assets en runtime
- [ ] Animación: Reanimated shared values + Skia uniforms (no `setState` por frame)
- [ ] Probar en **`npm run android`** en dispositivo real antes de marcar Portable
- [ ] Documentar en `INTEGRATION.md`
- [ ] Entrada en [`PORTABILITY-REGISTER.md`](./PORTABILITY-REGISTER.md)

## 3. Inspector y presets

El inspector del lab es **herramienta de tuning**. Los mismos campos deben existir en `types.ts` para poder exponerlos como props en Camino.

## 4. Web

Permitido para desarrollo. Si usas APIs solo web (p. ej. `makeNonTextureImage`), documenta fallback Android en `INTEGRATION.md`.

## Plantilla `INTEGRATION.md`

```markdown
# Integración en Camino — <Nombre>

## Portabilidad
Portable | Adaptable | Solo laboratorio

## Dependencias npm (Camino)
- @shopify/react-native-skia @ x.y.z
- react-native-reanimated @ …
- (otras)

## Archivos a copiar
- src/experiments/.../ (listar, excluir meta del lab si hace falta)

## Assets
- Ruta y licencia (enlace a TEXTURES.md)

## Props sugeridas
| Prop | Tipo | Notas |
|------|------|-------|

## Android
- Dispositivo probado: …
- Rendimiento: …
- Pasos: cd apps/mobile && npx expo install … && dev client build

## Riesgos / adaptaciones
- …
```