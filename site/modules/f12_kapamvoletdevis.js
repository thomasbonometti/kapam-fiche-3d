/* KapamVoletDevis 1.4.0 (pied de page). Volet « Demander un devis » (#devis-drawer) : ce qui lui
   est propre. Le style commun à tous les volets (flottant sur ordinateur, feuille sur mobile,
   barre de défilement, focus à l'ouverture) est dans KapamVolets (f13).
   Validé par Thomas le 16/12/2026 (tests dans un onglet du staging, avant / après).
   - Ordinateur et tablette (768 px et plus) : 560 px de large (version B validée à 11 h 08) ;
     Prénom / Nom et Téléphone / Code postal côte à côte, les autres champs sur toute la largeur.
   - La zone qui défile va jusqu'aux bords droit et bas du volet, les champs restent alignés sur
     la croix ; léger dégradé en bas pour montrer que ça continue ; la barre s'arrête avant les
     coins arrondis.
   - Boutons radio et cases à cocher : anneau de focus clavier aux couleurs du site, comme les
     liens et boutons (KapamSurvols), au lieu de l'anneau bleu du navigateur.
   - 1.2.0 : style flottant et focus déplacés dans KapamVolets (étendus aux autres volets).
   - 1.3.0 (16/12/2026, parcours de devis validé par Thomas à 13 h 51, planche « DevisPropose ») :
     · libellés visibles au-dessus des champs, « (facultatif) » sur Nom et Véhicule ;
     · erreurs en français sous le champ, défilement jusqu'à la première ; contrôle souple du
       téléphone (indicatif accepté) et du code postal (4 à 10 caractères), car Kapam reçoit aussi
       des demandes de l'étranger ;
     · formule cochée selon la page (fiches kit, pages formules) ou, depuis « Mon devis », selon
       les lignes (montage atelier : Kit posé en atelier, sinon Kit à monter) ;
     · bloc « Votre sélection » (lignes de Mon devis, total indicatif, Modifier) et récapitulatif
       joint à la demande quel que soit le bouton qui ouvre le volet ;
     · véhicule repris de la ligne du configurateur ou du module de compatibilité ; obligatoire
       quand une ligne de fiche kit n'a pas de véhicule (« Véhicule à préciser » dans Mon devis) ;
     · confirmation : « Demande envoyée », message de la formule tiré du CMS Formules (via
       window.kapamDevis.formules), rappel de ce qui est parti, Fermer et « Voir nos réalisations » ;
       le formulaire repart à zéro à la fermeture ;
     · « Mon devis » : « · » au lieu de « — » dans le nom des lignes ;
     · premier ajout : « Voir mon devis » en bouton plein, « Continuer mes choix » en lien.
   - 1.4.0 (16/12/2026, variante B des fiches kit validée par Thomas à 15 h 22) : le véhicule choisi
     sur une fiche kit (KapamFicheKit, kapam.fiche.vehicules) s'affiche sur la ligne du kit dans
     Mon devis (« Véhicule : … » au lieu de « Véhicule à préciser »), sert à remplir le menu Véhicule
     du volet et part dans le récapitulatif joint à la demande.
     Les textes fixes (accroche, note sous le bouton, « Demander un devis » dans Mon devis,
     « Continuer mes choix ») sont dans le composant FOOTER du Designer, pas ici.
*/
(function () {
  var D = document, W = window;
  var NB = ' ';
  var s = D.createElement('style');
  s.id = 'kapam-volet-devis';
  // Le volet « Venir voir ce van » (#visite-van, f18) partage la mise en forme des champs et du défilement.
  var DV = ':is(#devis-drawer,#visite-van)';
  var G = DV + ' .devis-drawer_groupe:has(>.kp-champ)';
  s.textContent =
    '@media (min-width:768px){' +
      DV + ' .modal-compat_carte.is-devis{max-width:560px}' +
      G + '{display:grid;grid-template-columns:1fr 1fr;gap:14px}' +
      G + '>*{margin:0}' +
      G + '>:is(.devis-drawer_label,.kp-champ.is-large){grid-column:1/-1}' +
      DV + ' .modal-compat_scroll::-webkit-scrollbar-track{margin:16px 0}' +
      DV + ' .modal-compat_scroll{' +
        'margin-right:-2rem;padding-right:calc(2rem - 12px);margin-bottom:-2rem;padding-bottom:56px;' +
        'scrollbar-gutter:stable;' +
        '-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 56px),transparent),linear-gradient(#000,#000);' +
        'mask-image:linear-gradient(to bottom,#000 calc(100% - 56px),transparent),linear-gradient(#000,#000);' +
        '-webkit-mask-size:calc(100% - 12px) 100%,12px 100%;mask-size:calc(100% - 12px) 100%,12px 100%;' +
        '-webkit-mask-position:left top,right top;mask-position:left top,right top;' +
        '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}' +
    '}' +
    'input[type=radio]:focus-visible,input[type=checkbox]:focus-visible{outline:2px solid #0c0a09;outline-offset:2px}' +
    /* Champs : libellé au-dessus, erreur dessous */
    DV + ' .kp-champ{display:flex;flex-direction:column;gap:6px;min-width:0}' +
    '@media (max-width:767px){' + DV + ' .kp-champ{margin-bottom:12px}}' +
    DV + ' .kp-champ>input,' + DV + ' .kp-champ>select{margin:0;width:100%}' +
    DV + ' .kp-champ_label{display:block;margin:0;font-size:14px;line-height:1.3;font-weight:500;color:#44403c}' +
    DV + ' .kp-champ_label span{font-weight:400;color:#78716c}' +
    DV + ' .kp-erreur{margin:4px 0 0;font-size:13px;line-height:1.4;color:#b91c1c}' +
    DV + ' .kp-champ .kp-erreur{margin:0}' +
    DV + ' .kp-erreur[hidden]{display:none}' +
    DV + ' input[aria-invalid=true],' + DV + ' select[aria-invalid=true]{border-color:#b91c1c}' +
    /* Votre sélection */
    '#devis-drawer .kp-selection{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 20px;padding:12px 14px;border-radius:8px;background:#f5f3ee;font-size:14px;line-height:1.4;color:#44403c}' +
    '#devis-drawer .kp-selection[hidden]{display:none}' +
    '#devis-drawer .kp-selection b{font-weight:500;color:#0c0a09}' +
    '#devis-drawer .kp-selection button{flex:none;padding:0;border:0;background:none;font:inherit;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px;cursor:pointer;min-height:32px}' +
    /* Confirmation */
    '#devis-drawer .kp-titre-ok{display:inline-flex;align-items:center;gap:8px}' +
    '#devis-drawer .kp-titre-ok svg{width:24px;height:24px;flex:none;fill:currentColor}' +
    '#devis-drawer .kp-confirmation{display:flex;flex-direction:column;gap:20px;text-align:left}' +
    '#devis-drawer .kp-confirmation_texte{margin:0;font-size:14px;line-height:1.55;color:#0c0a09}' +
    '#devis-drawer .kp-confirmation_recap{display:flex;flex-direction:column;gap:4px;padding:14px 16px;border-radius:8px;background:#f5f3ee;font-size:14px;line-height:1.45;color:#0c0a09}' +
    '#devis-drawer .kp-confirmation_recap b{font-weight:500}' +
    '#devis-drawer .kp-confirmation_recap .kp-sourdine{color:#57534e}' +
    '#devis-drawer .kp-confirmation_actions{display:flex;flex-wrap:wrap;align-items:center;gap:16px}' +
    '#devis-drawer .kp-confirmation_fermer{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border:1px solid #0c0a09;border-radius:8px;background:#fff;font:inherit;font-size:15px;font-weight:500;color:#0c0a09;cursor:pointer}' +
    '#devis-drawer .kp-confirmation_fermer:hover{background:#f5f3ee}' +
    '#devis-drawer .kp-confirmation_lien{font-size:15px;font-weight:500;color:#0c0a09;text-decoration:underline 1px;text-underline-offset:3px}' +
    '#devis-drawer .w-form-done.kp-ok{padding:0;background:none;text-align:left}' +
    '#devis-drawer .w-form-done.kp-ok>:not(.kp-confirmation){display:none}' +
    /* Mon devis : véhicule à préciser sur une ligne de fiche kit */
    '#devis-recap .kp-ligne-vehicule{margin:0;font-size:13px;line-height:1.4;color:#57534e}' +
    /* Premier ajout : « Voir mon devis » plein, « Continuer mes choix » en lien */
    '#devis-onboarding [data-devis-recap-ouvrir]{order:-1;background-color:#0c0a09!important;border-color:#0c0a09!important;color:#fff!important}' +
    '#devis-onboarding [data-onboarding-fermer]:not([data-devis-recap-ouvrir]){background:none!important;border-color:transparent!important;box-shadow:none!important;padding-left:4px!important;padding-right:4px!important;color:#0c0a09!important;text-decoration:underline 1px;text-underline-offset:3px}';
  D.head.appendChild(s);

  var drawer = D.getElementById('devis-drawer');
  var form = drawer && drawer.querySelector('form');
  if (!form) return;
  var done = drawer.querySelector('.w-form-done');
  var titre = drawer.querySelector('#devis-drawer-titre');
  var accroche = drawer.querySelector('.modal-compat_sous-titre');
  var $ = function (n) { return form.querySelector('[name="' + n + '"]'); };
  var radios = [].slice.call(form.querySelectorAll('input[name="Projet"]'));
  var selVehicule = $('Vehicule');
  var CLE_COMPAT = 'kapam.compat.vehicule';

  function el(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lignesDevis() { try { return (W.kapamMonDevis && W.kapamMonDevis.lignes && W.kapamMonDevis.lignes()) || []; } catch (e) { return []; } }
  function euros(n) { return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n) + NB + '€'; }
  function resume(lignes) {
    var n = lignes.length, total = 0, manque = false;
    lignes.forEach(function (l) { var m = Number(l.montant); if (l.montant == null || isNaN(m)) manque = true; else total += m * (l.quantite || 1); });
    return n + (n > 1 ? ' éléments' : ' élément') + (manque ? '' : ' · ' + euros(Math.round(total)) + ' indicatif');
  }

  /* ---------- Libellés visibles et zones d'erreur ---------- */
  var CHAMPS = [['Prenom', 'Prénom'], ['Nom', 'Nom', 1], ['Email', 'Adresse mail', 0, 1], ['Telephone', 'Téléphone'], ['Code-postal', 'Code postal'], ['Vehicule', 'Votre véhicule', 1, 1]];
  var erreurs = {};
  function zoneErreur(id, apres) {
    var p = el('p', 'kp-erreur'); p.id = id + '-erreur'; p.hidden = true; p.setAttribute('aria-live', 'polite');
    apres.parentNode.insertBefore(p, apres.nextSibling);
    return p;
  }
  CHAMPS.forEach(function (c) {
    var input = $(c[0]); if (!input || input.closest('.kp-champ')) return;
    if (!input.id) input.id = 'devis-' + c[0].toLowerCase();
    var bloc = el('div', 'kp-champ' + (c[3] ? ' is-large' : ''));
    var lab = el('label', 'kp-champ_label', c[1]); lab.htmlFor = input.id;
    if (c[2]) { var f = el('span', 'kp-facultatif', ' (facultatif)'); lab.appendChild(f); }
    input.parentNode.insertBefore(bloc, input);
    bloc.appendChild(lab); bloc.appendChild(input);
    if (input.tagName === 'INPUT') input.removeAttribute('placeholder');
    erreurs[c[0]] = zoneErreur(input.id, input);
    input.setAttribute('aria-describedby', input.id + '-erreur');
  });
  if (radios.length) {
    var derniere = radios[radios.length - 1].closest('label') || radios[radios.length - 1];
    erreurs.Projet = zoneErreur('devis-projet', derniere);
    radios.forEach(function (r) { r.setAttribute('aria-describedby', 'devis-projet-erreur'); });
  }
  var accord = $('Consentement');
  if (accord) { erreurs.Consentement = zoneErreur('devis-rgpd', accord.closest('label') || accord); accord.setAttribute('aria-describedby', 'devis-rgpd-erreur'); }

  /* ---------- Contrôles (souples : demandes de l'étranger acceptées) ---------- */
  function message(nom) {
    var i = $(nom); if (!i) return '';
    var v = (i.value || '').trim();
    switch (nom) {
      case 'Projet': return radios.some(function (r) { return r.checked; }) ? '' : 'Choisissez une formule.';
      case 'Prenom': return v ? '' : 'Indiquez votre prénom.';
      case 'Email': return !v ? 'Indiquez votre adresse mail.' : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Adresse mail incomplète.');
      case 'Telephone': var n = v.replace(/\D/g, '').length; return /^\+?[\d\s.\-()\/]+$/.test(v) && n >= 8 && n <= 15 ? '' : 'Indiquez un numéro de téléphone valide.';
      case 'Code-postal': return /^[A-Za-z0-9][A-Za-z0-9 \-]{2,8}[A-Za-z0-9]$/.test(v) ? '' : 'Indiquez votre code postal.';
      case 'Vehicule': return i.required && !v ? 'Choisissez votre véhicule, ou «' + NB + 'Autre / pas encore choisi' + NB + '».' : '';
      case 'Consentement': return i.checked ? '' : 'Cochez la case pour envoyer.';
    }
    return '';
  }
  var NOMS = ['Projet', 'Prenom', 'Email', 'Telephone', 'Code-postal', 'Vehicule', 'Consentement'];
  function maj(nom) {
    var m = message(nom);
    (nom === 'Projet' ? radios : [$(nom)]).forEach(function (i) { if (i) i.setCustomValidity(m); });
    return m;
  }
  function montrer(nom, m) {
    var z = erreurs[nom]; if (!z) return;
    z.textContent = m; z.hidden = !m;
    (nom === 'Projet' ? radios : [$(nom)]).forEach(function (i) { if (!i) return; if (m) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); });
  }
  function majTout() { NOMS.forEach(maj); }
  function effacer() { NOMS.forEach(function (n) { montrer(n, ''); }); }
  var premier = null;
  form.addEventListener('invalid', function (e) {
    var i = e.target; if (!i || !i.name) return;
    e.preventDefault();
    montrer(i.name, maj(i.name) || i.validationMessage);
    if (!premier) {
      premier = i;
      setTimeout(function () {
        var cible = premier.closest('.kp-champ, label') || premier;
        cible.scrollIntoView({ block: 'center', behavior: 'smooth' });
        premier.focus({ preventScroll: true });
        premier = null;
      }, 0);
    }
  }, true);
  function surSaisie(e) {
    var n = e.target && e.target.name; if (NOMS.indexOf(n) < 0) return;
    var m = maj(n);
    var z = erreurs[n];
    if (z && !z.hidden) montrer(n, m);
  }
  form.addEventListener('input', surSaisie);
  form.addEventListener('change', surSaisie);
  form.addEventListener('focusout', function (e) {
    var n = e.target && e.target.name;
    if ((n === 'Email' || n === 'Telephone' || n === 'Code-postal') && e.target.value) montrer(n, maj(n));
  });

  /* ---------- Votre sélection ---------- */
  var selection = el('div', 'kp-selection'); selection.hidden = true;
  var selTexte = el('span'); var modifier = el('button', null, 'Modifier'); modifier.type = 'button';
  selection.appendChild(selTexte); selection.appendChild(modifier);
  var premierGroupe = form.querySelector('.devis-drawer_groupe');
  if (premierGroupe) form.insertBefore(selection, premierGroupe);
  modifier.addEventListener('click', function () {
    if (W.kapamDevisDrawer) W.kapamDevisDrawer.fermer();
    if (W.kapamMonDevis && W.kapamMonDevis.ouvrir) W.kapamMonDevis.ouvrir();
  });
  function majSelection(lignes) {
    selection.hidden = !lignes.length;
    if (!lignes.length) return;
    selTexte.textContent = '';
    selTexte.appendChild(el('b', null, 'Votre sélection'));
    selTexte.appendChild(D.createTextNode(' · ' + resume(lignes)));
  }

  /* ---------- Formule et véhicule repris de ce que le site sait déjà ---------- */
  function cocher(slug) {
    var r = D.getElementById('devis-projet-' + slug);
    if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  function formuleDeLaPage() {
    var p = location.pathname;
    if (/^\/config-kits\//.test(p) || /formules-kit-a-monter/.test(p)) return 'kit-diy';
    if (/formule-kit-pose-en-atelier/.test(p)) return 'atelier';
    if (/formule-van-pret-a-partir/.test(p)) return 'cle-en-main';
    return null;
  }
  function estKitFiche(l) { return l.type === 'element' && /^kit:/.test(l.id || ''); }
  function formuleDesLignes(lignes) {
    if (lignes.some(function (l) { return l.cle === 'montage' || (l.type === 'element' && /^montage:/.test(l.id || '')); })) return 'atelier';
    if (lignes.some(function (l) { return l.cle === 'kit' || estKitFiche(l); })) return 'kit-diy';
    return null;
  }
  function vehiculesFiches() { try { return JSON.parse(sessionStorage.getItem('kapam.fiche.vehicules')) || {}; } catch (e) { return {}; } }
  function slugDeLigne(id) { var p = String(id || '').replace(/^element:/, '').split(':'); return p[0] === 'kit' ? p[1] || '' : ''; }
  function vehiculeConnu(lignes) {
    var cfg = lignes.filter(function (l) { return l.cle === 'kit'; })[0];
    if (cfg && /\s[—–-]\s/.test(cfg.titre || '')) return cfg.titre.split(/\s[—–-]\s/).pop();
    var vf = vehiculesFiches(), fk = lignes.filter(function (l) { return estKitFiche(l) && vf[slugDeLigne(l.id)]; })[0];
    if (fk) return vf[slugDeLigne(fk.id)];
    try { return sessionStorage.getItem(CLE_COMPAT) || ''; } catch (e) { return ''; }
  }
  function normer(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
  function choisirVehicule(v) {
    if (!selVehicule || !v) return false;
    var nv = normer(v), mieux = null, long = 0;
    [].forEach.call(selVehicule.options, function (o) {
      if (!o.value) return;
      var t = o.textContent.split(' · ')[0], g = o.parentNode && o.parentNode.label ? o.parentNode.label + ' ' + t : t;
      [t, g].forEach(function (c) {
        var base = normer(c);
        if (base && (nv.indexOf(base) === 0 || base.indexOf(nv) === 0) && base.length > long) { mieux = o; long = base.length; }
      });
    });
    if (mieux) { selVehicule.value = mieux.value; selVehicule.dispatchEvent(new Event('change', { bubbles: true })); return true; }
    return false;
  }
  function vehiculeRequis(oui) {
    if (!selVehicule) return;
    selVehicule.required = oui;
    var f = selVehicule.parentNode.querySelector('.kp-facultatif');
    if (f) f.hidden = oui;
  }
  /* Le module de compatibilité (pages formules, landings) garde le véhicule choisi pour la demande. */
  D.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches('[data-kp-modele]')) return;
    var box = t.closest('[data-kp-compat]'), m = box && box.querySelector('[data-kp-marque]');
    var o = t.options[t.selectedIndex];
    var nom = t.value && m && m.value && m.value !== '__autre' ? m.value + ' ' + (o ? o.textContent.split(' · ')[0] : '') : '';
    try { if (nom) sessionStorage.setItem(CLE_COMPAT, nom.trim()); } catch (err) { /* stockage indisponible */ }
  });

  var depuisRecap = false, ouvert = false, confirme = false, envoi = null;
  W.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#devis-recap [data-action="envoyer"]')) depuisRecap = true;
  }, true);

  function aLOuverture() {
    var lignes = lignesDevis();
    var rec = $('Recapitulatif');
    if (rec && lignes.length && W.kapamMonDevis && W.kapamMonDevis.recap) {
      try {
        var vf = vehiculesFiches(), plus = [];
        lignes.forEach(function (l) { var v = estKitFiche(l) && vf[slugDeLigne(l.id)]; if (v) plus.push('Véhicule pour le ' + String(l.titre || '').replace(/^Kit\s/, 'kit ') + '\u00A0: ' + v); });
        rec.value = W.kapamMonDevis.recap() + (plus.length ? '\n' + plus.join('\n') : '');
      } catch (e) { /* liste indisponible */ }
    }
    majSelection(lignes);
    if (!radios.some(function (r) { return r.checked; })) {
      var f = depuisRecap ? formuleDesLignes(lignes) : formuleDeLaPage();
      if (f) cocher(f);
    }
    depuisRecap = false;
    if (selVehicule && !selVehicule.value) choisirVehicule(vehiculeConnu(lignes));
    vehiculeRequis(lignes.some(estKitFiche) && !(selVehicule && selVehicule.value));
    majTout();
  }

  /* ---------- Après l'envoi ---------- */
  var CHECK = '<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';
  var titreAvant = titre ? titre.textContent : '';
  form.addEventListener('submit', function () {
    var r = radios.filter(function (x) { return x.checked; })[0];
    envoi = {
      slug: r ? r.id.replace('devis-projet-', '') : '',
      formule: r ? r.value : '',
      prenom: ($('Prenom') || {}).value || '',
      vehicule: selVehicule && selVehicule.value && selVehicule.value !== 'Autre / pas encore choisi' ? selVehicule.options[selVehicule.selectedIndex].textContent.split(' · ')[0] : '',
      lignes: lignesDevis()
    };
  });
  function confirmer() {
    if (confirme || !done) return;
    confirme = true;
    var e = envoi || { slug: '', formule: '', prenom: '', vehicule: '', lignes: [] };
    var fs = (W.kapamDevis && W.kapamDevis.formules) || [];
    var f = fs.filter(function (x) { return x.slug === e.slug; })[0];
    var msg = (f && f.confirmation ? f.confirmation : '').trim().replace(/^Votre demande[^.]*\.\s*/, '');
    if (!msg) msg = 'Kapam vous rappelle sous 48 h ouvrées pour parler de votre projet.';
    msg = msg.replace(/48\s?h/g, '48' + NB + 'h');
    var prenom = e.prenom.trim();
    var bloc = el('div', 'kp-confirmation');
    bloc.appendChild(el('p', 'kp-confirmation_texte', (prenom ? 'Merci ' + prenom + '. ' : 'Merci. ') + msg));
    var recap = el('div', 'kp-confirmation_recap');
    recap.appendChild(el('b', null, 'Votre demande'));
    var projet = e.slug === 'a-discuter' ? 'Projet à discuter' : e.formule;
    var l1 = [projet, e.vehicule].filter(Boolean).join(' · ');
    if (l1) recap.appendChild(el('span', null, l1));
    if (e.lignes.length) recap.appendChild(el('span', null, resume(e.lignes)));
    recap.appendChild(el('span', 'kp-sourdine', 'Rappel au numéro que vous avez donné'));
    bloc.appendChild(recap);
    var actions = el('div', 'kp-confirmation_actions');
    var fermer = el('button', 'kp-confirmation_fermer', 'Fermer'); fermer.type = 'button';
    fermer.addEventListener('click', function () { if (W.kapamDevisDrawer) W.kapamDevisDrawer.fermer(); });
    var lien = el('a', 'kp-confirmation_lien', 'Voir nos réalisations'); lien.href = '/realisations';
    actions.appendChild(fermer); actions.appendChild(lien);
    bloc.appendChild(actions);
    done.classList.add('kp-ok');
    done.appendChild(bloc);
    if (titre) { titre.innerHTML = ''; var t = el('span', 'kp-titre-ok'); t.innerHTML = CHECK; t.appendChild(D.createTextNode('Demande envoyée')); titre.appendChild(t); }
    if (accroche) accroche.hidden = true;
    var zone = drawer.querySelector('.modal-compat_scroll'); if (zone) zone.scrollTop = 0;
    setTimeout(function () { fermer.focus({ preventScroll: true }); }, 50);
  }
  function remettreAZero() {
    confirme = false; envoi = null;
    var b = done.querySelector('.kp-confirmation'); if (b) b.remove();
    done.classList.remove('kp-ok'); done.style.display = 'none';
    form.reset(); form.style.display = '';
    var rec = $('Recapitulatif'); if (rec) rec.value = '';
    if (titre) titre.textContent = titreAvant;
    if (accroche) accroche.hidden = false;
    effacer(); majTout();
  }
  if (done) {
    new MutationObserver(function () {
      if (getComputedStyle(done).display !== 'none' && !done.classList.contains('kp-ok')) confirmer();
    }).observe(done, { attributes: true, attributeFilter: ['style', 'class'] });
  }
  new MutationObserver(function () {
    var o = drawer.style.display === 'flex';
    if (o && !ouvert) aLOuverture();
    if (!o && ouvert && confirme) remettreAZero();
    ouvert = o;
  }).observe(drawer, { attributes: true, attributeFilter: ['style'] });
  majTout();

  /* ---------- Mon devis : « · » dans le nom des lignes, véhicule à préciser ---------- */
  var recapZone = D.querySelector('#devis-recap [data-liste="devis"]');
  function retoucher() {
    if (!recapZone) return;
    [].forEach.call(recapZone.querySelectorAll('[data-champ="titre"]'), function (t) {
      if (/\s—\s/.test(t.textContent)) t.textContent = t.textContent.replace(/\s—\s/g, ' · ');
    });
    var vf = vehiculesFiches();
    [].forEach.call(recapZone.querySelectorAll('[data-ligne^="element:kit:"]'), function (l) {
      var v = vf[slugDeLigne(l.getAttribute('data-ligne'))], txt = v ? 'Véhicule\u00A0: ' + v : 'Véhicule à préciser';
      var p = l.querySelector('.kp-ligne-vehicule');
      if (p) { if (p.textContent !== txt) p.textContent = txt; return; }
      var ref = l.querySelector('[data-champ="detail"]') || l.querySelector('[data-champ="titre"]');
      if (ref) ref.parentNode.insertBefore(el('p', 'kp-ligne-vehicule', txt), ref.nextSibling);
    });
  }
  if (recapZone) { retoucher(); new MutationObserver(retoucher).observe(recapZone, { childList: true, subtree: true, characterData: true }); }
})();
