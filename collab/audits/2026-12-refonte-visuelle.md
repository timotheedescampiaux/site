# Émile : refonte visuelle

*Note de direction artistique. Elle répond au retour du fondateur : « c'est moche, il n'y a rien, pas assez de bleu, on lit mal, la page de parcours est vide et monotone, le J est bizarre, trop d'étapes ». Elle répond aussi à la fusion badge + outil en « cartes de compétence ».*

Captures de l'état actuel : `shots/da-bureau-d.png`, `da-bureau-m.png`, `da-parcours-d.png`, `da-parcours-m.png`, `da-mission-d.png`, `da-mission-m.png`. Les spécimens de polices sont dans `da-fonts.png` et `da-fonts-j.png`. Tous ces fichiers sont dans `/tmp/claude-0/-home-user-site/f9aa003b-31e2-5712-b6ef-ca919c3be036/scratchpad/shots/`.

Ce que dit cette note en une phrase : **on passe d'une page en papier crème, toute au même ton, à une app à deux matières. Le bleu d'encre porte la structure (bandeaux, cartes de parcours, états). Le papier clair porte la lecture. L'ocre ne sert qu'à l'action et à la récompense. Chaque parcours a sa propre couleur.**

---

## 1. Diagnostic visuel

### 1.1 Problèmes communs à tous les écrans

| Axe | Constat mesuré | Effet |
|---|---|---|
| **Monotonie des fonds** | Fond `#FFFCF5`, cartes `#FBF5E9` (contraste fond/carte **1,06:1**), bandeaux `#F2E6D3` (**1,20:1**), filets `#E6DAC8` (**1,35:1**). Quatre beiges presque identiques. | Rien ne se détache. L'œil ne voit ni où commence une carte ni ce qui est important. C'est le « tout dans les mêmes tons ». |
| **Bleu absent** | Le bleu `#23466B` n'apparaît qu'à deux endroits : l'illustration du bureau et la pastille « Découverte ». Il couvre moins de 5 % de la surface. | La marque n'a pas de couleur dominante. On ressent du « beige », pas « Émile ». |
| **Texte secondaire trop pâle** | Taupe `#6B5E54` sur crème : 5,77:1, conforme mais terne et chaud sur chaud. Libellés des tampons `#7C7168` : 4,64:1, à la limite. Sceaux non obtenus `#B4A292` : **2,40:1**, sous le seuil de 3:1 exigé pour un élément graphique. | Les textes secondaires se dissolvent dans le fond. D'où le « on lit mal ». |
| **Hiérarchie typographique plate** | Les H1, H2 et H3 sont tous en Fraunces 400-500, avec des tailles proches (1,3 / 1,85 / 2,6 rem). Les labels sont en capitales de 12 px gris. | Un titre de section (« Tes parcours ») pèse autant qu'un titre de carte. Il n'y a pas de point d'entrée. |
| **Police** | Le **J de Fraunces descend sous la ligne de base**, avec un crochet calligraphique (vérifié dans `da-fonts-j.png`). Le « Je », le « J'ai » et le « Jeudi » ont l'air de trébucher. Les axes SOFT et WONK ajoutent des formes molles. | C'est « le bas du J trop bizarre ». Fraunces est à retirer partout, logo compris. |
| **Densité / rythme** | Les sections sont séparées par 56 px de vide et des filets à 1,35:1. Il n'y a ni bloc de couleur ni changement de matière. | Une longue page « document Word ». C'est « il n'y a rien ». |
| **Récompenses invisibles** | 8 tampons gris clair (0/8) et une « Boîte à outils » vide en texte seul. | L'utilisateur voit surtout ce qu'il n'a pas. Ce qu'il peut gagner ne fait pas envie. |

### 1.2 Le bureau (`da-bureau-d.png`)

- **Hiérarchie** : le seul élément fort est l'illustration bleue, à droite, et elle n'est pas cliquable. Le bouton « Lancer la mission » (ocre, 46 px) est correct mais isolé. Le « Bonjour, Sacha ! » en serif 24 px fait concurrence au titre de mission.
- **« Ton niveau » / « Ta semaine »** : deux colonnes de texte entre deux filets. L'échelle de niveaux est une rangée de 5 pastilles de 12 px qu'on ne remarque pas, et rien n'indique la distance jusqu'au niveau suivant.
- **Tampons** : 8 cercles de 64 px à 2,4:1. Ils apparaissent comme des emplacements vides et désactivés.
- **Parcours** : 8 cartes beiges strictement identiques, une icône de 24 px taupe, un label « À DÉCOUVRIR » en capitales. Elles n'ont **aucune couleur propre, aucune progression et aucun nombre de modules**. On ne peut pas distinguer « Agents » de « Bien demander » sans lire.
- **Boîte à outils** : une phrase. Cette section disparaît avec la fusion badge + outil.
- **Mobile 390** (`da-bureau-m.png`) : 2 600 px de défilement. Les 8 parcours empilés en pleine largeur occupent 1 200 px de cartes beiges identiques. Les tampons sont coupés à droite (« Demande car… »).

### 1.3 La page de parcours (`da-parcours-d.png`)

C'est l'écran le plus faible.
- **En-tête** : bloc `#F2E6D3` sur fond `#FFFCF5` (1,20:1), icône taupe de 24 px, H1 de 40 px et un seul bouton secondaire « Retour au bureau ». **Aucune information utile** : ni nombre de modules, ni durée, ni progression, ni prochaine étape.
- **Liste** : 8 cartes de 1 120 px de large, toutes du même gabarit (titre serif, « NIVEAU 1 », « Tu sauras… »). Les états se distinguent à peine : « Plus tard » utilise un fond `#F2E6D3` contre `#FBF5E9` pour « Disponible ». La différence est quasi nulle. La pastille d'état est minuscule (11 px), en haut à droite, hors du parcours de lecture.
- **6 modules sur 8 sont « Plus tard »**, chacun avec la même phrase « Hors bêta, il arrive dans une prochaine version. » répétée 6 fois. La page est surtout faite de promesses, rendues avec autant de place que le contenu jouable.
- **Aucune notion de chemin** : pas d'ordre visible, pas de début ni de fin, pas de « tu es ici ».
- **En 3 secondes on voit** : un titre et une pile de rectangles beiges. **On devrait voir** : la couleur du parcours, où j'en suis (2/8), quoi faire maintenant (un gros bouton) et ce que je vais gagner (les cartes).

### 1.4 La mission (`da-mission-d.png`)

- **13 points de progression** de 8 px chacun : on sait d'emblée que ce sera long. C'est le « trop d'étapes ». Les points sont trop petits pour être lus comme une progression.
- **L'écran 1 est vide à 70 %** : un H1 et deux lignes de texte, puis 450 px de crème jusqu'à la barre d'actions. Il n'y a pas d'image, de schéma ni d'exemple.
- Le bouton « Retour » à gauche est inactif (texte `#B49462` ≈ 2,6:1). Il prend la moitié de la largeur pour rien.
- La mission n'a ni la couleur de son parcours ni rien qui la rattache à la carte qu'elle fait gagner.

---

## 2. Typographie

### 2.1 Critères

1. Un **J qui reste sur la ligne de base**. Contrôlé sur le spécimen `da-fonts-j.png` : Fraunces, Source Serif 4 et Merriweather descendent et sont écartées. Literata, Lora, Newsreader et toutes les sans testées restent sur la ligne.
2. Une grande hauteur d'x pour la lecture à l'écran, et un `I`, un `l` et un `1` différenciables.
3. Une famille variable ou à poids multiples sur Google Fonts, avec tout le jeu Latin étendu (É, œ, « », espace fine).
4. Chaleureuse sans être enfantine. Le public est fait d'adultes actifs, et on ne veut pas l'effet « app pour enfants ».

### 2.2 Proposition A, **recommandée** : Literata + Figtree

| Rôle | Police | Poids | Taille desktop / mobile | Interlignage | Approche |
|---|---|---|---|---|---|
| Display (H1 bureau, H1 parcours) | **Literata** (opsz auto) | **700** | 48 / 34 px | 1,08 | −0,02 em |
| H2 section | Literata | **600** | 30 / 24 px | 1,15 | −0,01 em |
| H3 carte, module | Literata | **600** | 20 / 18 px | 1,25 | 0 |
| Texte courant | **Figtree** | **400** | 17 / 16 px | 1,55 | 0 |
| Texte d'interface, chapeaux | Figtree | **500** | 15 px | 1,4 | 0 |
| Boutons, chiffres, pastilles | Figtree | **700** | 16 px (bouton) / 13 px (pastille) | 1 | +0,01 em |
| Sur-titre (« PARCOURS 1 ») | Figtree | **700** | 12 px, capitales | 1 | +0,08 em |
| Logo « mile » | Literata | 700 | 32 px | 1 | −0,02 em |
| Logo « É » | Literata | 700, couleur ocre `#A9772A` | 1,3 em | 1 | |

**Pourquoi.** Literata a été dessinée pour la lecture longue sur écran (Google Play Livres). Ses empattements sont robustes, son contraste modéré et sa hauteur d'x généreuse. À 600-700, elle a du caractère sans les formes « molles » de Fraunces. Son J reste sur la ligne. Figtree est une sans géométrique adoucie : ronde et amicale (registre Duolingo / Headspace) mais neutre, très lisible à 15-17 px, avec des chiffres à chasse fixe utiles pour les compteurs (`font-variant-numeric: tabular-nums`). Le duo garde l'identité « carnet / atelier » d'Émile grâce au serif, avec une interface franchement « app ».

`https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,600;7..72,700&family=Figtree:wght@400;500;700&display=swap`

### 2.3 Proposition B : Newsreader + Inter

- Titres : **Newsreader** 600 (H1 52 px opsz 72, H2 30 px, H3 20 px). Corps : **Inter** 400 (16-17 px), 500 pour l'interface, 600 pour les boutons.
- Le registre est **presse / éditorial** (Le Monde, The Atlantic), le plus sérieux des trois. Newsreader est plus fine et plus élégante que Literata en grand, et Inter est la référence de lisibilité d'interface.
- Les limites : c'est moins chaleureux, et Newsreader fatigue sous 18 px (on la réserve aux titres). Inter est très répandue et donc peu identitaire.

### 2.4 Proposition C : Plus Jakarta Sans seule (logo en Lora)

- Titres : **Plus Jakarta Sans** 800 (H1 44 px, −0,03 em) et 700 (H2, H3). Corps : 400 en 16-17 px, 600 pour l'interface. Logo : « É » en **Lora 700** ocre, « mile » en Plus Jakarta 800.
- C'est le registre le plus « app grand public » (Brilliant, Duolingo), énergique, avec une seule famille et donc une grande cohérence.
- Les limites : on perd la touche « lettré » qui distingue Émile d'un énième SaaS, et le serif ne survit que dans le logo. Le ton complice repose alors entièrement sur la couleur et les textes.

### 2.5 Recommandation

**A (Literata + Figtree).** Ce duo répond aux trois reproches : le J est corrigé, la lecture est meilleure (grande hauteur d'x, interface en sans) et le poids 700 des titres crée enfin une hiérarchie. Il garde aussi l'âme du projet. Règle d'usage : **Literata uniquement pour les titres et le logo, jamais pour un paragraphe ou un bouton.** La citation « Le conseil d'Émile » passe en Literata 500 *italique* 22 px. C'est le seul italique de l'app.

---

## 3. Système de couleurs

Principe : **60 % papier, 30 % bleu d'encre, 10 % couleurs de parcours et ocre.** Le bleu passe du statut d'accent à celui de couleur de structure. Pas de rouge : le seul « chaud fort » est l'ocre, et la terre cuite est réservée au parcours 8. Cela écarte tout effet tricolore.

### 3.1 Tokens

**Bleu d'encre (structure)**

| Token | Hex | Rôle |
|---|---|---|
| `--encre-950` | `#0F2236` | Fond du bandeau-héros du bureau, fond de la modale de carte (verso sombre) |
| `--encre-900` | `#16324F` | En-tête de page de parcours, barre de navigation, texte de titre sur fond clair |
| `--encre-800` | **`#23466B`** | Couleur de marque : boutons secondaires pleins, barre de niveau, liens, P1 |
| `--encre-700` | `#2F5A87` | Survol des éléments bleus, liens survolés |
| `--encre-500` | `#5B7088` | Texte tertiaire, contours « bientôt » (pointillés) |
| `--encre-300` | `#9DB7D3` | Texte secondaire **sur fond bleu foncé**, rails de progression sur fond foncé |
| `--encre-200` | `#C9D8E8` | Sous-titres sur bandeau bleu, contours de cartes au repos |
| `--encre-100` | `#E8EFF6` | Fonds de sections alternés, carte verrouillée, rail de progression sur clair |
| `--encre-50` | `#F3F6FA` | Fond de zone « collection », fonds de champs |

**Papier et texte (lecture)**

| Token | Hex | Rôle |
|---|---|---|
| `--papier` | `#FAF7F1` | Fond de page. Moins jaune que `#FFFCF5`, il fait ressortir le bleu. |
| `--carte` | `#FFFFFF` | Surface des cartes et modules. Le contraste avec le fond vient de l'ombre et du contour. |
| `--filet` | `#D5DEE8` | Contours de cartes (1 px), séparateurs |
| `--texte` | `#1B2633` | Texte principal (noir bleuté, plus net que `#2C2723`) |
| `--texte-2` | `#4A5868` | Texte secondaire, descriptions |
| `--texte-3` | `#5B7088` | Métadonnées (durée, « Niveau 1 ») |

**Ocre (action et récompense)**

| Token | Hex | Rôle |
|---|---|---|
| `--ocre` | **`#A9772A`** | Bouton principal sur fond clair (texte `#17130F`), étoiles de rareté |
| `--ocre-survol` | `#C08A35` | Survol du bouton principal (on éclaircit au lieu d'assombrir, donc le texte reste noir) |
| `--ocre-fonce` | `#7A5520` | Texte ocre sur clair (« +1 carte »), focus sur clair |
| `--ocre-lumiere` | `#E0B062` | **Bouton principal sur fond bleu**, focus sur fond bleu, étincelles d'obtention |
| `--ocre-clair` | `#F1E2C4` | Fond de la carte « Le conseil d'Émile », halo de carte neuve |
| `--encre-profonde` | `#17130F` | Texte sur tous les boutons ocre |

**États fonctionnels**

| Token | Hex | Rôle |
|---|---|---|
| `--succes` | `#2E6B4F` | Bonne réponse, coche « fait » hors contexte de parcours |
| `--succes-clair` | `#E6F0EA` | Fond de retour positif |
| `--alerte` | `#8E3B26` | Erreur bloquante uniquement (très rare, jamais à côté d'un aplat bleu) |
| `--alerte-clair` | `#F6E8E0` | Fond de retour « pas tout à fait » |

### 3.2 Contrastes WCAG (calculés, formule de luminance relative WCAG 2.x)

| Paire | Ratio | Niveau |
|---|---|---|
| `--texte` #1B2633 sur `--papier` #FAF7F1 | **14,32** | AAA |
| `--texte` sur `--carte` #FFF | **15,31** | AAA |
| `--texte-2` #4A5868 sur papier / blanc / encre-100 | **6,80 / 7,27 / 6,27** | AA (AAA en grand) |
| `--texte-3` #5B7088 sur papier / blanc | **4,77 / 5,10** | AA |
| `--encre-800` #23466B sur papier (liens, titres bleus) | **9,09** | AAA |
| Blanc sur `--encre-800` / `-900` / `-950` | **9,72 / 13,10 / 16,12** | AAA |
| `--encre-200` #C9D8E8 sur encre-800 / 900 / 950 | **6,70 / 9,03 / 11,11** | AA / AAA / AAA |
| `--encre-300` #9DB7D3 sur encre-900 / 950 | **6,33 / 7,79** | AA / AAA |
| `--ocre-lumiere` #E0B062 sur encre-800 / 900 / 950 | **4,89 / 6,58 / 8,11** | AA |
| `#17130F` sur `--ocre` #A9772A (bouton) | **4,72** | AA |
| `#17130F` sur `--ocre-survol` #C08A35 | **6,10** | AA |
| `#17130F` sur `--ocre-lumiere` #E0B062 (bouton sur bleu) | **9,29** | AAA |
| `--ocre-fonce` #7A5520 sur papier / ocre-clair | **6,24 / 5,22** | AA |
| `--encre-900` sur `--ocre-clair` (conseil d'Émile) | **10,24** | AAA |
| `--succes` #2E6B4F sur blanc / succes-clair | **6,30 / 5,41** | AA |
| `--alerte` #8E3B26 sur blanc | **7,49** | AAA |
| *Éléments non textuels (seuil 3:1)* | | |
| Contour « bientôt » `--encre-500` sur papier | **4,77** | OK |
| `--ocre` #A9772A sur blanc (étoile de rareté) | **3,92** | OK |
| `--ocre` sur `--encre-900` (anneau de nœud) | **3,34** | OK |
| `--filet` #D5DEE8 sur blanc | 1,36 | Décoratif seulement : une carte se distingue aussi par son ombre, jamais par ce seul filet |

À proscrire : `--ocre` comme couleur de **texte** sur clair (3,66:1 sur papier), et le bouton ocre `#A9772A` sur fond bleu (3,34:1 : il passe pour un élément graphique mais manque de punch). Sur bleu, on utilise `--ocre-lumiere`.

### 3.3 Une couleur par parcours

Toutes ces teintes ont la même « densité » : elles portent du blanc à au moins 5,9:1 et restent dans des tons d'encre sourds, cousins du bleu d'encre. Le parcours 1 **est** le bleu d'encre (c'est la porte d'entrée et la marque). Aucun rouge vif. P8 est une terre cuite brune, jamais à côté d'un aplat blanc sur bleu.

| # | Parcours | Nom | Couleur `--p` | Teinte `--p-clair` | Blanc sur `--p` | `--p` sur teinte | `--texte` sur teinte | Icône |
|---|---|---|---|---|---|---|---|---|
| P1 | Comment ça marche | Encre | `#23466B` | `#E8EFF6` | **9,72** | 8,38 | 13,20 | étincelle |
| P2 | Choisir et régler son outil | Ardoise | `#3B5568` | `#E9EEF1` | **7,82** | 6,69 | 13,10 | curseurs |
| P3 | Bien demander | Sarcelle | `#1C6670` | `#E3F0F0` | **6,60** | 5,65 | 13,11 | bulle |
| P4 | Vérifier et protéger | Sapin | `#2E6B4F` | `#E6F0EA` | **6,30** | 5,41 | 13,14 | bouclier |
| P5 | Les super-pouvoirs | Ocre brûlé | `#8A5A16` | `#F6EBD6` | **5,91** | 5,00 | 12,96 | éclair |
| P6 | Agents : déléguer | Indigo | `#3F4C91` | `#ECEDF7` | **7,91** | 6,79 | 13,14 | embranchement |
| P7 | Construire ses outils | Prune | `#6A4170` | `#F1E9F1` | **8,07** | 6,79 | 12,88 | grille |
| P8 | Ton métier et ta veille | Terre cuite | `#8F4A2C` | `#F6E8E0` | **6,60** | 5,51 | 12,79 | œil |

Usage de la couleur de parcours :
- **`--p`** : bande haute de la carte de parcours, fond de l'en-tête de la page de parcours, nœuds « faits », dos des cartes de compétence du parcours, barre de progression de la mission.
- **`--p-clair`** : fond de la zone « chemin » de la page de parcours, fond du recto des cartes de compétence, pastille du parcours.
- On ne met **jamais deux couleurs de parcours côte à côte en aplat**, sauf dans la grille de parcours du bureau, où chaque carte est séparée par 16 px de papier.

Sur l'en-tête de parcours (P2 à P8), on reste sur `--p`. P1 utilise `--encre-900` pour se distinguer du bandeau du bureau.

---

## 4. Refonte de la page de parcours

### 4.1 Ce qu'on voit en 3 secondes

1. **La couleur et le nom du parcours** (en-tête plein de 280 px).
2. **Où j'en suis** : « 2 / 8 compétences » et un anneau de progression.
3. **Quoi faire** : un seul gros bouton, « Continuer : Le devin du mot suivant · 5 min ».
4. **Le chemin** : une colonne de nœuds reliés, où le nœud courant pulse.
5. **Ce que je gagne** : les 8 cartes du parcours en miniature, dont 2 retournées et colorées.

### 4.2 Desktop 1280

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Barre de nav 64 px, fond --encre-900 : É mile · Bureau · Collection · Niv. │
├──────────────────────────────────────────────────────────────────────────┤
│ EN-TÊTE PARCOURS (pleine largeur, fond --p, 280 px)                       │
│  ← Bureau (Figtree 500 15 px, --encre-200)                               │
│  PARCOURS 1 · 8 COMPÉTENCES · ≈ 40 MIN (Figtree 700 12 px caps, blanc 80%)│
│  Comment ça marche (Literata 700 48 px, blanc)           ╭────╮          │
│  Elle ne sait pas, elle prédit. Et ça change tout.       │2/8 │ anneau   │
│  (Figtree 400 19 px, --encre-200)                        ╰────╯ 112 px   │
│  [ Continuer : Le devin du mot suivant · 5 min → ]  bouton --ocre-lumiere │
├──────────────────────────────────────────────────────────────────────────┤
│ fond --p-clair                                                            │
│  COLONNE CHEMIN (680 px)                     │ COLONNE CARTES (340 px,    │
│                                              │ sticky top 88 px)          │
│  ── Les bases ──────────────── (étape 1)     │ « Tes cartes de ce        │
│   ●──── [carte module FAIT]                  │   parcours » 2/8           │
│   │                                          │ grille 4×2 de mini-cartes  │
│   ◉──── [carte module COURANT, ouverte]      │ 68×92 px, gap 10 px        │
│   │                                          │ ──────────                 │
│   ○──── [carte module DISPONIBLE]            │ « Ce que tu sauras faire » │
│   ┆                                          │ 3 puces maximum            │
│  ── Plus loin ─────────────── (étape 2)      │                            │
│   ◌┄┄┄ [4 modules arrivent bientôt ▾]        │                            │
│  ── Expert ────────────────── (étape 3)      │                            │
│   ◌┄┄┄ [ligne BIENTÔT]                       │                            │
│   ★ Fin de parcours : « Carte maîtresse »    │                            │
└──────────────────────────────────────────────────────────────────────────┘
```

**Mesures**
- Conteneur : 1 120 px, marges de 80 px. Grille à 12 colonnes, gouttière de 32 px. Le chemin occupe 7 colonnes (≈ 680 px) et les cartes 4 colonnes (≈ 340 px), avec 1 colonne vide entre les deux.
- En-tête : padding de 48 px en haut et 40 px en bas. Anneau de progression de 112 px, trait de 10 px, rail en `rgba(255,255,255,.18)`, remplissage en `--ocre-lumiere`, chiffre « 2/8 » en Figtree 700 28 px blanc. Le bouton est en `--ocre-lumiere` avec texte `#17130F`, 56 px de haut, padding horizontal de 24 px, rayon de 12 px et une flèche de 20 px.
- **Le chemin** : un rail vertical de 4 px à 27 px du bord gauche, avec un nœud de 56 px de diamètre par module. Chaque carte de module est à 24 px à droite du nœud. L'espacement vertical entre modules est de 20 px.
- **En-têtes d'étapes** (regroupement par niveau 1/2/3 du programme : « Les bases », « Plus loin », « Expert ») : Figtree 700 13 px en capitales, couleur `--p`, avec un filet de 1 px `--p` à 30 % jusqu'au bord. Marge de 40 px au-dessus et 16 px en dessous. C'est ce qui casse la monotonie et donne un rythme : 3 paliers au lieu de 8 rectangles.

**États des modules**

| État | Nœud (56 px) | Carte module | Rail au-dessus |
|---|---|---|---|
| **Fait** | Disque plein `--p`, coche blanche de 24 px (trait 3 px) | Fond blanc, padding de 16 × 20 px, hauteur ≈ 72 px. Titre Literata 600 18 px `--texte`. À droite, une **mini-carte de compétence** de 40 × 54 px inclinée à −4° (cliquable, ouvre la carte). Lien « Refaire » en Figtree 500 14 px `--encre-800`. | Plein, 4 px, `--p` |
| **Courant** (prochain conseillé) | 72 px, disque blanc, anneau de 4 px `--ocre-lumiere` plus un halo pulsé (`box-shadow 0 0 0 8px rgba(224,176,98,.25)`, cycle de 2,4 s, désactivé en mouvement réduit). Icône du module en `--p` de 28 px. | **Carte ouverte**, fond blanc, bordure de 2 px `--p`, ombre `0 8px 24px rgba(22,50,79,.12)`, padding de 24 px, rayon de 16 px. Sur-titre « À FAIRE MAINTENANT » en `--ocre-fonce`. Titre Literata 600 22 px. « Tu sauras… » en Figtree 400 17 px `--texte-2`. Méta « 5 min · Niveau 1 » avec icône d'horloge. Aperçu de la carte gagnée (silhouette 56 × 76 px au dos `--p`, avec « ? »). Bouton ocre « Commencer », 48 px. | Pointillés `--p` 50 % |
| **Disponible** | Disque blanc, contour de 3 px `--p`, icône en `--p` | Fond blanc, contour de 1 px `--filet`, hauteur ≈ 72 px, titre et « 5 min » sur une ligne, chevron `›`. Au survol, contour `--p`, translation Y de −2 px, ombre. | Pointillés |
| **Bientôt** | 40 px, contour en pointillés de 2 px `--encre-500`, cadenas de 16 px en `--encre-500` | **Ligne compacte** de 48 px, sans fond de carte. Titre Figtree 500 16 px `--texte-3` et pastille « Bientôt » (fond `--encre-100`, texte `--encre-800`, Figtree 700 12 px, rayon de 999 px). **Plus de phrase répétée** « Hors bêta… ». Quand **3 « bientôt » ou plus se suivent**, on les replie dans un accordéon « 4 compétences arrivent bientôt ▾ ». | Pointillés `--encre-500` à 40 % |

- **Fin de parcours** : un nœud étoile de 64 px en `--ocre`, avec le texte « Termine le parcours : ta carte maîtresse “Comment ça marche” ». Il donne un but visible.
- **Colonne cartes** : un bloc blanc, rayon de 16 px, padding de 24 px. Les mini-cartes obtenues ont un dos en `--p` et un recto illustré. Les cartes non obtenues sont en `--encre-100` avec contour en pointillés `--encre-500`, et les « bientôt » ont une opacité de 0,5. Un clic sur une mini-carte obtenue ouvre la carte de compétence (§6).

### 4.3 Mobile 390

- Marges de 16 px, contenu de 358 px.
- **En-tête** pleine largeur en `--p`, 236 px de haut. « ← Bureau » en 44 × 44 px en haut à gauche, et l'anneau de 64 px en haut à droite (chiffre en 18 px). Sur-titre de 11 px, H1 Literata 700 32 px sur 2 lignes maximum, sous-titre de 16 px, une ligne et demie.
- **Bouton « Continuer »** collé en bas de l'écran (barre fixe de 72 px, fond `--papier` à 95 % avec flou, bouton pleine largeur de 52 px en `--ocre`). Il est toujours accessible, quel que soit le défilement.
- **Chemin** : nœuds de 44 px (60 px pour le courant), rail à 22 px du bord, cartes de module à 12 px du nœud (largeur ≈ 290 px). La carte courante est ouverte. Les autres font 64 px de haut.
- La **colonne cartes** devient un **carrousel horizontal** placé juste sous l'en-tête : mini-cartes de 64 × 86 px, avec la 5ᵉ coupée pour signaler le défilement, et le titre « Tes cartes · 2/8 ».
- Hauteur totale cible : ≈ 1 500 px, contre 2 200 aujourd'hui pour la version desktop.

---

## 5. Le bureau

### 5.1 Hiérarchie voulue

1. **Reprendre** (une action, en grand).
2. **Ma progression** (niveau, avec la distance au niveau suivant, et la semaine).
3. **Mes parcours** (en couleur, avec leur avancement).
4. **Ma collection** (les dernières cartes gagnées, qui donnent envie).
5. Le conseil du jour (une respiration).

On supprime : la bande de tampons défilante et la « Boîte à outils » (fusionnées dans la collection), ainsi que les filets de 1,35:1.

### 5.2 Desktop 1280

```
┌ Nav 64 px --encre-900 : É mile (logo blanc, É ocre-lumière) · Bureau · Parcours · Collection │ pastille niveau ┐
├ HÉROS pleine largeur, fond --encre-950, 360 px ──────────────────────────────────────────────┤
│  Bonjour Sacha (Figtree 500 17 px, --encre-300)                                                │
│  ON REPREND ? (12 px caps --ocre-lumiere)                     ┌ illustration du bureau ─────┐ │
│  Écrire un compte rendu avec l'IA (Literata 700 44 px blanc)  │ 440×248, désormais posée sur │ │
│  Fais rédiger… sans qu'elle invente. (19 px --encre-200)      │ le fond --encre-950, coins   │ │
│  ● Vérifier et protéger · 5 min · +1 carte  (pastille P4)     │ 20 px, légère rotation −2°   │ │
│  [ Lancer la mission → ] --ocre-lumiere 56 px                 └──────────────────────────────┘ │
│ ─ barre de niveau intégrée en bas du héros (voir §7), 72 px, fond --encre-900 ─────────────── │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ fond --papier                                                                                 │
│ RANGÉE « Ta semaine » (4 col.)  │ « Ta collection » (8 col.)                                  │
│  carte blanche, 3 jours tampons │ carte --encre-50 : 3 dernières cartes en éventail           │
│  48 px, 2/3 en gros             │ (120×164 px, rotations −6°/0°/+6°), « 12 / 63 cartes »,     │
│                                 │ lien « Voir la collection → »                               │
│                                                                                               │
│ Tes parcours (Literata 600 30 px)                                     « 2 en cours · 6 à ouvrir »│
│ grille 4×2, cartes 262×208 px, gap 16 px                                                      │
│ ┌──────────────┐  bande haute 88 px en --p, icône blanche 32 px, n° « 01 » en Figtree 700     │
│ │▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  12 px blanc 70 %                                                            │
│ │Comment ça    │  corps blanc : titre Literata 600 19 px, accroche 15 px --texte-2 (2 lignes) │
│ │marche        │  pied : barre de progression 6 px (rail --p-clair, remplissage --p)          │
│ │▬▬▬▬░░░░ 2/8  │  et « 2/8 cartes » en Figtree 700 13 px                                       │
│ └──────────────┘                                                                              │
│                                                                                               │
│ « Le conseil d'Émile » : bandeau --ocre-clair, 100 % largeur, padding 28 px, citation Literata │
│ 500 italique 22 px --encre-900, signature « Émile » 15 px --ocre-fonce                        │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

**Comment on remplit sans surcharger** : la page alterne trois matières, à savoir le **bleu nuit** (héros et niveau), le **papier** (semaine, collection, parcours) et l'**ocre clair** (conseil). La couleur des 8 parcours, limitée aux bandes hautes de 88 px, apporte la variété. Chaque bloc a **un seul chiffre fort** (2/3, 12/63, 2/8). Les espacements verticaux passent de 56 px vides à **40 px entre les blocs** et **64 px avant « Tes parcours »**. Les cartes ont une ombre `0 1px 2px rgba(22,50,79,.06), 0 4px 12px rgba(22,50,79,.06)` et un rayon de 16 px (au lieu de 6 px, trop « formulaire »).

**État d'une carte de parcours** : *non commencé* = barre vide et libellé « 8 compétences · ≈ 40 min ». *En cours* = barre remplie et pastille « En cours » (`--ocre-clair` / `--ocre-fonce`). *Terminé* = bande haute avec motif d'étoile ocre, et la carte maîtresse en coin à −8°. Au survol, la carte monte de −4 px, l'ombre passe à `0 12px 28px rgba(22,50,79,.16)` et l'icône fait une rotation de −8° en 200 ms.

### 5.3 Mobile 390

- Héros en `--encre-950` pleine largeur, padding de 24 × 16 px. Illustration réduite à 100 % de largeur et 160 px de haut sous le texte, ou masquée sous 360 px. H1 de 28 px. Bouton pleine largeur de 52 px.
- La barre de niveau suit directement (fond `--encre-900`, 64 px).
- « Ta semaine » et « Ta collection » deviennent **deux tuiles côte à côte** de 171 × 140 px.
- **Parcours en grille 2 colonnes** : tuiles de 171 × 168 px avec une bande `--p` de 64 px, titre Literata 600 16 px et barre de 4 px. Les 8 parcours tiennent en 4 rangées, soit ≈ 720 px au lieu de 1 200.
- Barre d'onglets basse fixe de 64 px : Bureau · Parcours · Collection · Moi. Fond blanc, icône active en `--encre-800` avec un trait de 3 px au-dessus.
- Hauteur totale cible : ≈ 1 900 px, contre 2 600 aujourd'hui.

### 5.4 La mission (rapide, car elle n'était pas au cœur de la demande)

- **Au maximum 6 écrans**, regroupés en **3 phases** : *Comprendre* (1-2), *Essayer* (2-3), *Emporter* (1, qui révèle la carte). Les 13 points sont remplacés par une **barre segmentée en 3** de 6 px de haut, avec 4 px d'écart entre segments, en couleur `--p` sur rail `--p-clair`, et le nom de la phase en Figtree 700 12 px au-dessus.
- En-tête de mission de 56 px en couleur `--p` : « ✕ Quitter » et le nom du parcours. Le parcours d'origine se reconnaît tout de suite.
- **Chaque écran a un objet visuel** (schéma, exemple de réponse d'IA dans une « bulle » blanche à contour `--p`, ou mini-quiz). On ne laisse plus 70 % de vide. Le texte est en colonne de 640 px, centrée verticalement dans l'espace disponible quand il est court.
- Barre d'action : **un seul bouton principal** (pleine largeur sur mobile, 320 px à droite sur desktop). « Retour » devient un lien discret (← 44 px) en haut à gauche et n'occupe plus la moitié de la barre.
- Écran final : la carte de compétence arrive en flip (voir §6.4). Sous la carte, « Ajoutée à ta collection · 13/63 » et « Continuer le parcours ».

---

## 6. La carte de compétence (badge = outil)

### 6.1 Anatomie d'une carte (fermée, dans la collection)

Format portrait **5:7**. Taille : 148 × 207 px desktop, 104 × 146 px mobile (grille à 3 colonnes), 64 × 90 px en mini-carte.

```
┌─────────────────────┐  rayon 14 px, bordure 2 px selon la rareté
│ 01·03      ★★☆      │  en-tête 28 px : n° parcours·n° carte (Figtree 700 11 px), rareté
│ ┌─────────────────┐ │
│ │   pictogramme    │ │  zone illustration 60 % : fond --p, pictogramme de ligne
│ │   blanc 56 px    │ │  blanc (même style que les icônes de parcours) + motif de
│ │   motif en fond  │ │  fond propre au parcours (lignes, points, grille) à 12 %
│ └─────────────────┘ │
│ Devin démasqué      │  nom : Literata 600 16 px --texte (2 lignes max)
│ plausible ≠ vrai    │  la règle en 5 mots : Figtree 500 13 px --texte-2
└─────────────────────┘  fond blanc
```

- Le **nom** est le nom ludique (« Devin démasqué », « Feutre noir »). La **règle** est l'outil condensé (« plausible ≠ vrai », « coller, anonymiser ou jamais »).
- **Rareté = niveau du module** (le programme a déjà 1-3) : ce n'est pas du hasard, donc pas d'effet « loterie ».
  - ★ *Essentielle* (niveau 1) : bordure de 2 px `--filet`.
  - ★★ *Confirmée* (niveau 2) : bordure de 2 px `--ocre`.
  - ★★★ *Experte* (niveau 3) : bordure de 2 px `--ocre`, filet intérieur de 1 px `--ocre-lumiere` à 4 px, et **reflet** (dégradé linéaire à 115° de `rgba(255,255,255,0)` vers `rgba(255,255,255,.35)` vers `rgba(255,255,255,0)`, qui glisse au survol en 600 ms).
- **Maîtrisée** : quand la révision à J+2 (`EMILE_REVISIONS`) est réussie, la carte reçoit un **coin doré** (triangle de 24 px en `--ocre` en haut à droite avec une coche `#17130F`). Cela donne une 2ᵉ raison de revenir.
- **Carte maîtresse** de parcours (une par parcours, 8 au total) : format identique, fond intégral `--p`, texte blanc, étoile ocre. Elle est obtenue en terminant le parcours.

### 6.2 États dans la collection

| État | Rendu |
|---|---|
| **Obtenue** | Comme ci-dessus |
| **À gagner** (module jouable non fait) | Dos visible : fond `--p-clair`, contour de 2 px en pointillés `--p`, pictogramme en silhouette `--p` à 35 %, nom lisible (on sait ce qu'on peut gagner), « 5 min → » en `--encre-800`. Un clic ouvre le module. |
| **Bientôt** | Fond `--encre-100`, contour en pointillés `--encre-500`, cadenas de 20 px, nom en `--texte-3`, sans règle. Opacité de 1 : on n'utilise pas d'opacité pour un état, à cause du contraste. |

### 6.3 La collection (page dédiée)

- **Desktop 1280** : en-tête sur fond `--encre-900` de 200 px avec « Ta collection » (Literata 700 40 px blanc), un compteur « **12** / 63 cartes » (Figtree 700 56 px `--ocre-lumiere` puis 20 px `--encre-200`) et 3 pastilles « ★ 8 · ★★ 3 · ★★★ 1 ».
- Ensuite, **une rangée par parcours** (et non une grille indifférenciée) : à gauche, une étiquette de 200 px (pastille `--p` de 12 px, nom du parcours en Literata 600 18 px, « 3/8 »), à droite, une colonne de 880 px qui contient les cartes de 148 px en **2 lignes de 4** (4 × 148 + 3 × 16 = 640 px de large, 16 px d'écart vertical). Le reste de la colonne reste vide, pour laisser respirer. 48 px séparent deux parcours.
- Filtres en tête de grille (puces de 36 px) : Toutes · Obtenues · À gagner · Maîtrisées.
- **Mobile 390** : compteur en en-tête de 140 px. Chaque parcours est une section repliable (ouverte s'il est en cours) avec une grille de 3 colonnes de cartes de 104 px et 10 px d'écart.

### 6.4 La carte ouverte (fiche)

**Format** : une **modale** sur desktop, une **feuille plein écran** sur mobile. Pas de recto/verso à retourner pour lire, car un flip qui cache la moitié du contenu nuit à la consultation. Le **flip** est réservé au **moment d'obtention** (fin de mission), où il fait office de récompense.

**Desktop** : modale de 880 × 600 px max, rayon de 20 px, fond blanc, voile `rgba(15,34,54,.6)`.
- **Volet gauche de 320 px**, fond `--p` : la carte en grand (260 × 364 px) légèrement inclinée à −3°, et en dessous « Obtenue le 11 déc. · Comment ça marche » en 13 px `--encre-200` (ou blanc 80 %).
- **Volet droit de 560 px**, padding de 32 px :
  - Sur-titre « COMPÉTENCE · ★★ CONFIRMÉE » en 12 px `--ocre-fonce`. Titre Literata 700 28 px. Règle en Figtree 500 18 px `--encre-800`.
  - **4 onglets** (Figtree 700 15 px, soulignement de 3 px `--p` sur l'actif) : **L'essentiel** · **La méthode** · **Le prompt** · **Les pièges**.
    - *L'essentiel* : 3 phrases maximum, en 17 px.
    - *La méthode* : étapes numérotées dans des pastilles de 28 px en `--p`, avec du texte en 16 px.
    - *Le prompt* : un bloc fond `--encre-50`, contour de 1 px `--encre-200`, rayon de 12 px, Figtree 400 15 px (pas de monospace, le public n'est pas développeur), avec les **variables surlignées** en `--ocre-clair` (`[tes notes]`). Bouton « Copier le prompt » en `--encre-800` plein, texte blanc, 44 px. Au clic, il passe à « Copié ✓ » en `--succes` pendant 2 s.
    - *Les pièges* : 2-3 lignes avec une icône ⚠ de 18 px en `--ocre-fonce` sur fond `--ocre-clair`.
  - Pied : « Refaire la mission » (lien) et « Partager la carte » (image PNG de la carte, utile pour LinkedIn ou la diffusion interne).
- Les flèches ‹ › aux bords de la modale (ou ← → au clavier) passent à la carte suivante de la collection.

**Mobile** : feuille montante (translation Y de 100 % à 0, 320 ms, `cubic-bezier(.2,.8,.2,1)`). La carte de 180 × 252 px est centrée sur un fond `--p` de 300 px de haut. Les onglets deviennent des sections empilées avec un sommaire collant (puces défilables). Le bouton « Copier le prompt » reste collé en bas quand l'onglet *Le prompt* est visible.

### 6.5 Micro-interactions

| Moment | Interaction | Durée |
|---|---|---|
| Survol d'une carte de la collection | Translation Y de −6 px, rotation de −1,5°, ombre `0 14px 30px rgba(22,50,79,.18)`, reflet qui glisse (★★★) | 180 ms |
| Ouverture | La carte « grandit » depuis sa position dans la grille vers le volet gauche (FLIP, `transform` uniquement) | 360 ms |
| **Obtention en fin de mission** | 1) Le dos de la carte (`--p`, « ? ») tombe du haut avec rebond, 2) **flip 3D** sur l'axe Y (`rotateY(180deg)`, 500 ms), 3) 10 étincelles `--ocre-lumiere` de 6 px partent en éventail, 4) la carte rétrécit et vole vers l'icône « Collection » de la nav avec un compteur `+1` | 1,6 s au total |
| Carte maîtrisée (J+2) | Le coin doré se « plie » en place (`clip-path` animé) | 400 ms |
| Copier le prompt | Le bouton se transforme (coche) et la carte en mini « tamponne » (scale 1,08 puis 1) | 200 ms |
| `prefers-reduced-motion` | Tout passe en fondu de 150 ms. Pas de flip ni de vol. | |

---

## 7. Système de niveaux

### 7.1 Échelle : 10 niveaux, calés sur les cartes obtenues

Le programme compte **63 compétences** (8+7+8+8+8+8+7+9). Le niveau est calculé sur **les cartes obtenues** : une seule monnaie, compréhensible, sans XP abstraits. Les seuils augmentent de 1 à chaque niveau, donc la progression est rapide au début et le palier reste mérité ensuite.

| Niv. | Nom | Cartes requises | Écart | Phrase (tutoiement) |
|---|---|---|---|---|
| 1 | Découverte | 0 | | « Tu soulèves le capot. Rien ne peut casser. » |
| 2 | Premiers gestes | 2 | +2 | « Tu as fait tes premières demandes propres. » |
| 3 | Pratique | 5 | +3 | « L'IA entre dans ta semaine. » |
| 4 | Bons réflexes | 9 | +4 | « Tu vérifies avant de faire suivre. » |
| 5 | Méthode | 14 | +5 | « Tu as tes gabarits, tu ne repars plus de zéro. » |
| 6 | Autonome | 20 | +6 | « Tu choisis l'outil et le mode sans hésiter. » |
| 7 | Délégation | 27 | +7 | « Tu confies des tâches entières, avec des points de contrôle. » |
| 8 | Atelier | 35 | +8 | « Tu fabriques tes propres outils. » |
| 9 | Référence | 44 | +9 | « On vient te demander comment tu fais. » |
| 10 | Mentor | 54 | +10 | « Tu fais monter ton équipe. » |

- Les 9 cartes restantes (54 à 63), plus les 8 cartes maîtresses, donnent l'objectif « **collection complète** », une distinction et non un niveau.
- Les cartes **maîtrisées** (révision J+2 réussie) comptent **double** pour le niveau. Cela récompense la mémorisation, pas seulement le passage, et permet d'atteindre Mentor sans faire 100 % des modules.
- Les 5 anciens noms (Découverte, Pratique, Autonome, Avancé, Référent) se retrouvent tous dans l'échelle, sauf Avancé, remplacé par Atelier et Référence, ce qui limite la rupture.

### 7.2 Représentation : « la règle d'encrier »

**Dans le bandeau du bureau** (bas du héros, fond `--encre-900`, 72 px desktop / 64 px mobile) :

```
 NIV. 3 · Pratique                                      Encore 4 cartes → Bons réflexes
 ●━━━━●━━━━◉━━━━━━━━━━━━━○──────○──────○──────○──────○──────○
 1    2    3  ▲ 7/9      4      5      6      7      8      9     10
```

- **Jalons** : 10 nœuds sur une ligne, **espacés proportionnellement aux seuils** (le chemin s'allonge visiblement vers Mentor, honnête et motivant).
  - Atteint : disque de 14 px `--ocre-lumiere`.
  - Courant : 22 px, anneau de 3 px `--ocre-lumiere` et cœur blanc, numéro du niveau en Figtree 700 11 px `--encre-900`.
  - À venir : cercle de 12 px, contour de 2 px `--encre-300`.
- **Barre** : 6 px, rail `rgba(255,255,255,.14)`. Le segment parcouru est en `--ocre-lumiere`. Le segment en cours se remplit au prorata des cartes (7/9) avec une **petite étiquette flottante** « 7/9 » sous le curseur.
- **Textes** : à gauche « NIV. 3 · Pratique » (Figtree 700 13 px blanc, nom en Literata 600 16 px) ; à droite « Encore 4 cartes → Bons réflexes » en Figtree 500 14 px `--encre-200`. C'est l'information qui manque aujourd'hui.
- **Mobile 390** : on affiche seulement **le niveau courant, ses deux voisins et le suivant** (fenêtre glissante de 4 jalons), avec une barre pleine largeur de 6 px. « Niv. 3 · Pratique » est à gauche et « 4 cartes → Niv. 4 » à droite, en 13 px.
- Toucher le bandeau ouvre **la page Niveaux** : les 10 niveaux en **colonne verticale** (même grammaire que le chemin de parcours : nœuds de 48 px, rail de 4 px). Chaque niveau montre son nom (Literata 600 20 px), sa phrase et les cartes requises. Le niveau courant est développé (fond blanc, bordure de 2 px `--ocre`). Les niveaux à venir sont en `--texte-3`.
- **Passage de niveau** (après l'obtention de carte) : plein écran en `--encre-950`, le numéro du niveau en Literata 700 120 px `--ocre-lumiere` qui monte en échelle (0,6 → 1, 500 ms), le nom en 32 px blanc, la phrase, puis le bouton « Continuer ». Durée totale de 2 s maximum, et on peut le passer.

### 7.3 Pastille de niveau dans la nav

Une capsule de 32 px de haut, fond `--encre-800`, avec « 3 » dans un disque `--ocre-lumiere` de 24 px (texte `#17130F`, 13 px 700), puis « Pratique » en Figtree 600 14 px blanc. Sur mobile, on ne garde que le disque.

---

## 8. Ordre de mise en œuvre conseillé

1. Remplacer les tokens et les polices : `palette.css` et `styles.css` (`--serif` → Literata, `--sans` → Figtree, suppression de `--serif-axes` et du chargement de Fraunces et de DM Serif Display). Cela corrige d'un coup le J, la lisibilité et le « pas assez de bleu » sur la nav et le héros.
2. La page de parcours (§4). C'est le plus gros gain perçu.
3. Les cartes de parcours colorées et la barre de niveau du bureau (§5, §7).
4. La collection et les cartes de compétence (§6), qui remplacent les tampons et la boîte à outils.
5. La mission ramenée à 3 phases et 6 écrans maximum (§5.4).
