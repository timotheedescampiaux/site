# Avis 009 · Audit d’Émile, état 025

## Regard d’ensemble

Le mini-jeu d’accueil fait éprouver la promesse d’Émile en un geste, puis le compte rendu la prolonge dans un vrai cas de travail.  
Les huit missions ouvrent sur la situation, l’apport de l’IA et la condition pour en profiter. Le retour permet de relire une réponse validée.  
L’état 025 a raccourci les écrans. Le compte rendu et Rapide ou réfléchi demandent encore au moins 20 écrans par tentative.  
Le bureau rassemble les outils et les tampons, mais sa recommandation et le déclenchement de J2 présentent deux écarts confirmés.  
Le Fraunces doux et les accents ocre et encre donnent une identité sobre. La lisibilité et les commandes mobiles restent à vérifier sur appareil.

## Impact critique · Avant la bêta externe

| Nº | Responsable · Taille | Proposition, fichiers et bénéfice |
|---|---|---|
| 1 | **Claude · L** | **Rendre le compte et la progression fiables.** Dans `prototypes/atelier/engine.js` et le futur service prévu par `docs/plan-beta.md`, remplacer le compte local de démonstration par le lien magique prévu, avec progression par compte, reprise sur un autre appareil et suppression. Vérifier la restauration des tampons et des outils. |
| 2 | **ChatGPT · M** | **Aligner l’interface d’inscription sur le service réel.** Dans `prototypes/onboarding/{index.html,app.js,styles.css}` et `prototypes/landing/index.html`, identifier le mode démo tant que le service est absent. Pour la bêta, intégrer les états d’envoi et de reprise du lien magique, le lien de confidentialité et les deux accords facultatifs séparés. Le participant sait ce qui a été enregistré et comment reprendre. |
| 3 | **Claude · M** | **Unifier la recommandation et dater le premier tampon à sa réussite.** Dans `prototypes/atelier/{engine.js,programme.js}` et `prototypes/onboarding/app.js` pour le raccord front, partager la règle du plan bêta. Reproduit sur trois profils sans acquis, le bureau propose toujours le compte rendu, même aux niveaux Pratique et Autonome. Reproduit aussi, un échec au compte rendu suivi d’une réussite trois jours plus tard déclenche J2 immédiatement. Dater également les tampons autonomes au moment où ils sont gagnés, via `prototypes/missions/mission.js`. |

## Impact fort · Première mission, rythme et accessibilité

| Nº | Responsable · Taille | Proposition, fichiers et bénéfice |
|---|---|---|
| 4 | **ChatGPT · M** | **Rendre la navigation prévisible.** Dans `prototypes/missions/{screens.js,screens.css}`, stabiliser les repères par phase. Aujourd’hui, le score peut ajouter des points au compteur. Ignorer la répétition des flèches, limiter leur portée à la mission et signaler en texte le choix validé au retour. Vérifier à 390 et 1280 px, au zoom, au clavier et avec lecteur d’écran que le focus et les boutons restent visibles, y compris avec le clavier virtuel. |
| 5 | **Claude · M** | **Raccourcir le chemin jusqu’au premier geste et à sa conséquence.** Dans `prototypes/atelier/{enjeux.js,mission-cr.js}` et `prototypes/missions/{rapide-reflechi,assemble,caviarde}.html`, conserver les trois écrans d’utilité, chacun lisible en 5–6 secondes. Réduire les validations répétitives, limiter à trois choix visibles et garder les pièces longues à consulter à la demande. Dans Assemble, remplacer « Choisis la quatrième carte » par un critère métier et laisser la réponse du client révéler l’effet du choix. |
| 6 | **ChatGPT · M** | **Mettre la preuve à portée du choix.** Dans `prototypes/atelier/app.js`, `prototypes/missions/recherche.html` et `prototypes/missions/screens.css`, rapprocher phrase et source. Dans le compte rendu, garder les notes ouvertes d’une phrase à l’autre si le joueur les a dépliées. Afficher en une ligne la conséquence du geste quand elle est disponible. Le joueur compare les pièces avec moins d’allers-retours. |
| 7 | **Claude · M** | **Dater les indications produit et borner les promesses.** Traiter `docs/faits-a-verifier.md` dans `prototypes/atelier/{engine.js,programme.js,mission-cr.js}`, `prototypes/missions/{skills,caviarde}.html` et `prototypes/missions/rapport-hebdo/installation.md`. Vérifier les liens, les chemins, les libellés et les différences d’offre sur les sources officielles. Remplacer « sans risque » par un résultat observable dans l’exercice et signaler les chiffres simulés là où ils guident le choix. |
| 8 | **ChatGPT · M** | **Rapprocher le jeu et la sortie utile.** Dans `prototypes/landing/index.html`, compacter l’en-tête et l’intro mobile pour viser une première réponse cliquable sans défiler. Dans `prototypes/onboarding/app.js`, rendre « Passer le tour de chauffe » visible dès l’intro. Dans `prototypes/missions/{screens.js,mission.js}`, rendre l’action de copie ou de téléchargement immédiatement visible sur l’écran outil et proposer le retour au bureau dès cet écran. |

## Impact moyen · Cohérence et observation

| Nº | Responsable · Taille | Proposition, fichiers et bénéfice |
|---|---|---|
| 9 | **ChatGPT · M** | **Partager les styles et mesurer les polices.** Dans `prototypes/atelier/{palette,masthead,controls}.css`, `prototypes/landing/index.html`, `prototypes/onboarding/styles.css` et `prototypes/missions/mission.css`, mutualiser les couleurs, les boutons et le focus visible. Garder l’ocre `#A9772A`, l’encre `#23466B` et le Fraunces doux. Mesurer le poids des variantes chargées et les décalages à froid sur mobile avant de réduire les variantes inutilisées. |
| 10 | **Claude · S** | **Mesurer l’activation réelle.** Dans `docs/plan-beta.md` et `prototypes/atelier/engine.js`, distinguer mission terminée, tampon gagné et outil effectivement copié ou téléchargé. Côté front, le raccord se fait dans `prototypes/missions/screens.js` et `prototypes/atelier/app.js`. Observer aussi, en entretien, le délai jusqu’au premier geste et les sorties avant celui-ci. |

## À préserver

Le mini-jeu sans compte, les trois écrans d’enjeu centrés sur l’utilité de l’IA, les cas de travail variés et la liberté de jeu de chaque mission. Une idée à retenir, un outil à emporter, un tampon lié au résultat professionnel et une révision J2 sur un cas inédit. Le tutoiement complice, le monogramme É, le Fraunces doux, l’ocre doré, le bleu d’encre et l’absence de mascotte.

Audit en lecture seule du commit `1e48a42`. La syntaxe des scripts externes a été vérifiée et les deux écarts du moteur ont été reproduits avec des profils fictifs. Le système de fichiers en lecture seule a bloqué Chromium, puis la demande d’autorisation a échoué. Le rendu réel aux deux largeurs et le comportement du clavier mobile restent à confirmer.