# Estructura de secciones

Detalle de cada sección canónica de una invitación digital. No todas aplican a todos los eventos — elegir según el tipo.

## Índice

1. Header sticky
2. Hero
3. Anuncio
4. Fecha destacada
5. Countdown
6. Cuándo y dónde
7. Dress code
8. Tarjeta / regalos / pagos
9. Consideraciones
10. Galería
11. RSVP
12. Footer

---

## 1. Header sticky

Fondo del color de fondo con `backdrop-filter: blur(10px)` y transparencia (~.85), hairline abajo.

Contenido: logo chico a la izquierda (link a `#top`), un solo CTA a la derecha. Nada más. No hay menú porque no hay a dónde navegar.

El logo del header conviene que sea una versión reducida y horizontal — el logo cuadrado completo no funciona a 34px de alto.

---

## 2. Hero

Es la primera impresión y define si el invitado sigue scrolleando.

Elementos posibles: logo grande, foto principal, lema, fecha, reproductor de música.

**Sobre la música:** muchas parejas quieren "su canción". Consideraciones:
- Autoplay está bloqueado por los navegadores. Siempre botón de play explícito.
- El botón debe verse *invitante*, no como un control técnico. Un label tipo "Dale play a nuestra canción" funciona mejor que un ícono suelto.
- Un aviso "Subí el volumen" cerca del final es un detalle que la gente agradece.
- Alternativa sin mp3: embed de Spotify. Más pesado y menos integrado visualmente, pero cero problemas de licencia y de peso.

**Sobre la portada fija:** un patrón lindo es una portada a pantalla completa con el logo, y el resto del contenido en un "sheet" que sube al scrollear, con el borde superior redondeado. Da sensación de abrir un sobre.

---

## 3. Anuncio

El "¡Nos casamos!" y una frase corta de invitación. Sección corta, mucho aire, un divider decorativo arriba.

Textos verbatim del cliente. Esta frase suele estar muy pensada.

---

## 4. Fecha destacada

Tratamiento de papelería clásica que funciona siempre:

```
SÁBADO  |  MARZO      |  2027
           06
```

Día en serif grande al centro, "SÁBADO" y el año a los lados entre hairlines horizontales. Todo en mayúsculas espaciadas.

Es la sección que más se parece a una invitación impresa, y por eso ancla toda la pieza.

---

## 5. Countdown

Dos tratamientos según el estilo:

- **Minimalista:** números serif grandes separados por `:`, labels chicos abajo, sin cajas. Más elegante.
- **Con cajas:** cada unidad en una card blanca redondeada. Más moderno, menos papelería.

Mostrar días/horas/minutos alcanza. Los segundos agregan urgencia pero obligan a actualizar cada segundo y en un evento a meses de distancia se ven ansiosos.

Manejar el caso "ya pasó": cuando `diff <= 0`, mostrar un mensaje ("¡Hoy es el día!") en vez de ceros.

---

## 6. Cuándo y dónde

Ícono monoline + título de dato + valor. Un bloque por dato: fecha/hora, lugar.

El botón "¿Cómo llegar?" debe apuntar a Google Maps con URL de búsqueda + `place_id` cuando se lo tenga:

```
https://www.google.com/maps/search/?api=1&query=NOMBRE+LUGAR&query_place_id=PLACE_ID
```

El `place_id` evita que Maps abra un lugar equivocado con nombre parecido.

Si hay ceremonia y fiesta en lugares distintos, dos bloques con dos botones. Nunca uno solo con dos direcciones.

---

## 7. Dress code

**No usar emojis como iconografía.** Se lee como app de delivery, no como invitación de casamiento. Ilustraciones monoline o nada.

Si el evento tiene un color reservado (típico: el color de las novias/quinceañera), un swatch circular del color con la explicación al lado funciona muy bien y se entiende sin leer.

Estructura simple: 2-3 indicaciones, cada una en su bloque con aire, textos verbatim.

---

## 8. Tarjeta / regalos / pagos

La sección más delicada porque implica dinero.

**Para bodas con tarjeta:**
- Planes en filas con hairline dividers. Monto en serif grande, detalle chico debajo, fecha límite a la derecha en uppercase espaciado.
- Alias con botón "Copiar" y feedback (`¡Copiado!` + cambio de color, 2s).
- CTA de confirmación separado visualmente del listado.

**Para eventos con "sugerencia de regalos":**
- Frase de agradecimiento primero ("Su presencia es nuestro mejor regalo, pero si desean...").
- Datos de transferencia o link a lista de regalos.
- Nunca poner montos sugeridos.

**Regla dura:** nunca inventar montos, fechas, alias ni CBU. Si falta, `[REEMPLAZAR]`.

---

## 9. Consideraciones

Niños, traslados, alojamiento, estacionamiento. Sección de texto simple, fondo alterno para separar.

El tema niños es sensible: el cliente ya eligió cómo formularlo. Verbatim.

---

## 10. Galería

Ver `tratamiento-fotos.md`.

Va cerca del final, después de toda la información práctica. Es el cierre emocional, no la apertura.

---

## 11. RSVP

Ver `rsvp.md`.

---

## 12. Footer

Fondo en el color oscuro de la paleta, logo en versión clara, fecha en chico. Cierra la pieza con el mismo elemento con el que abrió.
