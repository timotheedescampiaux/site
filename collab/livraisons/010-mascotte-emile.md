# Livraison 010 — Émile en mascotte

Ouvrir [la planche de mascottes](../../prototypes/identite/mascotte.html) dans un navigateur. Les cinq pistes sont dessinées en SVG dans un seul fichier. Chaque piste comprend une vue principale, quatre variantes (accueil, réflexion, bravo, attention ici), un avatar redessiné à 32 × 32 px et trois mises en situation identiques pour faciliter la comparaison. La planche précise l’usage, la fréquence, le risque et ce que l’on perd en retirant chaque piste.

| Piste | Intention | Usage proposé |
| --- | --- | --- |
| **Le carnet plié** | Une fiche de pratique prend vie avec quelques traits. | Premier accueil, premier tampon, puis notes qui introduisent un nouveau geste. |
| **Le héron veilleur** | Un oiseau de profil évoque la pause et l’observation. | Ouverture et clôture d’un parcours de vérification. |
| **Le geste du relieur** | Un buste sans traits de visage montre le geste de la main. | Accueil guidé et démonstrations de relecture. |
| **Le fil d’essai** | Un fil change de trajectoire au fil des tentatives. | Passages entre deux essais et encouragement ponctuel. |
| **Le trait de marge** | Le signe d’annotation et la signature incarnent Émile sans personnage. | Notes ciblées, premier accueil et coche d’accompagnement du tampon « É ». |

## Recommandation

Je recommande **le trait de marge**. Il prolonge la voix écrite d’Émile et relie le conseil au passage précis à vérifier. Si l’accueil demande une présence plus incarnée, le **carnet plié** est la piste à essayer sur le premier tableau de bord et le premier tampon gagné.

## Vérifications

Le script a été exécuté avec un DOM simulé. Le contrôle a confirmé les cinq pistes et leurs liens, les quatre variantes distinctes dans chaque piste, les quinze mises en situation et les cinq avatars dont la taille CSS est de 32 × 32 px. Les 45 SVG des fiches ont été analysés en XML. La mise en page bascule sur une colonne à 390 px. Le débordement horizontal et le rendu des polices restent à vérifier en navigateur, car Chromium a été bloqué par l’environnement et la demande d’exécution hors du bac à sable a échoué.
