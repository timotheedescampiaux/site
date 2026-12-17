/* Enjeux des missions (contenu, tenu par Claude).
   Principe 17 : l'enjeu montre l'utilité de l'IA dans la situation, pas les règles du jeu.
   Principe 18 : écrans courts (un titre, une ou deux phrases, 5-6 s de lecture), navigation avant/arrière.
   Chaque mission ouvre sur ces 3 écrans, puis « À toi de jouer ». */
window.EMILE_ENJEUX = {
  "m-chasse": [
    { titre: "Une réunion, et après ?", texte: "Remettre ses notes au propre, c'est souvent un quart d'heure. Pendant que la réunion suivante commence." },
    { titre: "L'IA le rédige en 30 secondes", texte: "Tu colles tes notes. Elle rend un compte rendu clair, avec les actions. Chaque semaine, ce temps-là est gagné." },
    { titre: "Bien briefée, elle n'invente pas", texte: "Mal briefée, elle comble les trous : une date ferme, un avis inventé. Trois consignes suffisent pour un compte rendu qui peut partir." }
  ],
  "m-devin": [
    { titre: "Elle répond à tout, tout de suite", texte: "Remplir une fiche, résumer, préparer : l'IA te fait gagner un temps fou sur ce qui demande des mots." },
    { titre: "Elle prédit, elle ne sait pas", texte: "Elle écrit la suite la plus plausible. Souvent juste. Parfois inventée, avec la même assurance." },
    { titre: "Savoir quand la croire", texte: "Comprendre ça, c'est savoir quoi lui confier tel quel, et quoi vérifier. Tu vas le voir de tes yeux." }
  ],
  "m-rapide": [
    { titre: "Deux façons de répondre", texte: "La plupart des assistants proposent un mode rapide et un mode qui réfléchit plus longtemps. Selon l'outil et l'offre, tu choisis, ou l'outil choisit pour toi." },
    { titre: "Le bon mode fait gagner du temps", texte: "Rapide pour reformuler un mail. Réfléchi pour un planning, un calcul, des contraintes à croiser." },
    { titre: "Aucun ne dispense de vérifier", texte: "Le mode réfléchi se trompe moins sur les problèmes complexes. Pas jamais. Tu vas choisir, puis contrôler." }
  ],
  "m-assemble": [
    { titre: "Demande floue, réponse floue", texte: "« Écris un mail pour nos clients » : l'IA devine le reste. Et ce qu'elle devine, tu le corriges ensuite." },
    { titre: "Quatre blocs, et elle vise juste", texte: "Objectif, contexte, format, garde-fou. Trente secondes de plus pour demander, dix minutes de moins pour corriger." },
    { titre: "Le garde-fou évite l'invention", texte: "« Si une info manque, écris à confirmer » : la phrase qui t'évite d'envoyer une promo que personne n'a décidée." }
  ],
  "m-collable": [
    { titre: "L'IA aide aussi sur tes vrais dossiers", texte: "Résumer un mail client, reformuler une note RH : c'est là qu'elle fait gagner le plus de temps." },
    { titre: "Coller, c'est partager", texte: "Ce que tu colles sort de ta boîte. Selon l'outil et l'offre, ça peut être conservé ou relu." },
    { titre: "Trente secondes de feutre noir", texte: "Noms, santé, coordonnées, chiffres sensibles : tu vas apprendre à les repérer et à les masquer avant de coller." }
  ],
  "m-recherche": [
    { titre: "Des heures de lecture, rendues en un rapport", texte: "La recherche approfondie lit des dizaines de pages et te rend un rapport sourcé pendant que tu fais autre chose." },
    { titre: "Bien cadrée, elle vise juste", texte: "Quoi chercher, sur quel périmètre, pour quelle décision : c'est ce qui fait un rapport utile." },
    { titre: "Un lien n'est pas une preuve", texte: "Avant de défendre un chiffre en réunion, tu ouvres sa source. Tu vas le faire devant le comité." }
  ],
  "m-skills": [
    { titre: "Tu refais la même chose chaque semaine ?", texte: "Rapport hebdo, réponse type, mise en forme maison : tu réexpliques tout à l'IA à chaque fois." },
    { titre: "Une skill, c'est ta procédure rangée", texte: "Tu l'écris une fois. L'outil la ressort quand ta demande correspond." },
    { titre: "Encore faut-il qu'elle se lance au bon moment", texte: "Tout se joue dans son nom et sa description. Tu vas la tester sur trois demandes, et la régler." }
  ],
  "m-sousagents": [
    { titre: "Douze devis à comparer", texte: "Lire, extraire, mettre au propre : des heures de travail répétitif, qui se découpent bien." },
    { titre: "Plusieurs IA en parallèle", texte: "Des sous-agents lisent chacun un lot en même temps. Tu récupères des fiches prêtes à comparer." },
    { titre: "La qualité vient du brief", texte: "Sans règle commune, l'un rend du HT, l'autre du TTC. Tu vas briefer, lancer, et contrôler." }
  ],
  "m-ton-metier": [{"titre": "Une livraison en retard", "texte": "Une cliente attend une réponse. Une promesse trop rapide risque de la décevoir une deuxième fois."}, {"titre": "Un premier jet", "texte": "L’IA peut déjà mettre tes excuses en mots."}, {"titre": "Qui signe ?", "texte": "Relis les phrases où elle prend une décision à ta place."}],
  "m-sans-ia": [{"titre": "Un dossier à boucler", "texte": "Karim attend ton budget et une réponse à une demande de dérogation."}, {"titre": "Une réponse bien tournée", "texte": "L’IA peut rédiger le message une fois les faits établis."}, {"titre": "Avant le brouillon", "texte": "Distingue ce qui se calcule, ce qui se vérifie et ce qui se décide."}],
  "m-rapprochement": [{"titre": "Tout est payé ?", "texte": "Une relance injustifiée peut coûter un client."}, {"titre": "Un premier tri", "texte": "L’IA peut préparer un tableau des règlements à vérifier."}, {"titre": "Même total, même détail ?", "texte": "Recompte les lignes par référence avant de classer le dossier."}]
};
