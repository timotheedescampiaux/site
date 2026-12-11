# Relance du concept : jouer pour comprendre (11 déc. 2026)

**Statut** : décidé le 11 déc. 2026 — voir « Décision » en fin de document.
**Remplace** : la ville 3D (`docs/ville.md`, `docs/app-ville.md`) et le test QCM (`docs/test-items.md`), qui deviennent des archives.
**Garde** : la mission, les 8 domaines et 53 notions (comme métadonnées), le parcours adaptatif, la vraie IA, le Fil vivant, la rigueur de mesure.

## Diagnostic (retour du fondateur et revue interne)
- **La ville** était un décor posé sur le contenu. Le fun restait extérieur à la compétence.
- **Le test** jugeait le bon sens plus que la compétence :
  - les distracteurs étaient caricaturaux (« tu abandonnes », « tu effaces tout ») ;
  - il fallait environ 10 minutes sans aucun retour, puis lire des restitutions évidentes.
- **Les notions** étaient des savoirs à retenir, alors qu'il faut des gestes à faire.
- **Les meilleurs items étaient minoritaires** : V-B1 (toucher la phrase inventée), V-B2 (le total faux), W-1 (réécrire une demande). Ce sont eux qui deviennent la norme.

## Principes
1. **Le geste du jeu est le geste de la compétence.** On touche l'invention, on caviarde la donnée sensible, on assemble la demande.
2. **Le retour passe par la conséquence, pas par la morale.** On montre ce que la demande produit.
3. **Chaque session laisse un outil réutilisable** : une demande prête à l'emploi, une liste de contrôle, un réflexe. Il est rangé dans la Boîte à outils.
4. **Les réponses de l'IA sont pré-générées** dans les jeux. La vraie IA n'intervient qu'en un appel court par session.
5. **Un rythme hebdomadaire, pas quotidien.** Pas de mascotte, pas de pièces, pas de classement public en grand public.
6. **Le test disparaît comme étape à part.** La mesure se fait en jouant, puis s'affine à chaque session.

## Catalogue de mini-jeux (moteur unique et cartes en JSON)
| Jeu | Notions | Geste | Coût IA |
|---|---|---|---|
| Chasse à l'invention | V1, V2, C4 | toucher les passages inventés, avec chrono, option « aucune » | précalculé |
| Collable ? / Caviarde | P1–P3 | swipe en 3 directions, puis surligner ce qu'il faut masquer (double score protection et utilité) | aucun |
| Rétro-prompt / Assemble | D1, D2, D3, D4 | assembler des blocs de demande et voir la sortie | précalculé (27 sorties par carte) |
| Elle peut savoir ? | C5, F3, M7 | trier dans 4 bacs | aucun |
| Le total faux | V3, M5 | trouver la cellule fausse, puis choisir la formule qui vérifie | aucun |
| Mot suivant | C1, C5 | répartir 10 jetons, puis révéler les probabilités et faire varier la température | précalculé |
| Duel de demandes | D1–D5 | parier sur la meilleure demande ; en mode avancé, écrire la sienne | précalculé, appel live en avancé |
| Ce qu'elle voit | C3, F2 | prédire la réponse à partir de ce que le modèle reçoit réellement | précalculé |
| Le flatteur | V5, D5 | choisir les relances qui obtiennent un vrai contre-avis | précalculé (arbre) |
| Vrai, faux ou fabriqué ? | V5, C6 | classer authentique, généré ou impossible à dire, avec l'indice fiable | précalculé |
| Décode l'annonce | E1, E2, E4 | surligner fait, promesse et marketing (cartes issues du Fil) | aucun |
| Chef de chantier | X3, X4, X7 | placer les contrôles humains dans une chaîne automatisée | aucun |

**Bêta** : 5 moteurs, Chasse, Collable/Caviarde, Assemble, Elle peut savoir ?, Total faux.

## Positionnement sans questionnaire
- **Sprint ou tour de piste (3 à 4 min)** : 8 manches de 25 secondes, une par domaine, tirées des vrais jeux. Il est adaptatif, et on apprend à jouer en se faisant mesurer.
- **Pari de confiance (3 min)** : 16 affirmations, sur lesquelles on mise de 1 à 3 jetons. Il mesure le niveau et la calibration (« trop sûr de toi en Vérifier »).
- **Règles de mesure** :
  - seul le premier essai sans indice compte ;
  - une notion non jouée reste « à confirmer » ;
  - la mesure se met à jour en continu (Elo ou maîtrise simple).
- **Attestation (plus tard)** : épreuve séparée de 15 minutes, à variantes parallèles, composée surtout de tâches de performance.

## Session type de 5 minutes
1. **0:00, l'enjeu** : une situation et un livrable qui va rater.
2. **0:30, le jeu** : 3 manches de difficulté croissante, la dernière avec un piège « rien à signaler ».
3. **2:30, le geste** : la règle en une phrase et sa version à copier.
4. **3:15, à toi** : personnaliser l'outil ; un appel au coach est possible.
5. **4:30, emporter** : l'outil va dans la Boîte à outils, et un rappel est prévu à J+2.

## Trois concepts d'ensemble (à choisir)
- **1. L'Entraînement** (recommandé par le designer produit) :
  - une interface de type tableau de bord sobre (niveau nommé sur 5 paliers, radar des 8 domaines, séance du jour) ;
  - les jeux en séances de 5 minutes ;
  - une mission « Simulateur » par domaine et par semaine, où l'on fait une vraie tâche avec la vraie IA.
- **2. L'Atelier** : l'esthétique d'un outil de travail (façon Linear), avec une boîte de briefs réels à traiter. Les jeux servent d'échauffement. Les preuves sont centrales. Il est plus coûteux en IA et en contenu.
- **3. L'Arène** : le jeu d'abord. Des records par jeu, un défi du lundi avec percentile anonyme, le pari de confiance comme entrée. C'est le plus viral, mais le moins « tableau de bord entreprise ».

## Décision du fondateur (11 déc. 2026)
Après les trois agents et l'avis de ChatGPT, rendu sans connaître notre recommandation, le fondateur a choisi **l'Atelier, avec une couche de progression** :
- **Accueil** : la mission du jour, 5 minutes.
  - Une mission est un brief réel, fait de 2 ou 3 jeux qui s'enchaînent : ce qu'on corrige à l'étape 1 se retrouve dans le résultat final.
  - Elle se termine par un outil rangé dans la Boîte à outils.
- **Progression** : un écran sobre, avec un niveau nommé et les 8 domaines. Chaque domaine porte l'état « À découvrir », « En pratique », « À confirmer » ou « Acquis ».
- **Entrée** : une première mission jouable en 90 secondes, alignée sur la promesse de la publicité. Il n'y a pas de test séparé.
- **Le pari de confiance** devient une question ponctuelle, « Tu es sûr ? », posée avant la correction.
- **Chasse à l'invention** : on compare à une source et on classe chaque phrase en confirmé, contredit ou absent des notes. Ça remplace le chrono.
- **Assemble ta demande** : l'appel à la vraie IA est réservé à la relance de la demande.
- **Bêta** : 8 missions, une par domaine, construites sur des moteurs de jeu réutilisés.
- **Plus tard** : le défi du lundi.
- **Direction visuelle** (ChatGPT) :
  - fond ivoire `#F7F6F2`, encre `#192526`, vert `#176454`, ocre pour ce qu'il faut examiner ;
  - typographies Instrument Sans et IBM Plex Mono.
- **Première maquette** : la mission « Un compte rendu fiable » (`prototypes/atelier/`). Claude en fait le back, ChatGPT le front.
