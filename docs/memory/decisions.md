# Decisions Log (`v4-atelier`)

- **2026-12-02 · Ruta Camino B (Architectural):** Aprobado rediseño completo WebAtelier en rama aislada `v4-atelier`, manteniendo `main` congelado en `OMEGA v3.7`.
- **2026-12-02 · Zero Dead UI vía Google Sheets (7/7):** Conectados los 7 flujos reales a `Fundacion_Galgos_Formularios_Live` (`Resumen` + `Respuestas`).
- **2026-12-02 · Capa arquitectónica aditiva (`styles/atelier-v4.css`):** En lugar de reescribir destructivamente los 37 KB de `sections.css`, se agrega `styles/atelier-v4.css` al orden de compilación de `build_portable.py` (5 CSS) para aplicar Bento Grids asimétricos, 60-30-10 y doble bisel concéntrico sin riesgo de regresión.
