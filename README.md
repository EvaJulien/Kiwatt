# Kiwatt

La collection de cartes magiques Kiwatt : 4 équipes, 4 chefs et leurs créatures.

- **Collection** : toutes les cartes, filtrables par équipe. Touche une carte pour l'agrandir (flèches ou glisser pour passer à la suivante).
- **Tirage** : choisis 1, 2 ou 3 cartes, tire-les au hasard et retourne-les une à une.

L'app s'installe sur téléphone (« Ajouter à l'écran d'accueil ») et fonctionne hors ligne.

## Publier sur GitHub Pages

1. Sur github.com, crée un nouveau dépôt public nommé `kiwatt`.
2. Clique sur **uploading an existing file** et glisse **tout le contenu** de ce dossier (index.html, manifest.webmanifest, sw.js, .nojekyll, README.md et les dossiers `cartes` et `icons`). Valide avec **Commit changes**.
3. Va dans **Settings → Pages**, choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Au bout d'une minute, l'app est en ligne sur `https://TON-PSEUDO.github.io/kiwatt/`.

## Ajouter une carte

1. Mets l'image dans `cartes/` au format `.webp` (640 × 979 px), par exemple `ocelune.webp`.
2. Dans `index.html`, ajoute une ligne dans la liste `CARDS` :
   `{file:'ocelune', name:'Ocelune', team:'emeraude'},`
   (équipes : `emeraude`, `abysses`, `ecarlate`, `crypte`)
3. Dans `sw.js`, ajoute `"./cartes/ocelune.webp",` à la liste et passe `kiwatt-v1` à `kiwatt-v2`.
