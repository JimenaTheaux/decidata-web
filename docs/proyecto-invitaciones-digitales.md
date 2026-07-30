# Invitaciones Digitales — nueva línea de servicio de decidata
### Definición de producto, planes, alcances y hoja de ruta

*Documento de trabajo — v0.1 — para validar antes de pasar a diseño/desarrollo*

---

## 0. Contexto

decidata suma una línea de servicio nueva: desarrollo de invitaciones digitales web. Arranca en **bodas** y después se expande a **XV años** y otros eventos. El objetivo final tiene dos entregables:

1. **El servicio en sí** — planes, combos y proceso con el cliente (este documento).
2. **La web propia** — `web-decidata.com.ar`, un catálogo interactivo donde el cliente potencial arma combos, ve ejemplos reales y vive la experiencia de una invitación digital antes de comprar.

La metodología de *desarrollo* (Canva → manual de diseño → estructura de contenido → HTML único → deploy) ya está resuelta y documentada en la skill interna `invitaciones-digitales`, que ahora también incluye las líneas estéticas, el mapeo de planes/secciones y un checklist de calidad pre-entrega (ver sección 13). La construcción del sitio propio tiene su propia skill, `web-decidata-sitio`. Este documento es la capa de arriba: qué se vende, en qué niveles, con qué alcance y en cuánto tiempo. Todavía no es momento de codear nada — es momento de fijar el producto.

---

## 1. Principio de producto

Vale la pena dejarlo escrito porque ordena todas las decisiones de abajo:

> **La invitación no es un sitio web: es una pieza de papelería que se scrollea.**

Consecuencias directas para cualquier plan:
- Una sola página, scroll vertical, sin menú ni "secciones para explorar".
- Mobile-first real, no responsive como afterthought — la enorme mayoría abre desde un link de WhatsApp en el celular.
- Liviana: se abre con datos móviles, a veces con mala señal.
- El recorrido es lineal: el invitado se entera, decide algo (confirmar) y comparte.

---

## 2. Fases de expansión

| Fase | Evento | Estado |
|---|---|---|
| 1 | Bodas | Foco actual — este documento |
| 2 | XV años | Próxima expansión |
| 3 | Otros (bautismos, baby showers, cumpleaños, aniversarios) | A futuro |

Importante: no todas las secciones ni todos los planes trasladan igual entre eventos. Una boda tiene "tarjeta"; un XV tiene "regalos". Un bautismo probablemente no lleve countdown. Cuando se aborde la fase 2, conviene repetir este mismo ejercicio de definición en vez de asumir que el catálogo de bodas aplica directo.

---

## 3. Planes

Todos los planes de abajo son de **pago único** (no suscripción) e incluyen la misma política de vigencia — ver sección 8.

### 3.1 Básica — "La invitación existe"

Landing informativa de una página. Es papelería digital, sin interacción.

**Incluye:**
- Estructura de una sola página, scroll único, mobile-first
- Header con logo + Hero (logo grande, foto principal)
- Anuncio ("¡Nos casamos!" + frase de invitación)
- Fecha destacada (tratamiento tipo papelería)
- Cuándo y dónde + botón "¿Cómo llegar?" a Google Maps
- Dress code (si aplica)
- Consideraciones (niños, traslados, estacionamiento)
- Galería de fotos con lightbox
- Footer

**No incluye:** countdown, RSVP, música, tarjeta/regalos.

**Ideal para:** presupuesto ajustado, evento chico, o parejas que ya van a confirmar asistencia por otro medio (grupo de WhatsApp armado a mano).

**Precio (USD, provisorio):** $65

**Entrega:** 7 días hábiles con material completo.

---

### 3.2 Plus — "La invitación que hace algo"

Básica + interacción básica. Es, probablemente, el plan que más se vende.

**Suma:**
- Countdown real calculado en JS (días / horas / minutos)
- RSVP propio con diseño integrado → guarda en Google Sheets (nombre, asistencia, restricción alimentaria, mensaje libre)
- Reproductor de música — playlist o canción única, con botón explícito ("Dale play a nuestra canción", nunca autoplay: los navegadores lo bloquean)

**Ideal para:** la mayoría de las bodas — buen balance entre funcionalidad y precio.

**Precio (USD, provisorio):** $100

**Entrega:** 7 días hábiles con material completo.

---

### 3.3 Pro — "La experiencia completa"

Plus + la pieza más elaborada, pensada para que se sienta un producto premium.

**Suma:**
- Portada inmersiva tipo "sobre que se abre" — hero a pantalla completa, el resto del contenido sube en un sheet con borde superior redondeado
- Sección de regalos / tarjeta: planes de pago con alias y botón "Copiar", o mesa de regalos externa linkeada — **esta es la sección que faltaba en la referencia de Jime y Li, va acá**
- "Nuestra historia" — timeline breve de la pareja (opcional, si el cliente quiere)
- Multi-ubicación: ceremonia y fiesta en lugares distintos, cada uno con su propio botón de Maps (nunca un solo botón con dos direcciones)
- Dress code con swatch de color reservado, si el evento tiene uno
- Animaciones reveal-on-scroll cuidadas, con `prefers-reduced-motion` respetado

**Ideal para:** bodas con más de una ubicación, invitados de otras ciudades/países, o parejas que quieren la pieza más trabajada del catálogo.

**Precio (USD, provisorio):** $150

**Entrega:** 7 días hábiles con material completo.

---

### 3.4 Extras (add-ons — no son planes en sí mismos)

Se suman a cualquiera de los tres planes de arriba.

**Branding**
- Diseño de logo (versión oscura + versión clara)
- Definición de tipografías (o gestión de licencia si el cliente ya eligió una fuente de Canva no exportable)
- Paleta de colores
- Para el cliente que no tiene nada diseñado todavía (sin Canva, sin paleta, sin logo). Requiere una ronda de validación con el cliente antes de pasar a desarrollo — por eso corre el plazo de entrega a 15 días (ver sección 8).
- **Precio (USD, provisorio):** $50

**Save the Date**
- Pieza aparte, previa a la invitación formal — entregable en **PNG único para compartir por WhatsApp**, no es una landing.
- Diseño con la línea estética elegida (sección 6): nombres, fecha, una foto o ilustración.
- Sirve para que los invitados agenden la fecha mientras se termina de armar la invitación completa.

---

### 3.5 Full Personalización — "Vos decís cómo"

Todo lo de Pro + Extra + cualquier función del menú de la sección 5, a medida.

No hay checklist fijo: hay brief detallado del cliente y acompañamiento por etapas. Sigue el mismo proceso que ya funciona en la metodología interna: **dos direcciones de estilo antes de codear nada**, propuesta armada con las fotos reales del cliente (nunca placeholders), validación antes de integrar cualquier layout nuevo.

**Precio (USD, provisorio):** $250

**Entrega:** hasta 15 días hábiles, sujeta a rondas de validación.

---

## 4. Comparativa de planes

| Función | Básica | Plus | Pro | Full Personalización |
|---|:---:|:---:|:---:|:---:|
| Landing una página, mobile-first | ✔ | ✔ | ✔ | ✔ |
| Fotos + datos del evento | ✔ | ✔ | ✔ | ✔ |
| Ubicación con botón Maps | ✔ | ✔ | ✔ | ✔ |
| Countdown | — | ✔ | ✔ | ✔ |
| RSVP con formulario propio | — | ✔ | ✔ | ✔ |
| Música / playlist | — | ✔ | ✔ | ✔ |
| Portada inmersiva ("sobre") | — | — | ✔ | ✔ |
| Regalos / tarjeta con alias | — | — | ✔ | ✔ |
| Multi-ubicación | — | — | ✔ | ✔ |
| Nuestra historia | — | — | opcional | ✔ |
| Branding (logo, paleta, tipografía) | + Extra | + Extra | + Extra | ✔ incluido |
| Save the Date (PNG para WhatsApp) | + Extra | + Extra | + Extra | + Extra |
| Funciones del menú a la carta (sec. 5) | — | algunas | algunas | ✔ todas |
| Brief 100% a medida, sin checklist | — | — | — | ✔ |
| Rondas de revisión incluidas | 1 | 2 | 2 | Ilimitadas (dentro de alcance) |
| Precio (USD, provisorio) | $65 | $100 | $150 | $250 |
| Modalidad de pago | Pago único | Pago único | Pago único | Pago único |
| Vigencia activa | Hasta 1 mes post-evento | Hasta 1 mes post-evento | Hasta 1 mes post-evento | Hasta 1 mes post-evento |
| PDF de recuerdo al cierre | ✔ | ✔ | ✔ | ✔ |

---

## 5. Menú de funciones adicionales

Se achicó a propósito. Lo que queda son funciones simples, sin backend, que se evalúan caso a caso dentro de Pro o se incluyen en Full:

- **Mesa de regalos / lista de regalos externa** — link a Mercado Libre, Amazon u otro. Siempre con la frase de agradecimiento antes ("tu presencia es nuestro mejor regalo, pero si querés...").
- **FAQ** — preguntas frecuentes (transporte, alojamiento, niños, horarios).
- **Hashtag del evento** — para que los invitados etiqueten sus fotos en redes.
- **Nuestra historia** — timeline breve de la pareja, texto verbatim del cliente.

**Todo lo demás no es catálogo — es Full Personalización.** Multi-idioma, alojamiento con tarifa acordada, control de acompañantes, contraseña/lista cerrada, panel de administración, recordatorios automáticos, QR para invitación física, o cualquier otra cosa que se le ocurra al cliente: no hay checklist para eso. El cliente describe exactamente qué quiere, y se traduce a una función a medida dentro del brief de Full (sección 3.5) — con el tiempo y el precio que ese alcance requiera.

*(Save the Date se movió a Extras, sección 3.4 — es una pieza aparte, no una función dentro de la invitación.)*

---

## 6. Líneas estéticas — **decidido, 4 líneas con nombre final**

Se separan dos cosas que antes estaban mezcladas:

- **El plan** = qué funciones incluye (secciones 3 y 4).
- **La línea estética** = cómo se ve (paleta, tipografía, ornamentación, recortes de foto).

Cuatro líneas fijas que cruzan todos los planes:

1. **Clásico** — simetría, opulencia discreta, blanco/marfil/champán + dorado.
2. **Botánica** — hojas de eucalipto en acuarela en cascada diagonal, paleta verde dominante, foto principal en banner de ancho completo.
3. **Rústico** — fincas, viñedos, bosque; alfombras vintage, pampas grass, macramé, estructuras de altar triangulares o circulares; paleta terracota, beige, ocre; texturas de tela cruda y lino.
4. **Minimalista** — "menos es más", líneas limpias, geometría, paleta pastel (crudo/hueso + un color suave del evento — sin negro duro).

Cada línea ofrece **2 paletas de color** y **2 combinaciones de tipografía** (una tradicional/cursiva, una simple/moderna) — el cliente elige la línea y después afina paleta + tipografía dentro de ella, sin cambiar de combo.

Detalle completo (paleta, tipografía, tratamiento de foto y galería) → `guia-lineas-esteticas.md`.

---

## 7. Flujo de trabajo con el cliente

1. Cliente elige **plan** (sección 3).
2. Cliente elige **línea estética / modelo** (sección 6).
3. Cliente comparte paleta de colores, logo (si tiene) y fotos.
4. Se le entrega una **guía de contenido** — qué datos y textos tiene que completar, organizada por sección (a construir: es la versión productizada del `ESTRUCTURA-CONTENIDO.md` de la metodología interna).
5. Con todo el material completo, se desarrolla.
6. Entrega en 7 o hasta 15 días hábiles según el plan (sección 8).

Puntos de la metodología interna que conviene mantener en este flujo comercial:
- Mostrar **dos direcciones de estilo** antes de codear, nunca una sola.
- Probar los layouts con las **fotos reales** del cliente, nunca con placeholders.
- Nunca reescribir los textos del cliente — van verbatim.

---

## 8. Tiempos de entrega y condiciones

| Combo | Entrega |
|---|---|
| Básica, Plus o Pro — material completo | **7 días hábiles** |
| Cualquier plan + Extra (branding) | **15 días hábiles** |
| Full Personalización | **hasta 15 días hábiles** |

**Rondas de revisión incluidas:** Básica 1 · Plus 2 · Pro 2 · Full Personalización ilimitadas (dentro de alcance).

Condiciones a validar con vos (ver sección 11):
- El plazo empieza a correr cuando el cliente entrega **todo** el material pedido en la guía — si falta algo, el plazo se corre.
- Qué pasa si el cliente pide cambios de alcance a mitad de desarrollo (¿se factura aparte, se achica de otro lado?).

### Vigencia y cierre de la invitación

Pago único no significa hosting eterno. Política para todos los planes:

- La invitación queda **deployada y activa hasta 1 mes después de la fecha del evento**. Después, se da de baja (se despublica de Vercel/hosting).
- Al cerrarla, se entrega un **PDF de recuerdo** — una versión estática de la invitación (portada, fecha, foto principal, galería, el mensaje de agradecimiento) para que la pareja se quede con algo aunque el link ya no viva online.
- Esto evita mantener decenas de proyectos deployados indefinidamente sin motivo — el link cumplió su función (informar + RSVP) durante la ventana en la que importaba.
- Si el cliente quiere el sitio activo más tiempo (por ejemplo, como landing permanente tipo "así fue nuestra boda"), es un **extra de hosting extendido** a definir aparte — no es el default de ningún plan.
- Esto también simplifica el punto de dominio propio (sección 11): si el link se da de baja al mes, tiene menos sentido pagar un `.com.ar` propio salvo que el cliente lo pida explícitamente.

---

## 9. Precio (USD, pago único, provisorio)

| Plan / Extra | Precio (USD) |
|---|---|
| Básica | $65 |
| Plus | $100 |
| Pro | $150 |
| Branding (add-on) | $50 |
| Full Personalización | $250 |

Provisorio en USD hasta que cierres el pricing definitivo.

---

## 10. La web propia (web-decidata.com.ar) — alcance, no desarrollo todavía

**Validado — Header + Hero (benchmark agendalafecha.com, funcional para navegación):**
- Header sticky: logo decidata (izquierda, ancla a `#inicio`) + nav con anclas de scroll a cada sección: **Inicio · Invitaciones · Cómo funciona · Planes · Contacto**.
- "Invitaciones" (antes "Líneas") es un dropdown que lista las 4 por nombre (Clásico, Botánica, Rústico, Minimalista) — cada una ancla a `#lineas` y además pre-abre esa línea puntual en el explorador (mismo patrón que el dropdown "Invitaciones" de agendalafecha, adaptado: ellos linkean a una demo aparte, acá se abre directo en el explorador de la sección 1).
- Hero: imagen de fondo (foto real o ilustración de simulación) + título ("Invitaciones digitales para bodas") + bajada corta (diseño a medida, RSVP, música, ubicación) + botón CTA "Ver líneas" que ancla a `#lineas`.
- Anclas de toda la página: `#inicio` `#como-funciona` `#lineas` `#planes` `#contacto` — todas navegables desde el header, sin recargar.

**Sección 1 — Explorador de líneas estéticas** (`#lineas`)
- 4 mockups de teléfono en pantalla, uno por línea (Clásico, Botánica, Rústico, Minimalista).
- Al abrir uno, se expande el modelo de esa línea: sección básica + lo más llamativo de esa línea (el hero/fecha, lo que mejor representa el mood).
- Dentro de esa vista expandida, dos toggles en vivo:
  - **Toggle de paleta** — cambia entre Paleta A y Paleta B de esa línea.
  - **Toggle de tipografía** — cambia entre Tipografía 1 (tradicional/cursiva) y Tipografía 2 (simple/moderna).
- Esto deja ver las 4 combinaciones posibles de cada línea (2 paletas × 2 tipografías) sin salir de la vista.

**Sección 1.5 — Funcionalidades** (`#funcionalidades`, entre el explorador y las cards de planes)
- Grid de 11 cards con todo lo que puede incluir una invitación de decidata (RSVP, countdown, cómo llegar, playlist, galería, regalos, dress code, nuestra historia, FAQ, multi-idioma, hashtag del evento) — contenido sacado 1 a 1 de la sección 5 (menú de funciones) y de las tablas de planes de este documento, sin inventar ítems nuevos.
- Cada card: ícono propio de línea fina (mismo lenguaje monolínea que la identidad de decidata), título, bajada corta de una línea, y un tag chico de alcance ("Pro en adelante", "Full Personalización" o "A la carta") solo en los ítems que no están ya en Básica/Plus — nunca prometer algo fuera del plan del cliente. Una firma floral chica repetida en la esquina de cada card, igual en las 11, para que se lean como familia.
- Grid responsive: 3 columnas en desktop, 2 en tablet, 1 en mobile. No tiene ítem propio en el nav del header — vive en el scroll natural entre `#lineas` y `#planes`.

**Sección 2 — Planes** (`#planes`, debajo del explorador de funcionalidades)
- 4 cards, una por plan (Básica, Plus, Pro, Full Personalización), con precio y resumen comparativo (sale de la tabla de la sección 4).
- Branding y Save the Date se muestran como add-ons dentro o al lado de las cards, no como una 5ta card de plan.

**Sección de contacto — solo WhatsApp** (`#contacto`, al final de la página)
- Sin formulario de brief: se sacó para no duplicar el canal de contacto. Todo el primer contacto entra por WhatsApp.
- Sección corta con texto de invitación a escribir + botón de WhatsApp con mensaje pre-cargado (`wa.me/...?text=...`).
- Además, un **botón flotante de WhatsApp** (esquina inferior derecha, mismo link/mensaje) fijo en pantalla en toda la página — no solo en `#contacto` — para que el canal esté siempre a un tap sin scrollear al final.

**Inspiración validada (benchmark agendalafecha.com, 29/07/2026) — para Fase 4 en adelante:**
- Bloque corto "cómo funciona" (3 pasos), sección `#como-funciona`, arriba del explorador de líneas.
- Sección de testimonios reales — recién cuando haya clientes, nunca fabricados. Evaluar sumarse a bodas.net como fuente externa verificable.
- **No copiar:** el mensaje de "80 diseños" (volumen) — contradice el posicionamiento de decidata (4 líneas curadas + Full Personalización).

Esto se construye **después** de validar líneas y contenido — queda anotado como paso siguiente (sección 12), no como tarea de hoy.

---

## 11. Preguntas abiertas — a validar con vos

Sin preguntas abiertas por ahora — las tres pendientes se resolvieron:

- **Dominio:** genérico de Vercel por default (ej. `bodamariayjuan.vercel.app`). Dominio propio (`.com.ar`) se cotiza aparte si el cliente lo pide.
- **Límite de invitados:** sin límite, en cualquier plan.
- **Tipografías por línea:** confirmado — una opción tradicional/cursiva y una simple/moderna por línea (ver `guia-lineas-esteticas.md` y la skill `invitaciones-digitales` → `references/lineas-esteticas.md`).

**Ya decidido:** líneas estéticas fijas (sección 6) · rondas de revisión por plan (sección 8) · Save the Date como Extra (sección 3.4) · vigencia de 1 mes post-evento + PDF de recuerdo (sección 8) · entrega 7 días (planes) / 15 días (Extra y Full) · precio provisorio en USD (sección 9) · menú a la carta reducido, todo lo demás vía Full Personalización (sección 5) · dominio genérico de Vercel por default · sin límite de invitados.

---

## 12. Próximos pasos

1. ~~Validar este documento~~ — plans, menú, tiempos, líneas estéticas, vigencia, pricing provisorio. Hecho.
2. ~~`guia-secciones.md`~~ — hecho.
3. ~~`guia-lineas-esteticas.md`~~ — hecho, 4 líneas con nombre final, 2 paletas y 2 tipografías cada una.
4. ~~Skills internas~~ (`invitaciones-digitales` extendida + `web-decidata-sitio` nueva) — hecho, ver sección 13.
5. `estructura-contenido.md` — la guía de contenido que completa el cliente final. **Siguiente paso.**
6. Cerrar pricing definitivo (hoy provisorio en USD, sección 9).
7. Diseñar y desarrollar `web-decidata.com.ar` con el armador de combos interactivo (spec en sección 10, skill `web-decidata-sitio`).
8. Confirmar Tratamiento D y Galería G4 (Rústico) con un caso real antes de tratarlos como estándar.

---

## 13. Skills internas de decidata

Dos skills viven en el entorno de Claude para no repetir contexto en cada sesión:

**`invitaciones-digitales`** — metodología para construir la invitación de CADA cliente. Incluye:
- `references/lineas-esteticas.md` — las 4 líneas (Clásico, Botánica, Rústico, Minimalista), 2 paletas y 2 tipografías cada una.
- `references/planes-y-alcance.md` — qué función entra en cada plan, nivel de RSVP, precios, tiempos, vigencia.
- `references/checklist-calidad.md` — QA pre-entrega (mobile real, peso, preview de WhatsApp, accesibilidad).
- Más las referencias técnicas que ya existían: `estructura-secciones.md`, `tratamiento-fotos.md`, `rsvp.md`, `deploy.md`, `anti-patterns.md`.

**`web-decidata-sitio`** — metodología para construir y mantener el sitio PROPIO (`web-decidata.com.ar`): estructura de carpetas, dónde van las fotos reales del fotógrafo en los mockups (inicio, galería), el footer con logo + derechos reservados, y cómo pasar el proyecto a VSCode/Claude Code con un `CLAUDE.md`.

Estas dos skills se cargan solas cuando el tema lo amerita — no hace falta pegarles el contexto de este documento en cada sesión nueva.
