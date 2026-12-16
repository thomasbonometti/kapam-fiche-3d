# Kapam · vue 3D des fiches kit

Vue 3D légère en première image des fiches kit du site Kapam (Travel, Mado, Madel, Combi) : le visiteur choisit la finition (Soft, Triply, Best), le stratifié (Best) et le tissu de la literie, et la 3D suit. Sous la 3D, les rendus du kit (champ CMS « Vues 3D ») en vignettes.

Servi par jsDelivr, épinglé sur un commit :

```html
<script src="https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@<commit>/fiche-kit-3d.min.js" defer></script>
```

Le script est enregistré dans Webflow (script hébergé, avec son empreinte SRI) et appliqué au seul gabarit « Config · Kits Template ».

## Fichiers

- `fiche-kit-3d.js` (et `.min.js`) : branchement sur la fiche Webflow. Depuis le 15/12/2026 (remises du CMS), la fiche charge `fiche-kit-3d.js` ; `.min.js` n'est pas régénéré. Il monte la 3D dans `[data-champ="visuel"]`, fait les vignettes dans `[data-champ="vignettes"]` à partir de la liste CMS `[data-k3f="vues"]`, remplace les boutons radio du formulaire par les sélecteurs, et calcule le prix depuis la grille CMS de la page (`[data-item="grille"]`), remises comprises : `data-remise` et `data-fin-remise` de la ligne, `data-remise-finition` et `data-fin-remise-finition` de sa finition ; la plus forte s'applique, l'ancien prix est barré.
- `vue3d-fiche.js` (et `.min.js`) : moteur 3D, copie « fiche » du moteur du configurateur v11 (prototype de Thomas, 07/12/2026).
- `vendor.min.js` : three.js 0.186.1 (GLTFLoader, MeshoptDecoder, post-traitement).
- `modeles/` : modèles .glb (compression meshopt) et leur contrat .json ; L1 pour Travel, Mado, Madel ; T3 pour Combi ; variantes `_triply`.
- `tex/`, `decors/`, `nuanciers.json`, `options.json`, `img/finitions/` : matières, décors du stratifié et des tissus, options, vignettes des finitions.

## Pour le développeur du site

- Les choix du visiteur sont dans le formulaire « Ajouter à mon devis » (champs cachés `Finition`, `Tissu`, `Stratifie`), dans `window.kapamFiche.choix()`, et diffusés par l'évènement `kapam:fiche-choix` (detail : kit, finition, tissu, stratifie, prix).
- Les boutons radio d'origine du formulaire sont masqués (classe `k3f-masque`), pas supprimés.
- Le moteur expose `window.kapamFiche3d` (et non `window.kapam3d`, réservé au configurateur).
- Tout le style est préfixé `k3f-`.

## Vidéo du hero de l'accueil (`hero/`)

Webflow réencode toute vidéo de fond en 1280 × 716 à bas débit. `hero/hero-video.js` remplace la source de la vidéo de fond `.home_hero_video` de l'accueil par une version servie ici, choisie selon la taille du hero à l'écran : `kapam-hero-accueil-720.mp4`, `-1080.mp4` ou `-1440.mp4` (H.264, sans son, boucle de 10 s). La vidéo de Webflow reste en secours si le fichier ne se charge pas.

Le script lit les vidéos dans son propre dossier : il suffit d'épingler le script sur un commit. Pour changer de vidéo, remplacer les fichiers en gardant leurs noms, pousser, puis mettre à jour le commit du script enregistré dans Webflow (page d'accueil).

## Fiches réalisation (`realisations/`, `modeles/rea/`)

La fiche réalisation (gabarit « Réalisations Template ») monte la même vue 3D dans son bloc kit, avec la configuration du client :

- `realisations/fiche-realisation.js` : source du code embarqué dans le gabarit (rail photos, autres réalisations, bloc kit, 3D). Le commit épinglé y est noté `__COMMIT__` ; la version embarquée dans Webflow porte le vrai commit.
- `realisations/config-3d.json` : une entrée par fiche (clé : slug) : modèle complet, finition, stratifié des caissons (`stratifie`), des façades (`stratifie2`, mobilier bicolore), tissu et options (libellés du catalogue `options.json`). Déduit des photos clients le 15/12/2026, à faire valider par Willy.
- `modeles/rea/` : modèles complets du configurateur v11 (avec les nœuds d'options) et `pieces.json` complet ; le moteur les charge sous l'identifiant `rea/<modèle>`, avec les options ajoutées le 25/11 (`KAPAM_FICHE.ajouts`).

## Animations du site (`animations/`, branche `animations-lot-1`)

`animations/kapam-animations.js` : animations du site, idées 1 à 21, 30 à 36, 38 à 45, 47 et 48 de la liste du 15/12/2026 (l'idée 18 reste au script de site KapamCartesChiffres). En test, pas encore enregistré dans Webflow.

- Socle : une courbe et trois durées (150 / 300 / 800 ms), « réduire les animations » respecté, chaque entrée au scroll ne joue qu'une fois.
- En-tête : en-tête qui se rétracte et bandeau qui se replie (768 px et plus), méga-menus (délai de fermeture, colonnes en cascade), lien actif souligné, bascule « Mon devis » et compteur, menu mobile en cascade, panneau de recherche.
- Héros : titre de l'accueil ligne par ligne, sortie du hero au scroll (992 px et plus), logos qui défilent (768 px et plus), zoom lent des photos de hero, ancres d'Offres et section repérée.
- Au scroll : titres ligne par ligne (SplitText), cartes en cascade, images révélées par un masque, citation ligne par ligne, étapes dont le trait se remplit, icônes des engagements qui se tracent.
- Accordéons : FAQ « + » en « × », question cliquée gardée en place, image des accordéons, trait des onglets.
- « Mon devis » : volet qui glisse, bouton « ✓ Ajouté à votre devis », toast avec barre de 3 s, ligne ajoutée et sous-total qui roule, retrait avec « Annuler » (5 s), montage en atelier, envoi (chargement puis coche), modale du premier ajout.
- Fiche kit : quart de tour de la 3D à l'arrivée, fondu de la 3D entre finitions et prix qui roule, coloris et nom du tissu.
- Morphing (prototype du 16/12) : le bouton cliqué grandit jusqu'au volet de demande de devis ou de « Mon devis », puis le contenu arrive en cascade ; à la fermeture, le volet revient vers le bouton. Le menu mobile grandit depuis le burger et ses liens montent dans leur masque. Sans bouton de départ visible : glissement habituel.
- Configurateur : glissement entre étapes, total qui roule. Aucun code de Nathan n'est modifié : le script écoute les changements.
- Ne cache jamais ce qui est déjà à l'écran au chargement, ni un élément non affiché ; `data-anim="off"` exclut un élément. `?anim=0` coupe tout pour la session (`?anim=1` le remet) ; rien ne tourne quand le navigateur est piloté (captures d'audit). `KapamAnim.revealAll()` montre tout d'un coup.

Pour la mise en ligne : cocher SplitText dans les réglages GSAP du site Webflow, puis enregistrer le script épinglé sur un commit **en tête de page (head)**, sur tout le site : l'intro du hero ne clignote pas, et les écoutes de « Mon devis » passent avant celles de `site.js`. Publier, puis revérifier en 390 et 1 440 px.
