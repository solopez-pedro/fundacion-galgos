# Fundación Galgos Chile — Monthly Shield & Loyalty Hub (`OMEGA v4.0-atelier`)

[![Live Site](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0B585B?style=for-the-badge)](https://solopez-pedro.github.io/fundacion-galgos/)
[![Pitch Mode](https://img.shields.io/badge/Pitch_Mode_2.0-ENG1205--5-D9551E?style=for-the-badge)](https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis)
[![WebAtelier QA](https://img.shields.io/badge/WebAtelier_v2.6.0-18%2F18_Static_PASS-C4F052?style=for-the-badge&labelColor=092129)](./docs/memory/qa-report-18d.md)
[![Zero Dead UI](https://img.shields.io/badge/Live_Google_Sheets-7%2F7_Forms_Connected-15803D?style=for-the-badge)](./core/formBridge.js)

Plataforma web interactiva bilingüe (**EN | ES**) diseñada como proyecto capstone de **Ingeniería Comercial (UOH — ENG1205-5)** para **Fundación Galgos Chile**, re-arquitecturada bajo el estándar **WebAtelier v2.6.0** (*Apple HIG 60-30-10*, *Bento Grids*, *Zero Dead UI*, *Input UX chileno en vivo* y *SEO/AEO/GEO/LLMO*) para transformar donaciones esporádicas en suscripciones recurrentes (*Escudo Mensual*) y elevar la retención de donantes del **35% al 65%**.

---

## Accesos Rápidos

* **Vista Pública (Donantes y Socios):** [https://solopez-pedro.github.io/fundacion-galgos/](https://solopez-pedro.github.io/fundacion-galgos/)
* **Modo Defensa Oral (`ENG1205-5` · Inglés + Demo cargada + Pitch abierto):** [https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis](https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis)
* **Contexto Canónico LLM (`llms.txt`):** [https://solopez-pedro.github.io/fundacion-galgos/llms.txt](https://solopez-pedro.github.io/fundacion-galgos/llms.txt)
* **Reporte QA 18 Dimensiones:** [`docs/memory/qa-report-18d.md`](./docs/memory/qa-report-18d.md)
* **Versión Portable Offline (1 archivo autocontenido):** [`dist/index.html`](./dist/index.html)

---

## Arquitectura & Pilares (`OMEGA v4.0-atelier`)

| Pilar / Módulo | Qué resuelve |
| :--- | :--- |
| **Apple HIG 60-30-10 & Bento Grids (`styles/atelier-v4.css`)** | Lienzo alabastro calmo (60%), estructura con doble bisel concéntrico $n=4$ (30%), acento interactivo petrol único (10%), Bento Grids asimétricos en escritorio y móvil, targets $\ge 44\times44\text{px}$, inputs $\ge 16\text{px}$ y modo **10-Foot Smart TV UI** (`1920px`). |
| **Input UX Chileno en Vivo (`core/inputUX.js`)** | Formateo automático de miles (`15.000`) preservando el cursor, `inputmode="numeric"`, bloqueo estricto de letras/símbolos mediante `beforeinput`, sanitizador de RUC y monto personalizado CLP conectado en vivo a la Tarjeta Wallet PNG. |
| **7/7 Formularios Reales (`core/formBridge.js`)** | Conexión directa a Google Sheets (`Resumen` + `Respuestas`) con respaldo offline automático en `localStorage` para: *Alerta Ley 21.020*, *Hogar Temporal*, *Adopción*, *Auspicio RSE*, *Suscripción / Aporte*, *Pedido Tienda* y *Concurso `#RunFreeArt2026`*. |
| **Member Control Center & Puntos Galgo** | Motor de lealtad con multiplicadores (`1.0×` / `1.5×` / `2.0×`), historial de movimientos, Check-in QR demo y canjes con *Margin Guardrails* (`500 pts = $3.000 CLP` en compras desde `$20.000 CLP`, máx. 1 cupón/pedido, o **Canje Solidario de 1 Vacuna** sin fuga de caja). |
| **Merch Lab 2.0 & Generador PoC** | Diseñador multi-soporte vectorial + calculadora de *unit economics* por lote (`50 / 100 / 300 u.`) con exportación a `.md`, `.json` y Tech-Pack `.png`. |
| **Pitch Mode 2.0 (Executive Deck)** | Separación estricta entre vista pública de donantes y deck ejecutivo de 4 pestañas (*Tesis*, *Simulador 12m*, *SMART & PoC*, *Sala de Defensa* con timer `02:00`, Q&A, transferencia `.json` y QR en vivo). |
| **SEO / AEO / GEO / LLMO & Auditoría Anti-AI** | Schema.org JSON-LD (`NGO` + `WebSite` + `FAQPage`), `llms.txt`, `robots.txt` permisivo para rastreadores generativos (`GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`), `sitemap.xml` y 3 gates automatizados en CI. |

---

## Atajos de Teclado en Vivo (Pitch Mode)

* **`P`** — Abrir / cerrar *Pitch Mode 2.0*.
* **`1` / `2` / `3` / `4`** — Saltar entre las 4 pestañas ejecutivas.
* **`Space`** — Iniciar / pausar el cronómetro `02:00`.
* **`R`** — Reiniciar cronómetro a `02:00`.
* **`D`** — Cargar escenario demo completo (Socio Guardián 640 pts + Carrito + Simulador en 210 socios).
* **`Esc`** — Cerrar modal activo y restaurar foco (Accesibilidad WCAG 2.2 AA).

---

## Compilación y Auditorías Automatizadas

```bash
python build_portable.py
node scripts/anti-ai-dom-auditor.js
node scripts/validate-18d.js
```

El pipeline empaqueta los **24 módulos JS + 5 hojas CSS** en `dist/index.html`, verifica colisiones de símbolos, audita las **209 claves `i18n`**, valida `<input type="number"> = 0`, comprueba los artefactos SEO/LLMO y ejecuta las **18 dimensiones WebAtelier v2.6.0** en cada `push` vía GitHub Actions.

---

**Autor:** Pedro López (`solopez-pedro`) · Ingeniería Comercial, Universidad de O'Higgins (UOH).
