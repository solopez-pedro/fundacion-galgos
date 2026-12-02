# HANDOFF.md — Estado de Continuidad (`v4-atelier`)

1. **Rama y versión activa:** `v4-atelier` (`OMEGA v4.0-atelier` — Bloque 1 completado; `main` congelado en `v3.7`).
2. **Qué se completó en esta sesión:**
   - Inicializada memoria persistente WebAtelier (`AGENTS.md`, `DESIGN-SPEC.md`, `HANDOFF.md`, `docs/memory/*`).
   - Conectados los 3 flujos restantes (`subscriptions.js`, `cartConcept.js`, `campaignHub.js` `#RunFreeArt`) a `core/formBridge.js` para lograr **7/7 envíos reales** sin *Dead UI*.
   - Actualizado `APPS_SCRIPT_RECEIVER.gs` v4.0 y ampliado el tablero `Resumen` en `Fundacion_Galgos_Formularios_Live` a las 7 categorías con totales CLP automáticos.
   - Blindado `deploy.sh` para detectar y empujar a la rama activa (`HEAD`) sin pisar `main`.
3. **Qué falta por ejecutar (Siguiente paso exacto):**
   - **Bloque 2 (Fases W3–W5):** Aplicar refactor visual 60-30-10 en `styles/tokens.css`, `components.css` y `sections.css`, corregir zonas táctiles (`>= 44px`) e inputs (`>= 16px`), sumar `:focus-visible` 10-foot UI y convertir grillas simétricas a Bento Grids.
4. **Decisiones abiertas:** Ninguna bloqueante para Bloque 2. Dominio propio (Fase 15.3) se conecta tras el merge de `v4-atelier` → `main`.
5. **Verificación pendiente por el usuario:** Actualizar versión en Apps Script con el nuevo `doPost` v4.0, crear rama `v4-atelier` y correr `deploy.sh v4.0-block1`.
6. **Riesgos conocidos:** Mantener el `endpointUrl` de `core/formBridge.js` intacto (el parche `v4.0-block1` no sobrescribe `core/formBridge.js`).
