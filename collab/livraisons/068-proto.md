# 068 · Première session de la saison 1

Ouvrir [index.html](../../prototypes/saison1/index.html) dans un navigateur. Les trois fichiers fonctionnent ensemble sans compilation, dépendance, compte ni appel réseau. Le nom « Déclic » proposé a été remplacé par Émile.

## Parcours

Les deux portes changent l’ordre des cartes. « Épate-moi » met la photo en avant et « Facilite-moi la vie » commence par le frigo. Les deux cartes hors mission ouvrent des aperçus verrouillés.

Choisir « J’ai faim », parier, repérer les champignons absents du frigo et demander la variante à la poêle. Les réponses sont écrites à l’avance. La consigne se copie avec un bouton. En cas de refus du navigateur, le texte peut être sélectionné et copié manuellement.

Le joueur réalise l’essai dans son propre assistant. Le prototype ne reçoit aucune photo ni liste. Il propose de conserver une note et un raccourci ou de reporter l’installation. Le verdict et l’étiquette restent modifiables. « Pas pour moi » range l’outil dans le tiroir. Les onze autres missions restent verrouillées.

## État local

Le verdict valide la découverte. La configuration et la réutilisation reposent sur les déclarations du joueur. La relance facultative apparaît dans l’application au retour à partir de l’heure locale choisie à J+7. Elle disparaît après réponse. Une réponse positive donne le statut doré « Adopté ». Il n’y a aucune notification système.

La progression et l’étiquette sont conservées dans localStorage sous `declic.saison1.v1`. Si le navigateur refuse le stockage, la session continue en mémoire. Pour rejouer depuis le début, supprimer uniquement cette entrée et recharger la page.

## Vérifications

- `node --check prototypes/saison1/saison1.js` réussi.
- Tests sous Node avec DOM, stockage et horloge simulés réussis pour les deux paris, les aperçus, le piège, la catastrophe, le report et la reprise, les trois verdicts, l’étiquette, les onze verrous, le refus de relance, les deux réponses à J+7 et le stockage indisponible.
- Chromium bloqué par le bac à sable. Le rendu de 320 à 430 px, la navigation clavier en navigateur et le presse-papiers réel restent à vérifier.
