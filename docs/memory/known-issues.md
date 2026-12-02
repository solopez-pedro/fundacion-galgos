# Known Issues (a resolver en Bloques 2–4)

- [ ] **Bloque 2:** Inputs en `styles/components.css` bajo `16px` (`0.92rem`) y botones pequeños (`.dock-btn`, `.btn-sm`, `.close-btn`) bajo `44×44px`.
- [ ] **Bloque 2:** 4 colores de acento compitiendo visualmente; pendiente migrar a regla 60-30-10 estricta y reducir `.badge-pill` decorativos.
- [ ] **Bloque 2:** Falta estilo `:focus-visible` de alto contraste para 10-foot UI / Smart TV y `-webkit-tap-highlight-color: transparent`.
- [ ] **Bloque 3:** Pendiente formateo numérico chileno en vivo con separador de miles (`beforeinput` + `inputmode="numeric"`) en campos de monto.
- [ ] **Bloque 4:** Faltan `llms.txt`, `robots.txt` generativo, Schema.org JSON-LD y auditoría Anti-AI DOM en GitHub Actions.
- [ ] **Cosmético:** Etiquetas internas aún muestran `v3.6`/`v3.3` en `build_portable.py` y `pitchMode.js` (se unifican en Bloque 2).
