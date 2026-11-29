# Fundación Galgos Chile — Fundraising & Loyalty Platform (`OMEGA v3.3`)

[![Live Site](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0F5D61?style=for-the-badge)](https://solopez-pedro.github.io/fundacion-galgos/)
[![Pitch Mode](https://img.shields.io/badge/Pitch_Mode_2.0-ENG1205--5-E36B36?style=for-the-badge)](https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis)
[![Build](https://img.shields.io/badge/Architecture-Zero--Dependency_ES_%2B_Offline_Bundle-C7F25A?style=for-the-badge&labelColor=09353B)](./dist/index.html)

Plataforma web interactiva bilingüe (**EN | ES**) diseñada como proyecto capstone de **Ingeniería Comercial (UOH — ENG1205-5)** para **Fundación Galgos Chile**, enfocada en transformar donaciones esporádicas en suscripciones recurrentes (*Escudo Mensual*) y elevar la retención de donantes del **35% al 65%**.

---

## Accesos Rápidos

* **Vista Pública (Donantes y Socios):** [https://solopez-pedro.github.io/fundacion-galgos/](https://solopez-pedro.github.io/fundacion-galgos/)
* **Modo Defensa Oral (`ENG1205-5` · Inglés + Demo cargada + Pitch abierto):** [https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis](https://solopez-pedro.github.io/fundacion-galgos/?lang=en&demo=1&pitch=thesis)
* **Versión Portable Offline (1 archivo autocontenido):** [`dist/index.html`](./dist/index.html)

---

## Arquitectura y Pilares (`OMEGA v3.3`)

| Módulo | Qué resuelve |
| :--- | :--- |
| **Escudo Mensual & Simulador 12m** | Suscripciones desde `$5.000 CLP/mes` (equivalencia de café diario), Tarjeta Digital Wallet PNG y simulador financiero (`210 socios = 100% línea base veterinaria`). |
| **Member Control Center & Puntos Galgo** | Motor de lealtad con multiplicadores (`1.0×` / `1.5×` / `2.0×`), historial de movimientos, Check-in QR demo y canjes con *Margin Guardrails* (`500 pts = $3.000 CLP` en compras desde `$20.000 CLP`, máx. 1 cupón/pedido, o **Canje Solidario de 1 Vacuna** sin fuga de caja). |
| **Concept Cart** | Cálculo en vivo de puntos a ganar, selector de cupones, comparador inteligente de ahorro Guardián (`15% OFF + 1.5× pts`) y comprobante de impacto clínico. |
| **Merch Lab 2.0 & Generador PoC** | Diseñador multi-soporte (5 productos vectoriales) + calculadora de *unit economics* por lote (`50 / 100 / 300 u.`) con exportación a `.md`, `.json` y Tech-Pack `.png`. |
| **Pitch Mode 2.0 (Executive Deck)** | Separación estricta entre vista pública de donantes y deck ejecutivo de 4 pestañas (*Tesis*, *Simulador 12m*, *SMART & PoC*, *Sala de Defensa* con timer `02:00`, Q&A, transferencia `.json` y QR en vivo). |

---

## Atajos de Teclado en Vivo (Pitch Mode)

* **`P`** — Abrir / cerrar *Pitch Mode 2.0*.
* **`1` / `2` / `3` / `4`** — Saltar entre las 4 pestañas ejecutivas.
* **`Space`** — Iniciar / pausar el cronómetro `02:00`.
* **`R`** — Reiniciar cronómetro a `02:00`.
* **`D`** — Cargar escenario demo completo (Socio Guardián 640 pts + Carrito + Simulador en 210 socios).
* **`Esc`** — Cerrar modal activo y restaurar foco (Accesibilidad AA).

---

## Compilación y QA Local

```bash
python build_portable.py
```

El compilador empaqueta los **22 módulos JS + 4 hojas CSS** en `dist/index.html`, ejecuta sanitización de scripts, detección de colisiones de símbolos, auditoría de las **209 claves `i18n`** y validación de sintaxis JS con `node --check` (automático en GitHub Actions en cada `push`).

---

**Autor:** Pedro López (`solopez-pedro`) · Ingeniería Comercial, Universidad de O'Higgins (UOH).
