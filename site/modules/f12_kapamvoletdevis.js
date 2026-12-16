/* KapamVoletDevis 1.2.0 (pied de page). Volet « Demander un devis » (#devis-drawer) : ce qui lui
   est propre. Le style commun à tous les volets (flottant sur ordinateur, feuille sur mobile,
   barre de défilement, focus à l'ouverture) est dans KapamVolets (f13).
   Validé par Thomas le 16/12/2026 (tests dans un onglet du staging, avant / après).
   - Ordinateur et tablette (768 px et plus) : 560 px de large (version B validée à 11 h 08) ;
     Prénom / Nom et Téléphone / Code postal côte à côte, les autres champs sur toute la largeur.
   - La zone qui défile va jusqu'aux bords droit et bas du volet, les champs restent alignés sur
     la croix ; léger dégradé en bas pour montrer que ça continue ; la barre s'arrête avant les
     coins arrondis.
   - Boutons radio et cases à cocher : anneau de focus clavier aux couleurs du site, comme les
     liens et boutons (KapamSurvols), au lieu de l'anneau bleu du navigateur.
   - 1.2.0 : style flottant et focus déplacés dans KapamVolets (étendus aux autres volets).
*/
(function () {
  var D = document;
  var s = D.createElement('style');
  s.id = 'kapam-volet-devis';
  var G = '#devis-drawer .devis-drawer_groupe:has(>input[name=Prenom])';
  s.textContent =
    '@media (min-width:768px){' +
      '#devis-drawer .modal-compat_carte.is-devis{max-width:560px}' +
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
    '}' +
    'input[type=radio]:focus-visible,input[type=checkbox]:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}';
  D.head.appendChild(s);
})();
