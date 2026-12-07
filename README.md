# Kapam · vue 3D des fiches kit

Vue 3D légère en première image des fiches kit du site Kapam (Travel, Mado, Madel, Combi) : le visiteur choisit la finition (Soft, Triply, Best), le stratifié (Best) et le tissu de la literie, et la 3D suit. Sous la 3D, les rendus du kit (champ CMS « Vues 3D ») en vignettes.

Servi par jsDelivr, épinglé sur un commit :

```html
<script src="https://cdn.jsdelivr.net/gh/thomasbonometti/kapam-fiche-3d@<commit>/fiche-kit-3d.min.js" defer></script>
```

Le script est enregistré dans Webflow (script hébergé, avec son empreinte SRI) et appliqué au seul gabarit « Config · Kits Template ».

## Fichiers

- `fiche-kit-3d.js` (et `.min.js`) : branchement sur la fiche Webflow. Il monte la 3D dans `[data-champ="visuel"]`, fait les vignettes dans `[data-champ="vignettes"]` à partir de la liste CMS `[data-k3f="vues"]`, remplace les boutons radio du formulaire par les sélecteurs, et calcule le prix depuis la grille CMS de la page (`[data-item="grille"]`).
- `vue3d-fiche.js` (et `.min.js`) : moteur 3D, copie « fiche » du moteur du configurateur v11 (prototype de Thomas, 07/12/2026).
- `vendor.min.js` : three.js 0.186.1 (GLTFLoader, MeshoptDecoder, post-traitement).
- `modeles/` : modèles .glb (compression meshopt) et leur contrat .json ; L1 pour Travel, Mado, Madel ; T3 pour Combi ; variantes `_triply`.
- `tex/`, `decors/`, `nuanciers.json`, `options.json`, `img/finitions/` : matières, décors du stratifié et des tissus, options, vignettes des finitions.

## Pour le développeur du site

- Les choix du visiteur sont dans le formulaire « Ajouter à mon devis » (champs cachés `Finition`, `Tissu`, `Stratifie`), dans `window.kapamFiche.choix()`, et diffusés par l'évènement `kapam:fiche-choix` (detail : kit, finition, tissu, stratifie, bicolore, prix).
- v1.1.0 (07/12/2026) : en Best, « Mobilier bicolore » (+249 €, prix L1 du configurateur) ouvre un deuxième stratifié. `choix().bicolore` vaut `null` ou `{ supplement, stratifie2 }` ; le champ `Stratifie` contient alors les deux décors, suivis de « mobilier bicolore ».
- Les boutons radio d'origine du formulaire sont masqués (classe `k3f-masque`), pas supprimés.
- Le moteur expose `window.kapamFiche3d` (et non `window.kapam3d`, réservé au configurateur).
- Tout le style est préfixé `k3f-`.
