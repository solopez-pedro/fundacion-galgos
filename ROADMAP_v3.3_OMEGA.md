# Fundación Galgos Chile — Master Roadmap & Audit Log (`OMEGA v3.3`)

**Autor:** Pedro (Ingeniería Comercial · Administración de Empresas, UOH)  
**Fecha de corte:** 2026-11-28  
**Build Vigente:** `OMEGA v3.3` (Fases 1–14 completadas · Listo para Defensa y Deploy Público)

---

## 1. Cambios Consolidados en Fase 14 (`v3.3` — Deploy Público & Transferencia)
* **Transferencia de Estado `.json` (`core/store.js` + `core/pitchMode.js`):** Botones **Exportar `.json`** e **Importar `.json`** en la *Sala de Defensa* para mover demos pobladas entre PC y tablet sin perder puntos, carritos ni proyectos PoC.
* **QR en Vivo para Audiencia (`core/pitchMode.js`):** Generador de código QR integrado en Pitch Mode 2.0 (detecta automáticamente la URL HTTPS en Netlify/GitHub Pages o permite pegar la URL pública y copiarla con 1 clic; incluye fallback limpio en modo offline).
* **Fix Auditor `i18n` (`build_portable.py`):** Regex corregido para detectar claves JS con y sin comillas (`209 HTML keys · 0 missing`).
* **Carpeta `archive/` creada en Drive:** Lista para separar borradores antiguos de Google Sites del repositorio productivo `fundacion-galgos/`.

---

## 2. Estado Final del Roadmap (`v3.0` → `v4.0`)

| Fase | Versión | Módulo / Enfoque | Entregables Clave | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **Fases 1–11** | `v3.0 FINAL` | Core OMEGA Completo | Tema Claro 2.0, EN/ES, Puntos Galgo, Member Panel, Concept Cart, Merch Lab 2.0 + PoC, Pitch Mode 2.0. | Completado |
| **Fase 12** | `v3.1` | Pitch Polish & Margin Guardrails | Guardrails de margen (`500 pts`, mín. `$20k`, 1 cupón), atajos `1–4/Space/R/D`, parámetros URL y *Cue Sheet* `ENG1205-5`. | Completado |
| **Fase 13** | `v3.2` | Hardening Técnico, QA & A11y | `build_portable.py` blindado con QA Gate, Focus Trap + ARIA AA en `core/ui.js`, `README_DEPLOY.md` al día. | Completado |
| **Fase 14** | **`v3.3`** | **Deploy Público & Transferencia** | Exportar/Importar `.json`, QR en vivo en Pitch Mode, fix auditor `i18n` y carpeta `archive/` en Drive. | **Completado** |
| **Fase 15** | `v4.0` | Puente a Producción Real *(opcional)* | Formularios reales (Formspree/Apps Script), pasarela chilena (Flow/Mercado Pago/Reveniu) y backend ligero (Supabase). | Backlog |
