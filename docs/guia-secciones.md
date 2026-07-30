# Guía de secciones — alcance por plan

*Complementa las secciones 3, 4 y 5 de `proyecto-invitaciones-digitales.md`. Consolida la estructura técnica de la skill interna (`estructura-secciones.md`, `rsvp.md`) con el alcance comercial por plan.*

No incluye Save the Date — es una pieza aparte (PNG), ver Extras en el documento principal.

---

## 1. Orden canónico

El orden no cambia entre líneas estéticas ni combos — cambia qué secciones están presentes según el plan.

1. Header sticky
2. Hero
3. Anuncio
4. Fecha destacada
5. Countdown *(Plus en adelante)*
6. Cuándo y dónde
7. Dress code *(si aplica)*
8. Tarjeta / Regalos / Pagos *(Pro en adelante)*
9. Consideraciones
10. Galería
11. RSVP *(Plus en adelante)*
12. Footer

Las secciones a la carta (parte 3 de esta guía) se insertan dentro de este orden según corresponda — nunca se agregan sueltas al final.

---

## 2. Tabla maestra por plan

| Sección | Básica | Plus | Pro | Full |
|---|:---:|:---:|:---:|:---:|
| Header sticky | ✔ | ✔ | ✔ | ✔ |
| Hero (logo + foto) | ✔ | ✔ | ✔ | ✔ |
| Hero con música | — | ✔ | ✔ | ✔ |
| Hero tipo "sobre" (portada inmersiva) | — | — | ✔ | ✔ |
| Anuncio | ✔ | ✔ | ✔ | ✔ |
| Fecha destacada | ✔ | ✔ | ✔ | ✔ |
| Countdown | — | ✔ | ✔ | ✔ |
| Cuándo y dónde (1 ubicación) | ✔ | ✔ | ✔ | ✔ |
| Cuándo y dónde (multi-ubicación) | — | — | ✔ | ✔ |
| Dress code | ✔ si aplica | ✔ si aplica | ✔ + swatch de color | ✔ + swatch de color |
| Tarjeta / Regalos | — | — | ✔ | ✔ |
| Consideraciones | ✔ | ✔ | ✔ | ✔ |
| Galería con lightbox | ✔ | ✔ | ✔ | ✔ |
| RSVP | — | Nivel 3 | Nivel 3 | Nivel 3 o 4 según necesidad |
| Footer | ✔ | ✔ | ✔ | ✔ |

**Sobre los niveles de RSVP** (detalle técnico en `rsvp.md` de la skill interna):
- **Nivel 3** (formulario propio → Google Sheets) es el default de Plus y Pro. Mantiene la estética intacta, sin costo de backend.
- **Nivel 4** (backend propio con panel) no es un ítem de catálogo — aparece solo dentro de Full Personalización, y solo si el pedido puntual del cliente lo justifica (lista cerrada con códigos individuales, control de acompañantes real, tiempo real, o cobro de seña por la web).

---

## 3. Menú a la carta — dónde se inserta cada una

Disponibles desde Pro (caso a caso) o en Full (todas). Se achicó a propósito: solo quedan funciones simples, sin backend. No forman parte del orden canónico fijo — se insertan en el punto que indica la columna "posición".

| Función | Posición en el orden | Requiere backend | Notas |
|---|---|---|---|
| FAQ | Después de Consideraciones | No | Transporte, alojamiento, niños, horarios |
| Hashtag del evento | Dentro del Footer o cerca de la Galería | No | Solo texto + ícono, no requiere integración real con redes |
| Nuestra historia | Después de Tarjeta/Regalos, antes de Consideraciones | No | Timeline breve de la pareja, texto verbatim del cliente |

**Todo lo que no está en esta tabla no es catálogo — es Full Personalización.** Multi-idioma, alojamiento con tarifa acordada, control de acompañantes, contraseña/lista cerrada, panel de administración, recordatorios automáticos, QR para invitación física, o cualquier otra función que pida el cliente: se resuelve directamente dentro del brief de Full (sin checklist, sin nivel de RSVP predefinido) — se define caso a caso qué necesita (¿backend?, ¿en qué nivel de RSVP vive?) según el pedido puntual.

---

## 4. Reglas duras que aplican a cualquier plan

Heredadas de la skill interna, no son negociables por plan:

- **Tarjeta/Regalos:** nunca inventar montos, fechas, alias ni CBU. Si falta el dato, `[REEMPLAZAR]` — no se completa a criterio propio.
- **Cuándo y dónde:** si hay ceremonia y fiesta en lugares distintos, dos bloques con dos botones de Maps. Nunca uno solo con dos direcciones.
- **RSVP:** después de enviar, mostrar confirmación visual clara y deshabilitar el botón. Nunca pedir cantidad de acompañantes sin límite.
- **Dress code:** nunca emojis como iconografía.
- **Consideraciones (niños, etc.):** el texto va verbatim, es un tema sensible que el cliente ya pensó cómo formular.

---

## Validado

- Dress code con swatch de color: exclusivo de Pro y Full. Plus y Básica no lo incluyen aunque el cliente tenga color reservado.
