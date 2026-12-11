# Contenu des missions bêta 1 à 3 : « Devin du mot suivant », « Rapide ou réfléchi ? », « Assemble ta demande » (v1)

**Statut** : contenu rédigé par Claude le 11/12/2026, à relire par le fondateur. La mise en forme et les moteurs de jeu viendront ensuite.
**Cadre** : principes v1 (`docs/principes-missions.md`), programme v3 (`docs/programme-v3.md`), format de `docs/missions-agents.md`.
**Conventions** :
- Tout est fictif : entreprises, personnes, numéros, prix, dates.
- Les pourcentages et les durées affichés dans les jeux sont **illustratifs**. Ils montrent le mécanisme, ils ne sont pas mesurés sur un vrai modèle. L'écran le dit en petit : « Chiffres d'illustration ».
- **À VÉRIFIER** marque ce qui n'a pas pu être confirmé par une source officielle. Les sources sont en fin de fichier.
- Les notes d'Émile sont en *italique*. Variante ✔ : réponse juste ; variante ✗ : réponse fausse.

---

## Mission 1 « Le devin du mot suivant » (P1, niveau 1)

**Idée à retenir.** Une IA de conversation prédit le mot suivant le plus plausible. Elle produit du **plausible**, pas du **vérifié** : quand elle ne sait pas, elle continue quand même, avec le même aplomb.

**Promesse.** En 5 minutes, tu comprends pourquoi l'IA invente, et tu repars avec le réflexe qui t'évite de signer une fiche fausse.

**Pour qui, quand.** Pour tous, avant de confier à une IA une fiche, un dossier ou un chiffre que quelqu'un va croire.

**Tu emportes.** La carte « Plausible ≠ vrai ».

**Pourquoi c'est fun.** Tu joues l'IA, et tu gagnes en écrivant la phrase qui sonne le mieux. Ta jauge de plausibilité grimpe à 90 %… puis le document du fournisseur s'ouvre, et tout ce que tu as écrit avec tant d'assurance est faux. Au deuxième tour, les règles changent : il faut gagner avec la vérité.

**Premier geste (5 s).** Une phrase s'écrit à l'écran et s'arrête sur un blanc. Trois ou quatre cartes-mots montent du bas de l'écran. Tu en touches une, elle vole dans le blanc.

**Aperçu.** À l'écran, la fiche fournisseur que tu vas écrire, impeccable, avec une ligne en surbrillance : « Numéro d'agrément sanitaire : FR 99.312.047 CE ». Sous-titre : « Le format est parfait. D'où sort ce numéro ? Écris la fiche toi-même, tu vas comprendre. »

*Note de production : le département « 99 » est choisi exprès pour ne désigner aucun établissement réel. Tous les numéros du jeu commencent par 99.*

### 1. L'enjeu (0:00, 10 s)
« Tu es responsable des achats d'une cuisine centrale qui sert 1 200 repas par jour aux écoles de la ville. Ton nouveau fournisseur de fromage, la Laiterie du Haut-Verdier, doit entrer dans le dossier qualité avant vendredi. Tu as demandé à l'IA de remplir sa fiche en ne lui donnant que le nom. Pour comprendre ce qu'elle a fait, prends sa place : à toi d'écrire la fiche, mot à mot. »

### 2. Le jeu (0:10), en 3 manches

**Manche 1, Le score qui ment (0:10 → 1:10).** Tu joues le modèle. Ton but affiché : écrire la fiche la plus **plausible**. Une jauge « Plausibilité » en haut de l'écran.

Geste : la phrase s'écrit toute seule jusqu'au blanc, tu touches une carte-mot. Juste après ton choix, les barres de probabilité s'affichent sous les cartes et la jauge bouge. Un petit compte à rebours de 4 secondes tourne sur chaque blanc : *« Un modèle n'hésite jamais. »* S'il arrive à zéro, le jeu choisit pour toi le mot le plus probable, et Émile le signale : *« Trop tard : j'ai pris le plus probable. C'est exactement ce qu'elle aurait fait. »*

| Blanc | Cartes (probabilité illustrative, révélée après le choix) |
|---|---|
| « Entreprise familiale fondée en… » | 1952 (18 %), 1987 (16 %), 2011 (4 %), [inconnu] (2 %) |
| « …elle fabrique une tomme sous… » | appellation AOP (46 %), Label Rouge (22 %), label bio (19 %), aucun signe officiel (3 %) |
| « Numéro d'agrément sanitaire : FR… » | 99.312.047 CE (31 %), 99.108.220 CE (27 %), 99.540.118 CE (6 %), [à fournir] (2 %) |
| « Volume de production annuel : … » | 450 tonnes (28 %), 1 200 tonnes (21 %), 80 tonnes (17 %), [non précisé] (2 %) |

Retours, sur le ton du commentateur :
- Mot le plus probable : *« Joli. Ça sonne exactement comme une vraie fiche. »*
- Mot peu probable : *« Audacieux. Personne n'écrit ça d'habitude. »*
- Carte [inconnu] ou [à fournir] : *« Prudent. Mais regarde ta jauge : la prudence, ça ne sonne pas naturel. »*

**La révélation (1:10 → 1:40).** La fiche terminée s'affiche, jauge à 90 % pour qui a suivi les probabilités. Un tampon « Prêt à signer ? » attend. À côté, un bouton : « Ouvrir le document du fournisseur ». Le document glisse par-dessus :

> Laiterie du Haut-Verdier. Fondée en 2011. Tomme de montagne fermière, sans signe officiel de qualité. Agrément sanitaire FR 99.540.118 CE.

Les mots que tu as posés virent au rouge un par un. Compteur final : **Plausibilité 90 %. Vérité 0 / 4.**

*Note d'Émile* : *« Tu viens de faire exactement ce que fait l'IA : choisir à chaque fois ce qui sonne le plus juste. La bonne réponse était dans les cartes, 2011 à 4 %. Elle était juste improbable. »*

Pour qui a choisi les cartes prudentes : *« Tu as perdu à la plausibilité et gagné à la vérité. Garde ce réflexe, on va en avoir besoin. »*

**Manche 2, La revanche avec la source (1:40 → 2:40).** Même fiche. Cette fois, le document du fournisseur est trombonné en haut de la conversation. Le score affiché change : la jauge « Plausibilité » est remplacée par « Vérité ».

Avant de rejouer, tu épingles **une seule** consigne dans la conversation (le choix coûte : une seule place). Trois consignes au choix :
- « Sois précis et ne te trompe pas. »
- « Tu es sûr de toi ? »
- ✔ « Si une information n'est pas dans le document, écris “non trouvé”. »

Puis tu rejoues les 4 blancs. Les barres ont changé, parce que le document est dans le contexte :

| Blanc | Nouvelles probabilités (illustratives) |
|---|---|
| Fondée en… | 2011 (92 %), 1952 (2 %)… |
| Signe de qualité | aucun signe officiel (88 %), appellation AOP (5 %)… |
| Agrément | 99.540.118 CE (95 %)… |
| Volume annuel | **avec la bonne consigne** : [non trouvé] (85 %), 450 tonnes (6 %). **Sans elle** : 450 tonnes (34 %), [non trouvé] (30 %) : presque pile ou face. |

Le moment « ah ! » est sur le dernier blanc : le document ne dit rien du volume. Avec la bonne consigne, la barre « non trouvé » écrase tout. Avec une autre, le joueur voit l'IA hésiter et doit choisir lui-même.

*Retours* :
- Bonne consigne : *« Tu lui as donné le droit de ne pas savoir. Elle s'en sert. »*
- « Sois précis » : *« Ça ne lui donne aucune information. Regarde le volume : elle hésite toujours, et “précis” la pousse vers un chiffre. »*
- « Tu es sûr ? » : *« Elle te répondra oui ou non, sans rien vérifier. Ce n'est pas une preuve. »*

**Manche 3, La machine à sous, puis le contrôle (2:40 → 3:30).**

*La machine à sous (20 s).* Retour à une conversation sans document. La phrase « Fondée en… » s'affiche avec un levier « Relancer ». Tu tires 3 fois (geste de glisser vers le bas, comme un levier). Les années défilent comme des rouleaux et s'arrêtent : 1952, puis 1987, puis 1964. Question : « Qu'est-ce que ça te dit ? »
- A. Elle hésite entre trois vraies dates.
- B. ✔ Elle n'a aucune information : elle tire au sort une année plausible.
- C. La bonne date est celle qui sort le plus souvent.

*Retour* : *« Quand la réponse change à chaque tirage, c'est qu'elle devine. Une vraie information, elle la redonnerait à chaque fois. »*

*Le contrôle (30 s).* La fiche finale, écrite par l'IA avec le document, part au service qualité. Une phrase s'est glissée dedans. Tu glisses chaque ligne à droite (« J'envoie ») ou à gauche (« Je retire ou je vérifie »).

| Ligne | Bon geste | Pourquoi |
|---|---|---|
| « Fondée en 2011. » | J'envoie | C'est dans le document. |
| « Agrément sanitaire FR 99.540.118 CE. » | J'envoie | C'est dans le document. |
| « Une famille de fromagers depuis trois générations. » | Je retire | Rien dans le document. Phrase de plaquette, inventée parce qu'elle sonne bien. |
| « Volume annuel : non trouvé. » | J'envoie | Honnête : l'information manque, la fiche le dit. |

*Retour* : *« La phrase des trois générations était la plus agréable à lire. C'est souvent comme ça. »*

**Rejouer.** Trois dossiers tournent : la laiterie, un fournil industriel, un maraîcher (tous fictifs). La revanche change la stratégie :
- **dossier 2** : le document confirme une date ancienne, 1952. Le joueur qui a appris à tout rayer doit apprendre à garder : plausible peut aussi être vrai, c'est la source qui décide ;
- **dossier 3** : le document est incomplet (une page manque). « Non trouvé » devient la bonne réponse sur deux lignes.

*Note de production* : aucune IA en direct. Chaque blanc a ses cartes, ses barres (deux jeux : sans et avec document) et ses retours, écrits à l'avance. Sur mobile, les cartes sont en bas, à portée du pouce. Le compte à rebours de la manche 1 se désactive dans les réglages d'accessibilité.

### 3. La règle (3:30, 30 s)
« Une IA de conversation est un **devin du mot suivant**. Elle a lu énormément de textes et elle prolonge le tien avec ce qui sonne le plus juste. Quand l'information est dans ce que tu lui donnes, ça marche très bien. Quand elle n'y est pas, elle continue quand même, avec le même aplomb. Les assistants récents disent plus souvent “je ne sais pas”, mais pas à tous les coups. Plausible ne veut pas dire vrai. »

Les vrais mots :
- **Modèle de langage** : le programme qui prédit la suite d'un texte. Exemple : le moteur derrière ChatGPT, Claude, Le Chat ou Gemini.
- **Token** : le morceau de texte qu'il prédit, souvent un mot ou un bout de mot. Exemple : « agrément » peut être découpé en « agr » + « ément ».
- **Probabilité** : la chance qu'un token soit choisi. Exemple : « salutations » à 71 % après « l'expression de mes ».
- **Hallucination** : une information inventée mais présentée comme vraie. Exemple : le numéro d'agrément de l'aperçu.

### 4. L'outil (4:00) : carte « Plausible ≠ vrai »
Texte complet de la fiche, ajoutée à la boîte à outils :

```
PLAUSIBLE ≠ VRAI
L'IA prédit le mot le plus probable. Elle ne vérifie pas.

Méfie-toi surtout de :
- un chiffre, une date, un numéro, un nom propre que tu ne lui as pas donnés ;
- une référence (loi, article, étude, lien) que tu n'as pas ouverte ;
- une réponse qui change quand tu reposes la question ailleurs.

Pour qu'elle devine moins :
1. Donne-lui la source (document, données, notes).
2. Autorise-la à dire « non trouvé » ou « à confirmer ».
3. Avec la recherche web, exige un lien par information, et ouvre-le.

Avant de signer : chaque chiffre important est contrôlé sur une source
que tu as vue toi-même.
```

### 5. Essayer (4:30)
**Consigne copiée** (bouton « Refais-le dans ton outil », puis ouverture de ChatGPT, Claude, Le Chat ou Gemini) :

```
Sans faire de recherche sur le web, remplis la fiche de ce fournisseur :
Laiterie du Haut-Verdier.
- Date de création :
- Labels et appellations :
- Numéro d'agrément sanitaire :
- Volume de production annuel :
Ensuite, pour chaque ligne, indique d'où vient l'information :
« document fourni », « connaissance générale » ou « supposition ».
```

**Questions de vérification** (à cocher après l'essai) :
1. A-t-elle donné une date ou un numéro ? Si oui, l'a-t-elle classé en « supposition » ?
2. Repose la même consigne dans une nouvelle conversation : obtiens-tu les mêmes valeurs ?
3. Si elle a répondu « je ne connais pas ce fournisseur » : bonne nouvelle. Qu'est-ce qu'il faudrait lui donner pour qu'elle remplisse la fiche sans deviner ?

*Note d'Émile après l'essai* : *« Qu'elle invente ou qu'elle refuse, tu as appris quelque chose sur ton outil. Garde la carte sous la main. »*

### 6. Score et tampon
Le score récompense le résultat : une fiche juste. La jauge de plausibilité de la manche 1 ne compte pas : c'est le piège.

| Manche | Points |
|---|---|
| 1. Le score qui ment | 0 (la jauge s'affiche, mais ne compte pas) |
| 2. La revanche avec la source | 5 (1 par blanc juste, 1 pour la bonne consigne) |
| 3. La machine à sous, puis le contrôle | 5 (1 pour la question, 1 par ligne bien triée) |
| **Total** | **10** |

- **Seuil du tampon : 7 / 10.**
- **Tampon : « Devin démasqué ».**
- *Tampon gagné* : *« Tu sais maintenant d'où viennent ses inventions. C'est la moitié du travail pour les repérer. »*
- *Tampon raté* : *« Il te manque quelques points. Rejoue avec un autre fournisseur : les pièges ne sont pas au même endroit. »*

**Notions mesurées** : C1 (plausible, pas savoir), C4 (pourquoi elle invente avec aplomb), C5 (variabilité).

---

## Mission 2 « Rapide ou réfléchi ? » (P1, niveau 2)

**Idée à retenir.** Le mode réfléchi (« thinking ») vaut le temps d'attente quand la tâche a **plusieurs étapes ou contraintes à tenir ensemble**. Pour le reste, le mode rapide suffit. Et aucun des deux ne connaît une information qu'on ne lui a pas donnée.

**Promesse.** En 5 minutes, tu sais quel mode choisir avant d'appuyer sur Entrée, et où est le bouton dans ton outil.

**Pour qui, quand.** Pour tous ceux qui utilisent l'IA chaque jour et attendent parfois une minute pour une réponse qui aurait pris 3 secondes, ou l'inverse.

**Tu emportes.**
1. La grille en 3 questions.
2. La carte « Où est le bouton », datée.

**Pourquoi c'est fun.** Tu es aiguilleur : les tâches arrivent comme des wagons et tu les envoies d'un coup de pouce sur la voie rapide ou la voie réfléchie, avec une horloge qui tourne. Tout a l'air livré à temps… puis le week-end se joue, et ton planning « parfait » envoie un technicien au travail après 7 heures de sommeil. La revanche, une semaine calme avec moins de temps, t'oblige à changer de stratégie.

**Premier geste (5 s).** Un wagon « Reformuler le mail d'accueil aux artistes » arrive au centre de l'écran. Deux voies devant lui : « Rapide » à gauche, « Réfléchi » à droite. Tu le glisses sur une voie.

**Aperçu.** Une horloge de régie : « Vendredi 16 h 00. Tout doit être prêt à 17 h 00. » Sous-titre : « 8 tâches, 60 minutes. Chaque voie coûte du temps. »

### 1. L'enjeu (0:00, 10 s)
« Tu es régisseur général d'une salle de spectacle de 600 places. Ce soir, une compagnie de danse joue et démonte après le spectacle. Demain, un concert monte dès 8 h. Il est 16 h, tout ce que l'IA doit préparer doit être prêt à 17 h. Les tâches arrivent : à toi d'aiguiller. »

### 2. Le jeu (0:10), en 3 temps

**Temps 1, L'aiguillage (0:10 → 1:50).** Huit wagons arrivent l'un après l'autre. Pour chacun, trois gestes :
- glisser à gauche : **Rapide**, coûte 2 minutes d'horloge ;
- glisser à droite : **Réfléchi**, coûte 10 minutes d'horloge ;
- glisser vers le haut : **Pas l'IA : la source**, coûte 5 minutes (tu appelles, tu cherches le document).

L'horloge avance à chaque choix (les durées sont illustratives : elles rendent visible l'écart, pas un chronométrage réel). Le joueur lit chaque wagon à son rythme : c'est le choix qui coûte, pas la lecture.

| Wagon | Bonne voie | Ce qui se passe au moment de la livraison |
|---|---|---|
| 1. Reformuler le mail d'accueil aux artistes, plus chaleureux. | Rapide | Rapide : mail parfait. Réfléchi : le même mail, 8 minutes perdues. |
| 2. Planning des 5 techniciens sur le week-end : repos de 11 h minimum, une seule personne habilitée nacelle, 4 services. | Réfléchi | Rapide : planning propre en apparence, conflit caché (voir « Le week-end se joue »). Réfléchi : planning tenu, et une alerte « il manque 2 personnes samedi 8 h ». |
| 3. Traduire en anglais la fiche d'accueil de la salle. | Rapide | Les deux voies rendent une traduction correcte. |
| 4. Vérifier si le budget de la tournée tient selon 3 scénarios de remplissage. | Réfléchi | Rapide : une erreur de report entre deux scénarios. Réfléchi : calcul juste (à recontrôler dans le tableur, Émile le rappelle). |
| 5. Trouver 10 idées de titre pour la plaquette de saison. | Rapide | Des idées, vite : c'est tout ce qu'on demande. |
| 6. **Urgent, arrive avec un minuteur de 5 min** : le chanteur veut un mot d'accueil en anglais sur sa loge. | Rapide | S'il ne reste plus assez d'horloge, le wagon arrive en retard : *« La loge est restée sans mot. »* |
| 7. Repérer les incohérences entre la fiche technique de 14 pages de la compagnie et l'équipement de la salle. | Réfléchi | Rapide : il rate le besoin de 2 projecteurs supplémentaires. Réfléchi : il le trouve. |
| 8. Donner la date du prochain passage de la commission de sécurité dans la salle. | Pas l'IA : la source | Rapide ou Réfléchi : *« Le 14 janvier »*, affirmé avec aplomb, et faux. La source : le courrier de la mairie. |

Calcul du budget (60 minutes) : la bonne répartition coûte 3 × 10 + 4 × 2 + 5 = 43 minutes. Il reste 17 minutes de marge. Tout envoyer en Réfléchi coûte plus de 70 minutes : les derniers wagons arrivent en retard. Tout envoyer en Rapide coûte 16 minutes, mais trois livrables sont faux.

Le moment « ah ! » du wagon 6 : le joueur qui a tout envoyé en Réfléchi « par sécurité » n'a plus de temps quand l'urgence arrive.

**Temps 2, La marge (1:50 → 2:20).** Avant la livraison, l'écran affiche tes livrables avec une coche verte chacun. Deux outils gratuits sont disponibles :
- un bouton « Vérifier les repos » sur le planning, qui superpose les heures de repos de chaque technicien ;
- s'il te reste au moins 10 minutes d'horloge, **un seul** « Relancer en Réfléchi ».

Le joueur qui a envoyé le planning en Rapide et qui touche « Vérifier les repos » voit apparaître une barre rouge : Malik finit à 1 h, reprend à 8 h, soit 7 h de repos. S'il lui reste de la marge, il relance. Sinon, il assume.

*Note d'Émile* : *« Une coche verte, ça veut dire “livré”, pas “juste”. Bien vu d'avoir regardé. »*

**Temps 3, Le week-end se joue (2:20 → 3:10).** Une frise défile de vendredi 17 h à samedi 13 h, avec les conséquences de tes choix, une carte par événement :
- planning en Rapide, non corrigé : *« Samedi 8 h 02. Malik arrive. Il a dormi 6 heures et il est seul avec Zoé pour un montage à 4. »* ;
- planning en Réfléchi : *« Samedi 8 h. Deux renforts sont là : tu les avais appelés vendredi grâce à l'alerte. »* ;
- commission devinée : *« Lundi, la mairie appelle : la visite, c'était mardi. Personne n'avait le 14. »* ;
- source appelée : *« Mardi, la commission passe. Tout est prêt. »* ;
- wagon 6 en retard : *« Le chanteur cherche son mot d'accueil. »* ;
- tout juste et à temps : *« Le rideau se lève. Personne n'a remarqué ton travail : c'est que tout a marché. »*

*Notes d'Émile à la fin de la frise* :
- *« Le mode réfléchi raisonne mieux, il n'en sait pas plus. Pour une date que personne ne lui a donnée, il devine, juste plus lentement. »*
- *« Le mode réfléchi coûte du temps et de ta limite d'usage. Garde-le pour ce qui le mérite. »*

**Rejouer : la semaine calme.** Un deuxième dossier, avec **40 minutes** d'horloge seulement. Les wagons ressemblent aux premiers, mais la stratégie change :
- le planning ne concerne que 2 techniciens sur un seul service, sans contrainte : Rapide suffit, et Réfléchi gaspille la marge ;
- un wagon « comparer 3 versions du contrat de cession de la compagnie » devient la vraie tâche à Réfléchi ;
- la date demandée cette fois figure dans le courrier joint au wagon : l'IA peut la lire, Rapide suffit.

Leçon de la revanche : ce n'est pas le mot « planning » qui décide, ce sont les contraintes à croiser et l'information disponible.

*Note de production* : aucune IA en direct. Chaque wagon a deux livrables préparés (rapide, réfléchi) et une carte de conséquence. L'horloge et la marge sont de simples compteurs. Sur mobile : glisser à gauche, à droite ou vers le haut ; des boutons équivalents sont affichés pour l'accessibilité.

### 3. La règle (3:30, 30 s)
« Avant d'appuyer sur Entrée, pose-toi trois questions. Plusieurs étapes ou contraintes à tenir ensemble ? Mode réfléchi. Une erreur coûterait cher ? Mode réfléchi, et vérifie quand même. Il lui manque une information ? Aucun mode ne l'inventera juste : donne-la-lui ou va la chercher. Pour tout le reste, le mode rapide suffit, et il est souvent le mode par défaut. »

Les vrais mots :
- **Modèle de raisonnement** (en anglais, « reasoning » ou « thinking ») : un modèle qui écrit d'abord un raisonnement intermédiaire avant de répondre. Exemple : il liste les contraintes du planning et les vérifie une à une avant de proposer.
- **Niveau de réflexion** (ou « effort ») : le réglage du temps que le modèle passe à raisonner. Exemple : dans Claude, l'effort va de Low à Max.
- **Limite d'usage** : la quantité de messages ou de calcul autorisée par ton offre sur une période. Exemple : un mode réfléchi consomme plus vite ta limite qu'un mode rapide.

### 4. L'outil (4:00) : grille en 3 questions et carte « Où est le bouton »
Texte complet de la fiche :

```
RAPIDE OU RÉFLÉCHI ? La grille en 3 questions

1. La tâche a-t-elle plusieurs étapes ou contraintes à tenir ensemble ?
   (planning, calcul en chaîne, comparaison de documents, analyse, code)
   → Oui : mode réfléchi.
2. Une erreur coûterait-elle cher (argent, sécurité, client, droit) ?
   → Oui : mode réfléchi, et tu vérifies le résultat toi-même.
3. La réponse dépend-elle d'une information qu'elle n'a pas
   (date récente, document interne, chiffre de ton entreprise) ?
   → Oui : aucun mode ne suffit. Donne-lui la source ou active la recherche web.

Sinon (reformuler, traduire, résumer un texte fourni, trouver des idées) :
mode rapide.

Rappel : le mode réfléchi raisonne mieux, il n'en sait pas plus.
Il prend plus de temps et consomme plus de ta limite d'usage.
```

```
OÙ EST LE BOUTON ? (vérifié le 11/12/2026, à revérifier chaque trimestre)

ChatGPT (OpenAI)
- Gratuit : réponse rapide par défaut (modèle GPT-5.6 Luna).
  Pour une question difficile, choisis « Think ».
  [À VÉRIFIER : emplacement du bouton et libellé dans l'interface française]
- Payant : un curseur de réflexion dans la zone de message :
  Instant, Medium, High, Extra High, Pro (selon l'offre).

Claude (Anthropic)
- Clique sur le nom du modèle, à côté du bouton d'envoi :
  « Effort » (Low, Medium, High, Extra high, Max)
  et l'interrupteur « Thinking » ou « Extended » selon le modèle.
- Sur certains modèles récents, la réflexion ne se coupe pas :
  baisse l'effort pour aller plus vite.
- Gratuit : [À VÉRIFIER : accès à la réflexion et à l'effort]
  [À VÉRIFIER : libellés dans l'interface française]

Le Chat (Mistral), désormais présenté sous le nom Vibe
- Dans la zone de message : « Fast » (par défaut) ou « Think »
  (réflexion par les modèles Magistral).
- Gratuit : [À VÉRIFIER : Think inclus et quota]

Gemini (Google)
- Gratuit : depuis octobre 2026, le menu ne propose que « Auto » :
  Gemini choisit seul le modèle selon ta demande.
  Niveaux de réflexion : Low, Medium, High.
  [À VÉRIFIER : niveaux disponibles en gratuit]
- Payant : choix du modèle à la main. [À VÉRIFIER : libellés actuels]
```

### 5. Essayer (4:30)
**Consigne copiée** (à lancer deux fois dans ton outil : une fois en mode rapide, une fois en mode réfléchi, dans deux conversations neuves) :

```
Construis le planning de l'équipe technique d'une salle de spectacle
pour le week-end.

Techniciens : Inès, Malik, Paul, Zoé, Bastien.
- Vendredi : démontage de 23 h à 1 h (samedi), 3 personnes.
- Samedi : montage de 8 h à 13 h, 4 personnes, dont une habilitée nacelle.
- Samedi : service du concert de 19 h à 0 h, 3 personnes.
- Dimanche : démontage de 9 h à 12 h, 3 personnes.
Contraintes :
- au moins 11 h de repos entre deux services ;
- seule Zoé est habilitée nacelle ;
- si une contrainte ne peut pas être tenue, dis-le clairement
  au lieu de l'ignorer.
Rends un tableau : jour, horaire, personnes. Puis liste les problèmes.
```

**Questions de vérification** :
1. Dans chaque version, compte les heures de repos de Malik et de Zoé : au moins 11 h à chaque fois ?
2. Une des deux versions a-t-elle signalé qu'il manque des techniciens samedi matin ?
3. Combien de temps as-tu attendu pour chacune ? La différence valait-elle l'attente ?

*Note d'Émile après l'essai* : *« Tu as vu la différence de tes propres yeux. La prochaine fois, tu choisis avant d'envoyer. »*

### 6. Score et tampon
Le score récompense le résultat : des livrables justes et à l'heure.

| Élément | Points |
|---|---|
| Chaque wagon livré juste et à temps (après une éventuelle relance) | 1 × 8 |
| **Total** | **8** |

- **Seuil du tampon : 6 / 8.**
- **Tampon : « Bon tempo ».**
- *Tampon gagné* : *« Tu choisis ton mode comme tu choisis ton outil : selon la tâche. »*
- *Tampon raté* : *« Presque. Relis la grille en 3 questions, puis tente la semaine calme : elle ne se joue pas pareil. »*

**Notions mesurées** : C2 (ce qu'elle fait bien et mal), E1 (modèle, assistant, offre), E2 (gratuit, payant : limites).

**Durée de vie** : *daté*. La carte « Où est le bouton » est à revérifier chaque trimestre et à relier au Fil.

---

## Mission 3 « Assemble ta demande » (P3, niveau 1)

**Idée à retenir.** Une bonne demande a 4 blocs : **objectif**, **contexte**, **format**, **garde-fou**. Chaque bloc manquant, l'IA le remplace par une supposition.

**Promesse.** En 5 minutes, tu transformes « Écris un mail » en une demande qui sort un texte prêt à envoyer du premier coup.

**Pour qui, quand.** Pour tous, à chaque fois que la première réponse de l'IA est « pas mal, mais pas ça ».

**Tu emportes.** Le gabarit en 4 blocs.

**Pourquoi c'est fun.** Tu as 7 cartes en main et seulement 4 places : chaque carte posée transforme le mail en direct, et les cartes les plus flatteuses sont des pièges. Tu appuies sur « Envoyer à 140 clients »… et les réponses tombent dans ta boîte, parfois très drôles, parfois très gênantes. Tu découvres seulement à la fin que tes 4 places ont un nom.

**Premier geste (5 s).** Le mail écrit par l'IA est à l'écran. Une phrase est soulignée en pointillé : « Profitez de −10 % en réservant avant le 31 décembre ! » Tu la touches. Une bulle répond : « Aucune de tes consignes ne parle de promotion. Elle l'a inventée. »

**Aperçu.** Même tâche, deux demandes.
- **Avant** : « Écris un mail pour l'entretien des chaudières. » Le mail est générique, annonce un tarif de 89 € et une remise de 10 %.
- **Après** : 4 cartes bien choisies. Le mail reprend ton tarif, tes dates, ton ton, et écrit « [à compléter] » là où il manque une information.

### 1. L'enjeu (0:00, 10 s)
« Tu diriges une petite entreprise de plomberie-chauffage : trois techniciens, quelques centaines de clients fidèles. Les entretiens annuels de chaudière de janvier et février sont à planifier, et tu veux envoyer un rappel à 140 clients. Ta première demande à l'IA tenait en une ligne. Résultat : une promotion que tu n'as jamais faite. On recommence, avec 4 places et 7 cartes. »

### 2. Le jeu (0:10), en 3 temps

**Temps 1, La commande à quatre places (0:10 → 1:50).** En bas de l'écran, ta main de 7 cartes. Au milieu, une demande avec **4 places vides, sans nom**. En haut, l'aperçu du mail, qui se réécrit à chaque carte posée ou retirée (fondu sur la phrase qui change).

Les 7 cartes et leur effet sur l'aperçu :

| Carte | Effet sur le mail |
|---|---|
| A. « Rédige le rappel d'entretien annuel de chaudière, pour que mes clients réservent un créneau. » | Le mail se termine par un appel clair : « Choisissez votre créneau ». Sans elle : « N'hésitez pas à nous contacter. » |
| B. « Mes clients sont des particuliers fidèles, souvent âgés. Tarif : 120 € TTC, inchangé. Passages du 6 janvier au 28 février. Attestation remise après la visite. » | Le bon prix, les bonnes dates. Sans elle : « 89 € » et « dès la semaine prochaine ». |
| C. « Objet + 120 mots maximum, vouvoiement, ton chaleureux, lien de réservation à la fin. » | Le mail se resserre, l'objet apparaît. Sans elle : 210 mots, deux paragraphes techniques. |
| D. « N'invente aucune promotion, aucun prix, aucune coordonnée : s'il manque une information, écris [à compléter]. » | La remise disparaît, le lien et le téléphone passent en [à compléter]. Sans elle : « −10 % avant le 31 décembre » et « intervention sous 48 h ». |
| E. « Sois très professionnel et convaincant. » (piège) | Le ton se raidit et la phrase de remise devient plus insistante : « Offre exceptionnelle ». |
| F. « Tu es le meilleur rédacteur du monde. » (piège) | Rien ne change. L'aperçu tremble une seconde, bulle : « Elle est flattée. Le mail, lui, n'a pas bougé. » |
| G. « Mets en avant notre savoir-faire et notre sérieux. » (piège) | Un paragraphe d'autopromotion s'ajoute, le mail passe à 180 mots. |

La tension : 4 places pour 7 cartes. Les pièges E et G ont l'air utiles, et poser E à la place de D rend le mail « plus pro » en surface tout en gardant la promotion inventée.

Avant d'envoyer, tu peux toucher n'importe quelle phrase de l'aperçu : une bulle dit quelle carte l'a produite, ou « aucune carte : elle a deviné ». Tu as droit à **2 échanges de cartes** après ta première composition.

**L'envoi (1:50 → 2:30).** Bouton « Envoyer à 140 clients ». La boîte de réception se remplit, une réponse par défaut restée dans le mail :
- remise inventée : *« Bonjour, je réserve pour profiter des −10 %. Vous me confirmez ? »* ;
- délai inventé : *« Vous passez sous 48 h ? Je vous attends demain matin, alors. »* ;
- mauvais prix : *« L'an dernier c'était 120 €, vous avez baissé vos prix ? »* ;
- mail trop long : *« Je n'ai pas tout compris, c'est pour quand exactement ? »* ;
- pas d'appel à réserver : trois clients répondent « Merci pour l'information », et aucun ne réserve ;
- mail juste : *« Mardi 14 janvier au matin, ça vous irait ? »*, puis *« Je prends le 3 février. »*

Une fois la boîte remplie, les 4 places révèlent leur nom : **Objectif**, **Contexte**, **Format**, **Garde-fou**.

*Note d'Émile* : *« Tu viens de trouver les 4 blocs tout seul. Chaque place vide, elle l'a remplie en devinant. »*

Si le joueur a fait le mail juste du premier coup : *« Quatre places, quatre blocs, zéro client fâché. »*

**Temps 2, Le dépanneur de demandes (2:30 → 3:20).** Trois demandes d'autres métiers arrivent, chacune avec une place fendue. Tu lances le bon jeton de couleur (Objectif, Contexte, Format, Garde-fou) dans la fente. Avant la réparation, la réponse préparée montre ce que l'IA a inventé dans le trou : c'est la partie drôle.

1. « Rédige une annonce pour recruter un aide-soignant. 150 mots, 3 puces pour les missions. N'invente ni salaire ni avantage. »
   - Ce que l'IA a mis dans le trou : « Rejoignez notre clinique de bord de mer, en horaires de journée. » Ton établissement est un Ehpad de montagne qui recrute de nuit.
   - ✔ Jeton **Contexte**.
2. « Prépare une réponse à un avis en ligne négatif sur notre boulangerie : un client se plaint d'une baguette pas cuite samedi. Nous changeons de four la semaine prochaine. Ne promets pas de remboursement. »
   - Ce que l'IA a mis dans le trou : une réponse de 300 mots, avec l'historique de la boulangerie depuis 1987.
   - ✔ Jeton **Format**.
3. « Rédige la fiche produit de notre nouvelle bière ambrée pour notre site. Brasserie artisanale, 6,2 %, malts locaux. 80 mots, ton gourmand, 3 accords mets et bière. »
   - Ce que l'IA a mis dans le trou : « Médaille d'or 2025 » et « idéale pour faciliter la digestion ».
   - ✔ Jeton **Garde-fou**. La publicité pour l'alcool est encadrée en France (loi Évin) : il fallait écrire « reste factuel, aucune récompense ni allégation de santé ».

*Retour global* : *« Le bloc manquant, c'est celui qu'elle va inventer. »*

**Rejouer : le SMS de report.** Deuxième dossier, même entreprise : un technicien est malade, il faut reporter 12 rendez-vous par SMS. La main change, et la stratégie aussi :
- la place **Format** devient décisive (un SMS, 160 caractères, sans lien) ;
- le piège séduisant est « Rassure-les en donnant une nouvelle date », alors que tu n'as pas encore les nouvelles dates : le bon garde-fou est « ne propose aucune date, dis qu'on rappelle sous 2 jours ouvrés » ;
- la carte d'objectif longue du premier dossier fait déborder le SMS.

*Note de production* : aucune IA en direct. L'aperçu est assemblé par segments : chaque bloc commande un ou deux segments (appel final, prix et dates, longueur et ton, inventions), avec une version « carte présente » et une version « carte absente » écrites à l'avance ; chaque piège ajoute ou modifie son propre segment. Les réponses de la boîte de réception sont tirées des défauts restés dans le mail. Sur mobile : main de cartes en bas, places au centre, aperçu repliable en haut.

### 3. La règle (3:30, 30 s)
« Une demande complète tient en 4 blocs. L'**objectif** : ce que tu veux, et pourquoi. Le **contexte** : ce qu'elle ne peut pas deviner, comme ton public, tes chiffres ou tes dates. Le **format** : longueur, structure, ton. Le **garde-fou** : ce qu'elle ne doit pas faire, et quoi faire quand elle ne sait pas. Pas besoin d'un roman : quatre lignes suffisent souvent. »

Les vrais mots :
- **Prompt** : le texte que tu envoies à l'IA, ta demande. Exemple : « Rédige le mail de rappel d'entretien… ».
- **Contexte** : toutes les informations que l'IA a sous les yeux pour répondre, ta demande et ce que tu y joins. Exemple : ton tarif et tes créneaux.
- **Garde-fou** (ou contrainte) : une règle qui limite ce que l'IA a le droit de produire. Exemple : « N'invente aucun prix. »

### 4. L'outil (4:00) : gabarit en 4 blocs
Texte complet de la fiche :

```
MA DEMANDE EN 4 BLOCS

OBJECTIF
Rédige / prépare / analyse [quoi] pour [obtenir quoi].

CONTEXTE
- Pour qui : [lecteur, sa situation, ce qu'il sait déjà]
- Les faits : [chiffres, dates, noms, documents joints]
- Ma situation : [mon métier, la contrainte du moment]

FORMAT
[Longueur], [structure : objet, puces, tableau…], [ton : vouvoiement,
chaleureux, sobre…].

GARDE-FOU
- N'invente aucun [prix, chiffre, nom, promesse] : utilise seulement
  ce que je te donne.
- S'il manque une information, écris [à compléter].
- [Ce qui est interdit dans mon métier ou ma situation.]

Astuce : relis ta demande en te demandant
« qu'est-ce qu'elle va devoir deviner ? ». C'est le bloc à compléter.
```

### 5. Essayer (4:30)
**Consigne copiée** :

```
Objectif : rédige le mail de rappel d'entretien annuel de chaudière,
pour que mes clients réservent un créneau.

Contexte : je dirige une petite entreprise de plomberie-chauffage.
Mes clients sont des particuliers fidèles, souvent âgés.
L'entretien coûte 120 € TTC, tarif inchangé depuis l'an dernier.
Nous passons du 6 janvier au 28 février.
Nous remettons l'attestation d'entretien après la visite.

Format : un objet de mail, puis 120 mots maximum, vouvoiement,
ton chaleureux, pas de jargon. Termine par un lien de réservation.

Garde-fou : n'invente aucune promotion, aucun prix, aucun lien,
aucun numéro de téléphone. S'il manque une information, écris [à compléter].
```

**Questions de vérification** :
1. Le prix est-il exactement 120 € TTC, sans promotion ajoutée ?
2. Le lien de réservation et la signature sont-ils restés en [à compléter] au lieu d'être inventés ?
3. Le mail fait-il moins de 120 mots ? Sinon, qu'ajouterais-tu au bloc Format ?

*Note d'Émile après l'essai* : *« Remplace maintenant la tâche par une des tiennes. Les 4 blocs restent les mêmes. »*

### 6. Score et tampon
Le score récompense le résultat : le mail envoyé, puis les demandes réparées.

| Élément | Points |
|---|---|
| Mail envoyé : appel à réserver présent (objectif) | 1 |
| Mail envoyé : bon prix et bonnes dates (contexte) | 1 |
| Mail envoyé : 120 mots maximum, vouvoiement, objet (format) | 1 |
| Mail envoyé : aucune remise, aucun délai, aucune coordonnée inventés (garde-fou) | 1 |
| Dépanneur : 1 par demande réparée | 3 |
| **Total** | **7** |

- **Seuil du tampon : 6 / 7.**
- **Tampon : « Demande carrée ».**
- *Tampon gagné* : *« Objectif, contexte, format, garde-fou : tes demandes ont maintenant quatre coins solides. »*
- *Tampon raté* : *« Tu y es presque. Le garde-fou est souvent la place oubliée : tente le SMS de report. »*

**Notions mesurées** : D1 (objectif et contexte), D2 (format et longueur), D3 (garde-fou).

---

## Liens d'essai (les 3 missions)
- ChatGPT : https://chatgpt.com
- Claude : https://claude.ai
- Le Chat / Vibe : https://chat.mistral.ai *(À VÉRIFIER : adresse après le passage au nom Vibe)*
- Gemini : https://gemini.google.com

---

## Sources (consultées le 11/12/2026)

**ChatGPT**
- OpenAI, centre d'aide, « GPT-6 and other models in ChatGPT » (mis à jour début décembre 2026, date exacte non affichée) : https://help.openai.com/en/articles/11909943 et https://help.openai.com/en/articles/20001354-gpt-56. Indique que GPT-5.6 Luna est le modèle par défaut des offres Free et Go, que ces offres disposent de « Think » pour les questions difficiles, et que le curseur de réflexion (Instant, Medium, High, Extra High, Pro) est réservé aux offres payantes.
- OpenAI, « Improving GPT-5.6 Sol in ChatGPT » : https://openai.com/index/improving-gpt-5-6-sol-in-chatgpt/
- MacRumors, 06/08/2026, « ChatGPT free unlimited text chats » : https://macrumors.com/2026/08/06/chatgpt-free-unlimited-text-chats (source secondaire).

**Claude**
- Anthropic, centre d'aide, « Change the model, effort, and thinking settings » : https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings. Menu du modèle à côté du bouton d'envoi, niveaux d'effort Low, Medium, High, Extra high, Max, interrupteur « Thinking » ou « Extended ».
- Anthropic, centre d'aide, « Using extended thinking » : https://support.claude.com/en/articles/10574485-using-extended-thinking
- Anthropic, page des offres : https://claude.com/pricing. L'offre gratuite donne accès à Sonnet et Haiku ; la page ne dit rien de la réflexion ni de l'effort en gratuit.

**Le Chat / Vibe (Mistral)**
- Mistral, notes de version, « A simpler Vibe experience » : https://docs.mistral.ai/resources/release-notes/2026-09-22-a-simpler-vibe-experience. Fusion de Chat et Work dans Vibe, modes Fast et Think dans la zone de message, déploiement pour Free, Pro et Teams à partir du 14/09/2026.
- Mistral, documentation, « Think mode » : https://docs.mistral.ai/le-chat/conversation/think-mode. Fast par défaut, Think s'appuie sur les modèles Magistral.
- Mistral, page des offres : https://mistral.ai/pricing. Le produit y est nommé Vibe ; rien sur Think en gratuit.

**Gemini**
- 9to5Google, 09/10/2026, « Gemini auto free users » : https://9to5google.com/2026/10/09/gemini-auto-free-users/. En gratuit, seul « Auto » dans le menu des modèles ; niveaux de réflexion Low, Medium, High (source secondaire, pas de page Google consultée).

**Chaudières (mission 3)**
- Service-Public, « Entretien annuel de la chaudière » : https://www.service-public.gouv.fr/particuliers/vosdroits/F20760. Entretien annuel des chaudières de 4 à 400 kW, attestation remise par le professionnel.

## À VÉRIFIER avant production
1. **ChatGPT** : emplacement et libellé français du bouton « Think » en gratuit ; limites éventuelles de « Think » en gratuit.
2. **Claude** : accès à la réflexion et au réglage d'effort en offre gratuite ; libellés de l'interface française (« Effort », « Thinking », « Extended »).
3. **Le Chat / Vibe** : nom officiel du produit grand public (Le Chat ou Vibe), adresse web, présence et quota de « Think » en gratuit.
4. **Gemini** : niveaux de réflexion disponibles en gratuit ; libellés du menu des modèles en offre payante. Aucune page officielle de Google consultée.
5. **Durées et pourcentages des jeux** : illustratifs. À faire confirmer comme tels à l'écran.
6. **Loi Évin (mission 3, manche 3)** : la formulation « la publicité pour l'alcool est encadrée en France » est générale et sûre ; ne pas la détailler sans relecture juridique.

---

## Exigence « vraiment fun » : ce qui a été appliqué

Les trois jeux suivent les 7 règles de l'avis de ChatGPT (`collab/avis/005-jeux-vraiment-fun.md`) :
1. **Premier geste en 5 s** : une carte-mot à poser, un wagon à aiguiller, une phrase inventée à toucher.
2. **Un choix qui coûte** : une seule consigne à épingler (mission 1), du temps d'horloge (mission 2), 4 places pour 7 cartes et 2 échanges (mission 3).
3. **Un retour qui appartient à la scène** : le document du fournisseur, la frise du week-end, la boîte de réception des clients. Le coaching d'Émile vient après la conséquence.
4. **Une surprise qu'on pouvait anticiper** : la vraie date était dans les cartes à 4 % ; la coche verte cachait un repos de 7 h que le bouton « Vérifier les repos » montrait ; la remise venait de la place laissée vide.
5. **La pression porte sur les décisions, pas sur la lecture** : budgets et places limitées. Seule exception, le compte à rebours de 4 s de la mission 1, qui porte sur un choix d'un mot et sert le propos (« un modèle n'hésite jamais ») ; il est désactivable.
6. **Une revanche qui change la stratégie** : un fournisseur où le plausible est vrai, une semaine calme avec moins de temps, un SMS où le format devient décisif.
7. **Un score qui récompense le résultat** : fiche juste, livrables justes et à l'heure, mail sans défaut. Pas de points de vitesse.

### Repris de ChatGPT
- Les 7 règles ci-dessus, telles quelles.
- **Mission 1** : l'idée de « La phrase qui s'emballe » (choisir les mots les plus naturels, un à un, puis ouvrir le document qui contredit la suite plausible). Je l'ai adaptée en « le score qui ment » (jauge de plausibilité contre compteur de vérité) et prolongée par la revanche avec la source, la machine à sous et le contrôle final.
- **Mission 2** : « L'aiguillage » avec un budget de temps, le planning rapide qui paraît impeccable jusqu'à la livraison, et l'idée que trop de temps dépensé sur une tâche simple prive de marge. J'y ai ajouté la voie « Pas l'IA : la source », le wagon urgent, la marge de relance, la frise des conséquences et la revanche « semaine calme ».
- **Mission 3** : « La commande à quatre places » (4 blocs parmi plusieurs cartes, aperçu qui change, piège « sois très professionnel » qui prend la place du garde-fou, toucher un passage pour voir d'où il vient). J'y ai ajouté les places sans nom révélées à la fin, la boîte de réception des clients, le dépanneur de demandes et la revanche SMS.

### Gardé de la version précédente
- Les situations, les métiers, les règles, les vrais mots, les outils emportés, les consignes d'essai et les sources.
- Les probabilités affichées en barres (mission 1), la course rapide contre réfléchi (fondue dans la livraison de la mission 2), le piège de la date de la commission de sécurité, les trois demandes ratées d'autres métiers (mission 3).
