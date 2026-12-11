# Livraison 017 — Deux missions bêta jouables

Ouvre directement [Collable ? Caviarde !](../../prototypes/missions/caviarde.html) ou [Recherche approfondie](../../prototypes/missions/recherche.html). Chaque page contient son HTML, ses styles et son JavaScript natif. Le jeu fonctionne hors ligne avec des documents, des sources et des réponses simulés. Le score et le tampon restent dans la partie en cours. Les liens vers les vrais outils sont disponibles dans la section d’essai.

## Collable ? Caviarde !

- Trie dix dossiers au balayage ou avec les boutons. Dans le mail RH, passe le feutre sur les passages bleus ou touche-les. Récupère un trait en retouchant le passage noir. Les étiquettes et l’encre modifient les jauges **Protégé** et **Utile**.
- Observe la conséquence du collage. Le diagnostic peut partir dans le nom de la pièce jointe, le poste et le site peuvent trahir l’identité, et une demande trop masquée peut devenir inexploitable. Le premier collage de chaque tentative fixe le score. Le test du voisin élimine les habitants au fil des indices conservés, puis le raccourci clôt la mission.
- Gagne **Feutre noir** à 23/28 minimum si aucune donnée rouge n’est partie au premier collage. Rejoue le mail seul, essaie les deux dossiers de revanche ou passe le téléphone à un collègue pour le mode à deux.
- Emporte la fiche **Feu tricolore des données** et copie la consigne d’essai fictive. Le numéro de téléphone du mail utilise des points de masquage et l’adresse de l’exercice se termine par le domaine fictif `.example`.

## Recherche approfondie

- Aiguille huit tâches avec trois jetons, compose un brief de cinq blocs parmi neuf et vois l’aperçu évoluer à chaque choix. Réponds à la question de clarification avant le lancement simulé.
- Dépense jusqu’à quatre loupes pour contrôler sept affirmations. Les deux références au sondage commercial s’ouvrent ensemble et révèlent leur source commune. Tamponne les affirmations, corrige la fourchette au besoin et choisis trois chiffres pour entendre les réactions du comité.
- Gagne **Tête chercheuse** à 19/24 minimum avec au moins 7/10 au rapport. En revanche, trois loupes permettent de vérifier le rapport sur le transport à la demande, dont un chiffre exact et un territoire hors périmètre.
- Emporte le **Brief de recherche**, le contrôle en trois passes et la consigne d’essai. Les indications de réglages et d’accès reprennent la version datée du contenu. Les libellés et conditions encore à confirmer sont signalés dans les fiches.

## Vérifications

- La simulation DOM sous Node couvre les deux parcours jusqu’aux scores de 28/28 et de 24/24, le blocage par fuite au premier collage, la manche rejouée, les trois essais à deux et les revanches. Elle couvre aussi les limites de blocs, de loupes et de chiffres, la correction de la fourchette, les réactions du comité et le seuil propre au contrôle des sources.
- Les deux pages s’analysent en HTML avec leur script embarqué et leur viewport mobile. Chromium s’arrête au démarrage dans le bac à sable et la demande d’exécution hors bac à sable a été rejetée par le contrôle d’approbation. Le rendu à 390 px et les gestes sur écran tactile restent à confirmer en navigateur.
