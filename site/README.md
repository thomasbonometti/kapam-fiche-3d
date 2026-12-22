# Script unique du site Kapam (KapamSite)

Webflow limite le nombre de scripts appliqués au site. Le 15/12/2026, les 15 scripts de site (Site settings > Custom code, scripts enregistrés) ont été fusionnés dans un seul fichier, `kapam-site.js`, enregistré dans Webflow sous le nom **KapamSite** et appliqué en **en-tête** du site.

## Ce qu'il y a dedans

- `modules/h*.js` : l'ancienne partie en-tête (styles posés avant l'affichage, vidéos bloquées avant leur chargement). Lancée tout de suite.
- `modules/f*.js` : l'ancienne partie pied de page. Lancée quand la page est lue en entier (`document.readyState` passe à « interactive »), donc après jQuery, webflow.js et le code du pied de page du site, et avant les modules différés (`site.js` de Nathan) : la même place qu'avant.
- `modules/_archive/` : modules retirés du script, gardés pour revenir en arrière (non construits). Le 16/12/2026, KapamEspacements y est passé, et le CSS de KapamMobileRythme, KapamMobileRetours et KapamMobilePagination est passé dans l'embed Global Styles de Webflow (plan d'harmonisation UI, lot 4) : ces modules ne gardent que leur comportement (écart des carrousels, séparateur de la réassurance, pagination).
- Chaque module tourne dans un `try/catch` : une erreur dans l'un n'arrête pas les autres. L'état est lisible dans la console : `window.__kapamSite` (version, modules lancés, erreurs).
- Chaque fichier de module garde en tête le nom, la version et l'adresse de l'ancien script.

## Modifier un script du site

Ne pas ajouter un nouveau script de site dans Webflow, et ne pas réappliquer un ancien script (KapamPrix, KapamMobilePagination…) : son code tournerait deux fois.

1. Modifier ou ajouter le module dans `site/modules/` (`h` pour l'en-tête, `f` pour le pied de page ; le numéro donne l'ordre).
2. `python3 site/build.py X.Y.Z` (nouvelle version), qui régénère `kapam-site.js` et affiche l'empreinte SRI.
3. Commit et push sur `main`.
4. Dans Webflow (MCP, `data_scripts_tool`) : `register_hosted_script` avec `display_name: KapamSite`, la nouvelle `version`, l'adresse jsDelivr épinglée sur le commit (`https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@<commit>/site/kapam-site.js`) et l'empreinte SRI ; Webflow garde les versions précédentes sous le même id `kapamsite`. Puis `add_site_script` avec `script_id: kapamsite`, `location: header` et la nouvelle version (remplace l'ancienne version appliquée).
5. Publier le staging avec l'accord de Thomas, puis vérifier `window.__kapamSite.version` et `window.__kapamSite.erreurs` sur la page.

Les anciens scripts restent enregistrés dans Webflow (non appliqués) : on peut revenir en arrière en les réappliquant et en retirant KapamSite.

## Animations (module h06)

- `modules/h06_kapamanimations.js` (KapamAnimations) est la source des animations du site depuis le 16/12/2026. Ne plus modifier `animations/kapam-animations.js` sur la branche `animations-lot-1` : c'est l'ancienne version de test (favori « Lot 2 »).
- Le module se protège d'un double lancement (`window.KapamAnim`) : si le favori est encore lancé sur une page, il ne fait rien.
- Vérifier après publication : `window.KapamAnim.version` en plus de `window.__kapamSite`.

## Galeries glissées à la souris (module f14)

- `modules/f14_kapamglisser.js` (KapamGlisser, 16/12/2026) : le rail photos des fiches réalisation (`.rea-v2_rail-wr`) et les cartes « Autres réalisations » en carrousel (`.rea-v2_autres-liste`, sous 768 px) se font glisser à la souris, avec un peu d'élan puis un calage sur la photo la plus proche. Au doigt et au pavé tactile, le défilement natif reste. Indépendant des animations : il marche aussi avec « réduire les animations » ou `?anim=0`.
- Pour l'étendre à une autre galerie qui défile en `overflow-x`, ajouter son sélecteur à `SEL`.

## Parcours de devis (module f12), landings SEO (module f15) et fiches kit (module f16)

- `modules/f12_kapamvoletdevis.js` (KapamVoletDevis 1.4.0, 16/12/2026) : volet « Demander un devis » (libellés visibles, erreurs en français, formule et véhicule repris de la page ou de Mon devis, bloc « Votre sélection », confirmation avec le message de la formule tiré du CMS Formules via `window.kapamDevis.formules`), « · » dans le nom des lignes de Mon devis, boutons du premier ajout. S'appuie sur `window.kapamMonDevis` et `window.kapamDevisDrawer` (site.js de Nathan et code libre du pied de page) sans les modifier.
- `modules/f15_kapamlandings.js` (KapamLandings 1.0.0, 16/12/2026) : sur /kit-amenagement-trafic, -fourgon et -van seulement. Module de compatibilité au-dessus des cartes (ancre `#compatibilite-kit`, données de /compatibilite), lien et nom des cartes de kits, « 48 h », icône ArrowUpRight sur les sorties vers le configurateur.
- `modules/f16_kapamfichekit.js` (KapamFicheKit 1.0.1, 16/12/2026, variante B validée par Thomas à 15 h 22) : sur /config-kits/<kit> seulement. Ligne de compatibilité sous la description (véhicule connu : « Compatible avec votre … · Changer » ou « Ce kit n'existe pas pour votre … · Changer » ; sinon le lien du volet, renommé « Voir les véhicules compatibles »), choix du véhicule en version fine juste avant « Ajouter à mon devis » (ancre `#votre-vehicule`, données de /compatibilite), encart atelier compact, bouton pleine largeur, ligne « Ajouté avec », icône ArrowUpRight sur « Configurer mon kit ». Clés de session : `kapam.compat.vehicule` (nom court, partagé avec les landings et le volet), `kapam.compat.choix` (marque, modèle, années), `kapam.fiche.vehicules` (véhicule par kit, lu par KapamVoletDevis pour Mon devis, le menu Véhicule et le récapitulatif).
- L'ancien questionnaire de devis (`.devis_overlay`, composant FOOTER) n'est pas archivé : il contient `[data-devis-donnees]`, d'où viennent la liste du menu Véhicule et les messages de confirmation. À sortir de là avant de l'archiver.

## Hors de ce fichier

- Les scripts de page (boutique, offres, formules, réalisations, accueil) restent appliqués page par page.
- Le code libre d'en-tête et de pied de page du site (Site settings > Custom code) n'est pas touché, ni `site.js` de Nathan.
- Les vidéos de la CTA finale restent lues sur le commit `0b844ec` (`cta/`), écrit en dur dans `modules/f02_kapamctavideo.js`.

## Carrousels bord à bord sur mobile (version 1.14.4, 22/12)

`h09_kapambordabord.js` : sous 768 px, les carrousels et rails glissent jusqu'aux bords de l'écran (retour de Thomas sur iPhone).

## Recette du 21/12/2026, suite (versions 1.14.1 et 1.14.2, 22/12)

`f20_kapamcorrections.js` : liens des cartes réalisation lus dans `data-rea-slug` (KAP-080, 081), vrai champ de recherche en 404 (073),
placeholders « Example Text » retirés et message de succès non répété (103), espaces insécables (052, 053).

## Recette du 21/12/2026 (version 1.14.0, 22/12)

- `modules/h08_kapamrecette.js` : styles que le Designer ne sait pas faire (largeurs de 992 à 1 199 px, menus au toucher, focus clavier, sauts de page au chargement).
- `modules/f19_kapamacces.js` : clavier et lecteurs d'écran (menus, recherche, burger, FAQ, accordéons), focus rendu à la fermeture des volets, libellés et saisie automatique des champs, logos défilants dans Safari.
- `modules/h02` : la vidéo du méga-menu ne se charge qu'à la première approche de son menu.
- Vidéos AV1 dans `hero/` et `cta/`, avec repli H.264.
