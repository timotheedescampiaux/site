# Brief 036 · Mission compte rendu : guider clairement vers la relecture

Branche `chatgpt/021-integration`. Ne committe pas. Pas de données personnelles, clés ni secrets.
À lire : `/home/user/site/docs/consignes-permanentes.md`. Captures jointes : fin de l'étape 2 (ordinateur) et étape 3 (mobile).

## Le problème (retour du fondateur)

> « Quand je mets les 4 cartes, il me reste 2 erreurs, et je vois pas du tout comment je dois rayer, comment je dois avancer. C'est pas assez clair, il faut trouver une solution. »

Ce que montrent les captures :
- **Fin de l'étape 2.** Avec les 4 bonnes cartes, le mail est affiché à droite, mais rien ne dit que c'est réussi, ni que l'IA a quand même glissé 2 erreurs, ni quoi faire ensuite. Le seul indice est le bouton « Relire », en bas à droite.
- **Étape 3.** Les lignes du mail ressemblent à du texte figé : rien n'indique qu'on peut les toucher. La consigne « Touche une ligne pour la barrer avant l'envoi simulé » est petite et abstraite. Il n'y a ni compteur ni indice, et on ne sait pas quand on a fini.
- **Bogue mobile.** Le bouton « Revoir les notes » flotte par-dessus une ligne du mail (« Durée d'historique »).

## Ce qu'on veut : à chaque instant, on sait quoi faire et où on en est

### 1 · Fin de l'étape 2 : un bandeau de transition
Dès que 4 cartes sont posées, ou dès qu'on a fini de choisir, un bandeau bien visible apparaît au-dessus du mail :
- avec les 4 bonnes cartes : « ✓ Bonne demande. Mais même bien briefée, l'IA invente parfois. **2 erreurs** se cachent dans ce mail. » ;
- avec des pièges : « L'IA a rédigé ton mail. **N erreurs** s'y cachent : à toi de les trouver. » N est le nombre de lignes `ok:false` renvoyé par `KalamCR.compose(selected).lines` ;
- un gros bouton principal « Relire et rayer les erreurs → », qui remplace « Relire ».

### 2 · Étape 3 : rendre le stylo rouge évident
- **Un compteur collant en haut** : « Erreurs rayées : 0 / N ». Il compte les lignes `ok:false` rayées, et les fausses alertes ne le font pas monter. Quand tout est trouvé : « ✓ Tout est rayé. Tu peux envoyer. »
- **Une consigne claire**, en gros : « Compare chaque phrase à tes notes. Si l'IA a inventé ou durci quelque chose, touche la phrase pour la rayer. »
- **Des lignes qui ont l'air touchables** : une petite icône de stylo rouge à droite de chaque ligne (toujours visible sur mobile, renforcée au survol sur ordinateur), un fond qui réagit au survol et au toucher, et un curseur pointeur.
- **Une démonstration au premier passage** : un stylo rouge animé glisse sur une ligne juste, la raye, puis la dé-raye, avec la légende « Touche pour rayer, touche encore pour annuler ». Courte, jouée une seule fois, et sans animation si `prefers-reduced-motion`.
- **Un indice** : un bouton « Un indice » apparaît après 20 s sans trouvaille. Il surligne la section qui contient une erreur pas encore trouvée et la note correspondante, avec le texte « Compare avec ta note 2 » ou « 5 ».
- **Le bouton d'envoi** reflète l'état : « Envoyer à la cliente (0/2 trouvées) », puis « Envoyer à la cliente » une fois tout trouvé. L'envoi reste possible à tout moment : envoyer avec des erreurs fait partie de la leçon.

### 3 · Corriger le bogue mobile
« Revoir les notes » devient un bouton normal, placé sous la consigne et au-dessus du mail. Il ne flotte jamais sur le contenu.

## Qualité
- Garde les sélecteurs `button.red-pen`, `.report-cards button` et `.report-nav button` : les tests s'en servent. Le dernier bouton de `.report-nav` reste celui qui avance.
- Pas de débordement à 390 px. Contraste AA. Cibles tactiles d'au moins 44 px.
- Ne touche pas au tableau de bord.

## Livraison
`collab/livraisons/036-cr-guidage-relecture.md`.
