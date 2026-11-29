# Fundación Galgos Chile — Master Memory & Roadmap v3.0 (`OMEGA / Post-EPSILON`)

**Autor:** Pedro (Ingeniería Comercial · Administración de Empresas, UOH)  
**Estado Base Actual:** Build `EPSILON` (`v2.2` · Fases 1–7 completadas y auditadas · 30 SVGs · 209 claves `EN|ES` · Tema Claro 2.0)  
**Próximo Ciclo:** `v3.0` — **Member Control Center + Loyalty Cart Demo + Merch Designer 2.0 & PoC Generator + Pitch-Ready Architecture**

---

## 1. Diagnóstico Estratégico (Cierre de `EPSILON` → Salto a `v3.0`)

### Lo que ya está consolidado (`v2.2 EPSILON`)
* Arquitectura modular ES (`fundacion-galgos-v2/`) + compilador `build_portable.py` hacia `dist/index.html` offline.
* Identidad **Tema Claro 2.0** (*Light Theme 2.0*), navegación responsiva (`1080px` tablet + **Mobile Dock** flotante `<= 600px`), 6 perros en *La Manada*, 9 adopciones históricas verificadas (`galgos.cl`), red nacional de 5 regiones, anatomía interactiva, tienda con 8 SKUs, 6 eventos de verano, estudio Canvas 60fps `deltaTime`, protocolo Ley 21.020 / Fiscalía RUC, 6 documentos oficiales y FAQ bilingüe.

### Deuda Técnica Detectada (Hotfix Obligatorio al iniciar Fase 8)
* **`modules/subscriptions.js` (`donorNameInput` listener):** En el parche de Fase 7, el bloque de `coffeeEquivGrid` se duplicó accidentalmente dentro del listener `input` de `#donorNameInput` (donde `lang` y `s` no están declarados en ese scope). **Acción:** eliminar el bloque duplicado en `initSubscriptions()` antes de montar nuevas funcionalidades y agregar chequeo de variables no declaradas al QA automatizado.

### Evolución Arquitectónica Clave en `v3.0`: Separación *Donor View* vs. *Pitch Mode*
En `v2.2`, la capa pública aún mezcla contenido emocional para donantes con métricas académicas/comerciales internas (metas SMART de 300 unidades, tasa de conversión 30%, retención 35%→65%, simulador de suscriptores y registro de sesión). En **`v3.0`** se separan estrictamente:

| Capa | Audiencia | Qué muestra | Qué oculta |
| :--- | :--- | :--- | :--- |
| **Sitio Público (Donor & Member View)** | Donantes, adoptantes, socios, compradores de tienda | Historia de rescate, Escudo Mensual, impacto simple en CLP, **Member Panel**, Tienda, Carrito con puntos, Eventos, Adopción y Ley 21.020. | Jerga de embudo (`30% conversión`), benchmarks FEP 2025, sliders de retención, contadores internos de KPIs SMART y telemetría de sesión. |
| **Pitch Mode 2.0 (Executive Presenter Deck)** | Profesora, jurado académico, directorio de Fundación, auspiciadores RSE | Deck multipestaña (`P` o botón discreto): 1) Problema & Benchmarks, 2) Simulador Financiero 12m, 3) Dashboard SMART Verano + Unit Economics de Merch, 4) Cronómetro `02:00`, Q&A condicionales y **Botón de Demo Guiada (1 clic)**. | Ruido de navegación pública; enfocado 100% en argumentos de negocio, retención y demostración rápida. |

---

## 2. Arquitectura de los 4 Nuevos Pilares (`v3.0`)

### Pilar A · Centro de Control para Miembros (*Member Panel*)
Un panel dedicado (drawer amplio o vista modal/sección con pestañas) que convierte el aporte mensual y las compras en una experiencia de comunidad continua:
* **Perfil & Nivel de Socio:** Nombre, ID digital (`FGC-2026-XXXX`), nivel actual (*Visitante / Amigo / Guardián / Protector*), galgo apadrinado, estado del beneficio `15% OFF` y Tarjeta Digital Wallet integrada.
* **Motor de Puntos ("Puntos Galgo" / "Patitas"):**
  * **Acumulación por compras:** `10 puntos por cada $1.000 CLP` netos gastados en tienda.
  * **Multiplicadores por membresía:** Visitante/Aporte único `1.0×` (puntos pendientes/bloqueados hasta activar plan mensual), *Amigo ($5k)* `1.0×`, *Guardián ($12k)* `1.5×`, *Protector ($25k)* `2.0×`.
  * **Puntos por participación:** `+150 pts` por RSVP/Check-in en eventos (Bingo, Galgo-a-thon, Feria), `+100 pts` por obra en `#RunFreeArt2026`, `+250 pts` bono de bienvenida mensual.
* **Sub-pestañas del Member Panel:**
  1. **Resumen y Niveles:** Saldo total, barra hacia el próximo rango (*Corredor → Guardián → Embajador*), métricas de impacto personal (*"Has financiado X días de alimento y Y controles vet"*).
  2. **Historial de Movimientos (Ledger de Puntos):** Registro cronológico de compras, multiplicadores aplicados, eventos y canjes.
  3. **Mis Eventos y Asistencia:** Lista de eventos inscritos con estado (*Inscrito / Asistencia Verificada*), botón de **Check-in Demo** (simula escaneo QR en el evento y suma `+150 pts`), y pase digital.
  4. **Catálogo de Canjes (Rewards):** Canjes sin destruir margen financiero:
     * `300 pts` → Cupón `$3.000 CLP` en Tienda (o envío gratis).
     * `450 pts` → 1 Cartón adicional para Bingo Comunitario Rancagua.
     * `500 pts` → **Canje Solidario:** Patrocinar 1 vacuna o desparasitación extra con certificado en el historial.
     * `800 pts` → Acceso anticipado a drops de cápsulas PoC de Merch.

### Pilar B · Carrito Concepto + Demo Lista de Acumulación de Puntos
* **Previsualización en tiempo real en el Carrito (`#bagDrawer`):**
  * Muestra desglose: Subtotal, Descuento Socio `15% OFF`, Cupón de Puntos aplicado (si existe), Total CLP y **badge destacado: `Ganarás +XXX Puntos Galgo (1.5× Guardián)`**.
  * **Upsell inteligente de retención:** Si el comprador no es socio Guardián, muestra cuánto ahorraría hoy en CLP **y** cuántos puntos extra ganaría al activar el plan mensual.
* **Flujo Demo Listo para Mostrar:**
  * Al completar un pedido demo: 1) acredita los puntos al instante en `store`, 2) inserta el pedido en el Historial de Compras del Member Panel, 3) muestra un **Comprobante de Impacto + Puntos Ganados** con acceso directo *"Abrir mi Member Panel →"*.
  * Botón **"Cargar Escenario Demo"** (ej. *Socio Guardián con 640 pts, 2 eventos asistidos y 1 compra previa*) para demostrar el panel poblado en 1 segundo durante una presentación.

### Pilar C · Diseñador de Merch 2.0 + Generador de Proyectos PoC (*Merch Lab*)
Evolución de los estudios actuales hacia una herramienta de diseño y prototipado comercial:
* **Diseñador 2.0 (Lienzo Multi-Producto):**
  * **5 Soportes configurables:** Polera Orgánica Boxy, Hoodie Solidario, Tote Bag Lona 12oz, Collar Martingale y Abrigo Polar Galgo.
  * **Personalización granular:** Color de prenda/base, edición gráfica (`Run Free`, `#PongamosLaPata`, `45 MPH`, `Merlín 2018`, `Feb 1`), vista Frente/Espalda, **texto personalizado en vivo** (ej. nombre del galgo o ciudad), tamaño del estampado (`S / M / L`) y posición vertical.
* **Generador de Proyectos PoC (Proof of Concept Comercial):**
  * Convierte cualquier diseño en un **Proyecto PoC guardado** con ficha técnica y viabilidad económica:
    * **Especificación Técnica (Tech-Pack):** Código SKU autogenerado, sustrato/material, colores HEX exactos, técnica de estampado recomendada (serigrafía al agua / bordado / sublimación), curva de tallas sugerida.
    * **Calculadora de Lote & Unit Economics (CLP):** Selector de volumen (`50`, `100`, `300` unidades), costo unitario estimado por escala, PVP sugerido, margen neto por unidad, recaudación total del lote y **equivalencia clínica** (*ej. "Este lote financia 6 cirugías o 1,4 meses de línea base vet"*).
    * **Exportación PoC:** Descarga inmediata en **Markdown (`.md` ficha de proyecto para Obsidian)**, **JSON** (intercambio técnico) y **Tech-Pack PNG** (mockup + tabla de specs en una sola lámina).
    * **Galería de PoCs Guardados:** Permite comparar proyectos creados, agregar una muestra directo al Carrito o presentarlos en el Pitch.

### Pilar D · Presentabilidad 100% Pitch (*Executive Pitch Mode 2.0*)
* **Limpieza del Donor View:**
  * Se trasladan desde la portada pública hacia `Pitch Mode 2.0`: las metas numéricas internas (`200 asistentes`, `300 unidades`, `5 RSE`, `30% conversión`), las menciones a `FEP 2025`, el registro crudo de sesión y el simulador técnico de escenarios (reemplazado en vista pública por una sección visual limpia de *Transparencia: cómo se distribuye cada peso*).
  * En la barra de navegación, el botón de Pitch pasa a ser discreto (o accesible mediante tecla `P` + ícono compacto de presentador) para que el sitio público se vea indistinguible de una fundación real en producción.
* **Pitch Mode 2.0 (4 Pestañas de Presentación):**
  1. **Tesis & Impacto:** Problema (`500+` galgos/año, `+40%` desnutrición), brecha de retención (`35% → 65%`) y arquitectura del *Escudo Mensual + Loyalty Loop*.
  2. **Simulador Financiero:** El simulador interactivo de `85 → 210 → 380` socios, donut CLP y curva a 12 meses, listo para manipular frente a audiencia.
  3. **Campaña Verano & PoC Merch:** Dashboard SMART en vivo, unit economics de los proyectos PoC creados y aliados RSE confirmados.
  4. **Sala de Defensa:** Cronómetro `02:00`, tarjetas Q&A condicionales (`ENG1205-5`) y controles de **Demo Presets** (*"Reset Limpio"* / *"Cargar Socio Demo con Puntos"* / *"Ir al Member Panel"*).

---

## 3. Nuevo Roadmap por Fases (`v3.0` — Fases 8 a 11)

| Fase | Nombre Interno | Entregables Principales | Criterio de Validación (QA) |
| :--- | :--- | :--- | :--- |
| **Fase 8** | **Hotfix + Core Loyalty Engine & Member Panel** | 1. Fix bug duplicado en `modules/subscriptions.js`.<br>2. Motor de puntos en `core/store.js` + `data/loyalty.js` (reglas, multiplicadores, niveles, canjes, historial).<br>3. Nuevo módulo `modules/memberPanel.js` (Resumen, Ledger de Puntos, Mis Eventos con Check-in QR demo y Canjes).<br>4. Botón "Cargar Demo de Socio" (1 clic). | Compras, RSVPs y Check-ins acreditan puntos exactos según multiplicador; canjes descuentan puntos y generan cupón/certificado persistente en `localStorage`. |
| **Fase 9** | **Concept Cart & Live Points Checkout Demo** | 1. Evolución del Rescue Bag (`modules/boutiqueStudios.js` → `modules/cartConcept.js`): cálculo en vivo de puntos a ganar, selector de cupón por puntos, comparador Guardián (`15% OFF + 1.5× pts`).<br>2. Modal de **Comprobante Post-Compra con Animación/Resumen de Puntos** y enlace directo al Member Panel. | Checkout actualiza simultáneamente stock, puntos ganados, nivel del socio e historial de compras sin desincronizar totales en CLP. |
| **Fase 10** | **Merch Designer 2.0 & PoC Project Generator** | 1. Nuevo módulo `modules/merchLab.js` con 5 soportes vectoriales, texto personalizado en vivo, escala/posición y paleta.<br>2. Generador de **Proyectos PoC**: SKU, Tech-Pack, Unit Economics por lote (`50/100/300 u.`), galería de PoCs guardados.<br>3. Exportadores `.md`, `.json` y lámina **Tech-Pack PNG**. | Cada PoC calcula costos/márgenes exactos en CLP, exporta `.md`/`.json`/`.png` válidos y permite enviar muestra al carrito. |
| **Fase 11** | **Pitch Mode 2.0 & Separación Donor vs. Executive** | 1. Limpieza completa de jerga técnica/académica en la vista pública del donante.<br>2. `core/pitchMode.js` v2.0 multipestaña integrando Simulador Financiero, SMART Dashboard, PoCs de Merch, Timer `02:00` y Q&A.<br>3. Auditoría integral Desktop + Móvil (320px–1440px), 100% `EN|ES` y build portable final `v3.0`. | Vista donante 100% orgánica sin copy de maqueta; Pitch Mode concentra toda la narrativa estratégica; 15/15 controles QA aprobados. |

---

## 4. Estructura de Archivos Proyectada para `v3.0`

```text
fundacion-galgos-v2/ (evoluciona a v3.0)
├── data/
│   ├── foundation.js
│   ├── commerce.js
│   ├── campaign.js
│   ├── institutional.js
│   └── loyalty.js              # [NUEVO Fase 8] Reglas de puntos, rangos, canjes y presets demo
├── core/
│   ├── store.js                # [EXTENDIDO] Saldo puntos, historial, eventos asistidos, PoCs guardados
│   ├── i18n.js                 # [EXTENDIDO] Claves EN|ES para Member Panel, Cart Concept, Merch Lab y Pitch 2.0
│   ├── ui.js
│   └── pitchMode.js            # [REDISEÑO Fase 11] Executive Deck de 4 pestañas + Simulador + SMART + Timer
└── modules/
    ├── memberPanel.js          # [NUEVO Fase 8] Centro de Control del Socio (Puntos, Historial, Eventos, Canjes)
    ├── cartConcept.js          # [NUEVO Fase 9] Carrito con simulación de puntos, cupones y comprobante demo
    ├── merchLab.js             # [NUEVO Fase 10] Diseñador 2.0 multi-soporte + Generador de Proyectos PoC
    └── ... (módulos existentes optimizados y desacoplados de jerga pitch)
```
