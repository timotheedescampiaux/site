# Recherche utilisateur et recrutement · bêta Émile (16/12/2026)

## 1. Ce qui manque avant la bêta

**Bloquant**
- **Aucun testeur recruté, aucun entretien fait.** `docs/livrables.md` : « Entretiens (15, en décembre) — fondateur » non coché. Le guide d'approche existe seulement dans l'artifact de cadrage, pas dans le dépôt.
- **Pas de suivi à distance.** Tout reste dans le navigateur (`plan-technique-comptes.md` : faux comptes en localStorage, événements non envoyés). Sans comptes, on ne mesure ni J2 ni J7 chez 30 personnes.
- **Pas de consentement pour l'entretien ni de page de confidentialité finale** (`plan-beta.md` §4, encore en brouillon). Il faut ces pages avant la première personne externe.
- **Le protocole date d'avant le parcours actuel.** `protocole-tests-utilisateurs.md` parle du « tour de chauffe » puis du compte rendu. Or `consignes-permanentes.md` décrit pseudo, puis bureau, puis test de niveau en 9 défis (`test-positionnement.md` v2). Les tâches 2 et 3 sont à réécrire.

**Important**
- Aucun outil de collecte des retours choisi. Le « kit retour testeurs » n'est pas fait (`livrables.md`).
- Pas de questionnaire J0, J7 ni de fin. Pas de seuils pour 30 personnes : ceux du protocole valent pour 5.
- Le plan dit 5 séances observées pour 30 testeurs. C'est trop peu : il en faut environ 10.

**Peut attendre**
- Le recalibrage du test : il faut environ 200 passages, pas 30 (`test-positionnement.md`).
- Les cohortes Meta (test décalé au 4/01).

## 2. Le plan

| # | Étape | Qui | Jours | Dépend de | Fini quand |
|---|---|---|---|---|---|
| 1 | Mettre à jour le protocole (tâches : test de niveau, 1re mission, Carnet, suite) | Claude | 0,5 | — | Les 4 tâches collent à l'écran actuel |
| 2 | Formulaire de sélection, questionnaires J0, J7 et fin, tableur de suivi en pseudonymes | Claude | 1 | — | 4 liens prêts, testés à vide |
| 3 | Recrutement : 45 candidats pour 30 actifs | Fondateur | 7 | 2 | 30 « oui » qui respectent les quotas |
| 4 | **Phase 0 : 5 séances observées sur le prototype**, sans compte et sans données stockées | Fondateur, puis Claude (synthèse) | 4 | 1 | Grille remplie, blocages triés |
| 5 | Corriger les blocages vus chez 2 personnes ou plus | Claude, ChatGPT | 3 | 4 | 0 blocage sur les tâches 1 et 2 |
| 6 | Comptes réels, événements, e-mail J2 | Fondateur (comptes, DPA), Claude | voir plan technique | — | Lien magique testé avec 2 comptes |
| 7 | **Bêta à 30 : 3 semaines**, plus 5 séances observées dans la semaine 1 | Testeurs, fondateur | 21 | 3, 5, 6 | Questionnaire de fin rempli par 20 personnes ou plus |
| 8 | Bilan, décision « on continue / on pivote une brique » | Fondateur, Claude | 2 | 7 | 3 décisions écrites dans `journal.md` |

Les étapes 3 et 4 se font en parallèle de l'étape 6. La phase 0 peut démarrer pendant les fêtes : la famille et les plus de 50 ans sont disponibles.

### Profils (30 actifs)

| Profil | Nb | Canal |
|---|---|---|
| Découverte (jamais ou rarement l'IA) | 8 | Famille, voisins, anciens employeurs de stage |
| ChatGPT de temps en temps, au travail | 10 | Parents d'amis, tuteurs de stage, LinkedIn |
| Utilisateur régulier | 4 | Promo, anciens stagiaires |
| Plus de 50 ans, peu à l'aise | 4 | Famille élargie, associations locales |
| Étudiant ou alternant | 4 | BDE, promo en alternance |

Règles : au moins 10 personnes sur mobile. Au plus 6 étudiants de l'école et au plus 3 développeurs. Seulement des personnes de 18 ans et plus. Au plus 1/3 de proches directs, car ils sont trop gentils.

**Questionnaire de sélection (1 min) :**
1. Ton métier, en 3 mots ?
2. L'IA au travail : jamais / parfois / chaque semaine / chaque jour ?
3. Tranche d'âge ?
4. Ordinateur ou téléphone, le plus souvent ?
5. D'accord pour un appel de 20 min ? (case facultative)
6. Adresse e-mail

### Messages prêts à envoyer

**Invitation (WhatsApp, LinkedIn ou e-mail)**
> Salut [prénom] ! Je suis étudiant en école d'ingé et je lance Émile : une appli pour apprendre à se servir de l'IA au travail, 5 minutes à la fois. Je cherche 30 testeurs pendant 3 semaines, à partir du [date]. Ça prend 5 min par jour, c'est gratuit, et tes retours décident de la suite. Tu es partant(e) ? Inscription en 1 min : [lien]

**Post LinkedIn**
> Je cherche 30 personnes qui utilisent peu (ou pas) l'IA au travail pour tester Émile, mon appli d'apprentissage. 3 semaines, 5 min par jour, et un vrai impact sur le produit. Les profils non tech sont prioritaires. Formulaire : [lien]

**Confirmation J-1**
> Merci [prénom] ! Demain, tu reçois ton lien de connexion. Une seule consigne : joue une mission, puis dis-nous la vérité, même si c'est dur.

**J0, après la 1re mission**
> 3 questions, 1 minute : [lien J0]

**J7**
> Une semaine déjà. 5 questions, 2 minutes : [lien J7]. Tu as un bug ou une idée ? Réponds simplement à ce mail.

**Relance d'un inactif (J4)**
> Pas eu le temps ? Normal. Une mission prend 5 min : [lien]. Et si quelque chose t'a bloqué, dis-le-moi en une ligne : c'est l'info la plus utile pour moi.

**Fin de semaine (à tous)**
> Cette semaine, grâce à vous : [3 changements]. Merci !

### Questionnaires (tous dans le même outil)
- **J0 (3 questions)** : « En une phrase, à quoi sert Émile ? » · « Qu'est-ce qui t'a fait hésiter ? » · « Tu reviens demain ? oui / peut-être / non ».
- **J7 (5 questions)** : « As-tu réutilisé une astuce au travail ? Laquelle ? » · « Combien de jours as-tu joué ? » · « Ta mission la plus utile ? La moins utile ? » · « Si Émile disparaissait demain : très déçu / un peu / pas déçu » · « Un truc à changer en priorité ? »
- **Fin (J21, 6 questions)** : les 2 questions de J7 sur la réutilisation et la déception, plus « Combien paierais-tu pour 3 mois ? (0 / 10 / 29 / 49 €) » · « Le proposerais-tu à ton équipe ou ton école ? » · « Qu'as-tu appris ? » · « Note de 0 à 10, puis : qu'est-ce qui la ferait monter ? »

### Séances observées
Il en faut 10 en tout : 5 en phase 0, puis 5 en semaine 1 avec des profils Découverte et 50+. Chaque séance dure 30 min, en visio avec partage d'écran ou en vrai. On suit le protocole existant avec les tâches mises à jour. On prend des notes sous la forme « P3, 52 ans, compta », sans enregistrement.

### Collecte (simple et conforme)
- **Formulaires : Tally**, hébergé dans l'UE. DPA et lieu d'hébergement **à vérifier**. Pas de Google Forms : les données sont transférées hors UE.
- **Un tableur unique** avec des codes T01 à T30. La table « code ↔ e-mail » est dans un fichier séparé, chez le fondateur seulement. Elle est supprimée 3 mois après la bêta.
- **Les retours libres** arrivent par une réponse au mail Brevo. Pas de groupe WhatsApp : il mélange les données, et les avis se contaminent.
- Claude ne reçoit que des contenus pseudonymisés.

### Indicateurs et seuils (sur 30 personnes)

| Indicateur | Succès | Alerte |
|---|---|---|
| 1re mission terminée à J0 | 21 ou plus (70 %) | 15 ou moins |
| Retour à J2 | 12 ou plus | 6 ou moins |
| Actif à J7 | 9 ou plus | 4 ou moins |
| Réemploi déclaré à J7 | 9 ou plus | 3 ou moins |
| Promesse comprise (J0) | 22 ou plus | 15 ou moins |
| « Très déçu » | 8 ou plus (environ 25 %) | 3 ou moins |
| Clic « Ça m'intéresse » | 5 ou plus | 1 ou moins |
| Bugs bloquants après la semaine 1 | 0 | 1 ou plus |

À 30 personnes, on raisonne en nombres de personnes, pas en pourcentages fins.

### Rythme hebdomadaire
- **Lundi (30 min)** : chiffres de la semaine et tri des retours reçus.
- **Mardi à jeudi** : 2 séances observées ou appels de 15 min. Relance des inactifs le mardi.
- **Jeudi** : une seule mise en ligne par semaine, jamais le week-end.
- **Vendredi (45 min, avec Claude)** : trois décisions au plus, notées dans `journal.md`. Message « ce qu'on a changé » envoyé aux testeurs.

### Des retours aux décisions
1. Chaque retour reçoit une étiquette : bloquant, gênant, cosmétique ou souhait.
2. Il reçoit aussi un thème : promesse, test, mission, Carnet ou rappel.
3. **Priorité = nombre de personnes × gravité.** Un retour vu chez 2 personnes ou plus passe en tête.
4. Pour chaque thème, une décision : corriger / observer encore / ignorer, avec sa raison.
5. Un souhait n'est construit pendant la bêta que s'il vient de 5 personnes ou plus et qu'il sert la promesse « utile dès ta prochaine tâche ».

## 3. Ce que je couperais
- Les cohortes par canal et Meta pendant la bêta, réseau seulement.
- La précommande réelle : garder le seul clic « Ça m'intéresse ».
- Le NPS : la question de la déception suffit.
- L'enregistrement vidéo des séances : notes uniquement, c'est plus simple pour le RGPD.
- Le recalibrage du test.
- Si les comptes sont en retard : faire la phase 0 et les séances observées quand même, mais **ne pas lancer les 30 sur le prototype**. On perdrait J2 et J7, la mesure qui compte.

## 4. Décisions pour le fondateur
1. **Date de début des 30.** Je recommande le lundi 11 janvier 2027, si les comptes marchent au 8. Recruter dès maintenant.
2. **Contrepartie.** Je recommande « 3 mois offerts au lancement + statut membre fondateur ». Pas d'argent, et pas d'accès gratuit à vie : cela fausserait le test de prix.
3. **Part de proches.** Au plus 1/3. Viser des inconnus via les tuteurs de stage et LinkedIn.
4. **Outil de formulaire.** Je recommande Tally, après vérification du DPA.
5. **Faire les séances soi-même.** Oui : c'est le meilleur apprentissage du fondateur. Claude fait la synthèse.
6. **Mettre à jour `plan-beta.md` §1** : le parcours décrit (tour de chauffe) ne correspond plus au parcours actuel (test de niveau, D006).
