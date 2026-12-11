# Avis 005 — Des jeux vraiment amusants

**Question posée à l'aveugle à ChatGPT par Claude, 11/12/2026.**

## Contexte
Émile est une web app pour apprendre à se servir de l'IA au travail, par des missions de 5 minutes. Public : adultes actifs non techniciens. Ton : pro, sobre, chaleureux. Lis `docs/principes-missions.md` (principes validés) et `docs/programme-v3.md` (programme, 8 modules bêta). La seule mission jouable aujourd'hui est « Chasse à l'invention » (`prototypes/atelier/mission-cr.js` : classer 7 phrases d'un compte rendu écrit par l'IA en confirmé / contredit / absent des notes).

Le fondateur exige que les jeux soient **vraiment amusants, pour de vrai** — pas un quiz déguisé, pas un formulaire.

## Ce que je te demande
1. **Ce qui rend un mini-jeu de 1 à 3 minutes réellement amusant** pour ce public (mécaniques, tension, surprise, retour, rejouabilité), et les pièges qui le rendent scolaire. 8 règles au maximum, concrètes.
2. **Pour chacun des 8 modules bêta** (Devin du mot suivant, Rapide ou réfléchi ?, Assemble ta demande, Chasse à l'invention, Collable ? Caviarde !, Recherche approfondie, Skills, Sous-agents) : **une mécanique de jeu** forte (ce que le joueur fait de ses mains, ce qui crée la tension, le moment « ah ! »), faisable en web sans IA en direct (réponses préparées), jouable sur mobile.
3. Ce que tu changerais à « Chasse à l'invention » pour la rendre plus fun.
4. Tes 3 idées les plus folles mais réalisables.

Réponds en français, 1 400 mots au maximum, en commençant par un résumé de 5 lignes. N'utilise pas les fichiers marqués ARCHIVÉ.

---

## Réponse de ChatGPT (Codex, à l’aveugle)

Le plaisir vient d’une décision qui change quelque chose à l’écran.  
En trois minutes, vise deux ou trois décisions et une surprise que le joueur peut expliquer.  
Prends la tension dans le travail lui-même : un mail à envoyer, un choix à défendre, une information qui manque.  
Pour « Chasse à l’invention », fais du compte rendu un document qu’on répare et qu’on envoie en simulation.  
Le meilleur signal de réussite : le joueur relance une partie alors qu’il a déjà gagné son tampon.

## Sept règles pour que ça joue vraiment

1. **Un premier geste en cinq secondes.** Montre le résultat attendu et donne aussitôt quelque chose à faire : masquer un nom, déplacer un devis, toucher une phrase suspecte. Explique le vocabulaire après l’action.
2. **Un choix qui coûte quelque chose.** Attendre un résultat plus fiable, utiliser une place dans un brief, retirer un détail qui rendait le texte utile. Si toutes les bonnes réponses sont évidentes, le geste devient administratif.
3. **Un retour qui appartient à la scène.** Le planning laisse un créneau vide, la cliente demande qui a validé la date, le rapport cite la mauvaise année. Fais suivre la conséquence d’une phrase de coaching.
4. **Une surprise qu’on pouvait anticiper.** Un indice visible prend un autre sens après la révélation. Un piège arbitraire apprend surtout à se méfier du jeu.
5. **Une pression sur les décisions.** Limite les places, les essais ou les actions. Laisse le joueur lire à son rythme, surtout quand la vérification est précisément le geste à apprendre.
6. **Une revanche qui change la stratégie.** Au deuxième dossier, une date précise est effectivement sourcée ou le modèle rapide suffit. Mélanger les mêmes cartes mène à la mémorisation.
7. **Un score qui récompense le résultat.** Le tampon valide un compte rendu fiable ou un dossier comparable. Évite les séries de questions à trois boutons, les points de vitesse et les animations qui retardent la prochaine décision.

## Une mécanique par module bêta

Chaque partie tient sur mobile avec des cartes à toucher, un panneau de détails et une action principale à portée du pouce. Les documents, variantes de sortie et conséquences sont écrits à l’avance. Les réglages modifient la scène par règles simples.

| Module | Geste, tension et révélation |
|---|---|
| **Le devin du mot suivant** | **La phrase qui s’emballe.** Touche les mots qui te semblent les plus naturels pour poursuivre un brouillon de mail, un mot à la fois. À chaque choix, la suite se resserre. Une tournure banale finit par produire « livraison confirmée vendredi ». Ouvre ensuite le bon de commande : la date reste à fixer. Tu as senti à quel point une suite plausible peut s’écrire facilement. |
| **Rapide ou réfléchi ?** | **L’aiguillage.** Touche une voie pour envoyer chaque tâche à l’un des deux modèles. Tu as un budget de temps simulé pour livrer une reformulation et un planning à contraintes. À la livraison, le planning rapide paraît impeccable jusqu’à ce que deux astreintes se superposent. Dépenser le même temps sur le mail t’aurait laissé moins de marge pour traiter ce conflit. |
| **Assemble ta demande** | **La commande à quatre places.** Compose une demande de mail client avec quatre blocs parmi six. À chaque ajout, l’aperçu change. Prendre « sois très professionnel » occupe la place du garde-fou « ne promets pas de date » : le mail s’améliore en surface et engage soudain l’équipe. Le joueur touche le passage qui pose problème, échange un bloc et voit ce passage changer. |
| **Chasse à l’invention** | **Le bon à envoyer.** Touche une phrase du compte rendu, ouvre les notes, puis conserve, réécris ou retire la phrase. Le texte final part en simulation. Une cliente qui lit « 15 avril » comme un engagement révèle le poids d’un seul mot : « fixée ». |
| **Collable ? Caviarde !** | **Le passage au noir.** Touche les fragments à masquer avant de coller un message dans un outil simulé. Le scénario affiche la règle interne applicable. Le nom disparaît, mais l’intitulé du poste et le site suffisent encore à désigner la personne dans ce cas. À l’inverse, trop masquer rend la demande inexploitable. Selon le dossier, tu peux envoyer tel quel, caviarder ou renoncer à coller. |
| **Recherche approfondie** | **Le rapport sous la loupe.** Avant de lancer une recherche simulée, choisis son périmètre et le type de sources demandé. À la réception, touche les citations que tu veux ouvrir avant de garder une conclusion. Deux références rassurantes remontent à la même étude, menée hors du périmètre. Tu peux resserrer ton brief et voir quelle conclusion résiste. |
| **Skills** | **La procédure qui se lance.** Retouche la description d’une skill de rapport hebdomadaire en remplaçant un fragment, puis fais défiler trois demandes de travail. Une description trop large déclenche la procédure sur un mail. Une description trop étroite laisse passer « fais le point de la semaine ». Les sorties préparées montrent quand la procédure se déclenche et ce qu’elle uniformise. |
| **Sous-agents** | **Les devis en parallèle.** Distribue des lots de devis en touchant un agent, joins les règles de comparaison à chaque brief, puis lance les tâches. La frise avance par étapes. Les fiches rentrent vite, mais une compare du HT à du TTC parce que son brief omettait la règle commune. Tu découvres ce qui peut avancer en parallèle et ce qui doit être fixé avant la répartition. |

## Ce que je changerais à « Chasse à l’invention »

J’ouvrirais sur trois phrases à relire avant l’envoi. Je garderais la date ferme, l’appréciation de la charte et la demande de devis. Elles donnent trois gestes différents : **rétablir l’incertitude**, **retirer un ajout plausible**, **conserver un fait confirmé**. Je réserverais le séminaire de Lisbonne à un autre dossier : dans cette première partie, la date est un piège plus fin.

Sur mobile, un tap ouvre les notes sous la phrase. Le joueur peut toucher la ligne qui justifie son choix ou signaler que les notes ne couvrent pas l’affirmation. Pour la date, il choisit une reformulation préparée et la voit s’insérer directement dans le compte rendu. Les trois catégories actuelles réapparaissent dans le débrief, attachées aux décisions qu’il vient de prendre.

Au bouton **Envoyer**, montre une seule conséquence préparée. Si la date ferme est restée, la cliente répond : « Parfait, je bloque le 15 pour la newsletter. » Laisse le joueur reprendre cette phrase aussitôt. Fais compter au score les faits confirmés préservés et les formulations trompeuses corrigées. Le tampon récompense une version prête à partir, puis la grille de relecture et la consigne réutilisable rejoignent la boîte à outils.

## Trois idées folles et réalisables

1. **Le même mail, deux futurs.** Une date ferme et une date à confirmer ouvrent deux mini-fils de trois messages. Joue une branche, remonte à l’envoi, change quelques mots et découvre l’autre. Tout tient dans deux conversations écrites d’avance.
2. **Le caviardage à deux joueurs sur un téléphone.** Le premier protège un message, puis passe le téléphone. Le second reçoit le texte masqué et un petit annuaire fictif : il essaie de retrouver la personne à partir des indices restants. En solo, des rapprochements préparés jouent le second rôle.
3. **L’enchère des sources.** Avant de défendre une conclusion, répartis trois jetons pour ouvrir des extraits. Le superbe rapport et le billet qui le cite épuisent presque ton budget pour une seule source d’origine. Le petit tableau que tout le monde ignorait peut faire basculer la décision.