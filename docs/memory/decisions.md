# Decisions Log (`v4-atelier` → `feat/v5-atelier-3.1-rebuild` → `main`)

- **2026-12-02 · Ruta Camino B (Architectural):** Aprobado rediseño completo WebAtelier en rama aislada `v4-atelier`, manteniendo `main` congelado en `OMEGA v3.7` durante toda la construcción.
- **2026-12-02 · Zero Dead UI vía Google Sheets (7/7):** Conectados los 7 flujos reales a `Fundacion_Galgos_Formularios_Live` (`Resumen` + `Respuestas`).
- **2026-12-02 · Capa arquitectónica aditiva (`styles/atelier-v4.css`):** Aplicado 60-30-10, doble bisel concéntrico y Bento Grids desktop + móvil sin reescribir destructivamente `sections.css`.
- **2026-12-02 · Input UX Chileno Nativo (`core/inputUX.js`):** Inyectado campo opcional "Otro monto CLP" directo en `#membershipForm` con `beforeinput` + separador de miles en vivo (`15.000`).
- **2026-12-02 · SEO/AEO/GEO/LLMO & Auditoría Anti-AI Cero Dependencias:** Agregados `llms.txt`, `robots.txt`, `sitemap.xml`, JSON-LD (`NGO` + `FAQPage`) y `scripts/anti-ai-dom-auditor.js`.
- **2026-12-02 · Cierre Bloque 5 (`validate-18d.js` + `skip-link` WCAG 2.2 AA):** Incorporado `skip-link` accesible y gate automatizado de 18 dimensiones en GitHub Actions antes del merge `--no-ff` a `main`.
- **2026-12-28 · Reconstrucción WebAtelier v3.1.0 (`OMEGA v5.0-atelier-3.1` en `feat/v5-atelier-3.1-rebuild`):**
  - **Fuente Única de Color & Luz Única Arriba-Izquierda (`145deg`):** `styles/tokens.css` centraliza todos los tokens sRGB + OKLCH (`0` colores hex/rgba literales fuera de `tokens.css`), `0` `style="..."` inline en `index.html`, y contraste WCAG 2.2 AA verificado matemáticamente `>= 4.5:1` en los 19 pares (mín. `4.73:1`).
  - **Presupuesto Estricto `backdrop-filter` (`<= 10`):** Desenfoque eliminado de todas las tarjetas de contenido; reservado únicamente para superficies flotantes (`.navbar`, `.nav-links.open`, `.mobile-dock`, `.backdrop`, `.glass-modal`, `.glass-drawer`, `.toast`, `.ba-pill`).
  - **Single `<nav>` & Drawer Dinámico con `inert`:** Consolidación en 1 solo `<nav id="navLinks">`, `.mobile-dock` convertido a `<div role="toolbar">`, y eliminación de hacks `top: 65px`/`80px !important`.
  - **Zero Nested Modals (#3):** `core/ui.js` cierra cualquier `.backdrop.open` previo en `openOverlay()` y `modules/cartConcept.js` renderiza el recibo de compra inline dentro de `#bagDrawer` (sin apilar `#orderReceiptModal`).
  - **Pase Sustractivo Anti-Slop v3.0 (2 rondas):** `0` bordes laterales gruesos (`border-left`/`border-right >= 3px`), `<= 3` `.badge-pill` reservados a excepciones reales, filas clickeables completas, **CLS = 0**, y `:focus-visible` con `scale()` restringido exclusivamente a `@media (min-width: 1920px)`.
  - **Gates Automatizados v3.1.0 en CI:** `scripts/anti-ai-dom-auditor.js`, `scripts/validate-18d.js` y `.github/workflows/qa-build.yml` validan automáticamente cada invariante en `index.html`, `dist/index.html`, `styles/*.css` y módulos JS.
