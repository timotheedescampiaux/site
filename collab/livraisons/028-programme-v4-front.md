# Livraison 028 · Programme v4 à l’écran

Travail sur `chatgpt/021-integration`, sans commit. Le moteur et les fichiers de données restent inchangés.

## Ce qui est en place

- **Bureau** — Bandeau bleu nuit, illustration, livrable et action ocre. Trois entrées donnent accès à la recherche, à la recommandation du moteur et aux parcours. La recherche ignore la casse et les accents et limite la liste à cinq missions. Un résultat « bientôt » mène au nœud concerné. La règle affiche cinq bandes et quinze jalons avec infobulles, les points et la prochaine étape. La semaine, la révision, les tampons défilants et le conseil restent accessibles.
- **Parcours** — Seize cartes en trois familles. Les détails se déplient au survol, au focus clavier ou au premier toucher. Le second toucher ouvre le chemin. Les 193 missions sont groupées par niveau. Les huit entrées de `EMILE_JOUABLES` donnent accès aux ateliers. Les autres affichent leur tâche et « Bientôt ».
- **Compétences** — Un tampon gagné ouvre la fiche 5:7 de sa compétence, y compris dans la copie de la bande défilante et au résultat du compte rendu. La fiche contient la méthode, le prompt copiable, les pièges et le rappel.
- **Carnet** — Recherche par outil ou mission, six intercalaires, doubles pages, flèches, clavier et balayage. Survol d’un bord pendant 600 ms puis changement toutes les 900 ms. Le feuilletage s’arrête à la sortie du bord, à la perte de focus de la fenêtre ou au changement d’écran. Les pages sans outil dans `dashboard.toolbox` indiquent la mission sans révéler le contenu. Les exemples sont des lignes fictives proposées pour la maquette.
- **Compte rendu v2** — Quatre écrans avec retour et sortie. Les huit consignes sont mélangées et quatre au plus peuvent être actives. La composition vient de `EMILE_CR2.compose`. Le brouillon ne révèle aucune correction. La relecture conserve les indices des lignes même après regroupement en rubriques. L’envoi simulé affiche les réponses de `send`, le verdict, les pièges, les erreurs, les oublis et les fausses alertes. La réussite donne accès à la version experte puis à l’essai avec trois coches et cinq raccourcis IA. Le tampon apparaît sur ce dernier écran. Le bouton de retour au bureau permet de quitter sans valider.
- **Mouvement** — Révélation au défilement, remplissage de la règle, ouverture des fiches, pose du tampon et apparition en cascade du contenu du Carnet. Les animations et transitions sont coupées sous `prefers-reduced-motion`.

## Fichiers touchés

- `prototypes/atelier/index.html` charge les cartes, la mission v2 et la feuille de style.
- `prototypes/atelier/app.js` construit les écrans, les recherches, la navigation et le raccord au moteur.
- `prototypes/atelier/programme-v4.css` définit les nouveaux composants, leurs états et les adaptations mobiles.
- `prototypes/atelier/stamps-strip.js` transmet le clic des boutons dupliqués au tampon d’origine.
- `collab/livraisons/028-programme-v4-front.md` consigne la livraison.

## Rangement du Carnet

Les numéros viennent de `EMILE_CARNET.n`. Chaque outil figure une seule fois. Les pages suivent l’ordre des intercalaires, puis celui des paliers.

| Intercalaire | Numéros | Usage |
|---|---|---|
| Écrire | 3, 7, 8, 9, 16 | Question à la DSI, compte rendu, message délicat, style, note de décision |
| Organiser | 1, 2, 12, 17, 21 | Contrôle avant collage, contre-appel, rendez-vous, planning, procédure |
| Analyser | 4, 10, 11, 13, 14, 18, 19, 20 | Formule, synthèse, extraction, sources, critique, export, recherche, comparaison |
| Créer | 5, 6, 22, 23 | Instructions, relances, demandes-tests, conception d’assistant |
| Déléguer | 24, 25, 26, 27 | Test sur copie, points de contrôle, cas d’usage, charte de délégation |
| Transmettre | 15, 28, 29, 30 | Questionnement socratique, charte d’équipe, démonstration, pilote |

## Points pour Claude

1. **Compatibilité du pilote 027.** Le moteur attend encore un résultat `prompt.ready` et connaît la mission sous `cr-fiable`. Seulement après réussite de `send` et trois coches, le front appelle `composeOutput(cr.id, ["b1", "b2", "b4"])`, puis `recordRealTry("m-chasse", checks)` et `finishMission("cr-fiable")`. Cette composition de compatibilité ne sert jamais au rendu. À retirer lorsque le moteur saura enregistrer directement le résultat v2.
2. **Texte persisté.** Le moteur conserve « Ma consigne de compte rendu fiable » et le prompt v1. Le Carnet reconnaît cet ancien titre et présente « Consigne de compte rendu fiable » avec `EMILE_CR2.prompt`. À terme, enregistrer l’identifiant de mission et le prompt v2 dans le moteur. Une entrée héritée du pilote différé reste visible si elle est déjà dans `toolbox`.
3. **Autres outils.** Seul le compte rendu alimente actuellement `toolbox`. Les tampons autonomes donnent accès à leurs fiches. Il reste à fournir leurs outils dans le moteur, ainsi que ceux du positionnement. Sans entrée, la page reste en filigrane. Le profil démo du moteur ne persiste pas les gains après rechargement.
4. **Contenu.** Le sous-titre Pratique 2 est vide dans les données. Certains échecs de `send` ne produisent aucune réponse, notamment avec deux fausses alertes seules. L’interface affiche alors « Pas de réponse pour l’instant. » Le moteur calcule les paliers par points et plancher de positionnement. Le front présente les conditions supplémentaires sans les imposer.
5. **Accès directs.** Tester `?mission=cr-fiable`, `?parcours=p03` et `?revision=maintenant` après un gain. Pour les anciennes entrées de parcours, la proposition permet de retrouver le nouveau parcours si son identifiant de mission existe. Sinon la liste des parcours s’ouvre.

## Vérifications et limites

- `node --check` sur les deux scripts modifiés et `git diff --check` passent.
- Simulation temporaire sous Node avec DOM minimal et moteur réel. Vérifications réussies pour la recherche « REUNIONS », les trois familles, les 193 nœuds dont huit jouables, les huit fiches, les 30 pages en filigrane, les temporisations, le double toucher et le retour arrière. Un essai en échec suivi d’une réussite a confirmé le blocage avant les trois coches, le gain d’un tampon puis la lecture du prompt v2 au Carnet.
- Contraste calculé du texte blanc sur les seize teintes de parcours de 5,49:1 à 12,47:1. Le texte sombre sur les deux ocres atteint au moins 4,72:1.
- Chromium non lancé conformément au brief. L’installation temporaire de jsdom a été bloquée par le réseau puis refusée au contrôle d’approbation. La simulation ne valide ni le rendu ni les gestes natifs. Restent à contrôler dans Chromium les captures à 390 et 1280 px, les débordements, le contraste en situation, le clavier et le focus de la modale, le balayage, la copie, les animations réduites et la persistance avec un profil hors démo.
