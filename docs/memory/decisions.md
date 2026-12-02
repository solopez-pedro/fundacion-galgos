# Decisions Log (`v4-atelier`)

- **2026-12-02 · Ruta Camino B (Architectural):** Aprobado rediseño completo WebAtelier en rama aislada `v4-atelier`, manteniendo `main` congelado en `OMEGA v3.7`.
- **2026-12-02 · Zero Dead UI vía Google Sheets (7/7):** El usuario decidió conectar los 3 flujos que estaban solo en `localStorage` (Suscripciones/Aportes, Pedidos Tienda y `#RunFreeArt`) a la misma planilla `Fundacion_Galgos_Formularios_Live` en lugar de dejarlos solo simulados.
- **2026-12-02 · Arquitectura de 2 pestañas en Sheets (`Resumen` + `Respuestas`):** Todos los formularios escriben en un ledger único de 9 columnas en `Respuestas` y alimentan un único tablero ejecutivo en `Resumen` con `COUNTIF`/`SUMIF`/`COUNTIFS`.
