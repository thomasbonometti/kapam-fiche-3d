/* Kapam · fiche réalisation (15/12/2026) : rail photos, autres réalisations, bloc kit avec la vue 3D.
   Source du code embarqué dans le gabarit « Réalisations Template » (élément Embed du bloc kit).
   v1.1.0 (15/12) : la 3D montre la configuration du client, lue dans realisations/config-3d.json
   (modèle complet v11 du dossier modeles/rea/, finition, stratifiés, tissu, options), à faire valider par Willy. */
(function(){
"use strict";
if(window.kapamRealisation) return;
window.kapamRealisation = { version:"1.1.0" };
var BASE = window.KAPAM_REA_BASE || "https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@__COMMIT__/";
var NBSP = " ";
var ID_TRAPPE = "3e370bd669cd81e594abef8c56ea6637", ID_BICOLORE = "3e370bd669cd81ca97bee98459905ce5";
function $(s, r){ return (r || document).querySelector(s); }
function $$(s, r){ return [].slice.call((r || document).querySelectorAll(s)); }
function val(n){ var e = $('[data-rea="' + n + '"]'); return e && !e.classList.contains("w-dyn-bind-empty") ? e.textContent.trim() : ""; }
/* KAP-118 (validé par Thomas le 22/12) : three.js demande Safari ou iOS 16.4 au moins. Avant, message clair et photo du kit. */
function moteurOk(){ try { new Function("class A{static{}}"); return true; } catch(e){ return false; } }
function chargerScript(src){ return new Promise(function(ok, ko){ var s = document.createElement("script"); s.src = src; s.async = true; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
function norm(s){ return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim(); }
var slug = window.KAPAM_REA_SLUG || location.pathname.replace(/\/+$/, "").split("/").pop();

/* ---------- Autres réalisations : la fiche en cours ne s'affiche pas ---------- */
var ici = location.pathname.replace(/\/+$/, "");
$$(".rea-v2_autres-liste > .w-dyn-item").forEach(function(it){
  var a = it.querySelector("a[href]");
  if(a && a.getAttribute("href").replace(/[?#].*$/, "").replace(/\/+$/, "") === ici) it.parentNode.removeChild(it);
});

/* ---------- Rail photos : flèches et progression ---------- */
var FL = { "-1":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>', "1":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>' };
$$(".rea-v2_rail-wr").forEach(function(wr){
  var section = wr.closest(".rea-v2_galerie"), hote = section && section.querySelector(".rea-v2_rail-pied");
  if(!hote) return;
  hote.insertAdjacentHTML("beforeend",
    '<div class="rea-v2_rail-controles" hidden>' +
      '<div class="rea-v2_rail-piste" aria-hidden="true"><div class="rea-v2_rail-curseur"></div></div>' +
      '<div class="rea-v2_rail-fleches">' +
        '<button type="button" class="rea-v2_fleche" data-rail="-1" aria-label="Photos précédentes">' + FL["-1"] + '</button>' +
        '<button type="button" class="rea-v2_fleche" data-rail="1" aria-label="Photos suivantes">' + FL["1"] + '</button>' +
      '</div></div>');
  var ctrl = $(".rea-v2_rail-controles", hote), curseur = $(".rea-v2_rail-curseur", ctrl), prec = $('[data-rail="-1"]', ctrl), suiv = $('[data-rail="1"]', ctrl);
  function maj(){
    var max = wr.scrollWidth - wr.clientWidth;
    ctrl.hidden = max < 8;
    var part = wr.scrollWidth ? wr.clientWidth / wr.scrollWidth : 1;
    curseur.style.width = (part * 100) + "%";
    curseur.style.transform = "translateX(" + (max > 0 ? (wr.scrollLeft / max) * ((1 - part) / part) * 100 : 0) + "%)";
    prec.disabled = wr.scrollLeft <= 4;
    suiv.disabled = wr.scrollLeft >= max - 4;
  }
  ctrl.addEventListener("click", function(e){
    var b = e.target.closest("[data-rail]"); if(!b) return;
    wr.scrollBy({ left:+b.dataset.rail * Math.max(240, wr.clientWidth * 0.7), behavior:"smooth" });
  });
  wr.addEventListener("scroll", maj, { passive:true });
  addEventListener("resize", maj);
  $$("img", wr).forEach(function(i){ if(!i.complete) i.addEventListener("load", maj); });
  maj();
});

/* ---------- Bloc kit : lien, nombres de choix, vue 3D ---------- */
var KITS = {
  travel:{ code:"Travel", finitions:3 },
  mado:{ code:"Mado", finitions:2 },
  madel:{ code:"Madel", finitions:2 },
  combi:{ code:"Combi", finitions:3 }
};
var vue = $("[data-rea-3d]");
var cle = val("kit").toLowerCase(), KIT = KITS[cle];
if(!vue || !KIT) return;

var lien = $(".rea-v2_kit-cta a");
if(lien) lien.setAttribute("href", "/config-kits/" + cle);

var nbFin = $('[data-rea-choix="finition"] .rea-v2_choix-nombre');
if(nbFin) nbFin.textContent = " (sur " + KIT.finitions + NBSP + "finitions disponibles)";

var tag = val("tag"), finition = val("finition"), tissu = val("coloris");
if(["Soft", "Triply", "Best"].indexOf(finition) < 0) finition = "Soft";
var modele = cle === "combi" ? (/\bT2\b/i.test(tag) ? "t2" : "t3") : cle + (/\blong\b|\bL2\b/i.test(tag) ? "_l2" : "_l1");

if(document.getElementById("page")){ console.warn("Kapam réalisation : un élément #page existe déjà, la vue 3D n'est pas montée."); return; }
var page = document.createElement("div");
page.id = "page"; page.hidden = true; page.setAttribute("aria-hidden", "true");
page.innerHTML = '<div class="col-scene"></div><input type="checkbox" data-option="' + ID_TRAPPE + '" checked tabindex="-1">';
document.body.appendChild(page);

window.etat = { kit:KIT.code, modele3d:modele, finition:finition, vehiculeId:null, longueur:null, montage:"soi-meme", options:{},
  attributs:{ stratifie:"Basic / Design 1", stratifie_decor:"u_H852_W03", stratifie_famille:"Tous", literie:"Coton 100 %", literie_decor:tissu || "t_coton_sapin" } };
window.C = { options:[], vehicules:[] };
window.etat3d = function(){ return { sol:"s_blanc_fiche", paroi:"p_tole", vitres:{ droite:false, gauche:false, arriere:false }, marchepied:false }; };
window.urlDecor = function(d){ return d && d.image ? (/^(https?:|data:|blob:|\/)/.test(d.image) ? d.image : BASE + d.image) : ""; };
window.KAPAM_FICHE = { az:65, el:24, soft:"#ccb28b", lum:{ envJour:1.65, keyJour:2.5 }, fond:"#edece6", base:BASE, glb:true, api:"kapamFiche3d" };

/* Configuration du client (config-3d.json) : modèle complet avec ses options, finition, stratifiés, tissu */
function cocher(id){
  if(!id || page.querySelector('input[data-option="' + id + '"]')) return;
  page.insertAdjacentHTML("beforeend", '<input type="checkbox" data-option="' + id + '" checked tabindex="-1">');
  window.etat.options[id] = true;
}
function appliquerConfig(conf, options){
  var e = window.etat, a = e.attributs, parNom = {};
  options.forEach(function(o){ parNom[norm(o.nom)] = o.id; });
  if(conf.modele){ e.modele3d = "rea/" + conf.modele; window.KAPAM_FICHE.pieces = "modeles/rea/pieces.json"; window.KAPAM_FICHE.ajouts = true; }
  if(["Soft", "Triply", "Best"].indexOf(conf.finition) >= 0) e.finition = conf.finition;
  if(conf.stratifie) a.stratifie_decor = conf.stratifie;
  if(conf.stratifie2){ a.stratifie2_decor = conf.stratifie2; e.options[ID_BICOLORE] = true; }
  if(conf.tissu) a.literie_decor = conf.tissu;
  if(conf.montage === "atelier") e.montage = "atelier";
  (conf.options || []).forEach(function(nom){
    var id = parNom[norm(nom)];
    if(!id){ console.warn("Kapam réalisation : option inconnue au catalogue :", nom); return; }
    cocher(id);
    if(conf.tiroir_rechaud && /^tiroir de rangement/.test(norm(nom))) a["v_" + id.slice(-8)] = "avec réchaud gaz";
  });
}

vue.insertAdjacentHTML("beforeend", '<span class="rea-v2_puce is-charge" data-rea-puce hidden>Chargement de la 3D…</span>');
var puce = $("[data-rea-puce]", vue), aideVue = false;
function api(){ return window.kapamFiche3d; }
window.addEventListener("kapam3d:chargement", function(){ vue.classList.remove("is-pret"); puce.hidden = false; puce.classList.add("is-charge"); puce.textContent = "Chargement de la 3D…"; });
window.addEventListener("kapam3d:pret", function(){
  vue.classList.add("is-pret"); puce.classList.remove("is-charge");
  if(aideVue){ puce.hidden = true; return; }
  puce.textContent = "Faites tourner le kit, zoomez"; puce.hidden = false;
});
vue.addEventListener("pointerdown", function(){ if(!aideVue){ aideVue = true; puce.classList.add("is-vu"); } }, { passive:true });

var nbCol = $('[data-rea-choix="coloris"] .rea-v2_choix-nombre');
Promise.all([
  fetch(BASE + "nuanciers.json").then(function(r){ return r.json(); }),
  fetch(BASE + "options.json").then(function(r){ return r.json(); }),
  fetch(BASE + "realisations/config-3d.json").then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })
]).then(function(res){
  var nu = res[0], tissus = (nu["Tissu"] && nu["Tissu"].decors) || [], strats = (nu["Stratifié"] && nu["Stratifié"].decors) || [];
  window.C.options = res[1];
  var conf = res[2] && res[2].realisations && res[2].realisations[slug];
  if(conf && (!conf.kit || norm(conf.kit) === cle)) appliquerConfig(conf, res[1]);
  if(nbCol && tissus.length) nbCol.textContent = " (sur " + tissus.length + NBSP + "coloris disponibles)";
  var t = tissus.filter(function(d){ return d.id === window.etat.attributs.literie_decor; })[0];
  if(t) window.etat.attributs.literie = t.gamme;
  var s1 = strats.filter(function(d){ return d.id === window.etat.attributs.stratifie_decor; })[0];
  if(s1) window.etat.attributs.stratifie = s1.gamme;
  var s = document.createElement("script"); s.type = "application/json"; s.id = "nuanciers"; s.textContent = JSON.stringify(nu); document.head.appendChild(s);
  var lance = false;
  function go(){
    if(lance) return; lance = true; puce.hidden = false;
    if(!moteurOk()){ puce.classList.remove("is-charge"); puce.textContent = "La 3D demande un navigateur plus récent (iOS 16.4 ou plus)"; return; }
    chargerScript(BASE + "vendor.min.js").then(function(){ return chargerScript(BASE + "vue3d-fiche.min.js"); })
      .then(function(){ if(api()) api().synchro(); })
      .catch(function(){ puce.classList.remove("is-charge"); puce.textContent = "La 3D n'a pas pu se charger."; });
  }
  if(!("IntersectionObserver" in window)){ go(); return; }
  var io = new IntersectionObserver(function(es){ if(es.some(function(x){ return x.isIntersecting; })){ io.disconnect(); go(); } }, { rootMargin:"300px" });
  io.observe(vue);
}).catch(function(){ /* fichiers injoignables : le rendu du kit reste affiché */ });
})();
