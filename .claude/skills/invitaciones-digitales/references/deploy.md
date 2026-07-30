# Deploy y dominio

## Hosting

Sitio estático sin build. Opciones equivalentes, todas gratis:

| Plataforma | Subdominio | Notas |
|---|---|---|
| **Vercel** | `proyecto.vercel.app` | Deploy desde repo, preview por commit. Framework: "Other", sin build command |
| **GitHub Pages** | `usuario.github.io/repo` | Settings → Pages → branch main → root |
| **Cloudflare Pages** | `proyecto.pages.dev` | Buen CDN, límites generosos |
| **Netlify** | `proyecto.netlify.app` | Permite drag & drop de la carpeta, sin repo |

Para un cliente que no usa Git, Netlify drag & drop es lo más simple de explicar.

## Dominio

Freenom cerró en febrero de 2024 — ya no existen dominios gratis tipo `.tk`, `.ml`, `.ga`.

**Gratis (subdominios):** los de la tabla de arriba, o `eu.org` (gratis y sin marca de plataforma, pero aprobación manual que puede tardar semanas).

**Barato, recomendado:**
- **Argentina:** `.com.ar` en NIC Argentina. La opción más económica. Requiere CUIL y Clave Fiscal nivel 2. Verificar el precio vigente en nic.ar — cambió varias veces.
- **Internacional:** `.com` o `.ar` en Porkbun o Namecheap, ~10-15 USD/año.

Un `jimeyli.com.ar` cuesta poco y se ve infinitamente mejor en un WhatsApp que `boda-jimeyli.vercel.app`. Vale la pena sugerirlo.

Conectarlo en Vercel: Settings → Domains → agregar → configurar los registros DNS que indica. El plan gratuito acepta dominio propio.

---

## Checklist de publicación

Antes de que el cliente mande el link:

**Contenido**
- [ ] Ningún `[REEMPLAZAR]` quedó en el HTML
- [ ] Fechas, montos y alias verificados con el cliente
- [ ] Link de Maps abre el lugar correcto
- [ ] Link de RSVP / WhatsApp funciona

**Assets**
- [ ] Todas las fotos cargan (revisar consola por 404)
- [ ] Fotos comprimidas, ninguna >300KB
- [ ] Logo en versión oscura y clara
- [ ] mp3 carga y el botón de play funciona

**Preview de WhatsApp**
- [ ] `og:image` en URL **absoluta**, 1200×630px
- [ ] `og:title` y `og:description` correctos
- [ ] Probado mandando el link a uno mismo por WhatsApp

**Técnico**
- [ ] Countdown apunta a la fecha correcta con timezone `-03:00`
- [ ] Se ve bien en 360px y 390px de ancho
- [ ] Sin errores en consola
- [ ] Probado en iOS Safari y Android Chrome (los `backdrop-filter` y `aspect-ratio` se comportan distinto)
- [ ] `prefers-reduced-motion` respetado
- [ ] Favicon puesto

**Después de publicar**
- [ ] Abrir el link real desde un celular, con datos móviles, no wifi
- [ ] Verificar que el preview de WhatsApp salga bien **la primera vez** (WhatsApp cachea agresivamente)

---

## Entregable al cliente

Si el cliente va a seguir editando, entregar:
- La carpeta completa con estructura clara
- El `MANUAL-DISENO.md` y el `ESTRUCTURA-CONTENIDO.md`
- Instrucciones de cómo reemplazar fotos (nombres exactos y ubicación)
- Accesos: repo, plataforma de hosting, dominio

Si el cliente no toca código, entregar solo el link y quedarse con el mantenimiento.
