# Known Issues & Resolved Items — `OMEGA v5.0-atelier-3.1`

## Resuelto en `OMEGA v4.0-atelier` (2026-12-02)
- [x] **Bloque 1:** Memoria persistente WebAtelier + 7/7 formularios conectados a Google Sheets (`Resumen` + `Respuestas`) + `deploy.sh` seguro por rama.
- [x] **Bloque 2 & 2.5:** Paleta 60-30-10, doble bisel concéntrico, Bento Grids desktop + móvil, targets `>= 44×44px`, inputs `>= 16px` y 10-Foot TV UI (`1920px`).
- [x] **Bloque 3:** Input UX chileno en vivo (`core/inputUX.js`: separador de miles `15.000`, `inputmode="numeric"`, bloqueo `beforeinput`), monto personalizado CLP, View Transitions API y scroll-reveal con `prefers-reduced-motion`.
- [x] **Bloque 4:** `llms.txt`, `robots.txt` generativo, `sitemap.xml`, Schema.org JSON-LD (`NGO` + `WebSite` + `FAQPage`) y `scripts/anti-ai-dom-auditor.js` en CI.
- [x] **Bloque 5:** `skip-link` WCAG 2.2 AA, validador `scripts/validate-18d.js`, reporte `docs/memory/qa-report-18d.md`, `README.md` y cierre de memoria.

## Resuelto en `OMEGA v5.0-atelier-3.1` (2026-12-28 · WebAtelier v3.1.0)
- [x] **Single `<nav>` & Mobile Drawer:** Eliminada duplicación de `<nav>` (`.mobile-dock` pasó a `<div role="toolbar">`), eliminados hacks `top: 65px`/`80px !important`, y aplicado `inert` + *Focus Trap* al drawer móvil `#navLinks`.
- [x] **Zero Nested Modals (#3):** `core/ui.js` garantiza `<= 1` `.backdrop.open` simultáneo y `modules/cartConcept.js` renderiza el recibo de pedido inline dentro de `#bagDrawer` (sin apilar `#orderReceiptModal`).
- [x] **Token Single Source & Zero Inline Styles:** Erradicados todos los colores hex/rgba hardcodeados fuera de `styles/tokens.css` y migrados los 157 atributos `style="..."` inline de `index.html` a clases CSS limpias.
- [x] **Strict `backdrop-filter` Budget (`<= 10`):** Reducidas las 21 declaraciones previas de blur en tarjetas a solo superficies flotantes autorizadas (`<= 10`).
- [x] **Anti-Slop v3.0 & WCAG 2.2 AA Math:** Eliminados los bordes laterales gruesos (`>= 3px`), reducidas las `.badge-pill` a excepciones reales (`<= 3`), restringido `:focus-visible` `scale()` exclusivamente a Smart TV (`>= 1920px`), fijado CLS = 0 en slots visuales y verificado matemáticamente contraste `>= 4.5:1` en los 19 pares de `styles/tokens.css`.
- [x] **CI & Auditores v3.1.0:** Actualizados `scripts/anti-ai-dom-auditor.js`, `scripts/validate-18d.js` y `.github/workflows/qa-build.yml` con `node --check` sobre todos los JS y verificación dual `index.html` + `dist/index.html`.

## Pendientes Operativos (Post-Merge en `main`)
- [ ] **Verificación en Servidor Vivo:** Ejecutar PageSpeed Insights / Lighthouse real (LCP, INP, CLS, Accessibility) y Google Rich Results Test sobre `https://solopez-pedro.github.io/fundacion-galgos/` tras publicar `main`.
- [ ] **Higiene Google Sheets:** Borrar filas de prueba antiguas en `Fundacion_Galgos_Formularios_Live` antes de la defensa oral `ENG1205-5`.
