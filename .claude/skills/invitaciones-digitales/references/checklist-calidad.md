# Checklist de calidad pre-entrega

Correr esto antes de mandarle el link al cliente. Es lo que separa "funciona" de "profesional" — la mayoría son cosas invisibles hasta que fallan en el peor momento (el invitado abriendo el link en la calle, con poca señal).

## Mobile real
- [ ] Probado en un celular real, no solo en el inspector del navegador achicado.
- [ ] Nada de scroll horizontal accidental (`overflow-x: hidden` en `body` como red de seguridad).
- [ ] Tap targets (botones, RSVP, CTA) de al menos 44×44px.

## Peso y velocidad
- [ ] Todas las fotos <300KB, redimensionadas a ~900px de lado mayor.
- [ ] `loading="lazy"` en fotos de galería, nunca en la principal (la principal debe pintar rápido).
- [ ] Sin librerías innecesarias — el archivo único no debería depender de un CDN que puede caerse.

## Preview de WhatsApp (crítico, se ve antes que la web)
- [ ] Meta tags `og:title`, `og:description`, `og:image` presentes (ver Fase 3 del `SKILL.md` principal).
- [ ] `og:image` es URL absoluta, 1200×630px.
- [ ] Probado mandándose el link a uno mismo por WhatsApp **después de publicar** — WhatsApp cachea agresivamente, si sale mal corregirlo temprano.

## Funcional
- [ ] Countdown calculado con timezone explícito (`-03:00`), no relativo al navegador.
- [ ] RSVP: botón se deshabilita al enviar, muestra confirmación clara, no se puede enviar dos veces.
- [ ] Botones "¿Cómo llegar?" abren Google Maps con `query_place_id`, no solo el nombre del lugar.
- [ ] Alias de tarjeta con botón "Copiar" funcionando y con feedback visual.
- [ ] Ningún dato inventado — todo `[REEMPLAZAR]` sin completar bloquea el envío al cliente, no se completa a criterio propio.

## Accesibilidad mínima
- [ ] Contraste de texto suficiente (especialmente en líneas pastel — ver `lineas-esteticas.md`, Línea Minimalista).
- [ ] Focus visible en elementos interactivos (RSVP, botones).
- [ ] `alt` en todas las fotos.
- [ ] `prefers-reduced-motion` respetado (bloque CSS de Fase 3 del `SKILL.md`).

## Antes de mandar el link
- [ ] Favicon presente (evita el ícono roto en la pestaña/compartidos).
- [ ] Dominio o subdominio final probado, no el preview de Vercel.
- [ ] Fecha de vigencia (1 mes post-evento) anotada en el calendario propio para dar de baja a tiempo — ver `planes-y-alcance.md`.
