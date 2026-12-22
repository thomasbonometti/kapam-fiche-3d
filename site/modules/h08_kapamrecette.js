/* KapamRecette 1.0.0 (en-tête). Reprises de mise en page de la recette du 21/12/2026 (corrections du 22/12).
   Ici, seulement ce que le Designer ne sait pas faire : largeurs entre 992 et 1 199 px, menus au toucher, focus clavier,
   sélecteurs de parenté, sauts de page au chargement. Le reste est réglé dans les classes Webflow (nav_link, fiche-kit_grid,
   fiche-van_hero_grid, rea-v2_kit, boutique_grille, landing_encart_video…). Posé en en-tête pour éviter tout saut. */
(function () {
  var s = document.createElement('style');
  s.id = 'kapam-recette';
  s.textContent = [
    ".k-evitement{position:fixed;left:16px;top:-80px;z-index:100001;padding:12px 18px;border-radius:8px;background:#0c0a09;color:#fff;font-size:16px;text-decoration:none}",
    ".k-evitement:focus{top:12px;outline:2px solid #fff;outline-offset:-5px}",
    ".nav_link:focus-visible,.nav_search_button:focus-visible,.nav_menu-btn:focus-visible,.faq_toggle:focus-visible,.tabs-component_toggle:focus-visible,.navbar_mobile-open_close:focus-visible,.nav-mobile-prev:focus-visible{outline:2px solid #0c0a09;outline-offset:2px;border-radius:6px}",
    ".main-wrapper [id]{scroll-margin-top:110px}",
    "@media (hover:none) and (min-width:768px){.nav_dropdown:hover:not(.is-open) .nav_dropdown_list{display:none}.nav_dropdown_list{max-height:calc(100dvh - 92px);overflow-y:auto}}",
    "@media (max-width:767px){",
    ".main-wrapper [id]{scroll-margin-top:80px}",
    ".nav_content{visibility:hidden;transition:left .3s,visibility 0s .3s}.nav_content.is-open{visibility:visible;transition:left .3s,visibility 0s}",
    ".nav_content .nav_dropdown_list{visibility:hidden;transition:left .3s,visibility 0s .3s}.nav_content .nav_dropdown_list.is-open{visibility:visible;transition:left .3s,visibility 0s}",
    ".is-landing-offres>.formule_cms-item{flex:0 0 268px}.is-landing-offres>.formule_cms-item>.formule_card{flex:1 1 auto;width:100%}",
    ".heading-style-h2 br{display:none}",
    ".padding-global.is-recherche{padding-top:5.5rem}",
    ".recherche_tag.is-badge{align-self:start;height:auto;min-height:0;padding-top:4px;padding-bottom:4px}",
    ".button-group .button-primary{white-space:nowrap}",
    ".home_hero .button-group{flex-wrap:wrap}.home_hero .button-group .button-primary{padding-left:14px;padding-right:14px}",
    ".fiche-kit_infos .fiche-kit_lien,.fiche-kit_infos .kp-lien-btn{position:relative}.fiche-kit_infos .fiche-kit_lien::after,.fiche-kit_infos .kp-lien-btn::after{content:\"\";position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}",
    "}",
    "@media (min-width:768px){",
    ".is-about-text-wr>.width-58{flex:none;width:min(58rem,75%)}",
    ".faq-page_wr>.width-45{flex:none;width:min(45rem,64%)}",
    ".k-rail-court .rea-v2_rail-item{flex:1 1 auto}.k-rail-court .rea-v2_rail-img{width:100%}",
    "}",
    "@media (min-width:768px) and (max-width:991px){",
    ".nav_devis-btn-wr.is-desktop>a{font-size:14px;padding-left:10px;padding-right:10px}",
    ".rea-v2_autres-liste>.w-dyn-item:nth-child(4){display:block!important}",
    "}",
    "@media (min-width:768px) and (max-width:833px){.btn-devis-nav>div{font-size:0}.nav_devis-btn-wr.is-desktop .btn-devis-nav>div::after{content:\"Devis\";font-size:14px}}",
    "@media (min-width:992px){.landing_encart-bg-gris .width-35{max-width:calc(43.5vw - 1rem)}.landing_encart-bg-gris.is-contained .width-35{max-width:46%}}",
    "@media (max-width:991px){.landing_encart-bg-gris .width-35{width:100%;max-width:none}}",
    "@media (min-width:992px) and (max-width:1199px){.fiche-kit_reassurance,.grid-4cols.is-fiche-van{grid-template-columns:1fr 1fr}}",
    ".formule_card .tag{white-space:normal;max-width:100%}",
    ".contact_segment_item{opacity:1}",
    "@media (min-width:768px){.nav_dropdown.is-open .nav_dropdown_list{display:block;opacity:1;transform:translateY(0)}}",
    "[data-k3f=\"vues\"]{display:none}",
    ".about_hero_img{aspect-ratio:3/2;height:auto}",
    ".section_recherche{min-height:100vh}",
    "html:not(.devis-rempli) .nav_devis-btn-wr.is-desktop #btn-nav-devis-number{display:none}",
    ".contact_segment_item .w-form-label,.contact_segment_item span{opacity:1}",
    "@media (max-width:767px){[data-wf--kam-cta-final--variant=\"3-photo-plein-cadre\"] .ctaf_media{aspect-ratio:auto!important;height:calc((100vw - 40px)*.75)!important}}",
    "@media (max-width:1199px){.fiche-kit_comp_header_prix-wr [data-prix-avant]{display:none}}"
  ].join('\n');
  if (/^\/installation\/?$/.test(location.pathname)) s.textContent += '\nsection>.padding-section-64:has(.ressources_col){padding-top:0}';
  document.head.appendChild(s);
})();
