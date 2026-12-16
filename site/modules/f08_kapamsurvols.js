/* KapamSurvols 1.1.0 (pied de page). Survols, focus clavier et soulignés.
   Ancien script de site Webflow « kapamsurvols », chargé depuis :
   https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b213d1fc100b93cba7e4513%2Fkapamsurvols-1.1.0.js
*/
(()=>{const s=document.createElement('style');s.id='kapam-survols';s.textContent=`.formule_card,.boutique_carte,.swiper-slide.is-vente-van{cursor:pointer}.formule_card_img,.fiche-kit_slider-img,.slider-vente-van-model_img{transition:transform .3s ease}.home_rea_img-thumb{transition:opacity .3s ease}.tabs-component_toggle{cursor:pointer}.footer_nav-link,.footer_social-link{opacity:.7;transition:opacity .2s}a.contact_infos_item,.w-richtext a{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}.w-input,.w-select{transition:border-color .2s}.w-input:focus,.w-select:focus{border-color:#0c0a09;box-shadow:inset 0 0 0 1px #0c0a09;outline:0}a:focus-visible,button:focus-visible,[tabindex]:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}.formule_card:focus-within,.boutique_carte:focus-within{outline:2px solid #0c0a09;outline-offset:2px;border-radius:16px}@media (hover:hover) and (pointer:fine){.formule_card:hover .formule_card_img,.boutique_carte:hover .fiche-kit_slider-img,.swiper-slide.is-vente-van:hover .slider-vente-van-model_img{transform:scale(1.03)}.home_rea_link-block:hover .home_rea_img-thumb{opacity:.88}.formule_card:hover .formule_card_title,.home_rea_link-block:hover .home_rea_title,.boutique_carte:hover .fiche-kit_autre-kit_title,.swiper-slide.is-vente-van:hover :is(h2,h3,h4),.tabs-component_toggle:hover .tabs-component_toggle-title,.boutique_breadcrumbs-link:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}.faq_dropdown:hover{background-color:#f7f7f5}.footer_nav-link:hover,.footer_social-link:hover{opacity:1}a.contact_infos_item:hover,.w-richtext a:hover{text-decoration-thickness:2px}.w-input:hover,.w-select:hover{border-color:#78716c}}`;document.head.appendChild(s)})();

/* KapamSurvols 1.2.0 : liens, menu déroulant, carte des partenaires (recette Pastel du 16/12, lot 13).
   313 : le bouton de recherche prend le curseur main.
   246, 229, 230, 239, 315, 316 : liens de texte au style standard (souligné, décalage de 4 px, Geist 16 px
   pour les liens de section de la boutique) ; « Itinéraire » du pied de page sans flèche sur ordinateur.
   225 à 228 : survols des réalisations, des offres et du bloc configurateur du menu déroulant.
   240 : plus de pastille de véhicule sur les cartes kit filtrées par véhicule.
   283 : carte des partenaires sans volet en haut à droite ; survol d'une carte de gauche = point en relief. */
(function () {
  var D = document;
  var css = [
    '.nav_search_button,#search-btn{cursor:pointer}',
    '.boutique_intro_lien,.boutique_h2-36_link,.boutique_savoir_lien,.fiche-kit_comp_header_link,.footer_newsletter-mention-lien,.footer_atelier-link.is-itineraire{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}',
    '.boutique_h2-36_link,.boutique_savoir_lien{text-transform:none;letter-spacing:normal;font-family:Geist,Arial,sans-serif;font-size:16px;line-height:1.5}',
    '.boutique_intro_lien{font-size:16px}',
    '@media (min-width:768px){.footer_atelier-arrow.is-itineraire{display:none}}',
    '[data-champ="chip"].boutique_chip{display:none!important}',
    /* menu déroulant : réalisations et offres */
    '.nav_dropdown_rea_link{position:relative;cursor:pointer}',
    '.nav_dropdown_rea_img{transition:transform .5s cubic-bezier(.32,.72,0,1),filter .3s ease}',
    '.nav_dropdown_link_title{text-decoration:underline;text-decoration-color:transparent;text-decoration-thickness:1px;text-underline-offset:4px;transition:text-decoration-color .25s ease}',
    '.nav_dropdown_rea_link:focus-visible .nav_dropdown_link_title{text-decoration-color:currentColor}',
    '.nav_dropdown_config_link{cursor:pointer;transition:box-shadow .25s ease}',
    '@media (hover:hover) and (pointer:fine){',
    '.nav_dropdown_rea_link:hover .nav_dropdown_link_title{text-decoration-color:currentColor}',
    '.nav_dropdown_rea_link:hover .nav_dropdown_rea_img{transform:scale(1.03);filter:brightness(.94)}',
    '.nav_dropdown_config_link:hover{box-shadow:inset 0 0 0 1px #0c0a09}',
    '.nav_dropdown_config_link:hover .nav_dropdown_text-link{text-decoration:underline;text-underline-offset:4px}}',
    '.nav_dropdown_config_link:focus-within{box-shadow:inset 0 0 0 2px #0c0a09}',
    /* carte des partenaires */
    '.k-carte .k-fiche{display:none!important}',
    '.k-pin .k-pin__dot,.k-pin svg,.k-pin img{transition:transform .3s cubic-bezier(.32,.72,0,1)}',
    '.k-pin.k-survol .k-pin__dot,.k-pin.k-survol svg,.k-pin.k-survol img{transform:scale(1.3)}',
    '.k-pin.k-survol{z-index:3}'
  ].join('');
  var s = D.createElement('style'); s.id = 'kapam-survols-2'; s.textContent = css; D.head.appendChild(s);

  // 227 : le bloc configurateur est cliquable en entier (le lien est à l'intérieur)
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.nav_dropdown_config_link');
    if (!b || e.defaultPrevented || e.target.closest('a, button')) return;
    var a = b.querySelector('a[href]');
    if (!a) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) window.open(a.href, '_blank'); else location.href = a.href;
  });

  // 283 : survol d'une carte atelier = point correspondant mis en relief
  var cartes = D.querySelectorAll('[data-k-atelier]');
  if (cartes.length) {
    var pin = function (c) {
      var k = c.getAttribute('data-k-atelier');
      return D.querySelector('.k-pin[aria-controls="k-fiche-' + k + '"]');
    };
    var on = function (c, v) { var p = pin(c); if (p) p.classList.toggle('k-survol', v); };
    [].forEach.call(cartes, function (c) {
      c.addEventListener('mouseenter', function () { on(c, true); });
      c.addEventListener('mouseleave', function () { on(c, false); });
      c.addEventListener('focusin', function () { on(c, true); });
      c.addEventListener('focusout', function () { on(c, false); });
    });
  }
})();
