/* ==========================================================================
   motion.js — Identidad propia de decidata: scroll-reveal de cards de
   planes y mockups + sombra del header sticky al hacer scroll.
   Progressive enhancement: sin JS o sin IntersectionObserver, todo queda
   visible por default (la clase que oculta la recién agrega el JS).
   Ver skill web-decidata-sitio → references/identidad-decidata.md.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const objetivos = document.querySelectorAll('.plan-card, .telefono-wrap, .funcionalidad-card');

  if (!prefiereMenosMovimiento && 'IntersectionObserver' in window) {
    objetivos.forEach((el) => el.classList.add('reveal-init'));

    const observer = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-visible');
          observer.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    objetivos.forEach((el) => observer.observe(el));
  }

  const header = document.querySelector('.site-header');
  if (header) {
    const actualizarSombraHeader = () => {
      header.classList.toggle('con-sombra', window.scrollY > 24);
    };
    actualizarSombraHeader();
    window.addEventListener('scroll', actualizarSombraHeader, { passive: true });
  }
});
