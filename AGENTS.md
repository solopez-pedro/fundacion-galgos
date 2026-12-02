# AGENTS.md — Fundación Galgos Chile (`OMEGA v4.0-atelier`)

## Stack & Arquitectura
- **Frontend:** HTML5 semántico + CSS modular (`styles/tokens.css`, `base.css`, `components.css`, `sections.css`) + ES Modules vanilla cero dependencias (`core/`, `data/`, `modules/`, `assets/`).
- **Compilador & QA Gate:** `python build_portable.py` empaqueta los 23 módulos JS + 4 hojas CSS en `dist/index.html` y valida colisiones de símbolos, claves `i18n` (`209+`) y sintaxis JS con `node --check` (automático en GitHub Actions).
- **Backend Ligero (Zero Dead UI):** `core/formBridge.js` conecta los **7 flujos reales** del sitio (`Alerta Ley 21.020`, `Hogar Temporal`, `Adopción`, `Auspicio RSE`, `Suscripción / Aporte`, `Pedido Tienda`, `Concurso #RunFreeArt`) a Google Sheets (`Fundacion_Galgos_Formularios_Live`) vía Apps Script, con cola de respaldo offline en `localStorage`.
- **Despliegue:** Termux (`deploy.sh`) respeta la rama activa (`git rev-parse --abbrev-ref HEAD`). `main` es producción congelada (`v3.7`); `v4-atelier` aloja el rediseño Architectural (`Camino B`).

## Reglas Inquebrantables (WebAtelier v2.6.0)
1. **Regla 60-30-10:** 60% alabastro diurno (`#FCFDFC`), 30% superficies neutras con doble bisel concéntrico (`n = 4px`), 10% un único acento interactivo principal (`--teal: #0B585B`). Lima (`--acid`) y coral (`--coral`) quedan estrictamente para estados semánticos y alertas.
2. **Zero Dead UI:** Ningún botón o formulario simula envíos sin destino real. Todo envío pasa por `submitToFormBridge` o declara explícitamente su naturaleza de simulador de cálculo (ej. Simulador 12m en Pitch Mode).
3. **Móvil Nativo & 10-Foot UI:** Zonas táctiles mínimas `44×44px`, inputs `>= 16px` (sin zoom forzado iOS/Android), `-webkit-tap-highlight-color: transparent`, `dvh` y `:focus-visible` de alto contraste para teclado/D-Pad.
4. **Input UX Chileno:** Campos monetarios usan `type="text"` + `inputmode="numeric"` + separador de miles en vivo (`20.000`) + filtro `beforeinput`; ejemplos solo en `placeholder`, nunca en `value`.
5. **Idioma:** Bilingüe `EN | ES` en 100% de textos, SVGs y documentos descargables.
