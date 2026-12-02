# HANDOFF.md — Estado de Continuidad (`v4-atelier`)

1. **Rama y versión activa:** `v4-atelier` (`OMEGA v4.0-atelier` — Bloque 4 completado; `main` congelado en `v3.7`).
2. **Qué se completó en esta sesión (Bloque 4 · Fases W8–W9):**
   - **SEO / AEO / GEO / LLMO (Fase W8):**
     - Creado `llms.txt` canónico con arquitectura, línea base financiera ($1.102.500 CLP/mes = 210 socios), reglas de Puntos Galgo y los 7 flujos operativos.
     - Creado `robots.txt` permisivo para buscadores y rastreadores generativos (`GPTBot`, `ChatGPT-User`, `OAI-SearchBot`, `Google-Extended`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `CCBot`) y `sitemap.xml`.
     - Inyectado bloque **Schema.org JSON-LD** (`NGO` + `WebSite` + `FAQPage` con las 6 preguntas frecuentes oficiales de `galgos.cl`) en `index.html` y preservado en `dist/index.html`.
   - **Auditoría Anti-AI & Pantalla Multi-Viewport (Fase W9):**
     - Implementado `scripts/anti-ai-dom-auditor.js` (compatible tanto con navegador `runAntiAiAndQualityAudit(document)` como con CLI Node.js sin dependencias externas).
     - Integrado en `build_portable.py` y en `.github/workflows/qa-build.yml` para bloquear merges en `main` o `v4-atelier` si aparecen degradados en titulares, emojis en encabezados, `<input type="number">`, enlaces rotos, falta de JSON-LD/LLMO o regresiones táctiles/TV.
3. **Qué falta por ejecutar (Siguiente paso exacto):**
   - **Bloque 5 (Fase W10 — Validación 18 dimensiones QA & Merge a `main`):** Ejecutar la auditoría completa de 18 dimensiones WebAtelier, cerrar memoria final y fusionar `v4-atelier` → `main` (dejando lista la Fase 15.3 para conectar el dominio del Student Pack).
4. **Decisiones abiertas:** Dominio propio (Fase 15.3) se conecta tras fusionar `v4-atelier` → `main`.
5. **Verificación pendiente por el usuario:** Aplicar `v4.0-block4` en rama `v4-atelier` desde Termux y verificar el check verde en GitHub Actions (`OMEGA QA & WebAtelier Anti-AI Gate`).
6. **Riesgos conocidos:** Ninguno bloqueante; `core/formBridge.js` permanece intacto.
