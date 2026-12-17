# 066 · Document

La feuille « Quatre extraits pour comparer deux options » utilise le mode guidé de missionV2 et conserve le tampon « Pages à l’appui ». Un seul arbitrage reste ouvert pour la réunion de 14 h, garder la tournée actuelle ou prolonger l’essai du second passage. Le destinataire affiché est « la direction », conformément à la synthèse.

Les quatre extraits se déplient sur place. Le passage du résumé à la comparaison conserve les références et range le résumé sous « Voir le résumé ». Les renvois ouvrent les extraits dans la production. Le joueur vérifie les 8 retards et peut corriger la portée de sa conclusion sans refaire la note.

## Interface et contrôle

- Document charge parcours.js, mission-v2.js, note-guidee.js puis synthese.js. La configuration appelle missionV2 avec guide(zone, parcours).
- Seule nouvelle interface globale, NoteGuidee.monter(zone, parcours, {sources, plans, conclusions, deposable}). Le prédicat interne deposable(note, pageVerifiee, paragraphe) compare le texte et la structure DOM des trois paragraphes à ceux reconstruits depuis la comparaison et la conclusion limitée au secteur testé. Les cibles des références font partie de cette comparaison.
- Le contrôle intervient avant affichage du dépôt, lors des mutations et au clic. Le résumé et la généralisation restent des étapes intermédiaires. Seul le dépôt valide appelle parcours.constater. Le cas facultatif affiche l’extrait choisi et son explication via parcours.essai. Tout reste local.

## Vérifications et limites

node --check réussi sur les deux scripts. Tests Node en mémoire avec DOM et moteur simulés, parcours.js et mission-v2.js réels. Réussite directe, reprise du résumé, correction de « partout », refus d’un texte altéré avant insertion et d’une référence altérée juste avant dépôt, puis contrôle du cas budget sur les parcours réussis.

Chromium bloqué dans le bac à sable et demande d’autorisation échouée. Rendu à 320 et 390 px et sur ordinateur, clavier, annonces vocales et retrait automatique du bouton par MutationObserver restent à vérifier en navigateur. Aucun commit.
