# Brief 038 · Les 7 autres missions au format visuel

Branche `chatgpt/021-integration`. Ne committe pas. Pas de données personnelles, clés ni secrets.
À lire : `/home/user/site/docs/consignes-permanentes.md`, puis la mission compte rendu v2 (`atelier/app.js`, `showReportMission`, et `mission-cr2.js`), qui sert de **référence de style**.

## Décision du fondateur

> « Passe les 7 autres missions au format visuel. »

Il a jugé l'ancien format « très fade, très ligne de code, ligne à lire, très scolaire ». La mission compte rendu v2 lui plaît : des objets qu'on manipule (cartes, carnet manuscrit, stylo rouge, mail qui se tape, enveloppe qui part, réponse qui arrive, tampon) et une consigne claire à chaque étape. Il a aussi demandé (brief 036) **qu'on sache toujours quoi faire et où on en est** : compteur, bouton principal explicite, indice si on bloque.

## Le principe

Pour chaque mission de `prototypes/missions/*.html`, on remplace les écrans de questionnaire (`read` / `answer`) par une **scène visuelle manipulable**.

**On garde, sans les changer :** le scénario, les données, les bonnes réponses, le calcul de `score`, les `errors` et le `summary`. Ce sont les décisions pédagogiques de Claude.

**On garde aussi :** le contrat `mission({...})`, le débrief (`EmileScreens.debrief`), le tampon, l'outil, l'essai « Pour de vrai », `Carnet.reward`, et l'enregistrement de la progression. Tu peux étendre `mission.js` et `screens.js` pour qu'une mission fournisse ses propres pages visuelles.

**Un kit commun.** Crée `missions/visuel.css` et `missions/visuel.js` avec les objets réutilisables : feuille de papier, carnet manuscrit (police Kalam), cartes à jouer, main de cartes, feutre noir, stylo rouge, loupe, mail ou chat qui se tape, enveloppe qui s'envole, bulle de réponse, tampon, jauge et compteur collant, bandeau de transition, bouton « Un indice ». Reprends le langage visuel de la mission compte rendu v2 et du bureau Sous-main (encre bleue, crème, or).

## Les 7 scènes (concepts de Claude)

### 1 · `caviarde.html` · Collable ? Caviarde !
- **La scène.** Le mail de reprise est une feuille sur le bureau. Le joueur prend le **feutre noir** et touche les fragments à masquer : un trait noir s'étire dessus, et un second toucher l'efface.
- **Le compteur.** « Fragments masqués : n ». Au-dessus de la feuille, une consigne : « Masque ce qui identifie la personne ou révèle sa santé. Garde ce qui sert à la liste de tâches. »
- **La suite.** « Coller dans l'assistant RH → » : la feuille glisse dans une fenêtre de chat.
  - Si un indice reste visible, la règle RH bloque le collage avec un tampon rouge « Bloqué ».
  - Si un détail utile a été masqué, l'assistant demande de préciser.
  - Sinon, l'assistant tape sa liste générique.

### 2 · `devin.html` · Fiche prospect : le sûr et le deviné
- **La scène.** Une fiche prospect sur un porte-bloc.
- **Champ 1.** L'IA « tape » le champ. Au-dessus apparaît une **barre de suggestions** de type clavier de téléphone : les 3 suites possibles, avec des barres de « plausibilité » qui se remplissent. Le joueur choisit.
- **La relecture.** La fiche paraît prête. On ouvre la **plaquette de la laiterie** (le document source) à côté, avec une **loupe**. Pour chaque champ, le joueur compare et choisit : garder la valeur, prendre celle du document, ou poser l'étiquette « Non trouvé ».
- **Le résultat.** Les champs justifiés reçoivent un petit tampon vert « Sourcé ». La fiche part dans la bannette « Service qualité », ou reste en attente.

### 3 · `assemble.html` · Assemble ta demande
- **La scène.** Les 3 blocs fixes (Objectif, Contexte, Format) sont posés comme des cartes, emboîtés dans un cadre « Ta demande ».
- **L'envoi.** Le mail généré apparaît dans un faux client mail, avec la ligne fautive « −10 % ». Le joueur l'envoie : une enveloppe vole vers « 140 clients ».
- **Le problème.** La réponse du client arrive en bulle : « Je réserve pour profiter des −10 %… »
- **La correction.** Une main de 3 cartes garde-fou. Le joueur en pose une dans la 4e case. Le mail se réécrit en direct (effet de frappe sur la ligne qui change) et repart. La nouvelle réponse du client arrive.

### 4 · `rapide-reflechi.html` · Rapide ou réfléchi ?
- **La scène.** Le tableau de la régie, avec une **jauge de temps** (25 min) en forme d'horloge ou de sablier, qui se vide visiblement à chaque choix.
- **Les tâches.** Trois cartes. Pour chacune, de gros jetons : ⚡ Rapide · 2 min, 🧠 Réfléchi · 10 min, et pour la date, ✉ Ouvrir le courrier · 5 min. Un jeton trop cher est grisé, avec la mention « pas assez de temps ».
- **Le planning.** Une **frise horaire** samedi et dimanche, avec des barres d'équipe. Les écarts de repos (7 h sur 11, 9 h sur 11) s'allument en rouge quand on contrôle. Les renforts s'ajoutent comme des avatars qui rejoignent la frise.
- **La fin.** Le courrier de la mairie s'ouvre comme une enveloppe. Le dossier glisse vers la régie.

### 5 · `recherche.html` · Recherche approfondie
- **La scène.** À gauche, une **diapositive** de comité sur un chevalet, avec **2 emplacements**. À droite, les 4 chiffres du rapport en fiches bristol.
- **Le choix du périmètre.** Deux étiquettes au début.
- **La vérification.** « Ouvrir la source » retourne la fiche et montre la source avec l'extrait surligné, ou « Page introuvable » barré. Le joueur pose la fiche sur la diapo (« Retenir ») ou dans la corbeille « Écarter ». La diapo se construit en direct.
- **La fin.** « Présenter » : le comité réagit, par une bulle et un tampon « Gardée » ou « En attente ».

### 6 · `skills.html` · Skills · La fiche procédure
- **La scène.** Un dossier `rapport-hebdo` avec une **étiquette** (la description de la skill), et un **portique** devant.
- **Le problème.** Les demandes arrivent comme des enveloppes sur un tapis. La skill actuelle s'active à tort sur le mail de livraison : le portique s'allume, et un rapport en 4 rubriques sort pour un simple mail.
- **La correction.** Le joueur choisit parmi 3 étiquettes et la colle sur le dossier. Les 3 demandes repassent une à une : le portique s'allume ou non, et la sortie apparaît (rapport en 4 rubriques, ou réponse ordinaire).
- **Le tableau final.** ✓ / ✗ par demande.

### 7 · `sous-agents.html` · Sous-agents · Ton équipe
- **La scène.** Deux petits **agents à leur bureau** (avatars au trait). Le joueur glisse, ou touche, les chemises « Devis Tilleul » et « Devis Orme » vers chacun. « Lancer en parallèle » : deux barres de progression avancent en même temps.
- **Le retour.** Chaque agent rend sa fiche, et l'écart HT / TTC est surligné en rouge entre les deux fiches.
- **La consigne commune.** Le joueur choisit la carte règle et relance Orme.
- **La vérification.** Le devis Orme s'ouvre à la loupe, et le joueur touche le bon montant (900 HT, 180 TVA ou 1 080 TTC).
- **La comparaison.** Une **balance** penche vers le devis le moins cher quand le joueur choisit.

## Pour toutes les missions
- **Un seul geste principal** par écran, une consigne en une phrase, et un bouton d'action explicite (« Envoyer », « Ouvrir la source », « Coller dans l'assistant ») plutôt que « Suivant ».
- **Un indicateur de progression** clair (étape n / N), et un **indice** après 20 s d'inaction sur une étape de décision.
- **Les conséquences se voient** : une réponse qui arrive, un tampon, une jauge qui bouge. On n'affiche jamais un paragraphe d'explication à la place.
- **Mobile 390 px :** pas de débordement, cibles d'au moins 44 px, le glisser-déposer a toujours une alternative au toucher.
- `prefers-reduced-motion` respecté. Contraste AA.
- **Les tests.** Garde des noms accessibles explicites sur les boutons. Dans la livraison, donne pour chaque mission **le chemin gagnant**, c'est-à-dire la suite de boutons à cliquer avec leur texte exact, pour que Claude automatise les tests Chromium.

## Organisation
Claude te lance en **deux lots, l'un après l'autre** :
- **Lot A** : le kit commun, puis caviarde, devin et assemble ;
- **Lot B** : rapide-reflechi, recherche, skills et sous-agents, avec le kit du lot A.

Ne fais que le lot indiqué dans la commande.

## Livraison
`collab/livraisons/038-sept-missions-visuelles.md`. Ajoute une section par lot.
