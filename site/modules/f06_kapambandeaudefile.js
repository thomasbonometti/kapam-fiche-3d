/* KapamBandeauDefile 1.0.0 (pied de page). Le bandeau remonte au défilement (classe html.kapam-defile).
   Ancien script de site Webflow « kapambandeaudefile », chargé depuis :
   https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b20f43ebe8296272ea6be18%2Fkapambandeaudefile-1.0.0.js
*/
(function(){var H=document.documentElement,b;function maj(){b=b||document.querySelector('.header_baner');if(!b)return;H.style.setProperty('--kapam-bandeau',b.offsetHeight+'px');var s=window.scrollY>48;if(s!==H.classList.contains('kapam-defile'))H.classList.toggle('kapam-defile',s)}addEventListener('scroll',maj,{passive:true});addEventListener('resize',maj);if(document.readyState!=='loading')maj();else document.addEventListener('DOMContentLoaded',maj)})();
