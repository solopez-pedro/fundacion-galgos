# DESIGN-SPEC.md — Fundación Galgos Chile (`OMEGA v4.0-atelier`)

- **Ruta aprobada:** Camino B (Architectural) sobre rama `v4-atelier`.
- **Producción protegida:** Rama `main` congelada en `OMEGA v3.7`.
- **Universo visual:** Apple Minimalist Editorial (Tema Claro 2.0 refinado con 60-30-10 estricto).

## 1. Sistema de Color (60-30-10)
- **60% Lienzo:** `--bg-canvas: #FCFDFC`, `--bg-soft: #F3F8F6`, `--bg-elevated: #FFFFFF`.
- **30% Estructura & Tinta:** `--text-primary: #092129`, `--text-secondary: #33505B`, `--text-muted: #58727D`, bordes neutros `rgba(9, 33, 41, 0.085)`.
- **10% Acento Interactivo Principal:** `--teal: #0B585B` / `--teal-bright: #127B7E`.
- **Estados Semánticos (no decorativos):** `--acid` (éxito / multiplicador lealtad), `--coral` (urgencia rescate / Ley 21.020), `--danger` (alertas críticas).

## 2. Tipografía & Geometría
- **Display:** `Outfit` (`clamp()` fluido, `text-wrap: balance`).
- **Cuerpo / UI:** `Plus Jakarta Sans` (`font-variant-numeric: tabular-nums` en montos CLP y KPIs).
- **Doble bisel concéntrico:** Radio exterior = Radio interior + padding (`22px` card / `14px` sub-bloque / `8px` gap interno).
- **Anti-Cliché:** Sustituir grillas simétricas uniformes por **Bento Grids asimétricos** en Pilares, Campaña y Pitch Mode; reducir densidad de `.badge-pill` a máximo 1 badge funcional por tarjeta.

## 3. Mapa de Conectividad Real (Zero Dead UI — 7/7 a Google Sheets)
| Flujo | `formType` | Destino en `Respuestas` |
| :--- | :--- | :--- |
| Alerta Ley 21.020 | `danger_alert_ley21020` | `Alerta Ley 21.020` |
| Hogar Temporal / Voluntariado | `foster_application` | `Hogar Temporal` |
| Postulación Adopción | `adoption_application` | `Adopción` |
| Auspicio RSE | `csr_pledge` | `Auspicio RSE` (suma Monto CLP) |
| Escudo Mensual / Aporte Único | `subscription_intent` / `onetime_gift_intent` | `Suscripción / Aporte` (suma Monto CLP) |
| Bolsa de Rescate / Tienda | `boutique_order` | `Pedido Tienda` (suma Monto CLP) |
| Concurso `#RunFreeArt2026` | `art_contest_entry` | `Concurso #RunFreeArt` |

## 4. Bloques de Implementación
- **Bloque 1 (Completado):** Memoria persistente + conexión 7/7 a Google Sheets + `deploy.sh` seguro por rama.
- **Bloque 2 (Siguiente):** Refactor CSS 60-30-10, HTML5 semántico, Bento Grids, táctil `>= 44px`, inputs `>= 16px`, Drawer Liquid Glass y modo 10-foot UI.
- **Bloque 3:** Input UX chileno en vivo (separador de miles + `beforeinput`), micro-interacciones calibradas y `prefers-reduced-motion`.
- **Bloque 4:** `llms.txt`, `robots.txt` generativo, Schema.org JSON-LD (`NGO` + `FAQPage`) y auditor Anti-AI DOM en GitHub Actions.
- **Bloque 5:** Validación 18 dimensiones QA, cierre `HANDOFF.md` y merge a `main` + dominio Student Pack (Fase 15.3).
