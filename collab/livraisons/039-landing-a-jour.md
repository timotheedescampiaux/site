# 039 · Accueil Émile

Sur `chatgpt/021-integration`, sans commit.

- `prototypes/landing/` reprend la table d’encre, la feuille scotchée et les dessins du bureau. Le mini-mail utilise le kit Visuel, avec indice après 20 s, correction, tampon et possibilité de rejouer.
- La carte non cliquable lit les 16 parcours directement dans le catalogue. Les trois temps illustrés montrent notamment la carte « Compte rendu sans surprise » du Carnet.
- `prototypes/atelier/bureau.js` regroupe les fonctions et emblèmes extraits de `app.js`. Les deux pages le chargent après le catalogue. La ligne claire montre un exemple à 10 XP, sans accéder à la session.
- Titres crème sur encre, boutons dorés, animations désactivées en mouvement réduit. Les deux liens de création de compte gardent leur destination.

## Vérifications

Syntaxe Node et git diff --check validés. Test Node avec DOM simulé sur les trois familles (5, 6, 5), les cinq niveaux, une erreur, la réussite et la relance.

Chromium bloqué par le bac à sable, demande d’autorisation échouée. À vérifier dans Chromium à 390 et 1280 px avec les polices chargées, y compris le débordement, les contrastes AA, la console, le clavier, l’indice après 20 s et la réduction des animations. Vérifier également le chargement du bureau et de ses emblèmes après extraction.
