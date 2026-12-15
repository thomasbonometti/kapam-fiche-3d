/* Kapam : bandeau du header (messages de la collection CMS « Bandeau »).
   Les messages sont lus sur la page technique /bandeau-messages (liste CMS filtrée sur
   « En ligne », triée par « Ordre »), gardés 10 min en sessionStorage, puis affichés
   dans [data-bandeau] du composant HEADER, en clonant le premier .header_baner_item.
   Affichage : tous côte à côte s'ils tiennent (3 au plus), sinon rotation un par un
   toutes les 5 s. Pause au survol et au focus clavier ; pas de rotation automatique
   si l'utilisateur a demandé de réduire les animations. */
(function () {
  var CLE = 'kapamBandeau1', SOURCE = '/bandeau-messages', DUREE = 5000, CACHE = 6e5;
  var P = '[data-bandeau].b-r ';
  var st = document.createElement('style');
  st.textContent =
    P + '.header_baner_liste{position:relative;display:block}' +
    P + '.header_baner_item{position:absolute;inset:0;justify-content:center;opacity:0;transform:translateY(100%);transition:transform .35s ease,opacity .35s ease;pointer-events:none}' +
    P + '.b-on{opacity:1;transform:none;pointer-events:auto}' +
    P + '.b-out{transform:translateY(-100%)}' +
    '@media (prefers-reduced-motion:reduce){[data-bandeau] .header_baner_item{transition:none!important}}';
  document.head.appendChild(st);

  function lire(html) {
    var d = new DOMParser().parseFromString(html, 'text/html');
    return [].map.call(d.querySelectorAll('[data-bandeau-message]'), function (a) {
      return { t: a.textContent.trim(), h: a.getAttribute('href') || '' };
    }).filter(function (m) { return m.t; });
  }

  function go() {
    var w = document.querySelector('[data-bandeau]');
    if (!w) return;
    var l = w.querySelector('.header_baner_liste');
    var tpl = l && l.querySelector('.header_baner_item');
    if (!tpl) return;
    var base = tpl.cloneNode(true);
    var it = [], n = 0, i = 0, t = 0, hv = 0, fc = 0, lw = 0, raf;
    var rm = matchMedia('(prefers-reduced-motion: reduce)');

    function trans(v) { it.forEach(function (e) { e.style.transition = v; }); }
    function show(k) {
      if (k === i || k < 0) return;
      var e = it[k];
      e.style.transition = 'none'; e.classList.remove('b-out'); void e.offsetWidth; e.style.transition = '';
      it[i].classList.remove('b-on'); it[i].classList.add('b-out');
      e.classList.add('b-on'); i = k;
    }
    function lay(force) {
      var cw = w.clientWidth;
      if (cw === lw && !force) return;
      lw = cw; clearInterval(t); t = 0;
      w.classList.remove('b-r');
      it.forEach(function (e) { e.classList.remove('b-on', 'b-out'); });
      if (n > 1 && (n > 3 || l.scrollWidth > l.clientWidth + 1)) {
        trans('none'); w.classList.add('b-r'); i = 0; it[0].classList.add('b-on'); void w.offsetWidth; trans('');
        if (!rm.matches) t = setInterval(function () { if (!hv && !fc) show((i + 1) % n); }, DUREE);
      }
    }
    function poser(msgs) {
      var frag = document.createDocumentFragment();
      it = msgs.map(function (m) {
        var e = base.cloneNode(true), a = e.querySelector('a');
        if (a) {
          a.textContent = m.t;
          if (m.h && m.h !== '#') a.setAttribute('href', m.h); else a.removeAttribute('href');
        }
        frag.appendChild(e); return e;
      });
      l.innerHTML = ''; l.appendChild(frag);
      n = it.length; lay(1);
    }

    it = [].slice.call(l.querySelectorAll('.header_baner_item')); n = it.length;
    w.addEventListener('mouseenter', function () { hv = 1; });
    w.addEventListener('mouseleave', function () { hv = 0; });
    w.addEventListener('focusin', function (ev) {
      fc = 1;
      if (w.classList.contains('b-r')) show(it.indexOf(ev.target.closest('.header_baner_item')));
    });
    w.addEventListener('focusout', function () { fc = 0; });
    addEventListener('resize', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(function () { lay(); }); });
    if (document.fonts) document.fonts.ready.then(function () { lay(1); });
    lay(1);

    var c = null;
    try { c = JSON.parse(sessionStorage.getItem(CLE)); } catch (e) {}
    if (c && c.m && c.m.length) poser(c.m);
    if (!c || Date.now() - c.d > CACHE) {
      fetch(SOURCE, { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (html) {
          var m = lire(html);
          if (!m.length) return;
          try { sessionStorage.setItem(CLE, JSON.stringify({ d: Date.now(), m: m })); } catch (e) {}
          if (!c || JSON.stringify(c.m) !== JSON.stringify(m)) poser(m);
        })
        .catch(function () {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
