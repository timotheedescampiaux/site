> **ARCHIVÉ le 11/12/2026** : la ville et le test en QCM sont abandonnés. La référence actuelle est `docs/relance-concept.md`. Ne pas s’en servir comme base.

# Le test de positionnement, vécu dans la ville (1er décembre 2026)

Séance de travail simulée entre Félix (interaction, téléphone et PC) et Nora (ingénierie pédagogique). Elle prépare la prochaine étape validée par le fondateur : le test de positionnement.

**Sources :**
- `app-ville.md` ;
- la fin de `ville.md` (bâche, grue, « Maquette au soleil ») ;
- `referentiel.md` §2, qui contient les règles du test (Léon) ;
- `referentiel-v2.md` §1 (les 8 domaines et 53 notions) et §2, le Fil vivant. Ce §2 ne traite pas du test : il sert seulement au retest, pour les révisions.

**Prototype de départ :** `prototypes/app-ville.html`, avec un socle piqueté, 8 questions courtes, une dalle coulée par réponse, puis la révélation.

**Hors périmètre :** la banque d'items, écrite par d'autres. Nous en reprenons seulement la mécanique :
- 2 items de base par domaine ;
- puis un item avancé si 2/2, un départage si 1/2, rien si 0/2 ;
- soit 16 à 24 items, environ 10 minutes ;
- un item écrit facultatif avec le coach, qui n'est pas compté.

---

## 0. Cadrage

> **Nora** — Le test sert à décider où va la grue, pas à noter. Il ne déclare jamais une notion acquise : au mieux, elle est présumée.
>
> **Félix** — Dans la ville, une notion présumée, c'est un étage sous bâche. Et la ville ne descend jamais. Donc, dans le doute, on construit bas, et c'est la suite qui fait monter.
>
> **Nora** — D'accord. Ça me va mieux qu'un test qui flatte puis qui reprend.

Les deux principes qui guident tout le reste :
1. **Rien ne trahit le résultat pendant le test.**
2. **Dans le doute, on construit bas.** Une hauteur affichée n'est jamais reprise.

---

## 1. Trois formats pour le fondateur

### A. « Le chantier complet » (16 à 24 items, environ 10 min, d'une traite)
Les 16 items de base sont alternés entre les domaines. Viennent ensuite 0 à 8 items adaptatifs, puis la révélation de toute la ville.

**Pour :**
- le placement est le plus fiable, avec 2 à 3 items par domaine ;
- la révélation est complète et produit un vrai effet « waouh » ;
- toutes les personnes ont des données complètes, ce qu'il faut pour calibrer les items sur le pilote de 50 à 100 personnes.

**Contre :**
- 10 minutes avant de voir sa ville : c'est le risque d'abandon le plus élevé (estimé à 15-25 %, à mesurer) ;
- l'onboarding est le plus lent.

### B. « Fondations express » (8 items, environ 4 min)
Un item par domaine, puis la révélation. À la première visite de chaque bâtiment, 2 questions de confirmation précèdent la séance.

**Pour :**
- on voit sa ville en 4 minutes, avec un abandon minimal ;
- les confirmations tombent au moment où elles ont du sens.

**Contre :**
- un seul item par domaine ne distingue pas Bases de Pratique : la ville révélée est basse et peu personnelle ;
- la première visite de chaque bâtiment est alourdie ;
- les données sont incomplètes pour la bêta : il faudrait 8 visites pour obtenir un profil complet, et le calibrage tarde.

### C. « Par quartier » (4 visites de 2 domaines)
Chaque visite compte 4 à 6 items, puis le quartier concerné monte.

**Pour :**
- les sessions sont très courtes ;
- la ville grandit par morceaux, ce qui donne une raison de revenir.

**Contre :**
- pas de vue d'ensemble avant la 4e visite : la grue ne peut pas choisir le meilleur départ ;
- la personne qui ne revient pas garde une ville à moitié piquetée ;
- c'est le plus complexe à construire, et le plus mauvais pour calibrer : il ne reste que les personnes assidues, ce qui crée un biais.

### Comparatif

| | A Chantier complet | B Fondations express | C Par quartier |
|---|---|---|---|
| Risque d'abandon pendant le test | Élevé | Faible | Faible par visite, élevé sur l'ensemble |
| Précision du placement | Bonne | Faible, rattrapée en 8 visites | Bonne, mais tardive |
| Ville visible après | ~10 min | ~4 min | 4 visites |
| Choix de la grue au jour 1 | Éclairé | Approximatif | Partiel |
| Bêta (calibrage, mesures) | Idéal | Données éparses | Biaisé |
| Coût de développement | Moyen | Moyen | Élevé |

### Recommandation : A, avec la sortie de B

> **Félix** — A est le meilleur test, B est la meilleure porte d'entrée. On peut avoir les deux : on fait A, mais on ouvre une sortie après les fondations.
>
> **Nora** — Oui, et la sortie ne doit pas sentir l'échec. Si on part, les questions qui restent deviennent les 2 confirmations de B, à la première visite du bâtiment concerné.

Le format recommandé, **A′**, se déroule en trois temps :
1. **Les fondations**, les 16 items de base, environ 7 min.
2. **La halte.** Écran : « Tes fondations sont coulées. On monte les échafaudages (3 min) ou tu veux voir ta ville tout de suite ? » Si la personne choisit la ville, ses items adaptatifs passent en confirmations dans les bâtiments.
3. **Les étages**, 0 à 8 items, environ 3 min. Puis la révélation.

En bêta, on mesure le taux de personnes qui choisissent « tout de suite » à la halte. Au-dessus de 40 %, le format B devient le format par défaut.

---

## 2. Le parcours écran par écran (A′)

### 2.1 L'accueil, sur le socle piqueté
**Dans la ville.** La caméra est en vue d'ensemble, à basse altitude. On voit 8 parcelles piquetées autour de la place et l'Hôtel de ville déjà debout, seul. Pas de grue.

**Le texte (40 mots maximum, puis un dépliant) :**
> **Ta ville se construit à mesure que tu comprends l'IA.**
> Une vingtaine de questions courtes, environ 10 minutes. Pas de chrono, pas de note : on cherche par où commencer. « Je ne sais pas encore » est toujours une bonne réponse.

- Bouton principal : « Poser les fondations ».
- Lien : « Je pars de zéro » (voir 2.7).
- Dépliant « Tes réponses et l'IA », en trois lignes :
  - « Aucune de tes réponses n'est envoyée à une IA. Ton niveau est calculé par des règles simples, et tu peux toujours le corriger. »
  - « Tes réponses sont liées à ton compte. Elles servent, sans ton nom, à améliorer les questions pendant la bêta. Tu peux les supprimer dans Réglages › Données. »
  - « À la fin, un exercice écrit facultatif est lu par le coach IA (prestataire européen, à confirmer). Il ne compte pas, et ton texte n'est pas conservé sauf si tu cliques "Garder". »

Ce dépliant tient lieu d'information RGPD à la première utilisation. Il n'y a pas de décision automatisée : le coach ne fixe jamais le niveau.

> **Nora** — On retire « 3 min » du bouton du prototype. Annoncer 3 minutes et en durer 10, c'est la meilleure façon de perdre les gens.

### 2.2 L'écran d'un item
**Sur téléphone (portrait) :**
- **Bande ville en haut, sur 33 % de la hauteur.** La caméra est cadrée sur la parcelle du domaine, avec un halo sous la parcelle et le mât de l'emblème déjà planté. On reconnaît le domaine avant de lire.
- **Une feuille en bas, sur 67 % :**
  - le nom du domaine en petit (« Vérifier ») ;
  - la consigne, 25 mots maximum ;
  - le support éventuel (un extrait de résumé, une demande) ;
  - les options en gros boutons empilés, 48 px de haut au minimum ;
  - en dernier, « Je ne sais pas encore », en bouton discret mais de même taille.
- **En tête de feuille :** « ‹ Précédente » (pour revenir un pas en arrière) et « Pause ».
- Le geste est unique : toucher une option la sélectionne. On passe à la suite après 350 ms, ou tout de suite avec « Suivante » si l'item demande plusieurs gestes (ordre, sélection).

**Sur PC :**
- la ville occupe tout l'écran ;
- un panneau latéral de 420 px est ancré à droite ;
- la caméra décale la parcelle au centre de la zone visible, à gauche du panneau ;
- la navigation dans la ville est figée pendant le test, pour éviter de se perdre.

**Types d'items, avec leur alternative accessible :**

| Type | Geste | Alternative |
|---|---|---|
| Vrai / faux justifié | 2 ou 3 boutons | — |
| Repérer la phrase inventée | Toucher la phrase dans le texte | Chaque phrase est un bouton focusable |
| Choisir la meilleure demande | Boutons-cartes | — |
| Situation de bureau | Boutons | — |
| Remettre dans l'ordre | Glisser des cartes | Boutons ↑ ↓ sur chaque carte, et clavier |

### 2.3 La progression, sans chiffres stressants
- **La progression, c'est la ville.** Une parcelle se remplit à chaque passage, et l'on voit les fondations avancer en vue d'ensemble.
- **La phase est nommée en mots** en tête de feuille : « Les fondations », « Les étages », puis « Dernière touche » pour les 3 derniers items.
- Pas de « question 7 sur 24 » : le total varie, et un compteur angoisse.
- Seule mention de temps : « encore 3 min environ », à la halte.

### 2.4 Ce qui se passe dans la ville à chaque réponse
La règle : **le même geste dans la ville, quelle que soit la réponse**, y compris « Je ne sais pas encore ».

| Moment | Ce qui se passe dans la ville | Durée |
|---|---|---|
| 1er item d'un domaine (1er tour des fondations) | La toupie coule la dalle de la parcelle | 0,6 s |
| 2e item d'un domaine (2e tour) | Les fers d'attente se dressent sur la dalle | 0,5 s |
| La halte | Grue de chantier hors champ, bruit de chantier coupé, la caméra s'élève sur les 8 parcelles | 2 s |
| Début des étages | Des échafaudages montent sur les 8 parcelles en même temps, y compris celles qui n'auront pas d'item | 1 s |
| Item adaptatif | Une planche s'ajoute à l'échafaudage de la parcelle, une lampe de chantier s'allume | 0,4 s |

- **Pas de corail pendant le test.** Le corail est réservé à la grue de la révélation.
- **Pas de son par défaut.**
- Les échafaudages montent partout au début des étages. Le fait de ne pas avoir d'item avancé dans un domaine ne se voit donc pas dans la ville.

> **Nora** — Quelqu'un remarquera que la Bibliothèque n'a pas eu de question en phase 2.
>
> **Félix** — On alterne : 8 parcelles, mais 0 à 8 items, servis dans le désordre. L'œil ne fait pas le compte. C'est un risque acceptable.

### 2.5 « Je ne sais pas encore »
- Présent sur chaque item.
- Pour le routage, il compte comme un échec : il oriente vers le départage ou vers rien.
- Il est enregistré à part pour le signal « à confirmer ».
- À partir de 2 « Je ne sais pas encore » d'affilée, une seule phrase en tête de feuille, une seule fois par test : « C'est très bien : ça nous dit exactement où commencer. »

### 2.6 La pause et la reprise
- La sauvegarde a lieu après chaque réponse, sur le compte, avec une copie locale en secours.
- **« Pause »** ramène à la ville figée (dalles visibles), avec la pilule « Reprendre les fondations ».
- **Le retour** se fait sur la même ville, avec la caméra sur la prochaine parcelle et ce texte : « On reprend où tu en étais. »
  - Les réponses sont gardées 30 jours.
  - Au-delà, on propose de recommencer ou de garder ce qui est fait.
- **Une pause pendant les étages** équivaut à la sortie de la halte. On propose « Voir ma ville maintenant » : les items restants deviennent des confirmations dans les bâtiments.
- **Une pause avant la fin des fondations**, quand chaque domaine a au moins 1 réponse, propose aussi « Voir ma ville maintenant ». Dans ce cas, la révélation est construite bas (voir §3).

### 2.7 « Je pars de zéro »
- Accessible à l'accueil, et dans le menu Pause.
- Confirmation : « Toutes les parcelles seront à ouvrir. Tu pourras passer le test quand tu veux, à l'Hôtel de ville. »
- Résultat :
  - les 8 dalles sont coulées d'un coup, sans révélation ;
  - la grue va à la Bibliothèque (C1) ;
  - en cas de sortie en cours de test, les domaines déjà testés gardent leur résultat.
- Par domaine : dans le Hall de chaque bâtiment, le lien « Je préfère repartir de zéro ici » passe les notions présumées en « à découvrir ».
  - C'est la seule baisse autorisée, parce que c'est la personne qui la décide.
  - Visuellement, la bâche part et l'étage devient échafaudage : il ne disparaît pas.

### 2.8 L'accessibilité
**Lecteur d'écran :**
- la ville est décorative pendant le test (`aria-hidden`) ;
- une région `aria-live="polite"` annonce de façon neutre : « Dalle coulée : Bibliothèque. »

**Clavier :**
- touches 1 à 4 pour les options, la dernière étant toujours « Je ne sais pas encore » ;
- Entrée pour « Suivante », Retour arrière pour « Précédente », Échap pour « Pause » ;
- le focus revient sur la consigne à chaque item.

**Texte :**
- Atkinson Hyperlegible ;
- zoom à 200 % sans perte : la bande ville se réduit à 20 %, puis disparaît sous 360 px de haut ;
- contraste AA, y compris sur les boutons-cartes.

**Temps :**
- aucune limite ;
- le signal « réponse en moins de 4 s » est désactivé quand le lecteur d'écran ou la navigation au clavier sont détectés, pour éviter les faux signaux.

**Langage :** phrases courtes, pas de jargon non défini. Un terme du lexique peut se toucher pour en voir la définition.

### 2.9 Animations réduites
Ce mode suit le réglage du système (`prefers-reduced-motion`) ou celui de l'avatar :
- pas de vol de caméra, mais des coupes nettes ;
- dalles, fers et échafaudages apparaissent en fondu de 200 ms ;
- la révélation devient un fondu unique vers la ville finale, suivi de la carte ;
- le bouton « Passer l'animation » reste présent dans tous les modes.

### 2.10 L'item écrit avec le coach (facultatif)
Il est proposé après la carte de restitution, pas avant : la récompense n'est pas retardée.

**L'entrée, au Bureau des courriers :** « Envie d'essayer le coach ? Réécris cette demande, 2 min. Ça ne change pas ta ville. »

**Le déroulé :**
- détecteur de données personnelles ;
- annotations sur les 4 critères ;
- pas de chat.

**En cas de panne :** la grille d'auto-évaluation prend le relais.

---

## 3. La restitution : « la révélation »

### 3.1 Du résultat à la ville
> **Nora** — Le tableau v1 donne quatre niveaux, de Découverte à Maîtrise. Mais dans la ville, Maîtrise veut dire « tout le domaine », couronnement compris. Un item avancé réussi ne le prouve pas.
>
> **Félix** — Alors le test plafonne à Pratique. Le couronnement ne se gagne qu'en construisant.

| Parcours dans le domaine | Niveau affiché | Dans la ville | États des notions |
|---|---|---|---|
| 0/2, ou « je pars de zéro » | À ouvrir | Dalle, panneau de chantier, mât et emblème | Toutes à découvrir |
| 1/2 et départage raté | Découverte, à confirmer | Rez-de-chaussée (avec sa signature) sous bâche | La notion de l'item réussi est présumée, le reste est à découvrir |
| 1/2 et départage réussi, ou 2/2 et avancé raté | Bases, à confirmer | Rez-de-chaussée + 1 étage sous bâche | Les notions d'entrée (F) sont présumées, les I et A sont à découvrir |
| 2/2 et avancé réussi | Pratique, à confirmer | Rez-de-chaussée + 2 étages sous bâche, sans couronnement | F présumées, plus les prérequis de la notion avancée testée (règle des prérequis) |

**Les états :**
- **Acquise** : fenêtre allumée, façade nue. Ce n'est jamais le cas à la sortie du test : une notion devient acquise par une séance ou par une vérification éclair de 2 min.
- **Présumée** : sous bâche claire, translucide, la structure reste lisible.
- **À découvrir** : rien au-dessus de ce qui est construit, ou étage à venir.

**Signal faible**, dans les trois cas de la v1 (beaucoup de « je ne sais pas », un avancé réussi avec la base ratée, des réponses de moins de 4 s) : **on construit au niveau inférieur.** Le signal est noté « à revoir » dans le Registre, et une confirmation est proposée à la première visite. Mieux vaut une ville qui monte qu'une bâche qu'il faudrait retirer.

**Une confirmation ratée ne fait jamais baisser la ville.** La bâche est retirée et l'étage devient échafaudage, c'est-à-dire du chantier en cours. La silhouette reste la même.

**Les domaines particuliers :**
- La Fabrique (X) n'a pas de notion F : ses « notions d'entrée » sont X1 et X3.
- Le Laboratoire (V) n'a qu'une notion F (V1) : ses notions d'entrée sont V1 et V3.
- C'est à aligner avec les auteurs des items et avec les 16 notions jouables de la bêta.

### 3.2 La séquence dans la ville (environ 12 s, passable à tout moment)
1. **La poussière retombe.** Les échafaudages s'abaissent et la caméra monte en vue d'ensemble, en 1,5 s.
2. **Les bâtiments montent un par un**, du plus bas au plus haut. On finit donc sur une force.
   - Les parcelles « à ouvrir » reçoivent leur panneau.
   - Chaque bâtiment monte en 1,2 s, avec 0,4 s de décalage entre deux bâtiments.
   - Son étiquette (pictogramme et nom) s'affiche pendant qu'il monte.
3. **Les bâches tombent sur les étages présumés**, comme un drap posé, en 0,8 s.
4. **La grue corail entre** et se pose sur le bâtiment de départ. La caméra s'en approche à mi-distance (2 s).
5. **La carte de restitution monte** : feuille sur téléphone, panneau sur PC.

En animations réduites : un fondu vers l'étape 4, puis la carte.

### 3.3 La carte « Ta ville aujourd'hui »
Tout est en mots : pas de score, pas de note globale. La médiane reste dans le Registre, pour l'export.

- **Tes forces** (1 ou 2 bâtiments, les plus hauts) : « Vérifier et Protéger : tu as déjà les bons réflexes. »
- **Ton angle mort** (un seul) : le domaine le plus bas. En cas d'égalité, Protéger passe d'abord, puis Vérifier, parce que ce sont les risques réels. Exemple : « Bien demander : c'est là que tu gagneras le plus vite. »
- **Par où on commence** : la notion de la grue. Exemple : « Courriers · Objectif et contexte · 7 min », avec les boutons « Commencer » et « Plus tard ».
- **À confirmer** : « Certains étages sont sous bâche : on pense que tu sais. Une vérification de 2 min par étage, quand tu passes devant. »
- **Pour poser toutes les bases** : « environ 1 h 30, en séances de 7 min ».
  - Calcul : (notions d'entrée à découvrir × 7 min) + (notions présumées × 2 min), arrondi aux 10 min.
  - En bêta, le calcul porte sur les 16 notions d'entrée.
- **Liens :**
  - « Voir le détail par bâtiment », vers le Registre ;
  - « Ça ne me ressemble pas », qui ouvre « repartir de zéro ici » par domaine, ou « refaire le test plus tard ».
- **Ensuite** : l'invitation au coach (2.10).

### 3.4 Où va la grue en premier : la règle
La grue va à **la notion d'entrée, ni acquise ni présumée, qui débloque le plus de notions** dans le graphe des prérequis.
- **En cas d'égalité :** le domaine le plus bas, puis l'ordre fixe C, P, V, D, F, M, E, X.
- **Jamais sur un étage sous bâche** : une confirmation est une proposition, pas un chantier.
- **Exception sécurité :** si Protéger est « à ouvrir », P2 (« collable, à anonymiser, jamais ») passe en tête dès la deuxième séance au plus tard.
- **Si toutes les notions d'entrée sont présumées :** la grue va à la première notion I du domaine le plus bas.

Exemples :
- C1 ou C3, qui débloquent F1, F2, D1 et P2, l'emportent presque toujours quand ils sont à découvrir ;
- quand C est présumé : D1 ou V1.

---

## 4. Le retest

> **Félix** — Pas de « Refaire le test » qui traîne dans un menu. Un retest, c'est un événement dans la ville : une inspection.
>
> **Nora** — Et une inspection ne démolit jamais rien. Ce qu'elle confirme, elle le confirme. Ce qu'elle ne confirme pas, elle le laisse en chantier.

### 4.1 Le mini-test par domaine : « la visite de chantier »
- **Quand :** juste après qu'un bâtiment a franchi un palier grâce aux séances.
- **Où :** un casque de chantier apparaît sur le perron du bâtiment. C'est une notification sous forme d'événement, comme les autres.
- **Quoi :** 3 items sur les notions du **palier suivant**, tirés des variantes de la banque. Durée : 2 min environ.
- **Effet :**
  - **réussi** : l'étage suivant monte directement sous bâche, et l'on saute les séances de ces notions ;
  - **raté** : rien ne bouge, et la grue construit cet étage normalement ;
  - texte : « On construit cet étage ensemble. »
- **Facultatif :** le casque reste 7 jours, puis se range dans le Hall, onglet Notions.

### 4.2 Le retest complet : « l'inspection générale » (à 6-8 semaines)
- **Où :** une lettre à en-tête est posée sur les marches de l'Hôtel de ville, et l'Hôtel de ville hisse un fanion.
- **Quoi :**
  - même format que A′, avec d'autres variantes d'items ;
  - environ 8 à 10 min ;
  - la halte est disponible ;
  - les domaines déjà au niveau Maîtrise acquis sont exclus.
- **Effet, toujours vers le haut :**
  - une notion présumée réussie perd sa bâche et devient acquise ;
  - une notion à découvrir réussie monte sous bâche ;
  - une notion acquise ratée se couvre de lierre (à rafraîchir), sans perte de hauteur ;
  - une notion présumée ratée voit sa bâche devenir échafaudage, sans perte de hauteur.
- **La restitution :** un fondu sur les seuls bâtiments qui changent, puis une carte « Ce qui a bougé depuis le [date] », en mots :
  - « La Chambre forte a perdu sa bâche. »
  - « Un peu de lierre sur la Presse : 3 min pour le retirer. »
- **Report :** la lettre se reporte d'un geste (« Plus tard »), et elle est reproposée une seule fois.
- **Ce qui n'est pas un retest :** les micro-questions du Fil comptent comme révisions (`referentiel-v2.md` §2).

### 4.3 Les règles communes
- **Jamais de régression affichée** : pas de hauteur perdue, pas de message « tu as baissé ».
- Les seules baisses possibles viennent de la personne elle-même (« repartir de zéro ici »).
- **Pas de comparaison avec un score passé**, seulement des faits sur la ville.
- **Les données des retests** servent au calibrage, anonymisées, comme pour le test initial.

---

## 5. Les questions bloquantes pour le fondateur
1. **Le format :** A′ (« chantier complet » avec halte, recommandé), B ou C ? Ce choix conditionne le développement et le protocole du pilote.
2. **L'honnêteté avant l'effet.** Le lendemain du test, une ville est plutôt basse et **sous bâches**. Le test ne donne jamais de couronnement ni d'étage « acquis ». Le fondateur accepte-t-il cette révélation moins spectaculaire ? L'alternative serait de montrer des étages « finis » qu'il faudrait parfois rendre au chantier, ce qui contredit « jamais de régression ».

---

## 6. À faire ensuite
- **Prototype :** reprendre le flux A′ dans `prototypes/app-ville.html` :
  - halte ;
  - fers d'attente et échafaudages neutres ;
  - bâches ;
  - règle de la grue ;
  - carte de restitution ;
  - casque et lettre de l'inspection.
- **Avec les auteurs des items :**
  - les notions d'entrée de X et de V ;
  - 2 à 3 variantes par item pour les retests ;
  - la règle d'ordre des items adaptatifs.
- **Avec Claire (RGPD) :** valider le dépliant de l'accueil et l'usage anonymisé des réponses pour le calibrage.
- **Mesures du pilote :**
  - taux d'abandon par phase ;
  - choix à la halte ;
  - part de « Je ne sais pas encore » ;
  - taux de confirmation des bâches à 2 semaines ;
  - test de lecture en 10 s (au moins 4 sur 5).

## Décisions du fondateur (3 décembre) et intégration
- **Format A′.** Les 16 items de base, puis une halte (« monter les échafaudages » ou « voir ma ville maintenant »), puis les items adaptatifs : l'avancé si 2/2, le départage si 1/2.
- **Une ville révélée modeste.** Tous les étages issus du test sont sous bâche, et le test ne monte pas au-delà de Pratique. Une vérification éclair retire la bâche, et c'est elle qui donne les permis de rénovation.

Ce que contient `prototypes/app-ville.html` :
- **Les 32 items de `test-items.md`.** Les options des QCM sont mélangées. Les deux autres types : la phrase à toucher, et l'ordre à composer en touchant les cartes, sans glisser-déposer. « Je ne sais pas encore » et « Je pars de zéro » sont proposés partout.
- **Dans la ville.** Une dalle est coulée à chaque item de base, et des échafaudages montent sur les 8 parcelles à la halte.
- **La notation des codes 0 à 3**, avec trois règles :
  - la preuve l'emporte sur l'inférence ;
  - la règle de rapidité (moins de 4 s, ou 6 s pour un item avec support) fait construire un cran plus bas et marque le domaine « à revoir » ;
  - « Je ne sais pas encore » ne baisse jamais la ville une seconde fois.
- **La révélation.** Les bâtiments montent du plus bas au plus haut, puis la grue se pose sur la première notion d'entrée à découvrir : le domaine le plus bas, puis l'ordre C, P, V, D, F, M, E, X, et P2 passe en tête si Protéger est à ouvrir.
- **La carte « Ta ville aujourd'hui ».** Forces, angle mort, par où on commencer, étages à confirmer, et durée pour poser les bases (7 min par notion d'entrée à découvrir, 2 min par notion présumée). Le détail par bâtiment, avec les phrases de restitution, est à l'Hôtel de ville.
- **L'item écrit W-1 aux Courriers**, avec le coach simulé sur la grille 0-2 et une « version possible ».

Pas encore intégré :
- la règle R2 (incohérence de prérequis entre domaines) ;
- la pause et la reprise sur 30 jours ;
- les variantes de retest ;
- le casque de chantier (mini-tests) ;
- l'inspection à 6-8 semaines.
