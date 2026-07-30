# Planes y alcance comercial de decidata

Capa comercial sobre la metodología técnica: qué sección/función entra en cada plan, qué nivel de RSVP corresponde, tiempos de entrega y política de vigencia. Consultar esto antes de decidir qué construir para un cliente — el plan que contrató determina el alcance, no lo que "quedaría lindo".

Fuente completa (con benchmark de mercado y racional de precio): `proyecto-invitaciones-digitales.md` del proyecto. Esto es el resumen operativo para desarrollo.

---

## Planes (pago único, no suscripción)

| Plan | Incluye (además del anterior) | RSVP | Precio (USD, provisorio) | Entrega |
|---|---|---|---|---|
| **Básica** | Landing 1 página: header, hero, anuncio, fecha, cuándo/dónde, dress code si aplica, consideraciones, galería, footer. Sin countdown, sin RSVP, sin música, sin tarjeta/regalos. | — | $65 | 7 días hábiles |
| **Plus** | + Countdown + música (playlist/canción, botón explícito, nunca autoplay) + RSVP | Nivel 3 (formulario propio → Google Sheets) | $100 | 7 días hábiles |
| **Pro** | + Portada inmersiva tipo "sobre" + tarjeta/regalos + multi-ubicación + dress code con swatch de color + animaciones reveal cuidadas | Nivel 3 | $150 | 7 días hábiles |
| **Full Personalización** | Todo lo de Pro + Branding + cualquier función a medida, sin checklist fijo | Nivel 3 o 4 según necesidad puntual | $250 | hasta 15 días hábiles |

**Extras (add-on, se suman a cualquier plan):**
- **Branding** — logo (oscura + clara), tipografía, paleta. $50. Corre el plazo a 15 días.
- **Save the Date** — pieza aparte en PNG único para WhatsApp, no es landing.

**Rondas de revisión incluidas:** Básica 1 · Plus 2 · Pro 2 · Full ilimitadas (dentro de alcance).

**Dress code con swatch de color:** exclusivo de Pro y Full. Plus y Básica no lo incluyen aunque el cliente tenga color reservado.

**Nuestra historia** (timeline de la pareja): función a la carta, no exclusiva de un plan — se evalúa caso a caso desde Pro.

---

## Menú a la carta (funciones simples, sin backend)

Disponibles desde Pro (caso a caso) o en Full (todas):
- Mesa de regalos / lista de regalos externa
- FAQ
- Hashtag del evento
- Nuestra historia

**Todo lo demás no es catálogo — es Full Personalización.** Multi-idioma, alojamiento con tarifa acordada, control de acompañantes, contraseña/lista cerrada, panel de administración, recordatorios automáticos, QR para invitación física, o cualquier otra función puntual: se resuelve dentro del brief de Full, sin checklist fijo, definiendo caso a caso si necesita Nivel 4 de RSVP (ver `rsvp.md`).

---

## Vigencia y cierre (aplica a todos los planes)

- La invitación queda activa hasta **1 mes después del evento**. Después se despublica.
- Al cerrarla, se entrega un **PDF de recuerdo** (versión estática: portada, fecha, foto principal, galería, agradecimiento).
- Hosting extendido más allá del mes es un extra aparte, no default de ningún plan.

## Dominio

- **Default: dominio genérico de Vercel** (ej. `bodamariayjuan.vercel.app`). No comprar dominio propio salvo pedido explícito del cliente.
- Dominio propio (`.com.ar` u otro) se cotiza aparte — no está incluido en ningún plan.

## Límite de invitados

- **Sin límite, en cualquier plan.** No implementar ningún tope de invitados ni de envíos en el RSVP.

---

## Líneas estéticas

Ver `lineas-esteticas.md` — 4 líneas (Clásico, Botánica, Rústico, Minimalista), cada una con 2 paletas y 2 combinaciones de tipografía, independientes del plan.

**Estado de validación (revisar antes de tratar como definitivo):**
- Nombres, paletas base y tipografías: validados.
- Tratamiento D (foto, Rústico), Galería G4 y Tratamiento E (foto, Botánica): nuevos, pendientes de validar con un caso real antes de sumarlos a `tratamiento-fotos.md` como estándar.
- Tratamiento C (cameo ovalado): quedó libre, sin línea asignada, tras el cambio de Botánica a Tratamiento E.
- HEX definitivos: siguen siendo borrador de trabajo, no cerrados en piedra.
