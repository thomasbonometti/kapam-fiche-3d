/* MasquerBlogSansArticle 1.0.0 (pied de page). Masque les liens Blog et Guides tant qu'aucun article n'est publié.
   Ancien script de site Webflow « masquerblogsansarticle », chargé depuis :
   https://cdn.prod.website-files.com/6ac3519e411de703f70bb579%2F689e5ba67671442434f3ca35%2F6b1affab0f00645d2a33468a%2Fmasquerblogsansarticle-1.0.0.js
*/
(function(){var c=document.querySelector('[data-compte="articles"]');if(!c)return;if(c.querySelectorAll('.w-dyn-item').length>0)return;document.querySelectorAll('[data-si-articles]').forEach(function(e){e.style.display='none';});})();
