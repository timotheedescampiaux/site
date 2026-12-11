> **ARCHIVÉ le 11/12/2026** : la ville et le test en QCM sont abandonnés. La référence actuelle est `docs/relance-concept.md`. Ne pas s’en servir comme base.

# La ville : vue de progression (1er décembre 2026)

Prototype : `prototypes/ville.html` (artifact https://claude.ai/artifact/9HA5JGRWvA4VobQc3znwes). Équipe : Inès (game design), Félix (interaction), Jade (illustration). Elle répond au retour du fondateur : construire, faire évoluer, choisir ce qu'on ajoute, une ville différente pour chacun, des bâtiments très beaux et un ton sérieux.

## Le principe
- **Une ville de 8 bâtiments**, posée comme une maquette sur un socle de bois. Chaque bâtiment est un domaine.
- **La hauteur dit le niveau, et ne dépend que de lui :**

  | Niveau | Ce que ça demande | Ce que ça construit |
  |---|---|---|
  | Chantier à ouvrir | Aucune notion | Emprise et panneau |
  | Découverte | 1 notion | Rez-de-chaussée |
  | Bases | Toutes les notions F | + 1 étage |
  | Pratique | F + la moitié des I | + 1 étage |
  | Maîtrise | Tout le domaine | + 1 étage et un couronnement |

- **La forme dit les choix.** Chaque palier donne un permis : couleur, matière, extension, couronnement. Chaque permis propose 3 options, jamais à chaque leçon. Un choix est modifiable à tout moment et gratuitement. Il n'y a ni monnaie, ni minuterie, ni achat, ni série de jours.
- **Les états :**
  - fenêtre jaune : acquis ;
  - une seule fenêtre corail : la prochaine notion ;
  - façade patinée : une notion à rafraîchir, remise à neuf par une révision de 3 min ;
  - étage en maquette blanche avec échafaudage : supposé acquis par le test, à confirmer par une vérification éclair de 2 min ;
  - fanion indigo : un permis à utiliser.
- **Le Fil vivant.** Il est livré à la Maison de la presse par une camionnette, avec un compteur. Une fois lu, il réveille les notions liées.
- **« Toi t'as ça, moi j'ai ça ».**
  - On peut regarder la ville d'un autre (exemple : Léa).
  - Plus tard, une carte de partage montrera un bâtiment préféré, sans score.
  - Plus tard aussi, une vue d'équipe agrégée, à partir de 5 personnes.

## Les 8 bâtiments

| Domaine | Bâtiment | Lien avec le domaine | Couronnements |
|---|---|---|---|
| Comprendre | La Bibliothèque | Des textes lus jusqu'à une date | Dôme vitré, dôme de zinc, lanterne |
| Fonctionnalités | La Galerie | Un rayon par fonction | Verrière, horloge, enseigne verticale |
| Écosystème et veille | La Maison de la presse | Reçoit le Fil | Antenne, horloge à 4 cadrans, rédaction vitrée |
| Bien demander | Le Bureau des courriers | Une demande est un courrier | Tour d'horloge, toit mansardé, girouette |
| Vérifier | Le Laboratoire d'essais | Comparer A et B | Cheminées, serre, mât de mesure |
| Protéger | La Chambre forte (data center) | Où vont les données | Refroidisseurs, toit végétal, balise |
| Usages | L'Immeuble de la rue | Café, bureaux, logement | Potager, combles à lucarnes, jardin suspendu |
| Créer ses outils | La Fabrique | Gabarits, chaînes, bras de l'agent | Potence, cheminée baguée, bras articulé |

## Le style
- **Une miniature architecturale isométrique 2:1** :
  - trois tons par face, sans contour noir ;
  - lumière en haut à gauche ;
  - ombres portées plates ;
  - matières dérivées des jetons « Atelier lumineux » : pierre, brique, enduit indigo, béton, zinc, verre.
- **Une animation de croissance de 1,2 s**, désactivée si l'utilisateur réduit les animations.
- **La révélation après le test** : les bâtiments montent un par un, puis les fenêtres s'allument, puis la fenêtre corail apparaît.

## À tester
- **La lecture en 10 secondes.** On montre la ville à 5 adultes et on leur demande : où es-tu fort ? que fais-tu ensuite ? quel bâtiment est à rafraîchir ? Il faut au moins 4 bonnes réponses sur 5.
- **Le rendu des bâtiments**, à affiner avec l'identité définitive.

## Révision du 1er décembre (retour du fondateur)
Le fondateur garde l'idée : une ville, la hauteur pour le niveau et les rénovations au choix. Il trouve les visuels peu beaux, n'aime pas les points bleus, veut des bâtiments plus espacés, veut agir sur l'environnement, et l'allumage des fenêtres ne le convainc pas.

Trio Jade, Hugo et Inès : trois styles à comparer sur la Bibliothèque seule (`prototypes/styles-ville.html`) :
- **Carnet de rue** (recommandé) : vue de face, trait d'encre, grain papier ;
- **Pâte douce** : volumes modelés sur des îlots d'herbe ;
- **Ville du soir** : heure bleue et lumière chaude. Il peut aussi devenir un réglage d'heure du jour.

Principe révisé :
- **Aucun chiffre ni étiquette sur la carte.** Toucher un bâtiment ouvre une fiche : niveau en mots, notions et leur état, bouton « Continuer », lien « Rénover ».
- **Le chantier remplace les fenêtres.** L'étage en cours monte sous échafaudage au fil des notions. Une seule grue dans la ville marque la prochaine notion. Une façade patinée, avec un peu de lierre, signale une notion à rafraîchir. Un étage sous bâche claire est « à confirmer ».
- **Une rue panoramique qui défile.** Deux bâtiments par écran, avec des respirations entre eux : une place, une rivière et son pont, un square. Un pincement montre toute la rue en silhouettes.
- **L'environnement se choisit.** Arbres, place, pont, éclairage, revêtement, mobilier, chaque fois parmi 3 options. On gagne un permis d'aménagement tous les 2 paliers.
  - L'heure du jour est libre ; la saison suit le calendrier.
  - Le Fil de la semaine décore le kiosque.
  - La rue s'anime selon l'activité des 14 derniers jours, sans jamais rien dégrader.

## Passage en vraie 3D (1er décembre)
Le fondateur préfère « Carnet de rue », mais aucun des trois styles 2D ne lui plaît vraiment : il veut de la 3D. Trio Jade, Hugo et Malik : trois finitions three.js sur la même Bibliothèque (`prototypes/styles-3d.html`), glissable du doigt, avec le dôme en chantier (un quartier par notion), la grue corail et l'heure du jour réglable.
- **Maquette au soleil** : socle d'herbe aux flancs de bois, pierre blonde, zinc, flou de bord type photo de maquette.
- **Plâtre** (recommandé) : maquette blanche d'architecte, soleil rasant, le corail réservé à la prochaine notion. Le bâtiment prend ses matières au fil des rénovations.
- **Papier plié** : facettes nettes et ciel pastel (déconseillé : trop « jeu »).

Notes techniques :
- three.js r128 depuis cdnjs ;
- rendu à la demande ;
- une seule lumière porteuse d'ombres ;
- pixel ratio limité à 2 ;
- pour la rue complète : fusion des géométries par matériau, ou détail seulement pour les bâtiments visibles.

## Choix : « Maquette au soleil », en ville (1er décembre)
Le fondateur choisit la direction « Maquette au soleil ». Il précise qu'il veut un effet de ville avec plusieurs rues, et non une rue droite. Prototype : `prototypes/ville-3d.html`.

**La ville**
- Une maquette posée sur un socle d'herbe aux flancs de bois.
- Un quadrillage de rues avec des carrefours et une place centrale à fontaine. Les 8 bâtiments occupent les 8 îlots autour de la place :
  - au fond, la Bibliothèque, la Galerie et la Presse ;
  - au milieu, la Fabrique et les Courriers ;
  - devant, l'Immeuble, la Chambre forte et le Laboratoire.
- Une rivière à l'arrière, deux ponts, et un parc au-delà.
- On se promène en glissant dans toutes les directions, ou avec des flèches qui passent de bâtiment en bâtiment. « Voir toute la ville » dézoome. Toucher un bâtiment ouvre sa fiche.

**Le chantier et les rénovations**
- Une seule grue corail pour toute la ville : elle porte la prochaine notion, et l'étage en cours monte sous échafaudage. Il n'y a ni chiffre ni étiquette sur la carte.
- Un étage « à confirmer » est sous bâche. Du lierre sur la façade signale une notion à rafraîchir.
- Les rénovations (couleur, matière, extension, couronnement) s'aperçoivent en direct avant de valider.

**L'environnement**
- On aménage la ville avec un permis tous les 2 paliers : arbres, place, ponts, éclairage.
- L'heure du jour est libre. Le soir, les fenêtres et les lampadaires s'allument.
- Le Fil arrive en camionnette à la Presse.
