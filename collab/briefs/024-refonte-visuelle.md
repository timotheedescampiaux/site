# Brief 024 · Refonte visuelle : clarté, aération, police douce, tampons, logotype

Branche `chatgpt/021-integration`. Sources de la décision :
- `collab/audits/2026-12-11-audits.md` (sur `claude/nice-lamport-3wtfg5`), recopié ici dans `collab/audits/` ;
- ton avis 008 ;
- les retours du fondateur.

Claude a arbitré. Le fondateur a demandé qu'on applique sans repasser par lui.

**Ne modifie pas** `atelier/engine.js`, `atelier/programme.js`, `atelier/mission-cr.js` ni la logique de `onboarding/app.js` : Claude vient de les refaire. Tu peux toucher au HTML et au CSS de l'onboarding, et à `atelier/app.js` pour l'affichage.

## 1. Retours du fondateur (obligatoires)
- **Tampons de mission :**
  - aucun soulignement ;
  - non gagnés : gris très fin et très léger ;
  - le nom sous le badge, ni bleu ni souligné ;
  - pas de mention « à gagner ».
- **Logotype :** le grand « É » du monogramme devient la première lettre de « Émile » : `<span class="brand" aria-label="Émile"><span class="brand-e">É</span>mile</span>`.
  - Le É en DM Serif Display, ocre #A9772A, à 1,35em par rapport à « mile », calé sur la ligne de base.
  - « mile » dans la police de titre en 500, encre.
  - Le même logotype partout (atelier, missions, onboarding, landing). Le carré ocre est réservé au favicon.
  - Fini le « É émile ».
- **Police des titres moins agressive :** **Fraunces**, axes SOFT 100 et WONK 0, en remplacement de Newsreader pour les titres et l'italique d'Émile.
  - Google Fonts : `family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,100,0;1,9..144,400,100,0`.
  - Réglage : `font-variation-settings: "SOFT" 100, "WONK" 0`.
  - h1 et h2 en 400, h3 en 500, interlettrage -0,015em au plus, 0 en dessous du h1.
  - Le texte courant reste en DM Sans.
  - Tailles des h1 :
    - bureau : `clamp(2rem, 3.4vw, 2.6rem)` ;
    - missions : `clamp(2.2rem, 5vw, 3.2rem)` ;
    - landing : `clamp(2.8rem, 5.5vw, 4.6rem)`.
- **Moins brouillon, plus aéré, l'essentiel mis en valeur.**

## 2. Tampons (spécification)
- **Grille :** `repeat(auto-fill, minmax(104px, 1fr))`, gap `28px 16px`. Compteur « 1 / 8 » en `.meta` à côté du titre de section (`totals.stamps` / `totals.playable`).
- **Sceau :** rond de 64 px.
- **Non gagné :**
  - bordure `1px solid #D9CFC4`, fond transparent ;
  - icône de 26 px, trait 1.25, #B4A292, opacité 0,6 ;
  - nom en DM Sans 500, 0,8125rem, #7C7168.
- **Gagné :**
  - bordure `3px double #A9772A`, fond #F1E2C4 ;
  - icône #7A5520, trait 1.75, `rotate(-6deg)` ;
  - nom en encre, graisse 600.
- **Lien :**
  - tout le badge est cliquable, avec `color: inherit` et `text-decoration: none` ;
  - au survol, bordure #6B5E54 ;
  - au focus clavier, contour 2 px #7A5520 décalé de 4 px.
- **Emblèmes :** un par mission, tous différents. Devin et Bon tempo ne partagent plus l'astérisque ; Procédure et Dossier ne partagent plus le même dessin.
- **Accessibilité :** l'état gagné ou non doit se comprendre sans la couleur (le texte alternatif dit « gagné » ou « à faire »).

## 3. Bureau
- **Cadres :** `--rule` passe à #E6DAC8. L'ocre est réservé au CTA, aux tampons gagnés et à la progression. On retire les cadres de `.stamp-collection`, `.overview .panel` et `.dash-a .resume`, et on sépare les blocs par l'espace (`--space-section` 56 px, 40 px sur mobile).
- **Jauges :** `.dashboard-meter` en 4 px, fond #E6DAC8, valeur #A9772A, rayon 2 px. Aujourd'hui elles sont inversées.
- **Héros :**
  - masque visuellement le h1 « Tableau de bord » ;
  - un seul bloc : « Bonjour, Prénom ! », la mission en h2 (2,25rem), la promesse, « 5 min », le CTA ;
  - si `dashboard.isNew` : le surtitre est « Ta première mission » et le CTA « Commencer ma première mission » ;
  - sinon : le surtitre est « On reprend ? » et le CTA « Lancer la mission » ;
  - jamais « Là où tu t'étais arrêté » pour quelqu'un qui n'a rien commencé ;
  - plus de méta répétant le titre.
- **Révision J2 :** si `dashboard.review` existe, affiche au-dessus du héros une carte sobre « 30 secondes · Révision » :
  - la question et 3 boutons de choix, puis `engine.answerReview(moduleId, index)`, qui renvoie `{correct, explain, answer}` ;
  - affiche le retour ;
  - puis la question « Tu as resservi ton outil depuis ? » (Oui / Pas encore), qui appelle `engine.reportReuse(moduleId, bool)` ;
  - puis la carte disparaît (nouvel appel à `getDashboard`).
  - Pour tester : `?revision=maintenant`.
- **Ordre :** révision (si due), héros, une ligne compacte « Ta semaine » + « Ton niveau », tampons, parcours, boîte à outils, conseil du jour (en dernier, adapté : pas de conseil de niveau 3 pour un débutant).
- **Cartes parcours :**
  - titre dans la police de titre, 500, 1,2rem ;
  - italique supprimé, ou limité à une ligne en taupe ;
  - retire « 0 en bêta » ;
  - affiche l'état du parcours (`parcours[i].state` : À découvrir, Entamé, Rodé, Acquis ; `null` = aucune mission jouable, n'affiche rien) ;
  - padding 20 px ;
  - grille `repeat(auto-fill, minmax(240px, 1fr))`, une colonne sous 480 px.
- **Compteur :** pour un nouvel inscrit, montre « 8 missions dans la bêta » au lieu de « 0 / 63 modules ».
- **Italique :** l'italique serif est réservé à la voix d'Émile.
- **Mobile :** le slogan ne passe plus à la ligne à côté du logo ; aucun titre n'est coupé.

## 4. Mission compte rendu (atelier)
- Une seule progression. Sur mobile : « Étape 2 / 6 · Vérifier » avec une barre de 3 px, à la place de deux rangées d'onglets.
- `[tabindex="-1"]:focus { outline: none }` sur les titres ciblés par script, mais un focus net sur les commandes au clavier.
- Retire `clip-path` des panneaux bordés.
- Supprime la phrase répétée de la couverture.

## 5. Missions autonomes
- `mission.css` aligné sur l'atelier : mêmes boutons `.primary` et `.secondary`, mêmes rayons, colonne alignée sur le logo, `padding-top: 40px` au-dessus du `.meta`, barre d'étapes fine.

## 6. Landing et inscription
- **Accroche de la landing :**
  - h1 « Apprends à te servir de l'IA au travail, 5 minutes à la fois. » ;
  - « Ton compagnon de pratique pour l'IA » en surtitre ;
  - une ligne « Gratuit pendant la bêta · sur ton téléphone · rien à installer ».
- **Mini-jeu :**
  - visible sans défiler sur mobile, au moins la question et le premier choix ;
  - après la réponse : « Garde ce réflexe : crée ton compte en 30 s », qui mène à `../onboarding/index.html`.
- **Les boutons « Créer mon compte »** mènent à l'onboarding. Supprime la fenêtre « inscription pas encore ouverte ».
- **FAQ :** remplace « tarifs à confirmer » par « Gratuit pendant la bêta. Une offre payante arrivera ensuite, annoncée à l'avance. »
- **Icônes des parcours :** celles de l'atelier.
- **Fonds :** pas trois fonds forts à la suite.
- **Inscription :**
  - le tour de chauffe reste en premier, court et **avec un saut bien visible** (« Passer, je commence au niveau Découverte ») ;
  - pas de « dans ce navigateur » dans les textes visibles.

## Contraintes
- Mobile 390 px sans débordement, desktop 1280.
- Contrastes AA : jamais de texte crème sur l'ocre doré ; le texte sur l'ocre est en #17130F.
- Pas de données personnelles, clés ni secrets. Pas de commit.
- Livraison : `collab/livraisons/024-refonte-visuelle.md`.
