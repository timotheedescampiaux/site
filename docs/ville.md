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
