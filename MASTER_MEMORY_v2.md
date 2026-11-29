# Fundación Galgos Chile — Master Memory & Version History (`OMEGA · v3.0 FINAL`)

**Curso / Contexto:** English 5 (`ENG1205-5` · Prof. Javiera Ossa) — Universidad de O'Higgins (UOH)  
**Autor:** Pedro (Ingeniería Comercial · Administración de Empresas)  
**Build Activo:** **`v3.0-p11` (`OMEGA v3.0 FINAL` · Fases 1–11 Completadas y Auditadas)**

---

## 1. Historial de Versiones (Version History)

| Versión | Código / Fase | Fecha | Hitos y Cambios Principales |
| :--- | :--- | :--- | :--- |
| **`v1.0`** | Prototipo Monolítico Inicial | 2026-09 → 2026-11 | Primer concepto HTML único de campaña *Monthly Rescue Shield* (`$5k / $12k / $25k CLP`), eventos de verano en Rancagua y guion oral `< 2 min` (`35% → 65%` retención). |
| **`v2.0`** | Arquitectura Modular (Fases 1–5) | 2026-11-28 | Reescritura modular ES (`fundacion-galgos-v2/`) + `build_portable.py` → `dist/index.html`, estética *Ultra-Light Soft Glass*, Google Sans, bilingüe `EN \| ES`, Simulador Financiero (`$1.102.500 CLP` base vet), Mapa interactivo de Chile, Anatomía del Galgo, Slider Día 1→60, Tienda Vectorial (8 SKUs + Studios), Campaña Verano (6 eventos + SMART Dashboard), Canvas Footage Studio 60fps `deltaTime` y Hub Ley 21.020 / Fiscalía RUC. |
| **`v2.1`** | Release Completo (Fase 6) | 2026-11-28 | Alianzas RSE en vivo, Galería `#RunFreeArt2026` con likes, Muro Comunitario, Registro de Sesión, las 9 adopciones reales de `galgos.cl` (2019–2023), Modal de Adopción Ley 21.020, Acordeón FAQ oficial, cronómetro `02:00` y Q&A condicionales en Modo Pitch, favicon SVG y `@media print`. |
| **`v2.2`** | **`EPSILON`** (Fase 7) | 2026-11-28 | Auditoría profunda (fix timer Pitch en `Esc`/backdrop, 14 `placeholder` bilingües, limpieza CSS), **Tema Claro 2.0**, barra hairline de lectura, **Mobile Floating Dock**, colapso navbar `1080px`, Equivalencia del Café Diario, 2 nuevos perros (*Merlín II* y *Nube* → 6 en *La Manada*, 30 SVGs), Ruta de Adopción 4 pasos, 3 Equipos de Voluntariado, Línea de Tiempo 2018–2026 y 4 Clínicas Aliadas. |
| **`v3.0-p8`** | **`OMEGA`** (Fase 8) | 2026-11-28 | **Hotfix 8.0** en `modules/subscriptions.js`. **Motor de Lealtad (`data/loyalty.js`)** con *Puntos Galgo* (`10 pts / $1.000 CLP`), multiplicadores (`1.0×` / `1.5×` / `2.0×`), rangos (*Corredor → Guardián → Embajador*) y 4 canjes. **Member Control Center (`modules/memberPanel.js`)** con 4 pestañas (*Resumen, Historial/Compras, Mis Eventos con Check-in QR Demo `+150 pts`, Canjes*) y preset Demo 1 clic. |
| **`v3.0-p9`** | **`OMEGA`** (Fase 9) | 2026-11-28 | **Concept Cart & Live Points Checkout Demo (`modules/cartConcept.js`):** Cálculo en vivo de puntos por ítem y por pedido, pills `+pts` en tienda, selector/input de **Cupones de Puntos** (`GALGO3K-DEMO`), comparador Guardián `15% OFF + 1.5× pts`, llenado Demo 1 clic y **Modal de Comprobante de Impacto & Puntos (`#orderReceiptModal`)** enlazado al Member Panel. |
| **`v3.0-p10`** | **`OMEGA`** (Fase 10) | 2026-11-28 | **Merch Designer 2.0 & PoC Project Generator (`modules/merchLab.js`):** 5 soportes vectoriales configurables (*Polera Orgánica, Hoodie Solidario, Tote 12oz, Collar Martingale 4cm, Abrigo Polar*), texto personalizado en vivo, escala (`S/M/L`), posición, frente/espalda, generador de **Proyectos PoC** con SKU autogenerado, escandallo por lote (`50 / 100 / 300 u.`), margen CLP, equivalencia clínica, galería de PoCs guardados (2 precargados + ilimitados) y exportación directa a **`.md` (Obsidian)**, **`.json`** y lámina **Tech-Pack `.png`**. Fix QA: badge `+pts` agregado también en Product Quick-View. |
| **`v3.0-p11`** | **`OMEGA v3.0 FINAL`** (Fase 11 · Actual) | 2026-11-28 | **Pitch Mode 2.0 & Separación Donor View vs. Executive Deck:** Limpieza integral de la vista pública del donante (sin jerga SMART, FEP, `30%`, `60fps deltaTime`, registros de sesión ni etiquetas dev; `#impact` convertido en **Transparencia a Libro Abierto** limpio para donantes; botón Pitch discreto). Nuevo **`Pitch Mode 2.0` (`core/pitchMode.js`)** multipestaña de 4 vistas: **1) Tesis & Impacto**, **2) Simulador Financiero 12m** (slider `50→500`, donut, curva 65% vs 35%), **3) Verano SMART & Unit Economics de PoC Merch**, **4) Sala de Defensa** (Timer `02:00`, 4 respuestas condicionales Q&A y controles 1-clic de demo). |

---

## 2. Arquitectura Final (`OMEGA v3.0` · 22 módulos JS)

```text
fundacion-galgos-v2/
├── index.html                  # Vista Donante limpia (Tema Claro 2.0) + Modales Member/Cart/Receipt/Pitch 2.0
├── main.js                     # Bootstrap reactivo (12 módulos funcionales)
├── build_portable.py           # Compilador IIFE a dist/index.html (offline / file://)
├── MASTER_MEMORY_v2.md         # Memoria maestra con Historial Completo (v1.0 → v3.0 FINAL)
├── ROADMAP_v3_MEMORY.md        # Plan maestro v3.0 (Fases 8–11 completadas)
├── data/
│   ├── foundation.js           # 6 galgos, 9 adopciones reales, 5 regiones, anatomía, 4 pasos adopción
│   ├── commerce.js             # Planes ($5k/$12k/$25k), 8 SKUs, tiers RSE, asignación CLP
│   ├── campaign.js             # Verano Dic–Feb, 6 eventos, encuesta, 3 equipos voluntariado
│   ├── institutional.js        # Merlín 2018, línea de tiempo, 4 clínicas, RUC, 6 docs, 6 FAQs
│   └── loyalty.js              # [Fase 8] Motor Puntos Galgo, multiplicadores, rangos, canjes, Demo Preset
├── core/
│   ├── store.js                # Estado persistente (fgc_omega_v3_0_state) + loyalty + pocProjects + pitchTab
│   ├── i18n.js                 # Diccionario bilingüe EN | ES limpio de jerga técnica en Donor View
│   ├── ui.js                   # Formateo CLP, toast, barra lectura, onOverlayClose()
│   └── pitchMode.js            # [Fase 11] Pitch Mode 2.0 Deck Ejecutivo 4 pestañas + Timer 02:00 + Q&A
└── modules/
    ├── subscriptions.js        # Planes, Café Diario, Wallet PNG + bono +250 pts
    ├── memberPanel.js          # [Fase 8] Centro de Control del Miembro (4 pestañas + QR Check-in + Canjes)
    ├── cartConcept.js          # [Fase 9] Carrito Concepto, Cupones, Demo 1-clic & Comprobante Post-Compra
    ├── merchLab.js             # [Fase 10] Diseñador Merch 2.0 (5 soportes) + PoC Generator (.md/.json/.png)
    ├── boutiqueStudios.js      # 8 SKUs (+pts en tarjeta y Quick-View) + Dress Your Galgo Studio
    ├── simulator.js            # [Fase 11] Transparencia pública (#impact) + Simulador 12m en Pitch Mode 2.0
    ├── mapAndGuide.js          # Mapa poligonal Chile + Anatomía + Slider Día 1→60
    ├── packAndStories.js       # La Manada (6) + Ruta Adopción + 9 historias reales
    ├── campaignHub.js          # 6 eventos (+50 pts RSVP / +100 pts Art), RSE locales & Squads
    ├── mediaStudio.js          # Reels Interactivos Canvas + PNG Asset Kit + Galería + Muro
    └── institutionalHub.js     # Merlín + Timeline + Clínicas + RUC + Docs + FAQ
```
