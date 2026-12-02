# Decisions Log (`v4-atelier` → `main`)

- **2026-12-02 · Ruta Camino B (Architectural):** Aprobado rediseño completo WebAtelier en rama aislada `v4-atelier`, manteniendo `main` congelado en `OMEGA v3.7` durante toda la construcción.
- **2026-12-02 · Zero Dead UI vía Google Sheets (7/7):** Conectados los 7 flujos reales a `Fundacion_Galgos_Formularios_Live` (`Resumen` + `Respuestas`).
- **2026-12-02 · Capa arquitectónica aditiva (`styles/atelier-v4.css`):** Aplicado 60-30-10, doble bisel concéntrico y Bento Grids desktop + móvil sin reescribir destructivamente `sections.css`.
- **2026-12-02 · Input UX Chileno Nativo (`core/inputUX.js`):** Inyectado campo opcional "Otro monto CLP" directo en `#membershipForm` con `beforeinput` + separador de miles en vivo (`15.000`).
- **2026-12-02 · SEO/AEO/GEO/LLMO & Auditoría Anti-AI Cero Dependencias:** Agregados `llms.txt`, `robots.txt`, `sitemap.xml`, JSON-LD (`NGO` + `FAQPage`) y `scripts/anti-ai-dom-auditor.js`.
- **2026-12-02 · Cierre Bloque 5 (`validate-18d.js` + `skip-link` WCAG 2.2 AA):** Incorporado `skip-link` accesible y gate automatizado de 18 dimensiones en GitHub Actions antes del merge `--no-ff` a `main`.
