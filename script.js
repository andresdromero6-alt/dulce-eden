// Dulce Edén — movimiento
(function () {
  var raiz = document.documentElement;
  raiz.classList.add('js');

  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Los sabores llegan rodando cuando entran en pantalla
  var rodantes = document.querySelectorAll('[data-rodar]');
  if (sinMovimiento || !('IntersectionObserver' in window)) {
    rodantes.forEach(function (el) { el.classList.add('visto'); });
  } else {
    var ojo = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visto'); ojo.unobserve(e.target); }
      });
    }, { threshold: 0.3 });
    rodantes.forEach(function (el) { ojo.observe(el); });
  }

  // Los alfajores de la portada giran un poco al hacer scroll
  if (!sinMovimiento) {
    var oes = document.querySelectorAll('.ho .o');
    var pendiente = false;
    window.addEventListener('scroll', function () {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight * 1.3) {
          oes.forEach(function (o, i) {
            o.style.setProperty('--giro', (y * (0.16 + i * 0.05)).toFixed(1) + 'deg');
          });
        }
        pendiente = false;
      });
    }, { passive: true });
  }
})();
