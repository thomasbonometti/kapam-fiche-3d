/* KapamCtaVideo 1.0.0 (pied de page). Vidéo du bandeau final « Commencez votre transformation ».
   Ancien script de site Webflow « kapamctavideo », chargé depuis :
   https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@0b844ec2dec08d0e41f7cf3fdc78c74bbecdf939/cta/cta-video.js
*/
/*
 * Kapam · vidéo du bandeau final « Commencez votre transformation »
 *
 * Le composant Webflow « Final CTA 1 » affiche une vue aérienne fixe
 * (`.final-cta_type-1-img`). Ce script pose par-dessus une vidéo en boucle
 * (le van qui monte le lacet, prend l'épingle et redescend), servie par
 * jsDelivr depuis ce dossier, en 720p ou 1080p selon la taille du bandeau.
 *
 * - La vidéo ne se charge qu'à l'approche du bandeau, ne joue que quand il est
 *   visible, et n'apparaît (fondu court) qu'une fois la lecture lancée.
 * - L'image Webflow reste dessous : c'est elle qu'on voit si la vidéo ne se
 *   charge pas, si l'appareil demande de réduire les animations ou si le mode
 *   économie de données est actif.
 * - La carte blanche reste en HTML au-dessus (z-index 10), donc rien ne change
 *   pour le responsive.
 *
 * Les fichiers sont lus dans le même dossier que ce script : en épinglant le
 * script sur un commit, les vidéos le sont aussi.
 */
(function () {
  'use strict';

  // Fusion du 15/12/2026 : dans le script unique, document.currentScript ne pointe plus
  // vers cta/. Les vidéos restent lues sur le commit où elles ont été publiées.
  var BASE = 'https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@0b844ec2dec08d0e41f7cf3fdc78c74bbecdf939/cta/';

  // Vidéos en 16:9 (1920 × 1080 à la source).
  var RATIO = 16 / 9;

  var VERSIONS = [
    { largeur: 1280, fichier: 'kapam-cta-van-720.mp4', av1: 'kapam-cta-van-720-av1.mp4' },
    { largeur: 1920, fichier: 'kapam-cta-van-1080.mp4', av1: 'kapam-cta-van-1080-av1.mp4' }
  ];

  // KAP-020 (22/12) : version AV1, 40 à 55 % plus légère à qualité égale, pour les navigateurs qui la lisent.
  var BASE_AV1 = 'https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@df8fa83d869828ecfeb20b806ed2027386b08299/cta/';

  // Cadrage : sur ordinateur, même bande que l'image fixe ; sur mobile, on
  // garde l'épingle et la route du van, à droite de l'image.
  var CADRAGE_ORDI = '50% 73%';
  var CADRAGE_MOBILE = '92% 50%';

  var MOBILE = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;
  var REDUIT = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function choisir(boite) {
    var r = boite.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var besoin = Math.max(r.width, r.height * RATIO) * dpr;
    for (var i = 0; i < VERSIONS.length; i++) {
      if (VERSIONS[i].largeur >= besoin * 0.9) return VERSIONS[i];
    }
    return VERSIONS[VERSIONS.length - 1];
  }

  function cadrer(video) {
    video.style.objectPosition = MOBILE && MOBILE.matches ? CADRAGE_MOBILE : CADRAGE_ORDI;
  }

  function jouer(video) {
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  function brancher(img) {
    if (img.getAttribute('data-cta-video')) return;
    img.setAttribute('data-cta-video', 'oui');
    var boite = img.parentElement;

    var video = document.createElement('video');
    video.className = 'kapam-cta-video';
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('preload', 'none');
    video.setAttribute('aria-hidden', 'true');
    video.setAttribute('disablepictureinpicture', '');

    var s = video.style;
    s.position = 'absolute';
    s.top = '0';
    s.right = '0';
    s.bottom = '0';
    s.left = '0';
    s.width = '100%';
    s.height = '100%';
    s.objectFit = 'cover';
    s.zIndex = '1';
    s.pointerEvents = 'none';
    s.opacity = '0';
    s.transition = 'opacity .6s ease';
    cadrer(video);

    img.parentNode.insertBefore(video, img.nextSibling);

    // 17/12 : dans KAM / CTA final (.ctaf_media), la vidéo passait au-dessus de la carte de texte.
    // On la garde sous la carte : vidéo au niveau 0, carte de texte au niveau 2.
    if (img.closest && img.closest('.ctaf_media')) {
      s.zIndex = '0';
      var carte = img.closest('.ctaf_carte') || document;
      Array.prototype.forEach.call(carte.querySelectorAll('.ctaf_texte'), function (t) {
        if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
        t.style.zIndex = '2';
      });
    }

    var charge = false;
    function charger() {
      if (charge) return;
      charge = true;
      var v = choisir(boite);
      if (video.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably') {
        video.src = BASE_AV1 + v.av1;
        video.addEventListener('error', function secours(e) {
          e.stopImmediatePropagation();
          video.removeEventListener('error', secours, true);
          video.src = BASE + v.fichier; video.load(); jouer(video);
        }, true);
      } else video.src = BASE + v.fichier;
      video.load();
    }

    video.addEventListener('playing', function () { video.style.opacity = '1'; });
    video.addEventListener('error', function () {
      if (video.parentNode) video.parentNode.removeChild(video);
    });

    if (MOBILE && MOBILE.addEventListener) {
      MOBILE.addEventListener('change', function () { cadrer(video); });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entrees) {
        entrees.forEach(function (e) { if (e.isIntersecting) charger(); });
      }, { rootMargin: '800px 0px' }).observe(boite);

      new IntersectionObserver(function (entrees) {
        entrees.forEach(function (e) {
          if (e.isIntersecting) {
            charger();
            jouer(video);
          } else if (charge) {
            video.pause();
          }
        });
      }, { threshold: 0.05 }).observe(boite);
    } else {
      charger();
      jouer(video);
    }
  }

  function demarrer() {
    if (REDUIT && REDUIT.matches) return;
    var c = navigator.connection;
    if (c && c.saveData) return;
    // 254 : sur la boutique des kits, le bandeau final utilise la classe .ctaf_img
    var sel = '.final-cta_type-1-img' + (/^\/boutique\/kits-amenagement\/?$/.test(location.pathname) ? ', .ctaf_media .ctaf_img' : '');
    var imgs = document.querySelectorAll(sel);
    Array.prototype.forEach.call(imgs, brancher);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', demarrer);
  } else {
    demarrer();
  }
})();
