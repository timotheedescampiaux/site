# Livraison 015 — Missions Skills et Sous-agents

Ouvre [Skills · La fiche procédure](../../prototypes/missions/skills.html) ou [Sous-agents · Ton équipe](../../prototypes/missions/sous-agents.html). Les deux missions sont aussi accessibles depuis « Agents · déléguer » et les tampons de mission dans [l’atelier](../../prototypes/atelier/index.html).

## Ce qu’on joue

- **Skills.** Range huit consignes, choisis la description qui occupera l’unique place de déclenchement, puis fais passer cinq demandes. Un déclencheur trop large transforme un mail en rapport. Trop étroit, il laisse passer un vrai bilan. Dans la dernière manche, une seule pièce peut rejoindre la fiche. L’exemple de sortie donne le format attendu. La revanche passe du rapport marketing à la passation de nuit, dans une boîte qui reçoit aussi les demandes de l’équipe de jour. Le tampon « Procédure prête » se gagne à **15/16**.
- **Sous-agents.** Aiguille six tâches entre lecteurs et bureau, puis organise quatre paires de tâches sur une frise de six créneaux simulés. Un départ prématuré provoque une relance. Le brief part après confirmation et la fiche reçue révèle ce qu’il permet de comparer. La revanche remplace le piège HT/TTC par des délais calculés à partir de dates différentes. Le tampon « Dossier comparable » se gagne à **12/14**.

## Ce qu’on emporte

Les gabarits sont modifiables, copiables et téléchargeables dans le carnet de fin. Skills fournit un `SKILL.md` de rapport hebdomadaire, une piste d’installation et une vérification à refaire à J+2. Sous-agents fournit un brief et la checklist de délégation. Après réussite, la boîte à outils de l’atelier donne un accès direct aux gabarits. Le meilleur score est conservé localement. Sers les pages sous la même origine HTTP pour partager les résultats entre les missions et l’atelier.

Les deux pages contiennent leur HTML, leur CSS et leurs données de jeu en JavaScript vanilla. Les échanges sont simulés. Newsreader et DM Sans se chargent depuis Google Fonts avec des polices de repli hors ligne. Les ressources d’essai s’appuient sur le [format Agent Skills](https://agentskills.io/specification) et la [documentation des sous-agents de Claude Code](https://code.claude.com/docs/en/sub-agents), consultés le 11 décembre 2026.

## Vérifications

- Simulations DOM réussies pour les six manches, deux échecs suivis de deux revanches parfaites, les conséquences, les seuils, la copie d’un gabarit modifié et le déclenchement de son téléchargement. Les trois vues de l’atelier ont été vérifiées pour les liens, les tampons, le statut des modules et l’accès aux gabarits.
- Vérification de la syntaxe JavaScript et `git diff --check` réussies.
- Les pages sont conçues pour 390 px avec des commandes d’au moins 44 px. Le rendu réel et le parcours tactile restent à valider. Le bac à sable a bloqué le lancement de Chromium et la demande d’exécution hors bac à sable a été rejetée.

Branche `chatgpt/015-missions`. Aucun commit.
