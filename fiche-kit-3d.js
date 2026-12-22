/* ==========================================================================
   Kapam · fiche kit avec vue 3D (07/12/2026)
   Script du gabarit Webflow « Config · Kits Template » (/config-kits/<kit>).

   - La 3D prend la première place de la galerie ([data-champ="visuel"]). Les rendus 3D du kit viennent
     de la liste CMS « Vues 3D » ([data-k3f="vues"] img) et deviennent les vignettes ([data-champ="vignettes"]).
     Les photos ne suivent pas les choix : seule la 3D change.
   - Les sélecteurs du configurateur v11 (finition, stratifié si Best, housses de literie) remplacent
     les boutons radio du formulaire de la fiche. En Best, « Mobilier bicolore » ajoute un deuxième stratifié
     (v1.1.0, 07/12/2026, demande de Willy au point du 07/12).
     v1.2.1 (16/12/2026) : le mobilier bicolore revient. La v1.2.0 du 15/12 (remises du CMS) était partie de
     la branche principale, sans la branche « bicolore » (v1.1.0 et v1.1.1) : les deux sont réunies.
     Triply : « même tarif que Soft » retiré (plus vrai avec les remises ; variante B validée par Thomas le 16/12).
   - Le prix « À partir de » est lu dans la grille du CMS de la page ([data-item="grille"]),
     plus les suppléments du tissu et du stratifié.
   - Les choix du visiteur sont écrits dans des champs cachés du formulaire « Ajouter à mon devis »
     (Finition, Tissu, Stratifie), lisibles par window.kapamFiche.choix() et diffusés par l'évènement
     « kapam:fiche-choix » à chaque changement.

   Les autres fichiers (moteur 3D, three.js, modèles, textures, nuanciers) sont lus à côté de ce script.
   ========================================================================== */
(function(){
"use strict";
if(window.kapamFiche) return;

var SCRIPT = document.currentScript || [].filter.call(document.scripts, function(s){ return /kapam-fiche-3d/.test(s.src); })[0];
var BASE = SCRIPT && SCRIPT.src ? SCRIPT.src.replace(/[?#].*$/, "").replace(/[^\/]*$/, "") : "";
var API = "kapamFiche3d";
var NBSP = " ";

/* ---------- Kits : modèle 3D (longueur L1, Combi T3, comme les rendus) et finitions proposées ---------- */
var KITS = {
  travel:{ code:"Travel", modele3d:"travel_l1", finitions:["Soft", "Triply", "Best"] },
  mado:{ code:"Mado", modele3d:"mado_l1", finitions:["Soft", "Best"] },
  madel:{ code:"Madel", modele3d:"madel_l1", finitions:["Soft", "Best"] },
  combi:{ code:"Combi", modele3d:"t3", finitions:["Soft", "Triply", "Best"] }
};
var FINITIONS = {
  Soft:{ sous:"Bois brut, finition essentielle", photo:"img/finitions/soft.webp" },
  Triply:{ sous:"Bois triply", photo:"img/finitions/triply.webp" },
  Best:{ sous:"Stratifié, finition supérieure", photo:"img/finitions/best.webp" }
};
var DEFAUT = { stratifie_decor:"u_H852_W03", stratifie2_decor:"u_025_CST", literie_decor:"t_coton_sapin" };   // Best : décors provisoires (Design 1), à faire choisir par Willy
/* Mobilier bicolore (Best) : un deuxième stratifié, comme dans le configurateur v11 (option « Mobilier bicolore »).
   Supplément du configurateur : 249 € en L1, 299 € en L2. La fiche part des prix L1 (« À partir de »), donc 249 €. (07/12/2026) */
var BICOLORE = { id:"3e370bd669cd81ca97bee98459905ce5", sup:249, supL2:299 };   // libellé « + 249 à 299 € » demandé par Mathilde (Pastel 166, 14/12/2026)

/* ---------- Outils ---------- */
function $(s, r){ return (r || document).querySelector(s); }
function $$(s, r){ return [].slice.call((r || document).querySelectorAll(s)); }
function ech(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]; }); }
function nombre(n){ return Math.round(n).toLocaleString("fr-FR").replace(/\s/g, NBSP); }
function euros(n){ return nombre(n) + NBSP + "€"; }
function adresse(u){ return u && !/^(https?:|data:|blob:|\/)/.test(u) ? BASE + u : u; }
/* KAP-118 (validé par Thomas le 22/12) : three.js demande Safari ou iOS 16.4 au moins. Avant, message clair et photo du kit. */
function moteurOk(){ try { new Function("class A{static{}}"); return true; } catch(e){ return false; } }
function chargerScript(src){ return new Promise(function(ok, ko){ var s = document.createElement("script"); s.src = src; s.async = true; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
function api(){ return window[API]; }

/* ---------- La page : kit, galerie, formulaire, prix ---------- */
var visuel = $('[data-champ="visuel"]');
var modal = document.getElementById("modal-kit-compatible");
var cle = (modal && modal.dataset.kit) || location.pathname.replace(/\/+$/, "").split("/").pop();
if(!visuel || !KITS[cle]) return;
if(document.getElementById("page")){ console.warn("Kapam fiche 3D : un élément #page existe déjà, la vue 3D n'est pas montée."); return; }
var KIT = KITS[cle];

// Remises du CMS (15/12/2026) : champ « Remise (%) » de la ligne de grille ou de sa finition (data-remise-finition),
// la plus forte, sans cumul ; elle s'arrête le lendemain de « Fin de la remise ». Même règle que le configurateur.
function remiseEnCours(r, fin){
  var x = parseFloat(String(r == null ? "" : r).replace(",", "."));
  if(!(x > 0 && x < 100)) return 0;
  if(fin){
    var m = String(fin).match(/^(\d{4})-(\d{2})-(\d{2})/), d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(fin);
    if(!isNaN(d.getTime())){ d.setHours(23, 59, 59, 999); if(new Date() > d) return 0; }
  }
  return x;
}
function remiser(p, x){ if(!x) return p; var b = p * (100 - x) / 100; return p === Math.round(p) ? Math.floor(b + 1e-9) : Math.round(b * 100) / 100; }

// Grille des prix du CMS (une ligne par véhicule, longueur et finition) : le plus petit prix (remisé) par finition
var PRIX = {}, AVANT = {};
$$('[data-item="grille"][data-kit="' + cle + '"]').forEach(function(l){
  var brut = parseFloat(l.dataset.prix), f = (l.dataset.finition || "").toLowerCase(), st = l.dataset.statut || "";
  if(!isFinite(brut) || !f || /retir|cr[ée]er/i.test(st)) return;
  var x = Math.max(remiseEnCours(l.dataset.remise, l.dataset.finRemise), remiseEnCours(l.dataset.remiseFinition, l.dataset.finRemiseFinition));
  var p = remiser(brut, x);
  var F = f.charAt(0).toUpperCase() + f.slice(1);
  if(!(F in PRIX) || p < PRIX[F]){ PRIX[F] = p; AVANT[F] = x ? brut : 0; }
});
function barre(n){ return '<s data-prix-avant style="opacity:.55;font-weight:400;margin-right:.35em;white-space:nowrap">' + euros(n) + '</s>'; }
var prixMini = $$('[data-champ="prix-mini"]');
if(!PRIX.Soft && prixMini[0]){ var lu = parseFloat(prixMini[0].textContent.replace(/[^\d,.]/g, "").replace(",", ".")); if(isFinite(lu)) PRIX.Soft = lu; }
KIT.finitions = KIT.finitions.filter(function(f){ return f === "Soft" || PRIX[f]; });

/* État lu par le module 3D (mêmes noms que dans le configurateur) */
window.etat = { kit:KIT.code, modele3d:KIT.modele3d, finition:"Soft", vehiculeId:null, longueur:null, montage:"soi-meme", options:{},
  attributs:{ stratifie:"Basic / Design 1", stratifie_decor:DEFAUT.stratifie_decor, stratifie_famille:"Tous",
    stratifie2:"Basic / Design 1", stratifie2_decor:DEFAUT.stratifie2_decor, stratifie2_famille:"Tous",
    literie:"Coton 100 %", literie_decor:DEFAUT.literie_decor } };
window.C = { options:[], vehicules:[] };
window.etat3d = function(){ return { sol:"s_blanc_fiche", paroi:"p_tole", vitres:{ droite:false, gauche:false, arriere:false }, marchepied:false }; };
window.urlDecor = function(d){ return d && d.image ? adresse(d.image) : ""; };
window.KAPAM_FICHE = { az:65, el:24, soft:"#ccb28b", lum:{ envJour:1.65, keyJour:2.5 }, fond:"#edece6", base:BASE, glb:true, api:API };
var etat = window.etat;
var NUANCIERS = { "Stratifié":{ decors:[] }, "Tissu":{ decors:[] } };
function decorDe(nu, id){ return (NUANCIERS[nu].decors || []).filter(function(d){ return d.id === id; })[0] || null; }

/* ---------- Habillage (tokens du configurateur v11, polices du site) ---------- */
var css = document.createElement("style");
css.id = "kapam-fiche-3d";
css.textContent = [
":root{--k3f-ink:#0c0a09;--k3f-blanc:#fff;--k3f-s100:#edece6;--k3f-s200:#dbd8cd;--k3f-s300:#c4c0ad;--k3f-s700:#766a58;--k3f-s800:#61564b;--k3f-fond:#edece6;--k3f-police:Geist,Arial,sans-serif}",
"[data-k3f] [hidden],.k3f-masque{display:none !important}",
"[data-k3f],[data-k3f] button{font-family:var(--k3f-police);-webkit-font-smoothing:antialiased}",
"[data-k3f] button{cursor:pointer;color:inherit;font-size:inherit;line-height:inherit;margin:0}",
"[data-k3f] :focus-visible{outline:2px solid var(--k3f-ink);outline-offset:2px}",
"[data-k3f=\"vues\"]{display:none !important}",
/* Galerie */
".k3f-hote{position:relative;overflow:hidden}",
".k3f-hote > :not(.k3f-cadre){display:none !important}",
".k3f-cadre{position:absolute;inset:0;background:var(--k3f-fond);overflow:hidden}",
".k3f-cadre > img.k3f-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;margin:0;max-width:none}",
".k3f-cadre[data-vue=\"3d\"] > img.k3f-photo{opacity:0;transition:opacity .25s;pointer-events:none}",
".k3f-cadre[data-vue=\"3d\"].attente > img.k3f-photo{opacity:1}",
".k3f-cadre[data-vue=\"photo\"] [data-vue3d]{visibility:hidden}",
".k3f-cadre [data-vue3d]{position:absolute;inset:0}",
".k3f-outils{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:8px;pointer-events:none}",
".k3f-cadre[data-vue=\"photo\"] .k3f-outils{display:none}",
".k3f-outils > *{pointer-events:auto}",
".k3f-puce{display:inline-flex;align-items:center;gap:6px;background:color-mix(in srgb, var(--k3f-blanc) 92%, transparent);border:1px solid var(--k3f-s200);border-radius:9999px;padding:4px 12px;font:500 12px/1.5 var(--k3f-police);color:var(--k3f-ink)}",
".k3f-puce.k3f-aide{pointer-events:none;transition:opacity .4s}",
".k3f-puce.k3f-aide.vu{opacity:0}",
".k3f-puce.k3f-charge{pointer-events:none}",
".k3f-puce.k3f-charge::before{content:\"\";width:10px;height:10px;border-radius:50%;border:2px solid var(--k3f-s300);border-top-color:var(--k3f-ink);animation:k3f-tourne .8s linear infinite}",
"@keyframes k3f-tourne{to{transform:rotate(360deg)}}",
".k3f-zoom{margin-left:auto;height:32px;padding:0;gap:0;overflow:hidden}",
".k3f-zoom button{width:34px;height:100%;padding:0;border:0;background:none;display:inline-flex;align-items:center;justify-content:center}",
".k3f-zoom button + button{border-left:1px solid var(--k3f-s200)}",
".k3f-zoom button[aria-disabled=\"true\"]{color:var(--k3f-s300);cursor:default}",
".k3f-zoom button:not([aria-disabled=\"true\"]):hover,.k3f-recentrer:hover{background:color-mix(in srgb, var(--k3f-ink) 6%, transparent)}",
".k3f-recentrer{width:32px;height:32px;padding:0;justify-content:center}",
"@media (pointer:coarse){.k3f-zoom{height:44px}.k3f-zoom button{width:44px}.k3f-recentrer{width:44px;height:44px}}",
".k3f-outils svg,.k3f-dock svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}",
".k3f-vignette{position:relative;padding:0;border:1px solid transparent;border-radius:8px;background:var(--k3f-fond);aspect-ratio:73 / 58;overflow:hidden;min-width:0}",
".k3f-vignette img{width:100%;height:100%;object-fit:contain;display:block;margin:0;max-width:none}",
".k3f-vignette[aria-current=\"true\"]{border-color:var(--k3f-ink);box-shadow:0 0 0 1px var(--k3f-ink)}",
".k3f-badge3d{position:absolute;left:4px;top:4px;background:var(--k3f-ink);color:var(--k3f-blanc);border-radius:4px;padding:1px 5px;font:700 10px/1.4 var(--k3f-police);letter-spacing:.04em}",
"@media (max-width:991px){.k3f-vignettes{display:flex !important;overflow-x:auto;scrollbar-width:none;gap:8px}.k3f-vignettes::-webkit-scrollbar{display:none}.k3f-vignette{flex:0 0 76px}}",
/* Module 3D monté dans le cadre (ses commandes de configurateur sont masquées) */
"[data-vue3d] .scene3d,.k3f-dock .scene3d{position:absolute !important;inset:0;margin:0 !important;max-width:none !important;padding:0 !important;z-index:auto !important}",
".scene3d .cadre{height:100% !important;min-height:0 !important;border:0 !important;border-radius:0 !important;background:transparent !important}",
".scene3d canvas{touch-action:pan-y !important}",
".scene3d .haut,.scene3d .bas,.scene3d .calque,.scene3d .taille3d,.scene3d .poignee,.scene3d .ciel,.scene3d .zone3d,.scene3d .etat{display:none !important}",
/* Téléphone : la 3D reste visible en haut pendant les choix */
".k3f-dock{position:fixed;left:0;right:0;top:0;height:32vh;z-index:900;background:var(--k3f-fond);border-bottom:1px solid var(--k3f-s200);box-shadow:0 4px 12px rgb(0 0 0 / .08);transform:translateY(-120%);transition:transform .25s ease;display:none}",
".k3f-dock.ouvert{transform:none}",
".k3f-dock .k3f-remonter{position:absolute;right:12px;bottom:12px;z-index:2}",
"@media (max-width:991px){.k3f-dock{display:block}}",
/* Prix */
".k3f-dont{font:400 12px/1.5 var(--k3f-police);color:var(--k3f-s800);margin-top:4px}",
".k3f-dont:empty{display:none}",
/* Sélecteurs repris du configurateur v11 */
".k3f-selecteurs{display:flex;flex-direction:column;gap:32px;margin-bottom:24px;color:var(--k3f-ink)}",
".k3f-nuancier{display:flex;flex-direction:column;gap:12px}",
".k3f-tete{display:flex;align-items:baseline;justify-content:space-between;gap:12px;min-width:0}",
".k3f-champ{font:500 16px/1.5 var(--k3f-police);flex:none}",
".k3f-choisi{min-width:0;font:400 14px/1.5 var(--k3f-police);color:var(--k3f-s700);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".k3f-choisi strong{color:var(--k3f-ink);font-weight:500}",
".k3f-pile{display:flex;flex-direction:column;gap:8px}",
".k3f-choix{display:grid;grid-template-columns:16px 56px minmax(0,1fr);grid-template-rows:auto auto;column-gap:12px;row-gap:4px;width:100%;text-align:left;background:var(--k3f-blanc);border:1px solid var(--k3f-s200);border-radius:12px;padding:12px;transition:border-color 150ms, box-shadow 150ms}",
".k3f-choix::before{content:\"\";grid-column:1;grid-row:1 / span 2;align-self:center;width:16px;height:16px;border-radius:9999px;border:1px solid var(--k3f-s200);background:var(--k3f-blanc)}",
".k3f-choix:hover{border-color:var(--k3f-s300)}",
".k3f-choix[aria-pressed=\"true\"],.k3f-choix[aria-pressed=\"true\"]:hover{border-color:var(--k3f-ink);box-shadow:inset 0 0 0 1px var(--k3f-ink)}",
".k3f-choix[aria-pressed=\"true\"]::before{border-color:var(--k3f-ink);background:var(--k3f-blanc);box-shadow:inset 0 0 0 4px var(--k3f-ink)}",
".k3f-choix .k3f-visu{grid-column:2;grid-row:1 / span 2;align-self:center;width:56px;height:56px;border-radius:8px;overflow:hidden;background:#ECEBE6;border:1px solid var(--k3f-s200)}",
".k3f-choix .k3f-visu img{width:100%;height:100%;object-fit:cover;display:block;margin:0}",
".k3f-choix .k3f-corps{grid-column:3;grid-row:1;align-self:end;display:flex;flex-direction:column;gap:2px;min-width:0}",
".k3f-choix .k3f-titre{font:500 16px/1.5 var(--k3f-police)}",
".k3f-choix .k3f-sous{font:400 14px/1.5 var(--k3f-police);color:var(--k3f-s800)}",
".k3f-choix .k3f-prix-t{grid-column:3;grid-row:2;align-self:start;font:400 14px/1.5 var(--k3f-police);color:var(--k3f-s800)}",
".k3f-pastilles{display:flex;flex-wrap:wrap;gap:8px}",
".k3f-pastille{display:flex;align-items:center;gap:8px;padding:5px 12px 5px 5px;border:1px solid var(--k3f-s200);border-radius:9999px;background:transparent;text-align:left}",
".k3f-pastille[aria-checked=\"true\"]{border-color:var(--k3f-ink);box-shadow:0 0 0 1px var(--k3f-ink)}",
".k3f-pastille .k3f-ech{width:26px;height:26px;border-radius:50%;border:1px solid var(--k3f-s200);background-size:cover;background-position:center;flex:none}",
".k3f-pastille .k3f-lib{font:500 13px/1.5 var(--k3f-police);white-space:nowrap}",
".k3f-pastille .k3f-sous{font:400 12px/1.5 var(--k3f-police);color:var(--k3f-s800);white-space:nowrap}",
".k3f-filtres{display:flex;gap:6px;flex-wrap:wrap}",
".k3f-filtre{border:1px solid var(--k3f-s200);border-radius:9999px;background:var(--k3f-blanc);padding:3px 12px;font:500 12px/1.5 var(--k3f-police)}",
".k3f-filtre[aria-pressed=\"true\"]{background:var(--k3f-ink);border-color:var(--k3f-ink);color:var(--k3f-blanc)}",
".k3f-decors{display:grid;grid-template-columns:repeat(auto-fill,44px);gap:10px;padding:4px}",
".k3f-decor{position:relative;width:44px;height:44px;padding:0;border:1px solid var(--k3f-s200);border-radius:50%;background:none;overflow:visible}",
".k3f-decor img,.k3f-decor .k3f-aplat{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;margin:0}",
".k3f-decor[aria-pressed=\"true\"]{outline:2px solid var(--k3f-ink);outline-offset:2px;border-color:transparent}",
".k3f-decor[aria-pressed=\"true\"]::after{content:\"✓\";position:absolute;right:-5px;bottom:-5px;width:18px;height:18px;border-radius:50%;background:var(--k3f-ink);color:var(--k3f-blanc);font:700 11px/18px system-ui,sans-serif;text-align:center;box-shadow:0 0 0 2px var(--k3f-blanc);pointer-events:none}",
"@media (max-width:767px){.k3f-decors{grid-template-columns:repeat(auto-fill,40px)}.k3f-decor{width:40px;height:40px}}",
/* Mobilier bicolore : case à cocher (sans vignette) */
".k3f-choix.k3f-bicolore{grid-template-columns:16px minmax(0,1fr)}",
".k3f-choix.k3f-bicolore::before{border-radius:4px}",
".k3f-choix.k3f-bicolore[aria-pressed=\"true\"]::before{border-radius:4px;background:var(--k3f-ink);box-shadow:inset 0 0 0 3px var(--k3f-blanc)}",
".k3f-choix.k3f-bicolore .k3f-corps,.k3f-choix.k3f-bicolore .k3f-prix-t{grid-column:2}"
].join("\n");
document.head.appendChild(css);

/* ---------- Galerie : cadre de la 3D, photos des rendus ---------- */
var VUES = $$('[data-k3f="vues"] img').filter(function(i){ return i.getAttribute("src"); });
var posterCMS = $("img", visuel);
visuel.classList.add("k3f-hote");
visuel.insertAdjacentHTML("beforeend",
  '<div class="k3f-cadre attente" data-vue="3d" data-k3f="cadre">' +
    '<img class="k3f-photo" alt="" decoding="async">' +
    '<div data-vue3d></div>' +
    '<div class="k3f-outils">' +
      '<span class="k3f-puce k3f-charge" data-k3f-charge>Chargement de la 3D…</span>' +
      '<span class="k3f-puce k3f-aide" data-k3f-aide hidden>Faites tourner le kit, zoomez</span>' +
      '<span class="k3f-puce k3f-zoom" role="group" aria-label="Zoom" data-k3f-zoom-groupe hidden>' +
        '<button type="button" data-k3f-zoom="-1" title="Zoom arrière" aria-label="Zoom arrière"><svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button>' +
        '<button type="button" data-k3f-zoom="1" title="Zoom avant" aria-label="Zoom avant"><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></svg></button>' +
      '</span>' +
      '<button type="button" class="k3f-puce k3f-recentrer" data-k3f-recentrer title="Revenir à la vue de départ" aria-label="Revenir à la vue de départ" hidden>' +
        '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button>' +
    '</div>' +
  '</div>');
var cadre = $(".k3f-cadre", visuel), photo = $(".k3f-photo", cadre);

function copierImage(src, dest){
  dest.src = src.currentSrc || src.getAttribute("src");
  if(src.getAttribute("srcset")){ dest.setAttribute("srcset", src.getAttribute("srcset")); dest.setAttribute("sizes", "(max-width: 991px) 100vw, 560px"); }
  else { dest.removeAttribute("srcset"); dest.removeAttribute("sizes"); }
}
var poster = VUES[0] || posterCMS;
if(poster) copierImage(poster, photo);
photo.alt = "";

var vignettes = $('[data-champ="vignettes"]'), vueCourante = -1;   // -1 : la 3D
if(vignettes && VUES.length){
  vignettes.classList.add("k3f-vignettes");
  vignettes.setAttribute("data-k3f", "vignettes");
  vignettes.setAttribute("role", "group");
  vignettes.setAttribute("aria-label", "Choisir une vue");
  var b3d = document.createElement("button");
  b3d.type = "button"; b3d.className = "k3f-vignette"; b3d.dataset.k3fVue = "-1"; b3d.setAttribute("aria-label", "Vue 3D, finition et tissu choisis");
  var i3d = document.createElement("img"); copierImage(VUES[0], i3d); i3d.alt = ""; i3d.setAttribute("sizes", "80px");
  b3d.appendChild(i3d); b3d.insertAdjacentHTML("beforeend", '<span class="k3f-badge3d">3D</span>');
  vignettes.appendChild(b3d);
  VUES.forEach(function(img, n){
    // l'image de la liste CMS est déplacée dans sa vignette (elle garde son texte alternatif et ses tailles)
    var b = document.createElement("button");
    b.type = "button"; b.className = "k3f-vignette"; b.dataset.k3fVue = String(n);
    b.setAttribute("aria-label", "Photo : " + (img.alt || "vue " + (n + 1)));
    img.setAttribute("loading", "lazy"); if(img.getAttribute("srcset")) img.setAttribute("sizes", "80px");
    b.appendChild(img);
    vignettes.appendChild(b);
  });
}
function rendreGalerie(){
  cadre.dataset.vue = vueCourante < 0 ? "3d" : "photo";
  if(vueCourante >= 0){ copierImage(VUES[vueCourante], photo); photo.alt = VUES[vueCourante].alt || ""; }
  else if(poster){ copierImage(poster, photo); photo.alt = ""; }
  $$(".k3f-vignette", vignettes || document).forEach(function(b){ b.setAttribute("aria-current", +b.dataset.k3fVue === vueCourante ? "true" : "false"); });
}
function retourA3d(){ if(vueCourante !== -1){ vueCourante = -1; rendreGalerie(); } }
rendreGalerie();

/* ---------- Formulaire : les sélecteurs de la 3D à la place des boutons radio ---------- */
var form = (visuel.closest(".fiche-kit_grid") || document).querySelector("form") || $(".fiche-kit_infos form");
var listes = form ? $$(".w-dyn-list", form).filter(function(l){ return l.querySelector('input[type="radio"]'); }) : [];
var bloc = document.createElement("div");
bloc.id = "page"; bloc.className = "k3f-choix-bloc"; bloc.setAttribute("data-k3f", "choix");
bloc.innerHTML = '<div class="col-scene" hidden></div>' +
  '<input type="checkbox" data-option="3e370bd669cd81e594abef8c56ea6637" checked hidden aria-hidden="true" tabindex="-1">' +   // trappe du caisson D, offerte (visible sur les rendus)
  '<div class="k3f-selecteurs" data-k3f-selecteurs></div>' +
  '<input type="hidden" name="Finition" data-name="Finition" data-k3f-champ="finition">' +
  '<input type="hidden" name="Tissu" data-name="Tissu" data-k3f-champ="tissu">' +
  '<input type="hidden" name="Stratifie" data-name="Stratifie" data-k3f-champ="stratifie">';
if(listes.length){
  // de la tête du premier sélecteur à la dernière liste : masqués (rien n'est supprimé)
  var premier = listes[0].previousElementSibling && listes[0].previousElementSibling.matches(".fiche-kit_selecteur_tete") ? listes[0].previousElementSibling : listes[0];
  var dernier = listes[listes.length - 1], el = premier;
  premier.parentNode.insertBefore(bloc, premier);
  while(el){ var suivant = el.nextElementSibling; el.classList.add("k3f-masque"); if(el === dernier) break; el = suivant; }
} else if(form){
  var envoi = $('[type="submit"]', form);
  if(envoi) envoi.parentNode.insertBefore(bloc, envoi); else form.insertBefore(bloc, form.firstChild);
} else {
  var infos = $(".fiche-kit_infos") || visuel.parentNode;
  infos.appendChild(bloc);
}

/* Prix : « À partir de » de la finition, plus les suppléments ; ligne « dont… » sous le montant */
var dontEl = null;
if(prixMini[0]){
  dontEl = document.createElement("div");
  dontEl.className = "k3f-dont"; dontEl.setAttribute("aria-live", "polite"); dontEl.setAttribute("data-k3f", "dont");
  var ligne = prixMini[0].parentNode;
  ligne.parentNode.insertBefore(dontEl, ligne.nextSibling);
}
function prix(){
  var base = PRIX[etat.finition] || PRIX.Soft || 0, dont = [];
  var t = decorDe("Tissu", etat.attributs.literie_decor), st = t && +t.sup || 0;
  if(st){ dont.push((t.gamme === "Velours" ? "velours" : "toile Vercors") + " +" + NBSP + euros(st)); }
  var s = etat.finition === "Best" ? decorDe("Stratifié", etat.attributs.stratifie_decor) : null, ss = s && +s.sup || 0;
  if(ss){ dont.push("stratifié Design 2 · 3 · 4 +" + NBSP + euros(ss)); }
  var bi = bicolore(), s2 = bi ? decorDe("Stratifié", etat.attributs.stratifie2_decor) : null, sb = bi ? BICOLORE.sup : 0, ss2 = s2 && +s2.sup || 0;
  if(sb){ dont.push("mobilier bicolore +" + NBSP + euros(sb)); }
  if(ss2){ dont.push("2e stratifié Design 2 · 3 · 4 +" + NBSP + euros(ss2)); }
  var f = PRIX[etat.finition] ? etat.finition : "Soft", sup = st + ss + sb + ss2;
  return { total:base + sup, avant:AVANT[f] ? AVANT[f] + sup : 0, dont:dont, tissu:t, stratifie:s, bicolore:bi, stratifie2:s2, supBicolore:sb };
}
function bicolore(){ return etat.finition === "Best" && !!etat.options[BICOLORE.id]; }

/* ---------- Sélecteurs (repris du configurateur v11) ---------- */
function blocNuancier(o){
  var N = NUANCIERS[o.nuancier], gammes = N.gammes || [];
  var cleDecor = o.cle + "_decor", cleFam = o.cle + "_famille";
  var gamme = etat.attributs[o.cle] || (gammes[0] && gammes[0].v);
  var nGamme = function(v){ return N.decors.filter(function(d){ return d.gamme === v; }).length; };
  var pastilles = '<div class="k3f-pastilles" role="radiogroup" aria-label="' + ech(o.titre) + '">' + gammes.map(function(g){
    var ex = N.decors.filter(function(d){ return d.gamme === g.v && d.image; })[0] || N.decors.filter(function(d){ return d.gamme === g.v; })[0];
    var fond = ex ? (ex.image ? "background-image:url(" + window.urlDecor(ex) + ")" : "background-color:" + ex.hex) : "";
    var note = (g.note || "").replace(/\s*par coloris/i, "").replace("+ ", "+" + NBSP);
    return '<button type="button" class="k3f-pastille" role="radio" data-k3f-gamme="' + o.cle + '" data-valeur="' + ech(g.v) + '" aria-checked="' + (gamme === g.v) + '" title="' + nGamme(g.v) + ' coloris">' +
      '<span class="k3f-ech" style="' + ech(fond) + '"></span><span class="k3f-lib">' + ech(g.v) + '</span><span class="k3f-sous">' + ech(note) + '</span></button>';
  }).join("") + '</div>';
  var decors = N.decors.filter(function(d){ return d.gamme === gamme; });
  var filtre = "", fam = "Tous";
  var familles = (N.familles || []).filter(function(f){ return decors.some(function(d){ return d.famille === f; }); });
  if(familles.length > 1){
    fam = familles.indexOf(etat.attributs[cleFam]) >= 0 ? etat.attributs[cleFam] : "Tous";
    filtre = '<div class="k3f-filtres" role="group" aria-label="Famille de décor">' + ["Tous"].concat(familles).map(function(f){
      return '<button type="button" class="k3f-filtre" data-k3f-famille="' + cleFam + '" data-valeur="' + ech(f) + '" aria-pressed="' + (fam === f) + '">' + ech(f) + '</button>';
    }).join("") + '</div>';
    if(fam !== "Tous") decors = decors.filter(function(d){ return d.famille === fam; });
    else decors = familles.reduce(function(a, f){ return a.concat(decors.filter(function(d){ return d.famille === f; })); }, []);
  }
  var tuiles = decors.map(function(d){
    var leg = d.nom + (d.gamme ? " · " + d.gamme : "") + (+d.sup ? " · +" + NBSP + euros(+d.sup) : "");
    return '<button type="button" class="k3f-decor" data-k3f-decor="' + cleDecor + '" data-valeur="' + ech(d.id) + '" aria-pressed="' + (etat.attributs[cleDecor] === d.id) + '" title="' + ech(leg) + '" aria-label="' + ech(leg) + '">' +
      (d.image ? '<img src="' + ech(window.urlDecor(d)) + '" alt="" loading="lazy" decoding="async">' : '<span class="k3f-aplat" style="background-color:' + ech(d.hex) + '"></span>') + '</button>';
  }).join("");
  var choisi = decorDe(o.nuancier, etat.attributs[cleDecor]);
  var tete = '<div class="k3f-tete"><span class="k3f-champ">' + ech(o.titre) + '</span><span class="k3f-choisi" aria-live="polite">' +
    (choisi ? '<strong>' + ech(choisi.nom) + '</strong>' + (+choisi.sup ? " · +" + NBSP + euros(+choisi.sup) : "") : "À choisir") + '</span></div>';
  return '<div class="k3f-nuancier" data-nuancier="' + ech(o.nuancier) + '">' + tete + pastilles + filtre + '<div class="k3f-decors">' + tuiles + '</div></div>';
}
function blocFinitions(){
  var tuiles = KIT.finitions.map(function(f){
    var F = FINITIONS[f];
    return '<button type="button" class="k3f-choix" data-k3f-finition="' + f + '" aria-pressed="' + (etat.finition === f) + '">' +
      '<span class="k3f-visu"><img src="' + adresse(F.photo) + '" alt="" loading="lazy"></span>' +
      '<span class="k3f-corps"><span class="k3f-titre">' + f + '</span><span class="k3f-sous">' + ech(F.sous) + '</span></span>' +
      (PRIX[f] ? '<span class="k3f-prix-t">dès ' + (AVANT[f] ? barre(AVANT[f]) : '') + euros(PRIX[f]) + '</span>' : '') + '</button>';
  }).join("");
  return '<div class="k3f-nuancier"><div class="k3f-tete"><span class="k3f-champ">Finition</span><span class="k3f-choisi"><strong>' + ech(etat.finition) + '</strong></span></div><div class="k3f-pile">' + tuiles + '</div></div>';
}
function choix(){
  var p = prix();
  return { kit:cle, finition:etat.finition,
    tissu:p.tissu ? { id:p.tissu.id, nom:p.tissu.nom, gamme:p.tissu.gamme, supplement:+p.tissu.sup || 0 } : null,
    stratifie:p.stratifie ? { id:p.stratifie.id, nom:p.stratifie.nom, gamme:p.stratifie.gamme, supplement:+p.stratifie.sup || 0 } : null,
    bicolore:p.bicolore ? { supplement:p.supBicolore,
      stratifie2:p.stratifie2 ? { id:p.stratifie2.id, nom:p.stratifie2.nom, gamme:p.stratifie2.gamme, supplement:+p.stratifie2.sup || 0 } : null } : null,
    prix:p.total };
}
function blocBicolore(){
  var actif = bicolore();
  return '<div class="k3f-nuancier"><div class="k3f-pile">' +
    '<button type="button" class="k3f-choix k3f-bicolore" data-k3f-bicolore aria-pressed="' + actif + '">' +
      '<span class="k3f-corps"><span class="k3f-titre">Mobilier bicolore</span><span class="k3f-sous">Un deuxième stratifié au choix</span></span>' +
      '<span class="k3f-prix-t">+' + NBSP + nombre(BICOLORE.sup) + NBSP + 'à' + NBSP + euros(BICOLORE.supL2) + '</span></button></div></div>';
}
function rendreSelecteurs(){
  var h = blocFinitions();
  if(etat.finition === "Best"){
    h += blocNuancier({ cle:"stratifie", titre:"Mobilier · stratifié", nuancier:"Stratifié" });
    h += blocBicolore();
    if(bicolore()) h += blocNuancier({ cle:"stratifie2", titre:"Mobilier · 2e stratifié", nuancier:"Stratifié" });
  }
  h += blocNuancier({ cle:"literie", titre:"Housses de literie", nuancier:"Tissu" });
  $("[data-k3f-selecteurs]", bloc).innerHTML = h;
  var p = prix(), c = choix();
  if(prixMini[0] && p.total){
    prixMini[0].textContent = nombre(p.total); prixMini[0].classList.remove("prix-manquant");
    var ancien = prixMini[0].previousElementSibling;
    if(ancien && ancien.hasAttribute("data-prix-avant")) ancien.remove();
    if(p.avant) prixMini[0].insertAdjacentHTML("beforebegin", barre(p.avant));
  }
  if(dontEl) dontEl.textContent = p.dont.length ? "dont " + p.dont.join(", ") : "";
  $('[data-k3f-champ="finition"]', bloc).value = c.finition;
  $('[data-k3f-champ="tissu"]', bloc).value = c.tissu ? c.tissu.nom + " (" + c.tissu.gamme + ")" : "";
  $('[data-k3f-champ="stratifie"]', bloc).value = c.stratifie ? c.stratifie.nom + " (" + c.stratifie.gamme + ")" +
    (c.bicolore ? " + " + (c.bicolore.stratifie2 ? c.bicolore.stratifie2.nom + " (" + c.bicolore.stratifie2.gamme + ")" : "2e stratifié à choisir") + ", mobilier bicolore" : "") : "";
  window.dispatchEvent(new CustomEvent("kapam:fiche-choix", { detail:c }));
}
function maj3d(){ if(api()) api().synchro(); }
var memoire = {};

document.addEventListener("click", function(e){
  var t = e.target.closest && e.target.closest("button"); if(!t || !t.closest("[data-k3f]")) return;
  var d = t.dataset;
  if(d.k3fVue != null){ vueCourante = +d.k3fVue; rendreGalerie(); if(vueCourante < 0) maj3d(); return; }
  if(d.k3fFinition){ etat.finition = d.k3fFinition; rendreSelecteurs(); retourA3d(); maj3d(); return; }
  if(t.hasAttribute("data-k3f-bicolore")){
    if(etat.options[BICOLORE.id]) delete etat.options[BICOLORE.id]; else etat.options[BICOLORE.id] = true;
    rendreSelecteurs(); retourA3d(); maj3d(); return;
  }
  if(d.k3fGamme){
    var c = d.k3fGamme, nu = c === "literie" ? "Tissu" : "Stratifié", g = d.valeur;
    etat.attributs[c] = g;
    // la gamme choisie se voit tout de suite : dernier décor choisi dans cette gamme, sinon le premier
    var mem = (memoire[c] || {})[g], cur = decorDe(nu, etat.attributs[c + "_decor"]);
    if(!(cur && cur.gamme === g)){
      var prem = NUANCIERS[nu].decors.filter(function(x){ return x.gamme === g; })[0];
      etat.attributs[c + "_decor"] = mem || (prem && prem.id) || etat.attributs[c + "_decor"];
    }
    rendreSelecteurs(); retourA3d(); maj3d(); return;
  }
  if(d.k3fFamille){ etat.attributs[d.k3fFamille] = d.valeur; rendreSelecteurs(); return; }
  if(d.k3fDecor){
    var cleD = d.k3fDecor, cc = cleD.replace(/_decor$/, ""), nuD = cc === "literie" ? "Tissu" : "Stratifié", dd = decorDe(nuD, d.valeur);
    etat.attributs[cleD] = d.valeur;
    if(dd){ etat.attributs[cc] = dd.gamme; (memoire[cc] = memoire[cc] || {})[dd.gamme] = dd.id; }
    rendreSelecteurs(); retourA3d(); maj3d();
    var b = bloc.querySelector('[data-k3f-decor="' + cleD + '"][data-valeur="' + d.valeur + '"]'); if(b) b.focus({ preventScroll:true });
    return;
  }
  if(t.hasAttribute("data-k3f-recentrer")){ if(api()) api().recentrer(false); return; }
  if(d.k3fZoom){ if(t.getAttribute("aria-disabled") !== "true" && api() && api().zoom) api().zoom(+d.k3fZoom); return; }
  if(t.hasAttribute("data-k3f-remonter")){ cadre.scrollIntoView({ behavior:"smooth", block:"center" }); return; }
});

/* ---------- États de chargement de la 3D ---------- */
var aideVue = false;
function attente(v){
  cadre.classList.toggle("attente", !!v);
  $("[data-k3f-charge]", cadre).hidden = !v;
  $("[data-k3f-recentrer]", cadre).hidden = !!v;
  $("[data-k3f-zoom-groupe]", cadre).hidden = !!v;
  if(!v && !aideVue) $("[data-k3f-aide]", cadre).hidden = false;
}
window.addEventListener("kapam3d:chargement", function(){ attente(true); });
window.addEventListener("kapam3d:pret", function(){ attente(false); });
window.addEventListener("kapam3d:zoom", function(e){
  $('[data-k3f-zoom="1"]', cadre).setAttribute("aria-disabled", e.detail.auPlusPres ? "true" : "false");
  $('[data-k3f-zoom="-1"]', cadre).setAttribute("aria-disabled", e.detail.auPlusLoin ? "true" : "false");
});
cadre.addEventListener("pointerdown", function(){ if(!aideVue){ aideVue = true; $("[data-k3f-aide]", cadre).classList.add("vu"); } }, { passive:true });

/* ---------- Téléphone : la 3D suit en haut de l'écran pendant les choix ---------- */
var dock = document.createElement("div");
dock.className = "k3f-dock"; dock.setAttribute("data-k3f", "dock"); dock.setAttribute("aria-hidden", "true"); dock.inert = true;
dock.innerHTML = '<button type="button" class="k3f-puce k3f-remonter" data-k3f-remonter>Voir en grand</button>';
document.body.appendChild(dock);
var dockOuvert = false, rafDock = 0;
function placerDock(){
  rafDock = 0;
  var sc = $(".scene3d"); if(!sc) return;
  var mobile = matchMedia("(max-width:991px)").matches;
  var entete = $(".header-wr"), haut = entete ? Math.max(0, entete.getBoundingClientRect().bottom) : 0;
  dock.style.top = haut + "px";
  var r = cadre.getBoundingClientRect(), sel = $("[data-k3f-selecteurs]", bloc).getBoundingClientRect();
  var hDock = dock.getBoundingClientRect().height || innerHeight*0.32;
  var veut = mobile && vueCourante < 0 && r.bottom < haut + hDock*0.6 && sel.top < innerHeight*0.8 && sel.bottom > haut + hDock + 40;
  if(veut === dockOuvert) return;
  dockOuvert = veut;
  if(veut){ dock.insertBefore(sc, dock.firstChild); dock.classList.add("ouvert"); dock.setAttribute("aria-hidden", "false"); dock.inert = false; }
  else { $("[data-vue3d]", cadre).appendChild(sc); dock.classList.remove("ouvert"); dock.setAttribute("aria-hidden", "true"); dock.inert = true; }
  if(api()){ api().recentrer(true); api().synchro(); }
}
addEventListener("scroll", function(){ if(!rafDock) rafDock = requestAnimationFrame(placerDock); }, { passive:true });
addEventListener("resize", function(){ if(!rafDock) rafDock = requestAnimationFrame(placerDock); });

/* ---------- Démarrage : nuanciers et sélecteurs tout de suite, la 3D après la page, quand le cadre approche ---------- */
window.kapamFiche = { choix:choix, version:"1.2.4" };
/* Coloris passés en « Retiré » dans le CMS (Config · Décors) : lus sur la page de données du site, à défaut sur le
   configurateur ; ils ne sont pas proposés ici (21/12/2026, Terracotta). Sans réponse en 2,5 s, on garde le fichier tel quel. */
function colorisRetires(){
  function retires(doc, url){
      var set = {}, n = 0;
      [].forEach.call(doc.querySelectorAll('[data-item="decors"]'), function(el){
        n++; var cle = el.getAttribute("data-cle-3d");
        if(cle && el.getAttribute("data-statut") === "Retiré") set[cle] = true;
      });
      if(!n) throw new Error("aucun décor : " + url);
      return set;
  }
  function lire(url){
    return fetch(url, { credentials:"same-origin" }).then(function(r){ if(!r.ok) throw new Error(url); return r.text(); }).then(function(t){
      return retires(new DOMParser().parseFromString(t, "text/html"), url);
    });
  }
  // 1.2.4 (21/12) : la lecture de la page de données lancée par le pied de page (window.kapamDonneesCatalogue) est réutilisée.
  var partagee = window.kapamDonneesCatalogue && typeof window.kapamDonneesCatalogue.then === "function"
    ? window.kapamDonneesCatalogue.then(function(doc){ return retires(doc, "/donnees-catalogue"); }) : Promise.reject();
  var essai = partagee.catch(function(){ return lire("/donnees-catalogue"); }).catch(function(){ return lire("/configurateur"); }).catch(function(){ return {}; });
  return Promise.race([essai, new Promise(function(ok){ setTimeout(function(){ ok({}); }, 2500); })]);
}
Promise.all([
  fetch(BASE + "nuanciers.json").then(function(r){ return r.json(); }),
  fetch(BASE + "options.json").then(function(r){ return r.json(); }),
  colorisRetires()
]).then(function(res){
  var nu = res[0], retires = res[2] || {};
  ["Stratifié", "Tissu"].forEach(function(k){
    if(nu[k] && nu[k].decors) nu[k].decors = nu[k].decors.filter(function(d){ return !retires[d.id]; });
  });
  NUANCIERS = { "Stratifié":nu["Stratifié"], "Tissu":nu["Tissu"] };
  window.C.options = res[1];
  var s = document.createElement("script"); s.type = "application/json"; s.id = "nuanciers"; s.textContent = JSON.stringify(nu); document.head.appendChild(s);
  rendreSelecteurs();
  var lance = false;
  function go(){
    if(lance) return; lance = true;
    if(!moteurOk()){ var m = $("[data-k3f-charge]", cadre); m.classList.remove("k3f-charge"); m.textContent = "La 3D demande un navigateur plus récent (iOS 16.4 ou plus)"; cadre.classList.add("attente"); return; }
    chargerScript(BASE + "vendor.min.js").then(function(){ return chargerScript(BASE + "vue3d-fiche.min.js"); }).then(function(){ maj3d(); })
      .catch(function(){ var c = $("[data-k3f-charge]", cadre); c.textContent = "La 3D n'a pas pu se charger."; });
  }
  function quandVisible(){
    if(!("IntersectionObserver" in window)){ go(); return; }
    var io = new IntersectionObserver(function(es){ if(es.some(function(x){ return x.isIntersecting; })){ io.disconnect(); go(); } }, { rootMargin:"300px" });
    io.observe(cadre);
  }
  if(document.readyState === "complete") setTimeout(quandVisible, 50); else addEventListener("load", function(){ setTimeout(quandVisible, 50); });
}).catch(function(){
  // fichiers injoignables : on rend les boutons radio d'origine et on garde la photo
  $$(".k3f-masque").forEach(function(el){ el.classList.remove("k3f-masque"); });
  if(bloc.parentNode) bloc.parentNode.removeChild(bloc);
  var c = $("[data-k3f-charge]", cadre); if(c) c.textContent = "La 3D n'a pas pu se charger.";
});
})();
