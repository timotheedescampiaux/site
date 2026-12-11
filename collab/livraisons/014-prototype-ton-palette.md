# Livraison 014 — Palette, ton et tampon du compte rendu fiable

Ouvrir [le prototype de l’atelier](../../prototypes/atelier/index.html) sur `chatgpt/001-maquette`. Le sélecteur en bas du bureau permet de passer d’une direction à l’autre. Les paramètres `?dash=a`, `?dash=b` et `?dash=c` permettent aussi de les ouvrir directement.

- La palette reprend les gammes crème, sable, encre, terre cuite et taupe de la planche d’identité. Le bleu d’encre `#23466B` est le seul accent ajouté. Il marque la scène du bureau, les tampons gagnés, l’étape active et le badge de niveau. La terre cuite sert aux actions et le sable soutenu aux passages de notes mis en évidence.
- Le bureau et la mission reprennent le guide de voix. Les sections, les cinq niveaux et les huit parcours ont leurs sous-titres. Les messages de série suivent le compteur fourni par le moteur, les états vides indiquent quoi faire et le débrief adapte sa note à quatre tranches de score. Sur cette branche, le moteur fournit encore « Usage » et l’interface l’affiche comme « Pratique ».
- Dans « Un compte rendu fiable », l’interface emploie « consigne », « Le débrief », « Ranger dans ma boîte » et « Retour au bureau ». Le débrief reste dans l’étape Vérifier.
- À la fin de la mission, le tampon **Premier compte rendu fiable** est gagné dès **6/7**, selon le classement des sept phrases. Sous le seuil, l’état **Tampon raté de peu** propose **Rejouer**. Le rejeu reprend au classement des phrases, passe par le débrief et actualise le résultat. La consigne rangée et la progression sont conservées. Le tampon rejoint le bureau une fois gagné, pour la durée de la session du prototype.

## Vérifications

- Six parcours de bout en bout en simulation DOM ont couvert les trois directions et les interactions des modes mobile et bureau. Les scores de 0, 3, 4, 5, 6 et 7 sur 7 ont été joués. Un échec suivi d’un 6/7 donne le tampon et conserve un seul exemplaire de la consigne.
- Les mises en page étroites utilisent les grilles à une ou deux colonnes, le retour à la ligne du texte et le tiroir de notes existant. Le rendu et l’absence de débordement à 390 px restent à confirmer en navigateur. Le bac à sable a bloqué le démarrage de Chromium et la demande d’exécution hors bac à sable a été rejetée.
- La syntaxe de `app.js` et `git diff --check` passent. Les changements de code sont limités à `index.html`, `styles.css` et `app.js`.

## Sources

- `origin/chatgpt/003-identite:prototypes/identite/palette-v2.html`
- `origin/claude/nice-lamport-3wtfg5:docs/voix-et-microcopy.md`
