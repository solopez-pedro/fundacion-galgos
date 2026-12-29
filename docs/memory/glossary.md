# Glossary — Fundación Galgos Chile (`OMEGA v5.0-atelier-3.1`)

- **Escudo Mensual (Monthly Shield):** Modelo de suscripción recurrente (`$5.000`, `$12.000`, `$25.000 CLP/mes` o monto personalizado) para cubrir la línea base veterinaria (`210 socios = 100%`).
- **Puntos Galgo:** Motor de lealtad con multiplicadores (`1.0×` / `1.5×` / `2.0×`) y *Margin Guardrails* para elevar retención del `35%` al `65%`.
- **Ley 21.020 (Ley Cholito):** Marco legal chileno de tenencia responsable y denuncia de maltrato animal con seguimiento RUC ante Fiscalía.
- **Zero Dead UI:** Regla WebAtelier que exige que cada formulario o botón ejecute una acción real verificable (`submitToFormBridge`) o declare explícitamente su rol de cálculo/simulación.
- **Optical Craft & Physical Lighting (WebAtelier v3.1.0):** Sistema de iluminación física única arriba-izquierda (`145deg` / bisel `135deg`) con sombras tintadas petrol, cavidades `inset`, radios concéntricos exactos (`R_inner = max(4px, R_outer - pad)`) y cero colores literales fuera de `styles/tokens.css`.
- **Spatial Studio Liquid Glass (`<= 10`):** Presupuesto estricto de capas `backdrop-filter` restringido únicamente a superficies flotantes (navbar, drawer móvil, dock, backdrop, modales, drawer carrito, toast, píldoras comparador), nunca en tarjetas de contenido.
- **Single `<nav>` + `inert`:** Patrón DOM de un único elemento `<nav>` compartido entre escritorio y móvil, que aplica `inert` + `visibility: hidden` al cerrarse para impedir foco de teclado sobre enlaces ocultos.
- **Zero Nested Modals (#3):** Invariante estructural que prohíbe apilar un modal sobre otro (máximo `1` `.backdrop.open` simultáneo; recibo de compra inline dentro de `#bagDrawer`).
- **Anti-Slop v3.0:** Conjunto de reglas sustractivas contra ruido visual: cero bordes laterales gruesos, máximo 3 `.badge-pill` solo para excepciones, filas clickeables completas, cero estilos inline y CLS = 0.
