/* KapamEspacements 1.1.0 (en-tête). Règle d'espacement : deux sections blanches qui se suivent, la seconde perd son espace du haut (14/12).
   Ancien script de site Webflow « kapamespacements », chargé depuis :
   https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b205d7f249e5595176ea59e%2Fkapamespacements-1.1.0.js
*/
(function(){var a='section:not([class]),section[class=""],section.mobile-overflow-hidden,section.section_comparison';var c=':is('+a+')+:is('+a+')>[class*="padding-section"]{padding-top:0!important}';var s=document.getElementById('kapam-espacements');if(!s){s=document.createElement('style');s.id='kapam-espacements';document.head.appendChild(s);}s.textContent=c;})();
