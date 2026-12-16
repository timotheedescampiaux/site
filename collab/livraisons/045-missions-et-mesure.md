# 045 · Missions et mesure de la bêta

## Intégration par Claude

Dans chaque page de `prototypes/missions/`, vérifier cet ordre avant `<script src="mission.js"></script>` et ajouter uniquement les lignes absentes. Garder le chargement synchrone, car les pages appellent ensuite `mission()` dans un script intégré.

```html
<script src="../atelier/catalogue.js"></script>
<script src="../atelier/programme.js"></script>
<script src="../atelier/engine.js"></script>
```

- `devin.html` nécessite les trois lignes.
- `assemble.html`, `caviarde.html`, `rapide-reflechi.html`, `recherche.html`, `skills.html` et `sous-agents.html` chargent déjà le catalogue. Ajouter les deux dernières lignes.
- Pour le lot A en parallèle, vérifier les lignes présentes dans `fil.html`, `mes-mots.html`, `rapprochement.html`, `reformule.html`, `sans-ia.html` et `ton-metier.html`. Vérifier aussi que chaque tampon figure dans EMILE_JOUABLES avant activation. Le moteur ignore les tampons inconnus.

Dans `prototypes/onboarding/index.html`, ajouter après programme.js et avant app.js la ligne suivante pour utiliser le moteur. Le repli local fonctionne déjà.

```html
<script defer src="../atelier/engine.js"></script>
```

Aucun ajout HTML sur la landing, le positionnement ou le bureau.

## Fichiers modifiés

- `prototypes/atelier/engine.js` reçoit les résultats, conserve la première date, compte chaque réussite et migre une fois les anciens tampons et scores connus. Les clés restent intactes. Pour respecter les ajouts seuls, track traduit les anciens noms avant stockage. Le filtre accepte les champs scalaires courts hors clés privées. flushEvents attend la réussite de sendFn(lot), conserve les ajouts en cours et garde le lot sur exception ou retour false. Aucun envoi branché.
- `prototypes/missions/mission.js` utilise le moteur au début, à la fin et pour ouvrir #outil. Le stockage historique reste disponible sans moteur.
- `prototypes/landing/landing.js` mesure la vue et la première réussite sur quatre. Le champ demo vaut false car la visite ne correspond pas au profil fictif du bureau.
- `prototypes/onboarding/app.js` mesure la première validation du pseudo avec des champs vides.
- `prototypes/positionnement/test.js` mesure le niveau et le résultat du palier visé. La fonction finishPalier détient le résultat. `atelier/paliers.js` ne fait que déterminer les paliers accessibles et reste inchangé.
- `tests/moteur.test.js` reçoit quatre tests en fin de fichier.

## Points à vérifier

Déployer les scripts des missions avec le moteur. Après le marqueur de migration, le moteur ne relit plus les anciens tampons écrits par une page restée en repli. Une mission autonome utilise la progression normale par défaut. Le bureau sans inscription charge son profil de démonstration séparé.

La mission intégrée de compte rendu utilise une validation binaire sur 1. Pour mesurer aussi son ouverture, ajouter dans showReportMission de `prototypes/atelier/app.js` après la déclaration de cr la ligne `engine.recordMissionStart(EMILE_JOUABLES[cr.moduleId].stamp);`. Ce fichier est hors zone. Il émet déjà offre_interet.

## Vérifications

`node --test tests/*.test.js` passe. Les exécutions individuelles donnent 12 tests moteur et 6 tests positionnement. Vérification syntaxique des cinq scripts et simulation Node de la réussite puis de la réouverture de #outil avec et sans moteur. Aucun essai navigateur de bout en bout. Aucun commit.
