/* ==========================================================================
   main.js — Fase 4: header sticky (toggle mobile), dropdown "Líneas" y
   pre-apertura del mockup correspondiente. No reescribe la lógica de
   toggles de paleta/tipografía de armador.js: solo dispara el click que un
   usuario dispararía a mano sobre el .telefono-frame ya existente.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownBtn = document.querySelector('.nav-dropdown-btn');

  navToggle?.addEventListener('click', () => {
    const abierto = header.classList.toggle('nav-abierto');
    navToggle.setAttribute('aria-expanded', String(abierto));
  });

  dropdownBtn?.addEventListener('click', (evento) => {
    evento.stopPropagation();
    const abierto = dropdown.classList.toggle('is-abierto');
    dropdownBtn.setAttribute('aria-expanded', String(abierto));
  });

  document.addEventListener('click', (evento) => {
    if (dropdown && !dropdown.contains(evento.target)) {
      dropdown.classList.remove('is-abierto');
      dropdownBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('nav-abierto');
      navToggle?.setAttribute('aria-expanded', 'false');
      dropdown?.classList.remove('is-abierto');
      dropdownBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('.nav-dropdown-menu a[data-linea]').forEach((link) => {
    link.addEventListener('click', (evento) => {
      evento.preventDefault();
      const slug = link.dataset.linea;
      const wrap = document.querySelector(`.linea-${slug}`)?.closest('.telefono-wrap');
      const frame = wrap?.querySelector('.telefono-frame');
      if (!wrap || !frame) return;

      // El modal se centra en pantalla sin importar el scroll, así que no
      // hace falta desplazar la página hasta la tarjeta de origen.
      if (!wrap.classList.contains('activo')) frame.click();
    });
  });
});
