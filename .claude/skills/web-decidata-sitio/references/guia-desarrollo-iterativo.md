# Guía de desarrollo iterativo — web-decidata-sitio

Adaptación de la metodología `phased-mvp-planning` (que ya usás en tus otros proyectos) a este sitio puntual: sin auth, sin roles, sin base de datos — es un catálogo estático con interactividad liviana. Las fases de esa skill que no aplican acá (auth/routing, ABM, dashboard/KPIs) se saltean directamente.

**Regla que se hereda igual:** nunca avanzar a la fase siguiente sin probar la anterior en un celular real.

**Estado actual (29/07/2026):** Fases 0-3 completadas. Fase 4: header/hero/anclas/dropdown ya funcionan y están probados con Chromium headless. Se sacó el formulario de brief: `#contacto` quedó solo con el botón de WhatsApp, sumado a un botón flotante de WhatsApp fijo en toda la página. Quedan dos pendientes que requieren acción manual del usuario — prueba de la preview de WhatsApp con el sitio ya deployado, y prueba en un celular real.

---

## FASE 0 — Tokens, sin una sola línea de UI todavía ✅ Completada

- `css/base.css` con las variables de las 4 líneas — copiar los HEX de `lineas-esteticas.md` (skill `invitaciones-digitales`) como custom properties, un set por línea (`--clasico-fondo`, `--clasico-acento`, etc.).
- Import de las 8 fuentes de Google Fonts que pide `lineas-esteticas.md`.
- Nada de JS, nada de mockups todavía. Solo que los tokens existan y se puedan ver en un HTML de prueba con 4 rectángulos de color.

**Prompt tipo para esta fase:**
```
Archivos a adjuntar: docs/guia-lineas-esteticas.md
Contexto: sitio catálogo de decidata, 4 líneas estéticas fijas.
Pasos:
1. Leer guia-lineas-esteticas.md completo.
2. Crear css/base.css con custom properties para las 4 líneas × 2 paletas cada una.
3. Importar las 8 fuentes vía Google Fonts en index.html.
4. HTML de prueba: 4 rectángulos, uno por línea, con su paleta A aplicada, solo para verificar que los tokens están bien.
No tocar: JS, mockups reales todavía.
```

---

## FASE 1 — Mockups estáticos (sin interactividad) ✅ Completada

- 4 mockups de teléfono en `index.html`, uno por línea, con contenido fijo: **inicio (hero) → countdown → grid de galería**, en ese orden — es lo que más llama la atención, va al final.
- Paleta A + Tipografía 1 por default en los cuatro (sin toggle todavía).
- Fotos: las ilustraciones de simulación de `lineas-esteticas-preview.html`, o ya las fotos reales del fotógrafo si están cargadas en `assets/img/mockups/{linea}/` (ver convención en el `SKILL.md` principal).
- Probar en celular real antes de pasar a la fase 2.

---

## FASE 2 — Interactividad: modal centrado + toggles ✅ Completada

- Mockups de la grilla más chicos (~74% en tablet/desktop; en mobile quedan igual, ya eran chicos).
- Click en un teléfono → abre un **modal centrado en pantalla** (no expande inline), con backdrop oscuro semitransparente detrás.
- Dentro del modal: nombre de la línea arriba, el mockup, y los dos toggles (paleta A/B, tipografía 1/2) siempre visibles sin scroll — `js/armador.js`.
- Flechas ‹ › a los costados del modal pasan a la línea siguiente/anterior sin cerrarlo (circular: Minimalista → vuelve a Clásico).
- Accesibilidad: `role="dialog"` + `aria-modal`, flechas de teclado ← → equivalentes a las visuales, Escape cierra, foco atrapado dentro del modal, y al cerrar el foco vuelve al mockup clickeado.
- Transición de apertura: fade + scale sutil (0.96 → 1, 200ms), respeta `prefers-reduced-motion`.
- Probar las 4 combinaciones (2 paletas × 2 tipografías) de cada línea, no solo la default.
- Sin esto probado, no pasar a la fase 3 — es la parte más propensa a bugs de estado (que el toggle de una línea no pise el de otra, por ejemplo) y de foco (que no quede atrapado, o que no vuelva al mockup de origen al cerrar).

---

## FASE 3 — Sección de planes ✅ Completada

- 4 cards (Básica, Plus, Pro, Full Personalización) — precio y alcance de `planes-y-alcance.md` (skill `invitaciones-digitales`).
- Branding y Save the Date visibles como add-on, no como una 5ta card (ver sección 10 de `proyecto-invitaciones-digitales.md`).

---

## FASE 4 — Header, hero, navegación por anclas, footer, meta tags, contacto WhatsApp 🔶 En curso

**Agregado sobre el plan original** (benchmark agendalafecha.com, 29/07/2026): esta fase ahora también cubre el header y el hero, no solo el footer — es el "chrome" de la página completo, arriba y abajo.

- **Header sticky:** logo (ancla `#inicio`) + nav: Inicio · Invitaciones · Cómo funciona · Planes · Contacto.
- **Dropdown "Invitaciones"** (antes "Líneas") con las 4 por nombre — cada una ancla a `#lineas` y pre-abre esa línea puntual en el explorador de la Fase 2 (no solo hace scroll, además dispara el `click` del mockup correspondiente).
- **Hero:** imagen de fondo + título + bajada corta + botón CTA "Ver líneas" → ancla `#lineas`.
- **Anclas de toda la página**, para que el nav funcione: `#inicio` `#como-funciona` `#lineas` `#planes` `#contacto`.
- Footer con logo + derechos reservados (snippet ya en el `SKILL.md` principal).
- Meta tags OG para preview de WhatsApp — mismo criterio que `invitaciones-digitales` → `SKILL.md`, Fase 3 ("Preview de WhatsApp"), pero con el logo/nombre de decidata en vez de un evento.
- **Contacto solo por WhatsApp**, sin formulario de brief: sección `#contacto` al pie con botón de WhatsApp con mensaje pre-cargado (`https://wa.me/<numero>?text=...`) — se descartó el formulario para no duplicar el canal de contacto (menos fricción que completar campos, benchmark agendalafecha.com).
- **Botón flotante de WhatsApp** (mismo link/mensaje), fijo en la esquina inferior derecha, presente en toda la página y no solo en `#contacto`.
- **Bloque corto "cómo funciona"** (3 pasos: elegí tu línea → ajustá paleta/tipografía → elegí plan), sección `#como-funciona`, entre el hero y el explorador de líneas.
- Testimonios: **no armar todavía**, sección queda para cuando haya clientes reales.

**Checklist de cierre de esta fase:**
- [x] Header sticky, nav funciona con scroll suave a las 5 anclas — probado con Playwright headless (desktop + viewport mobile), sin errores de consola
- [x] Dropdown "Invitaciones" pre-abre la línea correcta al hacer click, no solo hace scroll — además hace scroll a la tarjeta abierta (no solo al tope de `#lineas`), necesario en mobile donde el grid es de 1 columna y la tarjeta puede quedar lejos del tope
- [x] Hero con CTA que ancla a `#lineas`
- [x] Footer visible en todas las secciones, logo en versión clara, legible — ya estaba de una sesión anterior
- [ ] `og:title`, `og:description`, `og:image` (1200×630) probados mandándose el link por WhatsApp a uno mismo — pendiente, requiere el sitio deployado con URL real
- [x] Botón de WhatsApp abre con el mensaje pre-cargado correcto, número real — se corrigió un bug: el número tenía corchetes literales `[...]` en el `href` que rompían el link (`wa.me/[54...]` en vez de `wa.me/54...`)
- [x] Formulario de brief eliminado; `#contacto` y el botón flotante quedan como único canal de contacto (solo WhatsApp)
- [x] Botón flotante de WhatsApp visible y fijo en toda la página, no tapa el nav ni el footer
- [x] Bloque "cómo funciona" agregado entre hero y explorador
- [ ] Probado en celular real — pendiente, lo de arriba se probó con Chromium headless emulando viewports, no reemplaza un celular real

---

## FASE 5 — Polish y deploy ⬜ Próxima

- Correr `checklist-calidad.md` (skill `invitaciones-digitales`) adaptado: acá no hay RSVP ni tarjeta, pero sí aplican mobile real, peso de imágenes, preview de WhatsApp, accesibilidad, favicon.
- Deploy a Vercel, dominio `web-decidata.com.ar`.
- Revisar una vez más en el celular real antes de considerar terminado.

---

## Qué queda deliberadamente afuera del MVP de este sitio

- Formulario de brief con backend propio — se descartó: el contacto queda 100% por WhatsApp (sección `#contacto` + botón flotante), sin necesidad de Apps Script, Google Sheets ni panel de leads.
- Multi-idioma del sitio propio — no está pedido, no se prepara.

Si en algún momento se necesita, documentar acá mismo qué haría falta activarlo (mismo criterio que "Post-MVP" de `phased-mvp-planning`).
