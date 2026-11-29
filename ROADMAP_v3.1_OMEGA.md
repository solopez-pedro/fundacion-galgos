# Fundación Galgos Chile — Master Roadmap & Audit Log (`OMEGA v3.1`)

**Autor:** Pedro (Ingeniería Comercial · Administración de Empresas, UOH)  
**Fecha de corte:** 2026-11-28  
**Build Vigente:** `OMEGA v3.1` (Fases 1–12 completadas)

---

## 1. Resumen de Auditoría & Hotfix (`v3.0` → `v3.1`)

| Área | Hallazgo Original | Resolución en `v3.1` | Estado |
| :--- | :--- | :--- | :--- |
| **`modules/subscriptions.js`** | Revisión de deuda técnica de Fase 7 (`coffeeEquivGrid` duplicado en `#donorNameInput`) + sufijo `CLP/mo` fijo en español. | Confirmado limpio el listener de `#donorNameInput` y corregida la etiqueta bilingüe (`CLP/mes` vs `CLP/mo`). | Resuelto |
| **Economía de Puntos (`loyalty.js` + `cartConcept.js`)** | `300 pts = $3.000 CLP` generaba hasta **32% de descuento efectivo** al sumarse con `15% OFF`, presionando el margen del merch. | **Margin Guardrails:** cupón ajustado a `500 pts = $3.000 CLP` (igualado al Canje Solidario de vacuna), compra mínima `$20.000 CLP`, máximo 1 cupón por pedido y protección para no consumir cupones bajo el mínimo. | Resuelto |
| **Pitch Mode 2.0 (`pitchMode.js` + `main.js`)** | Navegación manual con mouse consumía segundos en defensa oral de 2 minutos. | **Pitch Express:** atajos `1–4` (pestañas), `Space` (start/pause timer), `R` (reset `02:00`), `D` (cargar demo completa) + parámetros URL (`?pitch=1&demo=1&lang=en`). | Resuelto |
| **Defensa `ENG1205-5`** | Faltaba guion cronometrado por segundos alineado a las 4 pestañas. | Creado `PITCH_CUESHEET_ENG1205.md` con marcas `00:00 → 02:00` y Q&A condicionales. | Resuelto |

---

## 2. Roadmap Completo (`v3.0` → `v4.0`)

| Fase | Versión | Módulo / Enfoque | Entregables Clave | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **Fases 1–7** | `v2.2 EPSILON` | Base Modular + Tema Claro 2.0 | Arquitectura ES + `build_portable.py`, bilingüe EN/ES, mapa 5 regiones, anatomía, tienda 8 SKUs, Ley 21.020. | Completado |
| **Fase 8** | `v3.0-p8` | Core Loyalty & Member Panel | Motor Puntos Galgo, rangos, Member Control Center, Check-in QR demo y canjes. | Completado |
| **Fase 9** | `v3.0-p9` | Concept Cart | Cálculo de puntos en vivo, cupones, upsell Guardián y comprobante de impacto. | Completado |
| **Fase 10** | `v3.0-p10` | Merch Designer 2.0 & PoC | 5 soportes vectoriales, escandallo por lote (`50/100/300 u.`), exportación `.md`/`.json`/`.png`. | Completado |
| **Fase 11** | `v3.0 FINAL` | Pitch Mode 2.0 | Separación Donor View vs Executive Deck (4 pestañas), timer `02:00`, Q&A. | Completado |
| **Fase 12** | **`v3.1`** | **Pitch Polish & Margin Guardrails** | Guardrails de margen (`500 pts`, mín. `$20k`, 1 cupón), atajos `1–4/Space/R/D`, parámetros URL y *Cue Sheet* `ENG1205-5`. | **Completado** |
| **Fase 13** | `v3.2` | Hardening Técnico & QA | Blindar `build_portable.py` (`export async/default`, escape `</script>`, QA automático de claves `i18n`), actualizar `README_DEPLOY.md` y accesibilidad AA. | Próximo |
| **Fase 14** | `v3.3` | Deploy Público & Transferencia | Publicar en Netlify/GitHub Pages + QR en el Pitch, exportar/importar estado `.json`, archivar 5 Google Sites antiguos en Drive. | Pendiente |
| **Fase 15** | `v4.0` | Puente a Producción Real *(opcional)* | Formularios reales (Formspree/Apps Script), pasarela chilena (Flow/Mercado Pago/Reveniu) y backend ligero (Supabase). | Backlog |

---

## 3. Comando de Despliegue Rápido en Termux

```bash
rclone copy gdrive:fundacion-galgos/v3.1-patch /storage/emulated/0/Download/fundacion-galgos-v2 --progress && cd /storage/emulated/0/Download/fundacion-galgos-v2 && python build_portable.py
```

### URL de Arranque Rápido para la Defensa
Abrir `dist/index.html` con parámetros:
* **Defensa en inglés lista al instante:** `dist/index.html?lang=en&demo=1&pitch=thesis`
* **Solo demo cargada en vista pública:** `dist/index.html?lang=en&demo=1`
