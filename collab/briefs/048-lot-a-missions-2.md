# Brief 048 · Lot A, missions m-ton-metier, m-sans-ia, m-rapprochement (ChatGPT)

Pas de données personnelles, clés ni secrets. Données fictives seulement (bureau fictif : Karim le manager, Mme Ferrand la cliente).

**Zone autorisée : créer de nouveaux fichiers seulement**, `prototypes/missions/<nom>.html` (un par mission). Ne modifie **aucun** fichier existant (d'autres travaux tournent en parallèle sur mission.js, programme.js, engine.js). Ce qu'il faudrait ajouter ailleurs, mets-le dans ta livraison.

## Sources à lire d'abord
- Fiches des modules : `/home/user/site/docs/programme-v4.md` (cherche m-ton-metier, m-sans-ia, m-rapprochement : titre, objectif, niveau).
- Règles : `/home/user/site/docs/format-missions.md`, `/home/user/site/docs/principes-missions.md`, `/home/user/site/docs/voix-et-microcopy.md`.
- Modèle à imiter (structure, composants, ton, visuel) : `prototypes/missions/devin.html`, `assemble.html`, `caviarde.html` + `mission.js`, `screens.js`, `visuel.js`. Utilise l'API `mission({id, title, takeaway, stamp, threshold, total, tool, attempt, play})` telle qu'elle est.

## Exigences
- 5 minutes, un seul geste, jouable sur mobile (320 px) et ordinateur, sans IA appelée (réponses d'IA « simulées », étiquetées comme telles).
- Interactions variées (repérer dans un texte, trier, choisir avec pourquoi, avant/après), pas un QCM déguisé. Débrief qui explique chaque erreur. Étape « À toi » avec une demande copiable à utiliser dans **n'importe quel assistant** (aucun nom d'outil ni réglage daté).
- Un outil emporté (fiche réflexe ou demande réutilisable) pour le Carnet.
- Un nom de tampon court et parlant, unique (vérifie dans `atelier/programme.js`).
- Aucun fait daté, aucun chiffre réel non sourcé.
- m-sans-ia : bon outil pour calcul (tableur), règle fixe, recherche exacte (source officielle), décision humaine. m-rapprochement : données de règlements fictives, recompte « au tableur », manquants et doublons. m-mes-mots : on écrit comme on parle, puis on vérifie que l'IA a compris (reformulation à contrôler). m-ton-metier : jugement, responsabilité, relation restent à toi.

## Livraison
`collab/livraisons/048-lot-a-2.md` avec, pour chaque mission : le fichier, l'entrée `EMILE_JOUABLES` à ajouter (`href`, `key: "emile-tampon:<stamp>"`, `stamp`, `title`, `promise`), l'entrée `EMILE_REVISIONS` (question de base + 2 variantes J7/J21, même format que l'existant), et la carte de Carnet si besoin. Claude intègre et teste dans le navigateur.
