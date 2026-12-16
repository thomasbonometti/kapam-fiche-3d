/* KapamGlisser 1.0.0 (pied de page). Galeries qu'on fait glisser à la souris.
   Demande de Thomas (16/12/2026, 13 h 30) : le rail photos des fiches réalisation doit pouvoir se
   faire glisser à la souris, sur ordinateur comme en affichage mobile. Au doigt et au pavé tactile,
   le défilement natif du navigateur reste (il glisse déjà, avec son élan) : ce module ne prend que
   la souris.
   - On attrape la galerie (curseur main), on la tire ; au lâcher, elle garde un peu d'élan puis se
     cale sur la photo la plus proche (le même calage que le défilement natif).
   - Un glissement n'ouvre pas le lien d'une carte ; un simple clic, si.
   - Les flèches et la barre de progression du rail (script de la page) suivent le défilement.
   - « Réduire les animations » : pas d'élan, la galerie se cale directement.
   Concerne : le rail photos (.rea-v2_rail-wr) et les cartes « Autres réalisations » quand elles
   défilent en carrousel (.rea-v2_autres-liste, sous 768 px). Ne fait rien tant qu'une galerie
   tient en entier à l'écran. */
(function () {
  'use strict';
  if (window.__kapamGlisser) return;
  window.__kapamGlisser = '1.0.0';

  var SEL = '.rea-v2_rail-wr, .rea-v2_autres-liste';
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  var st = document.createElement('style');
  st.id = 'kapam-glisser-css';
  st.textContent = [
    '@media (hover:hover) and (pointer:fine){.k-gl-ok{cursor:grab}}',
    '.k-gl-on,.k-gl-on *{cursor:grabbing!important;-webkit-user-select:none;user-select:none}',
    '.k-gl-on{scroll-snap-type:none!important;scroll-behavior:auto!important}',
    '.k-gl-on a{pointer-events:none}',
    '.k-gl img{-webkit-user-drag:none}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(st);

  function defile(wr) { return wr.scrollWidth - wr.clientWidth > 8; }

  // Positions de calage : le bord gauche de chaque élément, moins la marge de calage de la galerie
  function calages(wr) {
    var cs = getComputedStyle(wr);
    var pad = parseFloat(cs.scrollPaddingLeft) || 0;
    var bord = parseFloat(cs.borderLeftWidth) || 0;
    var g = wr.getBoundingClientRect().left + bord;
    var liste = wr.querySelector('.w-dyn-items') || wr;
    var max = wr.scrollWidth - wr.clientWidth;
    var pts = [0, max];
    [].forEach.call(liste.children, function (el) {
      if (!el.getClientRects().length) return;
      var x = wr.scrollLeft + el.getBoundingClientRect().left - g - pad;
      pts.push(Math.max(0, Math.min(max, x)));
    });
    return pts;
  }

  function init(wr) {
    if (wr.__kgl) return;
    wr.__kgl = true;
    wr.classList.add('k-gl');
    var maj = function () { wr.classList.toggle('k-gl-ok', defile(wr)); };
    maj();
    addEventListener('resize', maj);
    addEventListener('load', maj);

    var bas = false, bouge = false, x0 = 0, s0 = 0, pts = [], anim = 0, bloque = false, id = null;

    var stop = function () { if (anim) { cancelAnimationFrame(anim); anim = 0; } };
    var vers = function (cible) {
      stop();
      var depart = wr.scrollLeft, d = cible - depart;
      if (Math.abs(d) < 1 || reduce) { wr.scrollLeft = cible; wr.classList.remove('k-gl-on'); return; }
      var duree = Math.max(320, Math.min(900, 300 + Math.abs(d) * 0.4)), t0 = performance.now();
      var pas = function (t) {
        var k = Math.min(1, (t - t0) / duree), e = 1 - Math.pow(1 - k, 4);
        wr.scrollLeft = depart + d * e;
        if (k < 1) anim = requestAnimationFrame(pas);
        else { anim = 0; wr.classList.remove('k-gl-on'); }
      };
      anim = requestAnimationFrame(pas);
    };

    wr.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !defile(wr)) return;
      if (e.target.closest('button, input, select, textarea, label, [data-rail]')) return;
      stop();
      bas = true; bouge = false; id = e.pointerId;
      x0 = e.clientX; s0 = wr.scrollLeft;
      pts = [{ t: e.timeStamp, x: e.clientX }];
      e.preventDefault(); // pas de sélection de texte ni de glisser-déposer de l'image
    });
    wr.addEventListener('pointermove', function (e) {
      if (!bas || e.pointerId !== id) return;
      var dx = e.clientX - x0;
      if (!bouge) {
        if (Math.abs(dx) < 5) return;
        bouge = true;
        wr.classList.add('k-gl-on');
        try { wr.setPointerCapture(id); } catch (_) {}
      }
      wr.scrollLeft = s0 - dx;
      pts.push({ t: e.timeStamp, x: e.clientX });
      while (pts.length > 2 && e.timeStamp - pts[0].t > 100) pts.shift();
    });
    var lache = function (e) {
      if (!bas || (e && e.pointerId !== id)) return;
      bas = false;
      try { wr.releasePointerCapture(id); } catch (_) {}
      if (!bouge) return;
      // Le clic qui suit le lâcher n'ouvre pas la carte
      bloque = true;
      setTimeout(function () { bloque = false; }, 60);
      var a = pts[0], b = pts[pts.length - 1], dt = b.t - a.t;
      var v = dt > 0 && e && e.timeStamp - b.t < 80 ? (a.x - b.x) / dt : 0; // px/ms, sens du défilement
      var elan = reduce ? 0 : Math.max(-wr.clientWidth, Math.min(wr.clientWidth, v * 260));
      var cible = wr.scrollLeft + elan;
      var cal = calages(wr), meilleur = cal[0];
      cal.forEach(function (x) { if (Math.abs(x - cible) < Math.abs(meilleur - cible)) meilleur = x; });
      vers(meilleur);
    };
    wr.addEventListener('pointerup', lache);
    wr.addEventListener('pointercancel', lache);
    wr.addEventListener('lostpointercapture', function () { if (bas) lache(null); });
    wr.addEventListener('click', function (e) {
      if (!bloque) return;
      bloque = false;
      e.preventDefault();
      e.stopPropagation();
    }, true);
    wr.addEventListener('dragstart', function (e) { e.preventDefault(); });
    // La molette, le pavé tactile ou le doigt reprennent la main pendant le calage
    wr.addEventListener('wheel', function () { if (anim) { stop(); wr.classList.remove('k-gl-on'); } }, { passive: true });
    wr.addEventListener('touchstart', function () { if (anim) { stop(); wr.classList.remove('k-gl-on'); } }, { passive: true });
  }

  var tout = function () { [].forEach.call(document.querySelectorAll(SEL), init); };
  tout();
  addEventListener('load', tout);
})();
