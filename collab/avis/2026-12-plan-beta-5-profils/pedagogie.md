# Avis pédagogique · Le contenu tient-il une bêta de 2 à 4 semaines ?

**En bref.** Non, pas en l'état. 8 missions s'épuisent en 4 jours au rythme visé (2 sessions par jour). Les révisions reposent sur **une seule question par mission**, reposée à J2, J7 et J21. Il faut **6 missions de plus** et **2 questions de révision de plus par mission** avant le jour 1. Il faut aussi un **post-test**, sinon on ne saura pas si les gens ont appris.

## 1. Ce qui manque

### Bloquant
- **Volume.** 8 missions jouables (`atelier/programme.js`, `EMILE_JOUABLES`), de 5 à 7 min chacune. Objectif : 2 sessions par jour (`test-positionnement.md`). Calcul sur 14 jours :
  - 28 sessions visées. Les révisions J2 et J7 en fournissent au plus 16 (2 × 8), courtes (30 s) et groupées.
  - Il faut donc **12 à 14 missions** pour 2 semaines : une mission neuve par jour actif, plus une révision.
  - Pour 4 semaines, il en faut **18 à 20**, ou des variantes « Expert » (principe 12 de `collab/audits/2026-12-refonte-pedagogique.md`, jamais construites).
- **Trop peu de missions Découverte.** `m-recherche` demande une offre payante (`faits-a-verifier.md` n° 5). `m-skills` et `m-sousagents` sont de niveau Autonome. Pour la non-adepte, il reste **5 missions**, soit 2 à 3 jours.
- **Révisions répétées à l'identique.** `EMILE_REVISIONS` contient 1 question par mission. `engine.js` (`REVIEW_GAPS = [2, 7, 21]`) la repose à chaque fois, et l'explication donne la réponse dès J2. À J7, on mesure le souvenir de la réponse, pas la compétence. Le statut « Solide » est donc gonflé. Or le programme v4 (§ 0, point 6) prévoit une variante à J7 et un transfert à J21.
- **Pas de mesure de l'apprentissage.** `plan-beta.md` § 3 mesure l'activation, le retour et le réemploi déclaré. Il n'y a ni pré-test ni post-test.

### Important
- **Faits datés encore ouverts** (`faits-a-verifier.md`) :
  - n° 8 : réglages de données de Gemini absents de Caviarde ;
  - n° 9 : plage Arcep des numéros fictifs ;
  - n° 10 : calendrier de l'AI Act (landing et argumentaire B2B) ;
  - n° 3 et n° 7 : je ne les retrouve pas dans le contenu jouable, à garder hors des missions.
- **Revérification complète** avant la mise en ligne : `verification-faits-2026-12.md` (« À refaire ») l'exige avant chaque mise en ligne.
- **Le niveau de confiance** (« Sûr / Plutôt sûr / Pas sûr », principe 10 de la refonte) n'est pas recueilli. C'est l'indicateur de calibrage le moins cher.

### Peut attendre
- Les déclinaisons métier, les parcours 17 et 18, le Carnet complet (30 outils) et les épreuves de passage.

## 2. Le plan

| # | Étape | Qui | Durée | Dépend de | Fini quand |
|---|---|---|---|---|---|
| 1 | Écrire 2 révisions de plus pour chacune des 8 missions : J7 (variante, moins d'aide) et J21 (transfert). Le moteur choisit la question selon l'étape. | Claude | 1,5 j | — | 24 items ; `review_answer` porte l'id de l'item |
| 2 | Écrire le lot A de 6 missions (voir ci-dessous), sur les mécaniques existantes (stylo rouge, deux bacs, corriger le chiffre, caviarder). Chaque mission a sa carte et ses 3 révisions. | Claude | 6 j | — | Contenu, carte, 3 révisions et essai réel, sans fait daté |
| 3 | Intégrer le lot A au front. | ChatGPT | 4 à 6 j | 2 | 14 missions jouables, `EMILE_ORDRE` mis à jour |
| 4 | Faire le « test des 3 collègues » sur les items du lot A. | Fondateur | 1 j | 2 | Aucune réponse trouvée sans lire le cas |
| 5 | Pré-test et post-test : 2 formes parallèles de 8 défis, tirées de la banque `positionnement/defis.js` (équilibrées sur la difficulté *b*), hors défis déjà vus. | Claude | 1 j | — | Formes A et B, ordre croisé entre testeurs |
| 6 | Régler les faits n° 8, 9 et 10, puis tout revérifier. | Claude, Fondateur pour le juridique | 1 j | 2 | Plus aucun « à vérifier » dans le jouable |
| 7 | Écrire le lot B (4 à 6 missions), pour tenir la semaine 3. | Claude, puis ChatGPT | 5 j, pendant la bêta | 3 | En ligne avant J10 |
| 8 | Entretiens J14 avec un « montre-moi » : un cas proche, dans l'outil réel du testeur, observé sans aide. | Fondateur | 2 j | bêta | 8 entretiens notés |

**Lot A, à écrire en priorité.** Critères : Découverte ou Pratique, n'importe quel assistant, aucun fait daté, tâche fréquente, sujets demandés par la non-adepte.
1. **m-reformule** ★ « Ton mail, en mieux ». Le mail est la tâche n° 1. On repère la promesse ajoutée et la voix perdue.
2. **m-fil** ★ « Résume ce fil de 30 mails ». Même geste de vérification que le compte rendu, sur une autre matière : un bon transfert.
3. **m-mes-mots** « Demande avec tes mots ». 4 min. Lève la peur de « mal demander ».
4. **m-ton-metier** « Ce que toi seul peux décider ». Le cas est déjà proposé dans l'audit : une relance injustifiée après un paiement récent (`audits/2026-12-audit-10-profils/novice.md`).
5. **m-sans-ia** « Quand ne pas utiliser l'IA ». Mécanique des deux bacs.
6. **m-rapprochement** « Deux listes de règlements ». Le tableur recompte. C'est la branche compta demandée.

**Lot B** : m-formule ★, m-fauxdirigeant ★ (fort pour le B2B), m-synthese ★, m-feedback ★.

**m-poste-partage** : pas en mission. Ce serait une fiche de 4 lignes, sans libellés d'interface, car ce sont des faits qui changent chaque mois.

## 3. Ce que je couperais
- Les variantes Expert : le lot B les remplace mieux pendant la bêta.
- La révision J21 pour une bêta de 2 semaines (l'écrire quand même, elle sert à 4 semaines).
- `m-skills` et `m-sousagents` dans l'ordre Découverte, en fin de liste ; on les garde pour les profils Autonome.
- `m-devin` comme mission recommandée. Il passe déjà en dernier (`EMILE_ORDRE`) ; on le garde jouable, sans le pousser.

## 4. Comment mesurer l'apprentissage réel
1. **Pré / post.** Forme A juste après le test d'entrée, forme B à J14, en croisant A et B entre testeurs. Indicateur : gain médian en logits. Repère : ≥ +0,5 logit chez les testeurs qui ont fait au moins 5 missions, et rien chez ceux qui en ont fait 0 ou 1 (groupe témoin naturel).
2. **Rétention.** Réussite à la révision J7 sur un item **nouveau**. Repère : ≥ 70 %.
3. **Calibrage.** Confiance demandée avant la réponse. On compte les « erreurs sûres d'elles », qui doivent baisser entre J2 et J7.
4. **Réemploi.** `reportReuse` à J2 et J7, plus une question fermée : « Pour quelle tâche ? » (mail, réunion, tableur…), sans contenu. Repère : ≥ 40 % des actifs à J7.
5. **Réemploi observé.** Au « montre-moi » de J14, le testeur relit-il les 4 zones sans y être invité ? C'est la seule preuve de comportement.

## 5. Décisions du fondateur
1. **Durée de la bêta.** Je recommande **2 semaines** avec 14 missions, puis une prolongation à 4 semaines si le lot B est prêt à J10.
2. **Repousser le lancement d'environ une semaine** pour le lot A. Je recommande oui : une bêta à 8 missions mesure surtout l'épuisement du contenu.
3. **Imposer le post-test à J14** (5 min, présenté comme « ton bilan »). Je recommande oui, avec une contrepartie (la carte « Bilan »).
4. **Rythme visé.** Je recommande de garder 2 sessions comme objectif affiché, mais de juger la bêta sur **4 jours actifs par semaine**.
