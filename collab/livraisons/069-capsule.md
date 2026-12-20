# 069 · Capsule

Charger `prototypes/missions/kit/capsule.css` après la palette et `prototypes/missions/kit/capsule.js` en script classique.

## Interface

`window.Capsule.monter(zone, { plans, fin, passer })` ajoute un lecteur arrêté sur le premier plan dans l’élément DOM fourni. Le titre appartient à la feuille. Chaque plan de `AtelierVerifier.plans` fournit `{ duree, lignes, sousTitre, motif }`, en secondes. Les motifs sont bilan, registre, calcul, jalons, citation, correction, action et questions. Un autre motif imprime les lignes successivement.

- `fin()` signale la dernière image à chaque lecture complète. Le lecteur reste affiché.
- `passer()` est appelé après arrêt sur « Passer au dossier » ou « Lire le dossier ». La feuille gère le changement de phase et le focus sur la première pièce.
- Le lecteur renvoyé expose `pause()`, `relire()` (retour à zéro et lecture) et `detruire()` (arrêt, retrait des écouteurs globaux et du lecteur). Pour « Revoir la capsule », remonter le lecteur sans modifier les réponses.

Une horloge pilote les coupes, le compteur et les tracés locaux. Le mouvement réduit montre les plans achevés. Ouvrir la transcription ou masquer la page suspend la lecture jusqu’à une reprise explicite.

## Vérifications

`node --check prototypes/missions/kit/capsule.js` réussi. Essai Node avec DOM minimal et horloge simulée réussi dans les deux modes de mouvement sur les huit plans du contenu. Vérifications du passage immédiat, du tracé à 5,5 s, de la pause, de la reprise, de la transcription, de la relecture, de la visibilité, de la fin à 90 s et de la destruction.

Chromium bloqué au démarrage par le bac à sable. La demande d’autorisation a échoué. Les dimensions à 320 et 390 px, le zoom, le rendu visuel et le focus dans la feuille restent à vérifier en navigateur.
