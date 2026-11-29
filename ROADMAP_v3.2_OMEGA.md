# Fundación Galgos Chile — Master Roadmap & Audit Log (`OMEGA v3.2`)

**Autor:** Pedro (Ingeniería Comercial · Administración de Empresas, UOH)  
**Fecha de corte:** 2026-11-28  
**Build Vigente:** `OMEGA v3.2` (Fases 1–13 completadas)

---

## 1. Cambios Consolidados en Fase 13 (`v3.2` — Hardening Técnico & QA)
* **`build_portable.py` blindado:** Soporte completo para `export async`, `export default`, `export { ... }` e imports multilínea; sanitización de `</script>` en strings; **QA Gate automático** que audita archivos faltantes, colisiones de símbolos top-level entre módulos, claves `data-i18n` huérfanas y sintaxis JS vía `node --check` (si está disponible).
* **`core/ui.js` (Accesibilidad AA):** Atributos `role="dialog"`, `aria-modal="true"`, `aria-hidden` dinámico, `role="status"` / `aria-live="polite"` en toasts, **Focus Trap** (`Tab` / `Shift+Tab`) dentro de modales y restauración automática del foco al cerrar.
* **`README_DEPLOY.md` actualizado:** Documentación alineada a `OMEGA v3.2`, flujo Termux + `rclone`, URLs de arranque express y atajos de teclado.

---

## 2. Estado del Roadmap (`v3.0` → `v4.0`)

| Fase | Versión | Módulo / Enfoque | Entregables Clave | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **Fases 1–11** | `v3.0 FINAL` | Core OMEGA Completo | Tema Claro 2.0, EN/ES, Puntos Galgo, Member Panel, Concept Cart, Merch Lab 2.0 + PoC, Pitch Mode 2.0. | Completado |
| **Fase 12** | `v3.1` | Pitch Polish & Margin Guardrails | Guardrails de margen (`500 pts`, mín. `$20k`, 1 cupón), atajos `1–4/Space/R/D`, parámetros URL y *Cue Sheet* `ENG1205-5`. | Completado |
| **Fase 13** | **`v3.2`** | **Hardening Técnico, QA & A11y** | `build_portable.py` blindado con QA Gate, Focus Trap + ARIA AA en `core/ui.js`, `README_DEPLOY.md` al día. | **Completado** |
| **Fase 14** | `v3.3` | Deploy Público & Transferencia | Publicar en Netlify / GitHub Pages + QR en Pitch, exportar/importar estado `.json`, archivar 5 Google Sites antiguos en Drive. | Próximo |
| **Fase 15** | `v4.0` | Puente a Producción Real *(opcional)* | Formularios reales (Formspree/Apps Script), pasarela chilena (Flow/Mercado Pago/Reveniu) y backend ligero (Supabase). | Backlog |
