# Contrat front ↔ back (tenu par Claude)

Le front **ne calcule rien** et ne modifie pas `engine.js` ni les fichiers de données. Il charge, dans cet ordre :
```html
<script src="mission-cr.js"></script>
<script src="engine.js"></script>
```
puis il n'utilise que `window.KenloEngine` :

| Fonction | Rôle | Retour |
|---|---|---|
| `getMission(id)` | données de la mission (`"cr-fiable"`) | `{title, domainName, stake, notesTitle, notes[{id,text}], aiTitle, claims[{id,text}], labels{confirme,contredit,absent}, originalPrompt, blocks[{id,text,kind}], maxBlocks, toolTitle, durationMin}` |
| `checkClaims(id, answers, confidence)` | correction de l'étape 1. `answers = {c1:"confirme"\|"contredit"\|"absent", …}` ; `confidence = "sur"\|"plutot"\|"pas_sur"` | `{score, total, missedInventions, falseAlarms, calibration:"ok"\|"trop_sur"\|"trop_prudent", per[{id, given, expected, correct, evidence:{id,text}\|null, why}]}` |
| `composeOutput(id, blockIds)` | sortie de l'IA pour la demande assemblée (pré-générée) | `{lines[{text, status:"ok"\|"invented"\|"heading"}], invented, success, feedback[string]}` |
| `buildTool(id, blockIds)` | outil emporté | `{title, text}` (texte multi-ligne à copier) |
| `finishMission(id)` | fin de mission, met à jour la progression | `{domainName, level, progress[{id, name, level, step}]}` |
| `getProgress()` | progression des 8 domaines | `[{id, name, level, step 0..3}]` — niveaux : À découvrir, En cours, En pratique, Acquis |

**Le front ne doit pas utiliser** `claims[].expected`, `claims[].why` ou `blocks[].kind` avant la correction. Ces champs viennent du back et ne servent qu'après `checkClaims` ou `composeOutput`. Une modification de contrat se demande à Claude.

## Ajouts du 11/12/2026 (v2)
Ordre de chargement : `mission-cr.js`, `programme.js`, `engine.js`.

| Fonction | Rôle | Retour |
|---|---|---|
| `loadDemoProfile()` | charge un profil fictif (4 modules faits, 2 outils, une semaine en cours) pour la maquette | — |
| `getDashboard()` | tout le tableau de bord | `{next:{missionId, title, module, promise, durationMin}, parcours[{id, name, short, color, total, done, beta, modules[]}], totals:{done, total, tools}, level, levels[5], toolbox[{title, from, text}], week:{weekGoal, thisWeek, weeks[]}}` |
| `getProgramme()` | les 8 parcours et leurs modules | `[{id, name, short, color, modules[{id, title, skill, level 1-3, activity J/D/E/C/Cp, tool, durable, beta, missionId, status:"fait"\|"disponible"\|"bientot"\|"plus_tard"}]}]` |
| `getTryLinks(texte)` | liens « Refais-le dans ton outil » | `[{id, name, href, prefill}]`. Si `prefill` vaut false, le front **copie d'abord** le texte, puis ouvre le lien. |
| `finishMission(id)` | ajoute le module aux faits et l’outil à la Boîte à outils. `domainName` = nom du parcours ; `progress` = les 8 parcours `{id, name, level:"x / y modules", step}` | idem |

Nouveaux champs de `getMission("cr-fiable")` : `promise`, `forWho`, `deliverables[]`, `preview{before, after, note}`, `tryPrompt` (texte à essayer dans son outil), `tryCheck[]` (3 questions de contrôle au retour), `moduleId`.

`color` d'un parcours est un nom de teinte (`sauge`, `ardoise`, `terre`, `corail`, `ambre`, `indigo`). Le front l'associe à sa palette.
