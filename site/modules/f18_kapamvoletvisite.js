/* KapamVoletVisite 1.0.0 (pied de page, 17/12/2026). Fenêtre « Venir voir ce van » des fiches de vans à vendre
   (gabarit « Vans aménagés à vendre », [data-modal="question-van"]) : elle s'ouvrait en fenêtre centrée,
   elle suit maintenant le volet « Demander un devis » (Thomas, recette Pastel du 17/12).
   Comment : le module ne recrée aucun style. Il change les classes de la fenêtre pour la brancher sur le système
   de volets existant :
   - .modal_van-compatible / .modal-compat_carte.is-devis (KapamVolets, f13) : volet flottant à droite sur
     ordinateur, feuille du bas sur mobile (sous 768 px), barre de défilement fine ;
   - morphing depuis le coin supérieur droit, fond à 50 %, fermeture animée (KapamAnimations, h06) ;
   - mise en forme des champs (libellés visibles, champs 16 px sur mobile, bouton collé en bas sur mobile) :
     classes devis-drawer_* et .kp-champ, dont le CSS de KapamVoletDevis (f12) vaut aussi pour #visite-van.
   Le script de la page (ouverture, sujet prérempli, envoi, confirmation, Échap, clic sur le fond) n'est pas
   touché : les classes dont il dépend (.modal-question_header, _contact, _separateur, [data-modal-fermer],
   .contact_form-message_btn-wr) sont gardées. Le volet de devis reste seul à porter l'id #devis-drawer.
   Typographie : « 48 h » avec espace insécable. Autres fenêtres « modal-question » (Une question ?, On
   l'installe pour vous, Venir voir ce van avec Calendly) : non modifiées, voir le journal. */
(function () {
  var D = document, NB = '\xa0';
  var m = D.querySelector('[data-modal="question-van"]');
  var carte = m && m.querySelector('.modal-question_carte');
  if (!carte || m.id === 'visite-van') return;
  var form = carte.querySelector('form');
  var scroll;

  function el(tag, cls) { var e = D.createElement(tag); if (cls) e.className = cls; return e; }
  function classes(n, retire, ajoute) {
    if (!n) return n;
    (retire || '').split(' ').forEach(function (c) { if (c) n.classList.remove(c); });
    (ajoute || '').split(' ').forEach(function (c) { if (c) n.classList.add(c); });
    return n;
  }
  function typo(n) { if (n) n.textContent = n.textContent.replace(/\b48\s?h\b/g, '48' + NB + 'h'); }

  /* Volet et carte */
  m.id = 'visite-van';
  classes(m, 'modal-question', 'modal_van-compatible');
  classes(carte, 'modal-question_carte', 'modal-compat_carte is-devis');

  /* En-tête : titre, sous-titre, croix (même image que le volet de devis) */
  var entete = carte.querySelector('.modal-question_header');
  classes(entete, '', 'modal-compat_header is-devis');
  classes(carte.querySelector('.modal-question_titres'), 'modal-question_titres', 'devis-drawer_titres');
  classes(carte.querySelector('.modal-question_titre'), 'modal-question_titre', 'modal-compat_titre is-devis');
  var sous = classes(carte.querySelector('.modal-question_sous-titre'), 'modal-question_sous-titre', 'modal-compat_sous-titre text-size-14');
  typo(sous);
  var croix = carte.querySelector('.modal-question_fermer');
  if (croix) {
    classes(croix, 'modal-question_fermer', 'modal-compat_fermer');
    croix.setAttribute('role', 'button');
    var modele = D.querySelector('#devis-drawer .modal-compat_icone-fermer');
    if (modele) {
      var img = el('img', 'modal-compat_icone-fermer');
      img.src = modele.currentSrc || modele.src; img.alt = ''; img.loading = 'lazy';
      croix.textContent = '';
      croix.appendChild(img);
    }
  }

  /* Zone qui défile : formulaire, séparateur, coordonnées */
  scroll = el('div', 'modal-compat_scroll');
  entete.parentNode.insertBefore(scroll, entete.nextSibling);
  [].slice.call(carte.children).forEach(function (n) { if (n !== entete && n !== scroll) scroll.appendChild(n); });

  /* Formulaire : mêmes classes que le volet de devis */
  classes(carte.querySelector('.modal-question_form-block'), 'modal-question_form-block', 'devis-drawer_form-block');
  if (form) {
    classes(form, 'modal-question_form', 'devis-drawer_form');

    // Champs : un bloc .kp-champ par champ, libellé visible au-dessus (comme KapamVoletDevis)
    var blocs = [].slice.call(form.querySelectorAll('.contact_field, .modal-question_champ'));
    if (blocs.length) {
      var groupe = el('div', 'devis-drawer_groupe');
      blocs[0].parentNode.insertBefore(groupe, blocs[0]);
      blocs.forEach(function (b) {
        var champ = b.querySelector('input,textarea'), lib = b.querySelector('label');
        if (!champ) return;
        var bloc = el('div', 'kp-champ is-large');
        var l = el('label', 'kp-champ_label');
        l.textContent = lib ? lib.textContent.trim() : '';
        if (champ.id) l.htmlFor = champ.id;
        if (champ.name === 'Sujet') champ.removeAttribute('placeholder'); // « Example text » du Designer
        classes(champ, 'contact_input is-question modal-question_textarea', 'form_input is-modal-devis is-drawer' + (champ.tagName === 'TEXTAREA' ? ' is-textarea-drawer' : ''));
        bloc.appendChild(l); bloc.appendChild(champ);
        groupe.appendChild(bloc);
        b.remove();
      });
      [].slice.call(form.querySelectorAll('.contact_form-row')).forEach(function (r) { if (!r.children.length) r.remove(); });
    }

    // Consentement
    var accord = form.querySelector('label.contact_consent');
    classes(accord, 'contact_consent', 'devis-drawer_radio is-checkbox');
    classes(accord && accord.querySelector('input'), 'contact_consent_box', 'devis-drawer_radio-input');
    classes(accord && accord.querySelector('.contact_consent_text'), 'contact_consent_text', 'devis-drawer_consentement');
    classes(accord && accord.querySelector('.contact_consent_link'), 'contact_consent_link', 'devis-drawer_lien');

    // Bouton d'envoi et mention, comme sous « Envoyer ma demande » du volet de devis
    var envoi = form.querySelector('input[type="submit"]');
    var mention = form.querySelector('.devis_mention');
    if (envoi) {
      var cta = el('div', 'devis-drawer_cta');
      envoi.parentNode.insertBefore(cta, envoi);
      cta.appendChild(classes(envoi, 'contact_submit', 'is-drawer'));
      if (mention) { cta.appendChild(classes(mention, 'devis_mention', 'devis-drawer_note')); typo(mention); }
    }
  }

  // « Fermer » de la confirmation : fermeture animée comme la croix (le script de la page ferme au clic).
  var ok = carte.querySelector('.contact_form-message_btn-wr a');
  if (ok) ok.setAttribute('data-modal-fermer', '');

  var s = el('style');
  s.id = 'kapam-volet-visite';
  s.textContent =
    '#visite-van .modal-compat_scroll{display:flex;flex-direction:column;row-gap:20px}' +
    '#visite-van .kp-champ>textarea{margin:0;width:100%}' +
    '#visite-van ::placeholder{color:#61564b;opacity:1}' +
    '#visite-van input[type=checkbox]{accent-color:#0c0a09}' +
    '#visite-van .w-checkbox-input{float:none;margin-top:.1875rem}' +
    '#visite-van .w-form-label{margin-bottom:0}' +
    // L'en-tête et les coordonnées gardent leurs classes « modal-question_ » (le script de la page les masque
    // après l'envoi) : on annule ici leur mise en forme de fenêtre centrée.
    '#visite-van .modal-question_header{position:static;z-index:auto;margin:0;padding:0;border:0;background:none}' +
    '#visite-van .modal-question_separateur{background:#dbd8cd}' +
    '#visite-van .modal-question_contact{row-gap:8px}' +
    '#visite-van .contact_form-message{margin:0}' +
    '#visite-van .contact_form-message_btn-wr{width:100%}' +
    '#visite-van .contact_form-message_btn-wr .button-primary{width:100%;text-align:center}';
  D.head.appendChild(s);
})();
