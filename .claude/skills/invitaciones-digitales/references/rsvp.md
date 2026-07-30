# RSVP — confirmación de asistencia

Cuatro niveles, de menos a más. Elegir según cuántos invitados y cuánta data necesita el cliente.

## Nivel 1 — Link a WhatsApp

El más simple y el que más se usa en Argentina.

```html
<a href="https://wa.me/5493511234567?text=Hola!%20Confirmo%20mi%20asistencia%20a%20la%20boda%20de%20Jime%20y%20Li"
   target="_blank" rel="noopener">Confirmar asistencia</a>
```

- Cero infraestructura, cero costo.
- El invitado ya tiene WhatsApp abierto.
- Contra: el cliente termina con 150 chats sueltos y arma la lista a mano.

Bueno hasta ~60 invitados.

## Nivel 2 — Google Forms embebido o linkeado

- Los datos caen en una hoja de cálculo.
- Gratis, sin código.
- Contra: el form de Google se ve como un form de Google. Rompe la estética por completo si se embebe.

Si se usa, **linkear en vez de embeber**, y avisar visualmente que se abre otra página.

## Nivel 3 — Formulario propio → Google Sheets

Formulario con el diseño de la invitación, que postea a un Google Apps Script conectado a una hoja.

Campos típicos:
- Nombre y apellido (requerido)
- ¿Podés asistir? (sí / no)
- Restricción alimentaria (ninguna / vegetariana / vegana / sin TACC / otro)
- Mensaje libre (opcional)

Ventajas: estética intacta, datos estructurados, gratis.

Apps Script mínimo:

```js
function doPost(e) {
  const hoja = SpreadsheetApp.getActiveSheet();
  const d = JSON.parse(e.postData.contents);
  hoja.appendRow([new Date(), d.nombre, d.asiste, d.dieta, d.mensaje]);
  return ContentService.createTextOutput(JSON.stringify({ok:true}))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Publicar como web app con acceso "cualquier usuario". Desde el front, `fetch` con `mode: 'no-cors'` (no se puede leer la respuesta, así que asumir éxito y mostrar confirmación optimista).

**UX importante:** después de enviar, mostrar un estado de éxito claro y **deshabilitar el botón**. Sin eso, la gente envía tres veces.

## Nivel 4 — Backend propio

Supabase o similar, con tabla de invitados y panel de administración para el cliente.

Justificado cuando:
- Hay lista cerrada de invitados con códigos individuales
- Se necesita control de acompañantes por invitación
- El cliente quiere ver el estado en tiempo real
- Se cobra la seña por la web

Acá sí conviene salir del archivo único e ir a un proyecto con build.

---

## Validación mínima en cualquier nivel

- Nombre requerido, mínimo 3 caracteres.
- Feedback inmediato de éxito o error, en la misma pantalla.
- Botón deshabilitado mientras se envía + texto "Enviando...".
- No usar `<form>` con submit nativo si se maneja por JS: `e.preventDefault()` o directamente botón con `onClick`.

## Anti-patterns de RSVP

- Pedir email cuando el cliente va a usar WhatsApp igual.
- Pedir cantidad de acompañantes sin límite — genera confusiones. Mejor: una confirmación por persona.
- No mostrar confirmación visual después de enviar. La gente vuelve a enviar.
- Poner el RSVP al principio, antes de dar la información. Nadie confirma sin saber la fecha.
