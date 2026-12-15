/*!
 * Kapam · animations du site · lot 1 · v0.1.0 (15/12/2026)
 *
 * Idées 1, 2, 3, 15, 16, 18 et 30 de la liste « 50 idées d'animations UI/UX » :
 *   1  une courbe et trois durées pour tout le site (150 / 300 / 800 ms)
 *   2  respect du réglage « réduire les animations » de l'appareil
 *   3  une animation au scroll ne se joue qu'une fois
 *   15 titres de section (H2) révélés ligne par ligne (SplitText si présent)
 *   16 grilles de cartes qui apparaissent en cascade
 *   18 compteurs 4 000+ / 14 / 100 % animés, « 14 » calculé depuis 2012
 *   30 FAQ : le « + » tourne en « × », la réponse arrive juste après l'ouverture
 *
 * Règles :
 *   - ce qui est déjà à l'écran au chargement n'est jamais caché ;
 *   - un élément non affiché au chargement (masqué selon l'écran) n'est jamais caché ;
 *   - rien ne tourne sur la page du configurateur, ni dans l'en-tête, le footer,
 *     les méga-menus, les modales et le volet « Mon devis » ;
 *   - interrupteur : ?anim=0 coupe tout pour la session (?anim=1 le remet),
 *     et le script ne fait rien quand le navigateur est piloté (captures d'audit).
 *   - un attribut data-anim="off" sur un élément (ou un parent) l'exclut.
 *
 * Dépend de GSAP (chargé par Webflow). SplitText est facultatif : sans lui,
 * le titre entier monte en fondu.
 */
(function () {
  'use strict';

  var VERSION = '0.1.0';

  var CFG = {
    titles: '.heading-style-h2, .ctaf_titre',
    cards: [
      '.formule_card',
      '.home_rea_item',
      '.swiper-slide.is-argument',
      '.swiper-slide.is-vente-van',
      '.fiche-kit_autre-kit_item',
      '.formule-etapes_carte',
      '.formule-cible_carte',
      '.formule-rea_item',
      '.offres_grid > .w-dyn-item',
      '.boutique_gammes_item',
      '.boutique_savoir_bloc',
      '.fiche-kit_reassurance_item',
      '.fiche-kit_argument-item',
      '.landing_vente-van_exemple_item'
    ].join(', '),
    counters: '.home_chiffre_title',
    // Zones jamais animées : navigation, footer, méga-menus, modales, volet devis,
    // grille filtrée de la boutique, et tout ce qui porte data-anim="off".
    exclude: [
      'nav', 'footer', '.w-nav', '.footer',
      '[class*="mega"]', '[class*="modal"]', '[class*="drawer"]', '[class*="sidecart"]',
      '.boutique_grille',
      '[data-anim="off"]'
    ].join(', '),
    skipPaths: [/^\/configurateur/],
    sinceYear: 2012,
    ease: 'power4.out',            // = cubic-bezier(.22, 1, .36, 1) côté CSS
    slow: 0.8,                     // entrées au scroll (s)
    counter: 1.2,                  // durée des compteurs (s)
    stagger: 0.1,                  // écart entre deux cartes (s)
    staggerMax: 0.4,               // cascade plafonnée, quel que soit le nombre de cartes (s)
    distance: { desktop: 24, mobile: 16 },
    triggerAt: 0.85                // l'élément se révèle quand son haut passe 85 % de l'écran
  };

  /* ---------- interrupteurs ---------- */

  var off = false;
  try {
    var qs = new URLSearchParams(location.search);
    if (qs.get('anim') === '0') sessionStorage.setItem('kapamAnim', '0');
    if (qs.get('anim') === '1') sessionStorage.removeItem('kapamAnim');
    off = sessionStorage.getItem('kapamAnim') === '0';
  } catch (e) { /* stockage indisponible : on continue */ }
  if (navigator.webdriver) off = true;
  for (var i = 0; i < CFG.skipPaths.length; i++) {
    if (CFG.skipPaths[i].test(location.pathname)) off = true;
  }

  var api = window.KapamAnim = {
    version: VERSION,
    enabled: !off,
    revealAll: function () {}
  };

  if (off) return;

  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- 1, 2, 30 : courbe, durées, FAQ (CSS) ---------- */

  var css = [
    ':root{--k-ease:cubic-bezier(.22,1,.36,1);--k-fast:150ms;--k-base:300ms;--k-slow:800ms}',
    '@media (prefers-reduced-motion:reduce){:root{--k-fast:0ms;--k-base:0ms;--k-slow:0ms}}',
    // survols courts : couleur, fond, bordure, opacité
    '.button-primary,.nav_link,.footer_nav-link,.footer_social-link,.w-input,.w-select{transition-duration:var(--k-fast)!important;transition-timing-function:var(--k-ease)!important}',
    // ouvertures et petits mouvements
    '.faq_dropdown,.faq_list,.nav_dropdown_text-link_caret,.tabs-component_chevron,.home_rea_img-thumb{transition-duration:var(--k-base)!important;transition-timing-function:var(--k-ease)!important}',
    // zoom des photos au survol : la courbe démarre vite, la durée longue ne se sent pas
    '.formule_card_img,.slider-vente-van-model_img,.fiche-kit_slider-img{transition-duration:var(--k-slow)!important;transition-timing-function:var(--k-ease)!important}',
    // FAQ : les deux barres pivotent de 45° et forment une croix
    '.faq_icon_bar-vert,.faq_icon_bar-horiz{transition:transform var(--k-base) var(--k-ease),opacity var(--k-base) var(--k-ease)!important}',
    '.faq_dropdown.is-open .faq_icon_bar-vert{opacity:1!important;transform:rotate(45deg)}',
    '.faq_dropdown.is-open .faq_icon_bar-horiz{transform:rotate(45deg)}',
    // FAQ : la réponse apparaît 80 ms après le début de l'ouverture
    '.faq_dropdown .faq_list>*{transition:opacity var(--k-base) var(--k-ease) 80ms}',
    '.faq_dropdown:not(.is-open) .faq_list>*{opacity:0;transition-delay:0s}',
    // compteurs : chiffres à chasse fixe pendant le comptage
    '.k-counting{font-variant-numeric:tabular-nums}',
    // impression : tout visible
    '@media print{[data-k-pending]{opacity:1!important;visibility:visible!important;transform:none!important}}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'kapam-anim-css';
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- outils ---------- */

  function excluded(el) { return !!el.closest(CFG.exclude); }
  function rendered(el) { return el.getClientRects().length > 0; }
  function inView(el) { return el.getBoundingClientRect().top < window.innerHeight * CFG.triggerAt; }
  function isMobile() { return window.innerWidth < 768; }
  function dist() { return isMobile() ? CFG.distance.mobile : CFG.distance.desktop; }

  function start() {
    var gsap = window.gsap;

    /* ---------- 18 : compteurs (et année calculée, même sans animation) ---------- */

    var counters = [];
    document.querySelectorAll(CFG.counters).forEach(function (el) {
      if (excluded(el)) return;
      var raw = el.textContent.trim();
      var m = raw.match(/^(\D*?)(\d[\d\s  .]*\d|\d)(\D*)$/);
      if (!m) return;
      var prefix = m[1], numStr = m[2], suffix = m[3];
      var sepMatch = numStr.match(/\d([\s  .])\d{3}/);
      var sep = sepMatch ? sepMatch[1] : '';
      var value = parseInt(numStr.replace(/\D/g, ''), 10);
      var label = (el.parentElement ? el.parentElement.textContent : '').toLowerCase();
      if (el.hasAttribute('data-k-since')) {
        value = new Date().getFullYear() - parseInt(el.getAttribute('data-k-since'), 10);
      } else if (/ann[ée]es?/.test(label) && value < 100) {
        value = new Date().getFullYear() - CFG.sinceYear;
      }
      var fmt = function (n) {
        var s = String(n);
        return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s;
      };
      var finalText = prefix + fmt(value) + suffix;
      el.textContent = finalText;
      el.setAttribute('aria-label', finalText);
      counters.push({ el: el, value: value, fmt: fmt, prefix: prefix, suffix: suffix, finalText: finalText });
    });

    if (!gsap || reduce || !('IntersectionObserver' in window)) return;

    var pending = [];   // { el, play(), show() }
    var io = null;

    // Filet de sécurité, posé avant de cacher quoi que ce soit : tout montrer d'un coup
    // (en cas d'erreur, pour une capture ou depuis la console : KapamAnim.revealAll()).
    api.revealAll = function () {
      if (io) io.disconnect();
      pending.slice().forEach(function (p) { p.show(); });
    };

    function track(el, play, show) {
      el.setAttribute('data-k-pending', '');
      pending.push({ el: el, play: play, show: show });
    }
    function done(el) {
      el.removeAttribute('data-k-pending');
      pending = pending.filter(function (p) { return p.el !== el; });
    }

    /* ---------- 15 : titres de section ---------- */

    var titles = [].slice.call(document.querySelectorAll(CFG.titles)).filter(function (el) {
      return !excluded(el) && rendered(el) && !inView(el) && !el.closest(CFG.cards);
    });

    var hasSplit = !!window.SplitText;
    if (hasSplit && gsap.registerPlugin) gsap.registerPlugin(window.SplitText);

    titles.forEach(function (el) {
      if (hasSplit) {
        // Découpe en lignes masquées, refaite au redimensionnement tant que le titre
        // n'est pas révélé. Une fois révélé, on ne le cache plus jamais.
        var tween = null;
        window.SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: function (self) {
            if (el.getAttribute('data-k-revealed')) return;
            tween = gsap.from(self.lines, {
              yPercent: 100,
              duration: CFG.slow,
              ease: CFG.ease,
              stagger: CFG.stagger,
              paused: true,
              onComplete: function () { done(el); }
            });
            return tween;
          }
        });
        track(el,
          function () { el.setAttribute('data-k-revealed', '1'); if (tween) tween.play(); },
          function () { el.setAttribute('data-k-revealed', '1'); if (tween) tween.progress(1); done(el); });
      } else {
        gsap.set(el, { autoAlpha: 0, y: dist() });
        var show = function () {
          gsap.set(el, { clearProps: 'opacity,visibility,transform' });
          done(el);
        };
        track(el,
          function () {
            gsap.to(el, { autoAlpha: 1, y: 0, duration: CFG.slow, ease: CFG.ease, onComplete: show });
          },
          show);
      }
    });

    /* ---------- 16 : cartes en cascade, par groupe ---------- */

    var groups = new Map();
    document.querySelectorAll(CFG.cards).forEach(function (card) {
      if (excluded(card) || !rendered(card)) return;
      var parent = card.parentElement;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(card);
    });

    groups.forEach(function (cards, parent) {
      // Un groupe dont la première carte est déjà à l'écran reste tel quel.
      if (inView(cards[0])) return;
      gsap.set(cards, { autoAlpha: 0, y: dist() });
      var each = cards.length > 1 ? Math.min(CFG.stagger, CFG.staggerMax / (cards.length - 1)) : 0;
      var show = function () {
        gsap.set(cards, { clearProps: 'opacity,visibility,transform' });
        done(parent);
      };
      track(parent,
        function () {
          gsap.to(cards, {
            autoAlpha: 1, y: 0, duration: CFG.slow, ease: CFG.ease,
            stagger: each, onComplete: show
          });
        },
        show);
    });

    /* ---------- 18 : comptage ---------- */

    counters.forEach(function (c) {
      if (!rendered(c.el) || inView(c.el)) return;
      var obj = { v: 0 };
      c.el.textContent = c.prefix + c.fmt(0) + c.suffix;
      var show = function () {
        c.el.textContent = c.finalText;
        c.el.classList.remove('k-counting');
        done(c.el);
      };
      track(c.el,
        function () {
          c.el.classList.add('k-counting');
          gsap.to(obj, {
            v: c.value, duration: CFG.counter, ease: 'power2.out',
            onUpdate: function () { c.el.textContent = c.prefix + c.fmt(Math.round(obj.v)) + c.suffix; },
            onComplete: show
          });
        },
        show);
    });

    /* ---------- 3 : déclenchement unique ---------- */

    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var p = pending.filter(function (x) { return x.el === entry.target; })[0];
        if (p) p.play();
      });
    }, { rootMargin: '0px 0px -' + Math.round((1 - CFG.triggerAt) * 100) + '% 0px' });

    pending.forEach(function (p) { io.observe(p.el); });
  }

  function boot() {
    try {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { try { start(); } catch (e) { fail(e); } });
      } else {
        start();
      }
    } catch (e) { fail(e); }
  }

  function fail(e) {
    try { api.revealAll(); } catch (_) {}
    if (window.console) console.warn('[KapamAnim] désactivé :', e);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
