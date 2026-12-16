/* KapamVoletDevis 1.1.0 (pied de page). Volet « Demander un devis » (#devis-drawer).
   Validé par Thomas le 16/12/2026 (tests dans un onglet du staging, avant / après).
   - 1.1.0 (version B validée à 11 h 08) : ordinateur et tablette, volet flottant, 16 px de marge
     en haut, en bas et à droite, coins arrondis à 16 px, ombre douce, 560 px de large ;
     Prénom / Nom et Téléphone / Code postal côte à côte, les autres champs sur toute la largeur.
   - Ordinateur et tablette (768 px et plus) : barre de défilement fine, couleur des bordures
     des champs, sans rail ; la zone qui défile va jusqu'aux bords droit et bas du volet, les
     champs restent alignés sur la croix ; léger dégradé en bas pour montrer que ça continue.
     Mobile inchangé (volet plein écran, bouton d'envoi collé en bas).
   - Boutons radio et cases à cocher : anneau de focus clavier aux couleurs du site, comme les
     liens et boutons (KapamSurvols), au lieu de l'anneau bleu du navigateur.
   - À l'ouverture, le script du volet (code du pied de page du site, fonction ouvrir) met le
     focus sur la première option : l'anneau donnait l'impression qu'elle était présélectionnée.
     Ce focus est reporté sur le volet lui-même ; au clavier, Tab mène à la croix puis aux
     options. Le focus venu d'un clic ou du clavier dans le volet n'est pas touché.
*/
(function () {
  var D = document;
  var s = D.createElement('style');
  s.id = 'kapam-volet-devis';
  var G = '#devis-drawer .devis-drawer_groupe:has(>input[name=Prenom])';
  s.textContent =
    '@media (min-width:768px){' +
      '#devis-drawer.modal_van-compatible{padding:16px}' +
      '#devis-drawer .modal-compat_carte.is-devis{max-width:560px;border-radius:16px;' +
        'box-shadow:0 24px 64px rgba(12,10,9,.2),0 2px 8px rgba(12,10,9,.08)}' +
      G + '{display:grid;grid-template-columns:1fr 1fr;gap:14px}' +
      G + '>*{margin:0}' +
      G + '>:is(.devis-drawer_label,input[name=Email],select){grid-column:1/-1}' +
      '#devis-drawer .modal-compat_scroll::-webkit-scrollbar-track{margin:16px 0}' +
      '#devis-drawer .modal-compat_scroll{' +
        'margin-right:-2rem;padding-right:calc(2rem - 12px);margin-bottom:-2rem;padding-bottom:56px;' +
        'scrollbar-gutter:stable;' +
        '-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 56px),transparent),linear-gradient(#000,#000);' +
        'mask-image:linear-gradient(to bottom,#000 calc(100% - 56px),transparent),linear-gradient(#000,#000);' +
        '-webkit-mask-size:calc(100% - 12px) 100%,12px 100%;mask-size:calc(100% - 12px) 100%,12px 100%;' +
        '-webkit-mask-position:left top,right top;mask-position:left top,right top;' +
        '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}' +
      '#devis-drawer .modal-compat_scroll::-webkit-scrollbar{width:12px}' +
      '#devis-drawer .modal-compat_scroll::-webkit-scrollbar-track{background:transparent}' +
      '#devis-drawer .modal-compat_scroll::-webkit-scrollbar-button{display:none;height:0}' +
      '#devis-drawer .modal-compat_scroll::-webkit-scrollbar-thumb{background:#c4c0ad;border:3px solid transparent;' +
        'border-radius:12px;background-clip:padding-box;min-height:48px}' +
      '#devis-drawer .modal-compat_scroll::-webkit-scrollbar-thumb:hover{background-color:#a39e89}' +
      '@supports not selector(::-webkit-scrollbar){' +
        '#devis-drawer .modal-compat_scroll{scrollbar-width:thin;scrollbar-color:#c4c0ad transparent}}' +
    '}' +
    'input[type=radio]:focus-visible,input[type=checkbox]:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}' +
    '#devis-drawer .modal-compat_carte:focus{outline:none}';
  D.head.appendChild(s);

  // Dernière interaction (clic ou touche) : dans le volet ou non, et quand.
  var quand = 0, dedans = false;
  function note(e) {
    quand = Date.now();
    dedans = !!(e.target && e.target.closest && e.target.closest('#devis-drawer'));
  }
  D.addEventListener('pointerdown', note, true);
  D.addEventListener('keydown', note, true);

  function carte() {
    var c = D.querySelector('#devis-drawer .modal-compat_carte');
    if (c && !c.hasAttribute('tabindex')) c.setAttribute('tabindex', '-1');
    return c;
  }

  // Focus posé par le script à l'ouverture sur une option : reporté sur le volet.
  D.addEventListener('focusin', function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches('#devis-drawer input[type=radio]')) return;
    if (dedans && Date.now() - quand < 1000) return;
    var c = carte();
    if (c) c.focus({ preventScroll: true });
  }, true);

  // Maj + Tab depuis le volet lui-même : on reste dans le volet (dernier élément).
  D.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !e.shiftKey) return;
    var c = D.querySelector('#devis-drawer .modal-compat_carte');
    if (!c || D.activeElement !== c) return;
    var f = [].filter.call(c.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled])'), function (n) {
      return n.offsetWidth || n.offsetHeight;
    });
    if (!f.length) return;
    e.preventDefault();
    f[f.length - 1].focus();
  }, true);
})();
