/* Kapam · filtres de la page Réalisations (14/12/2026)
   Les blocs .rea_filter-drop deviennent des menus déroulants qui filtrent les cartes de la liste .rea_grid-collection.is-rea.
   - « Type de véhicule » : lu dans l'étiquette de la carte (.tag, champ CMS Tag), regroupé par modèle.
   - « Type d'aménagement » : attribut data-formule du lien de la carte, lié au champ CMS Formule.
   Les options sont construites à partir des cartes présentes ; un menu sans aucune valeur est masqué. */
(function () {
  "use strict";
  var grille = document.querySelector(".rea_grid-collection.is-rea");
  var filtres = [].slice.call(document.querySelectorAll(".rea_filter-drop"));
  if (!grille || !filtres.length) return;

  var MODELES = [
    [/crafter/i, "Volkswagen Crafter"], [/transit/i, "Ford Transit Custom"], [/trafic/i, "Renault Trafic"],
    [/master/i, "Renault Master"], [/vito/i, "Mercedes Vito"], [/sprinter/i, "Mercedes Sprinter"],
    [/proace/i, "Toyota Proace"], [/vivaro/i, "Opel Vivaro"], [/ducato/i, "Fiat Ducato"],
    [/jumper/i, "Citroën Jumper"], [/jumpy/i, "Citroën Jumpy"], [/boxer/i, "Peugeot Boxer"],
    [/expert/i, "Peugeot Expert"], [/primastar/i, "Nissan Primastar"], [/talento/i, "Fiat Talento"],
    [/\bT[2-7]\b|\bvw\b|volkswagen|combi|transporter/i, "Volkswagen"]
  ];
  function modele(t) {
    t = (t || "").trim();
    for (var i = 0; i < MODELES.length; i++) if (MODELES[i][0].test(t)) return MODELES[i][1];
    return t;
  }

  var cartes = [].slice.call(grille.querySelectorAll(".w-dyn-item")).map(function (el) {
    var tag = el.querySelector(".tag"), lien = el.querySelector("[data-formule]");
    return { el: el, veh: modele(tag && tag.textContent), form: ((lien && lien.getAttribute("data-formule")) || "").trim() };
  });

  var DEFS = [
    { re: /v[ée]hicule/i, cle: "veh", tous: "Tous les véhicules" },
    { re: /am[ée]nagement/i, cle: "form", tous: "Tous les aménagements" }
  ];
  var ORDRE_FORM = ["Kit à monter", "Kit posé en atelier", "Van prêt à partir"];
  var etat = {}, menus = [];

  var css = document.createElement("style");
  css.textContent =
    ".rea_filter-drop{position:relative;cursor:pointer;-webkit-user-select:none;user-select:none}" +
    ".rea_filter-drop:focus-visible{outline:2px solid var(--_1-primitives-colors---stone--900);outline-offset:2px}" +
    ".rea_filter-drop.is-actif{border-color:var(--_1-primitives-colors---stone--900)}" +
    ".rea_filter-drop.is-open{z-index:60}" +
    ".rea_filter-drop_cevron{transition:transform .2s ease}" +
    ".rea_filter-drop.is-open .rea_filter-drop_cevron{transform:rotate(180deg)}" +
    ".k3r-menu{position:absolute;top:calc(100% + 6px);left:0;z-index:30;min-width:100%;max-width:calc(100vw - 2.5rem);background:#fff;border:1px solid var(--_1-primitives-colors---stone--200);border-radius:6px;padding:6px;display:none;box-shadow:0 8px 24px rgba(12,10,9,.08)}" +
    ".rea_filter-drop.is-open .k3r-menu{display:block}" +
    ".rea_filter-drop.is-droite .k3r-menu{left:auto;right:0}" +
    ".k3r-opt{display:flex;justify-content:space-between;align-items:center;gap:1rem;width:100%;padding:.5rem .625rem;border:0;border-radius:4px;background:none;font:inherit;font-size:.9375rem;line-height:1.3;color:var(--_1-primitives-colors---stone--950);text-align:left;white-space:nowrap;cursor:pointer}" +
    ".k3r-opt:hover,.k3r-opt:focus-visible,.k3r-opt[aria-selected=true]{background:var(--_1-primitives-colors---stone--100);outline:none}" +
    ".k3r-opt:disabled{opacity:.4;cursor:default;background:none}" +
    ".k3r-n{color:var(--_1-primitives-colors---stone--500);font-size:.8125rem}" +
    ".k3r-vide{display:none;padding:2.5rem 0;text-align:center;color:var(--_1-primitives-colors---stone--600)}" +
    ".k3r-vide.is-visible{display:block}" +
    ".k3r-vide button{margin-top:.75rem;padding:0;border:0;background:none;font:inherit;color:var(--_1-primitives-colors---stone--950);text-decoration:underline;cursor:pointer}";
  document.head.appendChild(css);

  var vide = document.createElement("div");
  vide.className = "k3r-vide";
  vide.innerHTML = "<p>Aucune réalisation ne correspond à ces filtres.</p><button type=\"button\">Voir toutes les réalisations</button>";
  grille.parentNode.insertBefore(vide, grille.nextSibling);
  vide.querySelector("button").addEventListener("click", function () { menus.forEach(function (m) { choisir(m, ""); }); });

  function appliquer() {
    var n = 0;
    cartes.forEach(function (c) {
      var ok = Object.keys(etat).every(function (k) { return !etat[k] || c[k] === etat[k]; });
      c.el.style.display = ok ? "" : "none";
      if (ok) n++;
    });
    vide.classList.toggle("is-visible", n === 0);
    // Compteurs : pour chaque menu, nombre de réalisations par valeur compte tenu des autres filtres ; une valeur à 0 est grisée.
    menus.forEach(function (m) {
      [].forEach.call(m.menu.children, function (b) {
        var v = b.getAttribute("data-v");
        if (!v) return;
        var k = cartes.filter(function (c) {
          return c[m.cle] === v && Object.keys(etat).every(function (cl) { return cl === m.cle || !etat[cl] || c[cl] === etat[cl]; });
        }).length;
        b.lastChild.textContent = k;
        b.disabled = k === 0 && etat[m.cle] !== v;
      });
    });
  }

  function fermer(sauf) {
    menus.forEach(function (m) {
      if (m === sauf) return;
      m.drop.classList.remove("is-open");
      m.drop.setAttribute("aria-expanded", "false");
    });
  }

  function choisir(m, v) {
    etat[m.cle] = v;
    m.libelle.textContent = v || m.defaut;
    m.drop.classList.toggle("is-actif", !!v);
    [].forEach.call(m.menu.children, function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-v") === v)); });
    appliquer();
  }

  filtres.forEach(function (drop) {
    var libelle = drop.querySelector("div") || drop;
    var defaut = libelle.textContent.trim();
    var def = DEFS.filter(function (d) { return d.re.test(defaut); })[0];
    var comptes = {};
    if (def) cartes.forEach(function (c) { if (c[def.cle]) comptes[c[def.cle]] = (comptes[c[def.cle]] || 0) + 1; });
    var valeurs = Object.keys(comptes);
    if (!def || !valeurs.length) { drop.style.display = "none"; return; }
    valeurs.sort(def.cle === "form"
      ? function (a, b) { return ORDRE_FORM.indexOf(a) - ORDRE_FORM.indexOf(b); }
      : function (a, b) { return comptes[b] - comptes[a] || a.localeCompare(b, "fr"); });

    var menu = document.createElement("div");
    menu.className = "k3r-menu";
    menu.setAttribute("role", "listbox");
    [""].concat(valeurs).forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "k3r-opt";
      b.setAttribute("role", "option");
      b.setAttribute("data-v", v);
      b.innerHTML = "<span></span>" + (v ? "<span class=\"k3r-n\"></span>" : "");
      b.firstChild.textContent = v || def.tous;
      menu.appendChild(b);
    });
    drop.appendChild(menu);
    drop.setAttribute("role", "button");
    drop.setAttribute("tabindex", "0");
    drop.setAttribute("aria-haspopup", "listbox");
    drop.setAttribute("aria-expanded", "false");

    var m = { drop: drop, menu: menu, libelle: libelle, defaut: defaut, cle: def.cle };
    menus.push(m);
    etat[def.cle] = "";

    drop.addEventListener("click", function (e) {
      var opt = e.target.closest(".k3r-opt");
      if (opt && opt.disabled) return;
      if (opt) { choisir(m, opt.getAttribute("data-v")); fermer(); if (e.detail === 0) drop.focus(); return; }
      var ouvrir = !drop.classList.contains("is-open");
      fermer(m);
      drop.classList.remove("is-droite");
      drop.classList.toggle("is-open", ouvrir);
      drop.setAttribute("aria-expanded", String(ouvrir));
      if (ouvrir && menu.getBoundingClientRect().right > document.documentElement.clientWidth - 8) drop.classList.add("is-droite");
    });
    drop.addEventListener("keydown", function (e) {
      if (e.target === drop && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); drop.click(); }
      if (e.key === "Escape") { fermer(); drop.focus(); }
    });
  });

  appliquer();
  document.addEventListener("click", function (e) { if (!e.target.closest(".rea_filter-drop")) fermer(); });
})();
