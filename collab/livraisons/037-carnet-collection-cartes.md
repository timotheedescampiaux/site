# 037 · Le Carnet, collection de cartes

Branche `chatgpt/021-integration`, sans commit. Accès depuis le paquet « Le Carnet » du bureau ou directement par `prototypes/atelier/index.html?carnet`.

## Réalisation

- 30 cartes réparties en six familles, cinq colonnes sur ordinateur et deux à 390 px. La recherche filtre par numéro, famille, nom, description, palier ou mission. La jauge reste globale.
- 30 dessins SVG au trait, dos encre et or, distribution en cascade à l’ouverture, reflet et inclinaison des rectos. La réduction des animations est prise en compte.
- Fiche agrandie avec navigation dans les résultats filtrés. Échap, croix ou clic extérieur pour fermer. Le texte se consulte et se copie, avec sélection manuelle de secours.
- Le paquet du bureau et l’album comptent les outils du moteur et les missions tamponnées. Le badge « Nouveau » suit les dates de première acquisition exposées par le moteur. Pour les anciens tampons sans date, le moteur utilise la première détection.
- Les six missions autonomes concernées utilisent le rendu partagé de `carnet.js` sur leur dernier écran. Les cinq textes copiables proviennent des fiches existantes, désormais partagées avec le Carnet. La mission Skills propose un dossier à télécharger, sa carte permet de revoir la mission.
- Pour le compte rendu, seul le lien de l’écran de réussite devient une carte animée ouvrant la collection sur place. Les exercices, la correction et le tampon restent inchangés.
- Ancien feuilletage et styles associés supprimés.

## Vérifications

Contrôles réussis sous Node avec stockage fictif, sans données utilisateur. Les 30 numéros et les 30 dessins sont distincts, chaque mission existe dans le catalogue. Passage de zéro à six gains autonomes puis au compte rendu, contrôle du dernier gain et du texte de la carte 07. La mission Devin ne produit aucune carte. Syntaxe JavaScript et `git diff --check` validés.

Chromium a été bloqué par le bac à sable et la demande d’autorisation a échoué. À vérifier par Claude dans Chromium sur ordinateur et à 390 px :

1. Vérifier le paquet, la jauge, les colonnes, les titres longs, le contraste et l’absence de débordement et d’erreurs console.
2. Filtrer par « ecrire », ouvrir une carte, parcourir les résultats aux flèches, vérifier les trois fermetures et le retour du focus.
3. Tester une mission disponible et une indisponible, le retour après réussite, la copie, la carte Skills et le dernier gain après rechargement avec un profil persistant.
4. Vérifier les animations au pointeur et leur désactivation avec la réduction des mouvements.

## 037b

Les dos reprennent les six couleurs de famille, avec rayures et liseré doré. Chaque outil affiche son dessin au trait doré, son nom en ivoire et « À gagner » en haut à droite. Le retournement de la fiche et les récompenses utilisent le même dos. Les rectos restent inchangés.

À 390 px, le tampon de fin du compte rendu occupe 358 px avant transformation. Son zoom initial de 128 % avec rotation de 9° portait son bord droit à environ 429 px. Jusqu’à 600 px, le zoom initial passe à 104 %, soit un bord droit estimé à 385 px pour les dimensions de la capture. La colonne de la récompense partagée peut aussi rétrécir sous la largeur intrinsèque de son contenu.

Contrôles Node réussis sur les 30 dessins distincts, leur correspondance avec les rectos, les noms et les sept récompenses (compte rendu et six missions autonomes). Le contraste minimal calculé sur la rayure la plus claire atteint 5,87:1 pour les noms et 4,72:1 pour le texte doré. Syntaxe JavaScript et `git diff --check` validés.

Le bac à sable bloque Chromium et la demande d’autorisation a échoué. La vérification visuelle sur ordinateur et la mesure du débordement à 390 px pendant et après les animations des sept écrans restent à faire.
