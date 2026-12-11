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
