# 066 · Bureau

Le Bureau ouvre sur « Une mission en 5 minutes ». Le titre, la promesse et l’unique action dorée suivent la variante courrier, y compris au retour d’une démonstration. « Voir les autres missions » déplie le tableur, le document puis l’activité jouable du parcours avec son titre du catalogue. Une activité déjà proposée ne figure qu’une fois. Le test de niveau, le suivi, les points et le carnet restent accessibles sous le choix.

Les titres et promesses des pilotes reprennent la synthèse. Pour le tableur et le document, la promesse reprend la phrase de la scène qui décrit le travail de l’Assistant. Les routes, les tampons et le tirage restent inchangés. Aucun appel externe ajouté.

## Interfaces

- `window.choisirVarianteMail(forcee?)` renvoie `fiche` ou `logiciel` et synchronise `href`, `title` et `promise` de `EMILE_JOUABLES["m-reformule"]`. Le Bureau passe la variante de session uniquement en l’absence de forçage valide dans l’URL. L’appel sans argument conserve le comportement existant.
- `choixMissions(next)` construit le bloc du Bureau dans `app.js`. Aucun raccordement au socle des feuilles nécessaire.

## Vérifications et limites

`node --check` sur les deux scripts, `git diff --check` ciblé et `node --test tests/variante-mail.test.js` réussis. Vingt cas sur DOM simulé couvrent les deux variantes, le retour dans l’onglet, les titres et destinations courrier, l’ordre des pilotes, les doublons et l’absence de prochaine activité.

Disposition en une colonne et cibles de 48 px minimum dans le bloc. Chromium bloqué par le bac à sable, demande d’autorisation sans succès. Rendu à 320 et 390 px et sur ordinateur, navigation clavier et activation des destinations à confirmer en navigateur.
