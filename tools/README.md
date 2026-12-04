# Outils de génération du site Brigade Fantôme

À lancer depuis la racine du dépôt.

## Moteur des simulateurs (après un nerf ou buff du jeu)
1. Remplacer les scripts du jeu dans `yuro3/` par les nouveaux fichiers publics du jeu (`scripts.<hash>.js`, `i18n.<hash>.js`).
2. Mettre leurs noms, dans l'ordre de chargement du jeu, dans `yuro3/FILES.txt`.
3. Changer `YV` (version du cache) dans `tools/build-engine3.py`.
4. `python3 tools/build-engine3.py` → régénère `engine3.js`.
5. `python3 tools/build-frame3.py` → régénère `frame3.js` (écran de combat).
6. Écran de combat (`battle-frame3.html`) : il charge la version du jeu EN DIRECT listée dans `yuro-live.json` (scripts `js` + styles `css`, relevés dans l'onglet du jeu : `document.querySelectorAll('script[src],link[rel=stylesheet]')`). Mettre ce fichier à jour à chaque mise à jour du jeu ; si le jeu ne répond pas, le cadre se rabat sur `yuro3/` (liste FILES de `battle-frame3.html`, à garder égale à `yuro3/FILES.txt`).
   Leçon du 04/12 : `yuro3/` mis à jour sans `battle-frame3.html` (scripts du 02/12 + styles du 02/12 dans le cadre) → écran décalé, compétences sans animation.

Pièces sources : `engine3-body.js`, `engine3-duel.js` (ranked), `frame-glue-v2.js` (écran).

## Modules Abysse (`mods3.js`, MODS_AB)
- `abysse/abmod2.js` : étude des modules par LR avec le moteur (`node tools/abysse/abmod2.js 0/2` puis `1/2` pour couper en deux moitiés). Il a besoin de `abysse/harness.js`.
- `abysse/abmod_all.json` : résultats fusionnés (53 LR au 03/12/2026, dont 7 à 0 %).
- `abysse/mkab.js` : réécrit MODS_AB dans `mods3.js` à la racine à partir de `abmod_all.json`.

Tout se teste d'abord dans l'aperçu (`apercu-364/`). Il faut copier les fichiers régénérés dans `apercu-364/` (ou générer dans une copie) avant toute publication.
