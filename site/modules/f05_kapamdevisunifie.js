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
