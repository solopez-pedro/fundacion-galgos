# DESIGN-SPEC.md — Fundación Galgos Chile (`OMEGA v5.0-atelier-3.1`)

- **Versión & Estándar:** `OMEGA v5.0-atelier-3.1` · **WebAtelier v3.1.0** (*Optical Craft & Physical Lighting*, *Spatial Studio Glass & Micro-Telemetry*, 10 Reglas Anti-Slop v3.0 y correcciones de raíz v3.1).
- **Rama de trabajo:** `feat/v5-atelier-3.1-rebuild` (PR hacia `main`).
- **Identidad de marca preservada (60-30-10):**
  - **60% Lienzo alabastro diurno:** `--bg-canvas: #FCFDFC`, `--bg-soft: #F3F7F6`, `--bg-elevated: #FFFFFF`, `--bg-surface-recessed: #EFF4F3`.
  - **30% Tinta petrol profunda y superficies neutras:** `--bg-deep: #092129`, `--text-primary: #092129`, `--text-secondary: #314C57`, `--text-muted: #56707B`, hairlines petrol `rgba(9, 33, 41, 0.08–0.15)`.
  - **10% Acento interactivo principal único:** `--teal: #0B585B`, `--teal-hover: #084547`, `--teal-deep: #073438`, `--teal-bright: #127B7E`.
  - **Semánticos estrictos (no decorativos):** `--coral: #D9551E` / `--coral-deep: #9A370F` / `--coral-hover: #802C0B` (alertas Ley 21.020 y urgencia); `--acid: #C4F052` / `--acid-deep: #2E4700` / `--acid-ink: #092129` (estado lealtad / wallet / multiplicador).

---

## 1. Arquitectura Canónica del `<header>` y `<nav>` Único en el DOM

Para eliminar la duplicación de `<nav>` detectada en la auditoría (`<nav id="navLinks">` + `<nav class="mobile-dock">`):
- Existe **exactamente 1 elemento `<nav>`** en todo el documento: `<nav class="nav-links" id="navLinks" aria-label="Main navigation">`.
- En escritorio (`> 1140px`), `#navLinks` se muestra inline dentro de `.navbar` (sin duplicar enlaces).
- En móvil/tablet (`<= 1140px`), el **mismo `#navLinks`** actúa como drawer desplegable flotante anclado dinámicamente relativo a `.navbar` (`top: calc(100% + var(--space-2))`, eliminando `top: 65px` / `top: 80px` hardcodeados).
- Cuando está cerrado en móvil (`<= 1140px`), `#navLinks` aplica `visibility: hidden` + atributo HTML `inert` gestionado por `core/ui.js` (cero tabulación hacia enlaces ocultos). Al abrirse: remueve `inert`, aplica `visibility: visible`, activa *focus trap*, permite cierre con `Escape` y clic externo, y restaura foco en `#menuToggle`.
- La barra inferior móvil de accesos rápidos deja de ser un `<nav>` duplicado y pasa a ser `<div class="mobile-dock" role="toolbar" aria-label="Mobile quick actions">`.
- Todos los controles del header llevan atributos ARIA sincronizados:
  - `#menuToggle`: `aria-expanded="false"`, `aria-controls="navLinks"`.
  - Botones `EN | ES`: `aria-pressed="true|false"` sincronizado en `core/i18n.js` / `main.js`.
  - `<a class="skip-link" href="#main-content">`: primer elemento enfocable del `<body>`.

```html
<div class="navbar-wrap">
  <header class="navbar">
    <a href="#top" class="brand">
      <span id="brandLogoSlot" class="brand-logo-slot" aria-hidden="true"></span>
      <span class="brand-copy">
        <span class="brand-name">Fundación Galgos Chile</span>
        <span class="brand-sub" data-i18n="brandSub">Rescue · Care · Adopt</span>
      </span>
    </a>

    <nav class="nav-links" id="navLinks" aria-label="Main navigation">
      <a href="#plans" class="nav-link" data-i18n="navDonate">Donate</a>
      <a href="#impact" class="nav-link" data-i18n="navSim">Transparency</a>
      <a href="#map" class="nav-link" data-i18n="navNetwork">Network</a>
      <a href="#pack" class="nav-link" data-i18n="navPack">The Pack</a>
      <a href="#shop" class="nav-link" data-i18n="navShop">Boutique</a>
      <a href="#events" class="nav-link" data-i18n="navSummer">Summer</a>
      <a href="#about" class="nav-link" data-i18n="navAbout">Ley 21.020</a>
    </nav>

    <div class="nav-actions">
      <div class="lang-toggle" role="group" aria-label="Language switcher">
        <button type="button" class="lang-btn active" data-set-lang="en" aria-pressed="true">EN</button>
        <button type="button" class="lang-btn" data-set-lang="es" aria-pressed="false">ES</button>
      </div>
      <button type="button" class="pitch-pill" id="pitchModeBtn" data-i18n="pitchBtn" title="Open Executive Pitch Deck (Press P)">Impact</button>
      <button type="button" class="member-pill" id="openMemberBtn" aria-label="Open Member Control Center" aria-controls="memberModal" aria-expanded="false">
        <span data-i18n="memberBtn">Member</span> <span class="member-pts-chip" id="navMemberPts">0</span>
      </button>
      <button type="button" class="bag-pill" id="openBagBtn" aria-label="Open Rescue Bag" aria-controls="bagDrawer" aria-expanded="false">
        <span data-i18n="bagLabel">Bag</span> <span class="bag-count" id="bagCount">0</span>
      </button>
      <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle Menu" aria-controls="navLinks" aria-expanded="false">☰</button>
    </div>
  </header>
</div>
```

---

## 2. Presupuesto Estricto de `backdrop-filter: blur()` (Máximo ≤ 10 Superficies Flotantes)

Se erradica el *Frosted Glass* indiscriminado en tarjetas de contenido (21 declaraciones actuales -> **7 superficies flotantes autorizadas**):

| # | Superficie Flotante (Selector) | Capa Liquid Glass (4 Capas) |
| :-: | :--- | :--- |
| 1 | `.navbar` | Cabecera flotante sticky |
| 2 | `.nav-links.open` (`<= 1140px`) | Drawer de navegación móvil (alta opacidad `>= 0.94` para legibilidad) |
| 3 | `.mobile-dock` (`<= 600px`) | Dock inferior flotante móvil |
| 4 | `.backdrop` | Velo de fondo detrás de modales/drawer (`blur(8px)`) |
| 5 | `.glass-modal` | Diálogos flotantes (Pitch Mode, Member Panel, Formularios, Lector) |
| 6 | `.glass-drawer` | Drawer lateral Bolsa de Rescate |
| 7 | `.toast` | Notificación flotante temporal |
| 8 | `.ba-pill` | Etiquetas flotantes sobre comparador visual Día 1 -> Día 60 |

**Prohibido `backdrop-filter`** en: `.glass-card`, `.shield-widget`, `.pillar-card`, `.plan-card`, `.btn-glass`, `.kpi-chip`, `.csr-banner`, `.doc-card`, `.event-card`, `.product-card`. Todas esas superficies usan alabastro sólido/elevado (`--bg-elevated` / `--surface-card-bg`) con iluminación física arriba-izquierda (`--elevation-convex` / `--elevation-bevel-card`).

---

## 3. Plan del Pase Sustractivo en 2 Rondas (Anti-Slop v3.0 + Paridad 100% `i18n`)

### Ronda 1 — Ruido Estructural y Badges Decorativos (Reglas #1, #6, #7, #8)
1. **Badges solo para excepciones (#6):**
   - Reemplazar las 10 `.badge-pill` decorativas de encabezados de sección (`plansBadge`, `simBadge`, `mapBadge`, `guideBadge`, `packBadge`, `shopBadge`, `eventsBadge`, `mediaBadge`, `aboutBadge`) por filetes editoriales limpios (`.section-kicker`, sin caja pill ni borde).
   - Mantener `.badge-pill` **exclusivamente** para excepciones reales:
     - Alerta urgente Ley 21.020 (`#dangerAlertModal` · `badge-pill danger`).
     - Único plan destacado (`plan-ribbon` en Galgo Guardian `$12.000`).
     - Estados de excepción reales en tarjetas (ej. rehabilitación veterinaria urgente / hogar temporal urgente / cupón activo).
   - Eliminar badges redundantes en tarjetas normales de pilares, documentos, eventos normales, modales no urgentes y listado de clínicas.
2. **Cero bordes laterales gruesos (#1):**
   - Eliminar los 4 `border-left: 3px/4px/5px solid var(--teal)` de `sections.css` y `atelier-v4.css`. Reemplazar por espaciado Gestalt (`--gap-inner < --gap-outer`), tipografía y divisores hairline `1px`.
3. **Cero `style="..."` inline en `index.html`:**
   - Migrar los 157 atributos `style="..."` de `index.html` a clases utilitarias/semánticas limpias en CSS (`styles/components.css`, `styles/sections.css`, `styles/atelier-v4.css`), manteniendo `0` colores literales fuera de `styles/tokens.css`.
4. **CLS = 0 (#7):**
   - Dimensiones explícitas (`width`/`height` o `aspect-ratio`) en `#brandLogoSlot`, `#chileMapSvgSlot`, `#anatomySvgSlot`, `.ba-viewport`, `#merchLabSvgSlot`, `#dressSvgSlot`, `#footageCanvas`, tarjetas de productos SVG y `.wallet-card`.
5. **Filas clickeables completas (#8):**
   - Clínicas veterinarias (`#partnerClinicsGrid`), Documentos oficiales (`#institutionalDocsGrid`), y filas de historial/acciones del Panel de Miembro se presentan como filas/tarjetas interactivas completas (`<button>` o `role="button" tabindex="0"`) con chevron discreto (`›`), sin micro-enlaces aislados `"Ver"`.

### Ronda 2 — Copy Redundante y Paridad `i18n` (Reglas #2, #4, #5)
1. **Recorte de subtítulos obvios y relleno:**
   - En `#quickShield`: eliminar subtítulo redundante `shieldSub` (*"100% open-book CLP allocation."*) — el desglose interactivo de impacto ya lo muestra.
   - En encabezados de secciones autoexplicativas (`#impact`, `#events`, `#social`): acortar descripciones largas a una sola línea útil orientada a la acción o retirar muletas redundantes.
   - En `#communityPollList` y `#donorWall`: eliminar descripciones obvias bajo encabezados claros.
   - En modales de formulario (`#fosterModal`, `#csrModal`, `#artContestModal`, `#adoptionModal`): eliminar el badge decorativo repetido sobre el `<h2>` cuando el título ya comunica el propósito.
2. **Regla estricta de paridad `i18n` (`core/i18n.js`):**
   - Toda clave `data-i18n` eliminada de `index.html` (si no es usada por JS) se retira simétricamente de `DICT.en` y `DICT.es` para mantener **100% de paridad (`EN === ES`, `0` faltantes, `0` huérfanas)** y validar `python build_portable.py`.

---

## 4. Cero Modales Anidados (Regla #3)

Se garantiza estructuralmente que **nunca** existan dos modales o diálogos apilados simultáneamente:
1. **Invariante en `core/ui.js` (`openOverlay`):**
   - Antes de abrir cualquier `.backdrop`, `openOverlay(id)` cierra limpiamente cualquier otro `.backdrop.open` distinto de `id` (manteniendo `lastFocusedEl` del disparador original de la página para restaurar foco al cerrar todo).
2. **Recibo de Compra Inline dentro de Bolsa de Rescate (`modules/cartConcept.js`):**
   - Al completar un pedido en `#bagDrawer`, la confirmación de orden, desglose CLP, Puntos Galgo ganados y estado de envío a Google Sheets se renderizan **inline dentro de `#bagDrawer`** (alternando la vista del cuerpo del drawer entre carrito y recibo), eliminando el salto hacia `#orderReceiptModal`.
   - El nodo `#orderReceiptModal` puede permanecer como contenedor no utilizado o ser retirado si nada lo invoca; nunca se apila sobre `#bagDrawer`.
3. **Acciones desde Pitch Mode (`core/pitchMode.js`) y Member Panel (`modules/memberPanel.js`):**
   - Confirmaciones, reseteos, canjes de cupones, check-ins y exportación de estado se muestran inline dentro del modal activo (y con notificación `.toast`), jamás abriendo `confirm()`, `alert()` ni un segundo modal encima.
   - Si el usuario solicita navegar explícitamente desde Pitch Mode hacia Member Panel o Bolsa de Rescate, el overlay actual se cierra completamente antes de abrir la vista destino (transición de nivel 1 a nivel 1, jamás apilado).

---

## 5. Iluminación Física, Micro-Telemetría y Matriz de Contraste WCAG 2.2 AA

- **Luz única arriba-izquierda (`145deg` / bisel `135deg`):** sombras tintadas petrol `rgba(9, 33, 41, ...)` (cero negro puro, cero neón), cavidades `inset` en inputs/tracks/segmentados, y radios concéntricos `R_inner = max(4px, R_outer - pad)`.
- **Micro-telemetría táctil sin dependencias:**
  - KPIs bicolores: cifra en `--text-primary` + unidad en `--text-muted` con `font-variant-numeric: tabular-nums`.
  - Barra de progreso hacia la meta de **210 socios mensuales** con pista cóncava `--bg-surface-recessed` y relleno `--teal` de alto contraste.
  - Centrado óptico en íconos asimétricos (`--optical-chevron-x`, `--optical-arrow-x`, `--optical-play-x`).
- **`:focus-visible` sin `scale()` fuera de Smart TV:** `transform: scale(...)` en `:focus-visible` existe **exclusivamente** dentro de `@media (min-width: 1920px)`.
- **Contraste verificado matemáticamente >= 4.5:1 en todos los estados:**
  - `#092129` sobre `#FCFDFC`: **16.33:1** (AAA)
  - `#314C57` sobre `#FCFDFC`: **8.95:1** (AAA)
  - `#56707B` sobre `#EFF4F3`: **4.73:1** (AA)
  - `#FFFFFF` sobre `--teal` (`#0B585B`): **8.20:1** (AAA) · `:hover` `--teal-hover` (`#084547`): **10.76:1** (AAA)
  - `#FFFFFF` sobre `--coral-btn-bg` (`#9A370F`): **7.17:1** (AAA) · `:hover` `--coral-btn-hover` (`#802C0B`): **9.20:1** (AAA)
  - `#092129` sobre `--acid` (`#C4F052`): **12.63:1** (AAA) · `:hover` `--acid-hover` (`#B3E23B`): **10.99:1** (AAA)
  - `--coral-deep` (`#9A370F`) sobre `--coral-soft`: **6.41:1** (AA)
  - `--acid-deep` (`#2E4700`) sobre `--acid-soft`: **9.54:1** (AAA)
  - `--aqua-deep` (`#08686A`) sobre `--aqua-soft`: **5.74:1** (AA)
  - `--danger-deep` (`#B91C1C`) sobre `--danger-soft`: **5.58:1** (AA)
  - `--success-deep` (`#116630`) sobre `--success-soft`: **6.26:1** (AA)

---

## 6. Propiedad Exclusiva de Archivos (Fase B en Paralelo)

| Worker | Propiedad Exclusiva | Prohibido Tocar |
| :--- | :--- | :--- |
| **Worker 1 (`html-i18n`)** | `index.html`, `core/i18n.js` | `styles/*`, `core/formBridge.js`, `core/inputUX.js`, `modules/*` |
| **Worker 2 (`visual-css`)** | `styles/base.css`, `styles/components.css`, `styles/sections.css`, `styles/atelier-v4.css` | `styles/tokens.css`, `index.html`, `*.js` |
| **Worker 3 (`interaction-js`)** | `core/ui.js`, `core/store.js`, `core/pitchMode.js`, `main.js`, `modules/*` | `core/formBridge.js`, `core/inputUX.js`, `core/i18n.js`, `index.html`, `styles/*` |
| **Worker 4 (`qa-memory`)** | `scripts/anti-ai-dom-auditor.js`, `scripts/validate-18d.js`, `.github/workflows/qa-build.yml`, `README.md`, `AGENTS.md`, `llms.txt`, `robots.txt`, `sitemap.xml`, `docs/memory/*` | `index.html`, `styles/*`, `core/*`, `modules/*`, `main.js` |
