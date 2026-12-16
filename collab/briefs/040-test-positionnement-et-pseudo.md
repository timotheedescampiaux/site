# Brief 040 · Test de positionnement fun + bandeau au bureau + pseudo unique

Pas de données personnelles, clés ni secrets. Ne commite pas : Claude teste, commite et publie.
Ne modifie pas `prototypes/landing/*` (Claude y travaille en parallèle), ni `positionnement/adaptatif.js` et `positionnement/defis.js` (moteur et contenu validés par Claude : lis-les, ne les change pas ; si tu vois une erreur, signale-la dans ta livraison).

## Contexte

Décision du fondateur (16/12/2026) : après l'inscription, l'utilisateur arrive directement sur la plateforme (le bureau, `atelier/`). Tant qu'il n'a pas fait le test de positionnement, une section **très visible** l'invite à le faire. Le test doit être complet, progressif et **fun, pas un QCM**. Plus tard viendra une section Amis/Communauté : il faut donc dès maintenant un **pseudo unique**.

## 1. Page du test : `prototypes/positionnement/index.html` (+ `test.css`, `test.js`)

Moteur et contenu déjà écrits :
- `adaptatif.js` → `EmilePlacement.createSession(EmileDefis.DEFIS)` : `current()` donne le défi, `answer(score)` renvoie `{finManche, fin, state, prochaine}`, `state()` donne `{manche, numero, total, palier, niveau}`, `result()` donne le résultat final.
- `defis.js` → `EmileDefis.DEFIS` (30 défis), `EmileDefis.scorer(defi, reponse)` renvoie 0, 0,5 ou 1, `EmileDefis.ingredientsPresents(defi, texte)` pour les pastilles en direct, `EmileDefis.DOMAINES`.
- 7 mécaniques (`defi.mech`), à rendre chacune en interaction tactile, sans glisser-déposer obligatoire (toucher suffit, clavier OK) :
  - `strike` : `source` en carte « notes », `lignes` touchables qui se barrent au stylo rouge (re-toucher annule). Réponse = indices rayés.
  - `prompt` : textarea pré-remplie avec `depart`, pastilles des `ingredients` qui s'allument en direct (`ingredientsPresents`). Réponse = texte.
  - `sort` : chaque carte a deux boutons-bacs (`bacs[0]`, `bacs[1]`), la carte « tombe » visuellement dans son bac. Réponse = tableau de bacs.
  - `order` : étapes mélangées (jamais déjà dans le bon ordre), on les touche dans l'ordre, elles se numérotent ; toucher une étape numérotée l'annule. Réponse = indices d'origine dans l'ordre touché.
  - `trust` : `doc` en bulle de réponse IA, curseur 0-100 avec libellés « Je m'en sers tel quel » ↔ « Je vérifie tout, source à l'appui ». Réponse = valeur.
  - `fix` : champ numérique (clavier `inputmode="decimal"`) avec `unite`. Réponse = valeur tapée.
  - `redact` : `morceaux` affichés comme un texte continu ; toucher un morceau le recouvre d'un bandeau noir (re-toucher annule). Réponse = indices masqués.
- Bouton « Valider » explicite (désactivé tant qu'il n'y a pas de réponse), puis retour immédiat : tampon « Bien vu » (1), « Presque » (0,5) ou « Pas cette fois » (0), l'`explication` en une phrase, et la bonne réponse montrée sur l'interaction (lignes fausses entourées, bons bacs, bon ordre, zone juste sur le curseur, bonne valeur, morceaux à masquer). Bouton « Défi suivant ».
- Aide après 20 s sans action (règle §6 bis) : rappel de la consigne en une phrase.

### Ce qui le rend fun (obligatoire)
- **3 manches** : « Manche 1 · Échauffement », « Manche 2 · … », « Manche 3 · Le sprint final ». Compteur « Défi n / 15 » et une barre en 3 segments.
- **Entre deux manches** : écran de passage animé façon jeu classé. « Manche 2 débloquée : défis niveau {prochaine} », avec ton rang provisoire (le `niveau` de `state`) sur une petite échelle. Ne jamais afficher de baisse : l'échelle montre seulement le rang atteint.
- Série de réussites (« 3 d'affilée ») avec petit effet, sobre ; respecte `prefers-reduced-motion`.
- **Résultat final** : révélation animée du palier sur l'échelle des paliers (`window.EMILE_PALIERS` dans `atelier/catalogue.js`, index = `result().palier`) : « Ton niveau de départ : Pratique 2 · J'adapte le résultat ». Fourchette honnête en petit (`result().fourchette`). Profil par compétence (`result().domaines`, libellés de `DOMAINES`) en 5 barres. Ta mission conseillée : la première de `EMILE_ORDRE[min(2, floor(palier/3))]` qui n'est pas dans `result().modules`. Boutons « Aller à mon bureau » et « Commencer cette mission ».
- Bouton discret « Je finirai plus tard » à tout moment → retour au bureau (le test reste à faire).

### Enregistrement
À la fin : écrire dans `localStorage` et `sessionStorage` la clé `emile.onboarding.placement` = `{ name, username, level: result.niveau, ...result }` (name et username lus depuis le compte courant, voir §3). Le moteur du bureau sait déjà lire `source: "test"` et `palier` (`engine.loadPlacement`, fait par Claude).

## 2. Bandeau du bureau (`atelier/app.js`, `atelier/*.css`)

- `readPlacement()` existe. Si le placement n'a pas `source === "test"` (nouvel inscrit, ou ancien tour de chauffe), afficher **en haut du tableau de bord, au-dessus de tout**, une grande carte :
  - Titre : « Fais ton test de niveau »
  - Texte : « 15 défis, 10 minutes, zéro QCM. Le test s'adapte à tes réponses et tes missions s'adaptent à ton niveau. »
  - Bouton principal « Commencer le test → » vers `../positionnement/index.html`.
  - Visuel joueur (stylo rouge, curseur, cartes), dans l'esprit sous-main / carnet. Elle doit être LA chose qu'on voit en arrivant, sur téléphone aussi.
- Une fois le test fait : la carte disparaît, remplacée par une ligne discrète « Test de niveau fait le {date} · Refaire le test » (lien).
- Mode démo (aucun compte, `loadDemoProfile`) : pas de bandeau.

## 3. Pseudo unique (`onboarding/app.js`, `onboarding/index.html`, `onboarding/styles.css`)

- Après la création du compte (formulaire prénom + e-mail, ou Google/Apple), nouvel écran **« Choisis ton pseudo »** :
  - Pré-rempli avec une suggestion : prénom sans accents en minuscules + 2 chiffres (ex. `sacha42`), modifiable.
  - Règles : 3 à 20 caractères, lettres, chiffres, `_` et `.` ; insensible à la casse ; liste réservée (`emile`, `admin`, `support`, `moderateur`, `moderation`, `equipe`, `contact`, `aide`).
  - Unicité (prototype) : refuser un pseudo déjà pris par un autre compte de `emile.onboarding.accounts` ou de la liste fictive `["sacha", "camille", "lea", "hugo", "nadia"]`. Vérification en direct, message clair, 2 suggestions libres en un toucher.
  - Une phrase : « Ton pseudo sera visible par tes amis quand la partie Communauté ouvrira. Ton prénom et ton e-mail restent privés. »
  - Bouton « C'est mon pseudo → ».
- Ensuite : écrire le placement minimal `{ name, username, level: "Découverte", modules: [], source: "compte" }` dans `emile.onboarding.placement` (local + session) et aller **directement au bureau** `../atelier/index.html` (le bandeau du test y attend l'utilisateur). Le tour de chauffe de 6 situations n'est plus sur le chemin d'inscription (garde le code, il sert de secours).
- Si l'URL de l'onboarding contient `#inscription`, ouvrir directement `showAccount()` (pas l'écran d'accueil qui répète la promesse).
- Garder la reprise existante depuis la page d'accueil (`emile.landing.inscription`, auto-envoi du formulaire) : après elle, on arrive sur l'écran pseudo.
- Connexion d'un compte existant : pas d'écran pseudo s'il en a déjà un.

## 4. Contraintes

- Règles §6 bis des missions : une consigne en une phrase, action explicite, conséquences visibles, aide après 20 s.
- Téléphone d'abord (390×844), aucun débordement horizontal, cibles ≥ 44 px, contrastes AA, focus visible, `aria-live` pour les retours.
- Polices et couleurs existantes (Literata + Figtree, palette encre/ocre/crème), style sous-main / carnet / stylo rouge.
- Pas de bibliothèque externe.

## Livraison

`collab/livraisons/040-test-positionnement.md` : fichiers touchés, captures non requises (Claude teste avec Playwright), points d'attention.
