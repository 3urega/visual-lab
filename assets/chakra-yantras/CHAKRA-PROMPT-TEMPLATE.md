# CHAKRA-PROMPT-TEMPLATE — Plantilla de generación

Usar en campaña conjunta (misma sesión / mismo modelo) para coherencia. Referencia visual de calidad: **`concepts/muladhara-concept-c2-retouched.jpg`** (adjuntar en `reference_image_paths` junto al prompt específico).

---

## A — Bloque común de estilo (copiar en todos)

```
Camino de Conciencia chakra yantra illustration, front view, perfect bilateral and vertical symmetry.
Ornamental high-end digital painting with volume, embossed filigree on petals, organic vein texture,
integrated sacred geometry (not a flat overlay), cinematic warm inner glow, ember rim highlights on petal tips,
subtle mineral gold accents — gold must not dominate the chakra's dominant color.
Professional product illustration, isolated symbol, plain black background for alpha keying.
No photographic environment, no text labels, no watermark, no outer drop shadow.
Not a flat vector icon, not a simple recolor of another chakra, not neon HUD graphics,
no lens-flare star replacing the center bindu.
Match the artistic quality and craft of the attached Muladhara master reference.
```

---

## B — Bloque específico por chakra

Sustituir la sección entre `--- CHAKRA-SPEC ---` … `--- END ---` usando fila de `CHAKRA-ASSET-MATRIX.md` y el prompt listo en `CHAKRA-PRODUCTION-PROMPTS.md`.

Plantilla de relleno:

```
--- CHAKRA-SPEC ---
Program: {ProgramId}
Chakra name: {Name}
Dominant colors: {primary}, {secondary}
Lotus petal count: {N} — exact count, cardinal layout unless matrix says otherwise
Central geometry: {geometry description from matrix — validated or TRAD pending}
Element mood: {element}
Ornamental personality: {ornament notes}
Visual difference from Muladhara: {one line}
--- END ---
```

---

## C — Especificaciones técnicas (sufijo común)

```
Output: square 1:1, highest practical resolution, centered composition,
symbol occupies most of the frame with even transparent margin after keying.
Front-facing, no perspective. PNG-ready (black background acceptable for keying).
```

---

## Referencias de imagen recomendadas (generador)

| Prioridad | Archivo |
|-----------|---------|
| 1 | `concepts/muladhara-concept-c2-retouched.jpg` |
| 2 | (Opcional) asset intermedio del mismo chakra si es iteración |
| No usar | `references/muladhara-target-reference.png` como única ref. para otros chakras |

---

## Workflow campaña (seis restantes)

1. Una sesión, mismo proveedor/modelo.
2. Orden sugerido: Svadhisthana → Manipura → Anahata → Vishuddha → Ajna → Sahasrara (calor → frío → luz).
3. Guardar en `concepts/campaigns/<YYYY-MM-DD>/` hasta aprobación.
4. Tras OK: normalizar a `CHAKRA-ASSET-SPEC.md` → `final/<id>.png`.
5. **No** marcar `final/` hasta aprobación humana.