(function () {
  // Le anteprime si animano solo quando sono sullo schermo:
  // chi scorre le vede partire, e il telefono non lavora per quelle nascoste.
  var palchi = document.querySelectorAll('.palco');
  if (!('IntersectionObserver' in window)) {
    palchi.forEach(function (p) { p.classList.remove('fermo'); });
  } else {
    var osservatore = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) { v.target.classList.toggle('fermo', !v.isIntersecting); });
    }, { threshold: 0.5 });
    palchi.forEach(function (p) { osservatore.observe(p); });
  }

  // Carosello dei lavori
  var binario = document.getElementById('vetrine');
  if (binario) {
    var schede = Array.prototype.slice.call(binario.querySelectorAll('.vetrina'));
    var pallini = Array.prototype.slice.call(document.querySelectorAll('.pallini button'));
    var prec = document.getElementById('prec');
    var succ = document.getElementById('succ');
    var numero = document.getElementById('n-attivo');
    var attivo = -1;

    function centro(el) { return el.offsetLeft + el.offsetWidth / 2; }
    function vaiA(i) {
      i = Math.max(0, Math.min(schede.length - 1, i));
      binario.scrollTo({ left: schede[i].offsetLeft });
    }
    // La freccia "avanti" smette di invitare appena la persona usa il carosello
    function basta() { succ.classList.remove('invita'); }
    ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach(function (ev) {
      binario.addEventListener(ev, basta, { passive: true, once: true });
    });
    prec.addEventListener('click', basta);
    succ.addEventListener('click', basta);
    function aggiorna() {
      var mezzo = binario.scrollLeft + binario.clientWidth / 2;
      var vicino = 0, distanza = Infinity;
      schede.forEach(function (s, i) {
        var d = Math.abs(centro(s) - mezzo);
        if (d < distanza) { distanza = d; vicino = i; }
      });
      if (vicino === attivo) return;
      if (attivo !== -1) basta();
      attivo = vicino;
      schede.forEach(function (s, i) { s.classList.toggle('attiva', i === attivo); });
      pallini.forEach(function (p, i) { p.setAttribute('aria-current', i === attivo ? 'true' : 'false'); });
      numero.textContent = attivo + 1;
      prec.disabled = attivo === 0;
      succ.disabled = attivo === schede.length - 1;
    }

    var attesa;
    binario.addEventListener('scroll', function () {
      cancelAnimationFrame(attesa);
      attesa = requestAnimationFrame(aggiorna);
    }, { passive: true });
    window.addEventListener('resize', function () { attivo = -1; aggiorna(); });
    prec.addEventListener('click', function () { vaiA(attivo - 1); });
    succ.addEventListener('click', function () { vaiA(attivo + 1); });
    pallini.forEach(function (p, i) { p.addEventListener('click', function () { vaiA(i); }); });
    binario.addEventListener('keydown', function (e) {
      if (e.target !== binario) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); vaiA(attivo + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); vaiA(attivo - 1); }
    });
    aggiorna();
  }

  var anno = document.getElementById('anno');
  if (anno) anno.textContent = new Date().getFullYear();
})();
