// Dulce Edén — movimiento
(function () {
  document.documentElement.classList.add('js');
  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Los sabores aparecen uno tras otro al entrar en pantalla
  var items = document.querySelectorAll('[data-ver]');
  if (sinMovimiento || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visto'); });
    return;
  }
  var ojo = new IntersectionObserver(function (entradas) {
    var n = 0;
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.setProperty('--espera', (n++ * 90) + 'ms');
      e.target.classList.add('visto');
      ojo.unobserve(e.target);
    });
  }, { threshold: 0.25 });
  items.forEach(function (el) { ojo.observe(el); });

  // La vitrina de la portada sigue un poco al cursor
  var vitrina = document.querySelector('.vitrina');
  if (vitrina && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5).toFixed(3);
      var y = (e.clientY / window.innerHeight - 0.5).toFixed(3);
      vitrina.style.setProperty('--mx', x);
      vitrina.style.setProperty('--my', y);
    }, { passive: true });
  }
})();
