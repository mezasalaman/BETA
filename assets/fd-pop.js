/* Pop-up de imágenes (galería con miniaturas) — sin <dialog>, sin saltos de scroll */
(function () {
  var open, root, last;
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function lock(on) {
    var h = document.documentElement;
    if (on) { var sw = window.innerWidth - h.clientWidth; h.style.overflow = 'hidden'; if (sw > 0) h.style.paddingRight = sw + 'px'; }
    else { h.style.overflow = ''; h.style.paddingRight = ''; }
  }
  function close() {
    if (!open) return; open = false; root.classList.remove('is-in');
    var r = root; setTimeout(function () { r.remove(); }, 220);
    lock(false); document.removeEventListener('keydown', onKey);
    if (last && last.focus) last.focus({ preventScroll: true });
  }
  var cfg, idx, zoom;
  function onKey(e) {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') go(idx + 1);
    else if (e.key === 'ArrowLeft') go(idx - 1);
  }
  function go(k) {
    var n = cfg.slides.length; idx = (k + n) % n;
    var s = cfg.slides[idx], img = root.querySelector('.fdp__img');
    img.classList.add('is-swap');
    setTimeout(function () { img.src = s.src; img.alt = s.alt; img.classList.remove('is-swap'); }, 120);
    var c = root.querySelector('.fdp__count'); if (c) c.textContent = (idx + 1) + ' / ' + n;
    root.querySelectorAll('.fdp__th').forEach(function (t, i) { t.classList.toggle('is-on', i === idx); if (i === idx) t.scrollIntoView({ block: 'nearest', inline: 'center' }); });
  }
  window.FDPop = {
    open: function (c, trigger) {
      cfg = c; idx = 0; zoom = false; last = trigger || document.activeElement;
      var multi = c.slides.length > 1;
      root = document.createElement('div'); root.className = 'fdp';
      root.innerHTML =
        '<div class="fdp__panel" role="dialog" aria-modal="true" aria-label="' + esc(c.title) + '">' +
          '<header class="fdp__bar"><span class="fdp__pill">' + esc(c.title) + '</span>' + (multi ? '<span class="fdp__count"></span>' : '') +
          '<button type="button" class="fdp__zoom" aria-label="Ampliar">⤢</button><button type="button" class="fdp__x" aria-label="Cerrar">✕</button></header>' +
          '<div class="fdp__stage">' + (multi ? '<button type="button" class="fdp__nav fdp__prev" aria-label="Anterior">‹</button>' : '') +
            '<div class="fdp__scroll"><img class="fdp__img" src="' + esc(c.slides[0].src) + '" alt="' + esc(c.slides[0].alt) + '"></div>' +
          (multi ? '<button type="button" class="fdp__nav fdp__next" aria-label="Siguiente">›</button>' : '') + '</div>' +
          (multi ? '<div class="fdp__thumbs">' + c.slides.map(function (s, i) { return '<button type="button" class="fdp__th" data-i="' + i + '" aria-label="Ver ' + (i + 1) + '"><img src="' + esc(s.src) + '" alt="" loading="lazy"></button>'; }).join('') + '</div>' : '') +
        '</div>';
      document.body.appendChild(root); lock(true);
      requestAnimationFrame(function () { root.classList.add('is-in'); });
      open = true; document.addEventListener('keydown', onKey);
      root.addEventListener('click', function (e) {
        var t = e.target;
        if (t === root) return close();
        if (t.closest('.fdp__x')) return close();
        if (t.closest('.fdp__prev')) return go(idx - 1);
        if (t.closest('.fdp__next')) return go(idx + 1);
        var th = t.closest('.fdp__th'); if (th) return go(+th.dataset.i);
        if (t.closest('.fdp__zoom') || t.classList.contains('fdp__img')) { zoom = !zoom; root.classList.toggle('is-zoom', zoom); }
      });
      if (multi) go(c.start || 0);
      root.querySelector('.fdp__x').focus({ preventScroll: true });
    }
  };
})();
