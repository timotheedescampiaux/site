# Partie A · Ce que je voudrais apprendre et découvrir avec Émile

Par ordre d’importance pour moi.

1. Je veux savoir ce que je dois garder pour moi quand je parle à une IA au travail.
2. Je veux savoir essayer sans toucher aux vrais dossiers ni envoyer quoi que ce soit.
3. Je veux savoir repérer un montant, une date ou un calcul faux.
4. Je veux savoir ce qui reste de mon ressort et en quoi mon métier reste utile.
5. Je veux savoir démarrer sur mon téléphone, de l’ouverture de l’outil à ma première question.
6. Je veux savoir demander de l’aide avec mes mots, même si je fais des fautes.
7. Je veux savoir corriger une mauvaise réponse sans tout recommencer.
8. Je veux savoir rédiger une relance de facture ferme et polie.
9. Je veux savoir retrouver les échéances et les pièces manquantes dans un échange de mails.
10. Je veux savoir comparer deux listes de règlements et repérer les écarts.
11. Je veux savoir faire expliquer une formule de tableur.
12. Je veux savoir conserver et retrouver une demande utile sur mon téléphone.

# Partie B · Audit

## 1. Première impression en 5 lignes

Le papier, le crayon et le bleu me rassurent. Ça ressemble à mon environnement de travail.  
Le premier exercice me plaît parce que je comprends immédiatement le problème du rendez-vous déplacé.  
En revanche, je cherche si ce que je tape va réellement partir quelque part.  
Lorsqu’on me demande un pseudo puis un test de niveau, je commence à me sentir évaluée.  
Je reviendrais volontiers si Émile me montrait comment rester compétente dans mon métier avec l’IA.

## 2. Problèmes à régler

| Gravité | Problème | Où | Pourquoi pour moi |
|---|---|---|---|
| Bloquant | La sécurité de l’exercice est expliquée dans la FAQ, trop tard. | `landing/index.html`, écran 8 | J’hésite à toucher au texte sans savoir ce que cela déclenche. |
| Bloquant | Le jeu peut valider une réponse contenant encore une heure inventée. | `landing/landing.js`, `when()`, `finish()` | « jeudi » suffit pour valider « Quand », même sans heure. Je risque d’apprendre à faire confiance au mauvais résultat. |
| Bloquant | Le test devient la première invitation après inscription. | `atelier/app.js`, écran 4 | Je viens justement parce que je ne sais pas faire. J’ai peur de découvrir que je suis incapable. |
| Majeur | Aucune réponse immédiate à ma peur du remplacement. | Accueil, bureau | « Automatiser et déléguer » peut renforcer mon inquiétude professionnelle. |
| Majeur | Le pseudo obligatoire annonce une future visibilité sociale. | `onboarding/index.html`, écran 13 | Je voulais apprendre discrètement. Pourquoi mes amis interviennent-ils ? |
| Majeur | Des compétences affichées à 0 %. | Écran 15 | Je retiens mes deux zéros, même avec plusieurs excellents résultats. |
| Majeur | Le mini-jeu terminé présente une barre qui masque une partie du texte. | Écran 6, `landing.css`, `.live-bar` | Je ne peux pas facilement relire toute ma demande. |
| Majeur | « Prêt à envoyer » et « sans qu’elle invente » sont trop affirmatifs. | Écrans 1 et 6 | Je pourrais croire que la bonne formulation garantit l’exactitude. |
| Majeur | Les sujets de comptabilité sont surtout annoncés dans le catalogue. | `catalogue.js`, `programme.js` | Je ne peux pas encore pratiquer ma relance d’impayé ou mon contrôle de total. |
| Majeur | « Skills », « sous-agents », « caviarde », « DSI », « XP ». | Missions, Carnet, bureau | Je dois apprendre le vocabulaire avant de comprendre le service rendu. |
| Majeur | Deux sessions quotidiennes et une série dès le départ. | Écrans 2 et 3 | Une journée chargée en clôture risque de transformer mon retard en culpabilité. |
| Majeur | Le passage vers un véritable outil reste intimidant. | Fin des missions, `engine.js` | Copier une consigne, changer d’application et revenir sur téléphone constituent déjà une difficulté. |
| Mineur | Les cartes verrouillées du Carnet sont sombres, avec de petits caractères. | Écran 5 | Je distingue difficilement ce que je pourrais apprendre. |
| Mineur | Une longue rangée de points sans indication textuelle du chemin restant. | Écran 10 | J’ignore combien de temps va réellement prendre cette mission. |
| Mineur | Le rappel proposé ne produit aucun message dans le prototype. | Écran 2 | Malgré l’explication, je peux croire que ma case cochée suffit. |

## 3. Améliorations et changements proposés

Les efforts sont des estimations relatives. S désigne une petite modification, M une intervention intermédiaire, L un chantier plus conséquent.

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Afficher avant le premier champ « Exercice fictif. Rien ne sera envoyé. Tu peux recommencer autant que tu veux. » | Fort | S | `landing/landing.js` |
| Exiger le jour **et** l’heure attendus. Refuser le tampon si une information reste inventée ou contredit les notes. | Fort | M | `landing/landing.js` |
| Remplacer « Prêt à envoyer » par « Brouillon à relire » et faire toucher la date vérifiée. | Fort | S | `landing/landing.js` |
| Remplacer « sans qu’elle invente » par « en vérifiant chaque information importante ». | Fort | S | `atelier/programme.js` |
| Ajouter sous l’accroche « L’IA propose. Ton expérience te permet de vérifier et de décider. » | Fort | S | `landing/index.html` |
| Conserver la grande carte du test avec « Trouvons ton point de départ » et « Tu peux te tromper, tu ne perds aucun niveau ». | Fort | S | `atelier/app.js` |
| Proposer un exemple guidé sans score avant le premier défi, avec démonstration du geste pour rayer. | Fort | M | `positionnement/test.js` |
| Remplacer les 0 % obtenus par « À découvrir ensemble ». Conserver « Non évalué » pour les compétences non testées. | Fort | S | `positionnement/test.js` |
| Proposer automatiquement un pseudo modifiable et préciser qui pourra voir les résultats. | Fort | M | `onboarding/app.js` |
| Rendre toute comparaison sociale facultative, désactivée initialement. | Fort | M | Plan technique des comptes |
| Supprimer la superposition de la barre mobile en fin de jeu et agrandir le champ au contenu. | Fort | S | `landing/landing.css` |
| Créer une première branche « Je travaille en comptabilité » avec trois exercices fictifs sur facture, impayé et rapprochement. | Fort | L | `catalogue.js`, `programme.js`, `missions/` |
| Faire jouer « Avant de coller » dès la première journée et expliquer « masquer les informations confidentielles ». | Fort | M | `engine.js`, `missions/caviarde.html` |
| Créer une mission guidée sur téléphone pour copier, ouvrir un outil autorisé, coller, vérifier et revenir. | Fort | L | `missions/`, `engine.js` |
| Ajouter une mission « Ce que toi seule peux décider » où l’IA propose une relance injustifiée après un paiement récent. | Fort | M | `missions/` |
| Célébrer la première session. Présenter la deuxième comme une possibilité et accueillir sans reproche après une interruption. | Fort | S | `atelier/app.js` |
| Renommer « Skills » en « Mes procédures réutilisables » et « XP » en « points ». | Moyen | S | `programme.js`, `app.js` |
| Agrandir les titres des cartes et proposer une vue en liste avec leur utilité concrète. | Moyen | M | `carnet.css`, `carnet.js` |
| Afficher « Étape 1 sur 19 » et le temps estimé dans les missions longues. | Moyen | S | `missions/screens.js` |
| Tester sur téléphone, sans assistance, la reprise après interruption et le passage vers une autre application. | Fort | S | `protocole-tests-utilisateurs.md` |

## 4. Couverture de mes attentes

Je distingue les exercices réellement disponibles des intentions du catalogue. Le catalogue v4 présente 16 parcours, tandis que `programme.js` conserve également une structure antérieure de huit parcours.

| N° | Attente | Couverture actuelle | Modules et observations |
|---|---|---|---|
| 1 | Confidentialité | **Couverte** | `m-collable`, exercice jouable. `m-autorise` complète le programme prévu. |
| 2 | Essayer sans risque | **Couverte** | Mini-jeu et missions fictives, notamment `m-assemble`. La sécurité gagnerait à être annoncée immédiatement. |
| 3 | Vérifier les chiffres et dates | **Partiellement** | `m-chasse`, `m-devin`, défis de TVA et remises. `m-total` prévu. |
| 4 | Comprendre ma valeur professionnelle | **Non couverte** | `m-inquietudes` concerne surtout l’accompagnement d’une équipe. |
| 5 | Démarrer sur téléphone | **Partiellement** | `m-telephone` prévu, davantage orienté vers les usages en déplacement. |
| 6 | Formuler avec mes mots | **Couverte** | Mini-jeu et `m-assemble`. |
| 7 | Corriger une réponse | **Partiellement** | Mini-jeu et `m-relance`, ce dernier étant prévu au catalogue. |
| 8 | Relancer une facture | **Partiellement** | `m-impaye` prévu, `m-assemble` apporte une méthode générale. |
| 9 | Extraire les échéances | **Partiellement** | `m-fil`, `m-actions` prévus. `m-chasse` travaille une compétence voisine. |
| 10 | Rapprocher deux listes | **Non couverte** | `m-tableur`, `m-nettoie` et `m-total` sont proches, sans exercice identifié de rapprochement de règlements. |
| 11 | Comprendre une formule | **Partiellement** | `m-formule` prévu pour obtenir et tester une formule. |
| 12 | Retrouver une demande | **Partiellement** | Carnet et consignes à copier disponibles. `m-biblio` prévu pour une bibliothèque personnelle. |

**Bilan : 3 attentes couvertes, 7 partiellement couvertes, 2 non couvertes.**

## 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Me laisser essayer en sécurité.** Je dois savoir, avant mon premier geste, que rien ne sera envoyé et que je peux me tromper.
2. **M’apprendre à garder le contrôle.** Aucun exercice ne devrait me féliciter pour un document qui contient encore une invention. Mon jugement professionnel doit être valorisé.
3. **Préserver ma dignité de débutante.** Je veux apprendre sans humiliation, sans classement imposé et sans impression d’être sanctionnée lorsque je manque une journée.

### Les compromis que j’accepte

- Un test de neuf défis, si son objectif est rassurant et si je peux l’interrompre.
- Un pseudo obligatoire, s’il est proposé automatiquement et si ma progression reste privée.
- Deux sessions quotidiennes, si la première constitue déjà une réussite.
- Un catalogue encore incomplet pendant la bêta, si quelques exercices correspondent vraiment à mon quotidien.

**Mon verdict personnel.** J’essaierais Émile. Pour que je revienne, j’ai besoin de terminer ma première journée en pensant « Je sais maintenant vérifier quelque chose que l’IA pourrait rater, et mon expérience m’a servi. »

*Audit fondé sur les captures et la lecture du prototype et des documents disponibles, sans essai interactif sur téléphone réel. Aucun fichier modifié.*