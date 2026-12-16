# Brief 028 · Programme v4 à l'écran : bureau, parcours, niveaux, cartes, Carnet, mission compte rendu v2

Branche : `chatgpt/021-integration` (worktree `/home/user/wt-021`). Ne committe pas : Claude teste dans Chromium et committe.
Pas de données personnelles, clés ni secrets.

**À lire d'abord, ils font foi :**
- `/home/user/site/docs/consignes-permanentes.md` : les règles du fondateur. Dynamisme sur chaque page, survol qui colore et ne souligne jamais, phrases courtes et un peu d'esprit, pro avant tout.
- `/home/user/site/docs/programme-v4.md` : le programme fusionné. Ta proposition 011 y est intégrée en section 0.
- `/home/user/site/collab/audits/2026-12-refonte-visuelle.md` : la spec du DA (Literata + Figtree déjà en place, tokens bleus, couleurs de parcours).

## Pourquoi

Le fondateur a trouvé l'app « moche, monotone, on ne comprend rien », avec des jeux « pour enfants de 5 ans ». La police et les couleurs sont refaites. Il reste à mettre à l'écran le nouveau programme (16 parcours, 193 missions, 15 échelons, 30 outils au Carnet) et la nouvelle mission compte rendu, qui a de vrais pièges.

## Données prêtes (Claude), à consommer sans les modifier

- `prototypes/atelier/catalogue.js` est généré depuis `docs/programme-v4.md`. Pour corriger un texte, signale-le à Claude au lieu d'éditer le fichier.
  - `EMILE_PARCOURS[16]` : `{id, name, color, accroche, famille, objectif, saurs[3], pourQui, exemple, missions[ids]}`.
  - `EMILE_CATALOGUE[193]` : `{id, parcours, title, task, level 0-4, duration, tool|null, star}`.
  - `EMILE_PALIERS[15]` : `{niveau, echelon, label, points, condition, sousTitre}`.
  - `EMILE_CARNET[30]` : `{n, nom, mission, palier, quoi}`.
- Le moteur (`KenloEngine.getDashboard()`) renvoie en plus `palier` = `getLevel()` : `{index, total, niveau, echelon, label, sousTitre, points, next:{…, missing}, paliers[15]{…, reached}}`.
- `EMILE_CARTES[moduleId]` (`cartes.js`) : la carte de compétence `{nom, resume, methode[], prompt, pieges[], retenir}`, pour les 8 missions jouables.
- `EMILE_CR2` (`mission-cr2.js`) : la mission compte rendu v2. Lis le fichier, les règles y sont commentées : `compose(selected)`, `send(selected, flagged)`, `expert`, `prompt`, `realTry`, `enjeu`.
- Une mission du catalogue est jouable seulement si elle figure dans `EMILE_JOUABLES` (`programme.js`). Les autres s'affichent « bientôt », et elles doivent donner envie.

## Lot A · Le bureau (`atelier/index.html`, `app.js`, CSS)

1. **Bandeau bleu nuit en tête** (encre 900–950, texte clair), avec la prochaine mission et son « Tu repars avec… », puis un bouton ocre « Commencer ». Garder l'illustration café et carnet (`#desk-scene`).
2. **Trois portes** sous le bandeau, en trois cartes : « J'ai une tâche à faire » (champ de recherche « Je dois… »), « Je veux progresser » (prochaine mission recommandée), « J'ai envie d'explorer » (vers les parcours).
   - La recherche filtre `EMILE_CATALOGUE` sur le titre, la tâche et le nom du parcours, sans accent ni casse, et propose 5 missions au plus.
3. **Ton niveau, en visuel**, à partir de `dashboard.palier`.
   - Une règle à 5 bandes (une par niveau), 15 jalons, remplissage ocre animé jusqu'au point actuel.
   - Le nom du niveau, son échelon (« Pratique · 2 ») et le label (« J'adapte le résultat »), puis le sous-titre.
   - « Plus que N points pour… » sous la règle.
   - Au survol d'un jalon, une bulle donne le label et les points du jalon.
   - Les 5 noms restent Découverte, Pratique, Autonome, Avancé, Référent.
4. Garder la bande de tampons défilante, « Ta semaine », la révision et le bouton « ← Retour au bureau ».

## Lot B · Les parcours

1. **Page Parcours** : 16 cartes groupées par `famille`, 3 intertitres.
   - Au repos, chaque carte montre la couleur du parcours (bandeau ou tranche), le nom, l'`accroche`, le nombre de missions, un ★ s'il contient des premiers pas, et une petite progression.
   - **Au survol, au focus clavier ou au premier toucher**, le bas de la carte se déploie (animation de hauteur et d'opacité, sans recharger la page) et montre :
     - « Objectif » ;
     - « Tu sauras » (les 3 puces) ;
     - « Pour qui » ;
     - « Par exemple : » suivi de la mission exemple.
   - Sur mobile, le premier toucher déploie et le second ouvre le parcours.
2. **Page d'un parcours**.
   - En-tête de la couleur du parcours, avec le nom et l'accroche.
   - Les missions forment un **chemin de nœuds** du plus facile au plus dur, groupées par niveau. Chaque nœud indique le titre, la durée, ★, le niveau et l'état : jouable, faite ou bientôt.
   - Les missions jouables sont mises en avant. Les autres sont des nœuds « bientôt » sobres, sans cadenas : rien n'est verrouillé.
   - Au survol d'un nœud, la `task` s'affiche en une ligne.
3. Le bureau n'affiche plus l'ancien programme v3 (`KENLO_PROGRAMME`) comme liste principale. Le moteur s'en sert encore en interne : ne le supprime pas.

## Lot C · Cartes de compétence et Carnet

1. **Carte de compétence.**
   - Chaque tampon ou badge gagné est cliquable et ouvre une **carte** en modale, format 5:7, couleur du parcours. Elle contient le nom, le résumé, la méthode en étapes, le prompt avec un bouton « Copier », les pièges et « À retenir ».
   - L'ouverture est animée (retournement ou zoom, coupé en `prefers-reduced-motion`).
   - Badge et carte ne font qu'un : il n'y a plus de « carte » séparée dans une boîte à outils.
2. **Le Carnet** remplace la boîte à outils. C'est un **grand cahier** où l'on tourne les pages.
   - Six intercalaires colorés : Écrire, Organiser, Analyser, Créer, Déléguer, Transmettre. Range les 30 outils de `EMILE_CARNET` par bon sens et dis-moi le rangement retenu.
   - Chaque outil occupe une double page : à gauche le mode d'emploi et un exemple rempli (une ligne suffit pour l'instant), à droite l'outil avec un bouton « Copier ».
   - Un outil apparaît **seulement s'il est débloqué** (`dashboard.toolbox`). Les autres sont des pages en filigrane : « Se débloque avec : *mission* », sans contenu.
   - **Souris laissée sur le bord droit pendant 600 ms** : les pages tournent seules, une toutes les 900 ms, tant que la souris y reste. Même chose au bord gauche pour revenir. Ajoute des flèches, le clavier ←/→ et le balayage au doigt sur mobile.
   - **Recherche** dans le Carnet : on tape, puis on saute à la page.
   - Les éléments de la page apparaissent en cascade à chaque tour de page.
   - En `prefers-reduced-motion`, les pages changent sans animation.

## Lot D · Mission compte rendu v2 (`EMILE_CR2`)

C'est le nouveau contenu de la mission `m-chasse`. Il remplace l'atelier de `showReportMission` et garde le format hybride en 4 écrans, avec retour arrière et `#mission-quit`.

1. **L'enjeu** : `EMILE_CR2.enjeu`, 3 points illustrés.
2. **Écris ta demande.**
   - À gauche, les notes du copil, ligne `[INTERNE]` comprise.
   - Au centre, les 8 cartes de consigne : 4 bonnes, 4 pièges crédibles, mélangées. On peut en choisir 4 au plus.
   - À droite, le compte rendu qui se recompose en direct via `compose(selected)`.
   - Les lignes **ne sont pas marquées** bonnes ou fausses à ce stade : c'est à l'utilisateur de relire. Seuls apparaissent « structuré : oui/non » et le nombre d'éléments manquants (`missing`).
3. **Relis avant d'envoyer.**
   - Chaque ligne du compte rendu porte un bouton « Je ne signe pas » qui la signale.
   - Bouton « Envoyer à la cliente », qui appelle `send(selected, flagged)`.
   - Puis **la réponse de la cliente** (`replies`), qui montre les conséquences de ce qui est passé, en bulle de mail.
   - Puis le verdict, avec `trapLessons` si un piège a été choisi, les erreurs laissées et les fausses alertes. On peut recommencer.
   - En cas de réussite, on voit **la version experte** (`expert`) et le prompt à emporter (`prompt`).
4. **Pour de vrai** : `realTry`, une consigne avec 3 cases à cocher, puis `KenloEngine.recordRealTry('m-chasse', checks)` et `finishMission`.
   - Garde le branchement moteur actuel du pilote 027 (tampon, Carnet). L'outil débloqué est « Consigne de compte rendu fiable ».
   - Si un détail du moteur bloque (par exemple `composeOutput` attend l'ancien format), contourne-le dans l'UI et signale-le à Claude au lieu de modifier `engine.js`.

## Dynamisme, partout

- Révélation au défilement (déjà en place, `revealOnScroll`) sur toutes les nouvelles sections.
- Survols : couleur, légère élévation, petit mouvement d'icône. **Jamais de soulignement.**
- Deux ou trois excentricités maîtrisées. Par exemple, le crayon de l'illustration qui griffonne quand on franchit un jalon, ou un tampon qui s'écrase avec un léger rebond.
- Respecter `prefers-reduced-motion` partout. Pas de débordement horizontal à 390 px. Contraste AA.

## Livraison

Écris `collab/livraisons/028-programme-v4-front.md` : ce qui a été fait, les fichiers touchés, le rangement du Carnet, ce que tu n'as pas pu faire et les points pour Claude. Tu ne peux pas lancer Chromium : Claude fera les captures et les tests.
