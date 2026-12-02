# Component Inventory (`OMEGA v4.0-atelier`)

- `core/formBridge.js`: Cliente HTTP `fetch` con soporte Apps Script (`no-cors`) y Formspree (`cors`) + cola offline `localStorage`.
- `core/inputUX.js`: Motor de formateo numérico chileno en vivo (`15.000`), bloqueo estricto `beforeinput`, `inputmode="numeric"`, sanitizador RUC y `MutationObserver` automático.
- `core/ui.js`: Focus Trap AA, ARIA modales, scroll-spy, `withViewTransition` (View Transitions API) y scroll-reveal con guardia `prefers-reduced-motion`.
- `styles/atelier-v4.css`: Capa arquitectónica 60-30-10, Bento Grids (desktop y móvil), doble bisel concéntrico, estilos `.clp-input-wrap` y transiciones calibradas.
- `scripts/anti-ai-dom-auditor.js`: Auditor WebAtelier Anti-AI DOM + CLI Node.js (headings, gradientes, emojis, `<input type="number">`, JSON-LD, `llms.txt`, `robots.txt` e invariantes móvil/TV).
- `llms.txt`, `robots.txt`, `sitemap.xml`: Artefactos canónicos de descubrimiento para motores de búsqueda y modelos generativos (SEO / AEO / GEO / LLMO).
- `modules/subscriptions.js`: Selector mensual/único, monto personalizado CLP en vivo, equivalencia café diario, Tarjeta Wallet PNG y envío real (`subscription_intent` / `onetime_gift_intent`).
- `modules/cartConcept.js`: Bolsa de Rescate con Margin Guardrails (`500 pts = $3k`, mín. `$20k`, 1 cupón), recibo de impacto y envío real (`boutique_order`).
- `modules/campaignHub.js`: Calendario de verano, RSVP con Puntos Galgo, Auspicio RSE (`csr_pledge`) y Concurso `#RunFreeArt2026` (`art_contest_entry`).
- `modules/institutionalHub.js`: Origen Merlín, clínicas veterinarias, stepper Fiscalía RUC, lector/descarga de documentos y Adopción (`adoption_application`).
