/* KapamLandings 1.0.0 (pied de page). Landings SEO Kit aménagement Trafic, fourgon et van.
   Validé par Thomas le 16/12/2026 (13 h 53, 13 h 54, 13 h 56 ; planches TraficPropose, FourgonPropose,
   LandingVanPropose du canevas « boutons et bandeaux »). Les textes de Nicolas ne changent pas.
   Le reste (ordre des sections, liens texte, libellés des cartes formules) est fait dans le Designer.
   - Module de compatibilité (repris de l'embed « Module compatibilité (CRO 16/12) » de Kit à monter)
     juste au-dessus des cartes de kits, ancre #compatibilite-kit : menus Marque et Modèle, données
     lues dans le tableau de /compatibilite (CMS), les cartes se filtrent, « Voir les N kits » remet
     tout. Sur Trafic, Renault Trafic 3 est choisi d'avance.
   - Cartes de kits : lien vers la fiche (/config-kits/<slug>, slugs vérifiés dans le CMS le 16/12)
     quand la carte n'en a pas (Trafic, fourgon), nommé pour les lecteurs d'écran (« Voir le kit
     Travel ») ; nom ajouté aux liens existants (van).
   - « 48 h » avec espace insécable sous le prix des cartes.
   - Icône Phosphor ArrowUpRight (Regular, 16 px) sur les sorties vers le configurateur.
*/
(function () {
  var D = document;
  var P = location.pathname.replace(/\/$/, '');
  var PAGES = { '/kit-amenagement-trafic': { marque: 'Renault', modele: /^trafic 3\b/i }, '/kit-amenagement-fourgon': {}, '/kit-amenagement-van': {} };
  var CFG = PAGES[P];
  if (!CFG) return;
  var KITS = ['travel', 'mado', 'madel', 'combi'];
  var NB = ' ';
  var FLECHE = '<svg class="kp-icone-sortie" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></svg>';

  var s = D.createElement('style');
  s.id = 'kapam-landings';
  s.textContent =
    '.fiche-kit_autre-kit_item{position:relative}' +
    '.fiche_autre-kit_collec+a.button-primary,.home_rea_collec+a.button-primary{margin-top:24px}' +
    'a.button-primary.kp-sortie{display:inline-flex;align-items:center;gap:8px}' +
    '.kp-icone-sortie{width:16px;height:16px;flex:none;fill:currentColor}' +
    '.kp-compat{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin:0 0 32px;padding:14px 16px;border:1px solid #e2ded5;border-radius:12px;background:#fff;scroll-margin-top:120px}' +
    '.kp-compat_titre{margin:0 8px 0 0;font-family:Geist,Arial,sans-serif;font-size:18px;font-weight:500;line-height:1.3;color:#0c0a09}' +
    '.kp-compat_champs{display:flex;flex-wrap:wrap;gap:10px}' +
    '.kp-compat_select{appearance:none;-webkit-appearance:none;min-width:200px;height:44px;margin:0;padding:0 40px 0 14px;border:1px solid #a8a29e;border-radius:8px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 256 256\' fill=\'%2344403c\'%3E%3Cpath d=\'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z\'/%3E%3C/svg%3E") no-repeat right 14px center/14px;font-family:Geist,Arial,sans-serif;font-size:15px;color:#0c0a09;cursor:pointer}' +
    '.kp-compat_select:disabled{border-color:#e2ded5;color:#78716c;cursor:default}' +
    '.kp-compat_select:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}' +
    '.kp-compat_info{flex:1 1 220px;margin:0;font-size:14px;line-height:1.45;color:#57534e;text-wrap:pretty}' +
    '.kp-compat_info b{font-weight:500;color:#0c0a09}' +
    '.kp-compat_lien{padding:0;border:0;background:none;font:inherit;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px;cursor:pointer}' +
    '.kp-compat_lien:hover{opacity:.7}' +
    '@media (max-width:767px){.kp-compat{flex-direction:column;align-items:stretch;margin-bottom:24px}.kp-compat_champs{flex-direction:column}.kp-compat_select{width:100%;min-width:0}.kp-compat_info{flex:none}}';
  D.head.appendChild(s);

  function cartes() { return [].slice.call(D.querySelectorAll('.fiche-kit_autre-kit_item')); }
  function nomKit(c) { var t = c.querySelector('.fiche-kit_autre-kit_title'); return t ? t.textContent.trim() : ''; }
  function slugDuNom(n) { var s2 = n.toLowerCase().replace(/^kit\s+/, '').trim(); return KITS.indexOf(s2) > -1 ? s2 : ''; }
  function slug(c) {
    var a = c.querySelector('a[href*="/config-kits/"]');
    return a ? a.getAttribute('href').split('?')[0].split('/').pop().toLowerCase() : slugDuNom(nomKit(c));
  }

  /* Cartes de kits : lien vers la fiche, nommé */
  cartes().forEach(function (c) {
    var n = nomKit(c), sl = slugDuNom(n);
    var a = c.querySelector('a.fiche-kit_autre-kit_link-block, a[href*="/config-kits/"]');
    if (!a && sl) {
      a = D.createElement('a');
      a.className = 'fiche-kit_autre-kit_link-block w-inline-block';
      a.href = '/config-kits/' + sl;
      c.insertBefore(a, c.firstChild);
    }
    if (a && n && !a.getAttribute('aria-label')) a.setAttribute('aria-label', 'Voir le ' + n.replace(/^Kit\s/, 'kit '));
    var p = c.querySelector('.fiche-kit_autre-kit_price-indic');
    if (p && /48\s?h/.test(p.textContent)) p.textContent = p.textContent.replace(/48\s?h/g, '48' + NB + 'h');
  });

  /* Sorties vers le configurateur : icône */
  [].forEach.call(D.querySelectorAll('a.button-primary[href^="/configurateur"]'), function (b) {
    if (b.querySelector('.kp-icone-sortie')) return;
    b.classList.add('kp-sortie');
    b.insertAdjacentHTML('beforeend', FLECHE);
  });

  /* Module de compatibilité au-dessus des cartes */
  var liste = D.querySelector('.fiche_autre-kit_collec');
  if (!liste || D.querySelector('[data-kp-compat]')) return;
  var box = D.createElement('div');
  box.className = 'kp-compat'; box.id = 'compatibilite-kit'; box.setAttribute('data-kp-compat', '');
  box.innerHTML = '<p class="kp-compat_titre">Votre van est-il compatible' + NB + '?</p>' +
    '<div class="kp-compat_champs"><select class="kp-compat_select" data-kp-marque aria-label="Marque de votre van" disabled><option value="">Marque</option></select>' +
    '<select class="kp-compat_select" data-kp-modele aria-label="Modèle de votre van" disabled><option value="">Modèle</option></select></div>' +
    '<p class="kp-compat_info" data-kp-info aria-live="polite">Choisissez votre modèle' + NB + ': seuls les kits adaptés restent affichés.</p>';
  liste.parentNode.insertBefore(box, liste);
  var sM = box.querySelector('[data-kp-marque]'), sV = box.querySelector('[data-kp-modele]'), info = box.querySelector('[data-kp-info]'), base = info.innerHTML, DATA = [], AUTRE = '__autre';
  var DEVIS = '<button type="button" class="kp-compat_lien" data-devis-ouvrir data-devis-formule="kit-diy">Demander un devis</button>';
  function norm(t) { return t.toLowerCase().replace(/^kit\s+/, '').trim(); }
  function opt(sel, v, t) { var o = D.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); }
  function vider(sel, t) { sel.innerHTML = ''; opt(sel, '', t); }
  var W = 0;
  function montrer(l) {
    var cs = cartes();
    if (l && !W && cs[0]) W = cs[0].getBoundingClientRect().width;
    cs.forEach(function (c) { c.style.display = !l || l.indexOf(slug(c)) > -1 ? '' : 'none'; c.style.maxWidth = l && innerWidth > 767 && W ? W + 'px' : ''; });
    if (cs[0]) cs[0].parentNode.style.justifyContent = l ? 'flex-start' : '';
  }
  function marque() {
    var m = sM.value; vider(sV, 'Modèle'); montrer(null);
    if (!m) { sV.disabled = true; info.innerHTML = base; return; }
    if (m === AUTRE) { sV.disabled = true; info.innerHTML = 'Autre marque' + NB + ': sur devis. Décrivez votre utilitaire dans votre demande. ' + DEVIS; return; }
    DATA.forEach(function (d, i) { if (d.m === m) opt(sV, String(i), d.v + (d.a ? ' · ' + d.a : '')); });
    sV.disabled = false; info.innerHTML = base;
  }
  function modele() {
    var d = DATA[+sV.value];
    if (sV.value === '' || !d) { montrer(null); info.innerHTML = base; return; }
    var dispo = cartes().map(slug), ok = d.k.filter(function (k) { return dispo.indexOf(k) > -1; });
    var nom = d.m + ' ' + d.v;
    if (!ok.length) { montrer(null); info.innerHTML = 'Aucun de ces kits n’est encore prévu pour votre ' + nom + '. ' + DEVIS; return; }
    montrer(ok);
    if (ok.length === dispo.length) { info.innerHTML = '<b>' + (ok.length > 1 ? 'Les ' + ok.length + ' kits sont compatibles' : 'Ce kit est compatible') + '</b> avec votre ' + nom + (d.a ? ' (' + d.a + ')' : '') + '.'; return; }
    info.innerHTML = '<b>' + ok.length + (ok.length > 1 ? ' kits compatibles' : ' kit compatible') + '</b> avec votre ' + nom + (d.a ? ' (' + d.a + ')' : '') + '. <button type="button" class="kp-compat_lien" data-kp-tout>Voir les ' + dispo.length + ' kits</button>';
  }
  box.addEventListener('click', function (e) { if (e.target.closest('[data-kp-tout]')) { sM.value = ''; marque(); sM.focus(); } });
  sM.addEventListener('change', marque); sV.addEventListener('change', modele);
  function echec() { info.innerHTML = 'Consultez la <a class="kp-compat_lien" href="/compatibilite">liste des véhicules compatibles</a>.'; sM.style.display = sV.style.display = 'none'; }
  fetch('/compatibilite').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
    var doc = new DOMParser().parseFromString(h, 'text/html');
    [].forEach.call(doc.querySelectorAll('.compat_table .compat_row:not(.compat_head)'), function (r) {
      var v = r.querySelector('.compat_vehicule'); if (!v) return;
      var mq = v.querySelector('.compat_marque'), m = mq ? mq.textContent.trim() : ''; if (!m) return;
      var mod = [].slice.call(v.children).filter(function (c) { return c !== mq; }).map(function (c) { return c.textContent.trim(); }).join(' ').trim(), an = r.querySelector('.compat_annees');
      DATA.push({ m: m, v: mod, a: an ? an.textContent.trim() : '', k: [].map.call(r.querySelectorAll('.compat_chip'), function (c) { return norm(c.textContent); }) });
    });
    if (!DATA.length) throw 0;
    var mq = []; DATA.forEach(function (d) { if (mq.indexOf(d.m) < 0) mq.push(d.m); });
    mq.forEach(function (m) { opt(sM, m, m); }); opt(sM, AUTRE, 'Autre marque'); sM.disabled = false;
    if (CFG.marque && mq.indexOf(CFG.marque) > -1) {
      sM.value = CFG.marque; marque();
      var i = -1; DATA.forEach(function (d, j) { if (i < 0 && d.m === CFG.marque && CFG.modele.test(d.v)) i = j; });
      if (i > -1) { sV.value = String(i); modele(); }
    }
  }).catch(echec);
})();
