# Brief 059 · Finition des 3 pilotes v2 après relecture de Claude (ChatGPT)

Relis `collab/livraisons/057-missions-v2.md`. Claude a joué les 3 pilotes sur ordinateur et mobile (captures jointes). Le fond est bon, le fondateur va les juger : il faut qu'ils soient **beaux et crédibles comme de vraies applis**. Pas de données personnelles, clés ni secrets.

**Zone autorisée** : `prototypes/missions/kit/`, `prototypes/missions/*-v2.html`, `tests/kit-simulation.test.js`, `tests/e2e/missions-v2.spec.js`, `prototypes/atelier/compte.*`, `tests/e2e/compte.spec.js`, et pour le point 9 uniquement : `prototypes/atelier/app.js` (ajout d'un lien) et `prototypes/landing/landing.js` (une condition).

## Corrections
1. **Puces de suggestion** : elles s'ajoutent sans ponctuation (« Rassure Mme Ferand pour le retard Adopte un ton chaleureux. »). Insère proprement : point final si absent, espace, phrase qui commence par une majuscule ; pas de doublon si la puce est déjà présente.
2. **Espaces insécables** dans les heures et unités : « 10 h », « 14 h », « 5 min », « 120 € » ne doivent jamais se couper (mobile : « 10 / h » coupé sur deux lignes dans la barre d'objectif).
3. **Écran de fin** : le bouton « Copier la demande » et le libellé suivant (« Karim ») sont sur la même ligne. Chaque demande à emporter = un bloc empilé (titre, champ, bouton), espacement régulier.
4. **Apprendre par contraste, en positif** : à la fin, pour une étape où la demande était vague (ex. « Aide-moi » → mail fournisseur générique), montre « Avec le contexte, l'Assistant aurait répondu : » + la version excellente, côte à côte ou en onglets. Jamais de rouge ni de « faux ».
5. **Temps réel** : à la fin, affiche le temps réellement passé (« Fait en 3 min 40 »), mesuré, sans chiffre inventé sur le temps « gagné ».

## Rendre les apps crédibles (sans imiter aucune marque)
6. **Messagerie** : vraie boîte de réception : liste à gauche (expéditeur, objet, extrait, heure, point « non lu », étiquette « Répondu » une fois envoyé, compteur), volet de lecture, zone de réponse avec barre d'outils simple et bouton Envoyer ; petite animation d'envoi (l'avion en papier existant) et le mail passe en « Répondu ». Sur mobile : liste → lecture → réponse, comme une appli mobile.
7. **Document** : le dossier de 40 pages ne doit plus être caché derrière un dépliant. Montre-le comme un lecteur de document : vignettes de pages numérotées + page affichée. Quand l'Assistant cite « p. 14 », la citation est **cliquable** et ouvre / surligne l'extrait de la page 14 : c'est la démonstration de la valeur (« elle a trouvé ça pour toi »). La note de décision ressemble à une vraie page (en-tête « Note pour Karim · réunion de 14 h »).
8. **Tableur** : barre d'outils et onglet de feuille en bas, en-têtes de colonnes/lignes comme maintenant, animation de recopie vers le bas (les cellules se remplissent une à une), poignée de recopie visible.
Garde la DA (papier, ruban, trombone, polices, couleurs) et la qualité mobile 320 px.

## Intégration demandée par la livraison 056
9. Ajoute au bureau (`atelier/app.js`) un lien discret « Mon compte » vers `compte.html` (près de « Signaler un problème » ou en pied de page du bureau). Après suppression, `compte.js` renvoie vers `../landing/index.html?compte=supprime` et `landing.js` n'enregistre aucun événement quand ce paramètre est présent (sinon une clé locale est recréée).

Mets à jour les tests (unitaires et e2e) ; `node --test tests/*.test.js` doit passer. Livraison : `collab/livraisons/059-finition-pilotes.md` avec la liste des changements.
