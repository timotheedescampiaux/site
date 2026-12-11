# Principes d'écriture des missions Émile

*Version 1, validée par le fondateur le 11/12/2026. Les sections suivantes gardent l'historique des choix.*

## Principes retenus (v1)
1. **Une idée à retenir, un outil à emporter.** Une mission peut enchaîner 2 ou 3 gestes s'ils servent la même idée.
2. **On fait d'abord, on explique ensuite.**
3. **Un vrai cas de travail**, varié d'une mission à l'autre (métiers, situations).
4. **On repart avec un outil** dans la boîte à outils.
5. **Émile coache, il ne corrige pas** : notes courtes, tutoiement, bienveillantes.
6. **Exact et daté** : noms d'outils et de fonctions vérifiés à l'écriture.
7. **On parle directement à l'utilisateur** : « tu », mis en situation (« Tu sors d'une réunion… »). **Pas de personnage récurrent.** Accords au masculin générique.
8. **Déroulé libre par mission**, adapté à son jeu.
9. **Pratique simulée dans Émile + liens vers les vraies IA** pour essayer.
10. **Vrais mots, expliqués** en une phrase avec un exemple.
11. **Score + tampon à gagner** : un seuil de réussite débloque un tampon sur le tableau de bord.

## Principes proposés
1. **5 minutes, un seul geste** : chaque mission enseigne une chose.
2. **On fait d'abord, on explique ensuite** : un mini-jeu dès l'ouverture, jamais de cours avant l'action.
3. **Un vrai cas de travail** : compte rendu, mail, tableau, dossier client ; pas d'exemple scolaire.
4. **On repart avec un outil** : une fiche réutilisable dans la boîte à outils.
5. **Émile coache, il ne corrige pas** : notes courtes, tutoiement, bienveillantes, jamais infantilisantes.
6. **Exact et daté** : noms d'outils et de fonctions vérifiés à l'écriture.

## Décisions du fondateur (11/12/2026)
- **Structure : libre par mission.** Chaque mission a son propre déroulé, adapté à son jeu (pas de socle d'étapes imposé).
- **Univers : fil rouge + métiers variés.** Un petit univers récurrent (Camille, ses collègues, ses clients) traverse les missions, avec des situations de métiers différents.
- **Vraie IA : simulé + liens externes.** Le jeu se joue dans Émile avec des réponses préparées ; l'étape d'essai ouvre ChatGPT, Claude ou Le Chat avec la consigne.
- **Niveau : vrais mots, expliqués.** Termes réels (modèle, contexte, skill, agent, sous-agent) avec une phrase d'explication et un exemple.
- **Principes 4, 5, 6 validés** tels quels.
- **Principe 1 questionné** (« pourquoi un seul geste ? ») : à reformuler, voir ci-dessous. Principes 2 et 3 : non commentés, à confirmer.
- **Résultat : score + tampon à gagner.** Un seuil de réussite débloque un tampon de collection sur le tableau de bord.
- **Fil rouge : le personnage ne s'appelle pas Camille.** Nom et univers à choisir.

## Principe 1, proposition de reformulation
« **Une idée à retenir, un outil à emporter.** » Une mission peut enchaîner plusieurs gestes (2 ou 3) s'ils servent la même idée ; ce qui reste unique, c'est ce que la personne retient et ce qu'elle emporte.

- **Fil rouge abandonné** (fondateur) : pas de personnage récurrent ; on s'adresse directement à l'utilisateur au « tu », mis en contexte, avec des cas variés. Prénom de démo de l'utilisateur : **Sacha** (mixte), accords au masculin. Principe 1 reformulé : validé.

## Décisions du 11/12/2026 (suite)
- **Prénom** : « Sacha » est un prénom de démo pour la bêta ; en vrai, le prénom vient de l'inscription. **Compte obligatoire, création très rapide.**
- **Test de positionnement conservé au début**, **sous forme de jeu**, qui ne peut valider que **quelques paliers** (pas tout le programme). Remplace la décision antérieure « pas de test séparé ».
- **Ton** : ajouter du fun dans les textes (sous-titres sous les sections et sous les niveaux), à la manière de Back Market ou d'Alan : complice, malin, chaleureux, mais pro.
- **Graphisme** : trop monotone avec 3 couleurs → élargir la palette (brief 009).

## Règles ajoutées après la revue de ChatGPT (avis 006, validées le 11 déc.)
12. **Le tampon suit le résultat professionnel.** Une donnée interdite, une promesse inventée ou un chiffre sans preuve bloque le tampon. Le joueur peut reprendre la décision en cause.
13. **Une première partie = un dossier, une révélation.** Les exercices de transfert et l'essai externe passent après, en option.
14. **La scène répond au geste.** On montre le passage modifié, la réaction du destinataire ou la conséquence.
15. **Les règles sont sous les yeux.** Les coûts sont affichés avant l'action, la preuve est à côté de la phrase, et un bouton double chaque geste de glissement. Le joueur a le temps de lire.
16. **Le simulé est marqué.** Les chiffres fictifs sont signalés à l'endroit où ils guident le choix, et les indications par outil sont datées.

## Règles ajoutées le 11 déc. (retours du fondateur)
17. **L'enjeu, c'est l'utilité de l'IA, pas les règles du jeu.** Chaque mission ouvre sur trois écrans :
    1. la situation de travail et ce qu'elle coûte ;
    2. ce que l'IA y change concrètement ;
    3. la condition pour en profiter (le geste à maîtriser).

    Le jeu vient ensuite, pour **se rendre compte** ou **s'exercer** : il sert l'usage. Les règles s'expliquent en une ligne, sur place, au moment où elles servent. Contenu : `prototypes/atelier/enjeux.js`.
18. **Peu de texte par écran.** Un écran = un titre et une ou deux phrases, 5 à 6 secondes de lecture, au plus trois éléments à choisir. On préfère enchaîner des écrans courts, avec des boutons Suivant et Retour, des points de progression et le glissement sur mobile, plutôt qu'une longue page à digérer. Le retour arrière conserve les réponses.

### Règle 19 · Format hybride (décision du fondateur, 11/12/2026)

Une mission tient en **4 écrans** : (1) l'enjeu illustré, trois points lisibles en 5 s ; (2) l'atelier sur un seul écran, où l'on **fait la tâche avec l'IA** (on écrit sa demande, on voit le résultat changer en direct) ; (3) l'essai **pour de vrai** avec sa propre IA et son propre cas, auto-contrôlé par trois cases (rien n'est stocké) ; (4) le tampon et l'outil.
La mission apprend à **faire** avec l'IA (« écrire un compte rendu avec l'IA »), pas seulement à vérifier ce qu'elle produit. Pas de jeu de recherche long. Le tampon exige l'essai réel. Pilote : compte rendu (livraison 027) ; extension aux 7 autres missions après validation.
