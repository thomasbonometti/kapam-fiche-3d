/*
 * Kapam · vidéo du hero de l'accueil en haute définition
 *
 * Webflow réencode toute vidéo de fond en 1280 × 716 à bas débit. Ce script
 * remplace la source de la vidéo de fond `.home_hero_video` par une version
 * servie par jsDelivr depuis ce dossier, choisie selon la taille réelle du hero
 * à l'écran (720p, 1080p ou 1440p).
 *
 * La vidéo de Webflow reste en secours : si le fichier HD ne se charge pas,
 * ses sources d'origine sont remises en place. Mettre à jour la vidéo dans le
 * Designer Webflow reste donc possible, elle reprend la main si ce script est
 * retiré de la page.
 *
 * Les fichiers sont lus dans le même dossier que ce script : en épinglant le
 * script sur un commit, les vidéos le sont aussi.
 */
(function () {
  'use strict';

  var SCRIPT = document.currentScript;
  var BASE = SCRIPT && SCRIPT.src
    ? SCRIPT.src.replace(/[^\/]*$/, '')
    : 'https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@main/hero/';

  // Rapport largeur / hauteur des vidéos (3856 × 2144 à la source, version du 15/12/2026).
  var RATIO = 3856 / 2144;

  // Largeur de chaque version, de la plus légère à la plus lourde.
  var VERSIONS = [
    { largeur: 1280, fichier: 'kapam-hero-accueil-720.mp4', av1: 'kapam-hero-accueil-720-av1.mp4' },
    { largeur: 1920, fichier: 'kapam-hero-accueil-1080.mp4', av1: 'kapam-hero-accueil-1080-av1.mp4' },
    { largeur: 2560, fichier: 'kapam-hero-accueil-1440.mp4', av1: 'kapam-hero-accueil-1440-av1.mp4' }
  ];

  function jouer(video) {
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  function choisir(boite) {
    var r = boite.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    // La vidéo couvre la boîte (object-fit: cover) : sa largeur affichée est
    // la plus grande des deux contraintes, largeur ou hauteur.
    var besoin = Math.max(r.width, r.height * RATIO) * dpr;
    for (var i = 0; i < VERSIONS.length; i++) {
      if (VERSIONS[i].largeur >= besoin * 0.9) return VERSIONS[i];
    }
    return VERSIONS[VERSIONS.length - 1];
  }

  function brancher() {
    var boite = document.querySelector('.home_hero_video');
    if (!boite || boite.getAttribute('data-hero-hd')) return;
    var video = boite.querySelector('video');
    if (!video) return;

    // KAP-111 (22/12) : « Réduire les animations » ou économiseur de données : l'image fixe suffit, aucune vidéo téléchargée.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData)) {
      video.removeAttribute('autoplay');
      video.preload = 'none';
      Array.prototype.forEach.call(video.querySelectorAll('source'), function (s) { s.removeAttribute('src'); });
      boite.setAttribute('data-hero-hd', 'fixe');
      return;
    }

    var version = choisir(boite);
    // KAP-020 (22/12) : version AV1, 2,5 fois plus légère à qualité égale ; H.264 pour les autres navigateurs.
    var av1 = video.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably';
    var sources = Array.prototype.slice.call(video.querySelectorAll('source'));
    var origine = sources.map(function (s) { return s.cloneNode(); });
    var secoursFait = false;

    function secours() {
      if (secoursFait) return;
      if (av1) { av1 = false; video.src = BASE + version.fichier; video.load(); jouer(video); return; }
      secoursFait = true;
      video.removeEventListener('error', secours);
      video.removeAttribute('src');
      origine.forEach(function (s) { video.appendChild(s); });
      boite.setAttribute('data-hero-hd', 'secours');
      video.load();
      jouer(video);
    }

    sources.forEach(function (s) { s.parentNode.removeChild(s); });
    video.addEventListener('error', secours);
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.src = BASE + (av1 ? version.av1 : version.fichier);
    boite.setAttribute('data-hero-hd', av1 ? version.av1 : version.fichier);
    video.load();
    jouer(video);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', brancher);
  } else {
    brancher();
  }
})();
