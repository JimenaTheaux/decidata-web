/* ==========================================================================
   countdown.js — cada mockup calcula su propio countdown a partir de la
   fecha real en data-fecha (una por línea, ver index.html). Sin dependencia
   de armador.js: esto no toca clases de paleta/tipografía, solo texto.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const countdowns = document.querySelectorAll('.m-countdown[data-fecha]');
  if (!countdowns.length) return;

  function actualizar() {
    const ahora = Date.now();

    countdowns.forEach((countdown) => {
      const objetivo = new Date(countdown.dataset.fecha).getTime();
      const restante = Math.max(0, objetivo - ahora);

      const dias = Math.floor(restante / 86400000);
      const horas = Math.floor((restante % 86400000) / 3600000);
      const minutos = Math.floor((restante % 3600000) / 60000);

      const [nDias, nHoras, nMinutos] = countdown.querySelectorAll('.n');
      if (nDias) nDias.textContent = String(dias);
      if (nHoras) nHoras.textContent = String(horas).padStart(2, '0');
      if (nMinutos) nMinutos.textContent = String(minutos).padStart(2, '0');
    });
  }

  actualizar();
  setInterval(actualizar, 60000);
});
