# 041 · Tests de palier et première visite

## Parcours livré

- Le bureau affiche une seule carte principale selon le test et les sessions du jour. La jauge plafonne à deux. La série et la jauge restent visibles dans l’en-tête. Le mode démo sans placement conserve sa mission.
- Le test d’entrée et le bureau utilisent la recommandation de `getDashboard()`. Les trois tampons ont chacun leur couleur.
- Le bureau et les liens directs vérifient les mêmes conditions de palier. Après un échec, changer de date seul ne suffit pas. Une mission ou une révision débloque le prochain essai.
- Les essais et les réponses s’ajoutent au placement, y compris en cas d’échec. La réussite fusionne les modules et relève le palier. L’échelle reprend l’animation existante, désactivée en mouvement réduit.
- La case de rappel mémorise la date du consentement dans `emile.rappel.v1` sur cet appareil. Elle est décochée le jour suivant. La décocher supprime la préférence. Aucun envoi.

## Fichiers

- `prototypes/atelier/` — `app.js`, `index.html`, `sous-main.css`, nouveau fichier partagé `paliers.js`.
- `prototypes/positionnement/` — `index.html`, `test.js`, `test.css`.

## Vérifications

Contrôles de syntaxe et `git diff --check` réussis. Scénarios Node avec moteurs réels, DOM et stockages simulés, scores injectés — quatre cartes, rappel et retrait, neuf défis d’entrée, échec puis blocage, reprise après session, réussite à 3/4, historique sans doublon sur les 17 premières réponses, saut de trois, plafond 11, refus de Référent, changement de date avec et sans activité.

Chromium bloqué par le bac à sable, demande d’autorisation échouée. Restent à vérifier dans le navigateur le rendu à 390 × 844, les interactions tactiles et clavier, les annonces et le retour depuis une mission. Quand il reste moins de quatre défis inédits, le moteur fourni réutilise sa banque complète.
