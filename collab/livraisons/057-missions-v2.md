# 057 · Missions v2

Les trois pages sont autonomes sous `/missions/`. Claude peut brancher les liens dans le programme sans changer les identifiants. Les missions historiques restent en place.

| Page | Module | Tampon existant | Livrable |
| --- | --- | --- | --- |
| reformule-v2.html | m-reformule | Plume fidèle | Trois réponses envoyées dans la messagerie fictive |
| formule-v2.html | m-formule | Formule éprouvée | Stock et règle de commande, avec gestion de la case vide |
| synthese-v2.html | m-synthese | Pages à l’appui | Note de décision en deux temps |

## Organisation du kit

- Les trois pages chargent les polices, la palette, le Carnet et les scripts locaux. Chaque scénario est dans le fichier homonyme de `prototypes/missions/kit/`. Aucun script en ligne à ajouter aux empreintes CSP.
- `mission-v2.js` lance le moteur, garde un état par application et un historique par fil. L’étape avance sur l’action métier. Le bouton de l’Assistant insère un brouillon. L’apprenant garde la main sur l’envoi ou la validation.
- `simulation.js` normalise les accents, les apostrophes, les espaces et la casse. Les motifs sont des fragments ou des expressions régulières appliqués au texte normalisé. Prévoir les variantes courantes dans le scénario. La première réponse dont tous les identifiants sont présents gagne. Les relances compatibles s’appliquent ensuite dans l’ordre.
- `assistant.js` gère le journal, la saisie, les puces, la réponse progressive et son insertion. Entrée envoie, Maj + Entrée ajoute une ligne. Échap ferme le panneau mobile. L’animation respecte la préférence de réduction des mouvements.
- `apps.js`, `apps.css` et `envol.svg` donnent les quatre applications et le décor. `calcul.js` interprète les formules localement. Les données de la grille commencent en A1. La recopie conserve les lignes absolues et les chaînes entre guillemets.
- `objectif.js` affiche les étapes, le bilan, les demandes modifiables et copiables, la carte, le défi et le retour. Le texte saisi reste en mémoire dans la page. Seule la progression normale est confiée au moteur. Le défi se déclenche sur action explicite.

Le lancement appelle `KenloEngine.recordMissionStart(stamp)`. Chaque étape terminée vaut un point, plus un par ingrédient actif de cette étape. Les choix de même groupe comptent pour un seul emplacement. Au dernier geste, `KenloEngine.recordMissionResult({stamp, score, total, earned:true})` enregistre la réussite, même avec les réponses par défaut. Le Carnet utilise `Carnet.reward(id)` et `Carnet.challenge(titre, bouton)`.

## Écrire le pilote suivant

Dupliquer une page v2 et remplacer son titre et sa dernière balise script. Créer le scénario dans le kit. Utiliser le couple id et stamp exact de programme.js et vérifier la carte dans catalogue.js. Voici un exemple pour Agenda avec des valeurs de raccordement à remplacer.

```js
"use strict";
missionV2({
  id: "m-a-remplacer", stamp: "Tampon à remplacer",
  titre: "Trouve une place pour le point équipe",
  app: Agenda,
  objectif: "Planifie le point équipe avant midi",
  lecon: "La durée précise permet de réserver le bon créneau.",
  etapes: [{
    nom: "Point équipe", // libellé de la demande copiable
    fil: "reunion", // réutiliser cette clé pour garder les précisions à l’étape suivante
    creneaux: ["9 h · Atelier", "11 h · Visite"], // propre à Agenda
    consigne: "Demande un point entre deux rendez-vous.",
    indice: "Trouve un créneau…",
    defaut: "Planifie le point équipe.", // Entrée sans saisie
    action: "Ajouter à l’agenda",
    conseil: "Précise la durée.",
    ingredients: [
      { id: "duree", libelle: "Durée", motifs: [/20 *min/, "vingt minutes"],
        suggestion: "Prévois 20 minutes.",
        effet: "La fin du rendez-vous est précisée." },
      { id: "salle", libelle: "Salle", motifs: ["salle", "atelier bleu"],
        suggestion: "Ajoute la salle Atelier bleu." }
    ],
    reponses: [
      { si: ["duree"], texte: "10 h – 10 h 20 · Point équipe" },
      { texte: "10 h · Point équipe" } // prévoir toujours ce repli
    ],
    relances: [
      { si: ["salle"], adapter: texte => texte + " · Atelier bleu" }
    ]
  }]
});
```

Une réponse peut aussi être une fonction pure de la liste des identifiants. Donner le même champ `groupe` aux variantes incompatibles, comme les deux tons du mail. Sans `fil`, chaque étape démarre une nouvelle conversation. Avec un fil partagé, les demandes et ingrédients sont conservés et le journal visible repart sur la nouvelle consigne.

Pour une autre application, fournir `nom`, `etape(zone, etat, etape, suivant)` et `fin(zone, etat)`. La première méthode construit l’interface et retourne une fonction recevant le texte à insérer. Conserver le livrable dans `etat` avant d’appeler `suivant()`. La seconde méthode affiche le résultat. Utiliser `element` et `bouton` pour les données textuelles. Seul le contenu de confiance du Carnet est injecté comme HTML. Pour une formule, la première ligne de réponse contient uniquement l’expression.

## Captures à réaliser et repères visuels attendus

Descriptions de contrôle, sans capture réelle dans cet environnement.

1. **Messagerie, 1280 × 860.** Sous-main bleu ligné, objectif 0/3, feuille crème scotchée et trombone ocre. Mme Ferrand est sélectionnée. À droite, demander un ton chaleureux puis plus court. Vérifier que le suivi avant midi reste visible. Après les trois envois, retrouver les retouches dans les messages envoyés.
2. **Tableur, 320 × 690.** Les colonnes A à D tiennent dans la feuille. Le bouton du bas ouvre l’Assistant sous l’objectif. Après la première recopie, Rubans affiche Oui. Après la seconde, D4 est vide et D2 et D6 affichent Oui sur fond doré.
3. **Document.** Les quatre extraits surlignés couvrent les sections 1 à 40. Demander une décision pour Karim avec les pages, puis deux options et les risques. La note finale reprend les chiffres et les conditions de déploiement. Le bilan laisse copier les deux demandes ensemble.

## Vérifications et limites

- `node --test tests/*.test.js` passe. Les tests du kit chargent les scénarios réels. Un passage complémentaire sous Node avec DOM simulé et moteur réel a enregistré les trois modules en utilisant les demandes par défaut.
- Playwright découvre six cas avec `node_modules/.bin/playwright test --config tests/e2e/playwright.config.js --list missions-v2.spec.js`. Claude doit exécuter la même commande sans `--list`. Le fichier commun surveille les erreurs et la largeur. Les scénarios contrôlent aussi les résultats et le tampon après rechargement. Vérifier visuellement le clavier virtuel, le défilement et la durée avec des apprenants.
- La simulation reconnaît des motifs prévus. Elle ne comprend pas toutes les négations ni les valeurs libres. Le tableau de la note est en texte, pour rester éditable. La note vise une page sans calcul de pagination à l’impression.
- Le tableur pédagogique couvre les six fonctions demandées, les comparaisons et la recopie verticale. Les plages servent de sources de données. Pas de moteur général de dépendances entre formules. Les explications et couleurs suivent le scénario de stock. Agenda est un composant de réservation simple, sans gestion de conflits.
