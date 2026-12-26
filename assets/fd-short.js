/* Móvil: en las tarjetas solo se muestra la primera palabra del título (el resto se oculta con CSS) */
(function () {
  document.querySelectorAll('.fd-cards .fd-card h3').forEach(function (h) {
    var t = (h.textContent || '').trim(); var i = t.indexOf(' ');
    if (i < 0) return;
    h.setAttribute('aria-label', t);
    h.innerHTML = '<span class="fd-w1">' + t.slice(0, i).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span><span class="fd-wr"> ' + t.slice(i + 1).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>';
  });
})();
