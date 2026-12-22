/* KapamCorrections 1.2.0 (pied de page). Recette du 21/12/2026, lots 2 et 5 (22/12) : ce que l'API de Webflow
   ne permet pas de régler dans le Designer.
   - KAP-080, 081 : cartes réalisation sans lien de collection : l'adresse vient de l'attribut data-rea-slug (CMS).
   - KAP-073 : page 404, le faux champ de recherche devient un vrai formulaire vers /recherche.
   - KAP-015 : Webflow publie « radio » et « radio-2 » pour deux boutons du même groupe ; on leur rend le nom du groupe
     (data-name), sans quoi « Par téléphone » se perd à l'envoi.
   - KAP-011 : demande de devis partie d'une fiche kit sans rien ajouter à « Mon devis » : le kit, la finition, les housses et le
     prix affichés partent dans le champ Recapitulatif (déjà rempli : on n'y touche pas).
   - KAP-103 : placeholder « Example Text » de Webflow retiré ; message de succès répété masqué.
   - KAP-052, 053 : espaces insécables devant : ; ? ! % € et à l'intérieur des guillemets, « 48h » en « 48 h ». Le texte
     lui-même ne change pas. Rien n'est touché dans le configurateur, la boutique, les données CMS cachées et les champs. */
(function () {
  var D = document, NB = '\u00a0';
  function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }

  $$('a[data-rea-slug]').forEach(function (a) {
    var s = a.getAttribute('data-rea-slug');
    if (s) a.setAttribute('href', '/realisations/' + s);
  });

  $$('._404_searchbar').forEach(function (b) {
    if (b.querySelector('input')) return;
    var texte = b.textContent.trim();
    var f = D.createElement('form');
    f.action = '/recherche'; f.method = 'get'; f.setAttribute('role', 'search');
    f.className = b.className; f.style.margin = '0';
    var i = D.createElement('input');
    i.type = 'search'; i.name = 'q'; i.required = true; i.placeholder = texte;
    i.setAttribute('aria-label', 'Rechercher sur le site');
    i.style.cssText = 'flex:1 1 auto;width:100%;min-width:0;margin:0;padding:0;border:0;background:none;font:inherit;font-size:16px;color:#0c0a09;text-overflow:ellipsis';
    f.appendChild(i);
    b.replaceWith(f);
  });

  $$('form input[type="radio"][data-name="Preference-contact"]').forEach(function (r) {
    var coche = r.checked;
    r.name = 'Preference-contact';
    if (coche) r.checked = true;
  });

  function champs() {
    $$('input[placeholder], textarea[placeholder]').forEach(function (c) {
      if (/^example text$/i.test(c.placeholder.trim())) c.placeholder = c.getAttribute('data-placeholder') || '';
    });
  }
  champs();
  window.addEventListener('load', function () { setTimeout(champs, 400); });

  $$('.w-form-done').forEach(function (d) {
    var t = d.querySelector('.contact_form-message_title'), p = d.querySelector('.contact_form-message_text');
    if (t && p && t.textContent.trim() === p.textContent.trim()) p.style.display = 'none';
  });

  if (/^\/config-kits\//.test(location.pathname)) {
    var joindre = function () {
      var champ = D.querySelector('#devis-drawer [name="Recapitulatif"]'), fiche = D.querySelector('[data-fiche="kit"]');
      if (!champ || champ.value.trim() || !fiche) return;
      var titre = fiche.querySelector('h1') || D.querySelector('h1'), choix = fiche.querySelector('.kp-ajoute');
      var prix = fiche.querySelector('.fiche-kit_prix_montant');
      var net = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
      champ.value = ['Fiche consultée : ' + net(titre), net(choix).replace(/^Ajouté avec\s*:\s*/, 'Choix : '), net(prix) && 'Prix affiché : à partir de ' + net(prix).replace(/\s*€$/, '') + NB + '€'].filter(Boolean).join('\n');
    };
    // Capture : avant le rappel de la demande (KapamVoletDevis) et l'envoi par Webflow.
    window.addEventListener('submit', function (e) { if (e.target.closest && e.target.closest('#devis-drawer')) joindre(); }, true);
    window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#devis-drawer [type="submit"]')) joindre(); }, true);
  }

  var HORS = 'script,style,noscript,textarea,select,code,svg,[contenteditable],[data-config],[data-boutique],[data-gabarits],[data-cms-donnees],[data-devis-donnees],[data-devis]';
  function typo() {
    var w = D.createTreeWalker(D.body, NodeFilter.SHOW_TEXT), n, t, u;
    while ((n = w.nextNode())) {
      t = n.nodeValue;
      if (!/[:;?!%€»«]|\dh\b/.test(t) || !n.parentElement || n.parentElement.closest(HORS)) continue;
      u = t.replace(/(\S) ([:;?!%€»])/g, '$1' + NB + '$2').replace(/« /g, '«' + NB)
        .replace(/\b(24|48)\s?h\b/g, '$1' + NB + 'h').replace(/([a-zà-ÿ]{3}):(\s*)$/i, '$1' + NB + ':$2');
      if (u !== t) n.nodeValue = u;
    }
  }
  function plusTard() { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(typo); }
  if (D.readyState === 'complete') plusTard(); else window.addEventListener('load', plusTard);
})();
