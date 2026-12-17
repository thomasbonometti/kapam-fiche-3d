/* KapamCartesFormule 1.0.1 (pied de page). Cartes formule sur mobile : composant commun à l'accueil
   et aux landings Bordeaux, Kit aménagement van, fourgon et Trafic.
   Version 1 validée par Thomas le 15/12/2026 sur l'accueil (planche 3, code de page d'abord),
   étendue aux landings le 15/12 au soir ; ce module remplace le code de l'accueil.
   - Dans chaque carte : « Découvrir la formule » en bouton vers la page de la formule, l'action
     d'origine (Configurer, Voir nos kits, Demander un devis…) en lien souligné dessous, centrés.
   - « Comparer les formules » passe sous les cartes (1.0.1, Pastel 318 : le sélecteur visait le lien exact
     /amenagement/offres, que KapamPagesBoutique 264 réécrit en /amenagement/offres#quelle-formule : le bouton
     était remonté au-dessus des cartes ; il vise maintenant tout lien qui commence par cette adresse).
   - Ordinateur et tablette inchangés : le bouton ajouté y est masqué.
   - Cartes laissées telles quelles : celles dont le bouton mène déjà à une page formule (Boutique).
   - Le bouton d'origine peut être enveloppé d'un bloc sans classe (carte 2 de Bordeaux).
   - Page de la formule déduite du titre de la carte (pages vérifiées dans Webflow le 15/12).
     Quand un champ CMS « page de la formule » et un composant Webflow existeront, ce module
     pourra être retiré.
*/
(function () {
  var PAGES = [
    [/prêt à partir|déjà équipé|achat|acheter/i, '/amenagement/formule-van-pret-a-partir'],
    [/atelier|clé en main/i, '/amenagement/formule-kit-pose-en-atelier'],
    [/monter|installez|kit/i, '/amenagement/formules-kit-a-monter']
  ];
  var CSS = '.kp-cf-actions{display:contents}a.kp-cf-formule{display:none!important}'
    + '@media (max-width:767px){'
    + '.kp-cf-section{display:flex!important;flex-direction:column}'
    + '.kp-cf-section>*{width:100%;min-width:0;max-width:100%}'
    + '.kp-cf-section>.flex-h-bottom-sb.is-home-offres{display:contents}'
    + '.kp-cf-section>.flex-h-bottom-sb.is-home-offres~*{margin-top:24px}'
    + '.kp-cf-section>.flex-h-bottom-sb.is-home-offres>a[href^="/amenagement/offres"]{order:2;margin-top:32px}'
    + '.kp-cf-enveloppe{align-self:stretch;width:100%}'
    + '.kp-cf-actions{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%}'
    + 'a.kp-cf-formule{display:inline-flex!important}'
    + 'a.kp-cf-action{background:transparent!important;border:0!important;box-shadow:none!important;padding:0 8px!important;min-height:44px;display:inline-flex;align-items:center;justify-content:center;color:#0c0a09!important}'
    + 'a.kp-cf-action,a.kp-cf-action>div{font-size:15px!important;font-weight:500;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}'
    + '}';

  function pageFormule(titre) {
    for (var i = 0; i < PAGES.length; i++) if (PAGES[i][0].test(titre)) return PAGES[i][1];
    return null;
  }

  var cartes = document.querySelectorAll('.formule_card');
  var carrousels = [];
  if (!cartes.length) return;
  if (!document.getElementById('kp-cf-style')) {
    var s = document.createElement('style');
    s.id = 'kp-cf-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  [].forEach.call(cartes, function (c) {
    if (c.querySelector('.kp-cf-actions')) return;
    var t = c.querySelector('.formule_card_title');
    var b = c.querySelector('.formule_card_content a.button-primary');
    if (!t || !b) return;
    if ((b.getAttribute('href') || '').indexOf('/amenagement/formule') === 0) return;
    var url = pageFormule(t.textContent.replace(/\s+/g, ' '));
    if (!url) return;
    var w = document.createElement('div');
    w.className = 'kp-cf-actions';
    if (!b.parentNode.classList.contains('formule_card_content')) b.parentNode.classList.add('kp-cf-enveloppe');
    b.parentNode.insertBefore(w, b);
    var n = b.cloneNode(true);
    n.removeAttribute('id');
    [].slice.call(n.attributes).forEach(function (a) {
      if (a.name.indexOf('data-devis') === 0) n.removeAttribute(a.name);
    });
    n.classList.add('kp-cf-formule');
    n.setAttribute('href', url);
    (n.querySelector('div') || n).textContent = 'Découvrir la formule';
    b.classList.add('kp-cf-action');
    w.appendChild(n);
    w.appendChild(b);
    var sec = c.closest('.container-medium');
    if (sec && sec.querySelector(':scope > .flex-h-bottom-sb.is-home-offres > a[href^="/amenagement/offres"]')) {
      sec.classList.add('kp-cf-section');
    }
    var sw = c.closest('.swiper');
    if (sw && carrousels.indexOf(sw) < 0) carrousels.push(sw);
  });
  // Les carrousels qui égalisent la hauteur des cartes (data-slider="height") recalculent à l'évènement
  // update de Swiper : on le déclenche pour que la carte la plus haute garde son lien visible.
  // La hauteur du conteneur des cartes, figée par Swiper au chargement, est d'abord libérée : sinon
  // les cartes gardent leur ancienne hauteur et la photo se tasse. Refait après le chargement des
  // images et des polices, qui changent la hauteur des textes. Mobile seulement : sur ordinateur, rien
  // ne doit bouger (la première carte de Bordeaux y a une photo tassée de 27 px, défaut d'origine
  // signalé à Thomas le 15/12, laissé tel quel).
  function recale() {
    if (!window.matchMedia('(max-width: 767px)').matches) return;
    carrousels.forEach(function (sw) {
      var s = sw.swiper;
      if (!s) return;
      if (s.wrapperEl) s.wrapperEl.style.height = '';
      [].forEach.call(s.slides || [], function (x) { x.style.height = ''; });
      if (s.update) s.update();
    });
  }
  if (!carrousels.length) return;
  recale();
  if (document.readyState !== 'complete') window.addEventListener('load', recale);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(recale);
})();
