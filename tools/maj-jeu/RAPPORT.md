# Mise à jour du jeu — 06/12/2026 06:59
Relevé du jeu : 2026-12-06T05:59:10.578Z · 12 scripts, 6 styles
Scripts changés : 12 / 12 · styles changés : 5 / 6
Version du site : 3559dab73c → a730a43222 (yuro-live.json, yuro3/, écran de combat)
Moteur (engine3.js) et écran de combat (frame3.js) régénérés.

## Cartes (cards3.js)
- **Nouvelles cartes** : Sasuke ( Taka ) ; Sasuke ( MS ) ; Weather Report
- **Stats modifiées (nerf / buff)** : Ichigo ( Mugetsu ) : PV 800→960, ATQ 200→210, VIT 126→122, CRIT 18→18 ; Broly : PV 950→1000, ATQ 215→225, VIT 115→117, CRIT 20→20
- **Rôles modifiés** : Muzan Kibutsuji : healer → stunner
- Kakashi : mettre à jour content « cards » avec ces valeurs (id, PV, ATQ) : `(68,975,210),(105,1399,170),(117,1100,190),(122,1129,165),(128,1500,150),(156,1200,130),(175,1107,196),(183,1100,146),(190,1250,165),(222,1200,180),(230,1076,150),(247,950,206),(256,1080,215),(290,1000,175),(308,1050,170),(320,900,208),(329,1150,150),(340,1094,180),(363,1054,192),(369,950,210),(385,…`

## Château (gardiens)
Site (kakashi.js) : identique au jeu.
Kakashi (Edge Function) : identique au jeu.

## Fichiers du jeu (sons, effets)
239 fichiers cités par le jeu ; à copier sur le site : 11 → assets/makima-chaines.mp3, assets/makima-jynx.mp3, assets/pk/ainz-brisure.mp3, assets/pk/img/sasuke/eye.webp, assets/pk/img/sasuke/susanoo.webp, assets/pk/sasuke-amaterasu.mp3, assets/pk/sasuke-susanoo.mp3, assets/pk/weather-controle.mp3, assets/pk/weather/blizzard.mp3, assets/pk/weather/pluie.mp3, assets/pk/weather/tonnerre.mp3

## Contrôles du moteur (ancienne version → nouvelle)
- Abysse (Hashirama / Rimuru / Lelouch, 40 combats) : 30/40 → 31/40 ; erreurs 0
- Duels ranked (60 duels, IA du jeu des deux côtés) : équipe 1 gagne 35 → 28 ; 30 coups en moyenne ; erreurs 0
Résultat : OK

## À faire ensuite
1. Ouvrir apercu-364/test-moteur.html dans le navigateur : 56 compétences dans l’écran de combat (cinématique, aucune erreur).
2. Monter la version de l’aperçu (index.html + version.txt), pousser, vérifier, puis rapport à Nicolas.
3. Publication en ligne seulement sur « go publie ».
