/* ==========================================================================
   armador.js — Fase 2: modal centrado por línea estética, con toggles de
   paleta (A/B) y tipografía (1/2) en vivo, y flechas para hojear entre
   líneas sin cerrar el modal. El estado de cada línea vive en las clases
   del propio DOM de su .telefono-wrap, así el toggle de una línea nunca
   pisa el de otra. Al abrir, .telefono-escala y .m-toggles se mueven al
   modal (mismo nodo, sin duplicar markup); al cerrar o cambiar de línea,
   vuelven a su .telefono-wrap de origen.
   ========================================================================== */

/* Texto de contraste sobre el acento activo de cada toggle — algunos acentos
   son medio/oscuros (piden texto claro) y otros son pastel claro (piden
   texto oscuro); no hay una regla única de luminancia que sirva para las 4
   líneas, así que queda fijado a mano por línea + paleta. */
const CONTRASTE_ACENTO = {
  clasico: { a: '#FBF9F4', b: '#26262A' },
  botanica: { a: '#F7F5EF', b: '#F5F3EC' },
  rustico: { a: '#EFE4D3', b: '#F3E9DC' },
  minimalista: { a: '#4A4A46', b: '#4A4A46' },
};

document.addEventListener('DOMContentLoaded', () => {
  const wraps = Array.from(document.querySelectorAll('.telefono-wrap'));
  const modal = document.getElementById('linea-modal');
  if (!modal || !wraps.length) return;

  const dialogo = modal.querySelector('.linea-modal-dialog');
  const backdrop = modal.querySelector('.linea-modal-backdrop');
  const titulo = modal.querySelector('.linea-modal-titulo');
  const montajeTelefono = modal.querySelector('.linea-modal-telefono');
  const montajeToggles = modal.querySelector('.linea-modal-toggles');
  const btnCerrar = modal.querySelector('.linea-modal-cerrar');
  const btnPrev = modal.querySelector('.linea-modal-flecha--prev');
  const btnNext = modal.querySelector('.linea-modal-flecha--next');
  const botonesNavMovil = modal.querySelectorAll('.linea-modal-flecha-movil');

  let indiceActivo = -1;
  let disparador = null;

  wraps.forEach((wrap, indice) => {
    const escala = wrap.querySelector('.telefono-escala');
    const frame = wrap.querySelector('.telefono-frame');
    const screen = wrap.querySelector('.telefono-screen');
    const estado = wrap.querySelector('.telefono-label-estado');
    const toggles = wrap.querySelector('.m-toggles');
    const botones = wrap.querySelectorAll('.m-toggle-btn');
    const nombre = wrap.querySelector('.telefono-label strong')?.textContent ?? '';

    wrap._decidata = { escala, toggles, nombre };

    frame.addEventListener('click', () => abrir(indice, frame));

    botones.forEach((boton) => {
      boton.addEventListener('click', (evento) => {
        evento.stopPropagation();

        const tipo = boton.dataset.toggle;   // 'paleta' | 'tipografia'
        const valor = boton.dataset.valor;   // 'a'/'b' o '1'/'2'

        toggles.querySelectorAll(`.m-toggle-btn[data-toggle="${tipo}"]`)
          .forEach((b) => {
            const activo = b === boton;
            b.classList.toggle('is-activo', activo);
            b.setAttribute('aria-pressed', String(activo));
          });

        if (tipo === 'paleta') {
          screen.classList.remove('paleta-a', 'paleta-b');
          screen.classList.add(`paleta-${valor}`);
        } else {
          screen.classList.remove('tipografia-1', 'tipografia-2');
          screen.classList.add(`tipografia-${valor}`);
        }

        actualizarEstado();
      });
    });

    function actualizarEstado() {
      const paleta = screen.classList.contains('paleta-b') ? 'B' : 'A';
      const tipografia = screen.classList.contains('tipografia-2') ? '2' : '1';
      estado.textContent = `Paleta ${paleta} · Tipografía ${tipografia}`;
      actualizarAcentoToggle();
    }

    function actualizarAcentoToggle() {
      const paleta = screen.classList.contains('paleta-b') ? 'b' : 'a';
      const slug = Array.from(screen.classList)
        .find((c) => c.startsWith('linea-'))
        ?.replace('linea-', '');
      const acento = getComputedStyle(screen).getPropertyValue('--_acento').trim();
      const contraste = CONTRASTE_ACENTO[slug]?.[paleta] ?? '#f7f3ec';
      toggles.style.setProperty('--_toggle-acento', acento);
      toggles.style.setProperty('--_toggle-contraste', contraste);
    }

    actualizarAcentoToggle();
  });

  function montarEnModal(indice) {
    const wrap = wraps[indice];
    const { escala, toggles, nombre } = wrap._decidata;
    montajeTelefono.appendChild(escala);
    montajeToggles.appendChild(toggles);
    titulo.textContent = nombre;
    wrap.classList.add('activo');
    indiceActivo = indice;
  }

  function desmontarDeModal() {
    if (indiceActivo === -1) return;
    const wrap = wraps[indiceActivo];
    const { escala, toggles } = wrap._decidata;
    const label = wrap.querySelector('.telefono-label');
    wrap.insertBefore(escala, label);
    wrap.insertBefore(toggles, label);
    wrap.classList.remove('activo');
    indiceActivo = -1;
  }

  function abrir(indice, elementoDisparador) {
    if (indice === indiceActivo) {
      modal.focus();
      return;
    }

    disparador = elementoDisparador;
    montarEnModal(indice);

    modal.hidden = false;
    document.body.classList.add('linea-modal-abierto');
    requestAnimationFrame(() => modal.classList.add('is-visible'));

    document.addEventListener('keydown', alPresionarTecla);
    modal.focus();
  }

  function cerrar() {
    if (indiceActivo === -1) return;

    modal.classList.remove('is-visible');

    const finalizarCierre = () => {
      modal.hidden = true;
      desmontarDeModal();
    };

    const duracion = parseFloat(getComputedStyle(dialogo).transitionDuration) * 1000;
    if (duracion > 20) {
      dialogo.addEventListener('transitionend', finalizarCierre, { once: true });
    } else {
      finalizarCierre();
    }

    document.body.classList.remove('linea-modal-abierto');
    document.removeEventListener('keydown', alPresionarTecla);

    disparador?.focus();
    disparador = null;
  }

  function irA(delta) {
    if (indiceActivo === -1) return;
    const siguiente = (indiceActivo + delta + wraps.length) % wraps.length;
    desmontarDeModal();
    montarEnModal(siguiente);
    modal.focus();
  }

  function elementosFocables() {
    // offsetParent es null en elementos display:none — filtra automáticamente
    // las flechas fijas (ocultas en mobile) o la nav móvil (oculta en desktop)
    // según cuál esté realmente visible, sin depender de un breakpoint fijo acá.
    return [btnPrev, ...montajeToggles.querySelectorAll('.m-toggle-btn'), btnCerrar, btnNext, ...botonesNavMovil]
      .filter((el) => el && el.offsetParent !== null);
  }

  function alPresionarTecla(evento) {
    if (evento.key === 'Escape') {
      cerrar();
      return;
    }
    if (evento.key === 'ArrowRight') {
      irA(1);
      return;
    }
    if (evento.key === 'ArrowLeft') {
      irA(-1);
      return;
    }
    if (evento.key === 'Tab') {
      const focables = elementosFocables();
      const primero = focables[0];
      const ultimo = focables[focables.length - 1];

      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    }
  }

  backdrop.addEventListener('click', cerrar);
  btnCerrar.addEventListener('click', cerrar);
  btnPrev.addEventListener('click', () => irA(-1));
  btnNext.addEventListener('click', () => irA(1));
  botonesNavMovil.forEach((boton) => {
    boton.addEventListener('click', () => irA(Number(boton.dataset.dir)));
  });
});
