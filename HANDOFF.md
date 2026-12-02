# HANDOFF.md — Estado de Continuidad (`v4-atelier`)

1. **Rama y versión activa:** `v4-atelier` (`OMEGA v4.0-atelier` — Bloque 2 completado; `main` congelado en `v3.7`).
2. **Qué se completó en esta sesión (Bloque 2 · Fases W3–W5):**
   - Refactorizado el sistema de diseño en `styles/tokens.css`, `styles/base.css`, `styles/components.css` y la capa arquitectónica `styles/atelier-v4.css`.
   - Aplicada **regla 60-30-10 estricta** (60% alabastro calmo, 30% estructura neutra con doble bisel concéntrico $n=4$, 10% acento principal `--teal`; lima y coral restringidos a estados semánticos).
   - Corregida usabilidad móvil nativa: zonas táctiles mínimas `44×44px` (`.btn`, `.btn-sm`, `.close-btn`, `.qty-btn`, `.menu-toggle`, `.dock-btn`, filtros y FAQ), inputs `>= 16px` (`1rem`), `-webkit-tap-highlight-color: transparent`, `100dvh`, Drawer Liquid Glass (`<= 1140px`) y modo **10-Foot UI / Smart TV** (`@media (min-width: 1920px)` + `:focus-visible`).
   - Reemplazadas las grillas simétricas en Pilares, Planes, Campaña de Verano y Documentos por **Bento Grids asimétricos** y eliminada la tipografía arcoíris del Hero.
   - Actualizado `build_portable.py` a `OMEGA v4.0-atelier` (23 JS + 5 CSS) y unificadas etiquetas de versión.
3. **Qué falta por ejecutar (Siguiente paso exacto):**
   - **Bloque 3 (Fases W6–W7):** Implementar módulo de **Input UX chileno en vivo** (separador de miles `20.000` + `inputmode="numeric"` + bloqueo `beforeinput`, ejemplos solo en `placeholder`) y micro-interacciones calibradas / View Transitions API respetando `prefers-reduced-motion`.
4. **Decisiones abiertas:** Dominio propio (Fase 15.3) se conecta al fusionar `v4-atelier` → `main` tras Bloque 5.
5. **Verificación pendiente por el usuario:** Aplicar `v4.0-block2` en rama `v4-atelier` desde Termux y verificar en navegador el nuevo layout 60-30-10 y los targets táctiles.
6. **Riesgos conocidos:** Mantener `index.html` con el `<link rel="stylesheet" href="./styles/atelier-v4.css" />` inyectado antes de correr `build_portable.py` (incluido en el comando de Termux).
