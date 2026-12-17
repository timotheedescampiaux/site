# 02 · Designer d’apps grand public · Le défi du jour
17 décembre 2026 · Brief 061

**Je supprimerais le faux logiciel.** Sur le bureau mobile, le test de quatre minutes occupe la première feuille. Je mettrais à sa place un billet daté que tout le monde peut jouer immédiatement. « Le fournisseur propose deux heures. Obtiens sa confirmation en une seule demande à l’IA. » Le test reste accessible dessous. Dès la première minute, on a une solution à comparer avec celle d’un collègue.

Mon pari tient à une question qu’on peut se poser demain à la machine à café. **« Ta demande marche encore si on change l’heure ? »** Chaque jour, même problème pour tous, puis chacun peut fabriquer sa variante. Le plaisir vient de trouver une consigne qui ressert. Le jour manqué reste dans les archives.

## Cinq billets d’une minute, au pouce

Une feuille crème sur fond encre, les faits manuscrits en haut, la demande composée au milieu, le résultat sous le pli. On glisse une bande de papier pour l’ajouter ou la retirer. Chaque geste a son bouton de 48 px, accessible au clavier. Un seul défilement à 320 px. Mention permanente « Simulation locale · aucune IA appelée ». Durées indicatives, sortie libre après chaque billet.

| Minute | Partie jouable sur téléphone |
|---|---|
| 0–1 · Décrocher le créneau | Le fournisseur écrit « 9 h ou 16 h ? ». Mon post-it indique « Quai libre à 16 h ». L’IA voit déjà le message. Sur « Réponds au fournisseur », je peux poser « Remercie-le », « Joins la disponibilité du quai » et « Demande confirmation ». Je retourne la feuille. Avec le seul merci, je lis « Merci pour ces propositions. » Le bon reste vierge. Avec la note et l’action, « Le quai est libre à 16 h. Pouvez-vous confirmer la livraison à cette heure ? » Le bon se remplit à l’encre, « 16 h confirmé ». |
| 1–2 · Faire tenir en une phrase | Je tire une bande pour la retirer. Sans la note, « Pouvez-vous confirmer l’un des deux créneaux ? » L’heure s’efface du bon. Sans l’action, « Le quai est libre à 16 h. » Le bon indique « Proposition envoyée ». Je rétablis les deux et ajoute « En une phrase ». « Pouvez-vous confirmer la livraison à 16 h, quand le quai est libre ? » Le bon tient. Je peux superposer les versions pour voir les mots économisés. |
| 2–3 · Faire tourner la demande | Le quai ouvre désormais à 9 h seulement. Je peux épingler « 16 h » en toutes lettres ou conserver la bande reliée au post-it. Je prédis l’heure à voix haute puis je retourne le billet. L’heure fixe donne « 16 h demandé · quai fermé ». La pièce actualisée donne « 9 h confirmé ». Je peux échanger les bandes et rejouer. |
| 3–4 · Changer de lecteur | Je glisse le bon de 9 h sur « Préviens la réception ». La même information produit « Livraison confirmée à 9 h. » J’ajoute « Demande de libérer le quai ». La fiche d’équipe gagne une ligne « Libérer le quai avant 9 h ». En retirant le bon, je vois disparaître l’heure. Deux textes utiles sortent du même dossier. |
| 4–5 · Passer la main | Je choisis deux horaires fictifs et l’ouverture du quai sur des roulettes. Je teste ma consigne sur cette variante, puis je peux copier le défi vierge. J’emporte aussi la phrase « À partir de [offre] et de [mes disponibilités à joindre], rédige une réponse demandant de confirmer le créneau compatible. » |

Les bandes composent une demande lisible en français. Les résultats sont préécrits par blocs. Le bon représente la réponse fictive du fournisseur. Une seule révélation suffit, sans écran d’aperçu ni tampon. La première tentative reste visible à côté de la meilleure. Même une solution immédiate laisse une raison de poursuivre, découvrir si elle résiste au changement.

## Ce que les cinq avis et le débat 060 tiennent pour acquis

1. **Jeu.** L’affaire à épisodes suppose qu’on s’attache à la livraison. Je mise sur l’envie de battre sa première solution. Demain, tout le monde reçoit un stock où zéro et case vide cohabitent. Une règle peut-elle traiter les deux ?
2. **Pédagogie.** La permanence exige deux applications pour observer le choix de déléguer. Je retirerais dès demain l’amorce « Réponds ». Avant de déplier les bandes, chacun formule à voix haute ce qu’il confierait à l’IA. On peut observer cette décision avec une feuille.
3. **UX.** Une source épinglée répare le volet qui rend l’application inactive (`kit/assistant.js`, ligne 16, capture 5). Supprimer le volet libère la place pour mettre côte à côte le fait transmis et ses mots dans la réponse.
4. **Coach IA.** Comprendre les négations et les heures en français coûte cher pour un simulateur où « créneau » suffit déjà à fournir 16 h (`kit/reformule.js`). Je rends la provenance manipulable. J’accepte de perdre l’entraînement à la frappe libre et j’éprouve la formulation sans bandes en entretien.
5. **Produit.** Le défi court proposé à J7 arrive après six occasions de partir. Je le place en tête. Un lien direct encode uniquement les choix fictifs autorisés. Entre collègues, on compare le nombre d’essais à résultat égal, oralement. Aucun compte, classement nominatif ou texte partagé.
6. **Débat 060.** L’aperçu, la réaction et le tampon paient trois fois le même geste. La capture 2 montre jusqu’où participation et utilité peuvent diverger. Je laisse le bon parler seul. Je remplace la suite autonome et le rappel papier de 90 secondes par un nouveau défi jouable en ligne dès J1. Je suspends les neuf déclinaisons et consacre le prochain budget à deux journées complètes dans ce format.

## Coût et décision du 14 janvier

**Estimation en jours-personne, en français.** Avant le 14 janvier 2027, 4 jours pour les bandes, les blocs et le retournement accessible, 1 pour la date et les liens, 3 pour écrire et tester fournisseur et stock, 2 pour la recette mobile et les corrections. Total **10 jours**, avec développement et rédaction en parallèle. Pour **100 missions de cinq billets**, 7 jours communs + 100 × 1,5 jour (écriture, variantes, recette) = **157 jours**, pilotes inclus, hors traduction. Hypothèse forte, les mêmes gestes suffisent. Chronométrer le troisième cas et refaire le devis si chaque métier exige son propre rendu.

**Risque principal** — Apprendre à tout glisser. À J0, compter qui ajoute toutes les bandes puis sait en enlever une sans perdre la confirmation. Au prétest des 14–15 janvier, vérifier avec trois personnes que le lien rejoue exactement le défi vierge et que la différence entre heure fixe et note jointe se comprend.

Puis les vagues de 10 et 20 jouent le fournisseur. À J1, compter avant relance les ouvertures volontaires du stock et les premières règles utiles. À J2, après mesure du retour libre, présenter oralement la salle de 60 places sans outil suggéré. Compter qui délègue spontanément, transmet la capacité requise et demande un accord écrit avant réservation. Décomptes agrégés uniquement. **Si moins des deux tiers y arrivent sans aide sur au moins dix essais, arrêter la série**, même si le partage plaît. Avec 30 personnes, on repère une dépendance aux bandes. On ne prouve ni une meilleure rétention que la v2 ni un effet durable.

**Verdict · Jeter le faux logiciel comme format de mission.** Le produit à ouvrir demain, c’est le problème commun du jour.
