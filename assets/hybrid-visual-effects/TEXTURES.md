# Hybrid Visual Effects — texturas locales

Sin descarga en runtime. Solo `require()` desde el bundle Expo.

## nebula_color.png

| Campo | Valor |
|--------|--------|
| Dimensiones | 1024 × 1024 px, RGB |
| Origen | Recorte central y reescalado de imagen **Hubble / NASA** «Pillars of Creation» (dominio público EE. UU.) |
| Fuente web | [Wikimedia — Pillars of Creation 2014 HST](https://commons.wikimedia.org/wiki/File:Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg) |
| Licencia | Obra del gobierno federal de EE. UU. / NASA — uso público (ver política NASA de imágenes) |
| Procesado | `bake_textures.py` en esta carpeta: crop cuadrado, resize 1024, ligero boost color/contraste |
| Uso en shader | Base de color nebulosa (modos Textured e Hybrid), UV con scroll y máscara esférica |

## filament_noise.png

| Campo | Valor |
|--------|--------|
| Dimensiones | 512 × 512 px, escala de grises |
| Origen | Mezcla de bordes derivados de `nebula_color` + ruido procedural (script lab) |
| Licencia | Derivado del frame NASA arriba + ruido generado por Visual Lab |
| Uso en shader | Filamentos y detalle de alto contraste mezclado con `textureBlend` |

## Regenerar

```bash
# Colocar nebula_source.jpg (descarga manual del enlace Wikimedia si hace falta)
python assets/hybrid-visual-effects/bake_textures.py
```