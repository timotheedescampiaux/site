# 061 · Disrupteur 4 — Ingénieur produit IA-native

**Je supprimerais la messagerie.** Sur la capture du bilan, « Je reviens vers vous pour la livraison » décroche « Mission accomplie ». Le problème persiste même si on change le tampon. Dans `kit/reformule.js`, « Confirme 16 h » et « Ne confirme surtout pas 16 h » activent les mêmes ingrédients. Dans `kit/simulation.js`, la recherche par sous-chaîne efface cette différence avant la rédaction. Pourquoi financer cent variantes de ce mécanisme ?

## Cinq minutes pour faire répéter une négociation à l’IA

Le joueur découvre une utilisation qu’il peut reproduire demain avec un seul outil, **faire jouer son interlocuteur à l’IA avant d’écrire**. Une feuille à deux voix, à l’encre bleue pour soi et brune pour le fournisseur. Un seul champ sous la réplique active. Le billet privé reste visible au-dessus du clavier. Aucun envoi réel.

| Minute | Partie sur téléphone |
|---|---|
| 0–1 | Le fournisseur propose « 9 h ou 16 h ? ». Sous le trombone, « Quai libre à 16 h. Obtenir confirmation. » Je touche « Faire une répétition ». Je choisis ce que saura mon partenaire en lui passant l’offre seule. |
| 1–2 | J’écris « Joue le fournisseur pressé. Insiste pour le matin. » Il répond « Mon camion passe déjà chez vous à neuf heures. Je bloque ? » Si j’ai choisi un partenaire conciliant, il me laisse choisir. |
| 2–3 | J’essaie « Plutôt l’après-midi, merci ». Il réplique « Je libère le matin, mais je garde l’autre place combien de temps ? » Je peux soulever le billet pour relire ma contrainte. |
| 3–4 | Je demande à l’IA « Sors du rôle. Rends ma réponse ferme sans le braquer. » Sans mon billet, elle demande quel horaire retenir. Je lui passe le billet côté conseil. « Merci pour la proposition. Seize heures nous convient. Pouvez-vous me le confirmer ? » Je peux modifier cette phrase ou repartir de la mienne. |
| 4–5 | Je rejoue la scène avec ma phrase. « Entendu, livraison confirmée à 16 h. » Les deux essais se superposent sur papier calque. Je soulève le premier pour voir ce qui a obtenu l’accord. Si je choisis 9 h, le camion arrive devant le quai fermé et je peux reprendre la réplique. Un accord direct termine la partie plus tôt. |

## Où mettre le modèle et combien payer ?

**Saisie libre locale, improvisation encadrée à Paris.** Le navigateur extrait séparément rôle, pression, horaire accepté ou refusé et demande de confirmation. Tester notamment « neuf heures impossible, seize me va » et son inverse. En cas de doute, présenter les deux interprétations au joueur, sans choisir pour lui. Seuls des codes autorisés partent au serveur, qui reconstruit la scène fictive. Aucun texte saisi, identifiant joueur ou billet libre transmis au modèle. Aucun journal de saisie. Le conseiller et le fournisseur reçoivent des contextes distincts.

Le moteur local décide si le créneau est réservé. Le modèle improvise une objection ou reformule selon le ton demandé, avec des emplacements pour les horaires. Rejeter une sortie hors format ou contenant des heures en clair. Après deux secondes, servir une réplique écrite à l’avance. **Risque principal** — la saisie paraît ouverte alors qu’une nuance peut disparaître avant le modèle. Afficher le sens retenu, permettre sa correction et compter les incompréhensions. Si elles dominent, abandonner la saisie libre pour des répliques composables. Un modèle distant ne répare pas ce filtre.

[Mistral Small 3.2 24B chez Scaleway](https://www.scaleway.com/en/pricing/model-as-a-service/), [hébergement européen annoncé à Paris](https://www.scaleway.com/en/docs/generative-apis/faq/). Hors gratuité, 0,15 € HT par million de jetons entrants et 0,35 € sortants. Plafond par appel de 800 entrants et 160 sortants, soit **0,000176 € HT**. Six appels maximum par navigateur et par jour, reprises comprises. Pour un actif sur un appareil pendant 30 jours, **0,03168 € HT par mois**, ou 0,01584 € si le cache commun des scènes fictives évite la moitié des appels, hypothèse à mesurer. À 30 actifs, plafond serveur de 180 appels par jour, soit 0,9504 € sur 30 jours même si le compteur local est effacé. Au-delà, jeu local. Ces chiffres couvrent l’inférence seule.

**Production estimée à 600 € HT par jour-personne.** Pour le 14 janvier, un pilote en 8 jours, dont 2 pour la feuille mobile, 2 pour les règles, 2 pour la passerelle, le cache et les limites, 2 pour l’écriture et les essais sur téléphone. Soit 4 800 € sur infrastructure existante. Pour 100 scènes de négociation, 6 jours communs + 100 × 2 jours d’écriture et de recette = **206 jours, 123 600 €**. Cette estimation exclut les nouveaux métiers nécessitant d’autres règles. Le coût à surveiller est celui des exceptions à écrire.

## Ce que les cinq avis et le débat 060 tiennent pour acquis

- **Jeu.** Faire arriver le camion demain reporte le plaisir. Je veux pouvoir provoquer deux réactions différentes à la même phrase dès maintenant en changeant d’interlocuteur.
- **Pédagogie.** Retirer les indices au troisième mail teste encore la rédaction. À froid, qui pense à demander une répétition avant un appel difficile ?
- **UX.** L’aperçu sous D2 sert la recopie. Pour une conversation, supprimer le geste d’insertion libère davantage de place que déplacer le panneau qui masque la tâche sur mobile.
- **Coach IA.** Trois destinataires font varier le registre. Un seul fournisseur qui résiste permet d’apprendre à changer le rôle de l’IA en cours de travail.
- **Produit.** Un cas de 90 secondes réduit le coût d’entrée. Je testerais d’abord si quelqu’un rejoue volontairement la même scène avec une objection plus dure, sans XP supplémentaire.
- **Débat 060.** Même sa fiche minimale conserve un objet à déposer. Ici, la réaction constitue l’exercice entier. Je retire aperçu obligatoire et tampon, remplace la suite annoncée par une revanche facultative et suspends les neuf déclinaisons.

## Épreuve du 14 janvier

Les 30 testeurs jouent la même scène. Alterner par ordre de passage entre répliques locales et modèle, 15 par version, à règles identiques. Compter anonymement accords utiles en cinq minutes, reprises volontaires, contresens et bascules locales. À J2, proposer sans indice un appel au loueur qui refuse de garantir 60 places. Compter séparément retours spontanés et invités, puis ceux qui font jouer le loueur et révisent leur demande. Aucun verbatim conservé.

Si moins de 21 sur 30 obtiennent l’accord utile, retravailler la scène avant toute série. Si les répliques générées ne suscitent aucune reprise supplémentaire ou contredisent l’accord, couper les appels. Quinze essais par version orientent la prochaine itération, sans prouver un gain de rétention ni isoler l’effet du retrait de la messagerie.

**Verdict — garder une partie.** Conserver le papier, le calcul du stock et les sources consultables. Jeter la fausse messagerie et le panneau Assistant pour les usages relationnels.
