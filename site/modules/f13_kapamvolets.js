/* KapamVolets 1.1.2 (pied de page). Style commun des volets et fenêtres du site.
   Validé par Thomas le 16/12/2026 à 11 h 23 (planche volets-systeme-test.png).
   1.1.0 (configurateur aligné, demandé par Thomas à 11 h 30) : sur ordinateur (992 px et plus),
   volets du configurateur (détail d'une option, Détail du devis) flottants, 16 px sous l'en-tête
   du configurateur, à droite et en bas, coins arrondis ; sur mobile et tablette, ses feuilles
   (volets et fenêtres) laissent 48 px en haut, au lieu de 84 vh et 88 svh. Les points de bascule
   du configurateur sont gardés (volets en feuille jusqu'à 991 px, fenêtres jusqu'à 767 px).
   1.1.1 : sélecteur renforcé, le style du configurateur (chargé après) remettait le volet en bas.
   1.1.2 : « Véhicules compatibles avec ce kit » : barre de défilement contre le bord droit du volet
   (comme Demander un devis), liste alignée sur la croix, léger dégradé en bas de la liste.
   Concerne :
   - les volets latéraux (composant modal_van-compatible) : Demander un devis, Mon devis (avec
     son panneau « Comment ça marche ? »), Véhicules compatibles avec ce kit (fiches kit),
     Compatibilité des kits par véhicule (landings), Comparez nos modèles (fiche van, landing) ;
   - les fenêtres de question (modal-question) : Une question ?, On l'installe pour vous. « Venir voir ce
     van » (fiches de vans) est branchée sur les volets par KapamVoletVisite (f18) depuis le 17/12/2026.
   Ordinateur et tablette (768 px et plus) : volets latéraux flottants, à 16 px des bords haut, bas
   et droit, coins arrondis à 16 px, ombre douce ; Mon devis à 560 px comme Demander un devis, les
   autres gardent leur largeur ; barre de défilement fine aux couleurs des bordures des champs.
   Les fenêtres de question restent centrées (déjà arrondies).
   Mobile : feuille collée à gauche, à droite et en bas, coins du haut arrondis à 16 px, 48 px de
   marge en haut (remplace le plein écran) ; hauteur selon le contenu, plafonnée à l'écran moins
   48 px. Corrige au passage « Véhicules compatibles », qui ne faisait que 276 px de large.
   Focus à l'ouverture (Demander un devis, Mon devis) : les scripts d'ouverture mettent le focus
   sur la première option ou sur la croix, ce qui affichait un anneau ou un carré noir. Ce focus
   est reporté sur le volet lui-même ; au clavier, Tab mène à la croix puis au contenu. Le focus
   venu d'un clic ou du clavier dans le volet n'est pas touché.
*/
(function () {
  var D = document;
  var V = '.modal_van-compatible';
  var S = V + ' .modal-compat_scroll';
  var K = V + ' .modal-compat_scroll.is-kit';
  var s = D.createElement('style');
  s.id = 'kapam-volets';
  s.textContent =
    '@media (min-width:768px){' +
      V + '{padding:16px}' +
      V + '>.modal-compat_carte{border-radius:16px;box-shadow:0 24px 64px rgba(12,10,9,.2),0 2px 8px rgba(12,10,9,.08)}' +
      '#devis-recap .modal-compat_carte.is-devis{max-width:560px}' +
      S + '::-webkit-scrollbar{width:12px;height:12px}' +
      S + '::-webkit-scrollbar-track{background:transparent}' +
      S + '::-webkit-scrollbar-button{display:none;width:0;height:0}' +
      S + '::-webkit-scrollbar-thumb{background:#c4c0ad;border:3px solid transparent;border-radius:12px;background-clip:padding-box;min-height:48px}' +
      S + '::-webkit-scrollbar-thumb:hover{background-color:#a39e89}' +
      K + '::-webkit-scrollbar-track{margin:8px 0}' +
      K + '{margin-right:-2rem;padding-right:calc(2rem - 12px);padding-bottom:32px;scrollbar-gutter:stable;' +
        '-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 32px),transparent),linear-gradient(#000,#000);' +
        'mask-image:linear-gradient(to bottom,#000 calc(100% - 32px),transparent),linear-gradient(#000,#000);' +
        '-webkit-mask-size:calc(100% - 12px) 100%,12px 100%;mask-size:calc(100% - 12px) 100%,12px 100%;' +
        '-webkit-mask-position:left top,right top;mask-position:left top,right top;' +
        '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}' +
      '@supports not selector(::-webkit-scrollbar){' + S + '{scrollbar-width:thin;scrollbar-color:#c4c0ad transparent}}' +
    '}' +
    '@media (max-width:767px){' +
      V + ',.modal-question{padding:48px 0 0;align-items:flex-end}' +
      V + '>.modal-compat_carte{width:100%;max-width:none;height:auto;max-height:100%;border-radius:16px 16px 0 0}' +
      '.modal-question>.modal-question_carte{width:100%;max-width:none;height:auto;max-height:100%;overflow:auto;margin:0;border-radius:16px 16px 0 0}' +
    '}' +
    // Configurateur (styles Webflow de cfg_volet et cfg_modale, et [data-config] .cfg_volet du script).
    '@media (min-width:992px){' +
      '.cfg_volet,[data-config] .cfg_volet.cfg_volet{top:calc(4rem + 16px);right:16px;bottom:16px;border-left:0;border-radius:16px;overflow:hidden}' +
      '.cfg_volet:not(.ouvert){transform:translateX(calc(100% + 48px))}' +
    '}' +
    '@media (max-width:991px){.cfg_volet{max-height:calc(100% - 48px)}}' +
    '@media (max-width:767px){dialog.cfg_modale{max-height:calc(100% - 48px)}}' +
    V + '>.modal-compat_carte:focus{outline:none}';
  D.head.appendChild(s);

  // Focus posé par le script d'ouverture : reporté sur le volet.
  var P = '#devis-drawer,#devis-recap';
  var quand = 0, dernier = null;
  function note(e) {
    quand = Date.now();
    dernier = e.target && e.target.closest ? e.target.closest(P) : null;
  }
  D.addEventListener('pointerdown', note, true);
  D.addEventListener('keydown', note, true);

  D.addEventListener('focusin', function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches('#devis-drawer input[type=radio],#devis-recap .modal-compat_fermer')) return;
    var p = t.closest(P);
    if (dernier === p && Date.now() - quand < 1000) return;
    var c = p.querySelector('.modal-compat_carte');
    if (!c) return;
    if (!c.hasAttribute('tabindex')) c.setAttribute('tabindex', '-1');
    c.focus({ preventScroll: true });
  }, true);

  // Maj + Tab depuis le volet lui-même : on reste dans le volet (dernier élément).
  D.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !e.shiftKey) return;
    var c = D.activeElement;
    if (!c || !c.matches || !c.matches('#devis-drawer>.modal-compat_carte,#devis-recap>.modal-compat_carte')) return;
    var f = [].filter.call(c.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled])'), function (n) {
      return n.offsetWidth || n.offsetHeight;
    });
    if (!f.length) return;
    e.preventDefault();
    f[f.length - 1].focus();
  }, true);
})();
