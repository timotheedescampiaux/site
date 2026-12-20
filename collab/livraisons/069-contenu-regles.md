# 069 · Contenu et règles

Scripts classiques, dans l’ordre du brief. Les indices commencent à zéro.

- `window.AtelierVerifier` expose `scene` ({titre, entete, intro}), `phases` (titres seuls), `plans` ({duree, lignes, sousTitre, motif}, secondes), `pieces` (tableau A à D de {id, titre, texte}, D comporte aussi prive et public), `tours` (tableau de {titre, question, options}, chaque option a code, texte, production, retour).
- `AtelierVerifier.note.groupes` et `AtelierVerifier.transfert.groupes` contiennent des {id, question, options}. Chaque option contient {code, texte, retour}. Pour la note, chaque groupe indique aussi `source` (libellé du brief) et `extraits` ({Y, Z}, chaînes vides si absent). `AtelierVerifier.groupes` désigne les six groupes de la note.
- `AtelierVerifier.note.lundi[E1 ou E2]`, `debrief.objections[E1, E2 ou E3]`, `debrief.paragraphes`, `fiche.titre`, `fiche.points`, `fiche.demande` fournissent les textes. Le transfert expose intro, pieces ({titre, texte}, tableau du registre dans la propriété tableau de la première pièce), demande, production.
- `window.AtelierRegles.composer(groupes, choix)` renvoie un tableau des textes choisis dans l’ordre, sans les lignes absentes. Choix est un objet par lettre ({A: "A2", …}) ou un tableau de codes par position.
- `window.AtelierRegles.evaluer(cas, choix, lignes)` accepte "note" ou "transfert" ou l’objet correspondant. Retour {complet, regle, ecarts}, deux booléens et un tableau d’indices. Si complet est faux, seuls les défauts techniques sont signalés. Sinon les indices désignent les erreurs métier.

## Vérifications

Les textes proviennent des tableaux et paragraphes du brief. Le contenu est figé en mémoire. Les deux scripts fonctionnent sans DOM, stockage ni réseau. Pour une ligne ajoutée en fin de dépôt, le premier renvoi possible est la dernière ligne modifiable.

- `node --check` passe sur les deux scripts et le fichier de tests.
- `node --test tests/atelier-verifier.test.js` passe. Les neuf tests couvrent les 729 notes (4 réussites), les 108 recommandations (3 réussites), les 12 historiques, les extraits, les dépôts altérés, le reçu à cinq écarts, les 90 secondes et les frontières de file et de budget.
- La feuille, le rendu mobile et les parcours navigateur relèvent des autres zones.
