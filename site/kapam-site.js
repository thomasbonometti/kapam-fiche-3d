/*! Kapam · script unique du site (KapamSite 1.14.4).
   Construit par site/build.py à partir de site/modules/ : ne pas modifier ce fichier à la main.
   En-tête : KapamVideosMobile, KapamMobileRythme, KapamMobileRetours, KapamMobilePagination, KapamAnimations, KapamKitsRail, KapamRecette, KapamBordABord.
   Pied de page : MasquerBlogSansArticle, KapamCtaVideo, KapamPrix, KapamBandeau, KapamDevisUnifie, KapamBandeauDefile, KapamCartesChiffres, KapamSurvols, KapamDevisMobile, KapamAuditMobile, KapamCartesFormule, KapamVoletDevis, KapamVolets, KapamGlisser, KapamLandings, KapamFicheKit, KapamPagesBoutique, KapamVoletVisite, KapamAcces, KapamCorrections. */
(function () {
  if (window.__kapamSite) return;
  var K = window.__kapamSite = { version: '1.14.4', modules: {}, erreurs: [] };
  function lance(nom, fn) {
    try { fn(); K.modules[nom] = true; }
    catch (e) {
      K.modules[nom] = false;
      K.erreurs.push(nom);
      if (window.console) console.error('[KapamSite] ' + nom, e);
    }
  }

  /* ---------- En-tête : tout de suite ---------- */
  lance('KapamVideosMobile', function () {
    /* KapamVideosMobile 1.1.0 (en-tête). Vidéos : bloque le chargement des vidéos de fond (menu sur mobile, configurateur) jusqu'à leur approche. Doit tourner pendant la lecture de la page.
       Ancien script de site Webflow « kapamvideosmobile », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b20f4bba58bdeb14341cc2b%2Fkapamvideosmobile-1.1.0.js
    */
    (()=>{var D=document,mm=matchMedia('(max-width: 991px)').matches,hp=location.pathname==='/',Q=[],N=[],H=null,R=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function bloque(v){if(v.__k)return;var w=v.closest('.nav_dropdown_config_link_bg-video,.home_config_video,.home_hero_video');if(!w)return;var menu=w.matches('.nav_dropdown_config_link_bg-video'),hero=w.matches('.home_hero_video');if(hero&&!hp)return;v.__k=1;v.removeAttribute('autoplay');v.autoplay=false;v.preload='none';[].forEach.call(v.querySelectorAll('source[src]'),function(s){s.dataset.ksrc=s.getAttribute('src');s.removeAttribute('src')});if(hero)H=v;else if(!menu)Q.push(v);else if(!mm)N.push(v)}
    function src(n){if(n.nodeType!==1)return;if(n.tagName==='SOURCE'&&n.parentNode&&n.parentNode.tagName==='VIDEO'){var v=n.parentNode;if(v.__k&&n.hasAttribute('src')){n.dataset.ksrc=n.getAttribute('src');n.removeAttribute('src')}else bloque(v)}else if(n.tagName==='VIDEO')bloque(n);else if(n.querySelectorAll)[].forEach.call(n.querySelectorAll('video'),bloque)}
    var mo=new MutationObserver(function(l){l.forEach(function(r){[].forEach.call(r.addedNodes,src)})});mo.observe(D,{childList:true,subtree:true});
    function joue(v){var p=v.play();p&&p.catch&&p.catch(function(){})}
    function relance(v){[].forEach.call(v.querySelectorAll('source[data-ksrc]'),function(s){s.setAttribute('src',s.dataset.ksrc)});v.load();joue(v)}
    D.addEventListener('DOMContentLoaded',function(){mo.disconnect();
    /* KAP-075 (22/12) : sur ordinateur, la vidéo du méga-menu ne se charge qu'à la première approche de son menu. */
    N.forEach(function(v){var d=v.closest('.nav_dropdown')||v.closest('.nav');if(!d||R)return;var go=function(){d.removeEventListener('pointerenter',go);d.removeEventListener('focusin',go);d.removeEventListener('click',go);relance(v)};d.addEventListener('pointerenter',go);d.addEventListener('focusin',go);d.addEventListener('click',go)});
    if(H){new MutationObserver(function(){if(H.querySelector('source[data-ksrc]:not([src])'))relance(H)}).observe(H,{childList:true});if(!R)addEventListener('load',function(){setTimeout(function(){if(!H.getAttribute('src')&&!H.currentSrc)relance(H)},2500)})}
    if(!Q.length)return;if(!('IntersectionObserver'in window)){Q.forEach(relance);return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);relance(e.target)}})},{rootMargin:'300px 0px'});Q.forEach(function(v){io.observe(v)})})})();
  });
  lance('KapamMobileRythme', function () {
    /* KapamMobileRythme 1.2.0 (en-tête). Mobile : écart de 12 px entre les cartes des carrousels.
       16/12/2026 : le CSS du rythme vertical est passé dans Webflow (embed Global Styles, plan d'harmonisation UI, lot 4).
       Ancien script de site Webflow « kapammobilerythme », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b2148f8b7ea24dd225fab65%2Fkapammobilerythme-1.1.0.js
    */
    (function(){var mq=window.matchMedia('(max-width:767px)'),G=12;function fix(){document.querySelectorAll('.swiper').forEach(function(el){var s=el.swiper;if(!s||el.parentElement.closest('.swiper-slide'))return;if(s.params.slidesPerView===1)return;if(s.__kGap===undefined){s.__kGap=s.params.spaceBetween;s.on('breakpoint',function(){setTimeout(fix,0)});}var v=mq.matches?G:s.__kGap;if(s.params.spaceBetween!==v){s.params.spaceBetween=v;s.update();}});}window.addEventListener('load',function(){setTimeout(fix,60)});if(mq.addEventListener)mq.addEventListener('change',function(){setTimeout(fix,60)});})();
  });
  lance('KapamMobileRetours', function () {
    /* KapamMobileRetours 1.2.0 (en-tête). Mobile : séparateur « · » de la réassurance du CTA final, à masquer en mobile.
       16/12/2026 : le CSS est passé dans Webflow (embed Global Styles, plan d'harmonisation UI, lot 4).
       Ancien script de site Webflow « kapammobileretours », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b214f40a9e059f464e30587%2Fkapammobileretours-1.1.0.js
    */
    (function(){var p=function(){document.querySelectorAll('.ctaf_reassurance').forEach(function(e){if(!e.querySelector('.ctaf_sep'))e.innerHTML=e.innerHTML.replace(' · ','<span class="ctaf_sep"> · </span>')})};document.readyState=='loading'?document.addEventListener('DOMContentLoaded',p):p()})();
  });
  lance('KapamMobilePagination', function () {
    /* KapamMobilePagination 1.4.0 (en-tête). Mobile : pagination des carrousels.
       16/12/2026 : l'échelle typo mobile est passée dans Webflow (embed Global Styles, plan d'harmonisation UI, lot 4).
       Ancien script de site Webflow « kapammobilepagination », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b215d796ff4f00ca2c73465%2Fkapammobilepagination-1.3.0.js
    */
    (function(){document.head.insertAdjacentHTML('beforeend','<style id="kmp">@media (max-width:767px){.swiper-mobile-element-wr .swiper-pagination{gap:0!important;height:2px!important;background:#e7e5e4!important;border-radius:2px}.swiper-mobile-element-wr .swiper-pagination-bullet{height:2px!important;margin:0!important;background:0 0!important;border-radius:2px!important}.swiper-mobile-element-wr .swiper-pagination-bullet-active{background:#0c0a09!important}.swiper-mobile-btn-wr{width:auto!important;gap:0!important}.swiper-mobile-element-wr :is(.swiper-button-prev,.swiper-button-next){border:0!important;background:0 0!important;width:40px!important;height:40px!important}.swiper-mobile-element-wr [class*=swiper-button] img{width:18px!important;height:18px!important}.swiper-mobile-element-wr .swiper-button-disabled{opacity:.3!important}}</style>')})();
  });
  lance('KapamAnimations', function () {
    /* KapamAnimations 0.10.9 (en-tête). 0.10.9 (17/12) : galerie photos des fiches kit (mosaïque) : les photos apparaissent une à une, avec un léger décalage, comme les autres cartes. 0.10.8 (17/12) : apparition robuste au défilement (filets : bas de page atteint, arrêt du défilement, 2,5 s après le chargement) pour que le texte du CTA final ne reste jamais à l'opacité 0 ; respecte « réduire les animations » (le module n'anime pas alors). 0.10.7 (17/12) : « Élément retiré de votre devis. Annuler » flottant en bas à droite (bas, gauche et droite sur mobile), même cadre et même apparition que le toast d'ajout. Animations et survols du site : morphing des volets et du menu
       mobile depuis le coin supérieur droit, défilement lisse (Lenis), apparitions des titres et des
       sections, CTA « Comment obtenir un devis » qui se déplie, survols validés par Thomas le 16/12/2026
       (boutons et liens : texte qui roule ; cartes van : flèche ronde en bas à droite, sans « Voir le van » ;
       cartes réalisation : pastille depuis le coin et photo recadrée ; accordéons : icône et aperçu).
       Intégré au script unique le 16/12/2026 (demande de Thomas, 11 h 23). Développé d'abord sur la branche
       animations-lot-1 (animations/kapam-animations.js, testé par favori) : ce module est désormais la source.
       Lancé tout de suite en en-tête : ses écoutes passent avant celles du script du devis, et l'intro de
       l'accueil masque le hero avant l'affichage. Le reste démarre à DOMContentLoaded (GSAP et
       ScrollTrigger sont chargés en fin de page, SplitText est chargé par le module).
       0.9.8 (fiche réalisation, demande de Thomas, 16/12, 13 h 30) : entrée du titre et de la fiche,
       couverture dépliée depuis son coin supérieur droit puis en parallaxe, citation ligne par ligne,
       photos du rail révélées, bloc kit et autres réalisations en cascade ; cartes « Autres
       réalisations » avec la flèche ronde des cartes van ; CTA final « Grand titre et pellicule » :
       la photo du centre se déplie, les autres glissent depuis le centre, puis parallaxe.
       0.9.9 (bug signalé par Thomas, 16/12, 13 h 42) : cartes réalisation, au survol, la pastille et
       l'étiquette du modèle suivent la photo recadrée et restent à 12 px de son bord.
       0.10.0 (choix F2 de Thomas, 16/12, 14 h 32, planche « Kapam · survol des cartes formule ») :
       cartes formule, au survol, le fond fonce, la photo se recadre dans la carte (8 px, rayon 8 px),
       l'étiquette la suit, et le bouton contour se remplit de noir depuis son coin pendant que son
       libellé roule. Le titre ne se souligne plus.
       0.10.5 (Pastel 265, lot 4, 16/12, 22 h) : même effet sur le hero de /kit-amenagement-fourgon (hero type 2, photo ordinateur ; /kit-amenagement-van garde son hero animé par 259).
       0.10.4 (Pastel 265, lot 4, 16/12) : le hero de /kit-amenagement-trafic se détache au défilement comme celui de
       l'accueil (ordinateur seulement : réduit à 94 %, bords arrondis, photo en parallaxe).
       0.10.3 (retour de Thomas, 16/12, 15 h 22) : sélecteur des housses des fiches kit, la pastille de la
       matière choisie n'a plus d'anneau ni d'agrandissement (double trait avec le contour de la puce).
       0.10.2 (retour de Thomas, 16/12, 15 h 25) : « Comment fonctionne le devis Kapam ? » monte du bas de Mon devis
       sur un fond assombri, et redescend à la fermeture (croix ou clic sur le fond).
       0.10.1 (retour de Thomas, 16/12, 14 h 42 : pas de passage du vide au plein) : le bouton contour
       passe en fond blanc, en fondu, au lieu de se remplir de noir (choix « Fond blanc », 14 h 45). */
    /*!
     * Kapam · animations du site · v0.10.5 (16/12/2026)
     *
     * Idées de la liste « 50 idées d'animations UI/UX » (tâche Notion du 15/12) :
     *   Socle ........ 1 courbe et 3 durées · 2 « réduire les animations » · 3 une seule fois
     *   En-tête ...... 4 en-tête qui se rétracte · 5 méga-menus · 6 lien actif souligné
     *                  7 bascule « Mon devis » et compteur · 8 menu mobile · 9 panneau de recherche
     *   Héros ........ 10 titre de l'accueil · 11 sortie du hero · 12 logos qui défilent
     *                  13 zoom lent des photos de hero · 14 ancres et section repérée
     *   Au scroll .... 15 titres (avec le texte et le bouton de leur en-tête, puis les cartes)
     *                  16 cartes · 17 images · 19 citation · 20 étapes (21 icônes retiré le 16/12)
     *   Accordéons ... 30 FAQ « + » en « × » · 31 une seule question ouverte · 32 image des
     *                  accordéons · 33 trait qui glisse
     *   Mon devis .... 34 volet · 35 bouton « Ajouté » · 36 toast · 38 ligne et sous-total
     *                  39 retrait et « Annuler » · 40 montage atelier · 41 envoi · 42 1er ajout
     *   Fiche kit .... 43 quart de tour · 44 finitions et prix · 45 pastilles de tissu
     *   Configurateur  47 glissement entre étapes · 48 total qui roule (sans agrandissement)
     *   Morphing       volets de devis et menu mobile depuis le coin supérieur droit (16/12)
     *   Accueil        parallaxe de la vidéo du hero ; bloc CTA « Comment obtenir un devis »
     *                  qui se déplie depuis le coin supérieur droit, photo en parallaxe (16/12)
     *   Cartes         carte van (V2) : flèche ronde à la place de « Voir le van », carte entière
     *                  cliquable, photo recadrée au survol ; cartes réalisation : photo recadrée
     *                  et pastille dépliée depuis le coin (16/12)
     *   Survols        choix du 16/12 dans la planche : boutons et liens soulignés, le libellé
     *                  roule (B2, L4 ; pas les boutons à icône) ; accordéons, l'icône réagit et
     *                  l'aperçu de la réponse apparaît (A2, A4) ; menu : le trait repart à droite
     *   56             défilement lissé Lenis 1.3.30 (souris et pavé tactile, pas au doigt, pas sur le configurateur)
     *
     * L'idée 18 (compteurs) est faite par le script de site KapamCartesChiffres :
     * ce script ne touche jamais à .home_chiffre_title.
     *
     * Garde-fous :
     *   - ce qui est déjà à l'écran au chargement n'est jamais caché, ni un élément non affiché ;
     *   - ?anim=0 coupe tout pour la session (?anim=1 le remet) ; rien quand le navigateur
     *     est piloté (captures d'audit) ; data-anim="off" exclut un élément ;
     *   - « réduire les animations » : plus de mouvement, seules les fonctions utiles restent
     *     (une seule question ouverte, « Annuler », retour du bouton d'ajout) ;
     *   - aucun code des autres scripts n'est modifié : on écoute leurs changements.
     *
     * Intégration : enregistrer le script en tête de page (head) pour que l'intro du hero
     * ne clignote pas ; cocher SplitText dans les réglages GSAP du site.
     */
    (function () {
      'use strict';

      var VERSION = '0.10.9';

      var CFG = {
        titles: '.heading-style-h2, .ctaf_titre, .rea-v2_kit-nom, .rea-v2_autres-titre',
        // Liens soulignés en permanence, dont le trait s'épaississait au survol
        soulignes: '[data-wf--button-primary--variant="lien-texte"], .button-primary.w-variant-cc65e007-c794-1e70-2f20-24f0925ef4b8, a.contact_infos_item, .w-richtext a, .boutique_intro_lien, .boutique_h2-36_link, .boutique_savoir_lien, .fiche-kit_comp_header_link, .footer_newsletter-mention-lien, .footer_atelier-link.is-itineraire',
        // Boutons dont le libellé roule au survol (pas ceux qui portent une icône)
        roulants: '.button-primary:not([data-wf--button-primary--variant="lien-texte"]):not(.w-variant-cc65e007-c794-1e70-2f20-24f0925ef4b8), .offres_ancre, .btn-devis-nav',
        cards: [
          '.formule_card', '.home_rea_item', '.swiper-slide.is-argument', '.swiper-slide.is-vente-van',
          '.fiche-kit_autre-kit_item', '.formule-etapes_carte', '.formule-cible_carte', '.formule-rea_item',
          '.offres_grid > .w-dyn-item', '.boutique_gammes_item', '.boutique_savoir_bloc',
          '.fiche-kit_reassurance_item', '.fiche-kit_argument-item', '.landing_vente-van_exemple_item',
          '.fiche-kit_devis_item', '.rea-v2_autres-liste > .w-dyn-item', '.rea-v2_choix',
          '.fiche-kit_mosaique_liste > .w-dyn-item'
        ].join(', '),
        exclude: [
          'nav', 'footer', '.w-nav', '.footer', '.header-wr',
          '[class*="mega"]', '[class*="modal"]', '[class*="drawer"]', '[class*="sidecart"]',
          '.boutique_grille', '.fiche-kit_visuel', '.k3f-hote', '[data-anim="off"]'
        ].join(', '),
        ease: 'power4.out',            // = cubic-bezier(.22, 1, .36, 1) côté CSS
        slow: 0.8, base: 0.3, fast: 0.15,
        stagger: 0.1, staggerMax: 0.4,
        distance: { desktop: 24, mobile: 16 },
        triggerAt: 0.85,
        encre: '#0c0a09',
        vert: 'rgba(148, 197, 95, .55)'
      };

      /* ---------- interrupteurs ---------- */

      var off = false;
      try {
        var qs = new URLSearchParams(location.search);
        if (qs.get('anim') === '0') sessionStorage.setItem('kapamAnim', '0');
        if (qs.get('anim') === '1') sessionStorage.removeItem('kapamAnim');
        off = sessionStorage.getItem('kapamAnim') === '0';
      } catch (e) { /* stockage indisponible */ }
      if (navigator.webdriver) off = true;

      if (window.KapamAnim) return;   // déjà chargé (KapamSite, ou ancien favori de test)
      var api = window.KapamAnim = { version: VERSION, enabled: !off, revealAll: function () {} };
      if (off) return;

      // SplitText (titres ligne par ligne) : chargé ici, depuis le même dossier GSAP que Webflow,
      // pour ne dépendre d'aucune case à cocher dans les réglages du site.
      var SPLIT = 'https://cdn.prod.website-files.com/gsap/3.15.0/SplitText.min.js';
      if (!window.SplitText && !/^\/configurateur/.test(location.pathname)) {
        try {
          var st = document.createElement('script');
          st.src = SPLIT; st.async = true; st.crossOrigin = 'anonymous';
          (document.head || document.documentElement).appendChild(st);
        } catch (e) {}
      }

      var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      var isConfig = /^\/configurateur/.test(location.pathname);
      var isHome = location.pathname === '/' || location.pathname === '';
      var html = document.documentElement;

      // Intro du hero : si le script tourne avant l'affichage (en tête de page), on cache
      // le texte du hero jusqu'à l'animation. Secours CSS : tout réapparaît à 1,6 s.
      if (isHome && !reduce && document.readyState === 'loading') html.classList.add('k-intro');

      // Hero des landings, de À propos et titre de la boutique (231, 259, 276) : même entrée que
      // l'accueil, titre ligne par ligne puis le reste en cascade. Caché dès le premier affichage,
      // secours CSS à 1,8 s.
      var HX = null;
      (function () {
        var p = location.pathname.replace(/\/+$/, '');
        if (/^\/a-propos$/.test(p)) HX = { css: '.is-about_hero', cont: '.is-about_hero' };
        else if (/^\/kit-amenagement-(van|fourgon|trafic)$/.test(p)) HX = { css: '.container-medium.is-landing-hero,.container-medium.is-landing-hero-type-2', cont: '.container-medium.is-landing-hero, .container-medium.is-landing-hero-type-2' };
        else if (p === '/boutique/notre-boutique') HX = { css: '.boutique_h2-36,.boutique_h2-36_link', cont: null, directs: '.boutique_h2-36, .boutique_h2-36_link' };
        if (HX && !reduce && !isConfig && document.readyState === 'loading') html.classList.add('k-hx');
      })();

      // Galerie du hero des pages formules (choix 3 de Thomas, 16/12, 12 h 18) : photos cachées
      // dès le premier affichage, puis entrée unique (voir heroFormule). Secours CSS à 2,4 s.
      var hfDepart = 0;
      // innerWidth en plus de matchMedia : pendant la lecture de l'en-tête, certains navigateurs
      // n'évaluent pas encore les media queries. Le CSS reste borné à 768 px et plus, et
      // heroFormule revérifie la largeur une fois la page lue.
      if (!reduce && !isConfig && document.readyState === 'loading' &&
          ((window.innerWidth || 0) >= 768 || (window.matchMedia && matchMedia('(min-width: 768px)').matches))) {
        html.classList.add('k-hf');
        hfDepart = (window.performance && performance.now()) || 0;
      }

      // Fiche réalisation (0.9.8) : titre, fiche et photo de couverture cachés dès le premier
      // affichage, puis entrée unique (voir ficheRea). Secours CSS : texte à 1,6 s, photo à 2,4 s.
      var isRea = /^\/realisations\/[^/]+\/?$/.test(location.pathname);
      if (isRea && !reduce && document.readyState === 'loading') html.classList.add('k-rea');

      /* ---------- CSS ---------- */

      var css = [
        ':root{--k-ease:cubic-bezier(.22,1,.36,1);--k-fast:150ms;--k-base:300ms;--k-slow:800ms;--k-encre:' + CFG.encre + '}',
        '@media (prefers-reduced-motion:reduce){:root{--k-fast:0ms;--k-base:0ms;--k-slow:0ms}}',
        '@keyframes kFondu{from{opacity:0}}',
        '@keyframes kMonte{from{opacity:0;transform:translateY(8px)}}',
        '@keyframes kDescend{from{opacity:0;transform:translateY(-8px)}}',
        '@keyframes kPop{40%{transform:scale(1.3)}}',
        '@keyframes kSecours{to{visibility:visible}}',
        /* 314 : la feuille du logo se redresse à peine au survol (SVG en ligne, ordinateur seulement) */
        '@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){' +
          '.nav_logo_embed svg path[fill="#94C55F"]{transform-box:fill-box;transform-origin:20% 100%;transition:transform 600ms cubic-bezier(.34,1.56,.64,1)}' +
          '.nav_brand:hover .nav_logo_embed svg path[fill="#94C55F"],.nav_brand:focus-visible .nav_logo_embed svg path[fill="#94C55F"]{transform:rotate(-12deg) translateY(-1px)}}',
        HX ? 'html.k-hx ' + HX.css.split(',').join(',html.k-hx ') + '{visibility:hidden;animation:kSecours 0s 1.8s forwards}' : '',
        /* Hero des pages formules : la photo du centre part repliée dans son coin supérieur droit,
           les deux voisines sont invisibles ; tout réapparaît seul à 2,4 s si le script ne passe pas. */
        '@keyframes kHfSecours{to{clip-path:none;opacity:1}}',
        '@media (min-width:768px){' +
          'html.k-hf .formule-hero_galerie_item.is-central{clip-path:inset(0% 0% 100% 100% round 16px);animation:kHfSecours 0s 2.4s forwards}' +
          'html.k-hf .formule-hero_galerie_item:not(.is-central){opacity:0;animation:kHfSecours 0s 2.4s forwards}' +
          'html.k-hf .formule-hero_contenu{opacity:0;animation:kHfSecours 0s 2.4s forwards}}',
        /* Fiche réalisation : même secours que l'accueil (texte) et les pages formules (photo) */
        'html.k-rea .rea-v2_titre>*,html.k-rea .rea-v2_hero-bas>*{visibility:hidden;animation:kSecours 0s 1.6s forwards}',
        'html.k-rea .rea-v2_couverture-cadre{clip-path:inset(0% 0% 100% 100% round 16px);animation:kHfSecours 0s 2.4s forwards}',
        /* Cartes « Autres réalisations » : flèche ronde des cartes van, en bas à droite du texte */
        '.k-autre .rea-v2_autre-texte{position:relative;min-height:44px;justify-content:center;padding-right:56px}',
        '.k-autre .rea-v2_autre-texte>.k-fl{position:absolute;right:0;top:50%;margin-top:-22px}',
        'a.k-autre:focus-visible{outline:none}a.k-autre:focus-visible .k-fl{outline:2px solid #0c0a09;outline-offset:3px}',
        '@media (hover:hover) and (pointer:fine){' +
          'a.k-autre{transition:background-color 700ms var(--k-ease)}' +
          'a.k-autre:hover{background-color:#edece6}' +
          '.k-autre .rea-v2_autre-cadre{transition:transform 700ms cubic-bezier(.32,.72,0,1),border-radius 700ms cubic-bezier(.32,.72,0,1)}' +
          '.k-autre:hover .rea-v2_autre-cadre{transform:scale(.965);border-radius:12px}' +
          'html .k-autre .rea-v2_autre-img{transition:transform 1.1s var(--k-ease)}' +
          'html .k-autre:hover .rea-v2_autre-img{transform:scale(1.08)}' +
          '.k-autre:hover .k-fl{color:#fff}.k-autre:hover .k-fl-fond{opacity:1}}',
        'a.k-autre:focus-visible .k-fl{color:#fff}a.k-autre:focus-visible .k-fl-fond{opacity:1}',

        /* 1 : survols et ouvertures existants, une seule courbe */
        '.button-primary,.nav_link,.footer_nav-link,.footer_social-link,.w-input,.w-select{transition-duration:var(--k-fast)!important;transition-timing-function:var(--k-ease)!important}',
        '.faq_dropdown,.faq_list,.nav_dropdown_text-link_caret,.tabs-component_chevron,.home_rea_img-thumb,.tabs-component_list{transition-duration:var(--k-base)!important;transition-timing-function:var(--k-ease)!important}',
        '.formule_card_img,.slider-vente-van-model_img,.fiche-kit_slider-img{transition-duration:var(--k-slow)!important;transition-timing-function:var(--k-ease)!important}',

        /* 10 : intro du hero (cachée seulement si le script est en tête de page) */
        'html.k-intro .home_hero h1,html.k-intro .home_hero .text-size-16,html.k-intro .home_hero .button-group,html.k-intro .home_hero .is-home-hero-star{visibility:hidden;animation:kSecours 0s 1.6s forwards}',

        /* 4 : en-tête qui se rétracte (ordinateur et tablette ; le mobile a déjà son bandeau qui se replie) */
        '@media (min-width:768px){.header-wr{transition:transform var(--k-base) var(--k-ease)}html.k-entete-replie .header-wr{transform:translateY(calc(-1 * var(--k-bandeau,32px)))}html.k-entete-cache .header-wr{transform:translateY(-100%)}}',

        /* 5 : méga-menus, colonnes en léger décalé, 150 ms avant fermeture */
        '@media (min-width:992px){.nav_dropdown_list{transition-delay:150ms}.nav_dropdown:hover .nav_dropdown_list{transition-delay:0s}' +
          '.nav_dropdown:hover .nav_dropdown_list_container>*{animation:kMonte var(--k-base) var(--k-ease) both}' +
          '.nav_dropdown:hover .nav_dropdown_list_container>*:nth-child(2){animation-delay:40ms}' +
          '.nav_dropdown:hover .nav_dropdown_list_container>*:nth-child(3){animation-delay:80ms}' +
          '.nav_dropdown:hover .nav_dropdown_list_container>*:nth-child(4){animation-delay:120ms}}',

        /* 6 : lien du menu souligné au survol, et sur la page en cours */
        '@media (min-width:992px){a.nav_link,.nav_link.is-dropdown-toggle>div:first-child{position:relative}' +
          'a.nav_link::after,.nav_link.is-dropdown-toggle>div:first-child::after{content:"";position:absolute;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform 420ms var(--k-ease);pointer-events:none}' +
          'a.nav_link::after{left:8px;right:8px;bottom:6px}' +
          '.nav_link.is-dropdown-toggle>div:first-child::after{left:0;right:0;bottom:-2px}' +
          'a.nav_link:hover::after,a.nav_link.w--current::after,.nav_dropdown:hover .nav_link.is-dropdown-toggle>div:first-child::after,.nav_link.k-actif>div:first-child::after{transform:scaleX(1);transform-origin:left}}',

        /* Liens soulignés : le soulignement est redessiné en fond, pour rester fixe pendant que
           le texte roule (et ne plus s'épaissir au survol). */
        '.k-soul-hote{text-decoration:none!important}',
        '.k-soul{text-decoration:none!important;background-image:linear-gradient(currentColor,currentColor);background-repeat:no-repeat;background-size:100% var(--k-se,1px);background-position:0 calc(100% - var(--k-sb,0px));-webkit-box-decoration-break:clone;box-decoration-break:clone}',
        /* Texte qui roule (choix B2 et L4 du 16/12) : le libellé monte, une copie arrive par le bas.
           La copie est l'ombre du texte, décalée d'une hauteur de boîte, découpée par la boîte. */
        '.k-rl{clip-path:inset(0)}',
        '.k-rl-in{transition:transform 700ms var(--k-ease)}',
        '.k-rl .k-rl-in{text-shadow:0 var(--k-rh,1.5em) currentColor}',
        '.k-rl-h .k-rl-in{transform:translateY(calc(-1 * var(--k-rh,1.5em)))}',
        '.k-soul.k-rl .k-rl-in{transition-delay:90ms}',
        '.k-roule-txt{display:inline-block}',
        '.button-primary.k-plein.k-rl-h{background-color:#211d1a!important}',
        /* Carte van (choix V2 du 16/12) : « Voir le van » devient une flèche ronde en bas à droite,
           toute la carte mène à la fiche ; au survol, la photo se recadre et la flèche se remplit.
           0.9.4 (demande de Thomas, 16/12, 12 h) : flèche plus rapide, remplissage 300 ms (au lieu de
           700), couleur 200 ms (450), diagonale de la flèche 360 ms sans délai (600 ms après 80 ms). */
        '.swiper-slide.is-vente-van .slider-vente-van_prix-wr a[href]:not(.k-fleche){visibility:hidden;animation:kSecours 0s 2s forwards}',
        '.k-sr{position:absolute!important;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}',
        'a.k-fleche{display:inline-flex;flex:none;width:44px;height:44px;padding:0;background:none!important;text-decoration:none!important;border:0!important}',
        '.k-fl{position:relative;isolation:isolate;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#fff;color:#0c0a09;overflow:hidden;transition:color 200ms var(--k-ease)}',
        '.k-fl-fond{position:absolute;inset:0;z-index:-1;background:#0c0a09;opacity:0;transition:opacity 250ms var(--k-ease)}',
        '.k-fl svg{width:18px;height:18px}',
        'a.k-fleche:focus-visible{outline:none}a.k-fleche:focus-visible .k-fl{outline:2px solid #0c0a09;outline-offset:3px}',
        '.k-van .slider-vente-van_text-wr{cursor:pointer}',
        '.k-chv{position:absolute;z-index:5;top:50%;width:34px;height:34px;margin-top:-17px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.92);color:#0c0a09;display:none;place-items:center;cursor:pointer;opacity:0;transition:opacity 450ms var(--k-ease),transform 450ms var(--k-ease)}',
        '.k-chv svg{width:16px;height:16px}.k-chv.k-p{left:10px;transform:translateX(-6px)}.k-chv.k-n{right:10px;transform:translateX(6px)}.k-chv[disabled]{visibility:hidden}',
        '.k-pastille{position:absolute;z-index:3;top:12px;right:12px;width:52px;height:52px;border-radius:50%;background:#0c0a09;color:#fff;display:grid;place-items:center;pointer-events:none;clip-path:circle(0% at 100% 0%);transition:clip-path 700ms cubic-bezier(.32,.72,0,1),transform 700ms cubic-bezier(.32,.72,0,1)}',
        '.k-pastille svg{width:20px;height:20px;opacity:0;transform:translate(-6px,6px);transition:opacity 450ms,transform 700ms var(--k-ease)}',
        '.k-rea{position:relative}.k-rea .home_rea_img-thumb{clip-path:inset(0% round 16px);transition:transform 1.1s var(--k-ease),clip-path 700ms cubic-bezier(.32,.72,0,1),filter 700ms var(--k-ease)!important}',
        /* 0.9.9 : au survol, la photo recadrée rentre de 1,7 % par côté (--k-rx, --k-ry posés par cartesRea) ;
           la pastille et l'étiquette du modèle la suivent pour rester à 12 px du bord. Sélecteurs en a.k-rea :
           html.k-rea sert aussi à l'entrée de la fiche réalisation. */
        'a.k-rea .tag.is-home-rea{transition:transform 700ms cubic-bezier(.32,.72,0,1)}',
        '@keyframes kFlDiag{0%{transform:none;opacity:1}40%{transform:translate(9px,-9px);opacity:0}41%{transform:translate(-9px,9px);opacity:0}100%{transform:none;opacity:1}}',
        '@media (hover:hover) and (pointer:fine){' +
          '.k-chv{display:grid}' +
          '.swiper.is-vente-van-gallerie:hover .k-chv{opacity:1;transform:none}' +
          '.swiper-slide.is-vente-van.k-van{transition:background-color 700ms var(--k-ease)}' +
          '.swiper-slide.is-vente-van.k-van:hover{background-color:#dbd8cd}' +
          '.k-van .swiper.is-vente-van-gallerie{transition:transform 700ms cubic-bezier(.32,.72,0,1),border-radius 700ms cubic-bezier(.32,.72,0,1)}' +
          '.k-van:hover .swiper.is-vente-van-gallerie{transform:scale(.965);border-radius:20px}' +
          'html .swiper-slide.is-vente-van.k-van .slider-vente-van-model_img{transition:transform 1.1s var(--k-ease)}' +
          'html .swiper-slide.is-vente-van.k-van:hover .slider-vente-van-model_img{transform:scale(1.08)}' +
          '.k-van:hover .k-fl,a.k-fleche:focus-visible .k-fl{color:#fff}' +
          '.k-van:hover .k-fl-fond,a.k-fleche:focus-visible .k-fl-fond{opacity:1}' +
          'html .k-rea:hover .home_rea_img-thumb{opacity:1;transform:scale(1.08);clip-path:inset(5.3% round 18.5px);filter:brightness(.92)}' +
          'html .k-rea:hover .home_rea_title{text-decoration:none!important}' +
          '.k-rea:hover .k-pastille{clip-path:circle(75% at 50% 50%)}' +
          'a.k-rea:hover .k-pastille{transform:translate(calc(var(--k-rx,0px)*-1),var(--k-ry,0px))}' +
          'a.k-rea:hover .tag.is-home-rea{transform:translate(var(--k-rx,0px),var(--k-ry,0px))}' +
          '.k-rea:hover .k-pastille svg{opacity:1;transform:none;transition-delay:120ms}}',
        /* Cartes formule (choix F2 du 16/12, 14 h 32 ; bouton « Fond blanc », 14 h 45) : fond qui fonce,
           photo recadrée dans la carte, étiquette qui suit la photo, bouton contour qui passe en fond
           blanc en fondu et libellé qui roule. Même état quand un élément de la carte a le focus clavier. */
        '@media (hover:hover) and (pointer:fine){' +
          '.formule_card.k-cf{transition:background-color 700ms var(--k-ease)}' +
          '.formule_card.k-cf .formule_card_image{clip-path:inset(0px round 0px);transition:clip-path 700ms cubic-bezier(.32,.72,0,1)}' +
          '.formule_card.k-cf .formule_card_image .tag{transition:transform 700ms cubic-bezier(.32,.72,0,1)}' +
          '.formule_card.k-cf a.k-cf-btn{transition-property:background-color,border-color!important;transition-duration:450ms!important;transition-timing-function:var(--k-ease)!important}' +
          ['.formule_card.k-cf:hover', '.formule_card.k-cf:has(:focus-visible)'].map(function (h) {
            return h + '{background-color:#dbd8cd}' +
              h + ' .formule_card_image{clip-path:inset(8px round 8px)}' +
              'html ' + h + ' .formule_card_img{transform:scale(1.08)}' +
              h + ' .formule_card_image .tag{transform:translate(8px,8px)}' +
              'html ' + h + ' .formule_card_title{text-decoration:none!important}' +
              h + ' a.k-cf-btn{background-color:#fff!important;border-color:#fff!important}';
          }).join('') + '}',
        /* Accordéons (choix A2 et A4 du 16/12), à la souris seulement */
        '.k-apercu{contain:inline-size;box-sizing:border-box;max-width:100%;min-width:0;margin:0;overflow:hidden;max-height:0;opacity:0;white-space:nowrap;text-overflow:ellipsis;color:#8d7f69;font-size:15px;line-height:1.5;pointer-events:none;transition:max-height 450ms var(--k-ease),opacity 450ms var(--k-ease),margin 450ms var(--k-ease)}',
        '@media (hover:hover) and (pointer:fine){' +
          '.faq_icon-wr{transition:border-radius 700ms cubic-bezier(.32,.72,0,1),transform 700ms cubic-bezier(.32,.72,0,1)}' +
          '.faq_dropdown:hover .faq_icon-wr{border-radius:50%;transform:rotate(90deg)}' +
          '.tabs-component_icon-wr{transition:background-color 450ms var(--k-ease),border-radius 700ms cubic-bezier(.32,.72,0,1)}' +
          '.tabs-component_icon{transition:filter 450ms var(--k-ease)}' +
          '.tabs-component_chevron{transition:transform 700ms var(--k-ease)}' +
          '.tabs-component_dropdown:hover:not(.is-open) .tabs-component_chevron{transform:translateY(3px)}' +
          '.tabs-component_toggle:hover .tabs-component_toggle-title{text-decoration:none!important}' +
          '.faq_dropdown:hover:not(.is-open) .k-apercu,.tabs-component_dropdown:hover:not(.is-open) .k-apercu{max-height:1.6em;opacity:1;margin-top:6px}}',

        /* 7 : bascule « Demander un devis » / « Mon devis » et compteur */
        '.devis-btn-number{display:inline-block}',
        '.k-pop{animation:kPop 420ms var(--k-ease)}',
        '.k-bascule>a{animation:kFondu var(--k-base) var(--k-ease)}',

        /* 8 : menu mobile, liens en cascade */
        // Morphing : le panneau grandit depuis le coin supérieur droit (JS), puis chaque lien monte dans son masque.
        '@keyframes kMasque{from{transform:translateY(100%);clip-path:inset(0 0 100% 0)}to{transform:none;clip-path:inset(0)}}',
        '.nav_content.k-menu-morph,.nav_content.k-menu-sort{transition:none !important;left:0 !important}',
        // Tout le contenu (logo, croix, liens, bouton du bas) attend que le panneau soit presque ouvert.
        '@keyframes kApparait{from{opacity:0}}',
        '.nav_content.k-menu-morph>*{animation:kApparait 220ms linear 350ms backwards}',
        '.nav_content.k-menu-morph .is-nav-links>:not(.navbar_mobile-open),.nav_content.k-menu-morph .nav_mobile-contact{animation:kMasque 600ms cubic-bezier(.16,1,.3,1) backwards;animation-delay:calc(350ms + var(--k-i,0) * 45ms)}',

        /* 9 : panneau de recherche */
        '.recherche-panneau_boite{animation:kDescend var(--k-base) var(--k-ease)}',
        '.recherche-panneau_fond{animation:kFondu var(--k-base) var(--k-ease)}',

        /* 11 : la vidéo du hero se détache au scroll (ordinateur) */
        // overflow: clip et pas hidden : hidden bloque la marge de la vidéo qui place le hero (44 px).
        '@media (min-width:992px){.home_hero .home_hero_video-wrapper{overflow:clip;transform-origin:50% 0;will-change:transform}}',

        /* 12 : logos qui défilent (ordinateur ; le mobile défile déjà) */
        '@keyframes kDefile{to{transform:translateX(-100%)}}',
        '@media (min-width:768px){.logo-marquee{display:flex;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);cursor:pointer}' +
          '.logo-marquee>.logo-baner_collec{flex:0 0 auto;min-width:100%;box-sizing:border-box;padding-right:3rem;animation:kDefile 45s linear infinite}' +
          '.logo-marquee>.logo-baner_collec.is-hide-desktop{display:block!important}' +
          '.logo-marquee:hover>.logo-baner_collec,.logo-marquee:focus-within>.logo-baner_collec{animation-play-state:paused}}',
        '@media (prefers-reduced-motion:reduce){.logo-marquee>.logo-baner_collec{animation:none!important}.logo-marquee>.logo-baner_collec.is-hide-desktop{display:none!important}}',

        /* 13 : zoom lent des photos de hero */
        '@keyframes kBurns{from{transform:scale(1.06)}to{transform:none}}',
        '.k-burns{animation:kBurns 14s var(--k-ease) both}',

        /* 14 : section repérée après un clic sur une ancre */
        '@keyframes kRepere{0%{text-decoration-color:rgba(148,197,95,0)}20%,65%{text-decoration-color:' + CFG.vert + '}100%{text-decoration-color:rgba(148,197,95,0)}}',
        '.k-repere{text-decoration-line:underline;text-decoration-thickness:.32em;text-underline-offset:-.2em;text-decoration-skip-ink:none;animation:kRepere 1.8s var(--k-ease) forwards}',

        /* 20 : étapes, le trait se remplit au scroll */
        '.k-etape{position:relative}',
        '.k-etape::before{content:"";position:absolute;left:0;right:0;top:-2px;height:2px;background:var(--k-encre);transform:scaleX(var(--k-fill,0));transform-origin:left;pointer-events:none}',
        // 317 : sur mobile (jusqu'à 767 px) les étapes sont empilées avec un trait vertical à gauche ; c'est lui qui se remplit,
        // à la place des barres horizontales de la version ordinateur.
        '@media (max-width:767px){.k-etape::before{left:-1px;right:auto;top:0;bottom:0;width:2px;height:auto;transform:scaleY(var(--k-fill,0));transform-origin:top}}',

        /* 30 : FAQ, le « + » devient « × », la réponse arrive juste après l'ouverture */
        '.faq_icon_bar-vert,.faq_icon_bar-horiz{transition:transform var(--k-base) var(--k-ease),opacity var(--k-base) var(--k-ease)!important}',
        '.faq_dropdown.is-open .faq_icon_bar-vert{opacity:1!important;transform:rotate(45deg)}',
        '.faq_dropdown.is-open .faq_icon_bar-horiz{transform:rotate(45deg)}',
        '.faq_dropdown .faq_list>*,.tabs-component_dropdown .tabs-component_list>*{transition:opacity var(--k-base) var(--k-ease) 80ms}',
        '.faq_dropdown:not(.is-open) .faq_list>*,.tabs-component_dropdown:not(.is-open) .tabs-component_list>*{opacity:0;transition-delay:0s}',

        /* 33 : trait qui glisse sur l'élément ouvert des accordéons à image */
        '.k-trait-hote{position:relative}',
        '.k-trait{position:absolute;left:-16px;width:2px;background:var(--k-encre);border-radius:2px;opacity:0;transition:top var(--k-base) var(--k-ease),height var(--k-base) var(--k-ease),opacity var(--k-base) var(--k-ease);pointer-events:none}',
        '@media (max-width:767px){.k-trait{left:-10px}}',

        /* 34 : volets « Mon devis » et demande de devis, depuis la droite */
        // Le glissement ne sert que si le volet n'a pas de bouton de départ (sinon : morphing, voir plus bas).
        '@keyframes kVolet{from{transform:translateX(100%)}}',
        '.modal_van-compatible:not(.k-morph) .modal-compat_carte.is-devis{animation:kVolet 380ms var(--k-ease)}',
        '.modal_van-compatible:not(.k-morph):has(.modal-compat_carte.is-devis) .modal-compat_overlay{animation:kFondu var(--k-base) var(--k-ease)}',
        /* 34 bis : morphing, le volet grandit depuis le coin supérieur droit */
        '.k-morphe{position:absolute;inset:0;pointer-events:none;will-change:clip-path}',
        // Le site bloque le défilement à l'ouverture des volets : la barre de défilement disparaissait
        // et toute la page se décalait de sa largeur. La place de la barre reste réservée.
        // Gouttière de la barre de défilement réservée seulement pendant que le site bloque le
        // défilement (volets, menu) : sinon la page glisse de 15 px ; le reste du temps, rien ne
        // change (une gouttière permanente rétrécissait les largeurs en vw).
        'html.k-gouttiere{scrollbar-gutter:stable}',
        /* 56 : feuille de style de Lenis 1.3.30 */
        'html.lenis,html.lenis body{height:auto}',
        '.lenis:not(.lenis-autoToggle).lenis-stopped{overflow:clip}',
        '.lenis [data-lenis-prevent],.lenis [data-lenis-prevent-wheel],.lenis [data-lenis-prevent-touch]{overscroll-behavior:contain}',
        '.lenis.lenis-smooth iframe{pointer-events:none}',
        '.lenis.lenis-autoToggle{transition-property:overflow;transition-duration:1ms;transition-behavior:allow-discrete}',
        '.k-morph .modal-compat_carte{animation:none}',
        '.k-volet-sort .modal-compat_carte{transform:translateX(calc(100% + 16px));transition:transform 260ms cubic-bezier(.5,0,.75,0)}',
        '@media (max-width:767px){.k-volet-sort .modal-compat_carte{transform:translateY(100%)}}',
        '.k-volet-sort .modal-compat_overlay{opacity:0;transition:opacity 260ms ease}',
        '@media (prefers-reduced-motion:reduce){.modal_van-compatible .modal-compat_carte,.modal_van-compatible .modal-compat_overlay{animation:none}}',
        /* « Comment fonctionne le devis Kapam ? » : fond assombri sous la feuille */
        '.modal-compat_carte.is-devis>.k-info-fond{position:absolute;inset:0;z-index:1;border-radius:inherit;background:rgba(12,10,9,.5);cursor:pointer}',

        /* 36 : toast, entrée, coche tracée et barre de 3 s */
        '@keyframes kToast{from{opacity:0;transform:translateX(24px)}}',
        '@keyframes kTrace{from{stroke-dashoffset:24}}',
        '@keyframes kBarre{to{transform:scaleX(0)}}',
        '.devis-toast{animation:kToast var(--k-base) var(--k-ease);overflow:hidden}',
        '.devis-toast_icone path{stroke-dasharray:24;animation:kTrace 500ms var(--k-ease) 150ms both}',
        '.devis-toast::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:#1f7a4d;transform-origin:left;animation:kBarre 3s linear forwards}',

        /* 35, 38, 39 : bouton d'ajout, ligne ajoutée, retrait et « Annuler » */
        '.fiche-kit_autre-kit_item{cursor:pointer}',
        '.k-ajoute{background-color:#1f7a4d!important;border-color:#1f7a4d!important;color:#fff!important}',
        '@keyframes kNouvelle{from{background-color:rgba(148,197,95,.22)}}',
        '.k-nouvelle{animation:kNouvelle 1.6s var(--k-ease)}',
        '.k-annuler{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:8px;background:#f5f5f4;font-size:14px;line-height:1.4;animation:kMonte var(--k-base) var(--k-ease)}',
        '.k-annuler-flottant{position:fixed;top:auto;left:auto;bottom:32px;right:32px;z-index:1002;min-width:300px;background:#fff;border:1px solid #c4c0ad;border-radius:.5rem;padding:.875rem 1rem;animation:kToast var(--k-base) var(--k-ease)}',
        '@media (max-width:767px){.k-annuler-flottant{top:auto;bottom:16px;left:16px;right:16px;min-width:0;padding:12px 16px}}',
        '.k-annuler button{flex:none;font:inherit;font-weight:500;text-decoration:underline;text-underline-offset:3px;background:none;border:0;padding:4px 0;cursor:pointer;color:inherit;min-height:44px}',

        /* 40 : encart du montage en atelier, teinté une fois coché */
        '.fiche-kit_case-montage{transition:background-color var(--k-base) var(--k-ease),border-color var(--k-base) var(--k-ease)}',
        '.fiche-kit_case-montage[aria-pressed="true"]{background-color:#f3f1ea}',

        /* 41 : envoi de la demande, chargement dans le bouton puis coche tracée */
        '.k-envoi{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2718%27 height=%2718%27 viewBox=%270 0 18 18%27%3E%3Ccircle cx=%279%27 cy=%279%27 r=%277%27 fill=%27none%27 stroke=%27%23fff%27 stroke-opacity=%27.35%27 stroke-width=%272%27/%3E%3Cpath d=%27M9 2a7 7 0 0 1 7 7%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%272%27 stroke-linecap=%27round%27%3E%3CanimateTransform attributeName=%27transform%27 type=%27rotate%27 from=%270 9 9%27 to=%27360 9 9%27 dur=%27.8s%27 repeatCount=%27indefinite%27/%3E%3C/path%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:right 16px center!important;padding-right:44px!important}',
        '.k-coche{display:block;width:44px;height:44px;margin:0 auto 12px}',
        '.k-coche circle{stroke-dasharray:126;animation:kTraceC 600ms var(--k-ease) both}',
        '.k-coche path{stroke-dasharray:24;animation:kTrace 400ms var(--k-ease) 450ms both}',
        '@keyframes kTraceC{from{stroke-dashoffset:126}}',

        /* 45 : pastilles de tissu et nom du coloris */
        // 0.10.3 : plus d'anneau ni d'agrandissement sur la pastille de la matière choisie. La puce a déjà
        // son contour noir : l'anneau touchait ce contour et faisait un double trait (retour de Thomas, 16/12, 15 h 22).
        // Les pastilles sont recréées à chaque choix : une animation d'entrée, pas une transition.
        '.k3f-decor[aria-pressed="true"]{transform:scale(1.08);animation:kGrossit var(--k-base) var(--k-ease)}',
        '@keyframes kGrossit{from{transform:scale(1)}}',
        '.k-fondu{animation:kMonte 260ms var(--k-ease)}',

        /* 44 : fondu de la 3D entre deux finitions */
        '.k-instantane{position:fixed;pointer-events:none;z-index:50;object-fit:fill;transition:opacity 450ms var(--k-ease)}',

        /* chiffres qui roulent : chasse fixe pendant le roulement */
        '.k-roule{font-variant-numeric:tabular-nums}',

        /* 17/12 : galerie des fiches kit. Webflow laisse toujours un .w-dyn-empty caché dans la liste,
           donc la règle « :has(.w-dyn-empty) » de l'embed masquait la section même avec des photos. */
        'section.fiche-kit_mosaique:has(.w-dyn-item){display:block}',
        '@media print{[data-k-pending]{opacity:1!important;visibility:visible!important;transform:none!important;clip-path:none!important}}'
      ].join('\n');

      var style = document.createElement('style');
      style.id = 'kapam-anim-css';
      style.textContent = css;
      (document.head || html).appendChild(style);

      /* écoutes immédiates : définies plus bas, appelées une fois les outils en place */

      /* ---------- outils ---------- */

      function $$(sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); }
      function excluded(el) { return !!el.closest(CFG.exclude); }
      function rendered(el) { return el.getClientRects().length > 0; }
      function inView(el) { return el.getBoundingClientRect().top < window.innerHeight * CFG.triggerAt; }
      function isMobile() { return window.innerWidth < 768; }
      function mq(min) { return window.innerWidth >= min; }
      function dist() { return isMobile() ? CFG.distance.mobile : CFG.distance.desktop; }
      function inRail(el) {
        var p = el.parentElement;
        while (p && p !== document.body) {
          var ox = getComputedStyle(p).overflowX;
          if (ox === 'auto' || ox === 'scroll' || p.classList.contains('swiper-initialized')) return true;
          p = p.parentElement;
        }
        return false;
      }
      function shown(el) {
        if (!el || !el.isConnected) return false;
        var cs = getComputedStyle(el);
        return cs.display !== 'none' && cs.visibility !== 'hidden' && rendered(el);
      }
      function safe(name, fn) {
        try { fn(); } catch (e) { if (window.console) console.warn('[KapamAnim] ' + name + ' :', e); }
      }
      function flash(el, cls, ms) {
        if (!el) return;
        el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
        setTimeout(function () { el.classList.remove(cls); }, ms || 1000);
      }

      /* Nombres affichés en français (« 2 167,45 € », « 1 926 », « + 1 850 € ») */
      var NUM = /(\d{1,3}(?:[\s  .]\d{3})+|\d+)(,\d+)?/;
      function lireNombre(txt) {
        var m = (txt || '').match(NUM);
        if (!m) return null;
        var sep = (m[1].match(/\d([\s  .])\d/) || [])[1] || ' ';
        return {
          avant: txt.slice(0, m.index), apres: txt.slice(m.index + m[0].length),
          valeur: parseFloat(m[1].replace(/\D/g, '') + (m[2] ? '.' + m[2].slice(1) : '')),
          decimales: m[2] ? m[2].length - 1 : 0, sep: sep
        };
      }
      function ecrireNombre(n, modele) {
        var s = n.toFixed(modele.decimales).split('.');
        var ent = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, modele.sep);
        return modele.avant + ent + (s[1] ? ',' + s[1] : '') + modele.apres;
      }

      /* 38, 44, 48 : un montant qui change roule de l'ancien au nouveau, sans agrandissement */
      var rouleurs = new WeakMap();
      function rouleur(el) {
        if (!el || rouleurs.has(el)) return;
        // cible : dernier texte écrit par la page ; ecrit : dernier texte écrit par nous.
        // Les observateurs sont appelés après coup : on reconnaît nos écritures à leur texte.
        var etat = { cible: el.textContent, ecrit: null, tw: null, o: { v: 0 } };
        rouleurs.set(el, etat);
        new MutationObserver(function () {
          var t = el.textContent;
          if (t === etat.ecrit || t === etat.cible) return;
          var depuis = etat.tw ? etat.o.v : (lireNombre(etat.cible) || {}).valeur;
          var b = lireNombre(t);
          etat.cible = t;
          if (etat.tw) { etat.tw.kill(); etat.tw = null; }
          if (depuis == null || !b || depuis === b.valeur || reduce || !window.gsap || !shown(el)) return;
          etat.o = { v: depuis };
          var ecrire = function (s) { etat.ecrit = s; if (el.textContent !== s) el.textContent = s; };
          ecrire(ecrireNombre(depuis, b));
          el.classList.add('k-roule');
          etat.tw = window.gsap.to(etat.o, {
            v: b.valeur, duration: 0.6, ease: 'power2.out',
            onUpdate: function () { ecrire(ecrireNombre(etat.o.v, b)); },
            onComplete: function () { ecrire(t); etat.tw = null; el.classList.remove('k-roule'); }
          });
        }).observe(el, { childList: true, characterData: true, subtree: true });
      }

      /* ---------- révélations au scroll (une seule fois) ---------- */

      var pending = [];
      var io = null;
      function jouer(p) { if (p.joue) return; p.joue = true; p.play(); }
      function track(el, play, show) {
        el.setAttribute('data-k-pending', '');
        pending.push({ el: el, play: play, show: show });
        if (io) io.observe(el);
      }
      function done(el) {
        el.removeAttribute('data-k-pending');
        pending = pending.filter(function (p) { return p.el !== el; });
      }
      api.revealAll = function () {
        if (io) io.disconnect();
        pending.slice().forEach(function (p) { try { p.show(); } catch (e) {} });
        html.classList.remove('k-intro', 'k-rea', 'k-hx');
      };

      /* ================= démarrage ================= */

      function start() {
        var gsap = window.gsap;
        var motion = !!gsap && !reduce;
        if (gsap && window.SplitText && gsap.registerPlugin) gsap.registerPlugin(window.SplitText);
        if (gsap && window.ScrollTrigger && gsap.registerPlugin) gsap.registerPlugin(window.ScrollTrigger);

        if (motion && 'IntersectionObserver' in window) {
          io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              io.unobserve(entry.target);
              pending.filter(function (x) { return x.el === entry.target; }).forEach(jouer);
            });
          }, { rootMargin: '0px 0px -' + Math.round((1 - CFG.triggerAt) * 100) + '% 0px' });
          // 292 : un saut de page rapide (ancre, fin de page) peut passer sans que l'observateur
          // ne signale l'élément. Au défilement, tout ce qui est déjà au-dessus de la ligne de
          // déclenchement est joué.
          var attente = false;
          var verifier = function () {
            attente = false;
            var ligne = window.innerHeight * CFG.triggerAt;
            pending.slice().forEach(function (p) {
              if (p.joue || !p.el.isConnected) return;
              var r = p.el.getBoundingClientRect();
              if (r.height === 0 && r.width === 0) return;
              if (r.top < ligne - 2) { if (io) io.unobserve(p.el); jouer(p); }
            });
          };
          window.addEventListener('scroll', function () {
            if (attente || !pending.length) return;
            attente = true; requestAnimationFrame(verifier);
          }, { passive: true });

          // Apparition robuste (17/12, CTA final invisible chez Thomas) : un élément tout en bas
          // de page peut ne jamais passer la ligne de déclenchement (fin de page atteinte avant),
          // ou l'observateur peut manquer un saut brusque. Trois filets, sans effet sur le
          // déroulé normal :
          // 1. bas de page atteint : tout ce qui est dans la fenêtre est joué ;
          // 2. à l'arrêt du défilement, même contrôle (bas de page ou élément au-dessus de la ligne) ;
          // 3. 2,5 s après le chargement, tout ce qui est dans ou au-dessus de la fenêtre est joué,
          //    puis 2 s plus tard révélé d'office s'il est encore en attente.
          var dansFenetre = function (p) {
            if (!p.el.isConnected) return false;
            var r = p.el.getBoundingClientRect();
            if (r.height === 0 && r.width === 0) return false;
            return r.top < window.innerHeight;
          };
          var basAtteint = function () {
            var se = document.scrollingElement || document.documentElement;
            return window.innerHeight + (window.pageYOffset || se.scrollTop || 0) >= se.scrollHeight - 6;
          };
          var rattrape = function (force) {
            var bas = basAtteint();
            pending.slice().forEach(function (p) {
              if (!dansFenetre(p)) return;
              if (force === 'montrer') { try { p.show(); } catch (e) {} return; }
              if (!p.joue && (force || bas)) { if (io) io.unobserve(p.el); jouer(p); }
            });
          };
          var arret = null;
          window.addEventListener('scroll', function () {
            if (!pending.length) return;
            clearTimeout(arret);
            arret = setTimeout(function () { rattrape(false); verifier(); }, 150);
          }, { passive: true });
          var filet = function () {
            setTimeout(function () {
              rattrape(true);
              setTimeout(function () { rattrape('montrer'); }, 2000);
            }, 2500);
          };
          if (document.readyState === 'complete') filet(); else window.addEventListener('load', filet);
        }

        // Fonctions communes à toutes les pages (« Mon devis » existe aussi sur le configurateur)
        safe('mon devis', function () { monDevis(gsap, motion); });

        if (isConfig) {
          safe('configurateur', function () { configurateur(gsap, motion); });
          return;
        }

        safe('accordéons', function () { accordeons(gsap, motion); });
        safe('en-tête', function () { entete(motion); });
        safe('logos', logos);
        safe('ancres', ancres);
        safe('fiche kit', function () { ficheKit(gsap, motion); });

        if (!motion) { html.classList.remove('k-intro', 'k-rea', 'k-hx'); return; }

        safe('survols', survols);
        safe('aperçus des accordéons', apercus);
        safe('hero', function () { hero(gsap); });
        safe('hero des pages', function () { heroEntree(gsap); });
        safe('hero Trafic', function () { heroLanding(gsap); });
        safe('zoom des héros', zoomHeros);
        safe('bloc CTA', function () { ctaDeplie(gsap); });
        safe('pellicule du CTA', function () { pellicule(gsap); });
        safe('fiche réalisation', function () { ficheRea(gsap); });
        safe('titres', function () { titres(gsap); });
        safe('cartes', function () { cartes(gsap); });
        safe('images', function () { images(gsap); });
        safe('citation', function () { citation(gsap); });
        safe('étapes', function () { etapes(gsap); });
        safe('défilement lissé', lissage);
      }

      /* ---------- 56 : défilement lissé (Lenis) ---------- */

      // Souris et pavé tactile seulement : au doigt, le défilement du téléphone reste natif.
      // Pas sur le configurateur. Coupé quand le site bloque le défilement (volets, menu)
      // et dans les zones qui défilent ou réagissent elles-mêmes à la molette.
      var lenis = null;
      var LENIS = {
        src: 'https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js',
        sri: 'sha384-z+kih++H4MusvnV4RVSUxpzFn/GVoeNl+dnM4RUkmy8lIBvvB4E1q9sINYhS9Bcj',
        // La 3D des fiches n'est pas exclue : elle ne prend la molette qu'avec Ctrl, que Lenis laisse passer.
        exclus: '.modal_van-compatible, .nav_content, .nav_dropdown_list, .recherche-panneau, [data-lenis-prevent]'
      };
      function lissage() {
        if (reduce || window.Lenis && window.__kapamLenis) return;
        var go = function () {
          if (!window.Lenis) return;
          lenis = window.__kapamLenis = new window.Lenis({
            lerp: 0.1,
            smoothWheel: true,
            syncTouch: false,
            autoRaf: true,
            autoToggle: true,          // s'arrête tout seul quand la page passe en overflow hidden
            allowNestedScroll: true,   // les blocs qui défilent eux-mêmes gardent la molette
            anchors: false,            // les ancres passent par ancres(), avec le décalage de l'en-tête
            prevent: function (node) { return !!(node.closest && node.closest(LENIS.exclus)); }
          });
          if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
        };
        if (window.Lenis) return go();
        var sc = document.createElement('script');
        sc.src = LENIS.src;
        sc.integrity = LENIS.sri;
        sc.crossOrigin = 'anonymous';
        sc.onload = go;
        document.head.appendChild(sc);
      }

      /* ---------- 10, 11 : hero de l'accueil ---------- */

      function hero(gsap) {
        var h = document.querySelector('.home_hero');
        var force = window.KAPAM_ANIM_INTRO === true;
        var dejaPeint = false;
        try { dejaPeint = performance.getEntriesByName('first-contentful-paint').length > 0; } catch (e) {}
        if (h && (html.classList.contains('k-intro') || force) && !(dejaPeint && !html.classList.contains('k-intro') && !force)) {
          var titre = h.querySelector('h1');
          var suite = ['.text-size-16', '.button-group', '.is-home-hero-star'].map(function (s) { return h.querySelector(s); }).filter(Boolean);
          if (titre && window.SplitText) {
            var sp = masquer(window.SplitText.create(titre, { type: 'lines', mask: 'lines', reduceWhiteSpace: false }));
            gsap.set(sp.lines, { yPercent: DEPART });
            gsap.to(sp.lines, { yPercent: 0, duration: 0.9, ease: CFG.ease, stagger: 0.08, onComplete: function () { sp.revert(); } });
          } else if (titre) {
            gsap.from(titre, { autoAlpha: 0, y: 16, duration: CFG.slow, ease: CFG.ease });
          }
          suite.forEach(function (el, i) {
            gsap.from(el, { autoAlpha: 0, y: 12, duration: 0.7, ease: CFG.ease, delay: 0.15 + i * 0.1, clearProps: 'opacity,visibility,transform' });
          });
        }
        html.classList.remove('k-intro');

        // 11 : la vidéo se réduit et s'arrondit en quittant le hero, avec une parallaxe (ordinateur seulement)
        var w = h && h.querySelector('.home_hero_video-wrapper');
        if (w && window.ScrollTrigger && gsap.matchMedia) {
          gsap.matchMedia().add('(min-width: 992px)', function () {
            gsap.to(w, {
              scale: 0.94, borderRadius: 24, ease: 'none',
              scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: 0.4 }
            });
            // Parallaxe : la vidéo descend dans son cadre pendant qu'on fait défiler (elle va moins vite
            // que la page). Le haut du cadre qui se libère reste sous l'en-tête, donc jamais visible.
            var vid = w.querySelector('video');
            if (vid) gsap.to(vid, {
              yPercent: 20, ease: 'none',
              scrollTrigger: { trigger: h, start: 'top top', end: 'bottom top', scrub: 0.4 }
            });
          });
        }
      }

      /* ---------- 265 : le hero des landings Trafic et fourgon se détache au défilement, comme celui de l'accueil ---------- */

      function heroLanding(gsap) {
        if (!/^\/kit-amenagement-(trafic|fourgon)\/?$/.test(location.pathname)) return;
        var s = document.querySelector('section.is-landing-hero-type-2');
        if (!s || !window.ScrollTrigger || !gsap.matchMedia) return;
        var img = [].slice.call(s.querySelectorAll('.landing_hero_img-type-2')).filter(function (i) { return i.offsetParent !== null; })[0] || s.querySelector('.landing_hero_img-type-2');
        gsap.matchMedia().add('(min-width: 992px)', function () {
          s.style.overflow = 'clip';       // clip, comme la vidéo de l'accueil : ne change pas les marges
          s.style.transformOrigin = '50% 0';
          var st = { trigger: s, start: 'top top', end: 'bottom top', scrub: 0.4 };
          gsap.to(s, { scale: 0.94, borderRadius: 24, ease: 'none', scrollTrigger: st });
          // Parallaxe : la photo descend dans son cadre (le haut libéré sort de l'écran avec la section).
          if (img) gsap.to(img, { yPercent: 20, ease: 'none', scrollTrigger: st });
        });
      }

      /* ---------- Hero des pages formules : entrée unique des trois photos ---------- */

      // Choix 3 de Thomas (16/12, 12 h 18), à la place du zoom lent qui sautait au chargement.
      // La photo du centre se déplie depuis son coin supérieur droit (même geste que les volets
      // et le bloc CTA), la photo grandit à peine à l'intérieur ; les deux voisines glissent depuis
      // le centre vers l'extérieur, en fondu, à 0,1 s d'écart. Moins d'une seconde, une seule fois.
      // Ordinateur et tablette seulement (sur mobile, la galerie est en boucle, KapamGalerieInfinie).
      var HF = { deplie: 750, photo: 900, glisse: 550, depart: 250, ecart: 100, decalage: 32, attente: 700, limite: 2200 };
      function heroFormule() {
        if (!html.classList.contains('k-hf')) return;
        var fin = function () { html.classList.remove('k-hf'); };
        var g = document.querySelector('.formule-hero_galerie');
        var items = g ? $$('.formule-hero_galerie_item', g).filter(rendered) : [];
        var centre = g && g.querySelector('.formule-hero_galerie_item.is-central');
        var large = window.matchMedia ? matchMedia('(min-width: 768px)').matches : window.innerWidth >= 768;
        if (!large || items.length !== 3 || !centre || !rendered(centre) || !centre.animate) { fin(); return; }
        var img = centre.querySelector('img');
        var lance = false;
        var go = function () {
          if (lance) return;
          lance = true;
          // Trop tard (page très lente) : le secours CSS a déjà tout montré, on n'anime pas.
          if (!html.classList.contains('k-hf') || ((window.performance && performance.now()) || 0) - hfDepart > HF.limite) { fin(); return; }
          var rayon = getComputedStyle(centre).borderTopLeftRadius || '0px';
          var ease = 'cubic-bezier(.32,.72,0,1)';
          centre.animate([{ clipPath: 'inset(0% 0% 100% 100% round ' + rayon + ')' }, { clipPath: 'inset(0% 0% 0% 0% round ' + rayon + ')' }],
            { duration: HF.deplie, easing: ease, fill: 'backwards' });
          if (img) img.animate([{ transform: 'scale(1.08)' }, { transform: 'none' }], { duration: HF.photo, easing: ease, fill: 'backwards' });
          var rc = centre.getBoundingClientRect(), cx = rc.left + rc.width / 2;
          items.filter(function (x) { return x !== centre; })
            .sort(function (a, b) { return a.getBoundingClientRect().left - b.getBoundingClientRect().left; })
            .forEach(function (it, i) {
              var r = it.getBoundingClientRect();
              var dx = r.left + r.width / 2 < cx ? HF.decalage : -HF.decalage; // part du côté du centre
              it.animate([{ opacity: 0, transform: 'translateX(' + dx + 'px)' }, { opacity: 1, transform: 'none' }],
                { duration: HF.glisse, delay: HF.depart + i * HF.ecart, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
            });
          // 222 : le texte arrive après les photos (titre, puis périmètre), même geste que le reste du site.
          var contenu = document.querySelector('.formule-hero_contenu');
          if (contenu && contenu.animate) {
            var enf = [].slice.call(contenu.children).filter(rendered);
            (enf.length ? enf : [contenu]).forEach(function (el, i) {
              el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
                { duration: 650, delay: 480 + i * 130, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
            });
          }
          // Les animations tiennent l'état de départ (fill backwards) : on peut retirer la classe tout de suite.
          fin();
        };
        // On attend que la photo du centre soit prête (au plus 0,7 s), pour ne pas déplier un cadre vide.
        setTimeout(go, HF.attente);
        if (!img || (img.complete && img.naturalWidth)) go();
        else if (img.decode) img.decode().then(go, go);
        else img.addEventListener('load', go);
      }

      /* ---------- 231, 259, 276 : entrée du hero des landings, de À propos et de la boutique ---------- */

      function heroEntree(gsap) {
        if (!HX || !html.classList.contains('k-hx')) return;
        var fin = function () { html.classList.remove('k-hx'); };
        var h1s, suite = [], titre = null;
        if (HX.cont) {
          var c = $$(HX.cont).filter(rendered)[0];
          if (!c) { fin(); return; }
          titre = c.querySelector('h1');
          (function marche(n) {
            [].forEach.call(n.children, function (k) {
              if (k === titre) return;
              if (titre && k.contains(titre)) return marche(k);
              if (rendered(k)) suite.push(k);
            });
          })(c);
        } else {
          var l = $$(HX.directs).filter(rendered);
          titre = l.filter(function (x) { return /^H[1-6]$/.test(x.tagName); })[0] || null;
          suite = l.filter(function (x) { return x !== titre; });
        }
        if (titre && window.SplitText) {
          gsap.set(titre, { visibility: 'visible' });
          var sp = masquer(window.SplitText.create(titre, { type: 'lines', mask: 'lines', reduceWhiteSpace: false }));
          gsap.set(sp.lines, { yPercent: DEPART });
          gsap.to(sp.lines, { yPercent: 0, duration: 0.9, ease: CFG.ease, stagger: 0.08, onComplete: function () { sp.revert(); } });
        } else if (titre) {
          gsap.from(titre, { autoAlpha: 0, y: 16, duration: CFG.slow, ease: CFG.ease, clearProps: 'opacity,visibility,transform' });
        }
        suite.forEach(function (el, i) {
          gsap.from(el, { autoAlpha: 0, y: 12, duration: 0.7, ease: CFG.ease, delay: 0.15 + i * 0.1, clearProps: 'opacity,visibility,transform' });
        });
        fin();
      }

      /* ---------- 13 : zoom très lent des photos de hero ---------- */

      function zoomHeros() {
        $$('img.home_hero_video, .landing_hero_img, .boutique_hero_grid-img').forEach(function (img) {
          if (!rendered(img) || img.getBoundingClientRect().top > window.innerHeight) return;
          var p = img.parentElement, cs = getComputedStyle(p);
          if (cs.overflow === 'visible') {
            p.style.overflow = 'clip'; // clip : ne change pas les marges, contrairement à hidden
            if (cs.borderRadius === '0px') p.style.borderRadius = getComputedStyle(img).borderRadius;
          }
          img.classList.add('k-burns');
        });
      }

      /* ---------- 15 : titres de section, ligne par ligne ---------- */

      // reduceWhiteSpace: false partout : sinon SplitText change l'espace fine insécable
      // avant « ? » ou « : » en espace normale, et le « ? » peut passer seul à la ligne.
      // Lignes dans un masque : le masque déborde un peu (jambages, accents) pendant
      // l'animation, et le découpage est défait à la fin. Rien ne reste dans le titre.
      function masquer(sp) {
        sp.lines.forEach(function (l) {
          var m = l.parentElement;
          if (!m || m === sp.elements[0]) return;
          // Découpe élargie par clip-path : aucun effet sur la mise en page (pas de marges).
          m.style.overflow = 'visible';
          m.style.clipPath = 'inset(-0.15em -0.5em -0.3em -0.5em)';
        });
        return sp;
      }
      var DEPART = 135; // en % de la ligne : sous le bas du masque élargi

      function lignes(gsap, el) {
        var sp = null;
        gsap.set(el, { autoAlpha: 0 });
        var fin = function () {
          if (sp) { gsap.killTweensOf(sp.lines); sp.revert(); sp = null; }
          gsap.set(el, { clearProps: 'opacity,visibility' });
          done(el);
        };
        track(el, function () {
          // Découpé au moment de jouer : les retours à la ligne sont ceux de l'écran du moment.
          sp = masquer(window.SplitText.create(el, { type: 'lines', mask: 'lines', reduceWhiteSpace: false }));
          gsap.set(sp.lines, { yPercent: DEPART });
          gsap.set(el, { clearProps: 'opacity,visibility' });
          gsap.to(sp.lines, { yPercent: 0, duration: CFG.slow, ease: CFG.ease, stagger: CFG.stagger, onComplete: fin });
        }, fin);
      }
      function monte(gsap, el) {
        gsap.set(el, { autoAlpha: 0, y: dist() });
        var show = function () { gsap.set(el, { clearProps: 'opacity,visibility,transform' }); done(el); };
        track(el, function () { gsap.to(el, { autoAlpha: 1, y: 0, duration: CFG.slow, ease: CFG.ease, onComplete: show }); }, show);
      }

      function titres(gsap) {
        $$(CFG.titles).filter(function (el) {
          return !excluded(el) && rendered(el) && !inView(el) && !el.closest(CFG.cards) && !inRail(el) && !el.closest('[data-k-cta]');
        }).forEach(function (el) {
          if (window.SplitText) lignes(gsap, el); else monte(gsap, el);
          entourage(gsap, el);
        });
      }

      // L'en-tête d'une section se révèle d'un seul geste : le surtitre au-dessus du titre, puis
      // le titre ligne par ligne, puis le texte et le bouton qui l'accompagnent (avant, le texte et
      // le bouton étaient déjà là quand le titre apparaissait).
      var enteteJoue = null;
      var COMPAGNON = 'p, ul, [class*="text-size"], [class*="tagline"], [class*="eyebrow"], [class*="surtitre"], .button-group, a[class*="button"], [class*="rich-text"]';
      function compagnons(t) {
        var r0 = t.getBoundingClientRect(), liste = [];
        var ok = function (c) {
          if (c === t || c.contains(t) || !rendered(c) || excluded(c) || c.hasAttribute('data-k-pending')) return false;
          if (c.matches(CFG.titles) || c.closest(CFG.cards) || c.querySelector(CFG.cards) || c.querySelector('img, video, canvas, iframe, form')) return false;
          if (!c.matches(COMPAGNON) || c.querySelectorAll('*').length > 40) return false;
          var r = c.getBoundingClientRect();
          return r.top < r0.bottom + 400 && r.bottom > r0.top - 200; // tout près du titre seulement
        };
        var bloc = t.parentElement;
        if (!bloc) return liste;
        $$(':scope > *', bloc).forEach(function (c) { if (ok(c)) liste.push(c); });
        // Rangée d'en-tête : titre et texte d'un côté, bouton de l'autre
        var rangee = bloc.parentElement;
        if (rangee && rangee.children.length <= 4 && !bloc.matches('.main-wrapper, section, [class*="container"], [class*="padding-global"]')) {
          $$(':scope > *', rangee).forEach(function (c) { if (c !== bloc && ok(c)) liste.push(c); });
        }
        return liste;
      }
      function entourage(gsap, t) {
        var liste = compagnons(t);
        if (!liste.length) { track(t, function () { enteteJoue = { el: t, at: Date.now() }; }, function () {}); return; }
        var top = t.getBoundingClientRect().top;
        var avant = liste.filter(function (c) { return c.getBoundingClientRect().top < top; });
        var apres = liste.filter(function (c) { return avant.indexOf(c) < 0; })
          .sort(function (a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
        gsap.set(liste, { autoAlpha: 0 });
        var fin = function () { gsap.set(liste, { clearProps: 'opacity,visibility,transform' }); };
        // Même déclencheur que le titre : on suit son entrée à l'écran.
        track(t, function () {
          enteteJoue = { el: t, at: Date.now() };
          gsap.fromTo(avant, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: CFG.ease, stagger: 0.06, clearProps: 'opacity,visibility,transform' });
          gsap.fromTo(apres, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: CFG.ease, delay: 0.22, stagger: 0.08, clearProps: 'opacity,visibility,transform' });
        }, fin);
      }

      /* ---------- Liens soulignés : le trait se redessine au survol ---------- */

      function survols() {
        if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        var ctx = document.createElement('canvas').getContext('2d');
        // Place le trait de fond là où était le soulignement : sous la ligne de base, avec le
        // décalage du site. Le trait va sur le lien, ou sur son texte quand le lien porte aussi
        // une icône (contact) : il faut une seule ligne et une boîte à la largeur du texte.
        function tient(c, r, rects) {
          if (getComputedStyle(c).display === 'inline') return true;
          var hauts = {}; for (var i = 0; i < rects.length; i++) hauts[Math.round(rects[i].top)] = 1;
          return Object.keys(hauts).length === 1 && c.getBoundingClientRect().width - r.getBoundingClientRect().width <= 6;
        }
        function mesure(el) {
          var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.nodeValue.trim() ? 1 : 3; } });
          var t = w.nextNode();
          if (!t) return null;
          var r = document.createRange(); r.selectNodeContents(t);
          var rects = r.getClientRects();
          if (!rects.length) return null;
          var cible = el;
          if (!tient(el, r, rects)) {
            cible = t.parentElement;
            if (cible === el || !el.contains(cible) || !tient(cible, r, rects)) return null;
          }
          var cs = getComputedStyle(cible), ts = getComputedStyle(t.parentElement);
          var boite = cs.display === 'inline' ? cible.getClientRects()[0] : cible.getBoundingClientRect();
          if (!boite) return null;
          ctx.font = ts.fontStyle + ' ' + ts.fontWeight + ' ' + ts.fontSize + ' ' + ts.fontFamily;
          var desc = ctx.measureText('Hg').fontBoundingBoxDescent;
          if (typeof desc !== 'number') return null;
          var fs = parseFloat(ts.fontSize), ep = fs >= 28 ? Math.round(fs / 20) : 1;
          var decal = parseFloat(getComputedStyle(el).textUnderlineOffset); if (isNaN(decal)) decal = 0;
          var trait = rects[0].bottom - desc + decal + Math.max(1, Math.round(fs * 0.09)) + ep; // bas du trait
          var bas = boite.bottom - (parseFloat(cs.paddingBottom) || 0) - (parseFloat(cs.borderBottomWidth) || 0);
          cible.style.setProperty('--k-sb', Math.max(0, bas - trait).toFixed(1) + 'px');
          cible.style.setProperty('--k-se', ep + 'px');
          return cible;
        }
        // L'élément qui porte tout le texte de la boîte ; sinon on enveloppe le texte (une fois).
        // Texte mêlé à d'autres éléments : on ne touche à rien.
        function interieur(boite) {
          var n = [].filter.call(boite.childNodes, function (x) { return x.nodeType === 1 || (x.nodeType === 3 && x.nodeValue.trim()); });
          if (n.length === 1 && n[0].nodeType === 1) return n[0].matches('img,svg') ? null : n[0];
          if (!n.length || n.some(function (x) { return x.nodeType === 1; })) return null;
          var sp = document.createElement('span');
          sp.className = 'k-roule-txt';
          while (boite.firstChild) sp.appendChild(boite.firstChild);
          boite.appendChild(sp);
          return sp;
        }
        function rouler(boite, on) {
          if (boite._kIn === undefined) boite._kIn = interieur(boite);
          var inn = boite._kIn;
          if (!inn || !boite.contains(inn)) { boite._kIn = undefined; return; }
          clearTimeout(boite._kRt);
          if (on) {
            var r = boite.getClientRects()[0];
            if (!r) return;
            boite.style.setProperty('--k-rh', Math.ceil(r.height) + 'px');
            if (!boite.classList.contains('k-rl')) {
              inn.classList.add('k-rl-in');
              boite.classList.add('k-rl');
              void inn.offsetWidth;
            }
            boite.classList.add('k-rl-h');
            return true;
          }
          var etait = boite.classList.contains('k-rl-h');
          boite.classList.remove('k-rl-h');
          boite._kRt = setTimeout(function () { boite.classList.remove('k-rl'); }, 760);
          return etait;
        }
        // Liens soulignés (demande de Thomas, 16/12, 13 h 24) : le texte qui roule ne croise plus
        // le trait. Le trait file vers la droite pendant que le texte part, reste caché pendant le
        // passage des jambages, puis se redessine depuis la gauche une fois le texte posé.
        // Même chose en sortant du survol. On repart toujours de l'état affiché (survols rapides).
        // Le texte d'un lien part 90 ms après le trait (CSS .k-soul.k-rl), le temps que le trait s'efface.
        var TRAIT = { duree: 800, cache: 0.16, revient: 0.47 };
        function trait(c) {
          if (!c.animate) return;
          var cs = getComputedStyle(c);
          var tailles = (cs.backgroundSize || '').split(' ');
          var large = tailles[0] || '100%', ep = tailles[1] || '1px';
          var x = cs.backgroundPositionX || '0%';
          if (/^0(px|%)?$/.test(x)) x = '0%';
          // trait entier : il peut filer vers la droite ; sinon il se replie vers son ancrage
          if (/%$/.test(large) && parseFloat(large) >= 99.5) x = '100%';
          if (c._kTrait) c._kTrait.cancel();
          c._kTrait = c.animate([
            { offset: 0, backgroundSize: large + ' ' + ep, backgroundPositionX: x, easing: 'cubic-bezier(.4,0,.2,1)' },
            { offset: TRAIT.cache, backgroundSize: '0% ' + ep, backgroundPositionX: x },
            { offset: TRAIT.revient, backgroundSize: '0% ' + ep, backgroundPositionX: '0%', easing: 'cubic-bezier(.22,1,.36,1)' },
            { offset: 1, backgroundSize: '100% ' + ep, backgroundPositionX: '0%' }
          ], { duration: TRAIT.duree });
          c._kTrait.onfinish = function () { c._kTrait = null; };
        }
        function lien(el, on) {
          var c = el._kCible;
          if (on && !(c && c.classList.contains('k-rl'))) {
            c = el._kCible = mesure(el);
            if (!c) return;
            if (c !== el) el.classList.add('k-soul-hote');
            c.classList.add('k-soul');
            // un lien dans un texte : il roule seulement s'il tient sur une ligne
            if (getComputedStyle(c).display === 'inline' && c.getClientRects().length > 1) return;
          }
          if (c && rouler(c, on)) trait(c);
        }
        function bouton(el, on) {
          if (el._kOk === undefined) {
            el._kOk = !el.querySelector('img, svg, [class*="icon"], [class*="icone"]');
            if (getComputedStyle(el).backgroundColor === 'rgb(12, 10, 9)') el.classList.add('k-plein');
          }
          if (el._kOk) rouler(el, on);
        }
        function survol(e, on) {
          if ((e.pointerType && e.pointerType !== 'mouse') || !anime() || !e.target.closest) return;
          // Carte formule (F2) : entrer dans la carte fait rouler le libellé de son bouton visible.
          var cf = e.target.closest('.formule_card.k-cf');
          if (cf && !(e.relatedTarget && cf.contains(e.relatedTarget))) {
            $$('.formule_card_content a.button-primary', cf).forEach(function (b) { if (rendered(b)) bouton(b, on); });
          }
          var el = e.target.closest(CFG.soulignes);
          if (el && el.classList.contains('k-fleche')) return;
          if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) { lien(el, on); return; }
          el = e.target.closest(CFG.roulants);
          if (el && el.closest('.formule_card.k-cf')) return;
          if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) bouton(el, on);
        }
        document.addEventListener('pointerover', function (e) { survol(e, true); });
        document.addEventListener('pointerout', function (e) { survol(e, false); });
      }

      /* ---------- Cartes van (V2) et cartes réalisation (3 + 4) ---------- */

      var FLECHE = '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M200 64v104a8 8 0 0 1-16 0V83.31L69.66 197.66a8 8 0 0 1-11.32-11.32L172.69 72H88a8 8 0 0 1 0-16h104a8 8 0 0 1 8 8z"/></svg>';
      var CARET = { p: 'M165.66 202.34a8 8 0 0 1-11.32 11.32l-80-80a8 8 0 0 1 0-11.32l80-80a8 8 0 0 1 11.32 11.32L91.31 128z', n: 'M181.66 133.66l-80 80a8 8 0 0 1-11.32-11.32L164.69 128 90.34 53.66a8 8 0 0 1 11.32-11.32l80 80a8 8 0 0 1 0 11.32z' };
      function ouvrir(a, e) {
        if (!a || !a.href) return;
        if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) window.open(a.href, '_blank');
        else location.href = a.href;
      }
      function cartesVan() {
        $$('.swiper-slide.is-vente-van').forEach(function (c) {
          if (c.classList.contains('k-van')) { galerieVan(c); return; }
          var prix = c.querySelector('.slider-vente-van_prix-wr');
          var a = prix && prix.querySelector('a[href]');
          if (!a) return;
          c.classList.add('k-van');
          var titre = c.querySelector('.slider-vente-van_title');
          a.classList.add('k-fleche');
          a.setAttribute('aria-label', 'Voir le ' + (titre ? titre.textContent.trim() : 'van'));
          [].forEach.call(a.children, function (x) { x.classList.add('k-sr'); });
          var fl = document.createElement('span');
          fl.className = 'k-fl';
          fl.setAttribute('aria-hidden', 'true');
          fl.innerHTML = '<span class="k-fl-fond"></span>' + FLECHE;
          a.appendChild(fl);
          galerieVan(c);
        });
      }
      // Galerie : flèches au survol s'il y a plusieurs photos ; dans un carrousel, le glissement
      // sur la photo reste à la photo. Attend que la galerie soit créée par le code du site.
      function galerieVan(c) {
          var g = c.querySelector('.swiper.is-vente-van-gallerie'), sw = g && g.swiper;
          if (!sw || g._kChv) return;
          g._kChv = true;
          if (sw.slides && sw.slides.length > 1) {
            if (g.parentElement && g.parentElement.closest('.swiper')) sw.params.nested = true;
            ['p', 'n'].forEach(function (k) {
              var b = document.createElement('button');
              b.type = 'button';
              b.className = 'k-chv k-' + k;
              b.setAttribute('aria-label', k === 'p' ? 'Photo précédente' : 'Photo suivante');
              b.innerHTML = '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="' + CARET[k] + '"/></svg>';
              b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); k === 'p' ? sw.slidePrev() : sw.slideNext(); });
              g.appendChild(b);
            });
            var etat = function () {
              var p = g.querySelector('.k-chv.k-p'), n = g.querySelector('.k-chv.k-n');
              if (p) p.disabled = sw.isBeginning && !sw.params.loop;
              if (n) n.disabled = sw.isEnd && !sw.params.loop;
            };
            sw.on('slideChange', etat); etat();
          }
      }
      function cartesRea() {
        $$('.home_rea_link-block').forEach(function (a) {
          if (a.classList.contains('k-rea') || !a.querySelector('.home_rea_img-thumb')) return;
          a.classList.add('k-rea');
          // Retrait de la photo recadrée au survol, par côté : (1 - 1,08 × (1 - 2 × 5,3 %)) / 2.
          var img = a.querySelector('.home_rea_img-thumb');
          var retrait = function () {
            a.style.setProperty('--k-rx', (img.offsetWidth * 0.01724).toFixed(1) + 'px');
            a.style.setProperty('--k-ry', (img.offsetHeight * 0.01724).toFixed(1) + 'px');
          };
          retrait();
          if (window.ResizeObserver) new ResizeObserver(retrait).observe(img);
          var p = document.createElement('span');
          p.className = 'k-pastille';
          p.setAttribute('aria-hidden', 'true');
          p.innerHTML = FLECHE;
          a.appendChild(p);
        });
      }
      // Cartes « Autres réalisations » des fiches réalisation (0.9.8, demande de Thomas, 16/12) :
      // la flèche ronde des cartes van, en bas à droite du texte ; la carte entière est déjà un lien.
      function cartesAutres() {
        $$('a.rea-v2_autre-lien').forEach(function (a) {
          var t = a.querySelector('.rea-v2_autre-texte');
          if (a.classList.contains('k-autre') || !t) return;
          a.classList.add('k-autre');
          var fl = document.createElement('span');
          fl.className = 'k-fl';
          fl.setAttribute('aria-hidden', 'true');
          fl.innerHTML = '<span class="k-fl-fond"></span>' + FLECHE;
          t.appendChild(fl);
        });
      }
      // Cartes formule (F2, 16/12, 14 h 32) : la carte reçoit k-cf ; chaque bouton contour reçoit
      // k-cf-btn (fond blanc au survol de la carte). Un bouton plein garde le seul texte qui roule. Les boutons de KapamCartesFormule (f11) arrivent après :
      // la fonction repasse avec l'observateur des cartes.
      function cartesFormule() {
        $$('.formule_card').forEach(function (c) {
          var bs = $$('.formule_card_content a.button-primary', c);
          if (!bs.length || !c.querySelector('.formule_card_image')) return;
          c.classList.add('k-cf');
          bs.forEach(function (b) {
            if (b._kCf) return;
            b._kCf = true;
            var fond = getComputedStyle(b).backgroundColor;
            if (!/rgba\(.*,\s*0\)|transparent/.test(fond)) return;
            b.classList.add('k-cf-btn');
          });
        });
      }
      function cartes2() {
        cartesVan();
        cartesRea();
        cartesAutres();
        cartesFormule();
        // Toute la carte van mène à la fiche : clic sur la photo (pas un glissement) ou sur le texte.
        document.addEventListener('click', function (e) {
          var c = e.target.closest && e.target.closest('.swiper-slide.is-vente-van.k-van');
          if (!c || e.defaultPrevented || e.target.closest('a, button, input, select, textarea, label, .swiper-pagination')) return;
          var a = c.querySelector('a.k-fleche');
          var g = e.target.closest('.swiper.is-vente-van-gallerie');
          if (g) {
            if (g.swiper && g.swiper.allowClick === false) return;
          } else if (!e.target.closest('.slider-vente-van_text-wr')) return;
          ouvrir(a, e);
        });
        // 218 : « Découvrez d'autres kits » : le carrousel de photos recouvre le lien étiré de la carte.
        // Clic sur la photo (hors glissement), le texte ou la carte : ouverture du kit.
        document.addEventListener('click', function (e) {
          var c = e.target.closest && e.target.closest('.fiche-kit_autre-kit_item');
          if (!c || e.defaultPrevented || e.target.closest('a, button, input, select, textarea, label, .swiper-pagination, .swiper-button-next, .swiper-button-prev')) return;
          var g = e.target.closest('.swiper');
          if (g && g.swiper && g.swiper.allowClick === false) return;
          ouvrir(c.querySelector('a.fiche-kit_autre-kit_link-block, a[href]'), e);
        });
        document.addEventListener('auxclick', function (e) {
          if (e.button !== 1) return;
          var c = e.target.closest && e.target.closest('.swiper-slide.is-vente-van.k-van');
          if (c && !e.target.closest('a, button')) ouvrir(c.querySelector('a.k-fleche'), e);
        });
        // Cartes ajoutées plus tard (carrousels, filtres)
        if (window.MutationObserver) {
          var t = null;
          new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { cartesVan(); cartesRea(); cartesAutres(); cartesFormule(); }, 200); })
            .observe(document.body, { childList: true, subtree: true });
        }
      }

      /* ---------- Accordéons : aperçu de la réponse au survol (choix A4) ---------- */

      function apercus() {
        if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        $$('.faq_dropdown, .tabs-component_dropdown').forEach(function (dd) {
          if (dd.querySelector('.k-apercu')) return;
          var tg = dd.querySelector('.faq_toggle, .tabs-component_toggle');
          var src = dd.querySelector('.faq_text, .tabs-component_rich-text p, .tabs-component_list p');
          var t = src && src.textContent.replace(/\s+/g, ' ').trim();
          if (!tg || !t) return;
          var p = document.createElement('div');
          p.className = 'k-apercu';
          p.setAttribute('aria-hidden', 'true');
          p.textContent = t;
          tg.insertAdjacentElement('afterend', p);
        });
        // L'aperçu s'aligne sur le titre (après la tuile d'icône dans « Votre van »).
        document.addEventListener('pointerover', function (e) {
          var dd = e.target.closest && e.target.closest('.faq_dropdown, .tabs-component_dropdown');
          var p = dd && dd.querySelector('.k-apercu');
          var ti = dd && dd.querySelector('.faq_title, .tabs-component_toggle-title');
          if (!p || !ti || dd._kAl) return;
          dd._kAl = true;
          p.style.paddingLeft = '0px';
          p.style.paddingLeft = Math.max(0, Math.round(ti.getBoundingClientRect().left - p.getBoundingClientRect().left)) + 'px';
          // À droite, l'aperçu s'arrête où s'arrête la réponse (marge de faq_text dans Webflow, 16/12).
          var src = dd.querySelector('.faq_text, .tabs-component_rich-text p, .tabs-component_list p');
          p.style.paddingRight = src ? getComputedStyle(src).paddingRight : '0px';
          setTimeout(function () { dd._kAl = false; }, 1000);
        });
      }

      /* ---------- Bloc CTA « Comment obtenir un devis » : la carte se déplie ---------- */

      // Comme les volets de devis : la carte (photo comprise) part du coin supérieur droit et
      // se déplie ; le cadre blanc du texte arrive quand elle est assez grande, puis le titre
      // ligne par ligne, l'accroche et les boutons. Pour l'instant sur l'accueil seulement.
      var CTA = { pages: ['/'], duree: 1100, texte: 0.55, seuil: 0.4, echelle: 1.1, parallaxe: 4 };
      function ctaDeplie(gsap) {
        var page = location.pathname.replace(/\/+$/, '') || '/';
        if (CTA.pages.indexOf(page) < 0 || !('IntersectionObserver' in window)) return;
        $$('.ctaf_carte').forEach(function (carte) {
          if (excluded(carte) || !rendered(carte)) return;
          var img = carte.querySelector('.ctaf_img');
          // Parallaxe légère de la photo au scroll : agrandie de 10 %, elle glisse de ±4 %
          // dans son cadre (jamais de bord visible). Aussi quand la carte est déjà à l'écran.
          if (img && window.ScrollTrigger) {
            gsap.set(img, { scale: CTA.echelle, transformOrigin: '50% 50%' });
            gsap.fromTo(img, { yPercent: -CTA.parallaxe }, { yPercent: CTA.parallaxe, ease: 'none',
              scrollTrigger: { trigger: carte, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
          }
          if (inView(carte)) return;
          var texte = carte.querySelector('.ctaf_texte');
          if (!texte) return;
          var titre = texte.querySelector('.ctaf_titre');
          var suite = $$('.ctaf_accroche, .ctaf_actions > *', texte);
          var rayon = parseFloat(getComputedStyle(carte).borderTopLeftRadius) || 16;
          var b0 = carte.getBoundingClientRect();
          carte.setAttribute('data-k-cta', '');
          carte.style.clipPath = decoupe(coin(b0), b0, rayon);
          gsap.set(texte, { autoAlpha: 0, y: dist() });
          if (titre) gsap.set(titre, { autoAlpha: 0 });
          gsap.set(suite, { autoAlpha: 0, y: 14 });
          var anim = null, sp = null, fini = false, joue = false;
          var show = function () {
            if (fini) return; fini = true;
            if (anim) anim.cancel();
            if (sp) { sp.revert(); sp = null; }
            carte.style.clipPath = '';
            gsap.killTweensOf([texte, titre].concat(suite).filter(Boolean));
            if (img) gsap.killTweensOf(img, 'scale');
            if (img) gsap.set(img, { scale: window.ScrollTrigger ? CTA.echelle : 1 });
            gsap.set([texte, titre].concat(suite).filter(Boolean), { clearProps: 'opacity,visibility,transform' });
            done(carte);
          };
          var play = function () {
            if (joue || fini) return; joue = true;
            var b = carte.getBoundingClientRect();
            anim = carte.animate([{ clipPath: decoupe(coin(b), b, rayon) }, { clipPath: decoupe(b, b, rayon) }],
              { duration: CTA.duree, easing: MORPH.easeOuvre, fill: 'forwards' });
            if (img) gsap.fromTo(img, { scale: CTA.echelle + 0.12 }, { scale: window.ScrollTrigger ? CTA.echelle : 1, duration: 1.6, ease: 'power3.out' });
            var t0 = CTA.duree * CTA.texte / 1000;
            gsap.to(texte, { autoAlpha: 1, y: 0, duration: 0.7, ease: CFG.ease, delay: t0 });
            if (titre) gsap.delayedCall(t0 + 0.1, function () {
              if (fini) return;
              if (window.SplitText) {
                sp = masquer(window.SplitText.create(titre, { type: 'lines', mask: 'lines', reduceWhiteSpace: false }));
                gsap.set(sp.lines, { yPercent: DEPART });
                gsap.set(titre, { clearProps: 'opacity,visibility' });
                gsap.to(sp.lines, { yPercent: 0, duration: CFG.slow, ease: CFG.ease, stagger: CFG.stagger,
                  onComplete: function () { if (sp) { sp.revert(); sp = null; } } });
              } else gsap.fromTo(titre, { autoAlpha: 0, y: dist() }, { autoAlpha: 1, y: 0, duration: CFG.slow, ease: CFG.ease });
            });
            gsap.to(suite, { autoAlpha: 1, y: 0, duration: 0.6, ease: CFG.ease, delay: t0 + 0.32, stagger: 0.08 });
            gsap.delayedCall(Math.max(1.7, t0 + 1.4), show);
          };
          carte.setAttribute('data-k-pending', '');
          pending.push({ el: carte, play: play, show: show });
          // Déclenché quand 40 % de la carte sont à l'écran : le dépli se voit en entier.
          // On observe son parent : la carte découpée n'est presque pas « vue » par le navigateur.
          var repere = carte.parentElement && rendered(carte.parentElement) && getComputedStyle(carte.parentElement).display !== 'contents'
            ? carte.parentElement : (carte.closest('section') || carte);
          var o = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) { o.disconnect(); play(); } });
          }, { threshold: CTA.seuil });
          o.observe(repere);
        });
      }

      /* ---------- 19 : citation de l'accueil, ligne par ligne ---------- */

      function citation(gsap) {
        $$('.home_rea_une_citation').forEach(function (el) {
          if (excluded(el) || !rendered(el) || inView(el) || inRail(el)) return;
          if (window.SplitText) lignes(gsap, el); else monte(gsap, el);
        });
      }

      /* ---------- Fiche réalisation (0.9.8) ---------- */

      // Demande de Thomas (16/12, 13 h 30) : aligner la fiche sur le reste du site.
      // Hero : titre ligne par ligne puis le reste, comme l'accueil. Couverture : dépliée depuis son
      // coin supérieur droit (geste des volets, du bloc CTA et des pages formules), puis en parallaxe
      // sur ordinateur. Citation ligne par ligne, photos du rail révélées par un masque, en cascade.
      // Le titre du bloc kit et celui des autres réalisations passent par titres(), leurs lignes et
      // leurs cartes par cartes() (sélecteurs de CFG).
      var REA = { attente: 700, limite: 2200, deplie: 800, photo: 1000, echelle: 1.1, parallaxe: 4 };
      function ficheRea(gsap) {
        var classe = html.classList.contains('k-rea');
        var fin = function () { html.classList.remove('k-rea'); };
        var hero = document.querySelector('.rea-v2_hero');
        if (!hero || !rendered(hero)) { fin(); return; }
        var ease = 'cubic-bezier(.32,.72,0,1)';

        // Titre, sous-titre, « Le projet » et la fiche
        if (classe) {
          var h1 = hero.querySelector('.rea-v2_h1');
          var suite = $$('.rea-v2_titre > *, .rea-v2_hero-bas > *', hero).filter(function (el) { return el !== h1 && rendered(el); });
          if (h1 && window.SplitText) {
            var sp = masquer(window.SplitText.create(h1, { type: 'lines', mask: 'lines', reduceWhiteSpace: false }));
            gsap.set(sp.lines, { yPercent: DEPART });
            h1.style.visibility = 'visible'; // la photo peut retenir la classe k-rea jusqu'à 0,7 s
            gsap.to(sp.lines, { yPercent: 0, duration: 0.9, ease: CFG.ease, stagger: 0.08, onComplete: function () { sp.revert(); h1.style.visibility = ''; } });
          } else if (h1) gsap.from(h1, { autoAlpha: 0, y: 16, duration: CFG.slow, ease: CFG.ease, clearProps: 'opacity,visibility,transform' });
          suite.forEach(function (el, i) {
            gsap.from(el, { autoAlpha: 0, y: 12, duration: 0.7, ease: CFG.ease, delay: 0.15 + i * 0.1, clearProps: 'opacity,visibility,transform' });
          });
        }

        // Couverture
        var cadre = document.querySelector('.rea-v2_couverture-cadre');
        var img = cadre && $$('img', cadre).filter(rendered)[0];
        if (cadre && rendered(cadre)) {
          if (img && window.ScrollTrigger && mq(992)) {
            gsap.set(img, { scale: REA.echelle, transformOrigin: '50% 50%' });
            gsap.fromTo(img, { yPercent: -REA.parallaxe }, { yPercent: REA.parallaxe, ease: 'none',
              scrollTrigger: { trigger: cadre, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
          }
          var deplie = function () {
            var r = getComputedStyle(cadre).borderTopLeftRadius || '0px';
            cadre.animate([{ clipPath: 'inset(0% 0% 100% 100% round ' + r + ')' }, { clipPath: 'inset(0% 0% 0% 0% round ' + r + ')' }],
              { duration: REA.deplie, easing: ease, fill: 'backwards' });
            // « scale » seul : se combine avec la parallaxe, posée en « transform »
            if (img) img.animate([{ scale: '1.08' }, { scale: '1' }], { duration: REA.photo, easing: ease, fill: 'backwards' });
          };
          if (classe && inView(cadre) && cadre.animate) {
            var lance = false;
            var go = function () {
              if (lance) return;
              lance = true;
              // Trop tard (page très lente) : le secours CSS a déjà tout montré.
              if (html.classList.contains('k-rea') && ((window.performance && performance.now()) || 0) < REA.limite) deplie();
              fin();
            };
            setTimeout(go, REA.attente);
            if (!img || (img.complete && img.naturalWidth)) go();
            else if (img.decode) img.decode().then(go, go);
            else img.addEventListener('load', go);
          } else if (classe && cadre.animate) {
            // Sous la ligne de flottaison (mobile) : dépliée quand elle arrive à l'écran
            var r0 = getComputedStyle(cadre).borderTopLeftRadius || '0px';
            cadre.style.clipPath = 'inset(0% 0% 100% 100% round ' + r0 + ')';
            fin();
            var montre = function () { cadre.style.clipPath = ''; done(cadre); };
            track(cadre, function () { deplie(); montre(); }, montre);
          } else fin();
        } else fin();

        // Avis : la signature, puis la citation ligne par ligne
        var avis = document.querySelector('.rea-v2_avis');
        if (avis && rendered(avis) && !inView(avis)) {
          var lab = avis.querySelector('.rea-v2_label'), cit = avis.querySelector('.rea-v2_citation');
          if (lab && rendered(lab)) monte(gsap, lab);
          if (cit && rendered(cit)) { if (window.SplitText) lignes(gsap, cit); else monte(gsap, cit); }
        }

        // Rail photos : les photos à l'écran se révèlent par un masque, l'une après l'autre
        var wr = document.querySelector('.rea-v2_rail-wr');
        if (wr && rendered(wr) && !inView(wr)) {
          var vis = $$('.rea-v2_rail-img', wr).filter(function (i) {
            var r = i.getBoundingClientRect();
            return rendered(i) && r.left < window.innerWidth && r.right > 0;
          });
          if (vis.length) {
            var rad = getComputedStyle(vis[0]).borderRadius, round = rad && rad !== '0px' ? ' round ' + rad : '';
            gsap.set(vis, { clipPath: 'inset(100% 0% 0% 0%' + round + ')' });
            var montreRail = function () { gsap.set(vis, { clearProps: 'clipPath' }); done(wr); };
            track(wr, function () {
              gsap.to(vis, { clipPath: 'inset(0% 0% 0% 0%' + round + ')', duration: 1, ease: CFG.ease, stagger: 0.1, onComplete: montreRail });
            }, montreRail);
          }
          var ctrl = document.querySelector('.rea-v2_galerie .rea-v2_rail-controles');
          if (ctrl && rendered(ctrl) && !inView(ctrl)) monte(gsap, ctrl);
        }

        // Bloc kit et autres réalisations : surtitre et bouton (titres et cartes : voir CFG)
        $$('.rea-v2_kit-tete > .rea-v2_label, .rea-v2_kit-cta, .rea-v2_autres-cta').forEach(function (el) {
          if (rendered(el) && !inView(el) && !el.hasAttribute('data-k-pending')) monte(gsap, el);
        });
      }

      /* ---------- CTA final « Grand titre et pellicule » (0.9.8) ---------- */

      // Demande de Thomas (16/12, 13 h 30, bloc « Racontez-nous votre projet » des fiches réalisation,
      // valable partout où le composant « KAM / CTA final » est en variante 7) : les boutons arrivent
      // après le titre ; la photo du centre se déplie depuis son coin supérieur droit, les autres
      // glissent depuis le centre vers l'extérieur, en fondu (même geste que le hero des pages
      // formules) ; puis, au défilement, les photos décalées montent un peu plus vite que les autres.
      var PEL = { deplie: 750, photo: 900, glisse: 550, depart: 220, ecart: 110, decalage: 32, seuil: 0.3, parallaxe: 18 };
      function pellicule(gsap) {
        $$('.ctaf_pellicule').forEach(function (p) {
          if (excluded(p) || !rendered(p)) return;
          var items = $$('.ctaf_pellicule-item', p).filter(rendered);
          if (!items.length) return;
          var carte = p.closest('.ctaf_carte') || p.parentElement;
          var actions = carte && carte.querySelector('.ctaf_actions');
          if (actions && rendered(actions) && !inView(actions)) {
            gsap.set(actions, { autoAlpha: 0, y: dist() });
            var montreA = function () { gsap.set(actions, { clearProps: 'opacity,visibility,transform' }); done(actions); };
            track(actions, function () { gsap.to(actions, { autoAlpha: 1, y: 0, duration: CFG.slow, ease: CFG.ease, delay: 0.25, onComplete: montreA }); }, montreA);
          }
          // Parallaxe (768 px et plus) : en « transform », l'entrée passe par clip-path, scale et translate
          if (window.ScrollTrigger && gsap.matchMedia) {
            gsap.matchMedia().add('(min-width: 768px)', function () {
              items.forEach(function (it, i) {
                var a = i % 2 ? PEL.parallaxe : -PEL.parallaxe / 2;
                gsap.fromTo(it, { y: a }, { y: -a, ease: 'none',
                  scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
              });
            });
          }
          if (inView(p) || !p.animate) return;
          // Photo du centre : la plus proche du milieu de l'écran (la pellicule déborde sur mobile)
          var cx = window.innerWidth / 2;
          var centre = items.slice().sort(function (a, b) {
            var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
            return Math.abs(ra.left + ra.width / 2 - cx) - Math.abs(rb.left + rb.width / 2 - cx);
          })[0];
          var rayon = getComputedStyle(centre).borderTopLeftRadius || '0px';
          var coinFerme = 'inset(0% 0% 100% 100% round ' + rayon + ')';
          centre.style.clipPath = coinFerme;
          var autres = items.filter(function (x) { return x !== centre; });
          autres.forEach(function (it) { it.style.opacity = '0'; });
          var fini = false;
          var montre = function () {
            if (fini) return; fini = true;
            centre.style.clipPath = '';
            autres.forEach(function (it) { it.style.opacity = ''; });
            done(p);
          };
          p.setAttribute('data-k-pending', '');
          pending.push({ el: p, play: function () {}, show: montre });
          var o = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
              if (!e.isIntersecting) return;
              o.disconnect();
              var ease = 'cubic-bezier(.32,.72,0,1)';
              centre.animate([{ clipPath: coinFerme }, { clipPath: 'inset(0% 0% 0% 0% round ' + rayon + ')' }],
                { duration: PEL.deplie, easing: ease, fill: 'backwards' });
              var im = centre.querySelector('img');
              if (im) im.animate([{ scale: '1.08' }, { scale: '1' }], { duration: PEL.photo, easing: ease, fill: 'backwards' });
              var rc = centre.getBoundingClientRect(), c = rc.left + rc.width / 2;
              autres.map(function (it) { var r = it.getBoundingClientRect(); return { it: it, d: r.left + r.width / 2 - c }; })
                .sort(function (a, b) { return Math.abs(a.d) - Math.abs(b.d); })
                .forEach(function (x, i) {
                  var rang = Math.ceil((i + 1) / 2); // voisines d'abord, puis les photos du bord
                  var dx = x.d < 0 ? PEL.decalage : -PEL.decalage;
                  x.it.animate([{ opacity: 0, translate: dx + 'px 0' }, { opacity: 1, translate: '0 0' }],
                    { duration: PEL.glisse, delay: PEL.depart + (rang - 1) * PEL.ecart, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
                });
              montre();
            });
          }, { threshold: PEL.seuil });
          o.observe(p);
        });
      }

      /* ---------- 16 : cartes en cascade, par groupe ---------- */

      function cartes(gsap) {
        var groups = new Map();
        $$(CFG.cards).forEach(function (card) {
          if (excluded(card) || !rendered(card)) return;
          var parent = card.parentElement;
          if (!groups.has(parent)) groups.set(parent, []);
          groups.get(parent).push(card);
        });
        groups.forEach(function (cards) {
          var anchor = cards[0];            // parents parfois en display: contents
          if (inView(anchor)) return;
          gsap.set(cards, { autoAlpha: 0, y: dist() });
          // 216 : certains carrousels (f07, cartes chiffrées) réinitialisent leurs styles au
          // chargement et rendent les cartes visibles avant leur tour. On les remasque tant
          // que le groupe n'a pas été joué.
          var rejouer = function () {
            if (!anchor.hasAttribute('data-k-pending') || inView(anchor)) return;
            gsap.set(cards, { autoAlpha: 0, y: dist() });
          };
          [900, 2600].forEach(function (ms) { setTimeout(rejouer, ms); });
          var each = cards.length > 1 ? Math.min(CFG.stagger, CFG.staggerMax / (cards.length - 1)) : 0;
          var etape = cards[0].matches('.formule-etapes_carte');   // 224 : les étapes arrivent plus tôt et plus vite
          if (etape) each = Math.min(each, 0.06);
          var show = function () { gsap.set(cards, { clearProps: 'opacity,visibility,transform' }); done(anchor); };
          track(anchor, function () {
            // Si l'en-tête de la même section vient de partir (défilement rapide), les cartes
            // l'attendent : titre, texte et bouton d'abord, cartes ensuite.
            Promise.resolve().then(function () {
              var delai = 0, e = enteteJoue;
              if (e && Date.now() - e.at < 700) {
                var bloc = anchor.closest('section, [class*="padding-global"], [class*="container"]');
                if (bloc && bloc.contains(e.el)) delai = Math.max(0, 0.45 - (Date.now() - e.at) / 1000);
              }
              gsap.fromTo(cards, { autoAlpha: 0, y: dist() }, { autoAlpha: 1, y: 0, duration: CFG.slow, ease: CFG.ease, stagger: each, delay: etape ? 0 : delai, onComplete: show });
            });
          }, show);
        });
      }

      /* ---------- 17 : images éditoriales révélées par un masque ---------- */

      function images(gsap) {
        var minW = window.innerWidth * 0.3;
        $$('.main-wrapper img').forEach(function (img) {
          if (excluded(img) || !rendered(img) || inView(img) || inRail(img)) return;
          if (img.closest(CFG.cards) || img.closest('.home_hero, .ctaf_section, .rea-v2_couverture, .logo-marquee, .tabs-component_page-slot, [class*="hero"], [class*="marquee"]')) return;
          var r = img.getBoundingClientRect();
          if (r.width < minW || r.height < 160) return;
          var rad = getComputedStyle(img).borderRadius, round = rad && rad !== '0px' ? ' round ' + rad : '';
          var parent = img.parentElement, pcs = getComputedStyle(parent);
          var parentClips = pcs.overflow !== 'visible';
          // On observe le parent quand il a une boîte : une image masquée (surtout en position
          // absolue) n'est pas toujours vue à l'écran par le navigateur.
          var repere = pcs.display !== 'contents' && rendered(parent) ? parent : img;
          if (repere.hasAttribute('data-k-pending')) repere = img;
          gsap.set(img, { clipPath: 'inset(100% 0% 0% 0%' + round + ')', scale: parentClips ? 1.08 : 1 });
          // 214 : le dégradé posé sur la photo (frère « voile ») apparaissait avant elle.
          var voiles = [].filter.call(parent.children, function (c) { return c !== img && /voile|overlay/.test(c.className || ''); });
          if (voiles.length) gsap.set(voiles, { clipPath: 'inset(100% 0% 0% 0%' + round + ')' });
          var show = function () { gsap.set(img, { clearProps: 'clipPath,transform' }); if (voiles.length) gsap.set(voiles, { clearProps: 'clipPath' }); done(repere); };
          track(repere, function () {
            gsap.to(img, { clipPath: 'inset(0% 0% 0% 0%' + round + ')', scale: 1, duration: 1, ease: CFG.ease, onComplete: show });
            if (voiles.length) gsap.to(voiles, { clipPath: 'inset(0% 0% 0% 0%' + round + ')', duration: 1, ease: CFG.ease });
          }, show);
        });
      }

      /* ---------- 20 : étapes, le trait se remplit au scroll ---------- */

      function etapes(gsap) {
        if (!window.ScrollTrigger) return;
        [['.formule-etapes_grille', '.formule-etapes_carte'], ['.fiche-kit_devis-grid', '.fiche-kit_devis_item']].forEach(function (pair) {
          $$(pair[0]).forEach(function (grid) {
            if (excluded(grid) || !rendered(grid)) return;
            var items = $$(pair[1], grid).filter(rendered);
            if (!items.length) return;
            items.forEach(function (it) { it.classList.add('k-etape'); });
            var n = items.length;
            window.ScrollTrigger.create({
              trigger: grid, start: 'top 65%', end: 'bottom 40%', scrub: 0.5,   // 224 : le trait suit les cartes de plus près
              onUpdate: function (self) {
                items.forEach(function (it, i) {
                  it.style.setProperty('--k-fill', Math.max(0, Math.min(1, self.progress * n - i)).toFixed(3));
                });
              }
            });
          });
        });
      }

      /* ---------- 21 : icônes des engagements qui se tracent ---------- */

      // Retiré le 16/12 (13 h 24) à la demande de Thomas : les icônes restent telles quelles.
      // L'ancien code est dans l'historique du dépôt (KapamAnimations 0.9.5).

      /* ---------- 4, 6, 7, 8 : en-tête ---------- */

      function entete(motion) {
        var hw = document.querySelector('.header-wr');
        var ban = document.querySelector('.header_baner');
        if (hw && ban) html.style.setProperty('--k-bandeau', ban.getBoundingClientRect().height + 'px');

        // 6 : le menu déroulant de la page en cours est souligné
        // KAP-067 (22/12) : une seule rubrique soulignée. Les liens « En savoir plus » répétés dans plusieurs menus
        // (Contact, FAQ, Réalisations…) en soulignaient deux ou trois à la fois.
        var ici = location.pathname, RUBRIQUES = [
          [/^\/(amenagement\/|kit-amenagement-|amenagement-van-)/, 'aménagements'],
          [/^\/(boutique\/kits-amenagement|config-kits\/)/, 'nos kits'],
          [/^\/(vehicules-a-vendre|vans-amenages-a-vendre\/|realisations)/, 'nos vans'],
          [/^\/(boutique\/|config-options\/|offres-speciales\/)/, 'boutique']
        ], rub = RUBRIQUES.filter(function (r) { return r[0].test(ici); })[0];
        if (rub) $$('.nav_link.is-dropdown-toggle').forEach(function (t) {
          if (t.textContent.trim().toLowerCase().indexOf(rub[1]) === 0) t.classList.add('k-actif');
        });

        // 8 : rang de chaque lien du menu mobile, pour la cascade
        $$('.nav_content .is-nav-links > :not(.navbar_mobile-open)').forEach(function (el, i) { el.style.setProperty('--k-i', i); });
        var mc = document.querySelector('.nav_content .nav_mobile-contact');
        if (mc) mc.style.setProperty('--k-i', 8);

        // 7 : bascule du bouton et compteur qui grossit un instant
        var rempli = html.classList.contains('devis-rempli');
        new MutationObserver(function () {
          var r = html.classList.contains('devis-rempli');
          if (r !== rempli) { rempli = r; $$('.nav_devis-btn-wr').forEach(function (w) { flash(w, 'k-bascule', 400); }); }
        }).observe(html, { attributes: true, attributeFilter: ['class'] });
        $$('.devis-btn-number').forEach(function (n) {
          var avant = n.textContent;
          new MutationObserver(function () {
            var t = n.textContent;
            if (t === avant) return;
            var plus = parseInt(t, 10) > parseInt(avant, 10);
            avant = t;
            if (plus && motion) flash(n, 'k-pop', 450);
          }).observe(n, { childList: true, characterData: true, subtree: true });
        });

        // 4 : l'en-tête se replie (bandeau) puis se cache en descendant, revient en remontant
        if (!hw || !motion) return;
        var dernier = window.scrollY, attente = false;
        function ouvert() {
          if (document.querySelector('.nav_dropdown:hover')) return true;
          var rp = document.querySelector('.recherche-panneau');
          if (rp && shown(rp)) return true;
          return hw.contains(document.activeElement) && document.activeElement !== document.body;
        }
        function maj() {
          attente = false;
          if (!mq(768)) { html.classList.remove('k-entete-cache', 'k-entete-replie'); return; }
          var y = window.scrollY, d = y - dernier;
          if (Math.abs(d) < 4 && y > 80) return;
          html.classList.toggle('k-entete-replie', y > 80);
          if (d > 0 && y > 400 && !ouvert()) html.classList.add('k-entete-cache');
          else if (d < 0 || y <= 400) html.classList.remove('k-entete-cache');
          dernier = y;
        }
        window.addEventListener('scroll', function () { if (!attente) { attente = true; requestAnimationFrame(maj); } }, { passive: true });
        hw.addEventListener('mouseenter', function () { html.classList.remove('k-entete-cache'); });

        // Les blocs collants du site sont calés sous l'en-tête (galerie et comparatif des fiches
        // kit…) : ils le suivent quand il se replie ou se cache, au lieu de laisser un trou en haut.
        var collants = [];
        function relever() {
          collants.forEach(function (c) { c.el.style.top = ''; });
          var haut = hw.offsetHeight;
          collants = [];
          $$('.main-wrapper *').forEach(function (el) {
            var cs = getComputedStyle(el);
            if (cs.position !== 'sticky') return;
            var top = parseFloat(cs.top);
            if (isNaN(top) || top < haut - 8) return; // pas calé sous l'en-tête : on n'y touche pas
            if (cs.transitionDuration.split(',').every(function (d) { return parseFloat(d) === 0; })) {
              el.style.transition = 'top var(--k-base) var(--k-ease)';
            }
            collants.push({ el: el, ecart: top - haut });
          });
          caler();
        }
        function caler() {
          var cache = html.classList.contains('k-entete-cache'), replie = html.classList.contains('k-entete-replie');
          var bas = cache ? 0 : hw.offsetHeight - (replie && ban ? ban.offsetHeight : 0);
          collants.forEach(function (c) { c.el.style.top = (cache || replie) ? Math.round(bas + c.ecart) + 'px' : ''; });
        }
        new MutationObserver(caler).observe(html, { attributes: true, attributeFilter: ['class'] });
        var minuteur = null;
        window.addEventListener('resize', function () { clearTimeout(minuteur); minuteur = setTimeout(relever, 250); });
        if (window.requestIdleCallback) window.requestIdleCallback(relever, { timeout: 1500 }); else setTimeout(relever, 300);
      }

      /* ---------- 12 : logos qui défilent, liés à la compatibilité ---------- */

      function logos() {
        $$('.logo-marquee').forEach(function (m) {
          if (m.hasAttribute('data-k-lien')) return;
          m.setAttribute('data-k-lien', '');
          m.setAttribute('role', 'link');
          m.setAttribute('tabindex', '0');
          m.setAttribute('aria-label', 'Voir les véhicules compatibles');
          var aller = function () { location.href = '/compatibilite'; };
          m.addEventListener('click', aller);
          m.addEventListener('keydown', function (e) { if (e.key === 'Enter') aller(); });
        });
      }

      /* ---------- 14 : ancres, défilement doux et section repérée ---------- */

      function ancres() {
        window.addEventListener('click', function (e) {
          var a = e.target.closest && e.target.closest('a[href^="#"]');
          if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
          var id = a.getAttribute('href').slice(1);
          if (!id || !a.closest('.main-wrapper')) return;
          var cible = document.getElementById(decodeURIComponent(id));
          if (!cible) return;
          e.preventDefault();
          e.stopImmediatePropagation();
          var hw = document.querySelector('.header-wr');
          var haut = hw ? Math.max(0, Math.min(hw.getBoundingClientRect().bottom, 96)) : 0;
          var y0 = cible.getBoundingClientRect().top + window.scrollY;
          // 261, 262, 264 : en descendant au-delà de 400 px l'en-tête se replie une fois arrivé.
          // On ne réserve alors plus sa hauteur, sinon une bande vide reste au-dessus de la cible.
          var descend = y0 > window.scrollY + 4 && y0 > 400;
          // KAP-065 (22/12) : sur mobile l'en-tête ne se cache pas, sa hauteur reste réservée.
          if (descend && matchMedia('(min-width:768px)').matches) haut = 0;
          var marge = 32;
          if (cible.tagName === 'SECTION') {
            // le contenu (le titre), pas le haut de la section, arrive à 32 px du bord
            var tt = cible.querySelector('h1, h2, h3');
            if (tt) { var dh = tt.getBoundingClientRect().top + window.scrollY - y0; if (dh > 0 && dh < 400) marge = 32 - dh; }
          }
          var y = y0 - haut - marge;
          html.classList.remove('k-entete-cache');
          if (lenis) lenis.scrollTo(y, { duration: 1.1 });
          else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
          var titre = cible.matches('h1, h2, h3') ? cible : cible.querySelector('h2, h3');
          if (!titre) return;
          var dernierY = -1, stable = 0, t0 = Date.now();
          (function attendre() {
            if (Math.abs(window.scrollY - dernierY) < 1) stable++; else stable = 0;
            dernierY = window.scrollY;
            if (stable < 6 && Date.now() - t0 < 2000) return requestAnimationFrame(attendre);
            flash(titre, 'k-repere', 1900);
          })();
        }, true);
      }

      /* ---------- 30 à 33 : FAQ et accordéons à image ---------- */

      function accordeons(gsap, motion) {
        var interne = false;

        // 31 : une seule question ouverte par liste, et la question cliquée ne bouge pas
        // quand la réponse ouverte au-dessus se referme. FAQ seulement : sur les accordéons à image
        // (accueil), décaler la page faisait sauter l'image de gauche.
        document.addEventListener('click', function (e) {
          if (interne) return;
          var t = e.target.closest && e.target.closest('.faq_toggle');
          if (!t) return;
          var dd = t.closest('.faq_dropdown, .tabs-component_dropdown');
          var doc0 = t.getBoundingClientRect().top + window.scrollY;   // position dans la page, avant tout changement
          setTimeout(function () {
            if (dd && dd.classList.contains('is-open') && dd.classList.contains('faq_dropdown')) {
              var groupe = dd.closest('.faq_accordion') || (dd.parentElement && dd.parentElement.parentElement) || document;
              var autres = $$('.faq_dropdown.is-open', groupe).filter(function (x) { return x !== dd; });
              interne = true;
              autres.forEach(function (x) { var tg = x.querySelector('.faq_toggle'); if (tg) tg.click(); });
              interne = false;
            }
            // On compense seulement le décalage de mise en page, jamais le défilement de la personne.
            var avant = doc0, debut = performance.now();
            (function tenir() {
              var maintenant = t.getBoundingClientRect().top + window.scrollY;
              var d = maintenant - avant;
              if (Math.abs(d) > 0.5) {
                if (lenis) lenis.scrollTo(window.scrollY + d, { immediate: true, force: true });
                else window.scrollTo(window.scrollX, window.scrollY + d);
                avant = maintenant;
              }
              if (performance.now() - debut < 650) requestAnimationFrame(tenir);
            })();
          }, 0);
        }, true);

        // 32, 33 : trait qui glisse sur l'élément ouvert, image qui respire au changement
        $$('.tabs-component_page-slot').forEach(function (slot) {
          var trait = document.createElement('span');
          trait.className = 'k-trait';
          trait.setAttribute('aria-hidden', 'true');
          slot.classList.add('k-trait-hote');
          slot.appendChild(trait);
          var bloc = slot.parentElement, img = bloc && bloc.querySelector('.tabs-component_img');
          // Identité de l'image : attributs src/srcset (currentSrc change quand le navigateur prend une autre taille).
          var ident = function () { return img ? (img.getAttribute('src') || '') + '|' + (img.getAttribute('srcset') || '') : ''; };
          var actif = null, source = ident();
          function placer() {
            var o = slot.querySelector('.tabs-component_dropdown.is-open');
            if (!o) { trait.style.opacity = '0'; return; }
            trait.style.top = o.offsetTop + 'px';
            trait.style.height = o.offsetHeight + 'px';
            trait.style.opacity = '1';
            // Fondu seulement si l'image change vraiment (sur l'accueil, c'est toujours la même photo).
            var src = ident();
            if (o !== actif && actif !== null && img && motion && src !== source) {
              gsap.fromTo(img, { opacity: 0.6 }, { opacity: 1, duration: 0.5, ease: CFG.ease, clearProps: 'opacity' });
            }
            source = src;
            actif = o;
          }
          $$('.tabs-component_dropdown', slot).forEach(function (d) {
            new MutationObserver(function () { placer(); }).observe(d, { attributes: true, attributeFilter: ['class'] });
          });
          if (window.ResizeObserver) new ResizeObserver(placer).observe(slot);
          placer();
          if (actif === null) actif = false;
        });
      }

      /* ---------- 34 à 42 : « Mon devis » ---------- */

      // Écoutes posées dès l'exécution du script : en tête de page, elles passent avant celles
      // du script du devis (pied de page), ce qui permet d'animer la fermeture et le retrait.
      function anime() { return !!window.gsap && !reduce; }
      var boutonClic = null, dernierClic = null;
      function ecoutes() {
        // 34 : fermeture animée des deux volets (« Mon devis » et demande de devis)
        var passe = false;
        // Tous les volets latéraux (devis, Mon devis, compatibilités, comparateur), depuis KapamVolets 1.1.
        function volet(el) { var m = el && el.closest('.modal_van-compatible'); return m && m.querySelector('.modal-compat_carte') ? m : null; }
        function fermerAnime(m, suite) {
          if (!anime()) { suite(); return; }
          if (m._kMorph && m._kMorph.fermer(suite)) return; // retour vers le bouton de départ
          m.classList.add('k-volet-sort');
          setTimeout(function () { suite(); m.classList.remove('k-volet-sort'); }, 270);
        }
        window.addEventListener('click', function (e) {
          if (passe) return;
          var f = e.target.closest && e.target.closest('[data-modal-fermer]');
          var m = f && volet(f);
          if (!m || !shown(m)) return;
          e.preventDefault(); e.stopImmediatePropagation();
          fermerAnime(m, function () { passe = true; f.click(); passe = false; });
        }, true);
        window.addEventListener('keydown', function (e) {
          if (e.key !== 'Escape' || passe) return;
          var m = $$('.modal_van-compatible').filter(function (x) { return shown(x) && x.querySelector('.modal-compat_carte'); })[0];
          var f = m && m.querySelector('[data-modal-fermer]');
          if (!f) return;
          e.preventDefault(); e.stopImmediatePropagation();
          fermerAnime(m, function () { passe = true; f.click(); passe = false; });
        }, true);

        // 35, 42 : bouton d'ajout et point de départ de la modale du premier ajout
        function noter(e) {
          if (e.type === 'pointerdown') dernierClic = { x: e.clientX, y: e.clientY, t: Date.now() };
          if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
          var b = e.target.closest && e.target.closest('input[type="submit"], button, a');
          if (!b) return;
          var txt = (b.value || b.textContent || '').trim();
          if (/^Ajouter à mon devis(\s·.*)?$/.test(txt)) boutonClic = { el: b, t: Date.now() };
        }
        window.addEventListener('pointerdown', noter, true);
        window.addEventListener('keydown', noter, true);

        // 39 : retrait d'une ligne, qui se replie, puis « Annuler » pendant 5 s
        var passeRetrait = false;
        window.addEventListener('click', function (e) {
          if (passeRetrait) return;
          var MD = window.kapamMonDevis;
          var btn = e.target.closest && e.target.closest('.devis-recap_ligne [data-action="retirer"]');
          if (!btn || !MD || !MD.lignes) return;
          var ligne = btn.closest('.devis-recap_ligne');
          if (!ligne) return;
          // On garde l'état du devis tel qu'il est enregistré (éléments ajoutés et configuration),
          // pour le remettre à l'identique si la personne clique « Annuler ».
          var sauve = {};
          try { Object.keys(localStorage).forEach(function (k) { if (/^kapam\.(devis|config)\./.test(k)) sauve[k] = localStorage.getItem(k); }); } catch (err) { return; }
          e.preventDefault(); e.stopImmediatePropagation();
          var corps = ligne.closest('.devis-recap_corps');
          var suite = function () {
            passeRetrait = true; btn.click(); passeRetrait = false;
            setTimeout(function () { annuler(corps, sauve); }, 30);
          };
          if (!anime()) { suite(); return; }
          ligne.style.overflow = 'hidden';
          window.gsap.to(ligne, { height: 0, opacity: 0, marginTop: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0, duration: 0.28, ease: 'power2.in', onComplete: suite });
        }, true);
        function restaurer(sauve) {
          try {
            Object.keys(localStorage).forEach(function (k) { if (/^kapam\.(devis|config)\./.test(k) && !(k in sauve)) localStorage.removeItem(k); });
            Object.keys(sauve).forEach(function (k) { localStorage.setItem(k, sauve[k]); });
            // Le devis se met à jour sur l'évènement storage (celui des autres onglets).
            ['kapam.devis.v1', 'kapam.config.v1'].forEach(function (k) { window.dispatchEvent(new StorageEvent('storage', { key: k })); });
          } catch (err) { /* rien */ }
        }
        function annuler(corps, sauve) {
          if (!corps) return;
          var ancien = corps.querySelector('.k-annuler'); if (ancien) ancien.remove();
          var bar = document.createElement('div');
          bar.className = 'k-annuler';
          bar.setAttribute('role', 'status');
          var p = document.createElement('span');
          p.textContent = 'Élément retiré de votre devis.';
          var b = document.createElement('button');
          b.type = 'button';
          b.textContent = 'Annuler';
          bar.appendChild(p); bar.appendChild(b);
          // Si le volet s'est refermé (dernière ligne retirée), « Annuler » s'affiche à part.
          if (shown(corps)) {
            var liste = corps.querySelector('.devis-recap_liste');
            corps.insertBefore(bar, liste || corps.firstChild);
          } else {
            bar.classList.add('k-annuler-flottant');
            document.body.appendChild(bar);
          }
          var minuterie = setTimeout(function () { bar.remove(); }, 5000);
          b.addEventListener('click', function () { clearTimeout(minuterie); bar.remove(); restaurer(sauve); });
        }

        // 41 : envoi d'une demande, chargement dans le bouton puis coche tracée sur le message de réception
        window.addEventListener('submit', function (e) {
          var form = e.target;
          if (!form || !form.closest || !form.closest('.devis-drawer_form-block, .devis_overlay, .devis_boite')) return;
          var b = form.querySelector('[type="submit"]');
          if (!b) return;
          b.classList.add('k-envoi');
          var bloc = form.closest('.w-form') || form.parentElement;
          var fin = bloc && bloc.querySelector('.w-form-done'), rate = bloc && bloc.querySelector('.w-form-fail');
          var t0 = Date.now();
          (function guetter() {
            if (fin && shown(fin)) { b.classList.remove('k-envoi'); coche(fin); return; }
            if ((rate && shown(rate)) || Date.now() - t0 > 20000) { b.classList.remove('k-envoi'); return; }
            setTimeout(guetter, 150);
          })();
        }, true);
      }
      function coche(fin) {
        if (fin.querySelector('.k-coche')) return;
        fin.insertAdjacentHTML('afterbegin', '<svg class="k-coche" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="none" stroke="#1f7a4d" stroke-width="2"/><path d="M14 22.5l5.5 5.5L30 17" fill="none" stroke="#1f7a4d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>');
      }
      api._coche = coche;

      /* ---------- 34 bis : morphing ---------- */

      // Découpe (clip-path) qui ne laisse voir que le rectangle r, dans la boîte b.
      // rayon : un nombre, ou quatre (haut gauche, haut droit, bas droit, bas gauche).
      function decoupe(r, b, rayon) {
        var px = function (v) { return Math.round(v) + 'px'; };
        var ry = [].concat(rayon);
        if (ry.length < 4) ry = [ry[0], ry[0], ry[0], ry[0]];
        return 'inset(' + px(r.top - b.top) + ' ' + px(b.right - r.right) + ' ' + px(b.bottom - r.bottom) + ' ' + px(r.left - b.left) + ' round ' + ry.map(px).join(' ') + ')';
      }
      // Rayons des quatre coins d'un élément (feuille du bas sur mobile : coins du bas à 0).
      function rayons(el) {
        var cs = getComputedStyle(el);
        return ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius'].map(function (k) { return parseFloat(cs[k]) || 0; });
      }
      function couleur(el) {
        var c = getComputedStyle(el).backgroundColor;
        return /rgba\(.*,\s*0\)$|transparent/.test(c) ? null : c;
      }

      // Coin supérieur droit de l'écran : point de départ (et d'arrivée) des morphings.
      // b : boîte de référence (la place réservée à la barre de défilement n'en fait pas partie).
      function coin(b) { return { top: b.top, right: b.right, bottom: b.top, left: b.right }; }
      // Ouverture qui démarre tout de suite et se pose en douceur (pas de temps mort au début).
      var MORPH = { ouvre: 560, ferme: 360, contenu: 0.62, rayon: 32, easeOuvre: 'cubic-bezier(.32,.72,0,1)', easeFerme: 'cubic-bezier(.65,0,.35,1)' };

      // Le volet s'ouvre : une forme part du coin supérieur droit et grandit jusqu'au volet.
      // Le contenu n'arrive qu'une fois la forme presque à sa taille.
      function morphVolet(m) {
        var carte = m.querySelector(':scope > .modal-compat_carte') || m.querySelector('.modal-compat_carte'), ov = m.querySelector('.modal-compat_overlay');
        if (!carte) return;
        m.classList.add('k-morph');
        var rc = carte.getBoundingClientRect(), vue = m.getBoundingClientRect();
        var fond = couleur(carte) || '#fff';
        var rayonCarte = rayons(carte);
        var forme = document.createElement('div');
        forme.className = 'k-morphe';
        forme.style.background = fond;
        m.insertBefore(forme, carte);
        var dur = MORPH.ouvre, debut = Math.round(dur * MORPH.contenu);
        // forwards : la forme garde sa découpe finale jusqu'à son retrait.
        forme.animate([{ clipPath: decoupe(coin(vue), vue, MORPH.rayon) }, { clipPath: decoupe(rc, vue, rayonCarte) }],
          { duration: dur, easing: MORPH.easeOuvre, fill: 'forwards' });
        if (ov) ov.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease' });
        // La forme blanche reste sous le volet tant qu'il n'est pas entièrement opaque (sinon il clignote).
        carte.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: debut, easing: 'linear', fill: 'backwards' })
          .onfinish = function () { forme.remove(); };
        $$(':scope > *', carte).filter(shown).forEach(function (el, i) {
          el.animate([{ transform: 'translateY(14px)' }, { transform: 'none' }],
            { duration: 450, delay: debut + i * 50, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
        });
        // Fermeture : le contenu s'efface d'abord, puis la forme repart vers le coin.
        m._kMorph = {
          fermer: function (suite) {
            var rc2 = carte.getBoundingClientRect(), vue2 = m.getBoundingClientRect();
            var f = document.createElement('div');
            f.className = 'k-morphe';
            f.style.background = fond;
            m.insertBefore(f, carte);
            carte.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' });
            if (ov) ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MORPH.ferme, delay: 80, fill: 'forwards' });
            // fill both : découpée dès la première image, même pendant le délai (sinon flash blanc plein écran).
            f.animate([{ clipPath: decoupe(rc2, vue2, rayonCarte) }, { clipPath: decoupe(coin(vue2), vue2, MORPH.rayon) }],
              { duration: MORPH.ferme, delay: 80, easing: MORPH.easeFerme, fill: 'both' }).onfinish = function () {
              suite();
              f.remove();
              carte.getAnimations().forEach(function (x) { x.cancel(); });
              if (ov) ov.getAnimations().forEach(function (x) { x.cancel(); });
              m.classList.remove('k-morph');
            };
            m._kMorph = null;
            return true;
          }
        };
      }

      // « Comment fonctionne le devis Kapam ? » : la feuille monte du bas de Mon devis, sur un fond
      // assombri qui la détache du volet ; à la fermeture, elle redescend puis le fond s'efface.
      function infoDevis(motion) {
        $$('.devis-info').forEach(function (info) {
          var carte = info.closest('.modal-compat_carte');
          if (!carte) return;
          var fond = null, passe = false, sortie = false;
          var EASE_OUVRE = 'cubic-bezier(.32,.72,0,1)', EASE_FERME = 'cubic-bezier(.65,0,.35,1)';
          function ouvert() { return !info.hidden && getComputedStyle(info).display !== 'none'; }
          function retirerFond() { if (fond) { fond.remove(); fond = null; } }
          function ouvrir() {
            retirerFond(); sortie = false;
            info.getAnimations().forEach(function (a) { a.cancel(); });
            fond = document.createElement('div');
            fond.className = 'k-info-fond';
            fond.setAttribute('aria-hidden', 'true');
            carte.insertBefore(fond, info);
            if (!motion) return;
            fond.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
            info.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: 480, easing: EASE_OUVRE });
            // Le contenu arrive en cascade une fois la feuille bien engagée.
            Array.prototype.forEach.call(info.children, function (el, i) {
              el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: 420, delay: 180 + i * 45, easing: EASE_OUVRE, fill: 'backwards' });
            });
          }
          function fermer(suite) {
            if (!motion || sortie || !fond) { suite(); return; }
            sortie = true;
            fond.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards', easing: 'ease-in' });
            info.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(100%)' }], { duration: 280, easing: EASE_FERME, fill: 'forwards' })
              .onfinish = function () { suite(); };
          }
          var vu = ouvert();
          if (vu) ouvrir();
          new MutationObserver(function () {
            var v = ouvert();
            if (v && !vu) ouvrir();
            if (!v && vu) retirerFond();
            vu = v;
          }).observe(info, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
          // Croix et clic sur le fond : fermeture animée, avant le script du devis (écoute en capture).
          window.addEventListener('click', function (e) {
            if (passe || !ouvert()) return;
            var f = e.target.closest && e.target.closest('[data-action="fermer-info"]');
            if (!(f && info.contains(f)) && !(fond && e.target === fond)) return;
            e.preventDefault(); e.stopImmediatePropagation();
            var cible = f && info.contains(f) ? f : info.querySelector('[data-action="fermer-info"]');
            fermer(function () { passe = true; try { cible.click(); } finally { passe = false; } });
          }, true);
        });
      }

      function monDevis(gsap, motion) {
        var MD = window.kapamMonDevis;

        infoDevis(motion);

        // 38, 44, 48 : montants qui roulent (sous-total du volet, prix des fiches, total du configurateur)
        $$('[data-champ="total"], [data-barre="total"]').forEach(rouleur);

        // 42 : la modale du premier ajout part du bouton cliqué
        $$('.devis-onboarding').forEach(function (ob) {
          // On ne regarde que display : nos propres changements d'opacité ne doivent pas relancer l'animation.
          var affiche = function () { return getComputedStyle(ob).display !== 'none'; };
          var vu = affiche();
          new MutationObserver(function () {
            var v = affiche();
            if (v && !vu && motion) {
              var r = ob.getBoundingClientRect();
              var o = dernierClic && Date.now() - dernierClic.t < 3000 ? (dernierClic.x - r.left) + 'px ' + (dernierClic.y - r.top) + 'px' : '50% 50%';
              gsap.fromTo(ob, { scale: 0.6, autoAlpha: 0, transformOrigin: o }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: CFG.ease, clearProps: 'transform,opacity,visibility,transformOrigin' });
            }
            vu = v;
          }).observe(ob, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
        });

        // 34 bis : morphing des volets
        if (motion) $$('.modal_van-compatible').forEach(function (m) {
          if (!m.querySelector('.modal-compat_carte')) return;
          var vu = shown(m);
          new MutationObserver(function () {
            var v = shown(m);
            if (v && !vu) morphVolet(m);
            vu = v;
          }).observe(m, { attributes: true, attributeFilter: ['style', 'class'] });
        });

        // Menu mobile : le panneau grandit depuis le coin supérieur droit
        if (motion) $$('.nav_content').forEach(function (c) {
          var ouvert = c.classList.contains('is-open'), enCours = null;
          new MutationObserver(function () {
            var o = c.classList.contains('is-open');
            if (o === ouvert) return;
            ouvert = o;
            if (enCours) { (enCours._efface || []).forEach(function (x) { x.cancel(); }); enCours.cancel(); enCours = null; }
            c.classList.remove('k-menu-morph', 'k-menu-sort');
            if (o) {
              c.classList.add('k-menu-morph');
              var rc = c.getBoundingClientRect();
              enCours = c.animate([{ clipPath: decoupe(coin(rc), rc, MORPH.rayon) }, { clipPath: decoupe(rc, rc, 0) }],
                { duration: MORPH.ouvre, easing: MORPH.easeOuvre });
              enCours.onfinish = function () { enCours = null; setTimeout(function () { c.classList.remove('k-menu-morph'); }, 1200); };
            } else {
              c.classList.add('k-menu-sort');
              var rf = c.getBoundingClientRect();
              var efface = $$(':scope > *', c).map(function (x) { return x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: 'forwards' }); });
              enCours = c.animate([{ clipPath: decoupe(rf, rf, 0) }, { clipPath: decoupe(coin(rf), rf, MORPH.rayon) }],
                { duration: MORPH.ferme, delay: 80, easing: MORPH.easeFerme, fill: 'both' });
              enCours._efface = efface;
              enCours.onfinish = function () {
                // Le panneau repart hors écran d'un coup (il est entièrement découpé), puis on rend la main au site.
                c.style.transition = 'none';
                c.classList.remove('k-menu-sort');
                void c.offsetWidth;
                if (enCours) { (enCours._efface || []).forEach(function (x) { x.cancel(); }); enCours.cancel(); }
                enCours = null;
                requestAnimationFrame(function () { c.style.transition = ''; });
              };
            }
          }).observe(c, { attributes: true, attributeFilter: ['class'] });
        });

        // 40 : rien à faire en JS, la teinte suit aria-pressed (CSS)

        if (!MD || !MD.abonner || !MD.lignes) return;

        // 35, 289 : le bouton d'ajout confirme « Ajouté à votre devis » pendant 2 s, avec la coche
        // Phosphor (Regular, check). Sur un bouton <input> la coche est une image de fond placée
        // à gauche du texte ; sur un autre élément, c'est un SVG inséré devant le texte.
        var CHECK = 'M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34Z';
        function confirmer(b) {
          if (b.__kAjoute) return;
          b.__kAjoute = true;
          var estInput = b.tagName === 'INPUT';
          var cible = estInput ? null : (function trouver(n) { var k = [].filter.call(n.children, function (c) { return /Ajouter à mon devis/.test(c.textContent); })[0]; return k ? trouver(k) : n; })(b);
          var avant = estInput ? b.value : cible.textContent;
          var TXT = 'Ajouté à votre devis';
          var cs = getComputedStyle(b), fond = null, svg = null;
          if (estInput) {
            b.value = TXT;
            var cv = document.createElement('canvas').getContext('2d');
            cv.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
            var w = cv.measureText(TXT).width;
            fond = { i: b.style.backgroundImage, r: b.style.backgroundRepeat, s: b.style.backgroundSize, p: b.style.backgroundPosition };
            b.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="' + cs.color + '"><path d="' + CHECK + '"/></svg>') + '")';
            b.style.backgroundRepeat = 'no-repeat';
            b.style.backgroundSize = '20px 20px';
            b.style.backgroundPosition = 'calc(50% - ' + Math.round(w / 2 + 16) + 'px) center';
          } else {
            cible.textContent = TXT;
            svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('viewBox', '0 0 256 256'); svg.setAttribute('width', '20'); svg.setAttribute('height', '20');
            svg.setAttribute('fill', 'currentColor'); svg.setAttribute('aria-hidden', 'true');
            svg.style.cssText = 'flex:none;margin-right:8px;vertical-align:-4px';
            var pa = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pa.setAttribute('d', CHECK); svg.appendChild(pa);
            cible.insertBefore(svg, cible.firstChild);
          }
          b.classList.add('k-ajoute');
          setTimeout(function () {
            if (estInput) {
              b.value = avant;
              b.style.backgroundImage = fond.i; b.style.backgroundRepeat = fond.r; b.style.backgroundSize = fond.s; b.style.backgroundPosition = fond.p;
            } else { if (svg && svg.parentNode) svg.parentNode.removeChild(svg); cible.textContent = avant; }
            b.classList.remove('k-ajoute');
            b.__kAjoute = false;
          }, 2000);
        }

        // 38 : la ligne ajoutée est surlignée ; 35 : confirmation sur le bouton
        function cles() { return MD.lignes().map(function (l) { return l.cle + '|' + (l.quantite || 1); }); }
        var avant = cles();
        MD.abonner(function () {
          var apres = cles();
          var nouvelles = apres.filter(function (c) { return avant.indexOf(c) < 0; }).map(function (c) { return c.split('|')[0]; });
          avant = apres;
          if (!nouvelles.length) return;
          if (boutonClic && Date.now() - boutonClic.t < 2500) { confirmer(boutonClic.el); boutonClic = null; }
          requestAnimationFrame(function () {
            nouvelles.forEach(function (cle) {
              $$('.devis-recap_liste .devis-recap_ligne').forEach(function (l) {
                if (l.getAttribute('data-ligne') === cle) flash(l, 'k-nouvelle', 1700);
              });
            });
          });
        });
      }

      /* ---------- 43 à 45 : fiche kit ---------- */

      function ficheKit(gsap, motion) {
        var hote = document.querySelector('.k3f-hote');
        if (!hote) return;

        // 45 : le nom du coloris ou de la finition change en fondu
        // Les sélecteurs sont reconstruits à chaque choix : on écoute leur conteneur stable
        // et on compare les libellés d'un rendu à l'autre.
        $$('.k3f-selecteurs').forEach(function (zone) {
          var lire = function () { return $$('.k3f-choisi', zone).map(function (c) { return c.textContent; }); };
          var avant = lire();
          new MutationObserver(function () {
            var choisis = $$('.k3f-choisi', zone), apres = lire();
            if (motion) choisis.forEach(function (c, i) {
              if (avant[i] != null && avant[i] !== apres[i]) flash(c, 'k-fondu', 300);
            });
            avant = apres;
          }).observe(zone, { childList: true, characterData: true, subtree: true });
        });

        // Le moteur 3D se charge après ce script : on le lit au moment de s'en servir.
        var cv = function () { return hote.querySelector('canvas'); };

        // 44 : fondu de la 3D quand on change de finition ou de tissu
        window.addEventListener('click', function (e) {
          var T = window.__k3d;
          if (!motion || !T || !T.image) return;
          var b = e.target.closest && e.target.closest('.k3f-choix, .k3f-pastille');
          var c = cv();
          if (!b || !c || b.getAttribute('aria-pressed') === 'true' || !shown(c)) return;
          var url;
          try { url = T.image(1); } catch (err) { return; }
          if (typeof url !== 'string' || url.indexOf('data:') !== 0) return;
          // L'instantané se pose en position fixe sur la 3D : aucun parent n'est modifié.
          var r = c.getBoundingClientRect();
          var im = new Image();
          im.className = 'k-instantane';
          im.alt = '';
          im.src = url;
          im.style.left = r.left + 'px'; im.style.top = r.top + 'px';
          im.style.width = r.width + 'px'; im.style.height = r.height + 'px';
          im.style.borderRadius = getComputedStyle(c).borderRadius;
          document.body.appendChild(im);
          setTimeout(function () { im.style.opacity = '0'; }, 120);
          setTimeout(function () { im.remove(); }, 700);
        }, true);

        // 43 : un quart de tour lent à l'arrivée, arrêté dès qu'on touche la 3D
        if (!motion) return;
        var fini = false, arret = false;
        ['pointerdown', 'wheel', 'touchstart'].forEach(function (t) {
          hote.addEventListener(t, function (e) { if (e.isTrusted) arret = true; }, { capture: true, passive: true });
        });
        var essais = 0;
        (function attendre() {
          if (fini || arret || essais++ > 60) return;
          var c = cv();
          var F = window.kapamFiche3d;
          if (!F || !F.pret || !F.pret() || !c || !shown(c)) return setTimeout(attendre, 250);
          var r = c.getBoundingClientRect();
          var visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
          if (visible < r.height * 0.6) return setTimeout(attendre, 400);
          fini = true;
          setTimeout(function () { if (!arret) quartDeTour(c); }, 700);
        })();
        function quartDeTour(c) {
          var r = c.getBoundingClientRect();
          var x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
          var opts = function (x) { return { bubbles: true, cancelable: true, clientX: x, clientY: y0, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1 }; };
          var total = (Math.PI / 2) / 0.008;          // le moteur tourne de 0,008 rad par pixel
          var o = { d: 0 }, dernier = 0;
          c.dispatchEvent(new PointerEvent('pointerdown', opts(x0)));
          var tw = gsap.to(o, {
            d: total, duration: 2.6, ease: 'sine.inOut',
            onUpdate: function () {
              if (arret) { tw.kill(); fin(); return; }
              var x = x0 - o.d;
              if (Math.abs(o.d - dernier) >= 0.5) { c.dispatchEvent(new PointerEvent('pointermove', opts(x))); dernier = o.d; }
            },
            onComplete: fin
          });
          function fin() { var p = opts(x0 - o.d); p.buttons = 0; c.dispatchEvent(new PointerEvent('pointerup', p)); }
        }
      }

      /* ---------- 47, 48 : configurateur ---------- */

      function configurateur(gsap, motion) {
        // 48 : le total de la barre roule (rouleur posé par monDevis), sans agrandissement
        $$('[data-barre="total"]').forEach(rouleur);
        if (!motion) return;
        // 47 : glissement entre étapes, dans le sens du parcours
        var ordre = function (el) { return parseFloat(el.getAttribute('data-etape')) || 0; };
        var courant = $$('[data-etape]').filter(function (e) { return !e.classList.contains('masque'); }).map(ordre)[0] || 0;
        $$('[data-etape]').forEach(function (et) {
          var masque = et.classList.contains('masque');
          new MutationObserver(function () {
            var m = et.classList.contains('masque');
            if (m === masque) return;
            masque = m;
            if (m) return;
            var n = ordre(et), sens = n >= courant ? 1 : -1;
            courant = n;
            gsap.fromTo(et, { autoAlpha: 0, x: 32 * sens }, { autoAlpha: 1, x: 0, duration: 0.4, ease: CFG.ease, clearProps: 'opacity,visibility,transform' });
          }).observe(et, { attributes: true, attributeFilter: ['class'] });
        });
      }

      /* ---------- lancement ---------- */

      function boot() {
        try {
          var go = function () { try { start(); } catch (e) { fail(e); } };
          // polices et SplitText, jamais plus de 1,2 s d'attente en tout
          var lance = false, t0 = Date.now(), polices = !(document.fonts && document.fonts.ready);
          var once = function () { if (!lance) { lance = true; go(); } };
          var verif = function () {
            if (lance) return;
            if ((polices && window.SplitText) || Date.now() - t0 > 1200) once();
            else setTimeout(verif, 40);
          };
          if (!polices) document.fonts.ready.then(function () { polices = true; verif(); });
          verif();
        } catch (e) { fail(e); }
      }
      function fail(e) {
        try { api.revealAll(); } catch (_) {}
        html.classList.remove('k-intro', 'k-hf', 'k-rea', 'k-hx');
        if (window.console) console.warn('[KapamAnim] désactivé :', e);
      }

      safe('écoutes', ecoutes);
      safe('gouttière', function () {
        var verif = function () {
          var b = document.body, ho = getComputedStyle(html).overflowY, bo = b ? getComputedStyle(b).overflowY : '';
          html.classList.toggle('k-gouttiere', /hidden|clip/.test(ho) || /hidden|clip/.test(bo));
        };
        var mo = new MutationObserver(verif);
        mo.observe(html, { attributes: true, attributeFilter: ['class', 'style'] });
        var corps = function () { if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] }); };
        if (document.body) corps(); else document.addEventListener('DOMContentLoaded', corps);
      });
      // Cartes : dès que la page est lue (la flèche remplace « Voir le van » avant l'affichage)
      var pret = function () { safe('cartes van et réalisations', cartes2); safe('hero des formules', heroFormule); };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pret); else pret();
      window.addEventListener('load', function () { try { cartesVan(); } catch (e) {} });
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
      else boot();
    })();
  });
  lance('KapamKitsRail', function () {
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
  });
  lance('KapamRecette', function () {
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
  });
  lance('KapamBordABord', function () {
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
  });

  /* ---------- Pied de page : page lue en entier, avant les modules différés ---------- */
  function pied() {
    lance('MasquerBlogSansArticle', function () {
      /* MasquerBlogSansArticle 1.0.0 (pied de page). Masque les liens Blog et Guides tant qu'aucun article n'est publié.
         Ancien script de site Webflow « masquerblogsansarticle », chargé depuis :
         https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b1affab0f00645d2a33468a%2Fmasquerblogsansarticle-1.0.0.js
      */
      (function(){var c=document.querySelector('[data-compte="articles"]');if(!c)return;if(c.querySelectorAll('.w-dyn-item').length>0)return;document.querySelectorAll('[data-si-articles]').forEach(function(e){e.style.display='none';});})();
    });
    lance('KapamCtaVideo', function () {
      /* KapamCtaVideo 1.0.0 (pied de page). Vidéo du bandeau final « Commencez votre transformation ».
         Ancien script de site Webflow « kapamctavideo », chargé depuis :
         https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@0b844ec2dec08d0e41f7cf3fdc78c74bbecdf939/cta/cta-video.js
      */
      /*
       * Kapam · vidéo du bandeau final « Commencez votre transformation »
       *
       * Le composant Webflow « Final CTA 1 » affiche une vue aérienne fixe
       * (`.final-cta_type-1-img`). Ce script pose par-dessus une vidéo en boucle
       * (le van qui monte le lacet, prend l'épingle et redescend), servie par
       * jsDelivr depuis ce dossier, en 720p ou 1080p selon la taille du bandeau.
       *
       * - La vidéo ne se charge qu'à l'approche du bandeau, ne joue que quand il est
       *   visible, et n'apparaît (fondu court) qu'une fois la lecture lancée.
       * - L'image Webflow reste dessous : c'est elle qu'on voit si la vidéo ne se
       *   charge pas, si l'appareil demande de réduire les animations ou si le mode
       *   économie de données est actif.
       * - La carte blanche reste en HTML au-dessus (z-index 10), donc rien ne change
       *   pour le responsive.
       *
       * Les fichiers sont lus dans le même dossier que ce script : en épinglant le
       * script sur un commit, les vidéos le sont aussi.
       */
      (function () {
        'use strict';

        // Fusion du 15/12/2026 : dans le script unique, document.currentScript ne pointe plus
        // vers cta/. Les vidéos restent lues sur le commit où elles ont été publiées.
        var BASE = 'https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@0b844ec2dec08d0e41f7cf3fdc78c74bbecdf939/cta/';

        // Vidéos en 16:9 (1920 × 1080 à la source).
        var RATIO = 16 / 9;

        var VERSIONS = [
          { largeur: 1280, fichier: 'kapam-cta-van-720.mp4', av1: 'kapam-cta-van-720-av1.mp4' },
          { largeur: 1920, fichier: 'kapam-cta-van-1080.mp4', av1: 'kapam-cta-van-1080-av1.mp4' }
        ];

        // KAP-020 (22/12) : version AV1, 40 à 55 % plus légère à qualité égale, pour les navigateurs qui la lisent.
        var BASE_AV1 = 'https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@df8fa83d869828ecfeb20b806ed2027386b08299/cta/';

        // Cadrage : sur ordinateur, même bande que l'image fixe ; sur mobile, on
        // garde l'épingle et la route du van, à droite de l'image.
        var CADRAGE_ORDI = '50% 73%';
        var CADRAGE_MOBILE = '92% 50%';

        var MOBILE = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;
        var REDUIT = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

        function choisir(boite) {
          var r = boite.getBoundingClientRect();
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          var besoin = Math.max(r.width, r.height * RATIO) * dpr;
          for (var i = 0; i < VERSIONS.length; i++) {
            if (VERSIONS[i].largeur >= besoin * 0.9) return VERSIONS[i];
          }
          return VERSIONS[VERSIONS.length - 1];
        }

        function cadrer(video) {
          video.style.objectPosition = MOBILE && MOBILE.matches ? CADRAGE_MOBILE : CADRAGE_ORDI;
        }

        function jouer(video) {
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
        }

        function brancher(img) {
          if (img.getAttribute('data-cta-video')) return;
          img.setAttribute('data-cta-video', 'oui');
          var boite = img.parentElement;

          var video = document.createElement('video');
          video.className = 'kapam-cta-video';
          video.muted = true;
          video.defaultMuted = true;
          video.loop = true;
          video.playsInline = true;
          video.setAttribute('muted', '');
          video.setAttribute('playsinline', '');
          video.setAttribute('preload', 'none');
          video.setAttribute('aria-hidden', 'true');
          video.setAttribute('disablepictureinpicture', '');

          var s = video.style;
          s.position = 'absolute';
          s.top = '0';
          s.right = '0';
          s.bottom = '0';
          s.left = '0';
          s.width = '100%';
          s.height = '100%';
          s.objectFit = 'cover';
          s.zIndex = '1';
          s.pointerEvents = 'none';
          s.opacity = '0';
          s.transition = 'opacity .6s ease';
          cadrer(video);

          img.parentNode.insertBefore(video, img.nextSibling);

          // 17/12 : dans KAM / CTA final (.ctaf_media), la vidéo passait au-dessus de la carte de texte.
          // On la garde sous la carte : vidéo au niveau 0, carte de texte au niveau 2.
          if (img.closest && img.closest('.ctaf_media')) {
            s.zIndex = '0';
            var carte = img.closest('.ctaf_carte') || document;
            Array.prototype.forEach.call(carte.querySelectorAll('.ctaf_texte'), function (t) {
              if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
              t.style.zIndex = '2';
            });
          }

          var charge = false;
          function charger() {
            if (charge) return;
            charge = true;
            var v = choisir(boite);
            if (video.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably') {
              video.src = BASE_AV1 + v.av1;
              video.addEventListener('error', function secours(e) {
                e.stopImmediatePropagation();
                video.removeEventListener('error', secours, true);
                video.src = BASE + v.fichier; video.load(); jouer(video);
              }, true);
            } else video.src = BASE + v.fichier;
            video.load();
          }

          video.addEventListener('playing', function () { video.style.opacity = '1'; });
          video.addEventListener('error', function () {
            if (video.parentNode) video.parentNode.removeChild(video);
          });

          if (MOBILE && MOBILE.addEventListener) {
            MOBILE.addEventListener('change', function () { cadrer(video); });
          }

          if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entrees) {
              entrees.forEach(function (e) { if (e.isIntersecting) charger(); });
            }, { rootMargin: '800px 0px' }).observe(boite);

            new IntersectionObserver(function (entrees) {
              entrees.forEach(function (e) {
                if (e.isIntersecting) {
                  charger();
                  jouer(video);
                } else if (charge) {
                  video.pause();
                }
              });
            }, { threshold: 0.05 }).observe(boite);
          } else {
            charger();
            jouer(video);
          }
        }

        function demarrer() {
          if (REDUIT && REDUIT.matches) return;
          var c = navigator.connection;
          if (c && c.saveData) return;
          // 254 : sur la boutique des kits, le bandeau final utilise la classe .ctaf_img
          var sel = '.final-cta_type-1-img' + (/^\/boutique\/kits-amenagement\/?$/.test(location.pathname) ? ', .ctaf_media .ctaf_img' : '');
          var imgs = document.querySelectorAll(sel);
          Array.prototype.forEach.call(imgs, brancher);
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', demarrer);
        } else {
          demarrer();
        }
      })();
    });
    lance('KapamPrix', function () {
      /* KapamPrix 1.1.0 (pied de page). Format des prix [data-prix] (espaces, €).
         Ancien script de site Webflow « kapamprix », chargé depuis :
         https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b2085ff3e447753bdcaa2d4%2Fkapamprix-1.1.0.js
      */
      (function(){var f0=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0}),f2=new Intl.NumberFormat('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});function fmt(n){return n%1===0?f0.format(n):f2.format(n);}function run(){document.querySelectorAll('[data-prix]').forEach(function(e){if(e.getAttribute('data-prix-ok'))return;var t=e.getAttribute('data-prix')||'';if(t&&t.indexOf('{prix}')<0)return;if(e.hasAttribute('data-devis-ajouter'))return;var n=parseFloat((e.textContent||'').replace(/[^0-9.,-]/g,'').replace(',','.'));if(isNaN(n)){e.style.display='none';return;}e.textContent=(t||'{prix} €').replace('{prix}',fmt(n));e.setAttribute('data-prix-ok','1');});}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}})();
    });
    lance('KapamBandeau', function () {
      /* KapamBandeau 1.0.0 (pied de page). Bandeau du header : messages de la collection CMS Bandeau.
         Ancien script de site Webflow « kapambandeau », chargé depuis :
         https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@7e42f39edd0b978b936e2af3733191e50f5f685f/bandeau/bandeau.min.js
      */
      /* Kapam : bandeau du header (messages de la collection CMS « Bandeau »).
         Les messages sont lus sur la page technique /bandeau-messages (liste CMS filtrée sur
         « En ligne », triée par « Ordre »), gardés 10 min en sessionStorage, puis affichés
         dans [data-bandeau] du composant HEADER, en clonant le premier .header_baner_item.
         Affichage : tous côte à côte s'ils tiennent (3 au plus), sinon rotation un par un
         toutes les 5 s. Pause au survol et au focus clavier ; pas de rotation automatique
         si l'utilisateur a demandé de réduire les animations. */
      !function(){var e="kapamBandeau1",t="[data-bandeau].b-r ",n=document.createElement("style");function a(){var t=document.querySelector("[data-bandeau]");if(t){var n=t.querySelector(".header_baner_liste"),a=n&&n.querySelector(".header_baner_item");if(a){var r,o=a.cloneNode(!0),i=[],s=0,c=0,d=0,u=0,l=0,f=0,m=matchMedia("(prefers-reduced-motion: reduce)");i=[].slice.call(n.querySelectorAll(".header_baner_item")),s=i.length,t.addEventListener("mouseenter",function(){u=1}),t.addEventListener("mouseleave",function(){u=0}),t.addEventListener("focusin",function(e){l=1,t.classList.contains("b-r")&&v(i.indexOf(e.target.closest(".header_baner_item")))}),t.addEventListener("focusout",function(){l=0}),addEventListener("resize",function(){cancelAnimationFrame(r),r=requestAnimationFrame(function(){p()})}),document.fonts&&document.fonts.ready.then(function(){p(1)}),p(1);var h=null;try{h=JSON.parse(sessionStorage.getItem(e))}catch(e){}h&&h.m&&h.m.length&&y(h.m),(!h||Date.now()-h.d>6e5)&&fetch("/bandeau-messages",{credentials:"same-origin"}).then(function(e){return e.ok?e.text():""}).then(function(t){var n=function(e){var t=(new DOMParser).parseFromString(e,"text/html");return[].map.call(t.querySelectorAll("[data-bandeau-message]"),function(e){return{t:e.textContent.trim(),h:e.getAttribute("href")||""}}).filter(function(e){return e.t})}(t);if(n.length){try{sessionStorage.setItem(e,JSON.stringify({d:Date.now(),m:n}))}catch(e){}h&&JSON.stringify(h.m)===JSON.stringify(n)||y(n)}}).catch(function(){})}}function b(e){i.forEach(function(t){t.style.transition=e})}function v(e){if(!(e===c||e<0)){var t=i[e];t.style.transition="none",t.classList.remove("b-out"),t.offsetWidth,t.style.transition="",i[c].classList.remove("b-on"),i[c].classList.add("b-out"),t.classList.add("b-on"),c=e}}function p(e){var a=t.clientWidth;(a!==f||e)&&(f=a,clearInterval(d),d=0,t.classList.remove("b-r"),i.forEach(function(e){e.classList.remove("b-on","b-out")}),s>1&&(s>3||n.scrollWidth>n.clientWidth+1)&&(b("none"),t.classList.add("b-r"),c=0,i[0].classList.add("b-on"),t.offsetWidth,b(""),m.matches||(d=setInterval(function(){u||l||v((c+1)%s)},5e3))))}function y(e){var t=document.createDocumentFragment();i=e.map(function(e){var n=o.cloneNode(!0),a=n.querySelector("a");return a&&(a.textContent=e.t,e.h&&"#"!==e.h?a.setAttribute("href",e.h):a.removeAttribute("href")),t.appendChild(n),n}),n.innerHTML="",n.appendChild(t),s=i.length,p(1)}}n.textContent=t+".header_baner_liste{position:relative;display:block}"+t+".header_baner_item{position:absolute;inset:0;justify-content:center;opacity:0;transform:translateY(100%);transition:transform .35s ease,opacity .35s ease;pointer-events:none}"+t+".b-on{opacity:1;transform:none;pointer-events:auto}"+t+".b-out{transform:translateY(-100%)}@media (prefers-reduced-motion:reduce){[data-bandeau] .header_baner_item{transition:none!important}}",document.head.appendChild(n),"loading"===document.readyState?document.addEventListener("DOMContentLoaded",a):a()}();
    });
    lance('KapamDevisUnifie', function () {
      /* KapamDevisUnifie 1.0.0 (pied de page). Tous les boutons « Demander un devis » ouvrent le même formulaire. Doit être posé avant site.js (Nathan).
         Ancien script de site Webflow « kapamdevisunifie », chargé depuis :
         https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b20ea39e7e02a66d2817e97%2Fkapamdevisunifie-1.0.0.js
      */
      (function(){var D=document,F={'kit-diy':'devis-projet-kit-diy',atelier:'devis-projet-atelier','cle-en-main':'devis-projet-cle-en-main'};
      function menu(){var n=D.querySelector('.nav_content');n&&n.classList.remove('is-open');[].forEach.call(D.querySelectorAll('.nav_dropdown_list.is-open'),function(l){l.classList.remove('is-open')})}
      addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
      if(t.closest('.nav_content [data-devis-recap-ouvrir],.nav_content [data-devis-drawer]'))menu();
      var b=t.closest('[data-devis-ouvrir],.btn-devis-nav');
      if(!b||b.hasAttribute('data-devis-drawer')||b.closest('[data-devis],#devis-recap,#devis-drawer'))return;
      var k=window.kapamDevisDrawer;if(!k)return;
      e.preventDefault();e.stopImmediatePropagation();menu();k.ouvrir();
      var r=D.getElementById(F[b.getAttribute('data-devis-formule')]||'');if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}},true);
      function liens(){[].forEach.call(D.querySelectorAll('a[data-offre-slug]'),function(a){var s=a.getAttribute('data-offre-slug');if(s)a.setAttribute('href','/offres-speciales/'+s)})}
      D.readyState==='loading'?D.addEventListener('DOMContentLoaded',liens):liens()})();
    });
    lance('KapamBandeauDefile', function () {
      /* KapamBandeauDefile 1.0.0 (pied de page). Le bandeau remonte au défilement (classe html.kapam-defile).
         Ancien script de site Webflow « kapambandeaudefile », chargé depuis :
         https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b20f43ebe8296272ea6be18%2Fkapambandeaudefile-1.0.0.js
      */
      (function(){var H=document.documentElement,b;function maj(){b=b||document.querySelector('.header_baner');if(!b)return;H.style.setProperty('--kapam-bandeau',b.offsetHeight+'px');var s=window.scrollY>48;if(s!==H.classList.contains('kapam-defile'))H.classList.toggle('kapam-defile',s)}addEventListener('scroll',maj,{passive:true});addEventListener('resize',maj);if(document.readyState!=='loading')maj();else document.addEventListener('DOMContentLoaded',maj)})();
    });
    lance('KapamCartesChiffres', function () {
      /* KapamCartesChiffres 1.2.1 (pied de page). Cartes formules cliquables, arguments en grille sur ordinateur, compteurs animés.
         Ancien script de site Webflow « kapamcarteschiffres », chargé depuis :
         https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b212aa194abf2c17cfbae79%2Fkapamcarteschiffres-1.2.1.js
      */
      (()=>{addEventListener('load',()=>{const g=(el,b)=>{const s=el&&el.swiper;if(!s)return;const o=s.originalParams;o.breakpoints=Object.assign({},o.breakpoints,b);s.params.breakpoints=o.breakpoints;s.currentBreakpoint=null;s.setBreakpoint();s.update()};document.querySelectorAll('.formule_grid').forEach(w=>g(w.closest('.swiper'),{0:{slidesPerView:1.2,spaceBetween:16},768:{slidesPerView:3,spaceBetween:24}}));document.querySelectorAll('.swiper.is-argument').forEach(el=>{if(innerWidth<992||!el.swiper)return;el.swiper.destroy(false,true);el.classList.add('is-grille');const w=el.querySelector('.swiper-wrapper');if(w)w.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;transform:none'})});document.addEventListener('click',e=>{const c=e.target.closest('.formule_card,.swiper-slide.is-vente-van');if(!c||e.target.closest('a,button,.swiper-pagination'))return;const a=c.querySelector('a[href]:not([href="#"])');if(!a)return;if(e.metaKey||e.ctrlKey)window.open(a.href);else location.href=a.href});const t=[...document.querySelectorAll('.home_chiffre_title')];t.forEach(el=>{const x=el.closest('.home_chiffre_item');if(x&&/ann[ée]es/i.test(x.textContent))el.textContent=String(new Date().getFullYear()-2012)});if(!t.length||!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);const el=en.target,m=el.textContent.match(/^(\D*)(\d[\d\s  ]*\d|\d)(.*)$/s);if(!m)return;const n=parseInt(m[2].replace(/\D/g,''),10),sp=(m[2].match(/\D/)||[' '])[0],f=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,sp),t0=performance.now(),st=k=>{const p=Math.min(1,(k-t0)/1200),q=1-Math.pow(1-p,3);el.textContent=m[1]+f(Math.round(n*q))+m[3];if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.5});t.forEach(el=>io.observe(el))})();
    });
    lance('KapamSurvols', function () {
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
    });
    lance('KapamDevisMobile', function () {
      /* KapamDevisMobile 1.0.0 (pied de page). « Mon devis » sur téléphone (styles). Copie de webflow/devis-mobile.js de natanexus/kapam-configurateur@0cc5b7e.
         Ancien script de site Webflow « kapamdevismobile », chargé depuis :
         https://cdn.jsdelivr.net/gh/natanexus/kapam-configurateur@0cc5b7ef35dd8399dd4ff5ce00bebc35af3e675f/webflow/devis-mobile.js
      */
      /*
       * « Mon devis » (#devis-recap, composant FOOTER) sur téléphone. 15/12/2026, retour de Thomas sur iPhone (13 h 43).
       * Sous 768 px, la racine du site passe à 10,5 px et les classes du drawer sont en rem : textes à 7,9-9,2 px, croix de 16 px.
       * Ici, styles seulement (site.js n'est pas touché) : textes en px, cibles de 44 px, sous-total et « Envoyer ma demande »
       * collés en bas de la zone qui défile, au-dessus de l'indicateur d'accueil. Sur tous les écrans : une ligne sans visuel
       * garde une vignette grise, et la pose atelier une clé (icône Phosphor « wrench », licence MIT), au lieu de l'image cassée.
       * Chargé par le script enregistré KapamDevisMobile (Webflow, en-tête du site). À reprendre dans les classes Webflow un jour.
       */
      (() => {
        if (document.getElementById('kapam-devis-mobile')) return
        const s = document.createElement('style')
        s.id = 'kapam-devis-mobile'
        s.textContent = `
      #devis-recap .devis-recap_image:not([src]) { content: url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 64"%3E%3Crect width="76" height="64" fill="%23edece6"/%3E%3C/svg%3E'); }
      #devis-recap [data-ligne="montage"] .devis-recap_image:not([src]) { content: url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 76 64"%3E%3Crect width="76" height="64" fill="%23edece6"/%3E%3Cpath transform="translate%2824 18%29 scale%28.109375%29" fill="%230c0a09" d="M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z"/%3E%3C/svg%3E'); }
      @media (hover: none) {
        #devis-recap .modal-compat_fermer:focus { outline: none; }
      }
      @media (max-width: 767px) {
        #devis-recap .modal-compat_carte.is-devis { padding: 16px 20px 0; row-gap: 16px; }
        #devis-recap .modal-compat_header.is-devis, #devis-recap .modal-compat_header { align-items: center; }
        #devis-recap .modal-compat_titre.is-devis { font-size: 26px; line-height: 1.15; }
        #devis-recap .modal-compat_fermer { width: 44px; height: 44px; padding: 10px; margin: -10px -10px -10px 0; box-sizing: border-box; color: #0c0a09; }
        #devis-recap .devis-recap_corps, #devis-recap .devis-recap_liste { row-gap: 20px; }
        #devis-recap .devis-recap_info { padding: 12px 14px; }
        #devis-recap .devis-recap_texte, #devis-recap .devis-recap_lien { font-size: 14px; line-height: 1.45; }
        #devis-recap .devis-recap_ligne { padding-top: 20px; row-gap: 10px; }
        #devis-recap .devis-recap_item { column-gap: 14px; }
        #devis-recap .devis-recap_image { width: 64px; height: 64px; border-radius: 8px; }
        #devis-recap .devis-recap_titre { font-size: 15px; line-height: 1.35; }
        #devis-recap .devis-recap_detail { font-size: 13px; line-height: 1.4; }
        #devis-recap .devis-recap_prix { font-size: 15px; line-height: 1.4; }
        #devis-recap .devis-recap_indicatif, #devis-recap .devis-recap_quantite-label { font-size: 13px; line-height: 1.4; }
        #devis-recap .devis-recap_modifier { font-size: 13px; line-height: 1.4; text-decoration: underline; text-underline-offset: 2px; display: inline-flex; align-items: center; min-height: 32px; }
        #devis-recap .devis-recap_retirer { width: 20px; height: 20px; margin-top: 0; position: relative; }
        #devis-recap .devis-recap_retirer::after { content: ""; position: absolute; inset: -12px; }
        #devis-recap .devis-recap_stepper-btn { width: 36px; height: 36px; position: relative; justify-content: center; align-items: center; }
        #devis-recap .devis-recap_stepper-btn::after { content: ""; position: absolute; inset: -4px; }
        #devis-recap .devis-recap_valeur { font-size: 15px; min-width: 24px; text-align: center; }
        #devis-recap .devis-recap_alerte-titre { font-size: 14px; }
        #devis-recap .devis-recap_ajouter-label { font-size: 13px; line-height: 1.4; }
        #devis-recap .devis-recap_lien-fort { font-size: 15px; min-height: 44px; display: inline-flex; align-items: center; }
        /* Pied collé en bas de la zone qui défile : sous-total, puis le bouton d'envoi */
        #devis-recap .devis-drawer_divider { display: none; }
        #devis-recap .devis-recap_total { position: sticky; z-index: 1; bottom: calc(104px + env(safe-area-inset-bottom, 0px)); background: #fff; border-top: 1px solid #dbd8cd; padding: 12px 0 4px; row-gap: 2px; }
        #devis-recap .devis-recap_total-rang { font-size: 17px; line-height: 1.4; }
        #devis-recap .devis-recap_mention { font-size: 12px; line-height: 1.4; }
        #devis-recap .devis-drawer_cta { position: sticky; z-index: 1; bottom: 0; background: #fff; box-sizing: border-box; height: calc(104px + env(safe-area-inset-bottom, 0px)); padding: 8px 0 calc(16px + env(safe-area-inset-bottom, 0px)); margin-top: -20px; display: flex; flex-direction: column; row-gap: 8px; }
        #devis-recap .devis-recap_envoyer { font-size: 17px; min-height: 52px; padding: 12px 24px; box-sizing: border-box; }
        #devis-recap .devis-drawer_note { font-size: 13px; line-height: 20px; margin: 0; text-align: center; }
      }
      `
        document.head.appendChild(s)
      })()
    });
    lance('KapamAuditMobile', function () {
      /* KapamAuditMobile 1.1.0 (pied de page). Audit mobile : FAQ « Voir plus », pastilles de la FAQ et de Contact.
         Ancien script de site Webflow « kapamauditmobile », chargé depuis :
         https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b214aa0cc8c2245e2eeeb60%2Fkapamauditmobile-1.1.0.js
      */
      (()=>{document.querySelectorAll('.contact_segment_item[for=""]').forEach(l=>l.removeAttribute('for'));
      document.addEventListener('click',e=>{const a=e.target.closest('.faq-pastilles a[href^="#"]');const c=a&&document.getElementById(a.getAttribute('href').slice(1));if(!c)return;e.preventDefault();e.stopPropagation();const h=document.querySelector('.header-wr');const o=(h&&getComputedStyle(h).position==='fixed'?h.getBoundingClientRect().bottom:0)+16;scrollTo({top:c.getBoundingClientRect().top+scrollY-o,behavior:'smooth'});history.replaceState(null,'','#'+c.id)},true);
      const go=()=>{if(!matchMedia('(max-width: 767px)').matches)return;
      if(/^\/amenagement\/formules?-/.test(location.pathname)){document.querySelectorAll('.faq_component .faq_accordion.w-dyn-items').forEach(liste=>{const items=[...liste.children];if(items.length<=5||liste.dataset.replie)return;liste.dataset.replie='1';items.slice(5).forEach(it=>it.classList.add('est-replie'));const b=document.createElement('button');b.type='button';b.className='button-primary w-variant-6cb2253b-e873-fa7d-feef-473a56951d8f faq-voir-plus';b.innerHTML='<div>Voir plus</div>';b.addEventListener('click',()=>{items.forEach(it=>it.classList.remove('est-replie'));b.remove()});(liste.closest('.faq_accordion.w-dyn-list')||liste).after(b)})}
      const slot=document.querySelector('.faqpage_slot');if(slot&&!slot.querySelector('.faq-pastilles')){const nav=document.createElement('nav');nav.className='faq-pastilles';nav.setAttribute('aria-label','Catégories de questions');slot.querySelectorAll('.faq-page_wr').forEach((bloc,i)=>{const t=bloc.querySelector('.faq-page-title');if(!t)return;if(!bloc.id)bloc.id='faq-categorie-'+(i+1);const a=document.createElement('a');a.href='#'+bloc.id;a.textContent=t.textContent.trim();nav.append(a)});if(nav.children.length>1)slot.prepend(nav)}};
      document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go()})();
    });
    lance('KapamCartesFormule', function () {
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
    });
    lance('KapamVoletDevis', function () {
      /* KapamVoletDevis 1.4.0 (pied de page). Volet « Demander un devis » (#devis-drawer) : ce qui lui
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
         - 1.3.0 (16/12/2026, parcours de devis validé par Thomas à 13 h 51, planche « DevisPropose ») :
           · libellés visibles au-dessus des champs, « (facultatif) » sur Nom et Véhicule ;
           · erreurs en français sous le champ, défilement jusqu'à la première ; contrôle souple du
             téléphone (indicatif accepté) et du code postal (4 à 10 caractères), car Kapam reçoit aussi
             des demandes de l'étranger ;
           · formule cochée selon la page (fiches kit, pages formules) ou, depuis « Mon devis », selon
             les lignes (montage atelier : Kit posé en atelier, sinon Kit à monter) ;
           · bloc « Votre sélection » (lignes de Mon devis, total indicatif, Modifier) et récapitulatif
             joint à la demande quel que soit le bouton qui ouvre le volet ;
           · véhicule repris de la ligne du configurateur ou du module de compatibilité ; obligatoire
             quand une ligne de fiche kit n'a pas de véhicule (« Véhicule à préciser » dans Mon devis) ;
           · confirmation : « Demande envoyée », message de la formule tiré du CMS Formules (via
             window.kapamDevis.formules), rappel de ce qui est parti, Fermer et « Voir nos réalisations » ;
             le formulaire repart à zéro à la fermeture ;
           · « Mon devis » : « · » au lieu de « — » dans le nom des lignes ;
           · premier ajout : « Voir mon devis » en bouton plein, « Continuer mes choix » en lien.
         - 1.4.0 (16/12/2026, variante B des fiches kit validée par Thomas à 15 h 22) : le véhicule choisi
           sur une fiche kit (KapamFicheKit, kapam.fiche.vehicules) s'affiche sur la ligne du kit dans
           Mon devis (« Véhicule : … » au lieu de « Véhicule à préciser »), sert à remplir le menu Véhicule
           du volet et part dans le récapitulatif joint à la demande.
           Les textes fixes (accroche, note sous le bouton, « Demander un devis » dans Mon devis,
           « Continuer mes choix ») sont dans le composant FOOTER du Designer, pas ici.
      */
      (function () {
        var D = document, W = window;
        var NB = ' ';
        var s = D.createElement('style');
        s.id = 'kapam-volet-devis';
        // Le volet « Venir voir ce van » (#visite-van, f18) partage la mise en forme des champs et du défilement.
        var DV = ':is(#devis-drawer,#visite-van)';
        var G = DV + ' .devis-drawer_groupe:has(>.kp-champ)';
        s.textContent =
          '@media (min-width:768px){' +
            DV + ' .modal-compat_carte.is-devis{max-width:560px}' +
            G + '{display:grid;grid-template-columns:1fr 1fr;gap:14px}' +
            G + '>*{margin:0}' +
            G + '>:is(.devis-drawer_label,.kp-champ.is-large){grid-column:1/-1}' +
            DV + ' .modal-compat_scroll::-webkit-scrollbar-track{margin:16px 0}' +
            DV + ' .modal-compat_scroll{' +
              'margin-right:-2rem;padding-right:calc(2rem - 12px);margin-bottom:-2rem;padding-bottom:56px;' +
              'scrollbar-gutter:stable;' +
              '-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 56px),transparent),linear-gradient(#000,#000);' +
              'mask-image:linear-gradient(to bottom,#000 calc(100% - 56px),transparent),linear-gradient(#000,#000);' +
              '-webkit-mask-size:calc(100% - 12px) 100%,12px 100%;mask-size:calc(100% - 12px) 100%,12px 100%;' +
              '-webkit-mask-position:left top,right top;mask-position:left top,right top;' +
              '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}' +
          '}' +
          'input[type=radio]:focus-visible,input[type=checkbox]:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}' +
          /* Champs : libellé au-dessus, erreur dessous */
          DV + ' .kp-champ{display:flex;flex-direction:column;gap:6px;min-width:0}' +
          '@media (max-width:767px){' + DV + ' .kp-champ{margin-bottom:12px}}' +
          DV + ' .kp-champ>input,' + DV + ' .kp-champ>select{margin:0;width:100%}' +
          DV + ' .kp-champ_label{display:block;margin:0;font-size:14px;line-height:1.3;font-weight:500;color:#44403c}' +
          DV + ' .kp-champ_label span{font-weight:400;color:#78716c}' +
          DV + ' .kp-erreur{margin:4px 0 0;font-size:13px;line-height:1.4;color:#b91c1c}' +
          DV + ' .kp-champ .kp-erreur{margin:0}' +
          DV + ' .kp-erreur[hidden]{display:none}' +
          DV + ' input[aria-invalid=true],' + DV + ' select[aria-invalid=true]{border-color:#b91c1c}' +
          /* Votre sélection */
          '#devis-drawer .kp-selection{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 20px;padding:12px 14px;border-radius:8px;background:#f5f3ee;font-size:14px;line-height:1.4;color:#44403c}' +
          '#devis-drawer .kp-selection[hidden]{display:none}' +
          '#devis-drawer .kp-selection b{font-weight:500;color:#0c0a09}' +
          '#devis-drawer .kp-selection button{flex:none;padding:0;border:0;background:none;font:inherit;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px;cursor:pointer;min-height:32px}' +
          /* Confirmation */
          '#devis-drawer .kp-titre-ok{display:inline-flex;align-items:center;gap:8px}' +
          '#devis-drawer .kp-titre-ok svg{width:24px;height:24px;flex:none;fill:currentColor}' +
          '#devis-drawer .kp-confirmation{display:flex;flex-direction:column;gap:20px;text-align:left}' +
          '#devis-drawer .kp-confirmation_texte{margin:0;font-size:14px;line-height:1.55;color:#0c0a09}' +
          '#devis-drawer .kp-confirmation_recap{display:flex;flex-direction:column;gap:4px;padding:14px 16px;border-radius:8px;background:#f5f3ee;font-size:14px;line-height:1.45;color:#0c0a09}' +
          '#devis-drawer .kp-confirmation_recap b{font-weight:500}' +
          '#devis-drawer .kp-confirmation_recap .kp-sourdine{color:#57534e}' +
          '#devis-drawer .kp-confirmation_actions{display:flex;flex-wrap:wrap;align-items:center;gap:16px}' +
          '#devis-drawer .kp-confirmation_fermer{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border:1px solid #0c0a09;border-radius:8px;background:#fff;font:inherit;font-size:15px;font-weight:500;color:#0c0a09;cursor:pointer}' +
          '#devis-drawer .kp-confirmation_fermer:hover{background:#f5f3ee}' +
          '#devis-drawer .kp-confirmation_lien{font-size:15px;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px}' +
          '#devis-drawer .w-form-done.kp-ok{padding:0;background:none;text-align:left}' +
          '#devis-drawer .w-form-done.kp-ok>:not(.kp-confirmation){display:none}' +
          /* Mon devis : véhicule à préciser sur une ligne de fiche kit */
          '#devis-recap .kp-ligne-vehicule{margin:0;font-size:13px;line-height:1.4;color:#57534e}' +
          /* Premier ajout : « Voir mon devis » plein, « Continuer mes choix » en lien */
          '#devis-onboarding [data-devis-recap-ouvrir]{order:-1;background-color:#0c0a09!important;border-color:#0c0a09!important;color:#fff!important}' +
          '#devis-onboarding [data-onboarding-fermer]:not([data-devis-recap-ouvrir]){background:none!important;border-color:transparent!important;box-shadow:none!important;padding-left:4px!important;padding-right:4px!important;color:#0c0a09!important;text-decoration:underline 1px;text-underline-offset:3px}';
        D.head.appendChild(s);

        var drawer = D.getElementById('devis-drawer');
        var form = drawer && drawer.querySelector('form');
        if (!form) return;
        var done = drawer.querySelector('.w-form-done');
        var titre = drawer.querySelector('#devis-drawer-titre');
        var accroche = drawer.querySelector('.modal-compat_sous-titre');
        var $ = function (n) { return form.querySelector('[name="' + n + '"]'); };
        var radios = [].slice.call(form.querySelectorAll('input[name="Projet"]'));
        var selVehicule = $('Vehicule');
        var CLE_COMPAT = 'kapam.compat.vehicule';

        function el(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
        function lignesDevis() { try { return (W.kapamMonDevis && W.kapamMonDevis.lignes && W.kapamMonDevis.lignes()) || []; } catch (e) { return []; } }
        function euros(n) { return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n) + NB + '€'; }
        function resume(lignes) {
          var n = lignes.length, total = 0, manque = false;
          lignes.forEach(function (l) { var m = Number(l.montant); if (l.montant == null || isNaN(m)) manque = true; else total += m * (l.quantite || 1); });
          return n + (n > 1 ? ' éléments' : ' élément') + (manque ? '' : ' · ' + euros(Math.round(total)) + ' indicatif');
        }

        /* ---------- Libellés visibles et zones d'erreur ---------- */
        var CHAMPS = [['Prenom', 'Prénom'], ['Nom', 'Nom'], ['Email', 'Adresse mail', 0, 1], ['Telephone', 'Téléphone'], ['Code-postal', 'Code postal'], ['Vehicule', 'Votre véhicule', 1, 1]];
        var erreurs = {};
        function zoneErreur(id, apres) {
          var p = el('p', 'kp-erreur'); p.id = id + '-erreur'; p.hidden = true; p.setAttribute('aria-live', 'polite');
          apres.parentNode.insertBefore(p, apres.nextSibling);
          return p;
        }
        CHAMPS.forEach(function (c) {
          var input = $(c[0]); if (!input || input.closest('.kp-champ')) return;
          if (!input.id) input.id = 'devis-' + c[0].toLowerCase();
          var bloc = el('div', 'kp-champ' + (c[3] ? ' is-large' : ''));
          var lab = el('label', 'kp-champ_label', c[1]); lab.htmlFor = input.id;
          if (c[2]) { var f = el('span', 'kp-facultatif', ' (facultatif)'); lab.appendChild(f); }
          input.parentNode.insertBefore(bloc, input);
          bloc.appendChild(lab); bloc.appendChild(input);
          if (input.tagName === 'INPUT') input.removeAttribute('placeholder');
          erreurs[c[0]] = zoneErreur(input.id, input);
          input.setAttribute('aria-describedby', input.id + '-erreur');
        });
        if (radios.length) {
          var derniere = radios[radios.length - 1].closest('label') || radios[radios.length - 1];
          erreurs.Projet = zoneErreur('devis-projet', derniere);
          radios.forEach(function (r) { r.setAttribute('aria-describedby', 'devis-projet-erreur'); });
        }
        var accord = $('Consentement');
        if (accord) { erreurs.Consentement = zoneErreur('devis-rgpd', accord.closest('label') || accord); accord.setAttribute('aria-describedby', 'devis-rgpd-erreur'); }

        /* ---------- Contrôles (souples : demandes de l'étranger acceptées) ---------- */
        function message(nom) {
          var i = $(nom); if (!i) return '';
          var v = (i.value || '').trim();
          switch (nom) {
            case 'Projet': return radios.some(function (r) { return r.checked; }) ? '' : 'Choisissez une formule.';
            case 'Prenom': return v ? '' : 'Indiquez votre prénom.';
            case 'Nom': return v ? '' : 'Indiquez votre nom.';
            case 'Email': return !v ? 'Indiquez votre adresse mail.' : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Adresse mail incomplète.');
            case 'Telephone': var n = v.replace(/\D/g, '').length; return /^\+?[\d\s.\-()\/]+$/.test(v) && n >= 8 && n <= 15 ? '' : 'Indiquez un numéro de téléphone valide.';
            case 'Code-postal': return /^[A-Za-z0-9][A-Za-z0-9 \-]{2,8}[A-Za-z0-9]$/.test(v) ? '' : 'Indiquez votre code postal.';
            case 'Vehicule': return i.required && !v ? 'Choisissez votre véhicule, ou «' + NB + 'Autre / pas encore choisi' + NB + '».' : '';
            case 'Consentement': return i.checked ? '' : 'Cochez la case pour envoyer.';
          }
          return '';
        }
        var NOMS = ['Projet', 'Prenom', 'Nom', 'Email', 'Telephone', 'Code-postal', 'Vehicule', 'Consentement'];
        function maj(nom) {
          var m = message(nom);
          (nom === 'Projet' ? radios : [$(nom)]).forEach(function (i) { if (i) i.setCustomValidity(m); });
          return m;
        }
        function montrer(nom, m) {
          var z = erreurs[nom]; if (!z) return;
          z.textContent = m; z.hidden = !m;
          (nom === 'Projet' ? radios : [$(nom)]).forEach(function (i) { if (!i) return; if (m) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); });
        }
        function majTout() { NOMS.forEach(maj); }
        function effacer() { NOMS.forEach(function (n) { montrer(n, ''); }); }
        var premier = null;
        form.addEventListener('invalid', function (e) {
          var i = e.target; if (!i || !i.name) return;
          e.preventDefault();
          montrer(i.name, maj(i.name) || i.validationMessage);
          if (!premier) {
            premier = i;
            setTimeout(function () {
              var cible = premier.closest('.kp-champ, label') || premier;
              cible.scrollIntoView({ block: 'center', behavior: 'smooth' });
              premier.focus({ preventScroll: true });
              premier = null;
            }, 0);
          }
        }, true);
        function surSaisie(e) {
          var n = e.target && e.target.name; if (NOMS.indexOf(n) < 0) return;
          var m = maj(n);
          var z = erreurs[n];
          if (z && !z.hidden) montrer(n, m);
        }
        form.addEventListener('input', surSaisie);
        form.addEventListener('change', surSaisie);
        form.addEventListener('focusout', function (e) {
          var n = e.target && e.target.name;
          if ((n === 'Email' || n === 'Telephone' || n === 'Code-postal') && e.target.value) montrer(n, maj(n));
        });

        /* ---------- Votre sélection ---------- */
        var selection = el('div', 'kp-selection'); selection.hidden = true;
        var selTexte = el('span'); var modifier = el('button', null, 'Modifier'); modifier.type = 'button';
        selection.appendChild(selTexte); selection.appendChild(modifier);
        var premierGroupe = form.querySelector('.devis-drawer_groupe');
        if (premierGroupe) form.insertBefore(selection, premierGroupe);
        modifier.addEventListener('click', function () {
          if (W.kapamDevisDrawer) W.kapamDevisDrawer.fermer();
          if (W.kapamMonDevis && W.kapamMonDevis.ouvrir) W.kapamMonDevis.ouvrir();
        });
        function majSelection(lignes) {
          selection.hidden = !lignes.length;
          if (!lignes.length) return;
          selTexte.textContent = '';
          selTexte.appendChild(el('b', null, 'Votre sélection'));
          selTexte.appendChild(D.createTextNode(' · ' + resume(lignes)));
        }

        /* ---------- Formule et véhicule repris de ce que le site sait déjà ---------- */
        function cocher(slug) {
          var r = D.getElementById('devis-projet-' + slug);
          if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
        }
        function estKitFiche(l) { return l.type === 'element' && /^kit:/.test(l.id || ''); }
        function formuleDesLignes(lignes) {
          if (lignes.some(function (l) { return l.cle === 'montage' || (l.type === 'element' && /^montage:/.test(l.id || '')); })) return 'atelier';
          if (lignes.some(function (l) { return l.cle === 'kit' || estKitFiche(l); })) return 'kit-diy';
          return null;
        }
        function vehiculesFiches() { try { return JSON.parse(sessionStorage.getItem('kapam.fiche.vehicules')) || {}; } catch (e) { return {}; } }
        function slugDeLigne(id) { var p = String(id || '').replace(/^element:/, '').split(':'); return p[0] === 'kit' ? p[1] || '' : ''; }
        function vehiculeConnu(lignes) {
          var cfg = lignes.filter(function (l) { return l.cle === 'kit'; })[0];
          if (cfg && /\s[—–-]\s/.test(cfg.titre || '')) return cfg.titre.split(/\s[—–-]\s/).pop();
          var vf = vehiculesFiches(), fk = lignes.filter(function (l) { return estKitFiche(l) && vf[slugDeLigne(l.id)]; })[0];
          if (fk) return vf[slugDeLigne(fk.id)];
          try { return sessionStorage.getItem(CLE_COMPAT) || ''; } catch (e) { return ''; }
        }
        function normer(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
        function choisirVehicule(v) {
          if (!selVehicule || !v) return false;
          var nv = normer(v), mieux = null, long = 0;
          [].forEach.call(selVehicule.options, function (o) {
            if (!o.value) return;
            var t = o.textContent.split(' · ')[0], g = o.parentNode && o.parentNode.label ? o.parentNode.label + ' ' + t : t;
            [t, g].forEach(function (c) {
              var base = normer(c);
              if (base && (nv.indexOf(base) === 0 || base.indexOf(nv) === 0) && base.length > long) { mieux = o; long = base.length; }
            });
          });
          if (mieux) { selVehicule.value = mieux.value; selVehicule.dispatchEvent(new Event('change', { bubbles: true })); return true; }
          return false;
        }
        function vehiculeRequis(oui) {
          if (!selVehicule) return;
          selVehicule.required = oui;
          var f = selVehicule.parentNode.querySelector('.kp-facultatif');
          if (f) f.hidden = oui;
        }
        /* Le module de compatibilité (pages formules, landings) garde le véhicule choisi pour la demande. */
        D.addEventListener('change', function (e) {
          var t = e.target;
          if (!t || !t.matches || !t.matches('[data-kp-modele]')) return;
          var box = t.closest('[data-kp-compat]'), m = box && box.querySelector('[data-kp-marque]');
          var o = t.options[t.selectedIndex];
          var nom = t.value && m && m.value && m.value !== '__autre' ? m.value + ' ' + (o ? o.textContent.split(' · ')[0] : '') : '';
          try { if (nom) sessionStorage.setItem(CLE_COMPAT, nom.trim()); } catch (err) { /* stockage indisponible */ }
        });

        var depuisRecap = false, ouvert = false, confirme = false, envoi = null;
        W.addEventListener('click', function (e) {
          if (e.target.closest && e.target.closest('#devis-recap [data-action="envoyer"]')) depuisRecap = true;
        }, true);

        function aLOuverture() {
          var lignes = lignesDevis();
          var rec = $('Recapitulatif');
          if (rec && lignes.length && W.kapamMonDevis && W.kapamMonDevis.recap) {
            try {
              var vf = vehiculesFiches(), plus = [];
              lignes.forEach(function (l) { var v = estKitFiche(l) && vf[slugDeLigne(l.id)]; if (v) plus.push('Véhicule pour le ' + String(l.titre || '').replace(/^Kit\s/, 'kit ') + '\u00A0: ' + v); });
              rec.value = W.kapamMonDevis.recap() + (plus.length ? '\n' + plus.join('\n') : '');
            } catch (e) { /* liste indisponible */ }
          }
          majSelection(lignes);
          if (!radios.some(function (r) { return r.checked; })) {
            // KAP-057 (Thomas, 22/12) : aucune formule cochée d'office d'après la page ; seulement celle du devis envoyé depuis « Mon devis ».
            var f = depuisRecap ? formuleDesLignes(lignes) : null;
            if (f) cocher(f);
          }
          depuisRecap = false;
          if (selVehicule && !selVehicule.value) choisirVehicule(vehiculeConnu(lignes));
          vehiculeRequis(lignes.some(estKitFiche) && !(selVehicule && selVehicule.value));
          majTout();
        }

        /* ---------- Après l'envoi ---------- */
        var CHECK = '<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';
        var titreAvant = titre ? titre.textContent : '';
        form.addEventListener('submit', function () {
          var r = radios.filter(function (x) { return x.checked; })[0];
          envoi = {
            slug: r ? r.id.replace('devis-projet-', '') : '',
            formule: r ? r.value : '',
            prenom: ($('Prenom') || {}).value || '',
            vehicule: selVehicule && selVehicule.value && selVehicule.value !== 'Autre / pas encore choisi' ? selVehicule.options[selVehicule.selectedIndex].textContent.split(' · ')[0] : '',
            lignes: lignesDevis()
          };
        });
        function confirmer() {
          if (confirme || !done) return;
          confirme = true;
          var e = envoi || { slug: '', formule: '', prenom: '', vehicule: '', lignes: [] };
          var fs = (W.kapamDevis && W.kapamDevis.formules) || [];
          var f = fs.filter(function (x) { return x.slug === e.slug; })[0];
          var msg = (f && f.confirmation ? f.confirmation : '').trim().replace(/^Votre demande[^.]*\.\s*/, '');
          if (!msg) msg = 'Kapam vous rappelle sous 48 h ouvrées pour parler de votre projet.';
          msg = msg.replace(/48\s?h/g, '48' + NB + 'h');
          var prenom = e.prenom.trim();
          var bloc = el('div', 'kp-confirmation');
          bloc.appendChild(el('p', 'kp-confirmation_texte', (prenom ? 'Merci ' + prenom + '. ' : 'Merci. ') + msg));
          var recap = el('div', 'kp-confirmation_recap');
          recap.appendChild(el('b', null, 'Votre demande'));
          var projet = e.slug === 'a-discuter' ? 'Projet à discuter' : e.formule;
          var l1 = [projet, e.vehicule].filter(Boolean).join(' · ');
          if (l1) recap.appendChild(el('span', null, l1));
          if (e.lignes.length) recap.appendChild(el('span', null, resume(e.lignes)));
          recap.appendChild(el('span', 'kp-sourdine', 'Rappel au numéro que vous avez donné'));
          bloc.appendChild(recap);
          var actions = el('div', 'kp-confirmation_actions');
          var fermer = el('button', 'kp-confirmation_fermer', 'Fermer'); fermer.type = 'button';
          fermer.addEventListener('click', function () { if (W.kapamDevisDrawer) W.kapamDevisDrawer.fermer(); });
          var lien = el('a', 'kp-confirmation_lien', 'Voir nos réalisations'); lien.href = '/realisations';
          actions.appendChild(fermer); actions.appendChild(lien);
          bloc.appendChild(actions);
          done.classList.add('kp-ok');
          done.appendChild(bloc);
          if (titre) { titre.innerHTML = ''; var t = el('span', 'kp-titre-ok'); t.innerHTML = CHECK; t.appendChild(D.createTextNode('Demande envoyée')); titre.appendChild(t); }
          if (accroche) accroche.hidden = true;
          var zone = drawer.querySelector('.modal-compat_scroll'); if (zone) zone.scrollTop = 0;
          setTimeout(function () { fermer.focus({ preventScroll: true }); }, 50);
        }
        function remettreAZero() {
          confirme = false; envoi = null;
          var b = done.querySelector('.kp-confirmation'); if (b) b.remove();
          done.classList.remove('kp-ok'); done.style.display = 'none';
          form.reset(); form.style.display = '';
          var rec = $('Recapitulatif'); if (rec) rec.value = '';
          if (titre) titre.textContent = titreAvant;
          if (accroche) accroche.hidden = false;
          effacer(); majTout();
        }
        if (done) {
          new MutationObserver(function () {
            if (getComputedStyle(done).display !== 'none' && !done.classList.contains('kp-ok')) confirmer();
          }).observe(done, { attributes: true, attributeFilter: ['style', 'class'] });
        }
        new MutationObserver(function () {
          var o = drawer.style.display === 'flex';
          if (o && !ouvert) aLOuverture();
          if (!o && ouvert && confirme) remettreAZero();
          ouvert = o;
        }).observe(drawer, { attributes: true, attributeFilter: ['style'] });
        majTout();

        /* ---------- Mon devis : « · » dans le nom des lignes, véhicule à préciser ---------- */
        var recapZone = D.querySelector('#devis-recap [data-liste="devis"]');
        function retoucher() {
          if (!recapZone) return;
          [].forEach.call(recapZone.querySelectorAll('[data-champ="titre"]'), function (t) {
            if (/\s—\s/.test(t.textContent)) t.textContent = t.textContent.replace(/\s—\s/g, ' · ');
          });
          var vf = vehiculesFiches();
          [].forEach.call(recapZone.querySelectorAll('[data-ligne^="element:kit:"]'), function (l) {
            var v = vf[slugDeLigne(l.getAttribute('data-ligne'))], txt = v ? 'Véhicule\u00A0: ' + v : 'Véhicule à préciser';
            var p = l.querySelector('.kp-ligne-vehicule');
            if (p) { if (p.textContent !== txt) p.textContent = txt; return; }
            var ref = l.querySelector('[data-champ="detail"]') || l.querySelector('[data-champ="titre"]');
            if (ref) ref.parentNode.insertBefore(el('p', 'kp-ligne-vehicule', txt), ref.nextSibling);
          });
        }
        if (recapZone) { retoucher(); new MutationObserver(retoucher).observe(recapZone, { childList: true, subtree: true, characterData: true }); }
      })();
    });
    lance('KapamVolets', function () {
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
    });
    lance('KapamGlisser', function () {
      /* KapamGlisser 1.0.0 (pied de page). Galeries qu'on fait glisser à la souris.
         Demande de Thomas (16/12/2026, 13 h 30) : le rail photos des fiches réalisation doit pouvoir se
         faire glisser à la souris, sur ordinateur comme en affichage mobile. Au doigt et au pavé tactile,
         le défilement natif du navigateur reste (il glisse déjà, avec son élan) : ce module ne prend que
         la souris.
         - On attrape la galerie (curseur main), on la tire ; au lâcher, elle garde un peu d'élan puis se
           cale sur la photo la plus proche (le même calage que le défilement natif).
         - Un glissement n'ouvre pas le lien d'une carte ; un simple clic, si.
         - Les flèches et la barre de progression du rail (script de la page) suivent le défilement.
         - « Réduire les animations » : pas d'élan, la galerie se cale directement.
         Concerne : le rail photos (.rea-v2_rail-wr) et les cartes « Autres réalisations » quand elles
         défilent en carrousel (.rea-v2_autres-liste, sous 768 px). Ne fait rien tant qu'une galerie
         tient en entier à l'écran. */
      (function () {
        'use strict';
        if (window.__kapamGlisser) return;
        window.__kapamGlisser = '1.0.0';

        var SEL = '.rea-v2_rail-wr, .rea-v2_autres-liste';
        var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

        var st = document.createElement('style');
        st.id = 'kapam-glisser-css';
        st.textContent = [
          '@media (hover:hover) and (pointer:fine){.k-gl-ok{cursor:grab}}',
          '.k-gl-on,.k-gl-on *{cursor:grabbing!important;-webkit-user-select:none;user-select:none}',
          '.k-gl-on{scroll-snap-type:none!important;scroll-behavior:auto!important}',
          '.k-gl-on a{pointer-events:none}',
          '.k-gl img{-webkit-user-drag:none}'
        ].join('\n');
        (document.head || document.documentElement).appendChild(st);

        function defile(wr) { return wr.scrollWidth - wr.clientWidth > 8; }

        // Positions de calage : le bord gauche de chaque élément, moins la marge de calage de la galerie
        function calages(wr) {
          var cs = getComputedStyle(wr);
          var pad = parseFloat(cs.scrollPaddingLeft) || 0;
          var bord = parseFloat(cs.borderLeftWidth) || 0;
          var g = wr.getBoundingClientRect().left + bord;
          var liste = wr.querySelector('.w-dyn-items') || wr;
          var max = wr.scrollWidth - wr.clientWidth;
          var pts = [0, max];
          [].forEach.call(liste.children, function (el) {
            if (!el.getClientRects().length) return;
            var x = wr.scrollLeft + el.getBoundingClientRect().left - g - pad;
            pts.push(Math.max(0, Math.min(max, x)));
          });
          return pts;
        }

        function init(wr) {
          if (wr.__kgl) return;
          wr.__kgl = true;
          wr.classList.add('k-gl');
          var maj = function () { wr.classList.toggle('k-gl-ok', defile(wr)); };
          maj();
          addEventListener('resize', maj);
          addEventListener('load', maj);

          var bas = false, bouge = false, x0 = 0, s0 = 0, pts = [], anim = 0, bloque = false, id = null;

          var stop = function () { if (anim) { cancelAnimationFrame(anim); anim = 0; } };
          var vers = function (cible) {
            stop();
            var depart = wr.scrollLeft, d = cible - depart;
            if (Math.abs(d) < 1 || reduce) { wr.scrollLeft = cible; wr.classList.remove('k-gl-on'); return; }
            var duree = Math.max(320, Math.min(900, 300 + Math.abs(d) * 0.4)), t0 = performance.now();
            var pas = function (t) {
              var k = Math.min(1, (t - t0) / duree), e = 1 - Math.pow(1 - k, 4);
              wr.scrollLeft = depart + d * e;
              if (k < 1) anim = requestAnimationFrame(pas);
              else { anim = 0; wr.classList.remove('k-gl-on'); }
            };
            anim = requestAnimationFrame(pas);
          };

          wr.addEventListener('pointerdown', function (e) {
            if (e.pointerType !== 'mouse' || e.button !== 0 || !defile(wr)) return;
            if (e.target.closest('button, input, select, textarea, label, [data-rail]')) return;
            stop();
            bas = true; bouge = false; id = e.pointerId;
            x0 = e.clientX; s0 = wr.scrollLeft;
            pts = [{ t: e.timeStamp, x: e.clientX }];
            e.preventDefault(); // pas de sélection de texte ni de glisser-déposer de l'image
          });
          wr.addEventListener('pointermove', function (e) {
            if (!bas || e.pointerId !== id) return;
            var dx = e.clientX - x0;
            if (!bouge) {
              if (Math.abs(dx) < 5) return;
              bouge = true;
              wr.classList.add('k-gl-on');
              try { wr.setPointerCapture(id); } catch (_) {}
            }
            wr.scrollLeft = s0 - dx;
            pts.push({ t: e.timeStamp, x: e.clientX });
            while (pts.length > 2 && e.timeStamp - pts[0].t > 100) pts.shift();
          });
          var lache = function (e) {
            if (!bas || (e && e.pointerId !== id)) return;
            bas = false;
            try { wr.releasePointerCapture(id); } catch (_) {}
            if (!bouge) return;
            // Le clic qui suit le lâcher n'ouvre pas la carte
            bloque = true;
            setTimeout(function () { bloque = false; }, 60);
            var a = pts[0], b = pts[pts.length - 1], dt = b.t - a.t;
            var v = dt > 0 && e && e.timeStamp - b.t < 80 ? (a.x - b.x) / dt : 0; // px/ms, sens du défilement
            var elan = reduce ? 0 : Math.max(-wr.clientWidth, Math.min(wr.clientWidth, v * 260));
            var cible = wr.scrollLeft + elan;
            var cal = calages(wr), meilleur = cal[0];
            cal.forEach(function (x) { if (Math.abs(x - cible) < Math.abs(meilleur - cible)) meilleur = x; });
            vers(meilleur);
          };
          wr.addEventListener('pointerup', lache);
          wr.addEventListener('pointercancel', lache);
          wr.addEventListener('lostpointercapture', function () { if (bas) lache(null); });
          wr.addEventListener('click', function (e) {
            if (!bloque) return;
            bloque = false;
            e.preventDefault();
            e.stopPropagation();
          }, true);
          wr.addEventListener('dragstart', function (e) { e.preventDefault(); });
          // La molette, le pavé tactile ou le doigt reprennent la main pendant le calage
          wr.addEventListener('wheel', function () { if (anim) { stop(); wr.classList.remove('k-gl-on'); } }, { passive: true });
          wr.addEventListener('touchstart', function () { if (anim) { stop(); wr.classList.remove('k-gl-on'); } }, { passive: true });
        }

        var tout = function () { [].forEach.call(document.querySelectorAll(SEL), init); };
        tout();
        addEventListener('load', tout);
      })();
    });
    lance('KapamLandings', function () {
      /* KapamLandings 1.0.0 (pied de page). Landings SEO Kit aménagement Trafic, fourgon et van.
         Validé par Thomas le 16/12/2026 (13 h 53, 13 h 54, 13 h 56 ; planches TraficPropose, FourgonPropose,
         LandingVanPropose du canevas « boutons et bandeaux »). Les textes de Nicolas ne changent pas.
         Le reste (ordre des sections, liens texte, libellés des cartes formules) est fait dans le Designer.
         - Module de compatibilité (repris de l'embed « Module compatibilité (CRO 16/12) » de Kit à monter)
           juste au-dessus des cartes de kits, ancre #compatibilite-kit : menus Marque et Modèle, données
           lues dans le tableau de /compatibilite (CMS), les cartes se filtrent, « Voir les N kits » remet
           tout. Sur Trafic, Renault Trafic 3 est choisi d'avance.
         - Cartes de kits : lien vers la fiche (/config-kits/<slug>, slugs vérifiés dans le CMS le 16/12)
           quand la carte n'en a pas (Trafic, fourgon), nommé pour les lecteurs d'écran (« Voir le kit
           Travel ») ; nom ajouté aux liens existants (van).
         - « 48 h » avec espace insécable sous le prix des cartes.
         - Icône Phosphor ArrowUpRight (Regular, 16 px) sur les sorties vers le configurateur.
      */
      (function () {
        var D = document;
        var P = location.pathname.replace(/\/$/, '');
        var PAGES = { '/kit-amenagement-trafic': { marque: 'Renault', modele: /^trafic 3\b/i }, '/kit-amenagement-fourgon': {}, '/kit-amenagement-van': {} };
        var CFG = PAGES[P];
        if (!CFG) return;
        var KITS = ['travel', 'mado', 'madel', 'combi'];
        var NB = ' ';
        var FLECHE = '<svg class="kp-icone-sortie" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></svg>';

        var s = D.createElement('style');
        s.id = 'kapam-landings';
        s.textContent =
          '.fiche-kit_autre-kit_item{position:relative}' +
          '.fiche_autre-kit_collec+a.button-primary,.home_rea_collec+a.button-primary{margin-top:24px}' +
          'a.button-primary.kp-sortie{display:inline-flex;align-items:center;gap:8px}' +
          '.kp-icone-sortie{width:16px;height:16px;flex:none;fill:currentColor}' +
          '.kp-compat{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin:0 0 32px;padding:14px 16px;border:1px solid #e2ded5;border-radius:12px;background:#fff;scroll-margin-top:120px}' +
          '.kp-compat_titre{margin:0 8px 0 0;font-family:Geist,Arial,sans-serif;font-size:18px;font-weight:500;line-height:1.3;color:#0c0a09}' +
          '.kp-compat_champs{display:flex;flex-wrap:wrap;gap:10px}' +
          '.kp-compat_select{appearance:none;-webkit-appearance:none;min-width:200px;height:44px;margin:0;padding:0 40px 0 14px;border:1px solid #a8a29e;border-radius:8px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 256 256\' fill=\'%2344403c\'%3E%3Cpath d=\'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z\'/%3E%3C/svg%3E") no-repeat right 14px center/14px;font-family:Geist,Arial,sans-serif;font-size:16px;color:#0c0a09;cursor:pointer}' +
          '.kp-compat_select:disabled{border-color:#e2ded5;color:#78716c;cursor:default}' +
          '.kp-compat_select:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}' +
          '.kp-compat_info{flex:1 1 220px;margin:0;font-size:14px;line-height:1.45;color:#57534e;text-wrap:pretty}' +
          '.kp-compat_info b{font-weight:500;color:#0c0a09}' +
          '.kp-compat_lien{padding:0;border:0;background:none;font:inherit;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px;cursor:pointer}' +
          '.kp-compat_lien:hover{opacity:.7}' +
          '@media (max-width:767px){.kp-compat{flex-direction:column;align-items:stretch;margin-bottom:24px}.kp-compat_champs{flex-direction:column}.kp-compat_select{width:100%;min-width:0}.kp-compat_info{flex:none}}';
        D.head.appendChild(s);

        function cartes() { return [].slice.call(D.querySelectorAll('.fiche-kit_autre-kit_item')); }
        function nomKit(c) { var t = c.querySelector('.fiche-kit_autre-kit_title'); return t ? t.textContent.trim() : ''; }
        function slugDuNom(n) { var s2 = n.toLowerCase().replace(/^kit\s+/, '').trim(); return KITS.indexOf(s2) > -1 ? s2 : ''; }
        function slug(c) {
          var a = c.querySelector('a[href*="/config-kits/"]');
          return a ? a.getAttribute('href').split('?')[0].split('/').pop().toLowerCase() : slugDuNom(nomKit(c));
        }

        /* Cartes de kits : lien vers la fiche, nommé */
        cartes().forEach(function (c) {
          var n = nomKit(c), sl = slugDuNom(n);
          var a = c.querySelector('a.fiche-kit_autre-kit_link-block, a[href*="/config-kits/"]');
          if (!a && sl) {
            a = D.createElement('a');
            a.className = 'fiche-kit_autre-kit_link-block w-inline-block';
            a.href = '/config-kits/' + sl;
            c.insertBefore(a, c.firstChild);
          }
          if (a && n && !a.getAttribute('aria-label')) a.setAttribute('aria-label', 'Voir le ' + n.replace(/^Kit\s/, 'kit '));
          var p = c.querySelector('.fiche-kit_autre-kit_price-indic');
          if (p && /48\s?h/.test(p.textContent)) p.textContent = p.textContent.replace(/48\s?h/g, '48' + NB + 'h');
        });

        /* Sorties vers le configurateur : icône */
        [].forEach.call(D.querySelectorAll('a.button-primary[href^="/configurateur"]'), function (b) {
          if (b.querySelector('.kp-icone-sortie')) return;
          b.classList.add('kp-sortie');
          b.insertAdjacentHTML('beforeend', FLECHE);
        });

        /* Module de compatibilité au-dessus des cartes */
        var liste = D.querySelector('.fiche_autre-kit_collec');
        if (!liste || D.querySelector('[data-kp-compat]')) return;
        var box = D.createElement('div');
        box.className = 'kp-compat'; box.id = 'compatibilite-kit'; box.setAttribute('data-kp-compat', '');
        box.innerHTML = '<p class="kp-compat_titre">Votre van est-il compatible' + NB + '?</p>' +
          '<div class="kp-compat_champs"><select class="kp-compat_select" data-kp-marque aria-label="Marque de votre van" disabled><option value="">Marque</option></select>' +
          '<select class="kp-compat_select" data-kp-modele aria-label="Modèle de votre van" disabled><option value="">Modèle</option></select></div>' +
          '<p class="kp-compat_info" data-kp-info aria-live="polite">Choisissez votre modèle' + NB + ': seuls les kits adaptés restent affichés.</p>';
        liste.parentNode.insertBefore(box, liste);
        var sM = box.querySelector('[data-kp-marque]'), sV = box.querySelector('[data-kp-modele]'), info = box.querySelector('[data-kp-info]'), base = info.innerHTML, DATA = [], AUTRE = '__autre';
        var DEVIS = '<button type="button" class="kp-compat_lien" data-devis-ouvrir data-devis-formule="kit-diy">Demander un devis</button>';
        function norm(t) { return t.toLowerCase().replace(/^kit\s+/, '').trim(); }
        function opt(sel, v, t) { var o = D.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); }
        function vider(sel, t) { sel.innerHTML = ''; opt(sel, '', t); }
        var W = 0;
        function montrer(l) {
          var cs = cartes();
          if (l && !W && cs[0]) W = cs[0].getBoundingClientRect().width;
          cs.forEach(function (c) { c.style.display = !l || l.indexOf(slug(c)) > -1 ? '' : 'none'; c.style.maxWidth = l && innerWidth > 767 && W ? W + 'px' : ''; });
          if (cs[0]) cs[0].parentNode.style.justifyContent = l ? 'flex-start' : '';
        }
        function marque() {
          var m = sM.value; vider(sV, 'Modèle'); montrer(null);
          if (!m) { sV.disabled = true; info.innerHTML = base; return; }
          if (m === AUTRE) { sV.disabled = true; info.innerHTML = 'Autre marque' + NB + ': sur devis. Décrivez votre utilitaire dans votre demande. ' + DEVIS; return; }
          DATA.forEach(function (d, i) { if (d.m === m) opt(sV, String(i), d.v + (d.a ? ' · ' + d.a : '')); });
          sV.disabled = false; info.innerHTML = base;
        }
        function modele() {
          var d = DATA[+sV.value];
          if (sV.value === '' || !d) { montrer(null); info.innerHTML = base; return; }
          var dispo = cartes().map(slug), ok = d.k.filter(function (k) { return dispo.indexOf(k) > -1; });
          var nom = d.m + ' ' + d.v;
          if (!ok.length) { montrer(null); info.innerHTML = 'Aucun de ces kits n’est encore prévu pour votre ' + nom + '. ' + DEVIS; return; }
          montrer(ok);
          if (ok.length === dispo.length) { info.innerHTML = '<b>' + (ok.length > 1 ? 'Les ' + ok.length + ' kits sont compatibles' : 'Ce kit est compatible') + '</b> avec votre ' + nom + (d.a ? ' (' + d.a + ')' : '') + '.'; return; }
          info.innerHTML = '<b>' + ok.length + (ok.length > 1 ? ' kits compatibles' : ' kit compatible') + '</b> avec votre ' + nom + (d.a ? ' (' + d.a + ')' : '') + '. <button type="button" class="kp-compat_lien" data-kp-tout>Voir les ' + dispo.length + ' kits</button>';
        }
        box.addEventListener('click', function (e) { if (e.target.closest('[data-kp-tout]')) { sM.value = ''; marque(); sM.focus(); } });
        sM.addEventListener('change', marque); sV.addEventListener('change', modele);
        function echec() { info.innerHTML = 'Consultez la <a class="kp-compat_lien" href="/compatibilite">liste des véhicules compatibles</a>.'; sM.style.display = sV.style.display = 'none'; }
        fetch('/compatibilite').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
          var doc = new DOMParser().parseFromString(h, 'text/html');
          [].forEach.call(doc.querySelectorAll('.compat_table .compat_row:not(.compat_head)'), function (r) {
            var v = r.querySelector('.compat_vehicule'); if (!v) return;
            var mq = v.querySelector('.compat_marque'), m = mq ? mq.textContent.trim() : ''; if (!m) return;
            var mod = [].slice.call(v.children).filter(function (c) { return c !== mq; }).map(function (c) { return c.textContent.trim(); }).join(' ').trim(), an = r.querySelector('.compat_annees');
            DATA.push({ m: m, v: mod, a: an ? an.textContent.trim() : '', k: [].map.call(r.querySelectorAll('.compat_chip'), function (c) { return norm(c.textContent); }) });
          });
          if (!DATA.length) throw 0;
          var mq = []; DATA.forEach(function (d) { if (mq.indexOf(d.m) < 0) mq.push(d.m); });
          mq.forEach(function (m) { opt(sM, m, m); }); opt(sM, AUTRE, 'Autre marque'); sM.disabled = false;
          if (CFG.marque && mq.indexOf(CFG.marque) > -1) {
            sM.value = CFG.marque; marque();
            var i = -1; DATA.forEach(function (d, j) { if (i < 0 && d.m === CFG.marque && CFG.modele.test(d.v)) i = j; });
            if (i > -1) { sV.value = String(i); modele(); }
          }
        }).catch(echec);
      })();
    });
    lance('KapamFicheKit', function () {
      /* KapamFicheKit 1.0.6 (pied de page). Fiches kit (/config-kits/<kit>), variante B validée par Thomas
         le 16/12/2026 (15 h 22) : maquette Figma « Fiches kit · actuel et proposé (16/12) », section 6.
         - Sous la description, une ligne de compatibilité à la place du lien seul :
           véhicule connu et compatible : « Compatible avec votre Ford Transit Custom · Changer » ;
           véhicule connu, pas compatible : « Ce kit n’existe pas pour votre Renault Trafic 3 · Changer » ;
           véhicule inconnu : le lien du volet des véhicules, renommé « Voir les véhicules compatibles ».
           « Changer » descend au choix du véhicule.
         - Choix du véhicule en version fine, juste avant « Ajouter à mon devis » : titre « Votre véhicule »,
           état à droite (Compatible / Non compatible), menus Marque et Modèle de 40 px. Données lues dans le
           tableau de /compatibilite (CMS), comme le module des landings. Non compatible : une ligne avec les
           kits qui conviennent ; marque absente : « Autre marque : sur devis » et le volet de devis.
           Le bouton d’ajout reste actif sans véhicule.
         - Véhicule connu : choisi ici (kapam.compat.choix), ou dans le module d’une landing ou d’une page
           formule (kapam.compat.vehicule, écrit par KapamVoletDevis). Le véhicule choisi sur la fiche est
           gardé par kit (kapam.fiche.vehicules) : Mon devis l’affiche sur la ligne du kit et le volet de
           devis le reprend (KapamVoletDevis 1.4.0).
         - Encart atelier compact : case, prix et « En savoir plus » sur une ligne, la préparation du
           fourgon dessous ; titre et paragraphe masqués (rien n’est supprimé dans le Designer).
         - « Ajouter à mon devis » en pleine largeur, suivi de « Ajouté avec : véhicule · finition · housse ».
         - Sorties vers le configurateur (« Configurer mon kit ») : icône Phosphor ArrowUpRight, comme sur les
           landings.
         - 1.0.6 (17/12, maquette « Version retenue » de Thomas) : « Ajouté avec » centré, en couleur secondaire (#61564b) ; encart atelier sous 480 px, « En savoir plus » passe sous la case puis la préparation du fourgon (ordre de la maquette mobile).
         - 1.0.5 (17/12) : le lien « Voir les véhicules compatibles » pointe vers /compatibilite (il pointait vers /configurateur dans le Designer) ; le clic ouvre toujours le volet « kit-compatible ».
         - 1.0.2 (lot 4 Pastel, 287) : remise de la finition Soft à côté du titre « Soft », lue dans l’offre du kit.
         - 1.0.4 (Pastel 319, 17/12) : sur téléphone et tablette (991 px et moins), la 3D qui suit en haut de l'écran
           (.k3f-dock, posée par fiche-kit-3d) prend la hauteur du configurateur, clamp(150 px, 27 svh, 230 px), au lieu de 32 vh.
         - 1.0.3 (correctifs 16/12, 287) : la pastille était posée dans la liste CMS masquée (0 px) ; elle l'est maintenant dans le choix des finitions visible (.k3f-titre), reposée après chaque reconstruction.
         - 1.0.1 (retour de Thomas, 16/12, 15 h 38) : encart compact, plus de contour autour de la case quand le
           montage est coché (l'anneau de l'état coché de la case pleine largeur ne sert plus).
      */
      (function () {
        var D = document, W = window;
        if (!/^\/config-kits\//.test(location.pathname)) return;
        var fiche = D.querySelector('[data-fiche="kit"]');
        var form = fiche && fiche.querySelector('form.fiche-kit_form-selec');
        var bouton = form && form.querySelector('input[type="submit"], button[type="submit"]');
        if (!form || !bouton) return;
        var slug = (fiche.getAttribute('data-slug') || location.pathname.replace(/\/$/, '').split('/').pop() || '').toLowerCase();
        var NB = '\u00a0';
        var KITS = { travel: 'Kit Travel', mado: 'Kit Mado', madel: 'Kit Madel', combi: 'Kit Combi' };
        var CLE_COMPAT = 'kapam.compat.vehicule', CLE_CHOIX = 'kapam.compat.choix', CLE_KITS = 'kapam.fiche.vehicules';
        var AUTRE = '__autre';
        var ICONE_OK = '<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';
        var ICONE_NON = '<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z"/></svg>';
        var FLECHE = '<svg class="kp-icone-sortie" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></svg>';
        var CARET = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 256 256\' fill=\'%2344403c\'%3E%3Cpath d=\'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z\'/%3E%3C/svg%3E")';

        var st = D.createElement('style');
        st.id = 'kapam-fiche-kit';
        st.textContent =
          '.kp-masque{display:none!important}' +
          '@media (max-width:991px){html .k3f-dock{height:clamp(150px,27svh,230px)}}' +
          '.kp-ligne-compat{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;margin:0;font-family:Geist,Arial,sans-serif;font-size:14px;line-height:1.5;color:#0c0a09}' +
          '.kp-ligne-compat.est-ok{color:#166534}.kp-ligne-compat.est-non{color:#b91c1c}' +
          '.kp-ligne-compat svg,.kp-vf_etat svg{width:16px;height:16px;flex:none;fill:currentColor}' +
          '.kp-ligne-compat_sep{color:#a8a29e}' +
          '.kp-lien-btn{padding:0;border:0;background:none;font:inherit;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px;cursor:pointer}' +
          '.kp-lien-btn:hover,.kp-vf_info a:hover{opacity:.7}' +
          '.kp-vf{display:flex;flex-direction:column;gap:10px;margin:28px 0 24px;scroll-margin-top:140px}' +
          '.kp-vf .k3f-tete{align-items:center}' +
          '.kp-vf_etat{display:inline-flex;align-items:center;gap:6px;font:500 14px/1.5 Geist,Arial,sans-serif}' +
          '.kp-vf_etat.est-ok{color:#166534}.kp-vf_etat.est-non{color:#b91c1c}' +
          '.kp-vf_champs{display:grid;grid-template-columns:150px minmax(0,1fr);gap:8px}' +
          '.kp-vf_select{appearance:none;-webkit-appearance:none;width:100%;min-width:0;height:40px;margin:0;padding:0 34px 0 12px;border:1px solid #a8a29e;border-radius:8px;background:#fff ' + CARET + ' no-repeat right 12px center/14px;font:400 14px/38px Geist,Arial,sans-serif;color:#0c0a09;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}' +
          '.kp-vf_select.est-vide{color:#78716c}' +
          '.kp-vf_select:disabled{border-color:#e2ded5;color:#a8a29e;cursor:default}' +
          '.kp-vf_select:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}' +
          '.kp-vf_info{margin:0;font:400 14px/1.5 Geist,Arial,sans-serif;color:#57534e;text-wrap:pretty}' +
          '.kp-vf_info a{font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px}' +
          '.fiche-kit_atelier.kp-atelier-compact{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:16px;row-gap:6px;margin-top:0;padding:16px 20px;border-radius:12px}' +
          '.kp-atelier-compact>*{margin:0;padding:0}' +
          '.kp-atelier-compact>.fiche-kit_atelier_titre,.kp-atelier-compact>.fiche-kit_atelier_texte:not(.is-note){display:none}' +
          '.kp-atelier-compact>.fiche-kit_case-montage{grid-column:1;grid-row:1;width:auto;padding:0;border:0;background:none;gap:10px;align-items:center;text-align:left}' +
          '.fiche-kit_atelier.kp-atelier-compact>.fiche-kit_case-montage:not(:focus-visible){box-shadow:none!important}' +
          '.kp-atelier-compact .fiche-kit_case-montage_prix{margin-left:-4px;color:#0c0a09}' +
          '.kp-atelier-compact .fiche-kit_case-montage>.span::after{content:" ·"}' +
          '.kp-atelier-compact>.fiche-kit_lien{grid-column:2;grid-row:1;justify-self:end;align-self:center;padding:0;font-size:14px;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px}' +
          '.kp-atelier-compact>.fiche-kit_lien .fiche-kit_lien_icone{display:none}' +
          '.kp-atelier-compact>.is-note{grid-column:1/-1;padding:0;font-size:12px}' +
          '.section_fiche-kit .fiche-kit_form-selec input[type="submit"]{display:block;width:100%}' +
          '.kp-ajoute{margin:10px 0 0;font:400 12px/1.5 Geist,Arial,sans-serif;color:#61564b;text-align:center}' +
          'a.button-primary.kp-sortie{display:inline-flex;align-items:center;gap:8px}' +
          '.kp-icone-sortie{width:16px;height:16px;flex:none;fill:currentColor}' +
          '@media (max-width:479px){.kp-vf_champs{grid-template-columns:minmax(0,40%) minmax(0,1fr)}' +
            '.fiche-kit_atelier.kp-atelier-compact{grid-template-columns:minmax(0,1fr)}' +
            '.kp-atelier-compact>.fiche-kit_lien{grid-column:1;grid-row:2;justify-self:start}' +
            '.kp-atelier-compact>.is-note{grid-row:3}}';
        D.head.appendChild(st);

        function lire(cle, json) { try { var v = sessionStorage.getItem(cle); return json ? (v ? JSON.parse(v) : null) : (v || ''); } catch (e) { return json ? null : ''; } }
        function ecrire(cle, v) { try { if (v === null) sessionStorage.removeItem(cle); else sessionStorage.setItem(cle, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
        function normer(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
        function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

        /* ---------- Sorties vers le configurateur : icône ---------- */
        [].forEach.call(D.querySelectorAll('a.button-primary[href^="/configurateur"]'), function (b) {
          if (b.querySelector('.kp-icone-sortie')) return;
          b.classList.add('kp-sortie');
          b.insertAdjacentHTML('beforeend', FLECHE);
        });

        /* ---------- Encart atelier compact ---------- */
        var atelier = form.querySelector('.fiche-kit_atelier');
        if (atelier) {
          atelier.classList.add('kp-atelier-compact');
          var lib = atelier.querySelector('.fiche-kit_case-montage > .span');
          if (lib && /à mon devis\s*$/.test(lib.textContent)) lib.textContent = lib.textContent.replace(/\s*à mon devis\s*$/, '');
          var plus = atelier.querySelector('a.fiche-kit_lien');
          if (plus) [].forEach.call(plus.childNodes, function (n) { if (n.nodeType === 3 && /En savoir plus/.test(n.nodeValue)) n.nodeValue = 'En savoir plus'; });
        }

        /* ---------- Ligne de compatibilité sous la description ---------- */
        var entete = fiche.querySelector('.fiche-kit_entete');
        var lienModal = entete && entete.querySelector('[data-modal="kit-compatible"]');
        var lienTexte = lienModal && lienModal.querySelector('a');
        if (lienTexte) {
          lienTexte.textContent = 'Voir les véhicules compatibles';
          /* 1.0.5 : le lien du Designer pointait vers /configurateur. Le volet (data-modal="kit-compatible") s'ouvre au clic ;
             sans lui (clic au clavier hors script, clic molette, script de page en retard), le lien mène à la liste de compatibilité. */
          if (/^\/configurateur/.test(lienTexte.getAttribute('href') || '')) lienTexte.setAttribute('href', '/compatibilite');
        }
        var ligne = el('p', 'kp-ligne-compat kp-masque');
        ligne.setAttribute('aria-live', 'polite');
        if (lienModal) lienModal.parentNode.insertBefore(ligne, lienModal.nextSibling);
        else if (entete) entete.appendChild(ligne);

        /* ---------- Choix du véhicule, juste avant le bouton ---------- */
        var box = el('div', 'kp-vf');
        box.id = 'votre-vehicule';
        box.setAttribute('data-kp-compat', '');
        box.innerHTML = '<div class="k3f-tete"><span class="k3f-champ">Votre véhicule</span><span class="kp-vf_etat" aria-live="polite"></span></div>' +
          '<div class="kp-vf_champs"><select class="kp-vf_select est-vide" data-kp-marque aria-label="Marque de votre véhicule" disabled><option value="">Marque</option></select>' +
          '<select class="kp-vf_select est-vide" data-kp-modele aria-label="Modèle de votre véhicule" disabled><option value="">Modèle</option></select></div>' +
          '<p class="kp-vf_info" hidden></p>';
        bouton.parentNode.insertBefore(box, bouton);
        var sM = box.querySelector('[data-kp-marque]'), sV = box.querySelector('[data-kp-modele]');
        var etat = box.querySelector('.kp-vf_etat'), info = box.querySelector('.kp-vf_info');
        var ajoute = el('p', 'kp-ajoute');
        bouton.parentNode.insertBefore(ajoute, bouton.nextSibling);

        var DATA = [], choisi = null;
        var DEVIS = '<button type="button" class="kp-lien-btn" data-devis-ouvrir data-devis-formule="kit-diy">Demander un devis</button>';
        function opt(sel, v, t) { var o = D.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); }
        function vider(sel, t) { sel.innerHTML = ''; opt(sel, '', t); }
        function nomCourt(d) { return d.m + ' ' + d.v; }
        function nomLong(d) { return nomCourt(d) + (d.a ? ' · ' + d.a : ''); }
        function vide() { sM.classList.toggle('est-vide', !sM.value); sV.classList.toggle('est-vide', !sV.value); }

        function texteAjoute() {
          var c = null;
          try { c = W.kapamFiche && W.kapamFiche.choix ? W.kapamFiche.choix() : null; } catch (e) { c = null; }
          var parts = [];
          if (choisi) parts.push(nomCourt(choisi.d));
          if (c && c.finition) parts.push(String(c.finition));
          if (c && c.tissu && c.tissu.nom) parts.push(c.tissu.nom);
          if (!choisi) parts.push('véhicule à préciser');
          ajoute.textContent = parts.length > 1 || choisi ? 'Ajouté avec' + NB + ': ' + parts.join(' · ') : '';
        }

        function afficher() {
          ligne.className = 'kp-ligne-compat';
          if (!choisi) {
            etat.className = 'kp-vf_etat'; etat.innerHTML = '';
            ligne.classList.add('kp-masque');
            if (lienModal) lienModal.classList.remove('kp-masque');
          } else {
            var d = choisi.d, ok = choisi.ok;
            etat.className = 'kp-vf_etat ' + (ok ? 'est-ok' : 'est-non');
            etat.innerHTML = (ok ? ICONE_OK : ICONE_NON) + '<span>' + (ok ? 'Compatible' : 'Non compatible') + '</span>';
            ligne.classList.add(ok ? 'est-ok' : 'est-non');
            ligne.innerHTML = (ok ? ICONE_OK : ICONE_NON) + '<span>' + (ok ? 'Compatible avec votre ' : 'Ce kit n’existe pas pour votre ') + nomCourt(d) + '</span>' +
              '<span class="kp-ligne-compat_sep" aria-hidden="true">·</span><button type="button" class="kp-lien-btn" data-kp-changer>Changer</button>';
            if (lienModal) lienModal.classList.add('kp-masque');
          }
          texteAjoute();
        }

        function infoNonCompatible(d) {
          var autres = d.k.filter(function (k) { return k !== slug && KITS[k]; });
          if (!autres.length) return 'Aucun kit n’est encore prévu pour ce véhicule. ' + DEVIS;
          return 'Ce kit n’existe pas pour ce véhicule. Compatibles' + NB + ': ' + autres.map(function (k) { return '<a href="/config-kits/' + k + '">' + KITS[k] + '</a>'; }).join(' · ');
        }

        function garder(d) {
          var kits = lire(CLE_KITS, true) || {};
          if (d) { kits[slug] = nomLong(d); ecrire(CLE_CHOIX, { m: d.m, v: d.v, a: d.a }); ecrire(CLE_COMPAT, nomCourt(d)); }
          else delete kits[slug];
          ecrire(CLE_KITS, kits);
        }

        function choisir(i, enregistrer) {
          var d = DATA[i];
          info.hidden = true; info.innerHTML = '';
          if (!d) { choisi = null; if (enregistrer) garder(null); afficher(); return; }
          var ok = d.k.indexOf(slug) > -1;
          choisi = { d: d, ok: ok };
          if (!ok) { info.innerHTML = infoNonCompatible(d); info.hidden = false; }
          if (enregistrer) garder(d);
          afficher();
        }

        function marque() {
          var m = sM.value; vider(sV, 'Modèle');
          info.hidden = true; info.innerHTML = '';
          if (!m) { sV.disabled = true; choisi = null; garder(null); afficher(); vide(); return; }
          if (m === AUTRE) {
            sV.disabled = true; choisi = null; garder(null); afficher();
            info.innerHTML = 'Autre marque' + NB + ': sur devis. Décrivez votre utilitaire dans votre demande. ' + DEVIS; info.hidden = false; vide(); return;
          }
          DATA.forEach(function (d, i) { if (d.m === m) opt(sV, String(i), d.v + (d.a ? ' · ' + d.a : '')); });
          sV.disabled = false; choisi = null; garder(null); afficher(); vide();
        }

        sM.addEventListener('change', marque);
        sV.addEventListener('change', function () { vide(); choisir(sV.value === '' ? -1 : +sV.value, true); });
        D.addEventListener('click', function (e) {
          if (!e.target.closest || !e.target.closest('[data-kp-changer]')) return;
          e.preventDefault();
          box.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(function () { try { sM.focus({ preventScroll: true }); } catch (er) { sM.focus(); } }, 450);
        });
        W.addEventListener('kapam:fiche-choix', texteAjoute);
        W.addEventListener('load', texteAjoute);

        function retrouver() {
          var c = lire(CLE_CHOIX, true), i = -1;
          if (c && c.m) DATA.forEach(function (d, j) { if (i < 0 && d.m === c.m && d.v === c.v && (d.a || '') === (c.a || '')) i = j; });
          if (i < 0) {
            var n = normer(lire(CLE_COMPAT));
            if (n) DATA.forEach(function (d, j) { if (i < 0 && normer(nomCourt(d)) === n) i = j; });
          }
          return i;
        }

        function echec() {
          sM.style.display = sV.style.display = 'none';
          info.innerHTML = 'Consultez la <a href="/compatibilite">liste des véhicules compatibles</a>.'; info.hidden = false;
          afficher();
        }

        afficher();
        fetch('/compatibilite').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
          var doc = new DOMParser().parseFromString(h, 'text/html');
          [].forEach.call(doc.querySelectorAll('.compat_table .compat_row:not(.compat_head)'), function (r) {
            var v = r.querySelector('.compat_vehicule'); if (!v) return;
            var mq = v.querySelector('.compat_marque'), m = mq ? mq.textContent.trim() : ''; if (!m) return;
            var mod = [].slice.call(v.children).filter(function (c) { return c !== mq; }).map(function (c) { return c.textContent.trim(); }).join(' ').trim(), an = r.querySelector('.compat_annees');
            DATA.push({ m: m, v: mod, a: an ? an.textContent.trim() : '', k: [].map.call(r.querySelectorAll('.compat_chip'), function (c) { return c.textContent.toLowerCase().replace(/^kit\s+/, '').trim(); }) });
          });
          if (!DATA.length) throw 0;
          var mq = []; DATA.forEach(function (d) { if (mq.indexOf(d.m) < 0) mq.push(d.m); });
          mq.forEach(function (m) { opt(sM, m, m); }); opt(sM, AUTRE, 'Autre marque'); sM.disabled = false;
          var i = retrouver();
          if (i > -1) {
            sM.value = DATA[i].m; marque(); sV.value = String(i); vide(); choisir(i, true);
          }
        }).catch(echec);
      })();

      /* 302 (retour de Thomas, recette Pastel) : le montant du kit figure dans le bouton d'ajout,
         « Ajouter à mon devis · 1 975 € ». Le montant suit le prix affiché (choix du montage, options).
         Le libellé « Ajouter à mon devis » reste la base reconnue par KapamAnimations (confirmation). */
      (function () {
        if (!/^\/config-kits\//.test(location.pathname)) return;
        var form = document.querySelector('form.fiche-kit_form-selec');
        var b = form && form.querySelector('input[type="submit"]');
        if (!b) return;
        var BASE = 'Ajouter à mon devis';
        var prix = function () {
          var e = document.querySelector('.fiche-kit_prix_montant:not(.prix-manquant)');
          var t = e && e.textContent.replace(/\s+/g, ' ').trim().replace(/\s?€$/, '');
          return /\d/.test(t || '') ? t.replace(/ /g, ' ') : '';
        };
        var maj = function () {
          if (b.classList.contains('k-ajoute') || b.__kAjoute) return;
          var p = prix(), v = p ? BASE + ' · ' + p + ' €' : BASE;
          if (b.value !== v) b.value = v;
        };
        maj();
        var cibles = document.querySelectorAll('.fiche-kit_prix_montant');
        var mo = new MutationObserver(maj);
        [].forEach.call(cibles, function (c) { mo.observe(c, { childList: true, characterData: true, subtree: true }); });
        // Le bouton revient à son libellé après la confirmation de 2 s : on remet le montant ensuite.
        setInterval(maj, 1000);
      })();

      /* 287 (retour de Thomas, recette Pastel, lot 4 du 16/12) : le bloc remise sous le prix est archivé
         dans le Designer (.fiche-kit_remise masqué, « N offres en cours sur ce kit » disparaît avec lui).
         La remise de la finition Soft s'affiche à côté du titre « Soft » dans le choix des finitions.
         Valeur lue dans la carte de l'offre « … finition Soft » de l'encart des offres du kit (CMS
         Offres spéciales) : rien d'écrit en dur, rien n'apparaît si le kit n'a pas cette offre. */
      (function () {
        if (!/^\/config-kits\//.test(location.pathname)) return;
        var D = document;
        var gain = '';
        [].some.call(D.querySelectorAll('.offre-carte_titre'), function (t) {
          if (!/finition\s+soft/i.test(t.textContent)) return false;
          var carte = t.closest('a, .w-dyn-item') || t.parentNode;
          var g = carte && carte.querySelector('.offre-carte_gain');
          gain = g ? g.textContent.replace(/\s+/g, ' ').trim() : '';
          return !!gain;
        });
        if (!gain) return;
        if (!D.getElementById('kapam-remise-finition')) {
          var st = D.createElement('style');
          st.id = 'kapam-remise-finition';
          st.textContent = '.kp-remise-finition{margin-left:6px;padding:1px 8px!important;font-size:12px!important;line-height:16px!important;vertical-align:middle;white-space:nowrap}';
          D.head.appendChild(st);
        }
        /* Le choix des finitions visible est construit par fiche-kit-3d (.k3f-titre), qui le reconstruit
           à chaque changement : la pastille est reposée par un observateur. Les anciens libellés du CMS
           (.fiche-kit_selec_radio-title) sont dans une liste masquée : on n'y pose rien. */
        function pose() {
          [].forEach.call(D.querySelectorAll('.k3f-titre'), function (l) {
            if (l.querySelector('.kp-remise-finition')) return;
            if (l.textContent.replace(/\s+/g, ' ').trim().toLowerCase() !== 'soft') return;
            var s = D.createElement('span');
            s.className = 'fiche-kit_remise-chip kp-remise-finition';
            s.textContent = gain;
            l.appendChild(s);
          });
        }
        pose();
        var tm = null;
        new MutationObserver(function () {
          clearTimeout(tm);
          tm = setTimeout(pose, 50);
        }).observe(D.body, { childList: true, subtree: true });
      })();
    });
    lance('KapamPagesBoutique', function () {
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
    });
    lance('KapamVoletVisite', function () {
      /* KapamVoletVisite 1.0.0 (pied de page, 17/12/2026). Fenêtre « Venir voir ce van » des fiches de vans à vendre
         (gabarit « Vans aménagés à vendre », [data-modal="question-van"]) : elle s'ouvrait en fenêtre centrée,
         elle suit maintenant le volet « Demander un devis » (Thomas, recette Pastel du 17/12).
         Comment : le module ne recrée aucun style. Il change les classes de la fenêtre pour la brancher sur le système
         de volets existant :
         - .modal_van-compatible / .modal-compat_carte.is-devis (KapamVolets, f13) : volet flottant à droite sur
           ordinateur, feuille du bas sur mobile (sous 768 px), barre de défilement fine ;
         - morphing depuis le coin supérieur droit, fond à 50 %, fermeture animée (KapamAnimations, h06) ;
         - mise en forme des champs (libellés visibles, champs 16 px sur mobile, bouton collé en bas sur mobile) :
           classes devis-drawer_* et .kp-champ, dont le CSS de KapamVoletDevis (f12) vaut aussi pour #visite-van.
         Le script de la page (ouverture, sujet prérempli, envoi, confirmation, Échap, clic sur le fond) n'est pas
         touché : les classes dont il dépend (.modal-question_header, _contact, _separateur, [data-modal-fermer],
         .contact_form-message_btn-wr) sont gardées. Le volet de devis reste seul à porter l'id #devis-drawer.
         Typographie : « 48 h » avec espace insécable. Autres fenêtres « modal-question » (Une question ?, On
         l'installe pour vous, Venir voir ce van avec Calendly) : non modifiées, voir le journal. */
      (function () {
        var D = document, NB = '\xa0';
        var m = D.querySelector('[data-modal="question-van"]');
        var carte = m && m.querySelector('.modal-question_carte');
        if (!carte || m.id === 'visite-van') return;
        var form = carte.querySelector('form');
        var scroll;

        function el(tag, cls) { var e = D.createElement(tag); if (cls) e.className = cls; return e; }
        function classes(n, retire, ajoute) {
          if (!n) return n;
          (retire || '').split(' ').forEach(function (c) { if (c) n.classList.remove(c); });
          (ajoute || '').split(' ').forEach(function (c) { if (c) n.classList.add(c); });
          return n;
        }
        function typo(n) { if (n) n.textContent = n.textContent.replace(/\b48\s?h\b/g, '48' + NB + 'h'); }

        /* Volet et carte */
        m.id = 'visite-van';
        classes(m, 'modal-question', 'modal_van-compatible');
        classes(carte, 'modal-question_carte', 'modal-compat_carte is-devis');

        /* En-tête : titre, sous-titre, croix (même image que le volet de devis) */
        var entete = carte.querySelector('.modal-question_header');
        classes(entete, '', 'modal-compat_header is-devis');
        classes(carte.querySelector('.modal-question_titres'), 'modal-question_titres', 'devis-drawer_titres');
        classes(carte.querySelector('.modal-question_titre'), 'modal-question_titre', 'modal-compat_titre is-devis');
        var sous = classes(carte.querySelector('.modal-question_sous-titre'), 'modal-question_sous-titre', 'modal-compat_sous-titre text-size-14');
        typo(sous);
        var croix = carte.querySelector('.modal-question_fermer');
        if (croix) {
          classes(croix, 'modal-question_fermer', 'modal-compat_fermer');
          croix.setAttribute('role', 'button');
          var modele = D.querySelector('#devis-drawer .modal-compat_icone-fermer');
          if (modele) {
            var img = el('img', 'modal-compat_icone-fermer');
            img.src = modele.currentSrc || modele.src; img.alt = ''; img.loading = 'lazy';
            croix.textContent = '';
            croix.appendChild(img);
          }
        }

        /* Zone qui défile : formulaire, séparateur, coordonnées */
        scroll = el('div', 'modal-compat_scroll');
        entete.parentNode.insertBefore(scroll, entete.nextSibling);
        [].slice.call(carte.children).forEach(function (n) { if (n !== entete && n !== scroll) scroll.appendChild(n); });

        /* Formulaire : mêmes classes que le volet de devis */
        classes(carte.querySelector('.modal-question_form-block'), 'modal-question_form-block', 'devis-drawer_form-block');
        if (form) {
          classes(form, 'modal-question_form', 'devis-drawer_form');

          // Champs : un bloc .kp-champ par champ, libellé visible au-dessus (comme KapamVoletDevis)
          var blocs = [].slice.call(form.querySelectorAll('.contact_field, .modal-question_champ'));
          if (blocs.length) {
            var groupe = el('div', 'devis-drawer_groupe');
            blocs[0].parentNode.insertBefore(groupe, blocs[0]);
            blocs.forEach(function (b) {
              var champ = b.querySelector('input,textarea'), lib = b.querySelector('label');
              if (!champ) return;
              var bloc = el('div', 'kp-champ is-large');
              var l = el('label', 'kp-champ_label');
              l.textContent = lib ? lib.textContent.trim() : '';
              if (champ.id) l.htmlFor = champ.id;
              if (champ.name === 'Sujet') champ.removeAttribute('placeholder'); // « Example text » du Designer
              classes(champ, 'contact_input is-question modal-question_textarea', 'form_input is-modal-devis is-drawer' + (champ.tagName === 'TEXTAREA' ? ' is-textarea-drawer' : ''));
              bloc.appendChild(l); bloc.appendChild(champ);
              groupe.appendChild(bloc);
              b.remove();
            });
            [].slice.call(form.querySelectorAll('.contact_form-row')).forEach(function (r) { if (!r.children.length) r.remove(); });
          }

          // Consentement
          var accord = form.querySelector('label.contact_consent');
          classes(accord, 'contact_consent', 'devis-drawer_radio is-checkbox');
          classes(accord && accord.querySelector('input'), 'contact_consent_box', 'devis-drawer_radio-input');
          classes(accord && accord.querySelector('.contact_consent_text'), 'contact_consent_text', 'devis-drawer_consentement');
          classes(accord && accord.querySelector('.contact_consent_link'), 'contact_consent_link', 'devis-drawer_lien');

          // Bouton d'envoi et mention, comme sous « Envoyer ma demande » du volet de devis
          var envoi = form.querySelector('input[type="submit"]');
          var mention = form.querySelector('.devis_mention');
          if (envoi) {
            var cta = el('div', 'devis-drawer_cta');
            envoi.parentNode.insertBefore(cta, envoi);
            cta.appendChild(classes(envoi, 'contact_submit', 'is-drawer'));
            if (mention) { cta.appendChild(classes(mention, 'devis_mention', 'devis-drawer_note')); typo(mention); }
          }
        }

        // « Fermer » de la confirmation : fermeture animée comme la croix (le script de la page ferme au clic).
        var ok = carte.querySelector('.contact_form-message_btn-wr a');
        if (ok) ok.setAttribute('data-modal-fermer', '');

        var s = el('style');
        s.id = 'kapam-volet-visite';
        s.textContent =
          '#visite-van .modal-compat_scroll{display:flex;flex-direction:column;row-gap:20px}' +
          '#visite-van .kp-champ>textarea{margin:0;width:100%}' +
          '#visite-van ::placeholder{color:#61564b;opacity:1}' +
          '#visite-van input[type=checkbox]{accent-color:#0c0a09}' +
          '#visite-van .w-checkbox-input{float:none;margin-top:.1875rem}' +
          '#visite-van .w-form-label{margin-bottom:0}' +
          // L'en-tête et les coordonnées gardent leurs classes « modal-question_ » (le script de la page les masque
          // après l'envoi) : on annule ici leur mise en forme de fenêtre centrée.
          '#visite-van .modal-question_header{position:static;z-index:auto;margin:0;padding:0;border:0;background:none}' +
          '#visite-van .modal-question_separateur{background:#dbd8cd}' +
          '#visite-van .modal-question_contact{row-gap:8px}' +
          '#visite-van .contact_form-message{margin:0}' +
          '#visite-van .contact_form-message_btn-wr{width:100%}' +
          '#visite-van .contact_form-message_btn-wr .button-primary{width:100%;text-align:center}';
        D.head.appendChild(s);
      })();
    });
    lance('KapamAcces', function () {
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
    });
    lance('KapamCorrections', function () {
      /* KapamCorrections 1.2.0 (pied de page). Recette du 21/12/2026, lots 2 et 5 (22/12) : ce que l'API de Webflow
         ne permet pas de régler dans le Designer.
         - KAP-080, 081 : cartes réalisation sans lien de collection : l'adresse vient de l'attribut data-rea-slug (CMS).
         - KAP-073 : page 404, le faux champ de recherche devient un vrai formulaire vers /recherche.
         - KAP-015 : Webflow publie « radio » et « radio-2 » pour deux boutons du même groupe ; on leur rend le nom du groupe
           (data-name), sans quoi « Par téléphone » se perd à l'envoi.
         - KAP-011 : demande de devis partie d'une fiche kit sans rien ajouter à « Mon devis » : le kit, la finition, les housses et le
           prix affichés partent dans le champ Recapitulatif (déjà rempli : on n'y touche pas).
         - KAP-103 : placeholder « Example Text » de Webflow retiré ; message de succès répété masqué.
         - KAP-052, 053 : espaces insécables devant : ; ? ! % € et à l'intérieur des guillemets, « 48h » en « 48 h ». Le texte
           lui-même ne change pas. Rien n'est touché dans le configurateur, la boutique, les données CMS cachées et les champs. */
      (function () {
        var D = document, NB = '\u00a0';
        function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }

        $$('a[data-rea-slug]').forEach(function (a) {
          var s = a.getAttribute('data-rea-slug');
          if (s) a.setAttribute('href', '/realisations/' + s);
        });

        $$('._404_searchbar').forEach(function (b) {
          if (b.querySelector('input')) return;
          var texte = b.textContent.trim();
          var f = D.createElement('form');
          f.action = '/recherche'; f.method = 'get'; f.setAttribute('role', 'search');
          f.className = b.className; f.style.margin = '0';
          var i = D.createElement('input');
          i.type = 'search'; i.name = 'q'; i.required = true; i.placeholder = texte;
          i.setAttribute('aria-label', 'Rechercher sur le site');
          i.style.cssText = 'flex:1 1 auto;width:100%;min-width:0;margin:0;padding:0;border:0;background:none;font:inherit;font-size:16px;color:#0c0a09;text-overflow:ellipsis';
          f.appendChild(i);
          b.replaceWith(f);
        });

        $$('form input[type="radio"][data-name="Preference-contact"]').forEach(function (r) {
          var coche = r.checked;
          r.name = 'Preference-contact';
          if (coche) r.checked = true;
        });

        function champs() {
          $$('input[placeholder], textarea[placeholder]').forEach(function (c) {
            if (/^example text$/i.test(c.placeholder.trim())) c.placeholder = c.getAttribute('data-placeholder') || '';
          });
        }
        champs();
        window.addEventListener('load', function () { setTimeout(champs, 400); });

        $$('.w-form-done').forEach(function (d) {
          var t = d.querySelector('.contact_form-message_title'), p = d.querySelector('.contact_form-message_text');
          if (t && p && t.textContent.trim() === p.textContent.trim()) p.style.display = 'none';
        });

        if (/^\/config-kits\//.test(location.pathname)) {
          var joindre = function () {
            var champ = D.querySelector('#devis-drawer [name="Recapitulatif"]'), fiche = D.querySelector('[data-fiche="kit"]');
            if (!champ || champ.value.trim() || !fiche) return;
            var titre = fiche.querySelector('h1') || D.querySelector('h1'), choix = fiche.querySelector('.kp-ajoute');
            var prix = fiche.querySelector('.fiche-kit_prix_montant');
            var net = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
            champ.value = ['Fiche consultée : ' + net(titre), net(choix).replace(/^Ajouté avec\s*:\s*/, 'Choix : '), net(prix) && 'Prix affiché : à partir de ' + net(prix).replace(/\s*€$/, '') + NB + '€'].filter(Boolean).join('\n');
          };
          // Capture : avant le rappel de la demande (KapamVoletDevis) et l'envoi par Webflow.
          window.addEventListener('submit', function (e) { if (e.target.closest && e.target.closest('#devis-drawer')) joindre(); }, true);
          window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#devis-drawer [type="submit"]')) joindre(); }, true);
        }

        var HORS = 'script,style,noscript,textarea,select,code,svg,[contenteditable],[data-config],[data-boutique],[data-gabarits],[data-cms-donnees],[data-devis-donnees],[data-devis]';
        function typo() {
          var w = D.createTreeWalker(D.body, NodeFilter.SHOW_TEXT), n, t, u;
          while ((n = w.nextNode())) {
            t = n.nodeValue;
            if (!/[:;?!%€»«]|\dh\b/.test(t) || !n.parentElement || n.parentElement.closest(HORS)) continue;
            u = t.replace(/(\S) ([:;?!%€»])/g, '$1' + NB + '$2').replace(/« /g, '«' + NB)
              .replace(/\b(24|48)\s?h\b/g, '$1' + NB + 'h').replace(/([a-zà-ÿ]{3}):(\s*)$/i, '$1' + NB + ':$2');
            if (u !== t) n.nodeValue = u;
          }
        }
        function plusTard() { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(typo); }
        if (D.readyState === 'complete') plusTard(); else window.addEventListener('load', plusTard);
      })();
    });
  }

  if (document.readyState === 'loading') {
    var fait = false;
    var go = function () {
      if (fait || document.readyState === 'loading') return;
      fait = true;
      document.removeEventListener('readystatechange', go);
      document.removeEventListener('DOMContentLoaded', go);
      pied();
    };
    document.addEventListener('readystatechange', go);
    document.addEventListener('DOMContentLoaded', go);
  } else {
    pied();
  }
})();
