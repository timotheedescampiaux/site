# Livraison 024 · Refonte visuelle

Branche `chatgpt/021-integration`.

## 1. Identité

Le même logotype Émile est en place sur le bureau, la mission intégrée, les sept missions autonomes, la landing et l’inscription. Le É ocre en DM Serif Display s’aligne sur la ligne de base de « mile » en Fraunces 500. Les titres et la voix d’Émile utilisent Fraunces avec SOFT 100 et WONK 0. Le texte courant reste en DM Sans.

## 2. Tampons

La collection affiche les huit missions jouables, dont le compte rendu, et le compteur du moteur. Chaque sceau a un emblème distinct et ouvre la mission depuis toute sa surface, nom compris. Le double trait indique le tampon gagné et le lecteur d’écran annonce « gagné » ou « à faire ». Le survol et le focus clavier ont leurs propres styles.

## 3. Bureau

Le bureau s’ouvre sur la révision quand elle est due, puis viennent le héros, la semaine et le niveau, les tampons, les parcours, la boîte à outils et le conseil du jour. Le héros et le compteur bêta utilisent `dashboard.isNew`. Les cartes montrent l’état du parcours fourni par le moteur. Les anciens habillages accessibles via `?dash=` cèdent la place à ce bureau unique.

La révision affiche les choix et le retour du moteur, puis recueille l’usage de l’outil. Une révision échouée revient lors d’un prochain chargement. Pour forcer l’échéance, gagne un tampon puis ouvre `prototypes/atelier/index.html?revision=maintenant`.

## 4. Compte rendu

La mission affiche un libellé d’étape et une barre de 3 px. La couverture garde le contexte de départ dans un seul bloc. Les titres ciblés par script perdent le contour, les commandes le gardent au clavier et les panneaux bordés gardent leur contour entier. Le bilan lit l’état du tampon dans le moteur, y compris après une nouvelle vérification.

## 5. Missions autonomes

Les missions partagent les styles des commandes principales et secondaires avec l’atelier. Leur colonne commence à l’aplomb du logo, avec 40 px au-dessus de la méta. La barre fine suit deux temps communs, « Pratiquer » et « Bilan ».

## 6. Landing et inscription

L’accroche et la gratuité bêta sont visibles en tête de page. La mise en page mobile rapproche le mini-jeu de l’accroche. Une réponse fait apparaître le lien vers l’inscription. Les deux liens « Créer mon compte » ouvrent aussi l’inscription directement. La FAQ donne les conditions de la bêta et les parcours reprennent les emblèmes du bureau.

Le tour de chauffe reste la première activité de l’inscription. Le bouton « Passer, je commence au niveau Découverte » est visible à côté de l’action de lancement ou en dessous selon la largeur disponible. Les deux modifications de `onboarding/app.js` portent sur le libellé des erreurs de connexion.

## Vérifications

- Contrôles de syntaxe, de liens locaux, de logotypes et d’emblèmes sur les dix pages.
- Tests en DOM simulé du mini-jeu, du rejeu, des liens d’inscription, du saut de la chauffe et du passage vers le compte rendu.
- Tests du bureau neuf, de la fin du compte rendu et de la révision J2, avec réponse incorrecte puis correcte, retour et enregistrement de l’usage.
- Tests des sept missions en JavaScript, avec échecs, reprises, tampons et accès à l’outil. Les anciens tampons Skills et Sous-agents sont reconnus.
- Contrastes calculés de 4,72:1 pour le texte sur le CTA ocre et de 4,64:1 pour le nom des tampons non gagnés sur le fond du bureau.
- La vérification visuelle en navigateur à 390 et 1280 px reste à faire. Le bac à sable bloque Chrome et la demande d’autorisation n’a pas abouti.

`engine.js`, `programme.js` et `mission-cr.js` sont intacts. Aucun commit créé.
