# Livraison 018 — Inscription express et tour de chauffe

Ouvrir [le prototype](../../prototypes/onboarding/index.html) depuis un serveur statique à la racine du dépôt, par exemple avec `python3 -m http.server 8000`, puis aller à `/prototypes/onboarding/`. Le prototype est en HTML, CSS et JavaScript natifs. La mise en page cible 390 px et reprend les nuances crème, sable, terre cuite et taupe d’Émile, avec le bleu d’encre `#23466B` pour les annotations et les sélections.

## Parcours

- L’accueil mène à la création d’un compte par prénom et e-mail, Google ou Apple. Les trois modes sont simulés. « J’ai déjà un compte » permet de reprendre un profil enregistré dans le même navigateur.
- Le compte donne accès à six situations d’environ 30 secondes chacune. La durée est indicative. Un jalon apparaît à mi-parcours. Chaque situation offre « Je ne m’en sers pas encore pour ça ». Passer le tour ou l’arrêter ouvre le résultat Découverte.
- Le résultat présente le niveau de départ, les acquis du programme v3, la première mission proposée et un accès au bureau. Le bureau reprend le prénom et le niveau. Il distingue les acquis du tour de chauffe des missions terminées et les retire de la reprise automatique. Les réglages du résultat permettent de choisir un départ parmi les trois premiers niveaux en conservant les acquis.
- Le bouton de première mission ouvre directement « Un compte rendu fiable » lorsqu’il est recommandé et jouable. Pour les missions en préparation, il ouvre le parcours sur la fiche proposée.

| Situation | Geste | Acquis associé |
| --- | --- | --- |
| Un mail qui tient la route | Assembler une consigne à partir de blocs | Assemble ta demande |
| Lisbonne n’était pas au programme | Barrer les affirmations absentes des notes | Chasse à l’invention |
| Un ticket sous pli | Masquer les champs personnels d’un ticket | Collable ? Caviarde ! |
| Deux dossiers sur ton bureau | Aiguiller deux tâches vers les modèles appropriés | Rapide ou réfléchi ? |
| Les euros disparus | Saisir le total recalculé d’une note de frais | Le total faux |
| Trois devis, trois gestes | Réordonner une chaîne de travail | Découpe en étapes |

## Règles de placement

- **Autonome** demande au moins cinq situations réussies sur six, dont la vérification du compte rendu et l’anonymisation. Chaque situation réussie valide son acquis associé.
- **Pratique** demande au moins trois situations réussies, dont l’assemblage de la consigne. Les acquis associés aux trois situations de base sont crédités quand elles sont réussies.
- **Découverte** s’applique aux autres résultats, au passage et à l’abandon. Le tour ne crédite alors aucun acquis.

Les seuils sont des choix de prototypage. Avancé et Référent restent accessibles par la progression en mission. La rédaction reprend la section 6 de `docs/voix-et-microcopy.md` avec des mentions adaptées à la simulation locale. Le prototype conserve le profil et le résultat dans ce navigateur et transmet le placement au bureau dans le même onglet. Le prix de la bêta, les documents contractuels et le lien magique restent à confirmer.

## Vérifications

La simulation du DOM a couvert la saisie invalide, la reprise d’un compte, Google et Apple, les six jeux, les trois niveaux, le passage, l’abandon, le changement de niveau et les liens proposés. Le moteur du bureau a été vérifié avec les données de placement, dont le niveau, le statut des acquis et la semaine à zéro. La syntaxe JavaScript et `git diff --check` passent.

Chromium a été bloqué au démarrage par le bac à sable. La demande d’exécution hors bac à sable a été rejetée. Le rendu à 390 px et la navigation de bout en bout restent à confirmer dans un navigateur.
