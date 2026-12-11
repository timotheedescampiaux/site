# Livraison 021 · Palette ocre et intégration des sept missions

Branche `chatgpt/021-integration`. Les modifications sont dans le répertoire de travail, sans commit.

## Identité visuelle

- L’atelier, l’inscription, l’accueil et les sept missions chargent les quatre jetons de la palette ocre et le même favicon SVG. Le bleu d’encre reste à `#23466B`.
- Les boutons d’action sur ocre doré utilisent l’encre profonde. Au survol, le fond ocre foncé reçoit du texte crème. Les petits libellés et notes en ocre utilisent l’ocre foncé.
- Les sept en-têtes de mission reprennent la grille de l’atelier, le monogramme **É** en DM Serif Display et le logotype **émile** en Newsreader. Le lien **Retour au bureau** ouvre `../atelier/index.html`.

## Bureau, tampons et boîte à outils

| Mission | Tampon | Fiche accessible depuis la boîte |
|---|---|---|
| Le devin du mot suivant | Devin démasqué | Carte « plausible ≠ vrai » |
| Rapide ou réfléchi ? | Bon tempo | Grille en 3 questions |
| Assemble ta demande | Demande carrée | Gabarit en 4 blocs |
| Collable ? Caviarde ! | Feutre noir | Feu tricolore des données |
| Recherche approfondie | Tête chercheuse | Brief de recherche |
| Skills | Procédure prête | Ton premier SKILL.md |
| Sous-agents | Dossier comparable | Gabarit de brief de sous-agent |

Chaque module lance sa mission via `standalone`. Le bureau lit le tampon enregistré dans le navigateur et ajoute un lien `#outil` vers la fiche de la mission. Les trois anciens enregistrements de Devin, Rapide et Assemble sont repris tels quels. Le profil de démonstration cesse de préattribuer les réussites et outils des missions autonomes, afin que leurs tampons et leurs fiches reflètent les réussites enregistrées. Les exercices, barèmes et textes pédagogiques ont été conservés.

## Vérification

- Les simulations DOM couvrent les sept liens de lancement, le passage de « Disponible » à « Fait », les sept tampons et l’ouverture des sept fiches. Les parcours simulés de Caviarde, Recherche, Skills et Sous-agents couvrent aussi les réussites et les échecs. Pour Devin, Rapide et Assemble, les vérifications de réussite et d’échec ont été faites au niveau du bilan.
- Les contrastes calculés sont de **4,72:1** pour l’encre profonde sur l’ocre doré, de **6,14:1** pour le crème sur l’ocre foncé et de **5,22:1** pour l’ocre foncé sur l’ocre clair. La recherche des anciennes teintes dans les fichiers du brief est passée, ainsi que les vérifications de syntaxe JavaScript et `git diff --check`.
- La vérification du rendu à **390 px** et **1 280 px** reste ouverte. Le bac à sable a bloqué le lancement de Chromium et la demande d’autorisation hors bac à sable a été rejetée.
