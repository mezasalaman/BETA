/* Ficha de proyecto flotante: se muestra cuando termina la animación de apertura de la carpeta (desk-open.js).
   Un único diálogo reutilizable para los cuatro proyectos. El CTA lleva directo al caso de estudio. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var EASE = 'cubic-bezier(.22,.8,.22,1)';
  var A = 'assets/projects/', C = 'assets/conduzko/';

  // Contenido y assets reales de cada proyecto (los mismos que ya usan los overview y los casos)
  var DATA = {
    'food-delivery-case.html': {
      gal: '#galeria', cta: ['#F26B1D', '#DB5A0F', '#fff'], num: '01', name: 'FoodDelivery', cat: 'Web · E-commerce',
      lead: 'Rediseñé el onboarding de comercios para que más tiendas lleguen a publicarse.',
      ctx: 'Ayudé a mejorar el Activation Rate del onboarding: de 48% a 63% de comercios que publican su tienda.',
      metric: '48% → 63%', cap: 'Activation Rate tras el lanzamiento (+15 pp). Observado: no demuestra por sí solo que el rediseño causara toda la mejora.',
      role: 'Product Designer (research, UX y estrategia de producto), junto a Producto y Desarrollo. Diseñé y documenté el rediseño del onboarding.',
      how: ['Análisis del funnel (GA4, Mixpanel, Clarity)', 'Hipótesis medible para el onboarding', 'Documentación del flujo de registro y carta', 'Diseño y prototipo en Figma'],
      imgs: [
        { s: A + 'food-hero-aimo.jpg', w: 1663, h: 945, a: 'FoodDelivery: panel de comercio con el onboarding' },
        { s: A + 'food/sol-01-bienvenida.webp', w: 2000, h: 970, a: 'Pantalla de bienvenida del onboarding' },
        { s: A + 'food/sol-05-producto.webp', w: 2000, h: 965, a: 'Pantalla de alta de producto' }]
    },
    'satelock-case.html': {
      gal: '#galeria', cta: ['#3C74D2', '#2E62BA', '#fff'], num: '03', name: 'Satelock', cat: 'Logística · Seguridad',
      lead: 'Rediseñé el monitoreo de flotas para que el operador identifique qué requiere atención y actúe con menos navegación.',
      ctx: 'Ayudé a reducir 25% el tiempo de reacción ante alertas con un monitoreo que pide menos navegación.',
      metric: '−25%', cap: 'Tiempo de reacción ante alertas, de 15 a 11,25 min. Documentado en el caso; el modelo económico asociado es una estimación.',
      role: 'Product Designer (estrategia, research, UX y datos). Rediseñé la experiencia de monitoreo operativo de un producto pensado para entidades del Estado.',
      how: ['Shadowing con operadores (48h+)', 'Mapeo del proceso de atención de incidencias', 'Priorización de oportunidades', 'Rediseño del monitoreo y las rutas'],
      imgs: [
        { s: A + 'satelock-hero.jpg', w: 1707, h: 921, a: 'Satelock: panel de monitoreo de flotas' },
        { s: A + 'satelock/sol-01-entregas.webp', w: 2000, h: 1069, a: 'Vista de entregas' },
        { s: A + 'satelock/sol-02-rutas-mapa.webp', w: 2000, h: 1068, a: 'Rutas sobre el mapa' },
        { s: A + 'satelock/sol-06-detalle-entrega.webp', w: 2000, h: 1060, a: 'Detalle de una entrega' }]
    },
    'conduzko-case.html': {
      gal: '#galeria', cta: ['#F7D154', '#E8BC33', '#14215C'], num: '02', name: 'ConDuzko', cat: 'IA conversacional · Marketplace',
      lead: 'Definí y diseñé un marketplace de autos usados (comprador, vendedor y administración) con IA donde mejora una decisión.',
      ctx: 'Diseñé un flujo conversacional con IA para ayudar a las personas a vender sus autos con confianza.',
      metric: '248 → 41', cap: 'Autos publicados → vendidos. Resultado documentado en el caso.',
      role: 'Product Designer con foco en diseño conversacional (4 meses). Diseñé la experiencia; no desarrollé la API ni la integración.',
      how: ['Estrategia de producto para tres perfiles', 'Diseño conversacional del asistente con IA', 'Flujos web y mobile en Figma', 'Embudo y analítica (Mixpanel, GA4)'],
      imgs: [
        { s: C + 'portada.webp', w: 1512, h: 1040, a: 'ConDuzko: marketplace de autos verificados' },
        { s: C + 'home.webp', w: 1826, h: 1042, a: 'Inicio del marketplace' },
        { s: C + 'hero-asistente-duzko.webp', w: 1690, h: 1198, a: 'Asistente con IA' },
        { s: C + 'dashboard.webp', w: 1766, h: 1050, a: 'Panel de administración' }]
    },
    'rutas-lima-case.html': {
      gal: '#galeria', cta: ['#315CFF', '#1f45d6', '#fff'], num: '04', name: 'Rutas de Lima', cat: 'Logística · Monitoreo',
      lead: 'Plataforma de monitoreo con geolocalización en tiempo real, trazabilidad de rutas y gestión de candados electrónicos.',
      ctx: 'Ayudé a reducir 28% el tiempo de atención de incidencias con un registro más simple y claro.',
      metric: '−28%', cap: 'Tiempo de atención de incidencias, medido en la plataforma de monitoreo.',
      role: 'Product Designer (research, priorización, diseño de la solución y Design System). Rediseñé el flujo de registro de incidencias.',
      how: ['Conversaciones con usuarios y análisis de métricas', 'Priorización de oportunidades con RICE', 'Rediseño del flujo de registro de incidencias', 'Design System e interfaces web y móvil'],
      imgs: [
        { s: 'assets/rutas-lima/card-home.png', w: 1672, h: 941, a: 'Rutas de Lima: plataforma de monitoreo de geocercas en un monitor' },
        { s: 'assets/rutas-lima/m-solicitud-laptop.png', w: 1536, h: 1024, a: 'Detalle de una solicitud en la plataforma web' },
        { s: 'assets/rutas-lima/m-app-tres.png', w: 1536, h: 1024, a: 'App móvil: inicio, geocercas y crear geocerca' }]
    }
  };

  function key(a) { return (a.getAttribute('href') || '').split('/').pop(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  var ov, card, st = null, lockedScroll = false, inerted = [];

  function build() {
    ov = document.createElement('div');
    ov.className = 'pcard-ov';
    ov.hidden = true;
    ov.innerHTML = '<div class="pcard" role="dialog" aria-modal="true" aria-labelledby="pcard-title" tabindex="-1"></div>';
    document.body.appendChild(ov);
    card = ov.firstChild;
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    card.addEventListener('click', function (e) {
      var x = e.target.closest('.pcard-x'), t = e.target.closest('.pcard-thumb');
      if (x) close();
      else if (t) pick(+t.dataset.i);
    });
    document.addEventListener('keydown', onKey, true);
  }

  function render(d, color) {
    var thumbs = d.imgs.slice(1, 3).map(function (m, k) {
      var i = k + 1;
      return '<button type="button" class="pcard-thumb" data-i="' + i + '" style="--i:' + k + '" aria-pressed="false" aria-label="Ver imagen ' + (i + 1) + ' de ' + d.imgs.length + ': ' + esc(m.a) + '"><span><img src="' + m.s + '" alt="" width="' + m.w + '" height="' + m.h + '" decoding="async"></span></button>';
    }).join('');
    if (d.gal) thumbs += '<a class="pcard-thumb pcard-more" style="--i:' + Math.min(d.imgs.length - 1, 2) + '" href="pages/' + d.file + d.gal + '"><span><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><b>Ver más fotos</b></span></a>';
    var m0 = d.imgs[0];
    card.style.setProperty('--pc', color);
    card.style.setProperty('--cta', d.cta[0]); card.style.setProperty('--cta-h', d.cta[1]); card.style.setProperty('--cta-ink', d.cta[2]);
    card.innerHTML =
      '<svg class="pcard-clip" viewBox="0 0 20 52" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M16 8v29a7 7 0 0 1-14 0V12a5 5 0 0 1 10 0v22a3 3 0 0 1-6 0V16" stroke="#9aa0aa" stroke-width="2.2"/></svg>' +
      '<button type="button" class="pcard-x" aria-label="Cerrar"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>' +
      '<div class="pcard-scroll">' +
        '<span class="pcard-bub pcard-bub--1" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6z"/></svg></span><span class="pcard-bub pcard-bub--2" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg></span><span class="pcard-bub pcard-bub--3" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 012 2v9a2 2 0 01-2 2h-6l-4 4v-4H4a2 2 0 01-2-2V6a2 2 0 012-2z"/></svg></span><span class="pcard-bub pcard-bub--4" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1.300 14.500L6 11.800l1.400-1.400 3.300 3.300 6-6 1.400 1.400z"/></svg></span>' +
        
        '<span class="pcard-ghost" aria-hidden="true">' + d.num + '</span>' +
        '<span class="nbp nbp-wire pcard-dd pcard-dd--1" aria-hidden="true"></span><span class="nbp nbp-cursor pcard-dd pcard-dd--2" aria-hidden="true"></span><span class="nbp nbp-chart pcard-dd pcard-dd--3" aria-hidden="true"></span>' +
        '<header class="pcard-head"><p class="pcard-kicker"><b>' + d.num + '</b>' + esc(d.cat) + '</p>' +
          '<h2 class="pcard-title" id="pcard-title">' + esc(d.name) + '</h2>' +
          '<svg class="pcard-wave" viewBox="0 0 120 10" fill="none" stroke="#315CFF" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 6c10-6 18 4 28-1s18 4 28-1 18 4 28-1 18 3 30-1"/></svg>' +
          '<p class="pcard-lead">' + esc(d.lead) + '</p></header>' +
        '<div class="pcard-vis"><figure class="pcard-main" style="margin:6px 4px 0"><span class="pcard-frame" style="--bg:url(' + m0.s + ')"><img id="pcard-img" src="' + m0.s + '" alt="' + esc(m0.a) + '" width="' + m0.w + '" height="' + m0.h + '" decoding="async"></span></figure>' +
          '<div class="pcard-thumbs" role="group" aria-label="Pantallas del proyecto">' + thumbs + '</div></div>' +
        '<dl class="pcard-info">' +
          '<div class="pcard-blk"><dt><svg class="pcard-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V9l6-3v15zM11 21V4l10 4v13z"/></svg>Contexto del negocio</dt><dd>' + esc(d.ctx) + '</dd></div>' +
          (d.metric ? '<div class="pcard-blk"><dt><svg class="pcard-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18v2H3zM4 11h4v8H4zM10 6h4v13h-4zM16 2h4v17h-4z"/></svg>Impacto</dt><dd><span class="pcard-metric">' + esc(d.metric) + '<svg class="pcard-goal" viewBox="0 0 32 32" fill="none" stroke="#14215C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="14" cy="18" r="10"/><circle cx="14" cy="18" r="5.5"/><circle cx="14" cy="18" r="1.3" fill="#315CFF" stroke="#315CFF"/><path d="M14 18 26 6M21 5l1 5 5 1" stroke="#315CFF"/></svg></span><span class="pcard-cap">' + esc(d.cap) + '</span></dd></div>' : '') +
          (d.role ? '<div class="pcard-blk"><dt><svg class="pcard-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4.5"/><path d="M3 22c0-5 4-8 9-8s9 3 9 8z"/></svg>Mi rol</dt><dd>' + esc(d.role) + '</dd></div>' : '') +
          ((d.how && d.how.length) ? '<div class="pcard-blk"><dt><svg class="pcard-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 7.400L22 11l-7.400 2.600L12 21l-2.600-7.400L2 11l7.400-2.600z"/></svg>¿Cómo lo hice?</dt><dd><ol class="pcard-how">' + d.how.map(function (h, k) { var I=['<path d="M10.5 3a7.500 7.500 0 015.900 12.100l4.300 4.300-1.400 1.400-4.300-4.300A7.500 7.500 0 1110.500 3zm0 2.200a5.300 5.300 0 100 10.600 5.300 5.300 0 000-10.600z"/>','<path d="M12 2a7 7 0 00-4 12.700V17h8v-2.300A7 7 0 0012 2zM9 19h6v1.500a1.500 1.500 0 01-1.500 1.500h-3A1.500 1.500 0 019 20.500z"/>','<path d="M6 2h8l5 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm7 1.500V8h4.500zM7 12h10v1.800H7zm0 3.500h7v1.800H7z"/>','<path d="M3 17.300V21h3.700L18.500 9.200l-3.700-3.700zM20.700 7.100a1 1 0 000-1.400l-2.300-2.300a1 1 0 00-1.400 0l-1.800 1.800 3.700 3.700z"/>']; return '<li>' + esc(h) + '<svg class="pcard-si" viewBox="0 0 24 24" aria-hidden="true">' + I[k % 4] + '</svg></li>'; }).join('') + '</ol></dd></div>' : '') +
        '</dl>' +
      '</div>' +
      '<div class="pcard-foot"><a class="pcard-cta" href="pages/' + d.file + '">Ver caso de estudio <i aria-hidden="true">→</i></a></div>';
  }

  function pick(i) {
    var img = card.querySelector('#pcard-img');
    // Volver a pulsar la miniatura activa regresa a la portada
    if (img.getAttribute('src') === st.d.imgs[i].s) i = 0;
    var m = st.d.imgs[i];
    card.querySelectorAll('.pcard-thumb[data-i]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.i === i); });
    if (reduce.matches) { swap(img, m); return; }
    img.classList.add('is-swap');
    setTimeout(function () { swap(img, m); img.classList.remove('is-swap'); }, 200);
  }
  function swap(img, m) { if (img.parentNode) img.parentNode.style.setProperty('--bg', 'url(' + m.s + ')'); img.src = m.s; img.alt = m.a; img.width = m.w; img.height = m.h; }

  // Mientras la ficha está abierta, nada de detrás recibe foco ni clics
  function lockBehind(on) {
    if (on) {
      Array.prototype.forEach.call(document.body.children, function (n) {
        if (n === ov || /^(SCRIPT|STYLE|LINK)$/.test(n.tagName) || n.id === 'analytics-consent' || n.id === 'analytics-settings' || n.inert) return;
        n.inert = true; inerted.push(n);
      });
      if (document.documentElement.style.overflow !== 'hidden') { document.documentElement.style.overflow = 'hidden'; lockedScroll = true; }
    } else {
      inerted.forEach(function (n) { n.inert = false; }); inerted = [];
      if (lockedScroll) { document.documentElement.style.overflow = ''; lockedScroll = false; }
    }
  }

  function onKey(e) {
    if (!st) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(card.querySelectorAll('button,a[href]'), function (n) { return n.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1], cur = document.activeElement;
    if (!card.contains(cur)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && (cur === first || cur === card)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
  }

  function open(a, opts) {
    var d = DATA[key(a)];
    if (!d || st) return false;
    if (!ov) build();
    d.file = key(a);
    st = { a: a, d: d, onClose: opts && opts.onClose, closing: false };
    render(d, (opts && opts.color) || getComputedStyle(a).getPropertyValue('--c').trim() || '#F28A3C');
    lockBehind(true);
    ov.hidden = false;
    void ov.offsetWidth;
    ov.classList.add('is-in');
    if (!reduce.matches) {
      card.animate([
        { opacity: 0, transform: 'translateY(26px) scale(.96)' },
        { opacity: 1, transform: 'none' }
      ], { duration: 520, easing: EASE });
    }
    // El foco va al CTA: es la acción principal de la ficha
    card.querySelector('.pcard-cta').focus({ preventScroll: true });
    return true;
  }

  function finish() {
    if (!st) return;
    var cb = st.onClose;
    card.getAnimations().forEach(function (x) { x.cancel(); });
    ov.hidden = true; ov.classList.remove('is-in');
    lockBehind(false);
    st = null;
    if (cb) cb();
  }
  function close() {
    if (!st || st.closing) return;
    st.closing = true;
    ov.classList.remove('is-in');
    if (reduce.matches) return finish();
    card.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(16px) scale(.97)' }], { duration: 260, easing: EASE, fill: 'forwards' }).finished.then(finish, finish);
  }

  // Precarga las imágenes de la ficha cuando el visitante se acerca a una carpeta
  var warmed = {};
  function warm(e) {
    var f = e.target.closest && e.target.closest('.folder');
    var d = f && DATA[key(f)];
    if (!d || warmed[d.num]) return;
    warmed[d.num] = 1;
    d.imgs.forEach(function (m) { var i = new Image(); i.decoding = 'async'; i.src = m.s; });
  }
  document.addEventListener('pointerover', warm, { passive: true });
  document.addEventListener('focusin', warm);

  // Llegar desde «Ver resumen del proyecto» de un caso: abre directo la ficha de ese proyecto
  function fromHash() {
    var m = /^#resumen=(.+)$/.exec(location.hash);
    if (!m) return;
    var f = Array.prototype.filter.call(document.querySelectorAll('.folder'), function (a) { return key(a) === decodeURIComponent(m[1]); })[0];
    if (!f) return;
    history.replaceState(null, '', location.pathname + location.search);
    open(f, { onClose: function () { f.focus({ preventScroll: true }); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fromHash); else fromHash();

  window.dkCard = {
    has: function (a) { return !!DATA[key(a)]; },
    open: open,
    reset: function () { if (st) { st.onClose = null; finish(); } }
  };
})();
