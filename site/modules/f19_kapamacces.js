/* KapamAcces 1.0.0 (pied de page). Clavier, lecteurs d'écran, menus au toucher et petites reprises de la recette
   du 21/12/2026 (corrections du 22/12, KAP-004, 026, 029, 030, 031, 032, 066, 103, 113, 119, 120, 124).
   Les déclencheurs du menu, de la recherche, de la FAQ et des accordéons sont des blocs Webflow (div) : ce module
   leur donne le rôle, le focus et les touches Entrée, Espace et Échap, sans changer leur dessin ni leurs scripts. */
(function () {
  var D = document, H = D.documentElement, W = window;
  if (W.__kapamAcces) return;
  W.__kapamAcces = '1.0.0';
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function mq(q) { return W.matchMedia(q).matches; }
  var FOCUS = 'a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])';

  /* ---------- Bouton fait d'un bloc : rôle, focus, Entrée et Espace ---------- */
  function bouton(el, nom) {
    if (!el || el.hasAttribute('data-k-acces')) return;
    el.setAttribute('data-k-acces', '');
    if (!/^(A|BUTTON)$/.test(el.tagName)) {
      if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      el.addEventListener('keydown', function (e) {
        if (e.target !== el || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        el.click();
      });
    }
    if (nom && !el.getAttribute('aria-label')) el.setAttribute('aria-label', nom);
  }
  function suivre(el, classe, cible) {
    var maj = function () { cible.setAttribute('aria-expanded', String(el.classList.contains(classe))); };
    new MutationObserver(maj).observe(el, { attributes: true, attributeFilter: ['class'] });
    maj();
  }

  /* ---------- Lien d'évitement ---------- */
  var contenu = $('.main-wrapper') || $('main');
  if (contenu) {
    if (!contenu.id) contenu.id = 'contenu';
    contenu.setAttribute('tabindex', '-1');
    contenu.style.outline = 'none';
    var ev = D.createElement('a');
    ev.className = 'k-evitement'; ev.href = '#' + contenu.id; ev.textContent = 'Aller au contenu';
    ev.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); contenu.focus({ preventScroll: true }); W.scrollTo(0, 0); });
    D.body.insertBefore(ev, D.body.firstChild);
  }

  /* ---------- Menu ---------- */
  var menu = $('.nav_content'), burger = $('.nav_menu-btn');
  bouton(burger, 'Ouvrir le menu');
  $$('.navbar_mobile-open_close').forEach(function (b) { bouton(b, 'Fermer le menu'); });
  $$('.nav-mobile-prev').forEach(function (b) { bouton(b); });
  $$('#search-btn, #search-btn-mobile').forEach(function (b) { bouton(b, 'Rechercher'); });
  $$('.nav_brand').forEach(function (a) { if (!a.getAttribute('aria-label')) a.setAttribute('aria-label', 'Kapam, accueil'); });
  $$('.nav_dropdown_list_ul').forEach(function (u) { if (u.tagName !== 'UL' && !u.hasAttribute('role')) u.setAttribute('role', 'list'); });
  if (menu && burger) suivre(menu, 'is-open', burger);

  var tactile = W.matchMedia('(hover: none)');
  function fermerMenus(sauf) { $$('.nav_dropdown.is-open').forEach(function (d) { if (d !== sauf) d.classList.remove('is-open'); }); }
  $$('.nav_dropdown').forEach(function (d) {
    var t = $('.is-dropdown-toggle', d); if (!t) return;
    t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0'); t.setAttribute('aria-haspopup', 'true');
    suivre(d, 'is-open', t);
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'ArrowDown') return;
      if (e.key === 'ArrowDown' && mq('(max-width:767px)')) return;
      e.preventDefault();
      if (mq('(max-width:767px)')) { t.click(); return; }
      var ouvre = e.key === 'ArrowDown' || !d.classList.contains('is-open');
      fermerMenus(d);
      d.classList.toggle('is-open', ouvre);
      if (e.key === 'ArrowDown') setTimeout(function () { var l = $$('.nav_dropdown_list a[href]', d).filter(function (a) { return a.getClientRects().length; })[0]; if (l) l.focus(); }, 60);
    });
    d.addEventListener('focusout', function (e) {
      if (mq('(max-width:767px)') || !e.relatedTarget || d.contains(e.relatedTarget)) return;
      d.classList.remove('is-open');
    });
  });
  // Tablette en paysage et ordinateur tactile : le script du menu ne gère le toucher que jusqu'à 991 px (KAP-066).
  D.addEventListener('click', function (e) {
    if (!tactile.matches || !mq('(min-width:992px)')) return;
    var t = e.target.closest('.is-dropdown-toggle'), d = t && t.closest('.nav_dropdown');
    if (d) { var o = !d.classList.contains('is-open'); fermerMenus(d); d.classList.toggle('is-open', o); return; }
    if (!e.target.closest('.nav_dropdown_list')) fermerMenus();
  });
  function fermerMobile() {
    if (!menu || !menu.classList.contains('is-open')) return false;
    menu.classList.remove('is-open');
    $$('.nav_dropdown_list.is-open').forEach(function (l) { l.classList.remove('is-open'); });
    return true;
  }
  D.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var d = $('.nav_dropdown.is-open');
    if (d) { d.classList.remove('is-open'); var t = $('.is-dropdown-toggle', d); if (t && d.contains(D.activeElement)) t.focus(); return; }
    var l = $$('.nav_dropdown_list.is-open').pop();
    if (l) { l.classList.remove('is-open'); var tt = $('.is-dropdown-toggle', l.closest('.nav_dropdown')); if (tt) tt.focus(); return; }
    if (fermerMobile() && burger) burger.focus();
  });
  if (menu) new MutationObserver(function () {
    if (!mq('(max-width:767px)')) return;
    if (menu.classList.contains('is-open')) setTimeout(function () { var c = $('.navbar_mobile-open_close', menu); if (c && D.activeElement === burger) c.focus({ preventScroll: true }); }, 350);
  }).observe(menu, { attributes: true, attributeFilter: ['class'] });

  /* ---------- FAQ et accordéons ---------- */
  function accordeons() {
    $$('.faq_dropdown, .tabs-component_dropdown').forEach(function (d) {
      var t = $('.faq_toggle, .tabs-component_toggle', d);
      if (!t || t.hasAttribute('data-k-acces')) return;
      bouton(t); suivre(d, 'is-open', t);
    });
  }
  accordeons();
  W.addEventListener('load', accordeons);

  /* ---------- Focus rendu au bouton d'ouverture (volet de devis, fenêtre « Une question ? ») ---------- */
  var dernier = null;
  D.addEventListener('pointerdown', noter, true);
  D.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') noter(e); }, true);
  function noter(e) {
    var b = e.target.closest && e.target.closest('a,button,[role="button"]');
    if (b && !b.closest('#devis-drawer, #devis-recap, .modal-question')) dernier = b;
  }
  function rendre() {
    setTimeout(function () {
      var a = D.activeElement;
      if (a && a !== D.body && a.getClientRects().length && !a.closest('.modal-question, #devis-drawer')) return;
      if (dernier && D.contains(dernier) && dernier.getClientRects().length) dernier.focus({ preventScroll: true });
    }, 30);
  }
  var voletOuvert = H.classList.contains('devis-drawer-ouvert');
  new MutationObserver(function () {
    var o = H.classList.contains('devis-drawer-ouvert');
    if (o === voletOuvert) return;
    voletOuvert = o;
    if (o) fermerMobile(); else rendre();
  }).observe(H, { attributes: true, attributeFilter: ['class'] });
  $$('.modal-question').forEach(function (m) {
    var vu = m.getClientRects().length > 0;
    new MutationObserver(function () {
      var o = m.getClientRects().length > 0;
      if (o === vu) return;
      vu = o; if (!o) rendre();
    }).observe(m, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-hidden'] });
  });

  /* ---------- Champs : libellés reliés, saisie automatique, textes d'exemple anglais ---------- */
  function champs() {
    $$('label').forEach(function (l) {
      if (l.classList.contains('contact_segment_item') || l.querySelector('input,select,textarea')) return;
      var f = l.getAttribute('for');
      if (f && D.getElementById(f)) return;
      var n = l.nextElementSibling, c = null;
      if (n) c = n.matches('input:not([type=hidden]),select,textarea') ? n : n.querySelector('input:not([type=hidden]):not([type=radio]):not([type=checkbox]),select,textarea');
      if (!c && l.parentElement) { var cs = $$('input:not([type=hidden]):not([type=radio]):not([type=checkbox]),select,textarea', l.parentElement); if (cs.length === 1) c = cs[0]; }
      if (c && c.id) l.htmlFor = c.id;
    });
    $$('input:not([autocomplete]), input[autocomplete=""]').forEach(function (i) {
      var n = (i.name + ' ' + i.id).toLowerCase();
      var v = i.type === 'email' ? 'email' : i.type === 'tel' ? 'tel' : /pr[eé]?-?nom/.test(n) ? 'given-name' : i.id === 'question-nom' ? 'name' : /(^|\W)nom(\W|$)/.test(n) ? 'family-name' : '';
      if (v) i.setAttribute('autocomplete', v);
    });
    $$('[placeholder]').forEach(function (i) { if (/^example text$/i.test(i.getAttribute('placeholder'))) i.removeAttribute('placeholder'); });
  }
  champs();
  W.addEventListener('load', function () { setTimeout(champs, 400); });

  /* ---------- Bandeaux défilants : Safari ne charge jamais les images « lazy » de la 2e copie (KAP-124) ---------- */
  $$('.logo-marquee img, .about_marquee_track img, [class*="marquee"] img').forEach(function (i) { i.loading = 'eager'; });

  /* ---------- Carrousels : listes valides ; galeries défilantes au clavier ; rail sans vide ---------- */
  function rails() {
    $$('.swiper-wrapper[role="list"] > [role="group"]').forEach(function (s) { s.setAttribute('role', 'listitem'); });
    $$('.formule-hero_galerie, .rea-v2_rail-wr, .rea-v2_rail').forEach(function (g) {
      var s = getComputedStyle(g).overflowX;
      if ((s !== 'auto' && s !== 'scroll') || g.scrollWidth <= g.clientWidth + 1) return;
      if (!g.hasAttribute('tabindex')) g.setAttribute('tabindex', '0');
      if (!g.hasAttribute('role')) g.setAttribute('role', 'region');
      if (!g.getAttribute('aria-label')) g.setAttribute('aria-label', 'Galerie photos');
    });
    $$('.rea-v2_rail').forEach(function (r) {
      var court = mq('(min-width:768px)') && $$('.rea-v2_rail-item', r).length > 1 && r.scrollWidth <= r.clientWidth + 1;
      r.classList.toggle('k-rail-court', court);
    });
  }
  W.addEventListener('load', function () { setTimeout(rails, 600); });
  var tr = null;
  W.addEventListener('resize', function () { clearTimeout(tr); tr = setTimeout(rails, 300); });
})();
