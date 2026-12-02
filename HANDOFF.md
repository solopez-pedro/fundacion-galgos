# HANDOFF.md — Estado de Continuidad (`v4-atelier`)

1. **Rama y versión activa:** `v4-atelier` (`OMEGA v4.0-atelier` — Bloques 2.5 y 3 completados; `main` congelado en `v3.7`).
2. **Qué se completó en esta sesión (Bloque 2.5 + Bloque 3 · Fases W6–W7):**
   - **Bloque 2.5 (Salto Visual Editorial Móvil + Desktop):** Velo de grilla arquitectónica en Hero, subrayado editorial en `.accent-text`, KPIs 2×2 con borde superior petrol en móvil, Bento 2-1-2 en Pilares móvil, tarjeta *Quick Shield* con contraste activo petrol, badges de sección convertidos en filetes editoriales (Anti-AI) y plan *Guardián* priorizado arriba en móvil.
   - **Bloque 3 · Fase W6 (`core/inputUX.js` + `modules/subscriptions.js`):** Motor de **Input UX chileno en vivo** (`type="text"` + `inputmode="numeric"` + bloqueo estricto `beforeinput` + separador de miles automático `15.000` preservando el cursor + ejemplos solo en `placeholder`). Sumado campo opcional **"Otro monto CLP"** conectado a la Tarjeta Wallet PNG, CTA y Google Sheets, más sanitizador de RUC en `#alertRuc`.
   - **Bloque 3 · Fase W7 (`core/ui.js` + `main.js`):** View Transitions API (`withViewTransition`) en el cambio de idioma `EN | ES` y `IntersectionObserver` scroll-reveal calibrado con guardia estricta `prefers-reduced-motion: reduce`.
   - **Compilador (`build_portable.py`):** 24 JS + 5 CSS y auditoría automática `type="number"` en el QA Gate.
3. **Qué falta por ejecutar (Siguiente paso exacto):**
   - **Bloque 4 (Fases W8–W9):** Generar `llms.txt`, `robots.txt` permisivo para rastreadores generativos (`GPTBot`, `PerplexityBot`, `ClaudeBot`), Schema.org JSON-LD (`NGO` + `FAQPage`) e integrar el auditor Anti-AI DOM (`scripts/anti-ai-dom-auditor.js`) en GitHub Actions.
4. **Decisiones abiertas:** Dominio propio (Fase 15.3) se conecta al fusionar `v4-atelier` → `main` tras Bloque 5.
5. **Verificación pendiente por el usuario:** Aplicar `v4.0-block3` en rama `v4-atelier` desde Termux y probar el campo **"Otro monto CLP"** (escribiendo letras para verificar bloqueo y números para ver el separador `15.000`).
6. **Riesgos conocidos:** Ninguno bloqueante; `core/formBridge.js` permanece intacto.
