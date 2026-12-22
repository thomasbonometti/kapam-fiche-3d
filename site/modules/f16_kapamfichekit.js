/* KapamFicheKit 1.0.6 (pied de page). Fiches kit (/config-kits/<kit>), variante B validée par Thomas
   le 16/12/2026 (15 h 22) : maquette Figma « Fiches kit · actuel et proposé (16/12) », section 6.
   - Sous la description, une ligne de compatibilité à la place du lien seul :
     véhicule connu et compatible : « Compatible avec votre Ford Transit Custom · Changer » ;
     véhicule connu, pas compatible : « Ce kit n’existe pas pour votre Renault Trafic 3 · Changer » ;
     véhicule inconnu : le lien du volet des véhicules, renommé « Voir les véhicules compatibles ».
     « Changer » descend au choix du véhicule.
   - Choix du véhicule en version fine, juste avant « Ajouter à mon devis » : titre « Votre véhicule »,
     état à droite (Compatible / Non compatible), menus Marque et Modèle de 40 px. Données lues dans le
     tableau de /compatibilite (CMS), comme le module des landings. Non compatible : une ligne avec les
     kits qui conviennent ; marque absente : « Autre marque : sur devis » et le volet de devis.
     Le bouton d’ajout reste actif sans véhicule.
   - Véhicule connu : choisi ici (kapam.compat.choix), ou dans le module d’une landing ou d’une page
     formule (kapam.compat.vehicule, écrit par KapamVoletDevis). Le véhicule choisi sur la fiche est
     gardé par kit (kapam.fiche.vehicules) : Mon devis l’affiche sur la ligne du kit et le volet de
     devis le reprend (KapamVoletDevis 1.4.0).
   - Encart atelier compact : case, prix et « En savoir plus » sur une ligne, la préparation du
     fourgon dessous ; titre et paragraphe masqués (rien n’est supprimé dans le Designer).
   - « Ajouter à mon devis » en pleine largeur, suivi de « Ajouté avec : véhicule · finition · housse ».
   - Sorties vers le configurateur (« Configurer mon kit ») : icône Phosphor ArrowUpRight, comme sur les
     landings.
   - 1.0.6 (17/12, maquette « Version retenue » de Thomas) : « Ajouté avec » centré, en couleur secondaire (#61564b) ; encart atelier sous 480 px, « En savoir plus » passe sous la case puis la préparation du fourgon (ordre de la maquette mobile).
   - 1.0.5 (17/12) : le lien « Voir les véhicules compatibles » pointe vers /compatibilite (il pointait vers /configurateur dans le Designer) ; le clic ouvre toujours le volet « kit-compatible ».
   - 1.0.2 (lot 4 Pastel, 287) : remise de la finition Soft à côté du titre « Soft », lue dans l’offre du kit.
   - 1.0.4 (Pastel 319, 17/12) : sur téléphone et tablette (991 px et moins), la 3D qui suit en haut de l'écran
     (.k3f-dock, posée par fiche-kit-3d) prend la hauteur du configurateur, clamp(150 px, 27 svh, 230 px), au lieu de 32 vh.
   - 1.0.3 (correctifs 16/12, 287) : la pastille était posée dans la liste CMS masquée (0 px) ; elle l'est maintenant dans le choix des finitions visible (.k3f-titre), reposée après chaque reconstruction.
   - 1.0.1 (retour de Thomas, 16/12, 15 h 38) : encart compact, plus de contour autour de la case quand le
     montage est coché (l'anneau de l'état coché de la case pleine largeur ne sert plus).
*/
(function () {
  var D = document, W = window;
  if (!/^\/config-kits\//.test(location.pathname)) return;
  var fiche = D.querySelector('[data-fiche="kit"]');
  var form = fiche && fiche.querySelector('form.fiche-kit_form-selec');
  var bouton = form && form.querySelector('input[type="submit"], button[type="submit"]');
  if (!form || !bouton) return;
  var slug = (fiche.getAttribute('data-slug') || location.pathname.replace(/\/$/, '').split('/').pop() || '').toLowerCase();
  var NB = '\u00a0';
  var KITS = { travel: 'Kit Travel', mado: 'Kit Mado', madel: 'Kit Madel', combi: 'Kit Combi' };
  var CLE_COMPAT = 'kapam.compat.vehicule', CLE_CHOIX = 'kapam.compat.choix', CLE_KITS = 'kapam.fiche.vehicules';
  var AUTRE = '__autre';
  var ICONE_OK = '<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';
  var ICONE_NON = '<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z"/></svg>';
  var FLECHE = '<svg class="kp-icone-sortie" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></svg>';
  var CARET = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 256 256\' fill=\'%2344403c\'%3E%3Cpath d=\'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z\'/%3E%3C/svg%3E")';

  var st = D.createElement('style');
  st.id = 'kapam-fiche-kit';
  st.textContent =
    '.kp-masque{display:none!important}' +
    '@media (max-width:991px){html .k3f-dock{height:clamp(150px,27svh,230px)}}' +
    '.kp-ligne-compat{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;margin:0;font-family:Geist,Arial,sans-serif;font-size:14px;line-height:1.5;color:#0c0a09}' +
    '.kp-ligne-compat.est-ok{color:#166534}.kp-ligne-compat.est-non{color:#b91c1c}' +
    '.kp-ligne-compat svg,.kp-vf_etat svg{width:16px;height:16px;flex:none;fill:currentColor}' +
    '.kp-ligne-compat_sep{color:#a8a29e}' +
    '.kp-lien-btn{padding:0;border:0;background:none;font:inherit;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px;cursor:pointer}' +
    '.kp-lien-btn:hover,.kp-vf_info a:hover{opacity:.7}' +
    '.kp-vf{display:flex;flex-direction:column;gap:10px;margin:28px 0 24px;scroll-margin-top:140px}' +
    '.kp-vf .k3f-tete{align-items:center}' +
    '.kp-vf_etat{display:inline-flex;align-items:center;gap:6px;font:500 14px/1.5 Geist,Arial,sans-serif}' +
    '.kp-vf_etat.est-ok{color:#166534}.kp-vf_etat.est-non{color:#b91c1c}' +
    '.kp-vf_champs{display:grid;grid-template-columns:150px minmax(0,1fr);gap:8px}' +
    '.kp-vf_select{appearance:none;-webkit-appearance:none;width:100%;min-width:0;height:40px;margin:0;padding:0 34px 0 12px;border:1px solid #a8a29e;border-radius:8px;background:#fff ' + CARET + ' no-repeat right 12px center/14px;font:400 14px/38px Geist,Arial,sans-serif;color:#0c0a09;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}' +
    '.kp-vf_select.est-vide{color:#78716c}' +
    '.kp-vf_select:disabled{border-color:#e2ded5;color:#a8a29e;cursor:default}' +
    '.kp-vf_select:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}' +
    '.kp-vf_info{margin:0;font:400 14px/1.5 Geist,Arial,sans-serif;color:#57534e;text-wrap:pretty}' +
    '.kp-vf_info a{font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px}' +
    '.fiche-kit_atelier.kp-atelier-compact{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:16px;row-gap:6px;margin-top:0;padding:16px 20px;border-radius:12px}' +
    '.kp-atelier-compact>*{margin:0;padding:0}' +
    '.kp-atelier-compact>.fiche-kit_atelier_titre,.kp-atelier-compact>.fiche-kit_atelier_texte:not(.is-note){display:none}' +
    '.kp-atelier-compact>.fiche-kit_case-montage{grid-column:1;grid-row:1;width:auto;padding:0;border:0;background:none;gap:10px;align-items:center;text-align:left}' +
    '.fiche-kit_atelier.kp-atelier-compact>.fiche-kit_case-montage:not(:focus-visible){box-shadow:none!important}' +
    '.kp-atelier-compact .fiche-kit_case-montage_prix{margin-left:-4px;color:#0c0a09}' +
    '.kp-atelier-compact .fiche-kit_case-montage>.span::after{content:" ·"}' +
    '.kp-atelier-compact>.fiche-kit_lien{grid-column:2;grid-row:1;justify-self:end;align-self:center;padding:0;font-size:14px;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px}' +
    '.kp-atelier-compact>.fiche-kit_lien .fiche-kit_lien_icone{display:none}' +
    '.kp-atelier-compact>.is-note{grid-column:1/-1;padding:0;font-size:12px}' +
    '.section_fiche-kit .fiche-kit_form-selec input[type="submit"]{display:block;width:100%}' +
    '.kp-ajoute{margin:10px 0 0;font:400 12px/1.5 Geist,Arial,sans-serif;color:#61564b;text-align:center}' +
    'a.button-primary.kp-sortie{display:inline-flex;align-items:center;gap:8px}' +
    '.kp-icone-sortie{width:16px;height:16px;flex:none;fill:currentColor}' +
    '@media (max-width:479px){.kp-vf_champs{grid-template-columns:minmax(0,40%) minmax(0,1fr)}' +
      '.fiche-kit_atelier.kp-atelier-compact{grid-template-columns:minmax(0,1fr)}' +
      '.kp-atelier-compact>.fiche-kit_lien{grid-column:1;grid-row:2;justify-self:start}' +
      '.kp-atelier-compact>.is-note{grid-row:3}}';
  D.head.appendChild(st);

  function lire(cle, json) { try { var v = sessionStorage.getItem(cle); return json ? (v ? JSON.parse(v) : null) : (v || ''); } catch (e) { return json ? null : ''; } }
  function ecrire(cle, v) { try { if (v === null) sessionStorage.removeItem(cle); else sessionStorage.setItem(cle, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  function normer(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- Sorties vers le configurateur : icône ---------- */
  [].forEach.call(D.querySelectorAll('a.button-primary[href^="/configurateur"]'), function (b) {
    if (b.querySelector('.kp-icone-sortie')) return;
    b.classList.add('kp-sortie');
    b.insertAdjacentHTML('beforeend', FLECHE);
  });

  /* ---------- Encart atelier compact ---------- */
  var atelier = form.querySelector('.fiche-kit_atelier');
  if (atelier) {
    atelier.classList.add('kp-atelier-compact');
    var lib = atelier.querySelector('.fiche-kit_case-montage > .span');
    if (lib && /à mon devis\s*$/.test(lib.textContent)) lib.textContent = lib.textContent.replace(/\s*à mon devis\s*$/, '');
    var plus = atelier.querySelector('a.fiche-kit_lien');
    if (plus) [].forEach.call(plus.childNodes, function (n) { if (n.nodeType === 3 && /En savoir plus/.test(n.nodeValue)) n.nodeValue = 'En savoir plus'; });
  }

  /* ---------- Ligne de compatibilité sous la description ---------- */
  var entete = fiche.querySelector('.fiche-kit_entete');
  var lienModal = entete && entete.querySelector('[data-modal="kit-compatible"]');
  var lienTexte = lienModal && lienModal.querySelector('a');
  if (lienTexte) {
    lienTexte.textContent = 'Voir les véhicules compatibles';
    /* 1.0.5 : le lien du Designer pointait vers /configurateur. Le volet (data-modal="kit-compatible") s'ouvre au clic ;
       sans lui (clic au clavier hors script, clic molette, script de page en retard), le lien mène à la liste de compatibilité. */
    if (/^\/configurateur/.test(lienTexte.getAttribute('href') || '')) lienTexte.setAttribute('href', '/compatibilite');
  }
  var ligne = el('p', 'kp-ligne-compat kp-masque');
  ligne.setAttribute('aria-live', 'polite');
  if (lienModal) lienModal.parentNode.insertBefore(ligne, lienModal.nextSibling);
  else if (entete) entete.appendChild(ligne);

  /* ---------- Choix du véhicule, juste avant le bouton ---------- */
  var box = el('div', 'kp-vf');
  box.id = 'votre-vehicule';
  box.setAttribute('data-kp-compat', '');
  box.innerHTML = '<div class="k3f-tete"><span class="k3f-champ">Votre véhicule</span><span class="kp-vf_etat" aria-live="polite"></span></div>' +
    '<div class="kp-vf_champs"><select class="kp-vf_select est-vide" data-kp-marque aria-label="Marque de votre véhicule" disabled><option value="">Marque</option></select>' +
    '<select class="kp-vf_select est-vide" data-kp-modele aria-label="Modèle de votre véhicule" disabled><option value="">Modèle</option></select></div>' +
    '<p class="kp-vf_info" hidden></p>';
  bouton.parentNode.insertBefore(box, bouton);
  var sM = box.querySelector('[data-kp-marque]'), sV = box.querySelector('[data-kp-modele]');
  var etat = box.querySelector('.kp-vf_etat'), info = box.querySelector('.kp-vf_info');
  var ajoute = el('p', 'kp-ajoute');
  bouton.parentNode.insertBefore(ajoute, bouton.nextSibling);

  var DATA = [], choisi = null;
  var DEVIS = '<button type="button" class="kp-lien-btn" data-devis-ouvrir data-devis-formule="kit-diy">Demander un devis</button>';
  function opt(sel, v, t) { var o = D.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); }
  function vider(sel, t) { sel.innerHTML = ''; opt(sel, '', t); }
  function nomCourt(d) { return d.m + ' ' + d.v; }
  function nomLong(d) { return nomCourt(d) + (d.a ? ' · ' + d.a : ''); }
  function vide() { sM.classList.toggle('est-vide', !sM.value); sV.classList.toggle('est-vide', !sV.value); }

  function texteAjoute() {
    var c = null;
    try { c = W.kapamFiche && W.kapamFiche.choix ? W.kapamFiche.choix() : null; } catch (e) { c = null; }
    var parts = [];
    if (choisi) parts.push(nomCourt(choisi.d));
    if (c && c.finition) parts.push(String(c.finition));
    if (c && c.tissu && c.tissu.nom) parts.push(c.tissu.nom);
    if (!choisi) parts.push('véhicule à préciser');
    ajoute.textContent = parts.length > 1 || choisi ? 'Ajouté avec' + NB + ': ' + parts.join(' · ') : '';
  }

  function afficher() {
    ligne.className = 'kp-ligne-compat';
    if (!choisi) {
      etat.className = 'kp-vf_etat'; etat.innerHTML = '';
      ligne.classList.add('kp-masque');
      if (lienModal) lienModal.classList.remove('kp-masque');
    } else {
      var d = choisi.d, ok = choisi.ok;
      etat.className = 'kp-vf_etat ' + (ok ? 'est-ok' : 'est-non');
      etat.innerHTML = (ok ? ICONE_OK : ICONE_NON) + '<span>' + (ok ? 'Compatible' : 'Non compatible') + '</span>';
      ligne.classList.add(ok ? 'est-ok' : 'est-non');
      ligne.innerHTML = (ok ? ICONE_OK : ICONE_NON) + '<span>' + (ok ? 'Compatible avec votre ' : 'Ce kit n’existe pas pour votre ') + nomCourt(d) + '</span>' +
        '<span class="kp-ligne-compat_sep" aria-hidden="true">·</span><button type="button" class="kp-lien-btn" data-kp-changer>Changer</button>';
      if (lienModal) lienModal.classList.add('kp-masque');
    }
    texteAjoute();
  }

  function infoNonCompatible(d) {
    var autres = d.k.filter(function (k) { return k !== slug && KITS[k]; });
    if (!autres.length) return 'Aucun kit n’est encore prévu pour ce véhicule. ' + DEVIS;
    return 'Ce kit n’existe pas pour ce véhicule. Compatibles' + NB + ': ' + autres.map(function (k) { return '<a href="/config-kits/' + k + '">' + KITS[k] + '</a>'; }).join(' · ');
  }

  function garder(d) {
    var kits = lire(CLE_KITS, true) || {};
    if (d) { kits[slug] = nomLong(d); ecrire(CLE_CHOIX, { m: d.m, v: d.v, a: d.a }); ecrire(CLE_COMPAT, nomCourt(d)); }
    else delete kits[slug];
    ecrire(CLE_KITS, kits);
  }

  function choisir(i, enregistrer) {
    var d = DATA[i];
    info.hidden = true; info.innerHTML = '';
    if (!d) { choisi = null; if (enregistrer) garder(null); afficher(); return; }
    var ok = d.k.indexOf(slug) > -1;
    choisi = { d: d, ok: ok };
    if (!ok) { info.innerHTML = infoNonCompatible(d); info.hidden = false; }
    if (enregistrer) garder(d);
    afficher();
  }

  function marque() {
    var m = sM.value; vider(sV, 'Modèle');
    info.hidden = true; info.innerHTML = '';
    if (!m) { sV.disabled = true; choisi = null; garder(null); afficher(); vide(); return; }
    if (m === AUTRE) {
      sV.disabled = true; choisi = null; garder(null); afficher();
      info.innerHTML = 'Autre marque' + NB + ': sur devis. Décrivez votre utilitaire dans votre demande. ' + DEVIS; info.hidden = false; vide(); return;
    }
    DATA.forEach(function (d, i) { if (d.m === m) opt(sV, String(i), d.v + (d.a ? ' · ' + d.a : '')); });
    sV.disabled = false; choisi = null; garder(null); afficher(); vide();
  }

  sM.addEventListener('change', marque);
  sV.addEventListener('change', function () { vide(); choisir(sV.value === '' ? -1 : +sV.value, true); });
  D.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-kp-changer]')) return;
    e.preventDefault();
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { try { sM.focus({ preventScroll: true }); } catch (er) { sM.focus(); } }, 450);
  });
  W.addEventListener('kapam:fiche-choix', texteAjoute);
  W.addEventListener('load', texteAjoute);

  function retrouver() {
    var c = lire(CLE_CHOIX, true), i = -1;
    if (c && c.m) DATA.forEach(function (d, j) { if (i < 0 && d.m === c.m && d.v === c.v && (d.a || '') === (c.a || '')) i = j; });
    if (i < 0) {
      var n = normer(lire(CLE_COMPAT));
      if (n) DATA.forEach(function (d, j) { if (i < 0 && normer(nomCourt(d)) === n) i = j; });
    }
    return i;
  }

  function echec() {
    sM.style.display = sV.style.display = 'none';
    info.innerHTML = 'Consultez la <a href="/compatibilite">liste des véhicules compatibles</a>.'; info.hidden = false;
    afficher();
  }

  afficher();
  fetch('/compatibilite').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
    var doc = new DOMParser().parseFromString(h, 'text/html');
    [].forEach.call(doc.querySelectorAll('.compat_table .compat_row:not(.compat_head)'), function (r) {
      var v = r.querySelector('.compat_vehicule'); if (!v) return;
      var mq = v.querySelector('.compat_marque'), m = mq ? mq.textContent.trim() : ''; if (!m) return;
      var mod = [].slice.call(v.children).filter(function (c) { return c !== mq; }).map(function (c) { return c.textContent.trim(); }).join(' ').trim(), an = r.querySelector('.compat_annees');
      DATA.push({ m: m, v: mod, a: an ? an.textContent.trim() : '', k: [].map.call(r.querySelectorAll('.compat_chip'), function (c) { return c.textContent.toLowerCase().replace(/^kit\s+/, '').trim(); }) });
    });
    if (!DATA.length) throw 0;
    var mq = []; DATA.forEach(function (d) { if (mq.indexOf(d.m) < 0) mq.push(d.m); });
    mq.forEach(function (m) { opt(sM, m, m); }); opt(sM, AUTRE, 'Autre marque'); sM.disabled = false;
    var i = retrouver();
    if (i > -1) {
      sM.value = DATA[i].m; marque(); sV.value = String(i); vide(); choisir(i, true);
    }
  }).catch(echec);
})();

/* 302 (retour de Thomas, recette Pastel) : le montant du kit figure dans le bouton d'ajout,
   « Ajouter à mon devis · 1 975 € ». Le montant suit le prix affiché (choix du montage, options).
   Le libellé « Ajouter à mon devis » reste la base reconnue par KapamAnimations (confirmation). */
(function () {
  if (!/^\/config-kits\//.test(location.pathname)) return;
  var form = document.querySelector('form.fiche-kit_form-selec');
  var b = form && form.querySelector('input[type="submit"]');
  if (!b) return;
  var BASE = 'Ajouter à mon devis';
  var prix = function () {
    var e = document.querySelector('.fiche-kit_prix_montant:not(.prix-manquant)');
    var t = e && e.textContent.replace(/\s+/g, ' ').trim().replace(/\s?€$/, '');
    return /\d/.test(t || '') ? t.replace(/ /g, ' ') : '';
  };
  var maj = function () {
    if (b.classList.contains('k-ajoute') || b.__kAjoute) return;
    var p = prix(), v = p ? BASE + ' · ' + p + ' €' : BASE;
    if (b.value !== v) b.value = v;
  };
  maj();
  var cibles = document.querySelectorAll('.fiche-kit_prix_montant');
  var mo = new MutationObserver(maj);
  [].forEach.call(cibles, function (c) { mo.observe(c, { childList: true, characterData: true, subtree: true }); });
  // Le bouton revient à son libellé après la confirmation de 2 s : on remet le montant ensuite.
  setInterval(maj, 1000);
})();

/* 287 (retour de Thomas, recette Pastel, lot 4 du 16/12) : le bloc remise sous le prix est archivé
   dans le Designer (.fiche-kit_remise masqué, « N offres en cours sur ce kit » disparaît avec lui).
   La remise de la finition Soft s'affiche à côté du titre « Soft » dans le choix des finitions.
   Valeur lue dans la carte de l'offre « … finition Soft » de l'encart des offres du kit (CMS
   Offres spéciales) : rien d'écrit en dur, rien n'apparaît si le kit n'a pas cette offre. */
(function () {
  if (!/^\/config-kits\//.test(location.pathname)) return;
  var D = document;
  var gain = '';
  [].some.call(D.querySelectorAll('.offre-carte_titre'), function (t) {
    if (!/finition\s+soft/i.test(t.textContent)) return false;
    var carte = t.closest('a, .w-dyn-item') || t.parentNode;
    var g = carte && carte.querySelector('.offre-carte_gain');
    gain = g ? g.textContent.replace(/\s+/g, ' ').trim() : '';
    return !!gain;
  });
  if (!gain) return;
  if (!D.getElementById('kapam-remise-finition')) {
    var st = D.createElement('style');
    st.id = 'kapam-remise-finition';
    st.textContent = '.kp-remise-finition{margin-left:6px;padding:1px 8px!important;font-size:12px!important;line-height:16px!important;vertical-align:middle;white-space:nowrap}';
    D.head.appendChild(st);
  }
  /* Le choix des finitions visible est construit par fiche-kit-3d (.k3f-titre), qui le reconstruit
     à chaque changement : la pastille est reposée par un observateur. Les anciens libellés du CMS
     (.fiche-kit_selec_radio-title) sont dans une liste masquée : on n'y pose rien. */
  function pose() {
    [].forEach.call(D.querySelectorAll('.k3f-titre'), function (l) {
      if (l.querySelector('.kp-remise-finition')) return;
      if (l.textContent.replace(/\s+/g, ' ').trim().toLowerCase() !== 'soft') return;
      var s = D.createElement('span');
      s.className = 'fiche-kit_remise-chip kp-remise-finition';
      s.textContent = gain;
      l.appendChild(s);
    });
  }
  pose();
  var tm = null;
  new MutationObserver(function () {
    clearTimeout(tm);
    tm = setTimeout(pose, 50);
  }).observe(D.body, { childList: true, subtree: true });
})();
