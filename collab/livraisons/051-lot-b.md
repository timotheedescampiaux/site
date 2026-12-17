# 051 · Lot B · Pratique

Deux missions de 5 min. Le catalogue indique encore 7 min pour la synthèse et 6 min pour le feedback. Ouvertures locales en l’absence d’entrée dans EMILE_ENJEUX. Le moteur commun attribue le tampon au bilan, avant « À toi ». Les trois cases servent à la relecture. Les réponses simulées sont écrites pour le jeu, sans appel externe.

Contrôle Node avec scènes simulées sur les 30 combinaisons accessibles. Scores et nombres d’erreurs conformes. Chromium bloqué par le bac à sable. Vérifier dans le navigateur à 320 px et sur ordinateur le retour arrière, la copie, le tampon, la carte et #outil.

Blocs à intégrer par Claude. Les variantes suivent l’ordre J7 puis J21. Tampons absents du programme lors du contrôle.

## m-synthese · 40 pages → une page pour décider

`prototypes/missions/synthese.html` · Corriger le ménage compris et rétablir l’accord écrit en attente.

Carte 10 déjà présente dans Analyser. Conserver la carte sans la dupliquer et ajouter le texte dans carnet.js.

```js
// EMILE_JOUABLES
"m-synthese": {
  "href": "../missions/synthese.html",
  "key": "emile-tampon:Pages à l’appui",
  "stamp": "Pages à l’appui",
  "title": "40 pages → une page pour décider",
  "promise": "Vérifie chaque affirmation à la page citée et rétablis ce qui change la décision."
},

// EMILE_REVISIONS
"m-synthese": {
  "question": "La note dit « livraison comprise (p. 8) ». Que vérifies-tu ?",
  "choices": [
    "La longueur de la note.",
    "La clause de livraison page 8.",
    "La présence du logo."
  ],
  "answer": 1,
  "explain": "Le numéro indique où relire la clause. Il ne garantit pas le sens de la phrase.",
  "variantes": [
    {
      "question": "Le devis exige un acompte. La synthèse oublie cette condition. Que rétablis-tu ?",
      "choices": [
        "L’acompte et la page qui le précise.",
        "Le titre complet du devis.",
        "Une estimation de la date de livraison."
      ],
      "answer": 0,
      "explain": "L’acompte change la somme à prévoir dès la commande."
    },
    {
      "question": "Tes extraits ne disent rien sur la garantie. Que mets-tu dans « Ce qui manque » ?",
      "choices": [
        "Garantie standard.",
        "Aucune garantie.",
        "Garantie à vérifier dans le dossier complet."
      ],
      "answer": 2,
      "explain": "Le silence des extraits ne permet pas de conclure pour tout le dossier."
    }
  ]
},

// EMILE_CARNET · Analyser
{
  "n": 10,
  "nom": "Synthèse avec pages citées",
  "mission": "m-synthese",
  "palier": "Pratique 2",
  "quoi": "Prompt de synthèse pour décider"
},

// Carnet · texts
"m-synthese": "À partir des seuls extraits fournis, prépare une page maximum pour la décision indiquée. Cite la page de chaque fait, chiffre et condition. Distingue les faits des déductions. Signale les limites de la couverture du dossier. Termine par « Ce qui manque » avec les informations à vérifier avant de décider. N’invente ni réponse ni numéro de page.\n[Décision et extraits numérotés]",
```

## m-feedback · Un feedback difficile, bien formulé

`prototypes/missions/feedback.html` · Retirer le jugement et les trois rappels inventés, puis demander la référence sur le prochain bon.

Carte proposée au numéro 42, à coordonner avec les autres lots. Ajouter son numéro à Écrire, son dessin dans paths et son nom dans tool du catalogue.

```js
// EMILE_JOUABLES
"m-feedback": {
  "href": "../missions/feedback.html",
  "key": "emile-tampon:Parole juste",
  "stamp": "Parole juste",
  "title": "Un feedback difficile, bien formulé",
  "promise": "Pars d’un fait, explique son impact et formule une attente sans juger la personne."
},

// EMILE_REVISIONS
"m-feedback": {
  "question": "Quel fait peux-tu reprendre à partir d’un bon sans prix ?",
  "choices": [
    "Tu manques de rigueur.",
    "Tu as voulu aller trop vite.",
    "Le prix manque sur ce bon."
  ],
  "answer": 2,
  "explain": "Le bon permet de constater l’absence du prix. Il ne révèle aucune intention.",
  "variantes": [
    {
      "question": "L’IA ajoute « toute l’équipe a attendu ». Tu sais seulement que tu as dû rappeler. Que gardes-tu ?",
      "choices": [
        "J’ai dû rappeler.",
        "Tout le monde a perdu du temps.",
        "Tu as bloqué le service."
      ],
      "answer": 0,
      "explain": "Ton appel est vérifiable. L’effet sur le reste de l’équipe est inventé."
    },
    {
      "question": "Le message est exact mais te paraît froid pour un sujet délicat. Que fais-tu ?",
      "choices": [
        "Je l’envoie tel quel.",
        "Je le reformule avec mes mots et j’en parle en privé.",
        "J’ajoute un reproche pour être clair."
      ],
      "answer": 1,
      "explain": "Tu connais la relation. De vive voix, tu peux aussi écouter la réponse."
    }
  ]
},

// EMILE_CARNET · Écrire
{
  "n": 42,
  "nom": "Préparer un feedback",
  "mission": "m-feedback",
  "palier": "Pratique 2",
  "quoi": "Pars d’un fait, explique son impact et formule une attente sans juger la personne."
},

// Carnet · texts
"m-feedback": "Reformule mes notes en trois phrases que je pourrais dire de vive voix. Commence par le fait observable, précise son impact concret puis exprime mon attente sous forme de demande. Garde le tutoiement. N’ajoute ni intention, ni jugement sur la personne, ni fait. S’il manque un élément, pose-moi une question.\n[Fait, impact et attente]",
```

