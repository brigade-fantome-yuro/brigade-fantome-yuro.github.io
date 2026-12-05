# Outils de génération du site Brigade Fantôme

À lancer depuis la racine du dépôt.

## Mise à jour du jeu (procédure unique, outil `tools/maj-jeu/`)
Une seule liste fait foi pour tout le site : `apercu-364/yuro-live.json` (`v` = version, `js` = scripts, `css` = styles). L'écran de combat, `engine3.js`, `frame3.js` et les simulateurs la lisent tous.
1. Dans l'onglet du jeu, coller `tools/maj-jeu/releve-jeu.js` dans la console → télécharge `yuro-jeu-AAAAMMJJ-HHMM.txt` (tous les scripts + MANIFEST).
2. `python3 tools/maj-jeu/maj-jeu.py <fichier.txt>` (option `--site apercu-364`) : copie dans `yuro3/`, écrit `yuro-live.json`, `FILES.txt` et la liste de `battle-frame3.html`, reconstruit engine3/frame3, régénère les stats des cartes (`gen-cards3.js --write`), compare le château avec kakashi.js et l'Edge Function, vérifie les images et sons, puis compare l'ancien et le nouveau moteur (Abysse + duels). Rapport : `tools/maj-jeu/RAPPORT.md`.
3. Ouvrir `apercu-364/test-moteur.html` et cliquer « Lancer » : chaque LR/Transcendant joue sa compétence avec le vrai bouton du jeu ; tout doit être OK (« à regarder » = pas d'effet visuel détecté, à vérifier à l'œil).
4. Si kakashi Edge Function diffère : la mettre à jour (accord de Nicolas).
5. Monter la version de l'aperçu, commit, push ; publier en ligne seulement après « go publie ».
Leçon du 04/12 : `yuro3/` mis à jour sans l'écran de combat (scripts et styles du 02/12 restés dans le cadre) → écran décalé, compétences sans animation. D'où la liste unique.

Pièces sources : `engine3-body.js`, `engine3-duel.js` (ranked), `frame-glue-v2.js` (écran).

## Modules Abysse (`mods3.js`, MODS_AB)
- `abysse/abmod2.js` : étude des modules par LR avec le moteur (`node tools/abysse/abmod2.js 0/2` puis `1/2` pour couper en deux moitiés). Il a besoin de `abysse/harness.js`.
- `abysse/abmod_all.json` : résultats fusionnés (53 LR au 03/12/2026, dont 7 à 0 %).
- `abysse/mkab.js` : réécrit MODS_AB dans `mods3.js` à la racine à partir de `abmod_all.json`.

Tout se teste d'abord dans l'aperçu (`apercu-364/`). Il faut copier les fichiers régénérés dans `apercu-364/` (ou générer dans une copie) avant toute publication.
