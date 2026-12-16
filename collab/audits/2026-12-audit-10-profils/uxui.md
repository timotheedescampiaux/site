# Audit 042 · Émile — Expert UI/UX mobile et accessibilité

## Partie A · Ce que je voudrais apprendre et découvrir avec Émile

Par ordre de priorité, du point de vue d’un designer produit.

1. Je veux savoir anonymiser des verbatims avant de les confier à l’IA.
2. Je veux savoir relier chaque conclusion de recherche à une observation.
3. Je veux savoir repérer les affirmations inventées dans un audit.
4. Je veux savoir décrire une tâche mobile avec ses contraintes et ses critères de réussite.
5. Je veux savoir préparer un test utilisateur sans orienter les réponses.
6. Je veux savoir faire analyser la hiérarchie d’un écran à partir d’une capture.
7. Je veux savoir distinguer les contrôles d’accessibilité automatisables des vérifications humaines.
8. Je veux savoir faire rédiger des erreurs de formulaire qui aident à corriger la saisie.
9. Je veux savoir comparer deux parcours selon leur charge cognitive.
10. Je veux savoir transformer une réunion en décisions et actions vérifiables.
11. Je veux savoir choisir un outil adapté à l’analyse de maquettes.
12. Je veux savoir créer une procédure d’audit réutilisable.

## Partie B · Audit

### 1. Première impression en 5 lignes

Émile possède une identité française, chaleureuse et immédiatement reconnaissable.  
Le mini-jeu démontre intelligemment la valeur du produit avant l’inscription.  
Le bureau ressemble davantage à une belle affiche qu’à un espace de travail quotidien.  
La qualité des interfaces varie fortement entre les missions, le test et le Carnet.  
**La priorité avant la bêta est de rendre le parcours mobile aussi fluide que la proposition pédagogique.**

### 2. Problèmes à régler

Audit par inspection des captures, du code et des documents disponibles. Les risques d’accessibilité nécessitent une validation sur appareils et avec technologies d’assistance. Il ne s’agit pas d’une certification RGAA.

| Gravité | Problème | Où | Pourquoi |
|---|---|---|---|
| Bloquant | Les pastilles flottantes recouvrent la saisie et le début de la réponse. | `landing-fin-jeu-m.png`, `landing.css:154` | Une partie du contenu devient illisible dans l’état de réussite. |
| Majeur | Les boutons des ingrédients sont reconstruits à chaque modification. | `landing.js`, `update()` | Le bouton activé disparaît du DOM. Risque de perte du focus clavier. |
| Majeur | « Commencer gratuitement » contourne le jeu. | `landing/index.html:142,279` | L’action la plus visible court-circuite la démonstration prévue. |
| Majeur | La première réponse problématique est sous le pli mobile. | `landing-pli-m.png` | On demande de corriger une erreur encore invisible. |
| Majeur | Le formulaire d’inscription arrive avant « Copier ma demande ». | `landing-fin-jeu-m.png` | La récompense pratique devient secondaire derrière la conversion. |
| Majeur | Deux actions « Commencer » concurrentes dès l’arrivée. | `bureau-test-a-faire-m.png` | Le nouvel inscrit peut ignorer le positionnement sans comprendre les conséquences. |
| Majeur | L’astuce 2 promise à l’inscription cède la place au pseudo puis au test. | Accueil → onboarding → bureau | Rupture entre promesse et destination. |
| Majeur | L’illustration répétée occupe environ 180 px sur mobile. | `bureau-session-du-jour-m.png` | Niveau et navigation sont repoussés sous le pli à chaque visite. |
| Majeur | Trois systèmes de progression différents. | `mission-cr-m.png`, `mission-recherche-m.png`, `test-defi-m.png` | Quatre segments, une vingtaine de points ou trois manches demandent un réapprentissage. |
| Majeur | Certaines missions présentent un écran presque vide. | `mission-recherche-m.png` | L’utilisateur enchaîne les clics de lecture avant de pratiquer. |
| Majeur | « Autonome 2 » puis « Autonome II ». | Résultat, bureau, palier | Le même niveau possède plusieurs représentations. |
| Majeur | Les pourcentages de compétences semblent très précis après neuf défis. | `test-resultat-m.png` | Un 0 % peut être interprété comme une incapacité générale. |
| Majeur | Le Carnet vide présente immédiatement 30 récompenses verrouillées. | `carnet-m.png` | L’effort paraît immense et le premier bénéfice reste abstrait. |
| Majeur | Catalogue annoncé et contenu jouable difficiles à distinguer. | `landing/index.html`, `programme.js` | Les 16 parcours affichés créent une attente disproportionnée face aux huit missions jouables. |
| Mineur | Les petites légendes et les feuilles inclinées compliquent la lecture. | Bureau, échelle des niveaux | Fragilité en basse vision et avec agrandissement du texte. |
| Mineur | « Le prototype garde ton choix ici » apparaît dans un moment de célébration. | `bureau-objectif-atteint-m.png` | La limitation technique prend une place excessive. |
| Mineur | La réussite d’un palier laisse une grande partie de l’écran vide. | `palier-valide-m.png` | On célèbre un rang sans rappeler le savoir-faire acquis. |

### 3. Améliorations et changements proposés

Effort indicatif : S = modification locale, M = plusieurs composants, L = refonte transversale.

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Limiter la barre flottante au conteneur de saisie et la désactiver après réussite. | Fort | S | `landing/landing.css` |
| Conserver les boutons dans le DOM, gérer explicitement le focus suivant et annoncer « 3 éléments sur 4 ». | Fort | M | `landing/landing.js` |
| Afficher immédiatement « L’IA propose vendredi à 9 h. Cette date est inventée. » avant la saisie. | Fort | S | `landing/landing.js` |
| Renommer le bouton principal « Essayer en 1 minute » et l’ancrer au jeu. Conserver l’inscription directe en secondaire. | Fort | S | `landing/index.html` |
| Placer « Copier ma demande » juste après la réponse réussie, avec confirmation accessible « Copié ». | Fort | S | `landing/landing.js` |
| Annoncer « Crée ton compte, choisis ton pseudo et découvre ton niveau ». Garantir ensuite l’accès à l’astuce promise. | Fort | M | `landing/landing.js`, `atelier/app.js` |
| Ajouter une étape discrète « Création du compte · 2/2 » au pseudo. | Moyen | S | `onboarding/index.html` |
| Remplacer la règle ambiguë du pseudo par « Lettres sans accent, chiffres, point et tiret bas ». | Moyen | S | `onboarding/index.html` |
| Avant le test, afficher une seule action principale et « Explorer les missions » en lien secondaire. | Fort | M | `atelier/app.js` |
| Présenter dès l’arrivée « Aujourd’hui · Test 4 min + 2 missions d’environ 5 min ». | Fort | S | `atelier/app.js` |
| **Créer un bureau compact récurrent** avec mission, progression quotidienne et niveau visibles ensemble sur 390 × 844. | Fort | L | `bureau.js`, `sous-main.css` |
| Ajouter une navigation mobile persistante « Bureau · Parcours · Carnet », avec état courant explicite. | Fort | M | `atelier/app.js`, `styles.css` |
| Garder les accessoires illustrés en bordure et redresser les textes fonctionnels. | Moyen | M | `sous-main.css` |
| Uniformiser toutes les missions autour de « Situation → Pratique → Débrief → Outil ». | Fort | L | `missions/screens.js`, `atelier/mission-cr.js` |
| Remplacer les longues séries de points par « Étape 2/4 · Pratique » et une barre de progression. | Fort | M | `missions/screens.js` |
| Regrouper les écrans introductifs et proposer une première manipulation dès le début. | Fort | M | `missions/recherche.html` |
| Harmoniser les niveaux en chiffres romains. Expliquer comment accéder à « Référent ». | Moyen | S | `positionnement/test.js`, `paliers.js` |
| Remplacer les pourcentages isolés par « À travailler », « En bonne voie », « Solide », avec nombre d’observations. | Fort | M | `positionnement/test.js` |
| Après validation, afficher « Tu sais maintenant… » et un exemple concret. | Moyen | S | `positionnement/test.js` |
| Présenter un outil gratuit consultable dès l’ouverture du Carnet et proposer « Gagner ma première carte ». | Fort | M | `atelier/app.js`, `carnet.js` |
| Distinguer « Disponible en bêta » et « À venir » dans le catalogue. | Fort | M | `landing/index.html`, `programme.js` |
| Centraliser couleurs, focus, boutons, marges, typographie et états désactivés dans une bibliothèque commune. | Fort | L | CSS des quatre espaces |
| Contrôler les contrastes, viser des cibles de 44 × 44 px, tester à 320 px et avec texte agrandi à 200 %. | Fort | M | Tous les écrans |
| Tester clavier seul, VoiceOver, TalkBack, mouvement réduit et clavier virtuel ouvert. | Fort | M | `protocole-tests-utilisateurs.md` |

**Acquis à préserver.** Les libellés explicites du pseudo, son retour de disponibilité `aria-live`, les annonces de progression du test, la gestion du focus entre défis et la prise en compte du mouvement réduit dans le Carnet constituent de bonnes fondations.

**Test décisif pour la bêta.** Observer cinq personnes sans assistance, dont au moins trois sur téléphone. Mesurer le temps jusqu’à la première action, les erreurs de navigation, la compréhension du niveau, le lancement spontané de la deuxième session et la capacité à retrouver un outil le lendemain.

### 4. Couverture de mes attentes

Je distingue les compétences réellement praticables des sujets simplement inscrits au catalogue.

| Nº | Attente | Couverture | Modules et limites |
|---|---|---|---|
| 1 | Anonymiser des verbatims | Partiellement | `m-collable`, `m-verbatims` ; application UX à ajouter. |
| 2 | Relier conclusions et observations | Partiellement | `m-source`, `m-recherche`, `m-verbatims`. |
| 3 | Repérer les inventions | Couverte | `m-chasse`, `m-recherche` ; mécanisme transférable à l’audit. |
| 4 | Décrire une tâche mobile | Partiellement | `m-assemble` ; critères ergonomiques absents. |
| 5 | Préparer un test neutre | Non couverte | `m-sondage` concerne l’analyse des réponses. |
| 6 | Analyser une capture d’écran | Non couverte | `m-photo` traite principalement l’extraction. |
| 7 | Évaluer l’accessibilité | Non couverte | `m-accessible` concerne les contenus accessibles. |
| 8 | Rédiger des erreurs utiles | Partiellement | `m-reformule`, `m-ton` ; microcopie à développer. |
| 9 | Comparer deux parcours UX | Non couverte | Aucun module spécialisé identifié. |
| 10 | Transformer une réunion en actions | Couverte | `m-chasse`, `m-actions`, `m-reunion`. |
| 11 | Choisir un outil pour les maquettes | Partiellement | `m-choisir-outil`, `m-rapide`. |
| 12 | Créer une procédure réutilisable | Partiellement | `m-skills`, `m-procedure` ; cas d’audit absent. |

**Bilan : 2 couvertes, 6 partiellement couvertes, 4 non couvertes.** Une future mission « Audite cet écran sans inventer le comportement des utilisateurs » réunirait plusieurs attentes métier.

### 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Une action principale par écran.** Le prochain geste doit être évident, particulièrement lors du premier passage au bureau.
2. **Une accessibilité vérifiée avant la bêta.** Aucun contenu masqué, aucune impasse clavier, aucun retour indispensable exclusivement visuel.
3. **Une expérience pédagogique cohérente.** Même vocabulaire, mêmes commandes, même logique de progression d’une mission à l’autre.

**Compromis acceptables :** conserver le pseudo obligatoire, les deux sessions quotidiennes, les illustrations papier et les récompenses collectionnables. J’accepte également plusieurs mécaniques de jeu si leur navigation reste prévisible.

**Verdict :** je conserverais la direction artistique. Je consacrerais la prochaine itération à la continuité du parcours mobile, à la lisibilité et à l’accessibilité avant d’ajouter de nouvelles missions.

Aucun fichier modifié.