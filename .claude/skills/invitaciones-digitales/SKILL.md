---
name: invitaciones-digitales
description: Metodología completa para desarrollar invitaciones digitales web (bodas, cumpleaños de 15, bautismos, eventos) como landing page de scroll único, mobile-first, en HTML/CSS/JS estático. Usar SIEMPRE que se hable de crear, diseñar, presupuestar o desarrollar una invitación digital, una web de casamiento o evento, un "save the date" online, una landing con countdown y RSVP, o cuando el cliente traiga un diseño de Canva para convertir en web. También aplica al definir la paleta y tipografías de un evento, al armar la estructura de secciones, al tratar fotos del cliente, al configurar confirmación de asistencia, o al deployar y elegir dominio. Usar también ante cualquier mención de las líneas estéticas de decidata (Clásico, Botánica, Rústico, Minimalista), de los planes (Básica, Plus, Pro, Full Personalización) o de qué función corresponde a cada uno — no asumir el alcance de memoria, consultar `references/planes-y-alcance.md`. Cubre el flujo entero, desde la extracción del diseño de origen hasta el deploy y el control de calidad pre-entrega.
---

# Invitaciones digitales

Metodología para convertir una idea (o un diseño de Canva) en una invitación digital web: una sola página, scroll vertical, pensada para abrirse desde un link de WhatsApp en un celular.

## Principio base

**La invitación no es un sitio web: es una pieza de papelería que se scrollea.**

Eso cambia todo. No hay menú de navegación, no hay múltiples páginas, no hay "explorar". Hay un recorrido lineal que el invitado hace una vez, decide algo (confirmar), y comparte. El diseño tiene que sostener ese recorrido con aire, ritmo y un solo hilo visual.

Consecuencias prácticas:
- Ancho máximo de contenido ~520px, centrado. Aunque se abra en desktop, la invitación sigue siendo una columna.
- Mobile-first no es una preferencia: el 95% de las aperturas son desde WhatsApp en celular.
- Peso importa. Se abre con datos móviles, muchas veces con mala señal.

---

## Fase 0 — Extraer el diseño de origen

La mayoría de los clientes llegan con algo ya diseñado en Canva. **No rediseñar desde cero: extraer.**

### Si hay un SVG exportado de Canva

El SVG trae todo embebido y es la mejor fuente de verdad. Extraer:

```bash
# Colores reales usados (no los que el cliente dice usar)
python3 -c "
import re
from collections import Counter
data = open('archivo.svg').read()
fills = re.findall(r'fill:#([0-9a-fA-F]{6})', data) + re.findall(r'fill=\"#([0-9a-fA-F]{6})\"', data)
print(Counter(fills).most_common(15))
"
```

Para leer los textos exactos, renderizar y mirar por segmentos:

```bash
pip install cairosvg --break-system-packages -q
python3 -c "
import cairosvg
cairosvg.svg2png(url='archivo.svg', write_to='landing.png', output_width=1000)
from PIL import Image
im = Image.open('landing.png'); w,h = im.size
for i in range(5):
    im.crop((0, h*i//5, w, h*(i+1)//5)).save(f'seg{i}.png')
"
```

Después mirar cada `segN.png` y transcribir **textos verbatim**. Esto es crítico: el cliente ya decidió cómo suena su invitación. Cambiar "Niñxs a partir de 4 años" por "Niños desde los 4" es una falta de respeto al trabajo previo, no una mejora.

### Recuperar los elementos decorativos del Canva

Los ornamentos botánicos, ramitas y texturas del diseño original están embebidos en el SVG como PNG. Recuperarlos es **mucho mejor** que dibujar SVGs a mano — los dibujados a mano se ven infantiles al lado de ilustraciones profesionales.

Canva exporta las imágenes separadas en dos capas: la RGB y la máscara de transparencia (modo `L`). Hay que recomponerlas:

```bash
python3 << 'EOF'
import re, base64, io, os
from PIL import Image
data = open('archivo.svg').read()
imgs = re.findall(r'xlink:href="data:image/png;base64,([^"]+)"', data)
os.makedirs('extraidas', exist_ok=True)
for i, b64 in enumerate(imgs):
    Image.open(io.BytesIO(base64.b64decode(b64))).save(f'extraidas/img{i:02d}.png')
# Si hay N imágenes: las primeras N/2 suelen ser máscaras (modo L),
# las segundas N/2 el color (modo RGB). Emparejar por índice:
n = len(imgs)//2
for i in range(n):
    rgb = Image.open(f'extraidas/img{i+n:02d}.png').convert('RGB')
    mask = Image.open(f'extraidas/img{i:02d}.png').convert('L')
    out = rgb.convert('RGBA'); out.putalpha(mask)
    out.save(f'extraidas/elemento{i}.png')
EOF
```

Verificar cada elemento aplanándolo sobre el color de fondo del proyecto antes de mostrárselo al cliente — sobre blanco los PNG claros no se ven.

### Alternativa: pedirle al cliente que exporte de Canva

Seleccionar el elemento solo → Descargar → PNG fondo transparente. Es el camino más limpio si el SVG no está disponible.

**Nunca dibujar ornamentos botánicos a mano en SVG inline** salvo que el estilo pedido sea explícitamente monoline minimalista y el cliente lo valide. Ver `references/anti-patterns.md`.

---

## Fase 1 — Manual de diseño

Antes de escribir una línea de HTML, fijar los tokens. Esto evita las 15 iteraciones de "no me gusta ese color".

Producir un `MANUAL-DISENO.md` con:

1. **Paleta** — tabla de tokens CSS con hex y uso. Del SVG, no de lo que el cliente recuerda.
2. **Tipografía** — rol, fuente, tratamiento. Ver abajo.
3. **Formas** — qué recorte llevan las fotos, los botones, las cards, los dividers. Esta es la firma visual.
4. **Movimiento** — qué anima, cuánto, y siempre `prefers-reduced-motion`.
5. **Espaciado** — ancho máximo, padding de sección, ritmo.
6. **Accesibilidad** — contraste, focus visible, alt en fotos.
7. **Prohibido** — lista explícita. Es la sección más útil del manual.

### Sobre tipografía: el problema de las fuentes de Canva

Canva usa fuentes con licencia propia (Hatton, Bordeaux, etc.) que **no se pueden exportar ni usar en la web**. Esto siempre aparece y siempre sorprende al cliente.

Manejo correcto:
- Buscar la equivalente más cercana en Google Fonts y dejar el stack listo para la real: `--serif: 'Hatton', 'Marcellus', serif;`
- Dejar un bloque `@font-face` comentado por si el cliente compra la licencia.
- **Nunca** sustituir por una fuente de "vibra parecida" sin decirlo. El cliente eligió esa tipografía y va a notar el cambio inmediatamente.

Equivalencias frecuentes en papelería de eventos:

| Canva | Google Fonts | Nota |
|---|---|---|
| Hatton | Marcellus, Cormorant Garamond | Marcellus es más fiel al peso |
| Playfair Display | Playfair Display | Ya está en Google Fonts |
| Montserrat | Montserrat | Idem |
| Didot / Bodoni | Playfair Display, Prata | |
| Glacial Indifference | Jost, Poppins | |

**Regla de oro tipográfica:** en papelería de eventos la elegancia viene del *letter-spacing*, no del tamaño. Títulos en mayúsculas con `letter-spacing: .28em–.42em` y tamaño contenido (1–1.5rem) se ven infinitamente mejor que títulos de 3rem.

---

## Fase 2 — Estructura de contenido

Producir un `ESTRUCTURA-CONTENIDO.md` con las secciones, los textos verbatim, y marcadores `[REEMPLAZAR]` para todo lo que el cliente tiene que cargar.

### Secciones canónicas de una invitación

Este orden funciona y hay razones detrás. Ver `references/estructura-secciones.md` para el detalle de cada una.

1. **Header sticky** — logo chico + un solo CTA ("Confirmar"). Sin menú.
2. **Hero** — logo grande, foto principal, música.
3. **Anuncio** — el "¡Nos casamos!" y la frase de invitación.
4. **Fecha destacada** — día grande, tratamiento de papelería.
5. **Countdown** — real, calculado en JS.
6. **Cuándo y dónde** — datos + botón a Google Maps.
7. **Dress code** — si aplica.
8. **Tarjeta / regalos / pagos** — la sección más delicada, ver abajo.
9. **Consideraciones** — niños, traslados, alojamiento.
10. **Galería** — fotos con lightbox.
11. **RSVP** — formulario de confirmación.
12. **Footer** — logo en versión clara, fecha.

No todas aplican a todos los eventos. Un cumpleaños de 15 no tiene "tarjeta", tiene "regalos". Un bautismo probablemente no tenga countdown.

### La sección de pagos es la más delicada

Es donde el invitado hace una transacción, así que:
- Planes en filas con hairline dividers, no en cards con sombra. Menos ruido, más legible.
- El alias **siempre** con botón "Copiar" y feedback visual. Nadie transcribe un alias a mano.
- El CTA de confirmación separado del listado de precios, no mezclado.
- Nunca inventar montos, fechas ni alias. Si falta un dato, dejar `[REEMPLAZAR]`.

---

## Fase 3 — Desarrollo

### Stack

HTML + CSS + JS vanilla en **un solo archivo**. Sin frameworks, sin build step, sin dependencias.

Razón: la invitación se usa 3 meses y después se archiva. Un `index.html` que el cliente puede abrir con doble click y entender es infinitamente más mantenible que un proyecto con `node_modules`. Además deploya en cualquier lado sin configuración.

Excepción: si el evento necesita RSVP con base de datos y panel de administración, ahí sí conviene separar. Ver `references/rsvp.md`.

### Estructura de carpetas

```
invitacion/
├── index.html
├── MANUAL-DISENO.md          ← no se sube al hosting
├── ESTRUCTURA-CONTENIDO.md   ← no se sube al hosting
└── assets/
    ├── logo-tinta.png        ← versión oscura, para header
    ├── logo-crema.png        ← versión clara, para footer
    ├── cancion.mp3
    ├── og-image.png          ← preview de WhatsApp
    ├── deco/                 ← ornamentos extraídos del Canva
    └── fotos/
        ├── principal.jpg
        └── galeria-1.jpg ... galeria-N.jpg
```

Nombres descriptivos y numerados. Cuando el cliente reemplace fotos por su cuenta, tiene que ser obvio cuál va dónde.

### Tratamiento de fotos

Ver `references/tratamiento-fotos.md` para los recortes y layouts concretos, con CSS listo.

Reglas transversales:
- Filtro unificador en todas: `filter: saturate(.88) contrast(.97) brightness(1.02)`. Empareja fotos tomadas con distinta luz sin que se note un "filtro".
- `object-position` ajustado foto por foto. El default `50% 50%` corta cabezas en formato vertical.
- Comprimir a <300KB. Idealmente webp con fallback jpg.
- Lightbox al tocar: overlay, cierre con tap/✕/Escape, scroll del body bloqueado.

### Countdown

Siempre calculado contra la fecha real con timezone explícito:

```js
const target = new Date('2027-03-06T18:30:00-03:00').getTime();
```

Sin timezone, el countdown se corre según dónde esté el invitado. Actualizar cada 15s alcanza si se muestran días/horas/minutos; cada 1s solo si se muestran segundos.

### Animaciones

Reveal on scroll con IntersectionObserver, `opacity` + `translateY(22px)`, `.7–.8s ease`. Una sola clase `.reveal` → `.visible`, observer que hace `unobserve` después de disparar.

Bloque obligatorio al final del CSS:

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation:none!important;transition:none!important}
  .reveal{opacity:1;transform:none}
  html{scroll-behavior:auto}
}
```

### Preview de WhatsApp

Es donde la invitación se ve por primera vez. Meta tags obligatorias:

```html
<meta property="og:title" content="Jime y Li — ¡Nos casamos!">
<meta property="og:description" content="06.03.2027 · Colinas Golf (Sinsacate)">
<meta property="og:image" content="https://dominio/assets/og-image.png">
<meta name="twitter:card" content="summary_large_image">
```

La `og:image` tiene que ser **URL absoluta** (WhatsApp no resuelve rutas relativas), 1200×630px, y debe funcionar recién publicada — WhatsApp cachea agresivamente, así que si sale mal la primera vez cuesta corregirla.

---

## Fase 4 — Deploy y dominio

Ver `references/deploy.md` para el detalle.

Resumen: repo en GitHub → Vercel o GitHub Pages, ambos gratis y sin build. Dominio propio opcional; en Argentina un `.com.ar` en NIC es la opción más barata y queda mucho mejor en un WhatsApp que un subdominio de plataforma.

---

## Cómo trabajar con el cliente

Este flujo se descubrió iterando y ahorra vueltas:

1. **Mostrar dos opciones de estilo antes de codear nada.** Un HTML con dos direcciones visuales lado a lado, mismo contenido. El cliente elige mucho más rápido cuando compara que cuando evalúa una sola cosa.
2. **Probar los layouts con las fotos reales, no con placeholders.** Un collage se ve completamente distinto con las fotos del cliente. Pedir las fotos temprano y generar un HTML de propuesta con las imágenes embebidas en base64 para que sea un archivo único que se abre con doble click.
3. **Validar antes de integrar.** Nunca meter un layout nuevo directo al index sin que el cliente lo haya visto aislado.
4. **Entregar prompts, no solo código,** si el cliente sigue desarrollando por su cuenta. Un prompt bien estructurado (archivos a leer, instrucción, qué no tocar, checklist) vale más que el código pegado.

---

## Reference files

Leer según la fase:

- `references/estructura-secciones.md` — detalle de cada sección canónica, con textos tipo y decisiones de diseño
- `references/tratamiento-fotos.md` — recortes, layouts de galería y lightbox, con CSS listo para copiar
- `references/rsvp.md` — opciones de confirmación de asistencia, de la más simple a la más completa
- `references/deploy.md` — hosting, dominios, checklist de publicación
- `references/anti-patterns.md` — errores que ya se cometieron y no hay que repetir
- `references/lineas-esteticas.md` — las 4 líneas de diseño de decidata (Clásico, Botánica, Rústico, Minimalista), cada una con 2 paletas y 2 combinaciones de tipografía. Leer antes de definir el manual de diseño de cualquier cliente.
- `references/planes-y-alcance.md` — qué función/sección entra en cada plan (Básica/Plus/Pro/Full), nivel de RSVP correspondiente, precios, tiempos de entrega y política de vigencia. Leer antes de scopear qué construir.
- `references/checklist-calidad.md` — checklist de QA pre-entrega. Correr siempre antes de mandarle el link al cliente.
