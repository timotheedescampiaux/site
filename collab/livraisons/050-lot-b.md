# 050 · Lot B · Deux missions Découverte

Les trois scripts du moteur précèdent mission.js. Les ouvertures locales prennent le relais si nécessaire. Fusionner les entrées dans programme.js et les textes dans carnet.js. Les cartes 4 et 2 existent déjà dans EMILE_CARNET avec leur famille et leur dessin. Elles sont rappelées ici pour repérage, sans les dupliquer. Les variantes suivent l’ordre J7 puis J21.

Tests Node avec scènes simulées sur 40 combinaisons de réponses. Scores et nombres d’erreurs conformes. Chromium bloqué par le bac à sable et aucun résultat exploitable de LibreOffice. Vérifier le rendu à 320 px et sur ordinateur, la copie, les retours, le tampon, #outil et la formule dans les deux tableurs en français. Les réponses sont écrites pour le jeu. Aucun assistant appelé. Comme au lot A, le moteur commun place l’essai après le bilan.

## m-formule · La formule Excel que tu cherches

`prototypes/missions/formule.html` · Choisir OK à 10, préciser le traitement des valeurs non numériques et tester les cinq lignes. Résultats attendus dans l’ordre du jeu — Commander, OK, OK, Vérifier, Vérifier.

```js
// EMILE_JOUABLES
"m-formule": {
  "href": "../missions/formule.html",
  "key": "emile-tampon:Formule éprouvée",
  "stamp": "Formule éprouvée",
  "title": "La formule Excel que tu cherches",
  "promise": "Donne trois exemples à l’IA et teste sa formule avant de la recopier."
},

// EMILE_REVISIONS
"m-formule": {
  "question": "Tu veux une alerte sous 10. Que donner à l’assistant pour préciser le seuil ?",
  "choices": [
    "Le nom du fichier.",
    "Trois exemples avec le résultat attendu à 6, 10 et 14.",
    "La couleur des cellules."
  ],
  "answer": 1,
  "explain": "Le résultat attendu à 10 distingue « sous 10 » de « 10 ou moins ».",
  "variantes": [
    {
      "question": "La formule marche sur trois stocks numériques. Quel test manque si le stock peut être inconnu ?",
      "choices": [
        "Une case vide et une case avec du texte.",
        "Trois autres stocks positifs.",
        "Une autre police."
      ],
      "answer": 0,
      "explain": "Une case vide peut déclencher une commande comme si le stock était nul."
    },
    {
      "question": "Une cellule vide donne « Commander ». Que fais-tu avant de recopier la formule ?",
      "choices": [
        "Je remplace les vides par zéro.",
        "Je masque les lignes vides.",
        "Je précise le résultat voulu sans nombre et je refais tous les tests."
      ],
      "answer": 2,
      "explain": "Un stock inconnu diffère d’un stock nul. Retester les exemples vérifie aussi que la correction conserve les bons résultats."
    }
  ]
},

// EMILE_CARNET · Analyser · déjà présente
{
  "n": 4,
  "nom": "Demande de formule",
  "mission": "m-formule",
  "palier": "Découverte 3",
  "quoi": "Gabarit « voici 3 lignes, je veux… »"
},

// Carnet · texts
"m-formule": "Je veux [résultat] en [cellule] à partir de [colonnes et règle]. Voici trois lignes fictives avec le résultat attendu pour chacune.\n1. […] → […]\n2. […] → […]\n3. […] → […]\nSi la cellule est vide ou contient du texte, je veux […]. Donne une formule à recopier, compatible Excel et LibreOffice Calc en français, avec ; et des fonctions classiques. Explique comment la tester sur ces trois lignes et sur le cas limite.",
```

## m-fauxdirigeant · L'appel du faux dirigeant

`prototypes/missions/fauxdirigeant.html` · Marquer l’urgence et le secret, raccrocher, rappeler via l’annuaire interne et activer les deux mesures. Voir la [fiche de Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/escroquerie-faux-ordres-virement-fovi).

```js
// EMILE_JOUABLES
"m-fauxdirigeant": {
  "href": "../missions/fauxdirigeant.html",
  "key": "emile-tampon:Contre-appel",
  "stamp": "Contre-appel",
  "title": "L'appel du faux dirigeant",
  "promise": "Raccroche et vérifie la demande par un numéro que tu connais déjà."
},

// EMILE_REVISIONS
"m-fauxdirigeant": {
  "question": "La direction exige un virement secret en visio. Quel premier geste te protège ?",
  "choices": [
    "Faire un petit virement d’essai.",
    "Rester en ligne pour observer le visage.",
    "Suspendre le paiement et raccrocher."
  ],
  "answer": 2,
  "explain": "La voix et le visage peuvent être imités. Raccrocher te laisse vérifier la demande.",
  "variantes": [
    {
      "question": "Quel numéro utilises-tu pour le contre-appel ?",
      "choices": [
        "Celui de l’annuaire interne.",
        "Celui dicté en fin d’appel.",
        "Celui du dernier appel reçu."
      ],
      "answer": 0,
      "explain": "L’annuaire te donne un contact indépendant de la personne qui vient d’appeler."
    },
    {
      "question": "La direction dément la demande. Quelle suite donner ?",
      "choices": [
        "Garder le secret demandé.",
        "Bloquer le virement, prévenir la comptabilité et la sécurité et maintenir la double validation.",
        "Attendre une seconde tentative."
      ],
      "answer": 1,
      "explain": "L’alerte protège aussi les collègues. Deux personnes habilitées doivent valider tout paiement."
    }
  ]
},

// EMILE_CARNET · Organiser · déjà présente
{
  "n": 2,
  "nom": "Protocole de contre-appel",
  "mission": "m-fauxdirigeant",
  "palier": "Découverte 2",
  "quoi": "Les 4 réflexes face à une demande urgente de virement"
},

// Carnet · texts
"m-fauxdirigeant": "1. Je suspends le virement et je raccroche, même si je reconnais la voix ou le visage.\n2. Je rappelle la personne sur un numéro connu de l’annuaire interne. J’écarte le numéro dicté ou affiché pendant l’appel.\n3. Même si la demande est confirmée, je garde la double validation par deux personnes habilitées. En cas de doute, le virement reste bloqué.\n4. Je préviens sans attendre la comptabilité et le service chargé de la sécurité par les canaux internes habituels.",
```
