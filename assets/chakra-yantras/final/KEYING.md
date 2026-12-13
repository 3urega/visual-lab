# Aislamiento de fondo — assets keyed (FX Skia)

## Política (todos los chakras)

| Regla | Detalle |
|--------|---------|
| **Fondo** | Alpha **0** (transparente), no panel negro en el PNG |
| **RGB en transparente** | `0,0,0` para no ensuciar blur |
| **Bordes** | Decontaminación desde negro (`scripts/lib/chakraKeyAlpha.mjs`) |
| **Maestro JPG/PNG** | No modificar en `concepts/`; solo derivados en `final/*-keyed.png` |

El fondo **visual** negro de la escena FX sigue siendo `BackgroundLayer` en código, no el asset.

---

## Muladhara (CHAKRA-01)

| Campo | Valor |
|--------|--------|
| **Original** | `../concepts/muladhara-concept-c2-retouched.jpg` |
| **Derivado** | `muladhara-keyed.png` |
| **Script** | `npm run key:muladhara` → `scripts/key-muladhara-master.mjs` |
| **Técnica** | Distancia al negro de esquina `t0=6`, `t1=32`; croma ≥ 50 protege rojos oscuros |

---

## Svadhisthana (CHAKRA-02)

| Campo | Valor |
|--------|--------|
| **Original** | `../concepts/svadhisthana-emblem-source.png` |
| **Maestro ILD2 (interino)** | `../concepts/svadhisthana-concept-retouched.png` |
| **Derivado** | `svadhisthana-keyed.png` |
| **Script** | `npm run key:svadhisthana` → `scripts/key-svadhisthana-emblem.mjs` |
| **Técnica** | El archivo fuente trae **damero grabado** (gris/blanco, sin alpha real). Eliminar con `sat &lt; 30` y `lum &gt; 65`; negro puro → alpha 0; matte en bordes oscuros |