# Voix et microcopy d'Émile

*Proposition du 11/12/2026, à valider par le fondateur. Sources : `principes-missions.md`, `identite.md` (Émile v1), `programme-v3.md`, prototype `prototypes/atelier/` (app.js, engine.js, mission-cr.js).*

La demande : « un peu de fun, des sous-titres sous les contenus et sous les niveaux, mais pro ». La réponse tient en une idée : **le titre informe, le sous-titre sourit.** Les titres, boutons et messages d'erreur restent nets. Le sous-titre, la note d'Émile et les états vides portent la personnalité.

Conventions : tutoiement, masculin générique. `{prénom}`, `{n}` et les autres accolades sont des variables. Ce qui est entre [crochets] est à confirmer avant mise en ligne.

---

## 1. Charte de ton

### Les 8 règles

| # | On fait | On ne fait jamais |
|---|---|---|
| 1 | **L'humour éclaire le sujet.** La pointe porte sur l'IA, sur les travers du travail de bureau ou sur la situation, et elle aide à comprendre (« Elle a de l'aplomb. Toi, tu as tes sources. »). | Une blague sur l'utilisateur. Une blague qui n'apprend rien. |
| 2 | **Une seule pointe par écran.** Elle va dans le sous-titre ou dans la note d'Émile. | De l'humour dans un bouton, un message d'erreur, un texte juridique ou une consigne d'exercice. |
| 3 | **Concret et chiffré.** Phrases courtes, verbes d'action, vrais nombres (5 min, 3 sessions, 7 phrases). | Des superlatifs vides (« incroyable », « révolutionnaire », « booste ta productivité »). |
| 4 | **Émile parle d'égal à égal**, comme un collègue expérimenté : il constate, puis il propose. Une note fait 2 phrases au plus et elle est signée. | Condescendance (« c'est facile », « il suffit de », « simple, non ? »), paternalisme (« bravo champion », « tu es génial »), culpabilisation (« tu as perdu ta série »). |
| 5 | **Des mots d'esprit légers, ou rien.** Une image juste vaut mieux qu'un calembour. | Des jeux de mots lourds (« prompt-itude », « IA-tus », « Émile-ionnaire »), des mèmes, des références qui vieilliront dans six mois. |
| 6 | **Le français d'abord.** À l'écran, on dit *demande* ou *consigne*, *tableau de bord*, *e-mail*. On garde les vrais termes du métier (*agent*, *skill*, *MCP*) et on les explique en une phrase (principe 10). | Des anglicismes gratuits : *checker*, *feedback*, *booster*, *level up*, *streak*, *onboarding* à l'écran. |
| 7 | **Le seul signe d'Émile est son « É ».** La personnalité passe par les mots, le trait ondulé et le tampon. | Des emoji en série. On n'en met aucun dans l'interface, et au plus un dans un e-mail. |
| 8 | **La progression rassure.** Un score ne baisse pas, une semaine manquée ne se rattrape pas : on repart, c'est tout. | Les mécanismes anxiogènes à la Duolingo (compte à rebours, « Émile est triste », notification de reproche). |

**Petit lexique maison** (à tenir partout) : une *mission* (pas une leçon), un *tampon* (pas un badge), la *boîte à outils*, le *bureau* (le tableau de bord de la direction A), une *consigne* (ce qu'on colle dans l'IA), un *parcours* (pas un module à l'écran).

> Point à trancher : le programme v3 écrit « Prompt "avocat du diable" » ou « Prompt d'extraction » dans les noms d'outils. Je propose « Consigne "avocat du diable" » à l'écran, et le mot *prompt* une seule fois, expliqué, dans la mission « Assemble ta demande ».

### 3 exemples avant / après tirés du prototype

**1. Boîte à outils vide** (`app.js`, `showDashboard`)
- Avant : « Les outils que tu emportes en mission apparaîtront ici. »
- Après : « Ta boîte est encore vide. Chaque mission y range un outil : la première commence à la remplir. »
- Pourquoi : l'état vide devient une promesse concrète au lieu d'une notice.

**2. Écran de correction** (`showCorrection`)
- Avant : titre « La correction ». Note : « Regarde les passages qui t'ont aidé à trancher. Tu pourras refaire ce geste dans ton prochain compte rendu. »
- Après : titre « Le débrief ». Sous-titre : « Ce qui tenait, ce qui était inventé, et comment le voir venir. » Note d'Émile : « Clique une phrase : je te montre la ligne de tes notes qui tranche. »
- Pourquoi : le principe 5 dit qu'« Émile coache, il ne corrige pas ». Le mot « correction » le contredisait.

**3. Résultat de la demande réparée** (`renderOutput`)
- Avant : « Aucune information inventée »
- Après : « Zéro invention. Ce compte rendu peut partir. »
- Pourquoi : on dit la conséquence pour le travail, pas seulement le constat technique.

---

## 2. Les 5 niveaux

### Les noms

**Recommandation : garder 4 noms sur 5 et remplacer « Usage » par « Pratique ».**

| Actuel | Proposé | Raison |
|---|---|---|
| Découverte | **Découverte** | Clair, et il ne juge personne. |
| Usage | **Pratique** | « Usage » sonne comme une notice. « Pratique » rejoint la phrase de marque : « Ton compagnon de pratique pour l'IA ». |
| Autonome | **Autonome** | C'est exactement la promesse du produit. |
| Avancé | **Avancé** | Neutre, mais on le comprend sans explication. Le sous-titre apporte le relief. |
| Référent | **Référent** | Un vrai rôle en entreprise : la personne qu'on vient voir. C'est le meilleur des cinq. |

*Option B, non recommandée :* nommer des profils (Curieux, Pratiquant, Autonome, Aguerri, Référent). C'est plus incarné, mais « Curieux » peut sonner débutant et l'ensemble mélange les registres.

> Conflit à régler si « Pratique » est retenu : `engine.js` affiche aussi un état par domaine, « En pratique » (`À découvrir / En cours / En pratique / Acquis`), sur l'écran de fin. Je propose de renommer ces états **« À découvrir / Entamé / Rodé / Acquis »** pour éviter deux sens du même mot.

### Sous-titres et descriptions (2 variantes chacun)

**Découverte**
- Sous-titre A : *Tu soulèves le capot. Rien ne peut casser.*
- Sous-titre B : *Ce qu'elle fait, ce qu'elle invente, et pourquoi.*
- Description : Tu comprends comment l'IA fabrique ses réponses et tu lances tes premières demandes utiles, sur de vrais cas de bureau.

**Pratique**
- Sous-titre A : *Tu t'en sers pour de vrai, plus seulement pour voir.*
- Sous-titre B : *Dix minutes gagnées par-ci, un mail réglé par-là.*
- Description : L'IA entre dans ta semaine. Tu formules des demandes précises et tu vérifies ce qu'elle te rend avant de l'envoyer.

**Autonome**
- Sous-titre A : *Tu sais quoi lui confier, et quoi garder pour toi.*
- Sous-titre B : *Tu n'attends plus le tuto.*
- Description : Tu choisis l'outil et le réglage qui conviennent à la tâche, tu protèges tes données et tu ranges tes meilleures consignes pour les réutiliser.

**Avancé**
- Sous-titre A : *Tu ne poses plus des questions, tu confies des dossiers.*
- Sous-titre B : *De « réponds-moi » à « occupe-t'en ».*
- Description : Tu délègues des tâches à plusieurs étapes à des agents. Tu décides où placer les contrôles humains et tu construis tes propres outils.

**Référent**
- Sous-titre A : *Quand un collègue demande « tu ferais comment ? », c'est à toi qu'il le demande.*
- Sous-titre B : *Tu ne suis plus l'IA : tu aides les autres à la suivre.*
- Description : Tu montres les bons usages autour de toi, tu testes les nouveaux outils en dix minutes et tu fais la part entre fait, promesse et marketing.

Affichage proposé dans le panneau « Ton niveau » : le nom en grand, le sous-titre en Newsreader italique dessous, et la description seulement au survol ou au toucher.

---

## 3. Les 8 parcours (2 variantes de sous-titre)

| Parcours | Variante A | Variante B |
|---|---|---|
| **P1. Comment ça marche** | *Elle ne sait pas, elle prédit. Et ça change tout.* | *Ce qui se passe derrière la réponse, en clair.* |
| **P2. Choisir et régler son outil** | *Le bon outil, bien réglé, et autorisé chez toi.* | *Avant de partir, on règle les rétros.* |
| **P3. Bien demander** | *Moins de « fais-moi un truc », plus de résultats.* | *Parle-lui comme à un collègue brillant qui arrive tout juste.* |
| **P4. Vérifier et protéger** | *Elle a de l'aplomb. Toi, tu as tes sources.* | *Ce qu'on vérifie, et ce qu'on ne colle jamais.* |
| **P5. Les super-pouvoirs** | *Ce que ton outil sait faire et que personne ne t'a montré.* | *Dicter, chercher, transformer une photo en tableau.* |
| **P6. Agents : déléguer** | *Déléguer à une IA, c'est d'abord bien briefer.* | *Elle ne répond plus : elle s'en occupe. Sous ton contrôle.* |
| **P7. Construire ses outils** | *Ce que tu refais chaque lundi, une IA peut le faire à ta place.* | *Ton assistant, ta skill, ton appli : fait maison.* |
| **P8. Ton métier et ta veille** | *Ton travail à toi, pas un cas d'école.* | *Suivre l'IA en 10 minutes par semaine, pas 10 heures.* |

Mes préférées : P1 A, P2 A, P3 B, P4 A, P5 A, P6 A, P7 A, P8 B.

---

## 4. Tableau de bord

### En-tête
- Salutation (déjà en place) : « Bonjour, {prénom} ! »
- Variante selon l'heure : « Bonsoir, {prénom}. » après 18 h. Le lundi matin : « Bonjour, {prénom}. Nouvelle semaine, trois cases vides. »
- Note d'Émile : garder la logique actuelle (`dashboardGreeting`) et resserrer les phrases :
  - « Déjà {n} sessions cette semaine. » devient « {n} sessions cette semaine. On garde le rythme ? »
  - « Tu peux ressortir « {outil} » de ta boîte à outils. » reste tel quel.
  - « Tu as fait le tour des missions disponibles. » devient « Tu as tout fait. Les prochaines missions sont en atelier. »

### Sous-titres des sections

| Section | Titre | Sous-titre A | Sous-titre B |
|---|---|---|---|
| Reprendre | Reprendre | *Là où tu t'étais arrêté.* | *5 minutes, et c'est dans la boîte.* |
| Ta semaine | Ta semaine | *Trois sessions courtes valent mieux qu'un marathon.* | *L'objectif : 3 sessions. Le reste, c'est du bonus.* |
| Ton niveau | Ton niveau | *Il ne baisse jamais. Il monte à chaque mission.* | *Le sous-titre du niveau en cours* (voir §2) |
| Tes parcours | Tes parcours | *8 chemins, un seul ordre : le tien.* | *Commence où ça t'aide, pas où ça commence.* |
| Boîte à outils | Boîte à outils | *Tout ce que tu as emporté, prêt à copier.* | *Tes consignes testées, à portée de main.* |
| Conseil du jour | Le conseil du jour d'Émile | *Trente secondes, une habitude.* | *À lire avant ton prochain café.* |
| Tampons (vue C) | Tes tampons de réussite | *Un tampon au premier module réussi de chaque parcours.* | *Huit parcours, huit tampons. Ils ne s'achètent pas.* |

« Ton niveau, il ne baisse jamais » reprend la promesse de la page score (« Ce score ne baisse jamais. Il monte à chaque mission. ») : même promesse partout.

### États vides

| Où | Texte |
|---|---|
| Reprendre, aucune mission disponible | **Tu es à jour.** *Les prochaines missions sont en atelier. En attendant, ressors un outil de ta boîte.* |
| Reprendre, premier passage | **Ta première mission t'attend.** *5 minutes, un vrai cas de bureau, un outil à emporter.* |
| Boîte à outils vide | Ta boîte est encore vide. Chaque mission y range un outil : la première commence à la remplir. |
| Tes parcours, rien de fait | 0 module terminé. Le meilleur moment pour commencer, c'est maintenant. |
| Parcours sans mission disponible | Ce parcours arrive bientôt. Émile y travaille. |
| Tampons, aucun gagné | Pas encore de tampon. Le premier tombe à ta première mission réussie. |
| Statut de module « Plus tard » | Plus tard. *Hors bêta, il arrive dans une prochaine version.* |
| Statut « Bientôt (bêta) » | Bientôt. *Inclus dans la bêta, en cours d'écriture.* |

### Messages de série (objectif de 3 sessions par semaine)

À placer sous les 3 cases-tampons de « Ta semaine ».

| État | Variante A | Variante B |
|---|---|---|
| 0 / 3 | Semaine neuve. Cinq minutes suffisent pour remplir la première case. | Trois cases vides, cinq minutes chacune. |
| 1 / 3 | Première case remplie. C'est souvent la plus difficile. | C'est lancé. Deux de plus et ta semaine est bouclée. |
| 2 / 3 | Plus qu'une session pour boucler ta semaine. | Deux sur trois. La dernière est à portée de pause café. |
| 3 / 3 | Semaine bouclée. Tout ce qui suit est du bonus. | Objectif atteint. On ne t'en demande pas plus, mais on ne t'arrête pas. |
| 4 / 3 et plus | {n} sessions cette semaine. Tu prends de l'avance. | Au-delà de l'objectif. Ta boîte à outils te remercie. |
| Lundi après une semaine à 0 | Nouvelle semaine, compteur à zéro. On reprend tranquillement ? | La semaine dernière est passée. Celle-ci commence maintenant. |

Libellé accessible de la jauge : « Objectif de la semaine : {n} sessions sur 3 ».

### Libellés de boutons

| Actuel | Proposé | Note |
|---|---|---|
| Commencer (carte Reprendre) | **Lancer la mission** | Avec « 5 min » à côté, en méta. |
| Commencer (liste d'un parcours) | **Commencer** | Inchangé : la liste est dense, un mot suffit. |
| Retour au tableau de bord | **Retour au bureau** | Cohérent avec la direction A, « Le bureau d'Émile ». |
| Copier | **Copier** → « Copié » | Inchangé : c'est une action, pas de place pour l'humour. |
| Nom du parcours (bouton) | Inchangé | |

---

## 5. Mission (« Un compte rendu fiable »)

### Étapes : barre de progression et sous-titres d'écran

La barre garde des mots courts. Chaque écran gagne un sous-titre sous le titre.

| Étape (barre) | Titre d'écran | Sous-titre |
|---|---|---|
| Enjeu | {titre de la mission} | *Le compte rendu part dans 10 minutes. L'IA l'a écrit. Toi, tu le signes.* |
| Vérifier | Vérifie le compte rendu | *Une phrase à la fois. Tes notes font foi.* |
| Débrief *(ex-« Corriger » pour la correction)* | Le débrief | *Ce qui tenait, ce qui était inventé, et comment le voir venir.* |
| Réparer | Répare la demande | *L'IA n'a pas déraillé toute seule : la consigne lui laissait le champ libre.* |
| Emporter | Range ta consigne | *Testée, réglée, prête à resservir.* |
| Essayer | Refais-le dans ton outil | *Même geste, ton outil, tes vraies notes.* |
| Fin | Mission bouclée | *Une idée retenue, un outil emporté.* |

> Le prototype a 6 étapes (« Enjeu, Vérifier, Corriger, Emporter, Essayer, Fin ») et l'écran de correction est rattaché à « Vérifier ». Proposition pour la barre : **Enjeu · Vérifier · Réparer · Emporter · Essayer · Fin**, avec le débrief en fin d'étape « Vérifier ».

Notes d'Émile par écran (2 phrases au plus, signées) :
- Enjeu : « L'IA a transformé une intention en décision. Tu vas apprendre à le voir, puis à l'empêcher. » (déjà dans les données, à garder)
- Vérifier : « Pour chaque phrase, cherche la ligne de tes notes qui tranche. Pas de ligne ? C'est déjà une réponse. »
- Confiance (« Tu es sûr ? ») : garder la question. Options : *Sûr* · *Plutôt* · *Pas sûr*.
- Réparer : « Coche des blocs, relance, regarde ce qui change. Tu as droit à l'erreur, c'est fait pour. »
- Emporter : « Garde-la sous la main. À ta prochaine réunion, tu n'auras qu'à changer les notes. »
- Essayer : « Colle, lance, puis reviens avec le résultat sous les yeux. On vérifie ensemble. »

Calibrage de la confiance (`calibration` dans app.js), réécrit :
- Trop sûr : « Tu étais sûr, et deux phrases t'ont échappé. C'est le piège de l'aplomb : il est contagieux. La prochaine fois, relie chaque choix à une ligne de tes notes. »
- Trop prudent : « Tu doutais, et pourtant tu avais vu juste. Tes indices étaient bons : fie-toi à eux. »

### Messages de score (7 phrases à classer)

| Score | Titre | Note d'Émile |
|---|---|---|
| **Bas** (0 à 3 / 7) | {score} / 7. L'IA a été convaincante. | « Normal : elle écrit avec aplomb, c'est tout le piège. Regarde les phrases signalées, puis rejoue : la deuxième lecture va deux fois plus vite. » |
| **Moyen** (4 à 5 / 7) | {score} / 7. Bon œil. | « Tu as vu l'essentiel. Celle qui t'a échappé est la plus courante : un détail précis que personne n'a jamais dit. » |
| **Presque** (6 / 7) | 6 / 7. À une phrase du sans-faute. | « Une seule t'a échappé. Regarde laquelle : c'est souvent le chiffre qui a l'air le plus sérieux. » |
| **Parfait** (7 / 7) | 7 / 7. Rien ne t'a échappé. | « Pas même le séminaire à Lisbonne. Ce compte rendu, tu peux le signer. » |

Version générique du parfait, pour les autres missions : « Sans faute. L'IA n'a rien pu glisser. »

Ligne de bilan (remplace « {n} pièges : {x} repérés, {y} manqués ») : « **{n} inventions cachées : {x} démasquées, {y} passées entre les mailles.** » Sans aucun piège manqué : « **{n} inventions cachées, toutes démasquées.** »

Verdicts sur chaque phrase : *Repéré* · *Bien classée* · *Passé inaperçu* (au lieu de « Manqué ») · *À revoir*.

Résultat de la demande réparée :
- Réussi : « Zéro invention. Ce compte rendu peut partir. »
- Pas encore : « Encore {n} invention(s). Un bloc de plus devrait suffire. »
- Titre du retour : « L'effet de tes consignes » (inchangé, il est clair).

### Tampon

**Tampon gagné**
- Titre : « Tampon « Vérifier » gagné. »
- Sous-titre A : *Il rejoint ta collection, sur ton bureau.*
- Sous-titre B : *Celui-là, tu l'as gagné phrase par phrase.*
- Note d'Émile : « Le réflexe est pris : la source d'abord, l'IA ensuite. »

**Tampon raté de peu** (un point sous le seuil, seuil [à fixer, par exemple 6 / 7])
- Titre : « À une phrase du tampon. »
- Sous-titre A : *Tu sais maintenant où regarder. Deux minutes suffisent.*
- Sous-titre B : *Le tampon t'attend. Les pièges, tu les connais.*
- Note d'Émile : « Rejoue la vérification seule : tu gardes ta consigne et ta progression. »

**Tampon raté** (plus loin du seuil)
- « Pas de tampon cette fois. Mais tu repars avec ta consigne, et c'est elle qui compte au bureau. »

**Bouton rejouer**
- Principal : **Retenter le tampon**
- Variante : **Rejouer (2 min)**
- Lien secondaire : « Plus tard, retour au bureau »

### Autres libellés de la mission

| Actuel | Proposé |
|---|---|
| Voir la correction | **Voir le débrief** |
| Corriger la demande | **Réparer la demande** |
| Relancer | **Relancer l'IA** |
| Ajuster les blocs | Ajuster les blocs (inchangé) |
| Emporter ma consigne | **Ranger dans ma boîte** |
| Passer à l'essai | **Essayer pour de vrai** |
| Choisis ton outil | Choisis ton outil (inchangé) |
| À vérifier à ton retour | **Au retour, trois questions** |
| Terminer la mission | Terminer la mission (inchangé) |
| Ce que tu as repéré | **Ton tableau de chasse** |
| Ta progression | Ta progression (inchangé) |
| Consulter les notes / Fermer les notes | Inchangés |
| « Consigne copiée, colle-la dans l'outil » | « Copié. Colle-la dans {outil}. » |

---

## 6. Inscription express et tour de chauffe

Le parcours : **accueil → compte (30 s) → tour de chauffe (3 min, facultatif) → résultat → bureau.**
Le test s'appelle **« le tour de chauffe »** : il a l'air d'un jeu, il dit sa durée, et il ne promet pas de diplôme.

### Écran d'accueil

- Titre : **Apprends à te servir de l'IA au travail. Cinq minutes à la fois.**
- Sous-titre : Des missions courtes sur de vrais cas de bureau : un compte rendu, un mail, un tableau. À chaque fois, tu repars avec un outil prêt à servir.
- Note d'Émile : « Je suis Émile. Je ne fais pas de cours : on pratique, et je t'accompagne pendant que tu fais. »
- Bouton principal : **Créer mon compte** (avec, à côté, « 30 secondes »)
- Lien : J'ai déjà un compte
- Réassurance (3 points courts) :
  - 5 minutes par mission, pas une de plus.
  - ChatGPT, Claude, Le Chat, Gemini, Copilot : tu gardes ton outil.
  - [Gratuit pendant la bêta, à confirmer.]

Variante de titre : **L'IA au travail, par la pratique. Pas par les slides.**

### Inscription (prénom + e-mail, ou Google / Apple)

- Titre : **On commence par les présentations.**
- Sous-titre : Ton prénom et ton e-mail, et c'est tout.
- Boutons :
  - **Continuer avec Google**
  - **Continuer avec Apple**
  - séparateur « ou »
- Champ 1 : **Ton prénom**. Exemple affiché : « Sacha ». Aide : « C'est comme ça qu'Émile t'appellera. »
- Champ 2 : **Ton e-mail**. Exemple : « sacha@exemple.fr ». Aide : « Pour retrouver ta progression sur tous tes appareils. »
- Bouton : **Continuer**
- Mention : En continuant, tu acceptes les [conditions d'utilisation] et la [politique de confidentialité]. Pas de newsletter sans ton accord.

Messages d'erreur (nets, sans humour) :
- Prénom vide : « Un prénom suffit, même un surnom. »
- E-mail invalide : « Cette adresse semble incomplète. Vérifie le @ et la fin (.fr, .com…). »
- E-mail déjà utilisé : « Cette adresse a déjà un compte. Se connecter ? »
- Échec Google / Apple : « La connexion n'a pas abouti. Réessaie, ou utilise ton e-mail. »

Si le compte se confirme par lien magique [mode de connexion à confirmer] :
- Titre : **Regarde ta boîte de réception.**
- Texte : Un lien t'attend à {e-mail}. Il est valable [15 minutes].
- Liens : Renvoyer le lien · Changer d'adresse

### Intro du tour de chauffe

- Titre : **Le tour de chauffe**
- Sous-titre : *6 situations, 3 minutes. Pas une note : un point de départ.*
- Texte : Si tu sais déjà faire, on ne te le fera pas refaire. Le tour de chauffe peut valider les premiers niveaux. Les suivants se gagnent en mission.
- Note d'Émile : « Pas de piège. Si tu ne sais pas, dis-le : c'est une réponse utile, pas un aveu. »
- Bouton principal : **Lancer le tour de chauffe**
- Lien : Passer et commencer au niveau Découverte

Pendant le jeu :
- Progression : « Situation {n} sur 6 »
- Dans chaque question, une réponse « Je ne m'en sers pas encore pour ça » (reprise de la page score, ce choix sans jugement a fait ses preuves).
- Pas de verdict après chaque réponse. Un seul jalon, à mi-parcours : « À mi-chemin. Encore 90 secondes. »
- Lien discret : « Arrêter et commencer au niveau Découverte »

### Résultat : « Tu démarres au niveau X »

Le test valide **au plus Autonome**. Avancé et Référent ne se gagnent qu'en mission.

Structure : titre + sous-titre du niveau (§2) + note d'Émile + bouton.

**Découverte**
- Titre : **Tu démarres au niveau Découverte.**
- Sous-titre : *Bonne nouvelle : aucune mauvaise habitude à défaire.*
- Note d'Émile : « On commence par comprendre pourquoi l'IA invente. C'est la base de tout le reste, et ça prend 5 minutes. »

**Pratique**
- Titre : **Tu démarres au niveau Pratique.**
- Sous-titre : *Le niveau Découverte est validé. On ne te fera pas réviser ce que tu sais.*
- Note d'Émile : « Tu demandes déjà avec du contexte. Ton prochain cap : vérifier ce que l'IA affirme avec aplomb. On commence par là ? »

**Autonome** (plafond du test)
- Titre : **Tu démarres au niveau Autonome.**
- Sous-titre : *C'est le plus haut qu'on puisse valider en 3 minutes. Pour la suite, il faudra le prouver sur pièces.*
- Note d'Émile : « Tu as de bons réflexes. Je te propose de passer aux agents : c'est là que tu gagneras le plus de temps. »

Éléments communs :
- Ligne de méta : « {n} niveaux validés sur 5 · les suivants se gagnent en mission »
- Bouton principal : **Voir ma première mission**
- Lien : Aller à mon bureau
- Mention : Tu n'es pas d'accord ? Tu peux changer de niveau de départ dans tes réglages.

---

## Annexe : textes inchangés

Ces textes sont justes et on ne les touche pas : « Ton compagnon de pratique pour l'IA. », « Bonjour, {prénom} ! », « Tu es sûr ? », « Tu sauras… », « Ce que tu emportes », « Avant / Après », « Refais-le dans ton outil », « L'effet de tes consignes », les données de la mission CR (enjeu, notes, explications « why »).
