# Fundación Galgos Chile — Monthly Shield & Loyalty Hub (`OMEGA v5.0-atelier-3.1`)

[![Live Site](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0B585B?style=for-the-badge)](https://solopez-pedro.github.io/fundacion-galgos/)
[![Pitch Mode](https://img.shields.io/badge/Pitch_Mode_2.0-ENG1205--5-9A370F?style=for-the-badge)](https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis)
[![WebAtelier QA](https://img.shields.io/badge/WebAtelier_v3.1.0-18%2F18_Static_PASS-C4F052?style=for-the-badge&labelColor=092129)](./docs/memory/qa-report-18d.md)
[![Zero Dead UI](https://img.shields.io/badge/Live_Google_Sheets-7%2F7_Forms_Connected-116630?style=for-the-badge)](./core/formBridge.js)

Plataforma web interactiva bilingüe (**EN | ES**) diseñada como proyecto capstone de **Ingeniería Comercial (UOH — ENG1205-5)** para **Fundación Galgos Chile**, re-arquitecturada bajo el estándar **WebAtelier v3.1.0** (*Optical Craft & Physical Lighting*, *Spatial Studio Liquid Glass ≤ 10 superficies flotantes*, *Single `<nav>`*, *Zero Nested Modals*, *Anti-Slop v3.0*, *WCAG 2.2 AA ≥ 4.5:1 verificado matemáticamente*, *Input UX chileno en vivo* y *SEO/AEO/GEO/LLMO*) para transformar donaciones esporádicas en suscripciones recurrentes (*Escudo Mensual*) y elevar la retención de donantes del **35% al 65%**.

---

## Accesos Rápidos

* **Vista Pública (Donantes y Socios):** [https://solopez-pedro.github.io/fundacion-galgos/](https://solopez-pedro.github.io/fundacion-galgos/)
* **Modo Defensa Oral (`ENG1205-5` · Inglés + Demo cargada + Pitch abierto):** [https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis](https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis)
* **Especificación de Diseño (`v3.1.0`):** [`DESIGN-SPEC.md`](./DESIGN-SPEC.md)
* **Contexto Canónico LLM (`llms.txt`):** [https://solopez-pedro.github.io/fundacion-galgos/llms.txt](https://solopez-pedro.github.io/fundacion-galgos/llms.txt)
* **Reporte QA 18 Dimensiones:** [`docs/memory/qa-report-18d.md`](./docs/memory/qa-report-18d.md)
* **Versión Portable Offline (1 archivo autocontenido):** [`dist/index.html`](./dist/index.html)

---

## Arquitectura & Pilares (`OMEGA v5.0-atelier-3.1`)

| Pilar / Módulo | Qué resuelve |
| :--- | :--- |
| **Optical Craft & Physical Lighting (`styles/tokens.css`, `atelier-v4.css`)** | Luz única arriba-izquierda (`145deg` / bisel `135deg`), regla estricta **60-30-10** (alabastro `#FCFDFC`, tinta petrol `#092129`, único acento `--teal: #0B585B`), **0 colores literales** fuera de `tokens.css`, **0 `style="..."` inline** en `index.html`, **0 bordes laterales gruesos** y presupuesto estricto de `<= 10` superficies flotantes con `backdrop-filter`. |
| **Single `<nav>` & Zero Nested Modals (`core/ui.js`, `modules/cartConcept.js`)** | Exactamente **1 `<nav>`** en todo el DOM (inline en escritorio y drawer flotante dinámico con `inert` + *focus trap* en móvil, eliminando `top: 65px/80px`), `.mobile-dock` semántico como `<div role="toolbar">`, cierre mutuo garantizado de `.backdrop.open` y recibo de compra renderizado **inline dentro de `#bagDrawer`**. |
| **WCAG 2.2 AA & Micro-Telemetría (`styles/tokens.css`, `base.css`)** | Contraste verificado matemáticamente **`>= 4.5:1`** en los 19 pares de color (normal, `:hover`, píldoras y superficies suaves; mínimo `4.73:1`), `:focus-visible` con `scale()` restringido exclusivamente a Smart TV (`>= 1920px`), KPIs bicolores `tabular-nums`, barra cóncava de meta `210` socios y **CLS = 0**. |
| **Input UX Chileno en Vivo (`core/inputUX.js`)** | Formateo automático de miles (`15.000`) preservando el cursor, `inputmode="numeric"`, bloqueo estricto de letras/símbolos mediante `beforeinput`, `0` `<input type="number">`, sanitizador de RUC y monto personalizado CLP conectado en vivo a la Tarjeta Wallet PNG. |
| **7/7 Formularios Reales (`core/formBridge.js`)** | Conexión directa a Google Sheets (`Resumen` + `Respuestas`) con respaldo offline automático en `localStorage` para: *Alerta Ley 21.020*, *Hogar Temporal*, *Adopción*, *Auspicio RSE*, *Suscripción / Aporte*, *Pedido Tienda* y *Concurso `#RunFreeArt2026`*. |
| **Member Control Center & Puntos Galgo** | Motor de lealtad con multiplicadores (`1.0×` / `1.5×` / `2.0×`), historial de movimientos, Check-in QR demo y canjes con *Margin Guardrails* (`500 pts = $3.000 CLP` en compras desde `$20.000 CLP`, máx. 1 cupón/pedido, o **Canje Solidario de 1 Vacuna** sin fuga de caja). |
| **Merch Lab 2.0 & Pitch Mode 2.0** | Diseñador multi-soporte vectorial con calculadora de *unit economics* (`50 / 100 / 300 u.`) y deck ejecutivo de 4 pestañas (*Tesis*, *Simulador 12m*, *SMART & PoC*, *Sala de Defensa* con timer `02:00`, Q&A, transferencia `.json` y QR en vivo). |
| **SEO / AEO / GEO / LLMO & Auditoría WebAtelier v3.1.0** | Schema.org JSON-LD (`NGO` + `WebSite` + `FAQPage`), `llms.txt`, `robots.txt` permisivo para rastreadores generativos (`GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`), `sitemap.xml` y CI automatizado en GitHub Actions. |

---

## Atajos de Teclado en Vivo (Pitch Mode)

* **`P`** — Abrir / cerrar *Pitch Mode 2.0*.
* **`1` / `2` / `3` / `4`** — Saltar entre las 4 pestañas ejecutivas.
* **`Space`** — Iniciar / pausar el cronómetro `02:00`.
* **`R`** — Reiniciar cronómetro a `02:00`.
* **`D`** — Cargar escenario demo completo (Socio Guardián 640 pts + Carrito + Simulador en 210 socios).
* **`Esc`** — Cerrar modal activo y restaurar foco (Accesibilidad WCAG 2.2 AA).

---

## Compilación y Auditorías Automatizadas (WebAtelier v3.1.0)

```bash
python3 build_portable.py
for f in main.js core/*.js data/*.js assets/*.js modules/*.js scripts/*.js; do node --check "$f"; done
node scripts/anti-ai-dom-auditor.js
node scripts/validate-18d.js
```

El pipeline empaqueta los **24 módulos JS + 5 hojas CSS** en `dist/index.html`, verifica colisiones de símbolos, audita la paridad `100%` de claves `i18n` (`EN === ES`), valida `<= 10` superficies `backdrop-filter`, `1` `<nav>`, `0` modales anidados, `0` bordes laterales gruesos, `0` estilos inline y colores literales fuera de `tokens.css`, comprueba matemáticamente WCAG 2.2 AA (`>= 4.5:1`) y ejecuta las **18 dimensiones WebAtelier v3.1.0** en cada `push` y `pull_request` vía GitHub Actions.

---

**Autor:** Pedro López (`solopez-pedro`) · Ingeniería Comercial, Universidad de O'Higgins (UOH).
