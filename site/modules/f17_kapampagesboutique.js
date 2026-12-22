/* KapamPagesBoutique 1.0.5 : retours de recette Pastel du 16/12 (lot 13), pages boutique, réalisations, FAQ.
   219  : le texte de gauche de la FAQ reste collé (≥ 992 px), comme la colonne des questions.
   241, 242, 243 : /boutique/kits-amenagement, colonne de filtres repliée par défaut (ouverture au clic sur
        « Filtres et tri »), tri et filtre par budget masqués (pas supprimés), ≥ 992 px seulement.
   Vue filtrée par véhicule (1.0.5, 17/12, retour de Thomas) : les deux boutons « Configurer » et « Demander un devis » posés une seule fois sous la grille (bloc .pap-actions du parcours par véhicule, code de la page, pas de ce script) sont masqués en CSS (display:none, rien supprimé) ; la phrase « Votre modèle n'est pas listé ? » du rail reste.
   Cartes kit (1.0.3, 17/12, retour de Thomas) : /boutique/kits-amenagement, la carte entière (photo, nom) mène à /config-kits/<kit>. Les cartes Webflow n'ont pas de lien ; la vue filtrée par véhicule (parcours « pap » de la page) en copie les cartes et relaie le clic à l'original.
   Pagination (1.0.4, 17/12, retour de Thomas) : au changement de page, la grille de produits (/boutique/accessoires, /pieces-et-electricite) et la liste de /realisations remontent en défilement doux, sous l'en-tête fixe, au même décalage que les ancres (hauteur de l'en-tête + 24 px). Le défilement vers la grille est fait par le code de la page (scrollIntoView) : le module pose le décalage (scroll-margin-top) sur la grille.
   264  : (1.0.2, 17/12) décalage de défilement de l'ancre = hauteur réelle de l'en-tête fixe + 24 px.
   320  : (1.0.1) l'état replié par défaut est posé par le CSS d'en-tête (module h07), plus par ce module après coup.
   258  : /boutique/pieces-et-electricite, « Tout effacer » ramène à la boutique complète.
   264  : « Comparer les formules » des landings mène au comparateur de /amenagement/offres.
   271  : /realisations, bouton « Tout effacer » quand un filtre est actif.
   272  : /realisations, vraie pagination (12 par page) à la place du bouton « Voir 1 autre réalisation ». */
(function () {
  var D = document, W = window;
  var chemin = location.pathname.replace(/\/+$/, '');
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var PAGE_BOUTIQUE = '/boutique/notre-boutique';
  var reduit = W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = [];

  function defiler(y) {
    var l = W.__kapamLenis;
    if (l && l.scrollTo) l.scrollTo(y, { duration: 0.9 });
    else W.scrollTo({ top: y, behavior: reduit ? 'auto' : 'smooth' });
  }

  // Hauteur de l'en-tête fixe + 24 px (même décalage que les ancres)
  function decalageEntete() { var h = $('.header-wr'); return Math.max(0, Math.round(h ? h.getBoundingClientRect().height : 0)) + 24; }
  var poseDecalageGrille = function () { $$('.boutique_grille').forEach(function (g) { g.style.scrollMarginTop = decalageEntete() + 'px'; }); };
  poseDecalageGrille();
  W.addEventListener('resize', poseDecalageGrille);

  /* 219 */
  css.push('@media (min-width:992px){.faq_component>.faq_component_text-wr{position:sticky;top:120px;align-self:flex-start}}');

  /* 241 à 243 */
  var kits = chemin === '/boutique/kits-amenagement';
  if (kits) {
    css.push('[data-pap] .pap-kits~.pap-actions{display:none!important}');
    css.push('@media (min-width:992px){' +
      '[data-boutique="kits"] .c2-tri-wrap,[data-boutique="kits"] [data-groupe="budget"]{display:none!important}' +
      '.boutique_catalogue.k-rail-anim .boutique_grille>*{animation:kRailCartes .5s cubic-bezier(.32,.72,0,1) both}}' +
      '@keyframes kRailCartes{from{opacity:.0;transform:translateY(8px)}}');
    var cat = null, bouton = null;
    var grand = function () { return W.innerWidth >= 992; };
    var etat = function (ouvert) {
      cat.classList.toggle('k-rail-ferme', !ouvert);
      cat.classList.toggle('k-rail-ouvert', ouvert);   // 320 : le CSS de l'état replié est dans h07 (KapamKitsRail)
      D.documentElement.classList.remove('k-rail-url');
      if (bouton) bouton.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    };
    var initKits = function () {
      cat = $('.boutique_catalogue'); bouton = $('[data-boutique="kits"] [data-action="filtres"]');
      if (!cat || !bouton) return;
      // Ouvert d'emblée si l'adresse porte déjà des filtres (lien partagé, retour arrière)
      var filtres = /[?&](marque|modele|vehicule|agencement|finition|pose|prix|budget)=/.test(location.search);
      if (grand()) etat(filtres);
      var mq = matchMedia('(min-width: 992px)');
      mq.addEventListener && mq.addEventListener('change', function () { if (!mq.matches) cat.classList.remove('k-rail-ferme'); else etat(false); });
      D.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-boutique="kits"] [data-action="filtres"]');
        if (!b || !grand()) return;
        e.preventDefault(); e.stopImmediatePropagation();
        var ouvrir = cat.classList.contains('k-rail-ferme');
        if (!reduit) { cat.classList.add('k-rail-anim'); setTimeout(function () { cat.classList.remove('k-rail-anim'); }, 600); }
        etat(ouvrir);
      }, true);
    };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', initKits); else initKits();
  }

  /* 258 */
  if (chemin === '/boutique/pieces-et-electricite') {
    D.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-action="tout-effacer"]');
      if (!b) return;
      e.preventDefault(); e.stopImmediatePropagation();
      location.href = PAGE_BOUTIQUE;
    }, true);
  }

  /* 264 : comparateur de /amenagement/offres */
  var ANCRE = 'quelle-formule';
  $$('a[href="/amenagement/offres"]').forEach(function (a) {
    if (/^\s*Comparer les formules\s*$/.test(a.textContent)) a.setAttribute('href', '/amenagement/offres#' + ANCRE);
  });
  if (chemin === '/amenagement/offres') {
    var section = function () { return $('.section_comparison'); };
    var sc = section();
    if (sc && !sc.id) sc.id = ANCRE;
    // 17/12 : le titre arrivait sous l'en-tête fixe. Décalage de défilement = hauteur réelle de l'en-tête + 24 px,
    // posé sur le titre (ordinateur et mobile), remis à jour quand la fenêtre change de taille.
    var cible = function () { var s = section(); return s && ($('h2, h3', s) || s); };
    // Hauteur visible de l'en-tête : sur mobile le bandeau du haut se retire dès qu'on défile, donc on lit le bas réel.
    var decalage = function () { var h = $('.header-wr'); return Math.max(0, Math.round(h ? h.getBoundingClientRect().bottom : 0)) + 24; };
    var poseDecalage = function () { var t = cible(); if (t) t.style.scrollMarginTop = decalage() + 'px'; };
    poseDecalage();
    W.addEventListener('resize', poseDecalage);
    if (location.hash === '#' + ANCRE) {
      var aller = function () {
        var t = cible(); if (!t) return;
        var y = function () { return t.getBoundingClientRect().top + W.scrollY - decalage(); };
        defiler(y());
        // L'en-tête mobile change de hauteur pendant le défilement : on recale une fois, s'il y a un écart.
        setTimeout(function () {
          poseDecalage();
          var ecart = t.getBoundingClientRect().top - decalage();
          if (Math.abs(ecart) > 2) defiler(W.scrollY + ecart);
        }, 1400);
      };
      var lance = function () { setTimeout(aller, 350); };
      if (D.readyState === 'complete') lance(); else W.addEventListener('load', lance);
    }
  }

  /* 271, 272 */
  if (chemin === '/realisations') {
    css.push('[data-rea-more]{display:none!important}' +
      '.rea_grid-collection .w-dyn-item.rea-more-off:not(.k-pag-off):not([style*="display: none"]){display:block!important}' +
      '.rea_grid-collection .w-dyn-item.k-pag-off{display:none!important}' +
      '.k-effacer{background:none;border:0;padding:0;margin-left:16px;font:inherit;font-size:14px;color:#0c0a09;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;cursor:pointer;display:none}' +
      '.k-effacer.is-visible{display:inline-block}' +
      '.k-pagination{display:flex;justify-content:center;align-items:center;gap:8px;margin-top:48px}' +
      '.k-pagination[hidden]{display:none}' +
      '.k-pagination button{display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:40px;padding:0 8px;border:1px solid #d6d3d1;border-radius:8px;background:#fff;color:#0c0a09;font:inherit;font-size:14px;cursor:pointer;transition:background-color .25s ease,color .25s ease,border-color .25s ease}' +
      '.k-pagination button svg{width:20px;height:20px;fill:currentColor}' +
      '.k-pagination button:disabled{opacity:.4;cursor:default}' +
      '.k-pagination button[aria-current="page"]{background:#0c0a09;border-color:#0c0a09;color:#fff}' +
      '@media (hover:hover) and (pointer:fine){.k-pagination button:not(:disabled):not([aria-current="page"]):hover{border-color:#0c0a09}}');
    var initRea = function () {
      var coll = $('.rea_grid-collection');
      if (!coll) return;
      var items = function () { return $$('.w-dyn-item', coll); };
      var masque = function (it) { return it.style.display === 'none'; };

      // 271 : Tout effacer
      var rangees = $$('.is-rea-filter');
      var rang = rangees[rangees.length - 1];
      var drops = $$('.rea_filter-drop');
      if (rang && drops.length) {
        var eff = D.createElement('button');
        eff.type = 'button'; eff.className = 'k-effacer'; eff.textContent = 'Tout effacer';
        rang.appendChild(eff);
        var maj = function () { eff.classList.toggle('is-visible', drops.some(function (d) { return d.classList.contains('is-actif'); })); };
        drops.forEach(function (d) { new MutationObserver(maj).observe(d, { attributes: true, attributeFilter: ['class'] }); });
        eff.addEventListener('click', function () {
          drops.forEach(function (d) {
            if (!d.classList.contains('is-actif')) return;
            var o = $('.k3r-opt[data-v=""]', d) || $('.k3r-opt[data-v=""]');
            if (o) o.click();
          });
        });
        maj();
      }

      // 272 : pagination
      // KAP-090 (22/12) : la page choisie est gardée dans l'adresse (?page=2), donc au retour depuis une fiche.
      var PAR = 12, page = Math.max(1, parseInt(new URLSearchParams(location.search).get('page'), 10) || 1), premierRendu = true;
      var noter = function () {
        var u = new URL(location.href);
        if (page > 1) u.searchParams.set('page', page); else u.searchParams.delete('page');
        history.replaceState(history.state, '', u);
      };
      var nav = D.createElement('nav');
      nav.className = 'k-pagination'; nav.setAttribute('aria-label', 'Pagination des réalisations'); nav.hidden = true;
      var emb = $('[data-rea-more]'); var apres = (emb && (emb.closest('.w-embed') || emb)) || coll.parentElement;
      apres.parentElement.insertBefore(nav, apres.nextSibling);
      var CG = 'M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z';
      var CD = 'M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z';
      var ico = function (d) { return '<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; };
      var rendre = function (saut) {
        var visibles = items().filter(function (i) { return !masque(i); });
        var n = Math.max(1, Math.ceil(visibles.length / PAR));
        if (page > n) page = n;
        items().forEach(function (i) { i.classList.remove('k-pag-off'); });
        visibles.forEach(function (i, k) { if (Math.floor(k / PAR) + 1 !== page) i.classList.add('k-pag-off'); });
        nav.hidden = n < 2;
        var h = '<button type="button" data-p="' + (page - 1) + '" aria-label="Page précédente"' + (page === 1 ? ' disabled' : '') + '>' + ico(CG) + '</button>';
        for (var p = 1; p <= n; p++) h += '<button type="button" data-p="' + p + '" aria-label="Page ' + p + '"' + (p === page ? ' aria-current="page"' : '') + '>' + p + '</button>';
        h += '<button type="button" data-p="' + (page + 1) + '" aria-label="Page suivante"' + (page === n ? ' disabled' : '') + '>' + ico(CD) + '</button>';
        nav.innerHTML = h;
        if (saut) defiler(Math.max(0, coll.getBoundingClientRect().top + W.scrollY - decalageEntete()));
      };
      nav.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-p]');
        if (!b || b.disabled) return;
        page = +b.getAttribute('data-p'); rendre(true); noter();
      });
      // Un filtre change la liste visible : retour à la page 1
      var enAttente = null, signature = '';
      var surveille = function () {
        var s = items().map(function (i) { return masque(i) ? 0 : 1; }).join('');
        if (s === signature) return;
        signature = s;
        if (!premierRendu) { page = 1; noter(); }
        premierRendu = false;
        clearTimeout(enAttente); enAttente = setTimeout(function () { rendre(false); }, 30);
      };
      var mo = new MutationObserver(surveille);
      items().forEach(function (i) { mo.observe(i, { attributes: true, attributeFilter: ['style'] }); });
      surveille();
    };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', initRea); else initRea();
  }

  /* Cartes kit de la boutique : toute la carte mène à la fiche du kit (les cartes n'ont pas de lien dans le Designer) */
  D.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('article.boutique_carte[data-carte="kit"][data-kit]');
    if (!c || e.defaultPrevented || e.target.closest('a, button, input, select, textarea, label, .swiper-pagination, .swiper-button-next, .swiper-button-prev')) return;
    var sw = e.target.closest('.swiper');
    if (sw && sw.swiper && sw.swiper.allowClick === false) return;
    var url = '/config-kits/' + c.getAttribute('data-kit');
    if (e.metaKey || e.ctrlKey || e.shiftKey) W.open(url, '_blank'); else location.href = url;
  });
  D.addEventListener('auxclick', function (e) {
    if (e.button !== 1) return;
    var c = e.target.closest && e.target.closest('article.boutique_carte[data-carte="kit"][data-kit]');
    if (c && !e.target.closest('a, button')) W.open('/config-kits/' + c.getAttribute('data-kit'), '_blank');
  });

  var st = D.createElement('style'); st.id = 'kapam-pages-boutique'; st.textContent = css.join(''); D.head.appendChild(st);
})();
