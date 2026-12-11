> **ARCHIVÉ le 11/12/2026** : la ville et le test en QCM sont abandonnés. La référence actuelle est `docs/relance-concept.md`. Ne pas s’en servir comme base.

# L'app, c'est la ville (1er décembre 2026)

Prototype : `prototypes/app-ville.html`. Équipe : Félix, Inès, Nora et Malik.

Le fondateur veut que toute l'app soit la ville. Il demande aussi une navigation aussi simple sur PC que sur iPhone, des bâtiments reconnaissables dès le premier niveau, et que l'aménagement de la ville soit un bonus à débloquer.

## Interface permanente, réduite au minimum
- **En haut** : le nom de la ville, qui ouvre la vue d'ensemble, et l'avatar. Son menu donne accès à Mon parcours, au Carnet, aux Réglages, à l'Aide et plan de la ville, et à la déconnexion.
- **En bas** : une pilule « Continuer · bâtiment · 7 min ».
- **Contrôles de vue** :
  - sur PC : + / − / ⟲ / ⟳ / ⊞ ;
  - sur téléphone : ⊞ seulement.
- **Boussole** : elle apparaît seulement quand la vue a été tournée.
- **Aucun chiffre ni badge.** Les notifications prennent la forme d'événements dans la ville : la grue, le lierre, la bâche, le fanion, la camionnette du Fil.

## Chaque fonction a un lieu
| Fonction | Où |
|---|---|
| Accueil et test de positionnement | Socle vierge avec les parcelles piquetées. Chaque réponse coule une dalle. Puis vient la révélation : les bâtiments montent un par un. |
| Séance du jour | La pilule « Continuer » ou la grue. La caméra plonge vers le bâtiment et la séance s'ouvre en plein écran sur téléphone, en panneau latéral sur PC. |
| Bâtiment (« Hall ») | Le bouton Continuer, puis des onglets : Notions (confirmer, retirer le lierre), Fiches, Rénover (si permis), Le Fil (à la Presse). |
| Coach IA | Dans l'étape d'écriture de la séance. Il s'exprime par des annotations sur 4 critères et juge la demande, pas la personne. Ce n'est pas un chat libre. |
| Carnet | Les Archives de l'Hôtel de ville, et l'onglet Fiches de chaque bâtiment. |
| Fil vivant | La Maison de la presse : une camionnette et une pile de journaux sur le perron. |
| Profil et progression | Le Registre de l'Hôtel de ville : niveau en mots par domaine, export. |
| Aménagement (bonus) | Le bureau d'Urbanisme de l'Hôtel de ville. Il ouvre au 4e palier franchi ; un raccourci existe dans les Réglages. |
| Réglages | Avatar : noms des bâtiments, animations réduites, heure du jour, rappels (désactivés par défaut), données. |
| Aide | Avatar : légende de la ville, gestes et clavier. |

L'Hôtel de ville est un 9e lieu, sur la place. Il ne correspond à aucun domaine et ne grandit pas.

## Navigation
**Caméra.** Elle suit une cible avec un amorti. Le zoom va d'une portée de 8 à 46, et l'inclinaison augmente quand on dézoome.

**Souris**
- glisser pour se déplacer : le point saisi reste sous le curseur ;
- molette pour zoomer, ancrée sous le curseur ;
- pavé tactile : deux doigts pour se déplacer, pincer pour zoomer ;
- clic droit glissé, ou Maj + glisser, pour tourner, avec aimantation tous les 90° ;
- clic pour ouvrir un bâtiment, double-clic pour s'en approcher ;
- au survol : un halo apparaît sous le bâtiment, avec son nom.

**Clavier**
- flèches, ZQSD ou WASD pour se déplacer ;
- + et − pour zoomer ;
- [ et ] pour tourner ;
- Tab pour passer d'un bâtiment à l'autre, Entrée pour ouvrir ;
- 0 pour la vue d'ensemble, C pour continuer, Échap pour fermer.

**Téléphone**
- un doigt pour se déplacer ;
- pincer pour zoomer ;
- tourner à deux doigts, avec un seuil de 15° ;
- toucher pour ouvrir.

## Reconnaissance des bâtiments
Chaque bâtiment a une signature au rez-de-chaussée dès le niveau Découverte. Un mât porte un emblème 3D qui monte avec le toit et se tourne toujours vers la caméra.

| Bâtiment | Emblème | Signature au rez-de-chaussée |
|---|---|---|
| Bibliothèque | Livre ouvert | Colonnes, fronton et perron |
| Galerie | Bulle de dialogue | Vitrine et marquise |
| Presse | Journal en rouleau | Kiosque à journaux et antenne |
| Courriers | Enveloppe | Horloge, boîte aux lettres ocre, arcades |
| Laboratoire | Erlenmeyer | Deux cheminées d'extraction |
| Chambre forte | Cadenas | Porte de coffre ronde, clôture, groupes de froid |
| Immeuble | Tasse | Terrasse de café, auvent rayé |
| Fabrique | Roue dentée | Sheds en dents de scie, haute cheminée de brique |

Des étiquettes de nom (pictogramme et nom, sans chiffre) s'affichent en vue d'ensemble, au survol ou au focus. Le réglage « Toujours afficher les noms » les garde visibles en permanence.

## Séance V3, démontrée de bout en bout
1. **Rappel.**
2. **Prédire** : un total faux produit par l'IA.
3. **Comprendre** : trois cartes.
4. **Écrire, avec le coach.** Le coach est simulé par des règles. Un détecteur bloque les données personnelles. Le bac à sable fonctionne sur données fictives.
5. **Faire.**
6. **Garder** : la fiche va au Carnet.
7. **Retour à la ville** :
   - l'étage du Laboratoire monte ;
   - le permis de rénovation et le bureau d'Urbanisme s'ouvrent ;
   - la grue part vers la Galerie.

Les autres notions sont des séances de démonstration : leur contenu reste à écrire.

## Reste à faire
- le vrai coach (fonction serveur) ;
- le vrai test de 16 items ;
- les comptes et la sauvegarde ;
- le contenu des 16 notions ;
- le Fil réel ;
- les routes d'URL ;
- l'audit d'accessibilité ;
- les tests sur de vrais appareils.

## Validé par le fondateur (1er décembre)
- L'Hôtel de ville est un 9e lieu : profil, Carnet et Urbanisme.
- Pas de chat libre avec le coach pendant la bêta : il intervient uniquement dans l'exercice écrit des séances.
- La rotation se fait par quarts de tour aimantés.
- Prochaine étape : le test de positionnement.
