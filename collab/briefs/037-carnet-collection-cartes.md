# Brief 037 · Le Carnet devient une collection de cartes, très visuelle

Branche `chatgpt/021-integration`. Ne committe pas. Pas de données personnelles, clés ni secrets.
À lire : `/home/user/site/docs/consignes-permanentes.md`.

## Décision du fondateur

> « Change le format du carnet d'outils. » Il a choisi **« Collection de cartes »** et ajouté : **« plus visuel »**.

Le cahier qu'on feuillette (`showNotebook`, double page sur ordinateur, page à page sur mobile depuis 035) est remplacé.

## Le principe : un album de cartes à collectionner

L'écran du Carnet affiche les 30 outils (`EMILE_CARNET` : `n`, `nom`, `mission`, `palier`, `quoi`) d'un seul coup d'œil, sans feuilleter.

**Le rangement.** Les cartes sont groupées par famille d'usage, avec les 6 onglets actuels (Écrire, Organiser, Analyser, Créer, Déléguer, Transmettre). Ce sont des rangées titrées sur une seule page, pas des onglets à cliquer. En haut : « 3 / 30 outils », avec une jauge.

**Les cartes, très visuelles.** C'est la demande principale : on doit avoir envie de les collectionner.
- Format portrait façon carte à jouer, coins arrondis, ombre et léger relief.
- Une grande illustration au trait par outil, dans le style des emblèmes de parcours, en couleur de la famille (au moins une icône différente par outil). C'est elle qui porte la carte, pas le texte.
- Le numéro « n° 07 » en coin, le nom de l'outil en gros (Literata), le palier en petit, et une bordure ou un liseré à la couleur de la famille.
- **Les cartes gagnées** sont en pleine couleur, avec un reflet holographique discret au survol (léger dégradé qui suit la souris) et une inclinaison 3D douce.
- **Les cartes à gagner** sont vues de dos, avec le dos bleu d'encre et l'étoile dorée déjà utilisés dans la mission compte rendu, plus le numéro et « À gagner » lisibles. Pas de gris délavé : le dos est beau en soi.
- **La dernière carte gagnée** porte un petit badge « Nouveau ».

**L'interaction.** Un clic ou un toucher retourne la carte (flip 3D) et l'agrandit au centre, sur fond assombri. Le recto agrandi montre :
- l'illustration en grand ;
- `quoi` (ce que fait l'outil) ;
- le palier ;
- pour une carte gagnée, un bouton « Copier l'outil » quand un texte existe, sinon « Revoir la mission » ;
- pour une carte à gagner, « Se gagne avec la mission « … » » et un bouton « Gagner cette carte → » vers la mission. S'il n'y en a pas encore : « Mission bientôt disponible ».

On ferme avec Échap, un clic dehors, ou ✕. La flèche ← / → passe à la carte voisine.

**Le dynamisme.**
- À l'ouverture, les cartes se distribuent en cascade, une seule fois.
- Quand une mission fait gagner une carte, l'écran de fin montre la carte qui se retourne, avec un bouton « Voir ma collection ».
- `prefers-reduced-motion` respecté.

**Le responsive.**
- Ordinateur : 5 à 6 cartes par rangée.
- Mobile (390 px) : 2 cartes par rangée, lisibles, ou une rangée horizontale défilante par famille si c'est plus beau. Choisis la variante la plus élégante.

## Ce qu'on garde
- Le point d'entrée depuis le tableau de bord (l'objet « Le Carnet » et « Feuilleter → »). Renomme le lien en « Voir ma collection → » et donne à l'objet l'air d'un petit album ou d'un paquet de cartes.
- Les entrées existantes : fin de mission « Ouvrir le Carnet » et la recherche d'outil, si elle reste utile (en filtre au-dessus de l'album).
- Le nom « Le Carnet » reste.

## Qualité
- Ne touche pas à la mission compte rendu (036 vient d'y être livré) ni au reste du tableau de bord.
- Pas de débordement à 390 px. Contraste AA. Cibles d'au moins 44 px. Pas d'erreur console.
- Supprime le CSS mort de l'ancien cahier.

## Livraison
`collab/livraisons/037-carnet-collection-cartes.md`. Claude fera les tests dans Chromium.
