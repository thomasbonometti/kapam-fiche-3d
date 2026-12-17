/* KapamKitsRail 1.0.0 (en-tête). /boutique/kits-amenagement, ordinateur (992 px et plus) : la colonne
   des filtres est repliée dès le premier affichage (Pastel 241-243), pas après coup.
   Pastel 320 : avant, la colonne était ouverte à la lecture de la page puis repliée par KapamPagesBoutique
   (module f17) avec une transition : la liste des kits glissait vers la gauche à l'arrivée, et la colonne
   repliée gardait sa hauteur (1 537 px) : grand vide sous les 4 kits.
   Ici : l'état replié est posé par le CSS (sans transition au chargement) et la colonne n'a plus de hauteur
   quand elle est repliée. Ouvrir ou fermer au clic reste géré par f17, qui pose .k-rail-ouvert / .k-rail-ferme.
   Adresse avec des filtres (lien partagé, retour arrière) : colonne ouverte d'emblée (html.k-rail-url). */
(function () {
  if (location.pathname.replace(/\/+$/, '') !== '/boutique/kits-amenagement') return;
  var D = document;
  if (/[?&](marque|modele|vehicule|agencement|finition|pose|prix|budget)=/.test(location.search)) {
    D.documentElement.classList.add('k-rail-url');
  }
  var FERME = 'max-width:0;min-width:0;max-height:0;padding:0;border-width:0;opacity:0;visibility:hidden;overflow:hidden;margin-right:-1.5rem;pointer-events:none;transition:max-width .45s cubic-bezier(.32,.72,0,1),opacity .2s ease,margin .45s cubic-bezier(.32,.72,0,1),visibility 0s .45s';
  var st = D.createElement('style');
  st.id = 'kapam-kits-rail';
  st.textContent = '@media (min-width:992px){' +
    '.boutique_catalogue .boutique_rail{transition:max-width .45s cubic-bezier(.32,.72,0,1),opacity .3s ease,margin .45s cubic-bezier(.32,.72,0,1),visibility 0s;max-width:19.5rem}' +
    'html:not(.k-rail-url) .boutique_catalogue:not(.k-rail-ouvert) .boutique_rail,.boutique_catalogue.k-rail-ferme .boutique_rail{' + FERME + '}' +
    'html:not(.k-rail-url) .boutique_catalogue:not(.k-rail-ouvert) .boutique_grille,.boutique_catalogue.k-rail-ferme .boutique_grille{grid-template-columns:repeat(4,minmax(0,1fr))}' +
    '}';
  D.head.appendChild(st);
})();
