/* KapamBordABord 1.0.0 (en-tête). Mobile seulement (767 px et moins), retour de Thomas sur iPhone, 22/12/2026 :
   les carrousels étaient coupés à 20 px des deux bords. Ils glissent maintenant jusqu'au bord de l'écran ; la première
   carte reste alignée sur le texte, la largeur des cartes, les flèches et la pagination ne changent pas. */
(function () {
  var S = '.swiper.is-vente-van,.swiper.is-home-formule,.swiper.home_rea_collec-slide,.swiper.is-argument,.swiper.boutique_kits-swiper';
  var R = '.fiche_autre-kit_grid,.formule-rea_liste,.home_rea_list:not(.is-rea),.rea-v2_autres-liste,.comparatif_liste';
  var G = '.boutique_raccourcis,.vente-van_grille,.grid-2cols.is-landing-offres,.grid-2cols.is-landing-offres-3-cols,.grid-landing-grey-mob_card-wr';
  function p(l, avant, apres) { return l.split(',').map(function (s) { return (avant || '') + s + (apres || ''); }).join(','); }
  var st = document.createElement('style');
  st.id = 'kapam-bord-a-bord';
  st.textContent = '@media (max-width:767px){' +
    p(S, 'html ') + '{width:calc(100% + 40px)!important;max-width:none!important;margin-left:-20px!important;margin-right:-20px!important;padding-left:20px!important;padding-right:20px!important}' +
    p(S, 'html ', '>.swiper-mobile-element-wr') + '{left:20px!important;right:20px!important;width:auto!important}' +
    p(R, 'html ') + '{margin-left:-20px!important;padding-left:20px!important;scroll-padding-left:20px!important}' +
    p(G, 'html ') + '{width:auto!important;max-width:none!important;margin-left:-20px!important;margin-right:-20px!important;padding-left:20px!important;padding-right:20px!important;scroll-padding-left:20px!important}' +
    '}';
  document.head.appendChild(st);
})();
