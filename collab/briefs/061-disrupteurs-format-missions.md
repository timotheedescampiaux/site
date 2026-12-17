# Brief 061 · 5 disrupteurs challengent le format des missions v2, puis débat contre les 5 avis (ChatGPT)

## Demande du fondateur (17/12)
« Avant tout ça, mets des disrupteurs chargés de déstabiliser et de mettre de nouvelles possibilités sur la table. Fais-les débattre avec les 5 avis d'avant pour voir s'il faut vraiment garder ça ou pas. Challenge-les. »

« Tout ça » désigne la mise en œuvre des décisions du débat 060, qui est suspendue jusqu'à la fin de ce débat.

## À lire d'abord
- Le brief 060 (contexte Émile et objectifs : `collab/briefs/060-revue-format-missions-5-profils.md`).
- Les 5 avis `D/1-…` à `D/5-…`.
- Le débat `D/00-debat.md`, où D = `collab/audits/2026-12-missions-v2-5-profils`.
- `/home/user/site/docs/missions-v2.md` et le code des pilotes `prototypes/missions/*-v2.html` et `kit/`.
- Les captures jointes.

Le fondateur avait tranché provisoirement, sur recommandation du débat 060 :
- conséquence = aperçu + réaction finale + tampon de participation ;
- retour = suite autonome + cas neuf de 90 s sur papier ;
- série des 9 autres usages après le test des pilotes.

Ces choix sont **remis en jeu**.

## Contraintes qui restent fixes
Tout le reste peut être contesté. Ces contraintes peuvent être contestées seulement en chiffrant précisément ce que le changement coûterait :
- Apprendre **ce que l'IA peut faire pour soi**, pas ses failles.
- Public non technique.
- Mobile d'abord.
- Environ 5 minutes.
- Pas d'appel à une vraie IA. Coût des crédits : à contester seulement avec un chiffrage précis par utilisateur actif et par mois.
- DA papier et encre aimée du fondateur.
- Bêta le 14/1/2027 avec 30 testeurs.
- Pas de données personnelles.
- Aucune marque réelle imitée.

## Rôle d'un disrupteur
Ton rôle est de déstabiliser. Tu ne dois **pas** finir par « garder et faire évoluer » par politesse. Tu poses sur la table au moins **une alternative radicale et complète** au « faux logiciel + IA », décrite minute par minute sur mobile, avec :
- un exemple concret jouable : le même cas du mail fournisseur ou du tableur stock, rejoué dans ton format ;
- le coût de production avant le 14/1 ;
- le coût de 100 missions ;
- le risque principal ;
- la façon de le tester en bêta.

Tu réponds ensuite point par point aux 5 avis et au débat 060 : où ont-ils raisonné à l'intérieur de la boîte ?

Pour finir, donne ton verdict :
- **jeter** ;
- **garder une partie** (laquelle) ;
- **garder**.

Rapport de 1 à 2 pages, `D/disrupteurs/<n>-<profil>.md`.

## Les 5 disrupteurs (un run chacun)
1. **Créateur d'escape games et de jeux narratifs** (Inkle, Her Story, Papers Please). Mystère, enquête, personnages, rebondissements. L'IA est un personnage, pas un outil.
2. **Designer d'apps grand public addictives** (Duolingo, TikTok, BeReal, Wordle). Formats de 60 s, swipe, rituel quotidien, partage social, classement entre collègues, contenu généré par les utilisateurs.
3. **Pédagogue radical du « vrai travail »**. Pas de simulation : la personne apporte sa propre tâche réelle de la semaine. Émile lui donne une recette et un défi, et elle le fait dans son propre outil d'IA. La preuve est un avant/après qu'elle s'auto-évalue, sans rien stocker. Questionner la pertinence de simuler.
4. **Ingénieur produit « IA-native »**. Conteste le « pas de vraie IA » avec un chiffrage en euros d'un petit modèle peu coûteux (quota par jour, cache, modèle hébergé en Europe). Autre piste : un moteur local plus malin (règles, embeddings dans le navigateur). Propose ce qui deviendrait possible : vraie saisie libre, jeu de rôle, IA qui joue un collègue difficile.
5. **Sceptique côté acheteur** : DRH ou responsable formation d'une ETI qui achète Voltaire, et étudiant pressé. « Je n'ai pas besoin d'un jeu. » Il conteste le principe même du mini-jeu, propose ce qu'il paierait vraiment (bibliothèque de recettes, certification, coaching, missions sur les outils de l'entreprise) et dit ce qui convertit et ce qui retient.

## Ensuite : le débat (run séparé)
Écris `D/disrupteurs/00-debat-disrupteurs.md` :
1. Les propositions des disrupteurs, en une ligne chacune.
2. Un débat contradictoire **vif** entre les 5 disrupteurs et les 5 profils de 060, sur 3 ou 4 questions clés. Les profils de 060 défendent leur position ou la lâchent explicitement quand l'argument est meilleur.
3. Une évaluation des options contre les objectifs du fondateur : apprendre l'usage, plaisir, retour, graphique, coût, bêta du 14/1, voie vers les écoles et les entreprises. Notes argumentées, pas de moyenne creuse.
4. **Verdict** : garder le faux logiciel, le changer, ou un hybride. Dis clairement ce qui change par rapport au débat 060.
5. Ce qu'on peut tester en bêta pour trancher, par exemple deux formats sur des testeurs différents si l'effectif le permet. Sois honnête sur ce que 30 testeurs peuvent prouver.
6. Au plus 3 questions au fondateur, avec options et recommandation.

Pas de données personnelles, clés ni secrets. Ne modifie aucun fichier hors de `D/disrupteurs/`. Aucun commit.
