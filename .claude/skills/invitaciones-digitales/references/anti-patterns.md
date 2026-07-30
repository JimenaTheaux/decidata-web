# Anti-patterns

Errores concretos que ya se cometieron desarrollando invitaciones. Cada uno costó una iteración con el cliente.

## Diseño

**Dibujar ornamentos botánicos a mano en SVG inline.**
Se ven infantiles al lado de las ilustraciones profesionales que el cliente ya eligió en Canva. Extraer las del diseño original o pedirle al cliente que las exporte. Si no hay ninguna disponible, mejor cero decoración que una ramita dibujada a mano.

**Sustituir las tipografías del cliente por "algo con vibra parecida".**
El cliente eligió esa fuente y va a notar el cambio. Buscar la equivalente más cercana en Google Fonts, decirlo explícitamente, y dejar el `@font-face` comentado por si compra la licencia.

**Emojis como iconografía.**
Un dress code con 💃 y ✨ se lee como app de delivery, no como invitación de casamiento. Ilustraciones monoline o nada.

**Títulos gigantes.**
En papelería de eventos la elegancia viene del letter-spacing, no del tamaño. Un título de 1.15rem en mayúsculas con `.34em` de spacing gana siempre contra uno de 3rem.

**Formas incoherentes entre secciones.**
Si la foto principal no lleva arco, la galería tampoco. Las formas tienen que responder entre sí o son ruido.

**Cards con sombra para todo.**
Una lista de planes de pago se lee mejor con hairline dividers que con cuatro cards flotando. Reservar las sombras para lo que realmente tiene que despegarse del fondo.

**Más de un color de acento por vista.**
Un solo acento fuerte por sección. Dos acentos compitiendo matan la jerarquía.

## Contenido

**Reescribir los textos del cliente.**
"Niñxs a partir de 4 años" → "Niños desde los 4" no es una mejora, es pisar una decisión que ya se tomó. Verbatim siempre.

**Inventar datos faltantes.**
Montos, fechas, alias, direcciones. Si falta, `[REEMPLAZAR]`. Un alias inventado que alguien copia y usa es un desastre real.

**Poner el RSVP antes de la información.**
Nadie confirma sin saber fecha y lugar.

## Técnico

**Countdown sin timezone.**
`new Date('2027-03-06T18:30:00')` se interpreta distinto según dónde esté el invitado. Siempre `-03:00` explícito.

**`og:image` con ruta relativa.**
WhatsApp no la resuelve. URL absoluta, siempre. Y probarlo mandándose el link a uno mismo antes de que el cliente lo difunda — WhatsApp cachea y corregirlo después cuesta.

**Olvidar bloquear el scroll del body con el lightbox abierto.**
El fondo scrollea detrás de la foto. Es el detalle que más molesta.

**`localStorage` o `sessionStorage` en artifacts de Claude.**
No funcionan en ese entorno. Estado en memoria.

**Autoplay de música.**
Bloqueado por todos los navegadores. Botón de play explícito, y que se vea invitante.

**Animaciones sin `prefers-reduced-motion`.**
Bloque obligatorio al final del CSS.

**Fotos sin `object-position` ajustado.**
El default corta cabezas en recortes verticales. Foto por foto.

**Frameworks para una invitación.**
Se usa 3 meses y se archiva. Un `index.html` que se abre con doble click es más mantenible que un proyecto con `node_modules`. La excepción es RSVP con base de datos y panel.

## Proceso

**Integrar un layout nuevo al index sin que el cliente lo haya visto aislado.**
Genera reversiones costosas. Siempre HTML de propuesta primero.

**Mostrar una sola opción de estilo.**
El cliente decide mucho más rápido comparando dos que evaluando una. Dos direcciones, mismo contenido, lado a lado.

**Probar layouts con placeholders.**
Un collage se ve completamente distinto con las fotos reales. Pedirlas temprano.

**Depender de servicios de Canva vía API para editar el diseño.**
La API no permite reposicionar ni redimensionar elementos en diseños responsivos. Para eso, editor manual. La API sirve para leer contenido y exportar.
