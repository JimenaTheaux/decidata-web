# Identidad visual de decidata para el sitio propio

Esto es distinto de las 4 líneas estéticas del catálogo (Clásico/Botánica/Rústico/Minimalista — ver `lineas-esteticas.md` en la skill `invitaciones-digitales`, que son para las invitaciones de **clientes**). Esto es la identidad propia de **decidata** para su propio sitio (`web-decidata.com.ar`): viene del logo `decidata-web_negro.png` — el negro fuerte de las barras es el logo original y no se toca; las florcitas de línea fina + el tratamiento de "web" son el estilo a extraer y aplicar como marca personal en toda la web (cards, bordes, separadores, etc.), sumado a tipografía propia y animaciones prolijas.

No confundir estas dos identidades ni mezclar sus paletas/tipografías.

## 1. Motivo floral — línea fina, monocromo, nunca de color

Nada de la paleta de color de Botánica acá — esto se queda en escala del negro del logo (`#262626` o el que ya use `css/base.css` como texto principal), solo cambia el grosor de trazo.

**Regla de estilo:** trazo fino (1.2-1.6px), sin relleno excepto los centros de las flores (círculos chicos sólidos), ramas curvas simples, nunca simétrico ni geométrico — tiene que verse dibujado a mano, no vectorizado con precisión industrial.

SVG base (usar `currentColor` para que herede el color del contenedor):

```svg
<svg class="decidata-sprig" viewBox="0 0 60 70" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
  <path d="M30 68 C 28 50, 22 40, 26 26"/>
  <path d="M26 26 C 20 22, 14 24, 10 18"/>
  <path d="M26 26 C 30 20, 36 20, 38 14"/>
  <circle cx="8" cy="15" r="2"/><circle cx="13" cy="12" r="1.6"/><circle cx="10" cy="20" r="1.6"/>
  <circle cx="39" cy="11" r="2"/><circle cx="34" cy="10" r="1.6"/><circle cx="37" cy="16" r="1.6"/>
</svg>
```

Generar 2-3 variantes rotando/espejando este mismo sprig (no un diseño distinto por lugar — un solo motivo, reutilizado) para que no se sienta repetitivo pegado siempre igual.

**Dónde va (con moderación — es un acento, no un empapelado):**
- Esquina superior o inferior de las 4 cards de planes (sección `#planes`), una esquina por card, no las 4.
- Como separador entre secciones, chico, centrado, en vez de una línea horizontal lisa.
- Al lado del logo en el footer.
- Nunca superpuesto a texto ni dentro de los mockups de teléfono (esos ya tienen su propio lenguaje visual, las líneas estéticas).

## 2. Tipografía — Flatory Sans

**Ojo con la licencia:** Flatory Sans (Jipatype / Anupap Jaichumnan) es de uso personal gratuito — para un sitio comercial hace falta comprar la licencia comercial en jipatype.com antes de subirla a producción. Mientras se resuelve la licencia, usar como fallback algo cercano y con licencia libre para no bloquear el desarrollo (ej. "Sora" o "General Sans" de Google Fonts/Fontshare, geométrica y limpia, similar espíritu).

```css
@font-face {
  font-family: 'Flatory Sans';
  src: url('/assets/fonts/FlatorySans-Regular.woff2') format('woff2'); /* una vez comprada la licencia */
  font-weight: 400;
}
:root {
  --font-decidata: 'Flatory Sans', 'Sora', -apple-system, sans-serif;
}
```

Aplicar `--font-decidata` a los títulos y nav del sitio propio — esto NO reemplaza las tipografías de las 4 líneas estéticas (esas son para las invitaciones de cliente, siguen usando lo que ya define `lineas-esteticas.md`).

## 3. Motion — mínimo y profesional, no efectista

Reglas de devs senior: la animación se nota cuando falta, no cuando sobra. Todo corto (150-300ms), `ease-out` para entradas, `ease-in` para salidas, y SIEMPRE respetando `prefers-reduced-motion`.

```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

- **Scroll-reveal suave:** las cards de planes y los mockups de teléfono aparecen con `opacity: 0` + `translateY(12px)` → `opacity:1` + `translateY(0)` al entrar en viewport (Intersection Observer, no una librería entera para esto).
- **Hover en cards:** `translateY(-4px)` + sombra un poco más marcada, transición 200ms. Nada de rotaciones ni escalas grandes.
- **Header sticky:** sombra sutil que aparece recién después de 20-30px de scroll (no desde el pixel 0), para que se sienta que "reacciona" en vez de estar siempre pesado.
- **Botones (CTA, WhatsApp):** feedback de `scale(0.97)` al click, no solo al hover — se siente más "táctil" en celular.
- **Toggles de paleta/tipografía** (Fase 2): transición de color con `transition: background-color 200ms ease, color 200ms ease` — nunca un cambio abrupto.

No instalar una librería de animación (GSAP, Framer Motion, etc.) para esto — CSS transitions + Intersection Observer alcanza y sobra para lo que se pide.

## 4. Dónde aplicar cada cosa

| Elemento | Motivo floral | Tipografía `--font-decidata` | Motion |
|---|---|---|---|
| Header / nav | — | Sí | Sombra sticky al scroll |
| Cards de planes (`#planes`) | 1 esquina por card | Títulos de la card | Scroll-reveal + hover `translateY(-4px)` |
| Separadores entre secciones | Sí, chico y centrado | — | — |
| Footer | Al lado del logo | Sí | — |
| Mockups de teléfono | Nunca | No (usan la tipografía de la línea estética activa) | Scroll-reveal |
| Botones CTA / WhatsApp | — | Sí | `scale(0.97)` al click |
| Toggles paleta/tipografía | — | — | Transición de color 200ms |

## Checklist de cierre

- [ ] Sprig SVG con `currentColor`, reutilizado (no un diseño nuevo por lugar), en escala de negro/gris — nunca de color.
- [ ] Aparece con moderación: 1 esquina por card, separadores entre secciones, footer — no en los mockups de teléfono.
- [ ] Flatory Sans con nota de licencia + fallback funcionando mientras tanto.
- [ ] Animaciones con duración 150-300ms, `prefers-reduced-motion` respetado.
- [ ] Probado en celular real — el motion no se siente pesado ni tironea el scroll.
