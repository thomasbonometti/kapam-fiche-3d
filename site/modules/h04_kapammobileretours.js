/* KapamMobileRetours 1.2.0 (en-tête). Mobile : séparateur « · » de la réassurance du CTA final, à masquer en mobile.
   16/12/2026 : le CSS est passé dans Webflow (embed Global Styles, plan d'harmonisation UI, lot 4).
   Ancien script de site Webflow « kapammobileretours », chargé depuis :
   https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b214f40a9e059f464e30587%2Fkapammobileretours-1.1.0.js
*/
(function(){var p=function(){document.querySelectorAll('.ctaf_reassurance').forEach(function(e){if(!e.querySelector('.ctaf_sep'))e.innerHTML=e.innerHTML.replace(' · ','<span class="ctaf_sep"> · </span>')})};document.readyState=='loading'?document.addEventListener('DOMContentLoaded',p):p()})();
