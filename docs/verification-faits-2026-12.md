# Vérification des faits · 16 décembre 2026

Périmètre : tout le contenu jouable du prototype qui parle d'outils réels. Cela couvre les enjeux des 8 missions, les fiches de connaissances (`cartes.js`), les textes du Carnet, les liens d'aide, les liens « Essaie dans ton outil » et le guide d'installation de la skill.
Méthode : chaque affirmation a été recoupée avec les pages d'aide officielles des éditeurs et avec la CNIL. Tous les liens externes ont été testés.

**Bilan : aucune affirmation fausse. 14 points nuancés, corrigés le jour même** (commit sur `chatgpt/021-integration`).

## Corrections appliquées

| Avant | Après | Raison et source |
|---|---|---|
| Liens `?q=` présentés comme pré-remplissant ChatGPT, Claude et Vibe | Le texte est **toujours copié** avant d'ouvrir l'outil, avec le message « si le champ est vide, colle-le ». Le lien Vibe n'utilise plus `?q=`. | Aucun éditeur ne documente `?q=` sur le web : il n'est documenté que pour Claude Desktop et Claude Code (support.claude.com, articles 14729294 et 14898120). |
| « La plupart des assistants ont un mode rapide et un mode qui réfléchit » | « …Selon l'outil et l'offre, tu choisis, ou l'outil choisit pour toi. » | Depuis le 9/10/2026, Gemini gratuit est en mode « Auto » uniquement (9to5google). Sur ChatGPT Free et Go, le choix est limité (help.openai.com/11909943). |
| « Tout se joue dans sa description » (skills) | « …dans son nom et sa description » | Codex ne lit plus les descriptions par défaut et conseille de bien nommer la skill (learn.chatgpt.com/docs/build-skills). |
| Lien « Documentation Codex » | « Documentation OpenAI (ChatGPT et Codex) » | La page couvre les deux produits. |
| « Donne à chaque sous-agent un fichier en lecture seule » | « …un accès en lecture seule (outils limités à la lecture, sans terminal) » | Avec Bash, un sous-agent peut quand même modifier des fichiers (code.claude.com/docs/en/sub-agents). |
| « Une matinée de recherche en 10 minutes » | « Des heures de lecture, rendues en un rapport » ; dans la fiche : « en quelques dizaines de minutes au plus » | La durée varie de 5 à 30 minutes et plus (help.openai.com/10500283). |
| « Relis son plan avant de démarrer » | « Si ton outil te montre un plan, relis-le avant de lancer » | ChatGPT et Gemini montrent un plan ; Claude Research n'en montre pas (support.claude.com/11088861). |
| « si TTC : /1,2 » | « divise par 1 + le taux de TVA indiqué, soit 1,2 pour 20 % » | Les taux de 10 % et 5,5 % existent aussi. |
| « Certaines données ne sortent jamais : la santé… » | « …ne se collent jamais dans un assistant d'IA : … » | Le RGPD n'interdit pas tout traitement de données de santé (cnil.fr). C'est une règle de prudence, pas une règle légale. |
| « Son ton ne change pas quand elle devine » | « Son ton change rarement quand elle devine » | Les assistants signalent parfois un doute. |
| « « es-tu sûre ? » ne vérifie rien » | « « es-tu sûre ? » n'est pas une vérification » | Une auto-relecture corrige parfois une erreur, mais peut aussi casser une bonne réponse. |
| « Le Chat » dans le programme | « Vibe (ex-Le Chat) » | Le Chat a été renommé Vibe le 28/05/2026 (help.mistral.ai, article 682992). |

## Affirmations confirmées
- « Vibe (ex-Le Chat, Mistral) » : l'adresse `chat.mistral.ai` est inchangée.
- « Selon l'outil et l'offre, ce que tu colles peut être conservé ou relu ». Sources : help.openai.com/7730893, anthropic.com (conditions grand public), support.google.com/gemini/answer/13594961.
- Une restriction de port de charge concernant une personne identifiable est une donnée de santé (cnil.fr, « qu'est-ce qu'une donnée de santé »).
- Une donnée publique ou dans l'annuaire n'est pas librement réutilisable (cnil.fr).
- « Retirer le nom ne suffit pas : le recoupement identifie aussi bien » (cnil.fr, page sur l'anonymisation).
- Chaque sous-agent a son propre contexte, avec des outils et permissions configurables.
- Une skill Claude se déclenche d'après sa description. L'exécution de code doit être activée, ce que le guide d'installation mentionne déjà.
- « Le mode réfléchi se trompe moins, pas jamais » ; « pour un fait manquant, il faut la source ».

## À refaire
Ces outils changent tous les mois. Il faut revérifier ce document **avant chaque mise en ligne**, et au plus tard en mars 2027.
