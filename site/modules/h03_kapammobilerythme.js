/* KapamMobileRythme 1.2.0 (en-tête). Mobile : écart de 12 px entre les cartes des carrousels.
   16/12/2026 : le CSS du rythme vertical est passé dans Webflow (embed Global Styles, plan d'harmonisation UI, lot 4).
   Ancien script de site Webflow « kapammobilerythme », chargé depuis :
   https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b2148f8b7ea24dd225fab65%2Fkapammobilerythme-1.1.0.js
*/
(function(){var mq=window.matchMedia('(max-width:767px)'),G=12;function fix(){document.querySelectorAll('.swiper').forEach(function(el){var s=el.swiper;if(!s||el.parentElement.closest('.swiper-slide'))return;if(s.params.slidesPerView===1)return;if(s.__kGap===undefined){s.__kGap=s.params.spaceBetween;s.on('breakpoint',function(){setTimeout(fix,0)});}var v=mq.matches?G:s.__kGap;if(s.params.spaceBetween!==v){s.params.spaceBetween=v;s.update();}});}window.addEventListener('load',function(){setTimeout(fix,60)});if(mq.addEventListener)mq.addEventListener('change',function(){setTimeout(fix,60)});})();
