# 066 · Courrier commun, Messagerie et Fiche

Les deux pages utilisent Parcours.creer, le tampon de m-reformule et la feuille de style fiche.css avant parcours.css. La note interne fournit l’heure au brouillon. Deux intentions produisent deux questions distinctes. Les choix radio restent modifiables avant engagement. Aucun appel à une IA, aucune transmission ni saisie libre.

## Décisions et reprises

- Messagerie — Le joueur lit la réponse puis choisit lui-même la consigne, y compris après « Je réserve 16 h. ». Seul l’envoi fictif de la confirmation à la réception après réservation règle le dossier. Les échanges restent consultables. Une annonce prématurée impose d’envoyer la rectification avant de redemander l’accord.
- Fiche — J’ai appliqué le prédicat d’envoi à la Messagerie seule pour conserver la Fiche sans envoi prévue par la synthèse. La Fiche exige une demande d’accord comparée à l’exemple et la ligne « 16 h envisagé, accord attendu ». Seul l’exemple porte « Accord reçu ».

## Interfaces

- `Courrier.monter(zone, parcours, suite)` appelle `suite({intention, texte})` après production. L’intention vaut `lecture` ou `accord`. Le texte contient le corps du brouillon. La fonction renvoyée reprend le choix d’étape 2 avec la note.
- `Courrier.essai(parcours)` retourne le bloc du cas commun. Son attribut `data-premier-essai` reste absent avant validation puis vaut `reussi` ou `erreur` pour les deux réponses ensemble, en mémoire uniquement.
- Les contrôleurs partagent `Courrier.el(tag, texte, classe)`, `bouton(texte, action, secondaire)`, `ouvrir(noeud)` et `choix(zone, question, options, appliquer, cible)`. Le rappel reçoit la valeur, le statut et la zone des actions.

## Vérifications et limites

`node --check` réussi sur compose.js, reformule.js et fiche.js. `git diff --check` réussi sur les six fichiers. Six scénarios Node en mémoire avec le vrai socle, DOM et moteur simulés. Les quatre branches de Messagerie et les deux parcours de Fiche aboutissent après correction si nécessaire, avec un seul enregistrement et conservation du premier essai inédit après une seconde validation.

Chromium bloqué par le bac à sable, demande d’autorisation échouée. Rendu à 320 et 390 px, clavier, annonces vocales et intégration navigateur avec le moteur réel restent à vérifier.
