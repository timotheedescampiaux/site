# 066 · Lot 0 + Socle

## Raccordement des quatre pilotes

Charger `kit/parcours.css` après les autres styles et `kit/parcours.js` en script classique avant les contrôleurs. Charger le moteur existant avant de créer la feuille. Le rendu utilise le DOM natif. Garder les valeurs de `stamp` actuelles du catalogue et reprendre le titre et la scène complète de la synthèse en chaînes de caractères.

**Messagerie et fiche** — Appeler une fois par partie

```js
const parcours = Parcours.creer(document.querySelector("main"), {titre, scene, stamp});
Courrier.monter(parcours.zone, parcours, suite);
```

**Tableur et document** — Charger aussi `kit/mission-v2.js` et le script métier avant la configuration. Le chemin guidé retourne le parcours et appelle immédiatement le guide avant tout démarrage ancien.

```js
missionV2({
  titre, scene, stamp,
  guide(racine, parcours) {
    // racine === parcours.zone
    monterPilote(racine, parcours);
  }
});
```

## Contrat de la feuille

- `Parcours.creer(racine, {titre, scene, stamp})` remplace le contenu du conteneur DOM fourni, lui ajoute `.parcours-guide` et affiche durée, titre, scène, étape 1, zone de travail, emplacement du reçu et retour au bureau. Le pilote ouvre la première pièce immédiatement. Ajuster le lien du bandeau existant pour éviter un doublon.
- `parcours.zone` est le div réservé au pilote. Modifier ses enfants librement. Conserver la racine extérieure. Tous les textes du socle passent en texte brut. Le pilote conserve son état, ses échanges et ses preuves. Il retire l’action précédente avant d’afficher la suivante. Un bouton standard est doré, la classe `second` donne un bouton secondaire. Les choix métier et leur retour immédiat restent au pilote.
- `parcours.etape(n)` accepte les nombres 1, 2 et 3. Le compteur est annoncé dans le flux. Lors d’une reprise, cet appel masque le reçu à reprendre sans effacer le travail. Le pilote restaure le choix utile et lui donne le focus. Aucun changement automatique de phase.
- `const bloc = parcours.produire(source, resultat)` déplace les deux nœuds DOM fournis dans un nouveau div ajouté en fin de zone, avec les deux intitulés communs et le focus sur « Production de l’Assistant ». Pour garder une pièce en place, fournir une copie. Le pilote crée les soulignements et références, conserve ou retire le bloc retourné selon la suite.
- `const issue = parcours.constater({regle, message, acquis, modele})` attend le booléen strict de réussite et les chaînes complètes du pilote, y compris « Tu sais maintenant… ». Seul un constat **final** appelle cette méthode. Elle actualise le reçu, donne le focus à son titre et retourne le div de l’issue où ajouter le bouton de correction. Sur réussite, elle affiche l’acquis puis réserve une place au cas inédit avant le modèle replié. Le modèle est en lecture seule avec copie et sélection de secours.
- `parcours.essai(question, choix, verifier)` installe le cas facultatif dans le reçu de réussite et retourne son élément `details`. Appeler une fois, par exemple juste après le succès. Un nouvel appel remplace l’essai et réinitialise son état. Pour une question, passer une chaîne, un tableau de libellés et `verifier(libelle, premier)`. Pour les deux courriers, passer un tableau de questions, un tableau de tableaux de libellés dans le même ordre et `verifier([heure, statut], premier)`. Inclure la scène du cas dans la première question. Aucun choix initial. « Vérifier » apparaît quand tous les groupes ont une réponse. Le rappel synchrone renvoie la chaîne complète de retour, explication comprise. `premier` vaut vrai uniquement à la première validation de l’ensemble. Le pilote peut mémoriser localement la réussite de cette tentative. Sans appel au rappel, le cas reste non tenté.

## Participation et limites

Le socle appelle `KenloEngine.recordMissionStart(stamp)` à la création puis `KenloEngine.recordMissionResult({stamp, earned:true, score:regle ? 1 : 0, total:1})` au premier constat final uniquement. Ne pas rappeler le moteur dans les pilotes. Une correction réutilise le même tampon et change uniquement le reçu courant. L’essai ne modifie aucun score. Aucun contenu transmis, aucune IA ni messagerie réelle.

Les gardes de `objectif.js` et `assistant.js` isolent le compteur, le bilan et le panneau anciens. Les exceptions de positionnement dans `apps.css` sont limitées au mode guidé. Une seule feuille par page. Aucun pilote ni fichier de test modifié.

`node --check` réussi sur les quatre scripts et `git diff --check` réussi. Test Node en mémoire avec DOM et moteur simulés réussi pour les trois phases, le focus de production, la reprise, la réussite directe, l’unicité des appels, les deux groupes de choix, la première validation et les deux issues de copie. Chromium bloqué par le bac à sable, demande d’autorisation échouée. Rendu à 320 et 390 px, navigation réelle au clavier, annonces vocales et intégration avec les pilotes à vérifier en recette.
