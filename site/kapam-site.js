/*! Kapam · script unique du site (KapamSite 1.5.1).
   Construit par site/build.py à partir de site/modules/ : ne pas modifier ce fichier à la main.
   En-tête : KapamEspacements, KapamVideosMobile, KapamMobileRythme, KapamMobileRetours, KapamMobilePagination.
   Pied de page : MasquerBlogSansArticle, KapamCtaVideo, KapamPrix, KapamBandeau, KapamDevisUnifie, KapamBandeauDefile, KapamCartesChiffres, KapamSurvols, KapamDevisMobile, KapamAuditMobile, KapamCartesFormule, KapamVoletDevis, KapamVolets. */
(function () {
  if (window.__kapamSite) return;
  var K = window.__kapamSite = { version: '1.5.1', modules: {}, erreurs: [] };
  function lance(nom, fn) {
    try { fn(); K.modules[nom] = true; }
    catch (e) {
      K.modules[nom] = false;
      K.erreurs.push(nom);
      if (window.console) console.error('[KapamSite] ' + nom, e);
    }
  }

  /* ---------- En-tête : tout de suite ---------- */
  lance('KapamEspacements', function () {
    /* KapamEspacements 1.1.0 (en-tête). Règle d'espacement : deux sections blanches qui se suivent, la seconde perd son espace du haut (14/12).
       Ancien script de site Webflow « kapamespacements », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b205d7f249e5595176ea59e%2Fkapamespacements-1.1.0.js
    */
    (function(){var a='section:not([class]),section[class=""],section.mobile-overflow-hidden,section.section_comparison';var c=':is('+a+')+:is('+a+')>[class*="padding-section"]{padding-top:0!important}';var s=document.getElementById('kapam-espacements');if(!s){s=document.createElement('style');s.id='kapam-espacements';document.head.appendChild(s);}s.textContent=c;})();
  });
  lance('KapamVideosMobile', function () {
    /* KapamVideosMobile 1.1.0 (en-tête). Vidéos : bloque le chargement des vidéos de fond (menu sur mobile, configurateur) jusqu'à leur approche. Doit tourner pendant la lecture de la page.
       Ancien script de site Webflow « kapamvideosmobile », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b20f4bba58bdeb14341cc2b%2Fkapamvideosmobile-1.1.0.js
    */
    (()=>{var D=document,mm=matchMedia('(max-width: 991px)').matches,hp=location.pathname==='/',Q=[],H=null;
    function bloque(v){if(v.__k)return;var w=v.closest('.nav_dropdown_config_link_bg-video,.home_config_video,.home_hero_video');if(!w)return;var menu=w.matches('.nav_dropdown_config_link_bg-video'),hero=w.matches('.home_hero_video');if(menu&&!mm)return;if(hero&&!hp)return;v.__k=1;v.removeAttribute('autoplay');v.autoplay=false;v.preload='none';[].forEach.call(v.querySelectorAll('source[src]'),function(s){s.dataset.ksrc=s.getAttribute('src');s.removeAttribute('src')});if(hero)H=v;else if(!menu)Q.push(v)}
    function src(n){if(n.nodeType!==1)return;if(n.tagName==='SOURCE'&&n.parentNode&&n.parentNode.tagName==='VIDEO'){var v=n.parentNode;if(v.__k&&n.hasAttribute('src')){n.dataset.ksrc=n.getAttribute('src');n.removeAttribute('src')}else bloque(v)}else if(n.tagName==='VIDEO')bloque(n);else if(n.querySelectorAll)[].forEach.call(n.querySelectorAll('video'),bloque)}
    var mo=new MutationObserver(function(l){l.forEach(function(r){[].forEach.call(r.addedNodes,src)})});mo.observe(D,{childList:true,subtree:true});
    function joue(v){var p=v.play();p&&p.catch&&p.catch(function(){})}
    function relance(v){[].forEach.call(v.querySelectorAll('source[data-ksrc]'),function(s){s.setAttribute('src',s.dataset.ksrc)});v.load();joue(v)}
    D.addEventListener('DOMContentLoaded',function(){mo.disconnect();
    if(H){new MutationObserver(function(){if(H.querySelector('source[data-ksrc]:not([src])'))relance(H)}).observe(H,{childList:true});addEventListener('load',function(){setTimeout(function(){if(!H.getAttribute('src')&&!H.currentSrc)relance(H)},2500)})}
    if(!Q.length)return;if(!('IntersectionObserver'in window)){Q.forEach(relance);return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);relance(e.target)}})},{rootMargin:'300px 0px'});Q.forEach(function(v){io.observe(v)})})})();
  });
  lance('KapamMobileRythme', function () {
    /* KapamMobileRythme 1.1.0 (en-tête). Mobile : rythme vertical des sections et écart des carrousels.
       Ancien script de site Webflow « kapammobilerythme », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b2148f8b7ea24dd225fab65%2Fkapammobilerythme-1.1.0.js
    */
    (function(){var c='@media (max-width:767px){.padding-global.mob-padding-section-40{padding-top:64px !important;padding-bottom:64px !important;}.padding-global.mob-padding-top-56,.padding-global.mob-padding-top-40{padding-top:64px !important;}.swiper.is-argument{padding-top:24px !important;}.flex-h-bottom-sb.is-home-offres,.flex-h-bottom-sb.is-home-rea{row-gap:24px !important;}.flex-h-bottom-sb.is-home-offres{padding-bottom:24px !important;}a.home_rea_une.w-inline-block{margin-top:24px !important;}.faq_component_text-wr .spacer-30{height:24px !important;}[data-wf--kam-cta-final--variant="3-photo-plein-cadre"] .ctaf_texte{padding-top:32px !important;row-gap:32px !important;}[data-wf--kam-cta-final--variant="3-photo-plein-cadre"] .ctaf_titre-wr{row-gap:16px !important;}.footer_row-top{row-gap:32px !important;padding-bottom:32px !important;}.fiche_autre-kit_grid,.fiche-acc_fond .offres_grid,.rea-v2_autres-liste{gap:12px !important;}}';var s=document.getElementById('kapam-mobile-rythme');if(!s){s=document.createElement('style');s.id='kapam-mobile-rythme';document.head.appendChild(s);}s.textContent=c;})();(function(){var mq=window.matchMedia('(max-width:767px)'),G=12;function fix(){document.querySelectorAll('.swiper').forEach(function(el){var s=el.swiper;if(!s||el.parentElement.closest('.swiper-slide'))return;if(s.params.slidesPerView===1)return;if(s.__kGap===undefined){s.__kGap=s.params.spaceBetween;s.on('breakpoint',function(){setTimeout(fix,0)});}var v=mq.matches?G:s.__kGap;if(s.params.spaceBetween!==v){s.params.spaceBetween=v;s.update();}});}window.addEventListener('load',function(){setTimeout(fix,60)});if(mq.addEventListener)mq.addEventListener('change',function(){setTimeout(fix,60)});})();
  });
  lance('KapamMobileRetours', function () {
    /* KapamMobileRetours 1.1.0 (en-tête). Mobile : retours de Thomas (CTA final, FAQ, logos, réassurance).
       Ancien script de site Webflow « kapammobileretours », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b214f40a9e059f464e30587%2Fkapammobileretours-1.1.0.js
    */
    (function(){var c='@media (max-width:767px){.home_section-logo .logo-baner_collec{padding-bottom:0 !important;}.final-cat_type_section{overflow:hidden;}.final-cat_type_section .kapam-cta-video{top:-120px !important;bottom:auto !important;height:466px !important;}.ctaf_section[data-wf--kam-cta-final--variant="3-photo-plein-cadre"]{padding:0 20px 40px !important;}[data-wf--kam-cta-final--variant="3-photo-plein-cadre"] .ctaf_carte{padding:0 12px 12px !important;}[data-wf--kam-cta-final--variant="3-photo-plein-cadre"] .ctaf_media{position:relative !important;inset:auto !important;order:-1;width:auto !important;height:auto !important;aspect-ratio:4 / 3;margin:0 -12px;border-radius:16px 16px 0 0;overflow:hidden;}[data-wf--kam-cta-final--variant="3-photo-plein-cadre"] .ctaf_texte{margin-top:-48px;}section.mobile-overflow-hidden+section.overflow-hidden:has(.is-argument)>[class*="padding-section"]{padding-top:0 !important;}.faq_component:has(>.faq_component_text-wr .button-primary){gap:0}.faq_component_text-wr:has(.button-primary){display:contents}.faq_component:has(>.faq_component_text-wr .button-primary)>:not(.faq_component_text-wr){order:1}.faq_component_text-wr>.spacer-30~*{order:2}.faq_component_text-wr>.spacer-30+:is(.button-primary,:has(.button-primary)){margin-top:24px}.faq_component_text-wr>.spacer-30~.spacer-30{height:12px}.faq_dropdown.is-open{background-color:transparent !important}.ctaf_reassurance{text-align:center !important}.ctaf_sep{display:block;height:0;overflow:hidden}}';var s=document.getElementById('kapam-mobile-retours');if(!s){s=document.createElement('style');s.id='kapam-mobile-retours';document.head.appendChild(s);}s.textContent=c;var p=function(){document.querySelectorAll('.ctaf_reassurance').forEach(function(e){if(!e.querySelector('.ctaf_sep'))e.innerHTML=e.innerHTML.replace(' · ','<span class="ctaf_sep"> · </span>')})};document.readyState=='loading'?document.addEventListener('DOMContentLoaded',p):p()})();
  });
  lance('KapamMobilePagination', function () {
    /* KapamMobilePagination 1.3.0 (en-tête). Mobile : pagination des carrousels et échelle typo.
       Ancien script de site Webflow « kapammobilepagination », chargé depuis :
       https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b215d796ff4f00ca2c73465%2Fkapammobilepagination-1.3.0.js
    */
    (function(){document.head.insertAdjacentHTML('beforeend','<style id="kmp">@media (max-width:767px){.formule_card_image .tag{font-size:11px!important;letter-spacing:-.02em!important;padding:7px!important;width:fit-content!important;max-width:100%!important;white-space:normal!important;line-height:1.35!important}.swiper-mobile-element-wr .swiper-pagination{gap:0!important;height:2px!important;background:#e7e5e4!important;border-radius:2px}.swiper-mobile-element-wr .swiper-pagination-bullet{height:2px!important;margin:0!important;background:0 0!important;border-radius:2px!important}.swiper-mobile-element-wr .swiper-pagination-bullet-active{background:#0c0a09!important}.swiper-mobile-btn-wr{width:auto!important;gap:0!important}.swiper-mobile-element-wr :is(.swiper-button-prev,.swiper-button-next){border:0!important;background:0 0!important;width:40px!important;height:40px!important}.swiper-mobile-element-wr [class*=swiper-button] img{width:18px!important;height:18px!important}.swiper-mobile-element-wr .swiper-button-disabled{opacity:.3!important}h1.heading-style-h1,h1.heading-style-h2,.formule-hero_titre{font-size:32px!important;line-height:1.08!important;letter-spacing:-.02em!important}.fiche-kit_titre,.fiche-van_hero_title,.boutique_h1,.recherche_h1,.rea-post_title{font-size:28px!important;line-height:1.1!important}h2.heading-style-h2{font-size:26px!important;line-height:1.1!important;letter-spacing:-.03em!important}.ctaf_titre,.final-cta_type-1_title{font-family:Rethink,sans-serif!important;font-size:24px!important;line-height:1.1!important;letter-spacing:-.03em!important}.formule_card_title,.slider-argument_title,.slider-vente-van_title{font-family:Geist,sans-serif!important;font-size:18px!important;font-weight:500!important;line-height:1.25!important}.text-size-18:not(.text-mobile-14),.slider-argument_text,.ctaf_accroche{font-size:16px!important;line-height:1.5!important}.faq_title{font-size:16px!important;line-height:1.4!important}}</style>')})();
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
          { largeur: 1280, fichier: 'kapam-cta-van-720.mp4' },
          { largeur: 1920, fichier: 'kapam-cta-van-1080.mp4' }
        ];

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

          var charge = false;
          function charger() {
            if (charge) return;
            charge = true;
            video.src = BASE + choisir(boite).fichier;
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
          var imgs = document.querySelectorAll('.final-cta_type-1-img');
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
      /* KapamCartesFormule 1.0.0 (pied de page). Cartes formule sur mobile : composant commun à l'accueil
         et aux landings Bordeaux, Kit aménagement van, fourgon et Trafic.
         Version 1 validée par Thomas le 15/12/2026 sur l'accueil (planche 3, code de page d'abord),
         étendue aux landings le 15/12 au soir ; ce module remplace le code de l'accueil.
         - Dans chaque carte : « Découvrir la formule » en bouton vers la page de la formule, l'action
           d'origine (Configurer, Voir nos kits, Demander un devis…) en lien souligné dessous, centrés.
         - « Comparer les formules » passe sous les cartes.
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
          + '.kp-cf-section>.flex-h-bottom-sb.is-home-offres>a[href="/amenagement/offres"]{order:2;margin-top:32px}'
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
          if (sec && sec.querySelector(':scope > .flex-h-bottom-sb.is-home-offres > a[href="/amenagement/offres"]')) {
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
    });
    lance('KapamVolets', function () {
      /* KapamVolets 1.1.1 (pied de page). Style commun des volets et fenêtres du site.
         Validé par Thomas le 16/12/2026 à 11 h 23 (planche volets-systeme-test.png).
         1.1.0 (configurateur aligné, demandé par Thomas à 11 h 30) : sur ordinateur (992 px et plus),
         volets du configurateur (détail d'une option, Détail du devis) flottants, 16 px sous l'en-tête
         du configurateur, à droite et en bas, coins arrondis ; sur mobile et tablette, ses feuilles
         (volets et fenêtres) laissent 48 px en haut, au lieu de 84 vh et 88 svh. Les points de bascule
         du configurateur sont gardés (volets en feuille jusqu'à 991 px, fenêtres jusqu'à 767 px).
         1.1.1 : sélecteur renforcé, le style du configurateur (chargé après) remettait le volet en bas.
         Concerne :
         - les volets latéraux (composant modal_van-compatible) : Demander un devis, Mon devis (avec
           son panneau « Comment ça marche ? »), Véhicules compatibles avec ce kit (fiches kit),
           Compatibilité des kits par véhicule (landings), Comparez nos modèles (fiche van, landing) ;
         - les fenêtres de question (modal-question) : Une question ?, Venir voir ce van, On l'installe
           pour vous.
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
