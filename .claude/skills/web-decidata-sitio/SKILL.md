---
name: web-decidata-sitio
description: Metodología para construir y mantener el sitio propio web-decidata.com.ar — el catálogo interactivo donde el cliente potencial explora las 4 líneas estéticas de decidata (mockups de teléfono con toggle de paleta/tipografía) y ve los 4 planes con precio. Usar SIEMPRE que se hable de armar, codear, estructurar carpetas, agregar fotos, o deployar el sitio de decidata (no un sitio de cliente — para eso ver la skill `invitaciones-digitales`). También aplica al pedir el footer con el logo de decidata, al organizar las fotos reales del fotógrafo en los mockups, al preguntar cómo pasar el proyecto a VSCode/Claude Code, o al pedir una guía iterativa / por fases / por dónde empezar a desarrollar este sitio.
---

# Sitio web-decidata.com.ar

Este es el sitio propio de decidata (no una invitación de cliente — para eso está la skill `invitaciones-digitales`). Es el catálogo/armador de combos: la vidriera donde un cliente potencial vive la experiencia antes de comprar.

Spec funcional completa en `proyecto-invitaciones-digitales.md` (sección 10) del proyecto. Resumen operativo abajo.

## Qué tiene que hacer el sitio

**Header + Hero** (envuelve todo lo de abajo)
- Header sticky: logo (ancla `#inicio`) + nav por anclas: Inicio · Invitaciones · Cómo funciona · Planes · Contacto.
- "Invitaciones" (antes "Líneas") es un dropdown con las 4 por nombre (Clásico, Botánica, Rústico, Minimalista) — cada una ancla a `#lineas` y pre-abre esa línea en el explorador.
- Hero: imagen de fondo + título + bajada corta + CTA "Ver líneas" → ancla `#lineas`.

**Sección 1 — Explorador de líneas estéticas** (`#lineas`)
- 4 mockups de teléfono, uno por línea (Clásico, Botánica, Rústico, Minimalista).
- Al abrir uno: se expande el modelo de esa línea mostrando **inicio (hero), countdown, y el grid final de galería** — ese orden, porque la galería es lo que más llama la atención y cierra la experiencia.
- Dos toggles en vivo dentro de la vista expandida: **paleta (A/B)** y **tipografía (1 tradicional / 2 moderna)**. Ver valores exactos en la skill `invitaciones-digitales` → `references/lineas-esteticas.md`.

**Sección 2 — Planes** (`#planes`, debajo del explorador)
- 4 cards (Básica, Plus, Pro, Full Personalización) con precio y comparativa. Branding y Save the Date se muestran como add-on, no como una 5ta card. Valores en `invitaciones-digitales` → `references/planes-y-alcance.md`.

**Contacto — solo WhatsApp** (`#contacto`) — al pie, sin formulario: botón de WhatsApp con mensaje pre-cargado. Además, el mismo botón vive fijo y flotante (esquina inferior derecha) en toda la página, no solo en esta sección.

## Stack

HTML + CSS + JS vanilla, mismo criterio que las invitaciones de cliente: sin build step, deploya en cualquier lado. Si el toggle de paleta/tipografía se siente incómodo en vanilla JS puro, un framework liviano (Vite + vanilla, o Alpine.js para el estado de los toggles) es aceptable acá porque este sitio se mantiene en el tiempo — a diferencia de una invitación de cliente que se archiva a los 3 meses.

## Estructura de carpetas

```
web-decidata/
├── index.html
├── README.md
├── CLAUDE.md                        ← contexto de proyecto para Claude Code (ver abajo)
├── docs/                             ← toda la planificación va acá, no se sube al hosting público
│   ├── proyecto-invitaciones-digitales.md
│   ├── guia-secciones.md
│   ├── guia-lineas-esteticas.md
│   └── lineas-esteticas-preview.html
├── css/
│   ├── base.css                     ← tokens: paletas, tipografías, spacing
│   ├── mockups.css                  ← estilos de los 4 mockups de teléfono
│   └── planes.css                   ← estilos de las 4 cards de planes
├── js/
│   ├── armador.js                   ← lógica de abrir mockup + toggles paleta/tipografía
│   └── main.js
└── assets/
    ├── logo/
    │   ├── decidata-logo-oscuro.svg  ← para fondos claros (header)
    │   └── decidata-logo-claro.svg   ← para fondos oscuros (footer)
    ├── favicon.ico
    └── img/
        └── mockups/
            ├── clasico/
            │   ├── inicio.jpg
            │   ├── galeria-1.jpg
            │   ├── galeria-2.jpg
            │   └── galeria-3.jpg
            ├── botanica/
            │   ├── inicio.jpg
            │   ├── galeria-1.jpg
            │   ├── galeria-2.jpg
            │   └── galeria-3.jpg
            ├── rustico/
            │   ├── inicio.jpg
            │   ├── galeria-1.jpg
            │   ├── galeria-2.jpg
            │   └── galeria-3.jpg
            └── minimalista/
                ├── inicio.jpg
                ├── galeria-1.jpg
                ├── galeria-2.jpg
                └── galeria-3.jpg
```

### Dónde van las fotos reales del fotógrafo

- **Nombres de carpeta sin tildes ni mayúsculas**: `clasico`, `botanica`, `rustico`, `minimalista` (aunque en los documentos y en pantalla se escriban con tilde). Evita problemas de URL/case-sensitivity al deployar.
- **`inicio.jpg`** — la foto que va en el hero/tratamiento principal de esa línea (arco en Clásico, banner de ancho completo en Botánica, blob en Rústico, full-bleed en Minimalista). Buena resolución (mínimo 1200px de lado mayor); el recorte lo hace el CSS según el tratamiento — no recortarla vos antes. **Orientación:** vertical en Clásico y Rústico (van en un marco recortado angosto); horizontal/apaisada en Botánica y Minimalista (van en un banner de ancho completo, aspect-ratio 4:3).
- **`galeria-1.jpg`, `galeria-2.jpg`, `galeria-3.jpg`** (sumar `galeria-4.jpg` si hace falta) — las fotos del grid final. Van sin preprocesar más allá de exportarlas a buena calidad; el layout (G1 collage, G2 filmstrip, G3 tríptico, G4 mosaico — ver `lineas-esteticas.md`) define el recorte final en CSS.
- **No hace falta una foto específica para el countdown** — esa sección muestra números sobre el color de la paleta, no lleva foto de fondo en ninguna de las 4 líneas.
- Formato: jpg optimizado <300KB cada una (mismo criterio que `tratamiento-fotos.md` de la skill de invitaciones). Si el fotógrafo entrega RAW o muy pesadas, comprimir antes de meterlas en `assets/img/mockups/`.

## Footer

Todas las páginas cierran con el mismo footer chico: logo de decidata en versión clara (fondo oscuro) + derechos reservados. Mismo criterio de footer que las invitaciones de cliente (`estructura-secciones.md`, sección 12), pero acá es el logo de decidata, no el de un evento. El footer lleva además el motivo floral de la marca propia — ver `references/identidad-decidata.md`.

```html
<footer class="site-footer">
  <img src="/assets/logo/decidata-logo-claro.svg" alt="decidata" class="footer-logo">
  <p>&copy; 2026 decidata. Todos los derechos reservados.</p>
</footer>
```

```css
.site-footer{
  background:#2b2a28;           /* color oscuro de la marca, ajustar al tokens real */
  color:#f7f3ec;
  text-align:center;
  padding:32px 24px;
}
.footer-logo{height:28px;margin-bottom:10px;opacity:.9;}
.site-footer p{font-size:.72rem;letter-spacing:.04em;opacity:.65;}
```

## Trabajando con Claude Code / VSCode

Este proyecto se pasa a VSCode con Claude Code. Poner un `CLAUDE.md` en la raíz (no confundir con este `SKILL.md`, que vive en el entorno de Claude.ai) con:
- Un resumen de qué es el sitio y su objetivo (copiar la sección "Qué tiene que hacer el sitio" de acá arriba).
- Puntero a `docs/proyecto-invitaciones-digitales.md`, `docs/guia-secciones.md` y `docs/guia-lineas-esteticas.md` para que Claude Code los lea antes de tocar nada de contenido o diseño.
- La convención de carpetas de fotos de arriba, para que Claude Code sepa dónde buscarlas al armar los mockups.

## Deploy

Mismo criterio que las invitaciones de cliente: repo en GitHub → Vercel, gratis y sin configuración. Ver `invitaciones-digitales` → `references/deploy.md` para el detalle de dominio (acá el dominio ya está decidido: `web-decidata.com.ar`).

## Referencias cruzadas

Este sitio consume datos de la otra skill de decidata, `invitaciones-digitales`:
- `references/lineas-esteticas.md` — valores exactos de paleta/tipografía/tratamiento por línea, para programar los toggles.
- `references/planes-y-alcance.md` — precios y alcance de cada plan, para las 4 cards.

No dupliques esos valores acá a mano — si cambian, cambian en la otra skill y este sitio los lee de ahí.

## Identidad propia de decidata (no confundir con las líneas de cliente)

`references/identidad-decidata.md` — motivo floral de línea fina (monocromo, del logo, nunca de color), tipografía Flatory Sans (con nota de licencia), y las reglas de motion (150-300ms, `prefers-reduced-motion`) para el sitio propio. Distinto de las 4 líneas estéticas de cliente: eso vive en `lineas-esteticas.md` y no se toca desde acá.

## Cómo empezar — desarrollo por fases

**No arrancar codeando todo junto.** Ver `references/guia-desarrollo-iterativo.md` — adapta la metodología `phased-mvp-planning` a este proyecto puntual (sin auth/DB): Fase 0 tokens → Fase 1 mockups estáticos → Fase 2 toggles → Fase 3 cards de planes → Fase 4 footer/meta tags/contacto WhatsApp → Fase 5 polish y deploy. Nunca pasar de fase sin probar la anterior en un celular real.
