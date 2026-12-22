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
