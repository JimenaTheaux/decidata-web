# Tratamiento de fotos

Las fotos son lo que el cliente más mira y lo que más iteraciones genera. Probar los layouts con las fotos reales antes de integrar.

## Filtro unificador

Aplicar a todas las fotos de la invitación:

```css
.ph{ filter: saturate(.88) contrast(.97) brightness(1.02); }
```

Empareja fotos de distintas horas y cámaras sin que se lea como "filtro de Instagram". Si las fotos vienen de una sesión profesional ya editada, bajarlo o quitarlo — el fotógrafo ya hizo ese trabajo.

## object-position

El default `50% 50%` corta cabezas en recortes verticales. Ajustar foto por foto:

```html
<img class="ph" src="..." style="object-position: 50% 30%">
```

Regla práctica: si el sujeto está en el tercio superior, usar `~30%`. Si es un plano abierto donde el sujeto está bajo, `~45-50%`.

---

## Foto principal — tres tratamientos

### A · Arco con marco desplazado

Papelería fina. El más sobrio.

```css
.h1-cont{position:relative;width:76%;margin:0 auto}
.h1-arco{
  aspect-ratio:4/5;border-radius:170px 170px 14px 14px;
  overflow:hidden;box-shadow:var(--sombra);position:relative;z-index:2;
}
.h1-borde{
  position:absolute;inset:0;transform:translate(14px,14px);
  border:1px solid var(--oliva);border-radius:170px 170px 14px 14px;z-index:1;
}
```

Opcional: fecha vertical al costado con `writing-mode: vertical-rl`.

### B · Full-bleed editorial

El más inmersivo. La foto sangra hasta los bordes del contenedor y hereda el radio superior del sheet.

```css
.hero-foto{
  width:100%;aspect-ratio:3/4;overflow:hidden;
  border-radius:28px 28px 0 0;  /* mismo radio que el tope del sheet */
}
.hero-foto img{width:100%;height:100%;object-fit:cover}
```

Con texto encima, agregar velo para legibilidad:

```css
.velo{position:absolute;inset:0;
  background:linear-gradient(to top,rgba(63,74,62,.45) 0%,rgba(63,74,62,0) 45%)}
```

Sin texto encima, no poner velo: ensucia la foto sin necesidad.

### C · Cameo ovalado

Vintage romántico. Bueno para plano medio de a dos.

```css
.h3-oval{
  aspect-ratio:3/4;
  border-radius:50% 50% 50% 50% / 42% 42% 58% 58%;
  overflow:hidden;
  outline:1px solid var(--linea);outline-offset:10px;
}
```

---

## Galería — tres layouts

### G1 · Collage desfasado (recomendado)

Dos columnas, la derecha arranca más abajo. Ritmo editorial, admite 4 fotos.

```css
.galeria{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.galeria .col{display:flex;flex-direction:column;gap:14px}
.galeria .col-2{margin-top:34px}
.galeria .f{border-radius:10px;overflow:hidden;box-shadow:var(--sombra)}
.galeria .r45{aspect-ratio:4/5}
.galeria .r11{aspect-ratio:1}
```

Alternar verticales (4/5) y horizontales (1/1) entre columnas para que no quede todo del mismo alto.

### G2 · Filmstrip deslizable

Carrusel horizontal con snap. Gesto natural en celular, admite N fotos sin alargar la página.

```css
.filmstrip{
  display:flex;gap:14px;overflow-x:auto;
  scroll-snap-type:x mandatory;scrollbar-width:none;
}
.filmstrip::-webkit-scrollbar{display:none}
.filmstrip .f{
  flex:0 0 72%;aspect-ratio:4/5;border-radius:10px;
  overflow:hidden;scroll-snap-align:center;
}
```

Agregar dots indicadores debajo — sin ellos, mucha gente no descubre que se desliza.

### G3 · Tríptico con arco central

Tres verticales, la del medio en arco y elevada. Simetría de capilla, cierra bien.

```css
.triptico{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:12px;align-items:end}
.triptico .lat{aspect-ratio:3/4.6}
.triptico .cen{aspect-ratio:3/4.6;border-radius:999px 999px 10px 10px;transform:translateY(-16px)}
```

**Coherencia:** si la foto principal NO usa arco, no poner arcos en la galería. Las formas tienen que responder entre sí o no significan nada.

---

## Lightbox

Sin librerías. Overlay + JS vanilla:

```js
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');

document.querySelectorAll('.galeria img').forEach(img => {
  img.addEventListener('click', () => {
    lbImg.src = img.src;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function cerrar(){
  lb.classList.remove('open');
  document.body.style.overflow = '';
}
lb.addEventListener('click', e => { if(e.target !== lbImg) cerrar(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') cerrar(); });
```

```css
#lightbox{
  position:fixed;inset:0;z-index:100;display:none;
  align-items:center;justify-content:center;
  background:rgba(63,74,62,.92);opacity:0;transition:opacity .3s;
}
#lightbox.open{display:flex;opacity:1}
#lightbox img{max-width:92vw;max-height:86vh;object-fit:contain;border-radius:10px}
```

Bloquear el scroll del body es lo que más se olvida y lo que más molesta.

---

## Optimización

- Comprimir a <300KB por foto. `PIL` con `quality=78, optimize=True` da buen resultado.
- Redimensionar a 900px de lado mayor: alcanza para retina en un ancho de 520px.
- `loading="lazy"` en las de galería, nunca en la principal.
- Considerar webp con fallback jpg si hay muchas fotos.

## Propuestas al cliente

Para que valide layouts, generar un HTML con las fotos embebidas en base64 — archivo único que se abre con doble click, sin dependencias de rutas:

```python
import base64, io
from PIL import Image
im = Image.open(ruta).convert('RGB')
im.thumbnail((900,900))
buf = io.BytesIO(); im.save(buf,'JPEG',quality=78,optimize=True)
src = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()
```

Mostrar cada foto candidata en los tres tratamientos, lado a lado.
