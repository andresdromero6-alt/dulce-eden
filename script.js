// Dulce Edén — movimiento
(function () {
  document.documentElement.classList.add('js');
  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Los sabores aparecen uno tras otro al entrar en pantalla
  // Ficha de cada sabor: se abre al tocar una tarjeta
  var ficha = document.getElementById('ficha');
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('[data-sabor]'));
  var actual = 0;
  if (ficha && typeof ficha.showModal === 'function') {
    var mostrar = function (i) {
      actual = (i + enlaces.length) % enlaces.length;
      var d = enlaces[actual].dataset;
      var hay = d.disponible === 'si';
      var img = document.getElementById('ficha-img');
      img.src = 'assets/sabores/' + d.sabor + '.webp';
      img.alt = 'Alfajor ' + d.nombre;
      img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
      document.getElementById('ficha-nombre').textContent = d.nombre;
      document.getElementById('ficha-desc').textContent = d.desc;
      document.getElementById('ficha-estado').textContent = hay ? 'Disponible' : 'Coming soon';
      document.getElementById('ficha-pedir-texto').textContent = hay ? 'Pedir por WhatsApp' : 'Preguntar por WhatsApp';
      ficha.classList.toggle('es-pronto', !hay);
    };
    enlaces.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        mostrar(i);
        ficha.showModal();
      });
    });
    ficha.addEventListener('click', function (e) {
      if (e.target === ficha || e.target.closest('[data-cerrar]')) { ficha.close(); return; }
      var paso = e.target.closest('[data-paso]');
      if (paso) mostrar(actual + Number(paso.dataset.paso));
    });
    ficha.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') mostrar(actual + 1);
      if (e.key === 'ArrowLeft') mostrar(actual - 1);
    });
    ficha.addEventListener('close', function () { enlaces[actual].focus({ preventScroll: true }); });
  }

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
