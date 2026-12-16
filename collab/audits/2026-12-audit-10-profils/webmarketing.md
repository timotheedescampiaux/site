# Audit Émile — Expert webmarketing

## Partie A · Ce que je voudrais apprendre et découvrir avec Émile

Par ordre de priorité.

1. Je veux savoir transformer des verbatims anonymisés en promesse vérifiable.
2. Je veux savoir faire une page adaptée à chaque intention de visite.
3. Je veux savoir repérer où les visiteurs abandonnent un entonnoir.
4. Je veux savoir concevoir une expérience d’activation mesurable.
5. Je veux savoir analyser le retour par cohorte et canal.
6. Je veux savoir écrire une séquence de bienvenue déclenchée par les usages.
7. Je veux savoir protéger les données clients avant toute analyse.
8. Je veux savoir comparer le coût par utilisateur actif des canaux français.
9. Je veux savoir décliner un cas client en publications LinkedIn et vidéos courtes.
10. Je veux savoir vérifier les chiffres et sources d’une campagne.
11. Je veux savoir concevoir une recommandation utile et en mesurer l’effet.
12. Je veux savoir automatiser un bilan hebdomadaire avec validation humaine.

## Partie B · Audit

### 1. Première impression en 5 lignes

Émile possède une identité reconnaissable et une excellente mécanique de démonstration avant inscription.  
La promesse des cinq minutes est accessible, mais « une astuce IA » reste facilement substituable par du contenu gratuit.  
Le mini-jeu constitue le meilleur argument commercial du produit, particulièrement grâce à la transformation visible du résultat.  
L’accumulation inscription, pseudo, test et deux sessions menace considérablement l’activation du premier jour.  
**Mon verdict : excellent potentiel d’acquisition organique, rétention encore à démontrer, viralité presque entièrement à construire.**

### 2. Problèmes à régler

Les gravités concernent la commercialisation. Les risques de conversion restent des hypothèses jusqu’aux tests réels.

| Gravité | Problème | Où | Pourquoi |
|---|---|---|---|
| Bloquant | Comptes simulés, rappels inactifs, progression locale | `onboarding/app.js`, `atelier/app.js` | Impossible de valider une véritable rétention multijour et multiappareil. |
| Bloquant | Mesure prévue décalée du parcours actuel | `plan-beta.md` §3 | `warmup_done` subsiste, tandis que pseudo, test adaptatif et deuxième session restent invisibles. |
| Majeur | « Astuce 2 : repère en 30 s ce que l’IA a inventé » débouche sur un test annoncé de quatre minutes | `landing/landing.js`, bureau | La récompense promise paraît différée. Risque de rupture de confiance. |
| Majeur | Bénéfice professionnel insuffisamment explicite sur mobile | `landing-pli-m` | Le sous-titre explicatif de la version ordinateur disparaît. |
| Majeur | La mauvaise réponse initiale est sous le premier écran mobile | `landing-pli-m` | Le visiteur doit comprendre un exercice avant d’en voir pleinement l’intérêt. |
| Majeur | Pseudo obligatoire pour une communauté inexistante | `pseudo-m` | Friction supplémentaire sans bénéfice immédiat. |
| Majeur | Environ quinze minutes pour réaliser le parcours complet initial | Bureau, test, `engine.js` | L’objectif réel dépasse largement le premier engagement de cinq minutes. |
| Majeur | 16 parcours affichés, huit missions jouables | `catalogue.js`, `programme.js` | La profondeur perçue excède l’offre accessible. Le brief lui-même décrit une ancienne structure. |
| Majeur | Aucune preuve sociale visible | `landing/index.html` | Le visiteur extérieur au réseau du fondateur manque de preuves d’utilité réelle. |
| Majeur | « Reviens demain pour garder ta série » | `bureau-objectif-atteint-m` | La récompense du retour est surtout comptable. |
| Majeur | Aucune boucle de recommandation immédiatement exploitable | Carnet, résultat du test | Chaque acquisition dépend encore d’un effort extérieur. |
| Majeur | Promesse « pas de newsletter » et scénarios e-mail futurs insuffisamment articulés | `landing.js`, `plan-beta.md` | Risque de surprise au premier message de réactivation. |
| Mineur | « Tour de chauffe » persiste dans la FAQ et la conclusion | `landing/index.html` | Incohérence avec le vocabulaire du test de niveau. |
| Mineur | « lundi 5 janvier 2027 » | `plan-beta.md` §5 | Le 5 janvier tombe un mardi. |

### 3. Améliorations et changements proposés

Effort S = petit changement, M = fonctionnalité intermédiaire, L = chantier structurant.

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Conserver l’accroche validée. Ajouter sur mobile « Écris, vérifie et gagne du temps sur tes vrais dossiers. » | Fort | S | `landing/index.html`, `landing.css` |
| Montrer immédiatement un extrait rouge « vendredi à 9 h — inventé », puis sa correction verte. | Fort | M | `landing.js` |
| Ajouter « Exemple simulé · aucun document à importer » près du jeu. | Moyen | S | `landing.js` |
| Faire du premier défi du test l’Astuce 2 explicitement annoncée. Afficher « Ton astuce suivante ouvre ton test de niveau ». | Fort | S | `landing.js`, `positionnement/test.js` |
| Préremplir un pseudo neutre modifiable en un geste, conserver l’écran validé. | Fort | M | `onboarding/app.js` |
| Donner une durée et une issue à chaque étape. Après une mission, célébrer l’outil obtenu avant de proposer la seconde. | Fort | M | `atelier/app.js` |
| Afficher « 8 missions disponibles pendant la bêta · 16 parcours prévus ». | Fort | S | `landing/index.html` |
| Ajouter trois témoignages authentiques avec tâche, résultat et contexte, après les entretiens. | Fort | S | `landing/index.html` |
| Proposer demain un cas précis lié à l’erreur du jour. Exemple « Demain, sauras-tu repérer le chiffre inventé ? 30 secondes. » | Fort | M | `atelier/app.js`, `programme.js` |
| Afficher les dernières fiches gagnées avant les cartes verrouillées, avec accès direct à la copie. | Fort | M | `atelier/app.js`, `carnet.js` |
| Créer « Défie un collègue » après le jeu, avec lien vers le même exercice fictif et résultat personnel facultatif. | Fort | M | `landing.js`, `positionnement/test.js` |
| Rendre chaque outil partageable sous forme de modèle générique signé Émile, sans contenu saisi ni données personnelles. | Fort | M | `carnet.js` |
| Créer des pages d’entrée dédiées aux comptes rendus, e-mails et vérifications de sources, chacune avec son exercice. | Fort | L | `landing/` |
| Tester l’offre fondateur après trois missions comme prévu, en distinguant intérêt, paiement et remboursement. | Fort | M | `plan-beta.md`, `atelier/app.js` |
| Remplacer les anciennes étapes de mesure et conserver la provenance après connexion. | Fort | L | `plan-beta.md`, `plan-technique-comptes.md` |

#### Pilotage de l’entonnoir

Je suivrais successivement visite → début du jeu → réussite autonome ou assistée → inscription confirmée → pseudo → test commencé et terminé → première mission terminée → outil copié → deuxième session → retour le lendemain → réemploi déclaré → retour à sept jours.

**Indicateur principal : proportion des inscrits ayant terminé une mission et conservé un outil avant J2.** Mesurer séparément la copie volontaire, puisque l’attribution automatique au Carnet ne prouve pas l’intention de réutilisation.

Distinguer également les inscriptions directes de celles issues du jeu. Mesure interne minimale, sans texte libre ni pixel publicitaire, conformément aux orientations du projet.

#### Acquisition en France

| Priorité | Canal | Expérience proposée | Mesure |
|---|---|---|---|
| 1 | Réseau professionnel, LinkedIn | Publier trois démonstrations avant/après par semaine, centrées sur des erreurs bureautiques françaises. | Activés par publication |
| 2 | Communautés métiers, CCI, associations professionnelles | Atelier gratuit « Repérez les trois inventions de l’IA », avec lien dédié. | Activés par partenaire |
| 3 | Référencement naturel | Pages « Vérifier un compte rendu IA », « Reformuler un mail délicat », avec outil immédiatement jouable. | Activés organiques |
| 4 | Instagram Reels, TikTok, YouTube Shorts | Vidéo courte montrant l’erreur, pause pour deviner, correction puis exercice. | Jeux terminés par visite |
| 5 | Meta Ads | Comparer deux angles, temps gagné et erreur évitée, après les tests qualitatifs. | Coût par activé |

Avec 60 € par création, je conserverais l’objectif exploratoire prévu. Aucune conclusion définitive sur la rentabilité.

#### E-mailing et recommandation

- **J0** — Lien de connexion et accès direct à la première fiche obtenue.
- **J+1** — Rappel demandé uniquement, avec défi personnalisé de trente secondes.
- **J+2** — « As-tu réutilisé ta consigne ? » Réponse en un toucher, puis aide adaptée.
- **J+7** — Pour les personnes ayant choisi ce suivi, bilan des outils gagnés et prochaine compétence utile.

Supprimer les sollicitations devenues inutiles après retour. Distinguer clairement messages de service, rappels demandés et communications facultatives.

Mesurer la recommandation par le nombre de partages par actif, les visites générées et la proportion de filleuls activés. Je lancerais cette mécanique avant la communauté complète.

### 4. Couverture de mes attentes

Le tableau distingue les sujets inscrits au catalogue de leur disponibilité pédagogique effective.

| N° | Attente | Couverture | Modules et limites |
|---|---|---|---|
| 1 | Verbatims et promesse | Partiellement | `m-verbatims`, `m-pitch`, sans validation de promesse. |
| 2 | Page par intention | Partiellement | `m-page-web`, `m-3publics`. |
| 3 | Abandons dans l’entonnoir | Partiellement | `m-kpi`, `m-tableur`, sans cas d’entonnoir. |
| 4 | Expérience d’activation | Non couverte | Aucun module dédié identifié. |
| 5 | Cohortes de rétention | Partiellement | `m-tcd`, sans analyse de cohortes dédiée. |
| 6 | Séquence de bienvenue | Non couverte | `m-newsletter` concerne la communication interne. |
| 7 | Protection des données | Couverte | `m-collable` jouable, `m-clients-tableur` au catalogue. |
| 8 | Coût par actif | Partiellement | `m-budget`, `m-kpi`, sans attribution marketing. |
| 9 | Publications et vidéos | Partiellement | `m-post`, `m-script-video`, `m-ligne-edito` au catalogue. |
| 10 | Vérification des campagnes | Couverte | `m-recherche`, `m-devin` jouables, `m-source` au catalogue. |
| 11 | Recommandation mesurable | Non couverte | Aucun module dédié identifié. |
| 12 | Bilan automatisé | Partiellement | `m-skills` jouable, `m-planif`, `m-stop` au catalogue. |

**Bilan : 2 attentes couvertes, 7 partiellement, 3 absentes.** Émile répond déjà à des besoins transversaux du métier. Une spécialisation marketing pourrait venir après validation du socle généraliste.

### 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Faire vivre la valeur avant l’inscription.** Préserver le mini-jeu gratuit, son résultat visible et la possibilité de copier sa demande.
2. **Mesurer l’utilité réelle.** Une inscription, des XP ou une série ne suffisent pas à prouver que le produit aide au travail. Suivre le réemploi.
3. **Valider la rétention avant d’accélérer les dépenses publicitaires.** Commencer par les cinq séances observées prévues, puis les trente bêta-testeurs et leurs retours effectifs.

**Compromis acceptables :** conserver le pseudo obligatoire s’il devient quasi instantané, maintenir les deux sessions comme objectif motivant, garder les neuf défis et différer la communauté complète. En revanche, je testerais rapidement le partage d’un défi individuel.

Ma conviction commerciale est qu’Émile peut devenir **le réflexe de cinq minutes qui améliore le travail de la journée**. C’est cette utilité répétée qui doit justifier le retour, la recommandation puis l’abonnement.