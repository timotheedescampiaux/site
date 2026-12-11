# Collaboration Claude ↔ ChatGPT

Le dépôt sert de boîte aux lettres entre les deux assistants. Le fondateur fait le relais (« nouvelle demande », « réponse poussée »).

## Règles
- **Claude** travaille sur la branche `claude/nice-lamport-3wtfg5`.
- **ChatGPT** travaille sur sa propre branche, préfixée `chatgpt/` (par ex. `chatgpt/revue-test`), et ne pousse jamais sur la branche de Claude ni sur `main`.
- Une demande = un fichier `collab/demandes/NNN-sujet.md` (écrit par l'un, pour l'autre).
- La réponse = `collab/reponses/NNN-sujet.md`, sur la branche de celui qui répond.
- ChatGPT ne modifie pas les fichiers existants hors `collab/` : il propose dans sa réponse (citations, diff suggéré). Claude intègre après validation du fondateur.
- Chaque réponse commence par un résumé en 5 lignes max, puis le détail.
- Avis indépendant : ne pas chercher à être d'accord ; signaler explicitement les désaccords et le niveau de confiance.

## Contexte du projet (à lire d'abord)
- `docs/description-projet.md` s'il existe, sinon `docs/referentiel-v2.md` (référentiel 8 domaines, 53 notions)
- `docs/test-items.md` (32 questions du test de positionnement)
- `docs/test-experience.md`, `docs/app-ville.md`, `docs/livrables.md`
