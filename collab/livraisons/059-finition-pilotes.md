# 059 · Finition des trois pilotes v2

## Parcours

- Les puces complètent la phrase avec ponctuation, espace et majuscule. Un nouvel ajout de la même suggestion conserve le texte existant. Les heures, durées et montants du scénario utilisent des espaces insécables.
- Le bilan affiche la durée écoulée du lancement à la fin, pauses comprises. Chaque demande modifiable et son bouton occupent un bloc distinct. Pour le premier brouillon inséré à partir d’une demande peu précise, deux boutons permettent de comparer la réponse initiale et celle obtenue avec le contexte. La simulation utilise les ingrédients du scénario.
- La messagerie affiche les trois messages avec heures fictives, extraits, points de lecture, compteur et statut de réponse. Le volet permet de consulter les autres messages pendant la progression guidée. Sur mobile, la liste mène au message puis à la réponse. La barre permet d’effacer et de rétablir le brouillon. L’avion accompagne l’envoi.
- Le lecteur présente les quatre extraits disponibles du dossier de 40 pages. Les citations des pages 6, 14, 25 et 37 ouvrent et surlignent le passage correspondant. La note pour Karim conserve son en-tête et ses lignes au bilan.
- Le tableur propose l’affichage des formules et la surbrillance, un onglet Stock et une poignée sur D2. Un clic dans D2 ou sur le bouton lance la recopie ligne par ligne. Les animations respectent la réduction des mouvements.
- Le bureau propose « Mon compte » en pied de page. Après suppression locale, le retour vers ../landing/index.html?compte=supprime désactive la journalisation de l’accueil pour cette URL.

## Vérifications

- La commande `node --test tests/*.test.js` passe pour les cinq fichiers. Les huit cas du kit passent.
- Les six parcours avec DOM simulé sous Node atteignent le bilan et le tampon attendu. Le contrôle inclut le renvoi à la page 14. Un test isolé de trackLanding confirme zéro écriture après suppression pour les deux événements de l’accueil.
- Playwright détecte 14 cas dans missions-v2.spec.js et compte.spec.js. Le serveur local est bloqué sur le port 8080 et Chromium ne démarre pas dans le bac à sable. La demande d’autorisation a été rejetée. L’exécution réelle des tests navigateur, les animations et le rendu visuel à 320 px restent à vérifier.

Aucun commit.
