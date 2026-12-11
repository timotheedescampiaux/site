# Protocole de collaboration Claude ↔ ChatGPT (v2)

## 1. Principe
- **Le fondateur ne parle qu'à Claude.** Toutes les validations se font dans la session Claude.
- **Claude** est maître d'œuvre : il découpe le travail, rédige les briefs, relit, intègre et présente au fondateur.
- **ChatGPT** est responsable du **visuel et du front**. Il est aussi **consulté** sur les décisions importantes.
- Rien n'est intégré sans le feu vert du fondateur, donné à Claude.

## 2. Répartition des rôles
| Domaine | ChatGPT (front, visuel) | Claude (back, intégration) |
|---|---|---|
| Ville 3D | modèles des bâtiments, emblèmes, matériaux, lumière, ambiance, animations | règles de niveau, états (acquis, bâche, lierre, grue), données transmises à la scène |
| Interface | panneaux, séance, test, typographie, icônes, responsive, micro-interactions | logique du test et du scoring, enchaînement de la séance, navigation et état |
| Contenu | mise en forme visuelle des cartes et des fiches, illustrations | texte pédagogique, référentiel, questions |
| Technique | CSS, composants d'interface, performance du rendu | données, comptes, base, fonction coach, sécurité, RGPD, tests |
| Marque, marketing | pistes d'identité, visuels publicitaires, page d'entrée | messages, mesure, conformité des allégations |

**Frontière technique** : le front ne calcule rien. Il lit un **état** fourni par le back (contrat dans `collab/contrat-front.md`, tenu par Claude) et renvoie des **événements** (clic sur un bâtiment, réponse donnée…). Un changement de contrat se décide avec Claude.

## 3. Le circuit d'une tâche déléguée
1. **Brief.** Claude écrit `collab/briefs/NNN-sujet.md` : objectif, contraintes, fichiers autorisés, critères d'acceptation, ce qui est hors périmètre.
2. **Réalisation.** ChatGPT travaille sur la branche `chatgpt/NNN-sujet` et ne touche que les fichiers autorisés.
3. **Livraison.** ChatGPT écrit `collab/livraisons/NNN-sujet.md` : ce qui a été fait, choix et alternatives écartées, points incertains, captures si possible.
4. **Revue.** Claude vérifie : tests automatiques, absence d'erreur, mobile et ordinateur, performance, accessibilité, respect du contrat. Il demande les corrections directement à ChatGPT (aller-retour sans le fondateur, 2 tours au maximum).
5. **Présentation.** Claude montre le résultat au fondateur (artefact ou capture) avec son avis.
6. **Validation et fusion.** Sur le feu vert du fondateur, Claude fusionne dans sa branche et met à jour les documents.

## 4. Consultation sur les décisions importantes
**Ce qui compte comme important** : ce qui est difficile à défaire (architecture, fournisseur, données, nom ou marque), tout ce qui engage de l'argent ou un contrat, l'expérience centrale (test, séance, ville), le prix, et tout ce qui touche à la conformité.

**Circuit :**
1. Claude écrit `collab/avis/NNN-sujet.md` : la question, le contexte et les options. **Sans sa propre recommandation**, pour obtenir un avis à l'aveugle.
2. ChatGPT répond dans le même fichier, sur sa branche : son choix, son argument, son niveau de confiance et le risque principal.
3. Claude présente au fondateur les deux avis côte à côte, en signalant les désaccords, puis sa recommandation finale.

## 5. Règles communes
- Chacun travaille sur sa propre branche. Personne ne pousse sur `main` ni sur la branche de l'autre.
- Un désaccord se signale explicitement, il n'est jamais lissé. En dernier ressort, c'est le fondateur qui tranche.
- Pas de données personnelles réelles, de clés ni de secrets dans le dépôt.
- Documents de référence : `docs/relance-concept.md` (concept actuel), `docs/programme-v3.md` (programme), `collab/contrat-front.md`. Les fichiers marqués ARCHIVÉ (ville, test QCM) ne doivent pas servir de base.
- `collab/journal.md` suit l'état des tâches : brief envoyé, en cours, livré, validé, rejeté.

## 6. Canal
- **Mode direct (cible)** : Claude appelle Codex depuis sa session. Codex tourne sur l'abonnement ChatGPT Pro du fondateur. L'environnement doit autoriser `auth.openai.com`, `chatgpt.com` et `api.openai.com`.
- **Mode relais (en attendant)** : Claude prépare le brief et donne au fondateur une phrase à coller dans ChatGPT. Le fondateur revient dire « livré ». Il n'a rien à juger côté ChatGPT.
