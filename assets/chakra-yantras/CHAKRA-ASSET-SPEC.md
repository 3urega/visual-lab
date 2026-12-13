# CHAKRA-ASSET-SPEC — Especificación técnica de assets finales

## Formato

| Campo | Valor |
|--------|--------|
| Formato | **PNG RGBA** |
| Transparencia | Alpha real en píxeles fuera del símbolo |
| Espacio de color | sRGB |
| Profundidad | 8 bpc por canal |

## Resolución maestra

| Parámetro | Valor |
|-----------|--------|
| Canvas | **2048 × 2048 px** (cuadrado) |
| Símbolo útil | ~78–82 % del lado menor, centrado |
| Margen transparente | ≥ 8 % por lado (consistente entre los siete) |

Suficiente para `@3x` en hero ~680 logical px. Reescalar en app con filtros de calidad; no entregar solo 512 px.

## Encuadre y escala

- Mismo **centro óptico** y escala relativa entre chakras (ajuste fino en post solo si un loto tiene más masa radial).
- Sin recorte asimétrico.

## Prohibido en `final/`

- Texto, etiquetas, watermark.
- Fondos fotográficos o gradientes de escena.
- Sombras exteriores «drop shadow» sobre alpha.
- JPEG como entrega final.

## Convención de nombres

```
assets/chakra-yantras/final/<program-id>.png
```

| Archivo | Programa |
|---------|----------|
| `muladhara.png` | 1 — Muladhara |
| `svadhisthana.png` | 2 — Svadhisthana |
| `manipura.png` | 3 — Manipura |
| `anahata.png` | 4 — Anahata |
| `vishuddha.png` | 5 — Vishuddha |
| `ajna.png` | 6 — Ajna |
| `sahasrara.png` | 7 — Sahasrara |

## Versionado

- Nombre estable en `final/` = versión **aprobada para producto**.
- Iteraciones previas en `concepts/` o `concepts/campaigns/<fecha>/`.
- Cambio de maestro: registrar en `CHAKRA-ASSET-MATRIX.md` y `DECISIONS` del experimento; no sobrescribir sin decisión.

## Muladhara (estado actual)

| Estado | Archivo |
|--------|---------|
| **Generado** | `final/muladhara.png` (desde `muladhara-concept-c2-retouched-alpha.png`) |
| Entregado | 1024×1024 RGBA — **pendiente** upscale a 2048² en post (sin tocar maestro JPG) |

## Integración

- No vectorizar por defecto.
- Híbrido (raster + Skia luz/partículas) según `INTEGRATION.md` del experimento.
- `require()` local en app; sin fetch en runtime.