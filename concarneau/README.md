# Qui a rouvert la porte ? — coque Android (Capacitor)

Jeu de piste, Ville-Close de Concarneau, janvier 1576. Indépendant de La Dernière Pêche.

## Générer l'appli sur le PC
1. Installer Node 24 ou plus et Android Studio (il fournit le SDK et Java 21).
2. Dans ce dossier : `npm install`
3. `npm run android` : prépare le jeu et ouvre Android Studio.
4. Brancher le téléphone (débogage USB activé), bouton ▶.
   Ou menu Build > Generate APKs pour obtenir un fichier APK.

## Mettre à jour le jeu
Remplacer `jeu/index.html` par la nouvelle version du chat, puis `npm run android`.
Ne jamais modifier `www/` (généré).
**Toute l'histoire est dans `src/recit.js`** : scènes du guetteur, énigmes, indices, enchaînement des écrans.
Les petites retouches du code du jeu sont dans `src/textes.js`, appliquées par-dessus. Si une phrase a changé
dans le chat, la préparation affiche la correction à revoir.

## Photos, voix, GPS

- `photos/` : photos livrées avec le jeu, sinon une vue dessinée (`src/dessins.js`, avec les portraits).
- `voix/` : voix enregistrée du guetteur, sinon celle du téléphone. `npm run voix` réécrit la fiche `voix/A-LIRE.md`.
- `src/points.json` : points GPS, `{"0":[lat,lon]}` (0 = lieu 1). Relevés sur place dans l'écran Photos, « Repérage GPS ».
  Sans point, le jeu ne parle pas de GPS. Facultatif pour le joueur, la position reste sur son téléphone.

## Ce que fait la coque (`src/natif.js`)
- Sauvegarde hors ligne : doublée dans le stockage natif, restaurée si le WebView la perd.
- Voix du téléphone pour « Écouter ».
- Bouton Retour : ferme la fenêtre, puis carte, puis sortie.
- Effets (`src/effets.js`, `src/effets.css`) : lanterne, transitions, éclats de clef, vibrations.
  Coupés par « Aucune animation » dans Confort (les vibrations restent).
- Sons (`src/sons.js`) : vrais enregistrements à déposer dans `sons/`, voir `sons/LISEZMOI.md`.
  Bouton « Sons » dans Confort.
- Défis « lettres mêlées » (`src/mots.js`) : cadran solaire, porte au Vin, cale du Passage.
  Serrure à crocheter (`src/serrure.js`) : retour à la porte.
  Listes de mots à changer en haut du fichier, 20 lettres au total par liste, sans accents.
- Jeux de l'enquête : rue à la lanterne (`src/rue.js`), garde de nuit, clefs au bras du chef (`src/bras.js`).
- Cartes de suspects : `carteSuspect` dans `src/dessins.js` (visage, objet, lanterne éteinte si écarté). L'objet ne doit pas trahir le coupable.
- Règle : dans `src/recit.js`, `y` dit pourquoi on joue, `f` ce qu'on apprend, et `QUESTIONS` range l'indice sous une des trois questions de l'enquête.
  Un jeu en plus (lieux 2, 5, 7, 8) offre un indice gratuit.
- Réserve d'histoire sourcée, accès et travaux à vérifier : `docs/histoire.md`. À regarder sur place : champ `v` de `src/recit.js`.
- « Prendre la photo » ouvre l'appareil, « Mettre ma photo » la galerie. Aucune permission photo.

`npm test` : 10 contrôles dans Chromium (Playwright requis), pont natif simulé.
Puis une partie entière jouée avec les bonnes réponses, en Enquête et en Promenade.

## Avant publication
- Signature : `android/app/essai.keystore` ne sert qu'aux versions d'essai. Créer une clef secrète
  pour la version vendue, et la garder hors du dépôt.
- `appId` `fr.quiarouvertlaporte.jeu` : provisoire, définitif une fois publié. Il figure dans
  `capacitor.config.json` et dans `android/` (build.gradle, strings.xml, dossier de MainActivity).
- Icône : `icone/icone.svg` (symbole Kertizi). Après un changement, `node scripts/icone.js` refait toutes les tailles.
- Paiement : le bouton 5,99 € ouvre encore la suite gratuitement.
- Les photos des joueurs restent dans l'appli : désinstaller les efface.
- Diplôme : l'appui long pour l'enregistrer ne marche pas dans l'appli, capture d'écran seulement.
- Écran « Tes photos » : outil de construction, à retirer.

## Le grand dessin de la nuit

`src/nuit.js` dessine la ville le 22 janvier 1576 (SVG, aucune image à charger). Chaque lieu réussi en éclaire un coin. On y touche 19 personnages et détails. Une ombre s'y promène six fois ; son nom n'apparaît qu'après la bonne accusation, et le joueur refait alors son chemin de la chambre à la porte.

- Ajouter un détail : une ligne dans `GENS`. Changer le chemin : `CHEMIN`. Zones éclairées : `ZONES`.
- Ni le vrai plan, ni les vraies maisons. Les répliques de cet écran ne sont pas dans la liste des textes à enregistrer.
- Test : `node tests/nuit.js [dossier de captures]`.
