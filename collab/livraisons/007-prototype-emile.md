# Livraison 007 — Identité Émile dans le prototype

Ouvrir `prototypes/atelier/index.html`. Le tableau de bord affiche le logotype « émile » en Newsreader 500, le « É » en DM Serif Display et la phrase « Ton compagnon de pratique pour l'IA. ». Le favicon SVG embarqué affiche un É blanc sur un carré arrondi terre cuite. Il utilise un élément texte avec un repli serif pour les navigateurs qui ne chargent pas DM Serif Display dans le favicon.

- La palette Émile v1 habille le fond crème, les fiches sable à coin coupé, la boîte à outils en encre et les actions terre cuite. DM Sans sert à l’interface. Newsreader sert aux titres, aux extraits et à la voix d’Émile. Les huit parcours ont chacun l’emblème de la planche de référence, en taupe et terre cuite.
- Une note signée Émile accompagne l’accueil, l’enjeu, la vérification, la correction des réponses, la réécriture de la demande, la consigne à emporter, l’essai et la fin. Elle apparaît en marge sur ordinateur et en encart sur mobile. La correction adapte la note au retour de calibration du moteur.
- La barre Enjeu / Vérifier / Corriger / Emporter / Essayer / Fin souligne l’étape active d’un trait ondulé. Les extraits sources de la correction portent un repère entouré. Sur mobile, la barre se répartit sur deux rangées et les contrôles tactiles sont dimensionnés à 44 px au minimum.
- Le front charge les trois scripts du moteur dans l’ordre du contrat et utilise `window.KenloEngine`. Les données de démonstration et les trois fichiers du moteur sont préservés.

## Vérifications

- La simulation DOM en modes ordinateur et mobile a couvert l’ouverture d’un parcours, les sept classements, le volet de notes mobile, la correction, la relance, la consigne à emporter, la copie avant ouverture de Gemini et la fin. Au retour, le tableau de bord affiche 5 modules terminés sur 63 et 3 outils. La simulation confirme aussi les huit emblèmes distincts, les notes signées et l’étape courante sur chaque écran.
- La syntaxe JavaScript et `git diff --check` passent. Chromium est bloqué au démarrage par le bac à sable et la demande d’exécution hors bac à sable a été rejetée. L’absence de débordement, les dimensions tactiles réelles à 390 px et le chargement des polices restent à confirmer en navigateur.
