# Aislamiento de fondo — Muladhara maestro

| Campo | Valor |
|--------|--------|
| **Original (no modificar)** | `../concepts/muladhara-concept-c2-retouched.jpg` |
| **Derivado RGBA** | `muladhara-keyed.png` |
| **Técnica FX-01** | Matte suave por distancia al negro de esquinas + protección por croma en rojos oscuros |
| **Umbrales** | `t0=6`, `t1=32` (distancia RGB); croma ≥ 50 fuerza opacidad en tejido rojo |

Si aparecen halos negros o franjas en pétalos: no bajar `t1` de forma agresiva; valorar máscara manual o segmentación ML (p. ej. rembg) en iteración posterior.

`muladhara.png` (copia alpha anterior) se mantiene; **Skia FX usa `muladhara-keyed.png`.**

---

## Svadhisthana (CHAKRA-02)

| Campo | Valor |
|--------|--------|
| **Original (no modificar)** | `../concepts/svadhisthana-emblem-source.png` |
| **Maestro ILD2 (interino)** | `../concepts/svadhisthana-concept-retouched.png` (copia inicial del emblema) |
| **Derivado RGBA** | `svadhisthana-keyed.png` |
| **Script** | `scripts/key-svadhisthana-emblem.mjs` |
| **Técnica** | Eliminar damero (grises neutros sat &lt; 22) y negro puro; matte suave en bordes oscuros |