# Brief 046 · 24 nouvelles questions de révision + pages légales complètes (ChatGPT)

Pas de données personnelles, clés ni secrets. **Zone autorisée** : `prototypes/atelier/programme.js` (objet `EMILE_REVISIONS` seulement), `prototypes/landing/donnees.html`, `prototypes/landing/mentions-legales.html`. Rien d'autre.

## 1. Révisions J7 et J21 (manque n° 6 du plan)
Le moteur sait déjà poser des variantes : à l'étape 2 (J7) il pose `variantes[0]`, à l'étape 3 (J21) `variantes[1]`. Format, à ajouter dans chaque entrée existante de `EMILE_REVISIONS` :
`variantes: [ { question, choices: [3 choix], answer: index, explain }, { … } ]`
- 8 missions × 2 = 16 questions, plus **8 de réserve** : ajoute une 3e variante dans un champ séparé `reserve: [ {…} ]` (non utilisée, pour remplacer une question ratée par trop de testeurs). Total 24.
- Chaque variante teste **le même geste dans une situation nouvelle** (autre métier, autre document) : pas la même question reformulée. J21 un peu plus exigeante (transfert plus lointain).
- Lis les missions (`prototypes/missions/*.html`, `cr-fiable` dans `atelier/`) et la question de base pour rester fidèle au geste.
- Style : tutoiement, phrases courtes, pas de jargon, pas de piège sur la forme ; la bonne réponse n'est pas toujours la plus longue ni toujours au même index (varie 0/1/2) ; `explain` en 1-2 phrases dit pourquoi.
- **Aucun fait daté** (prix, version d'outil, loi avec date) : ces questions vivent longtemps.
- `node --test tests/*.test.js` doit passer (un test vérifie la forme des variantes).

## 2. Pages légales (manque n° 4)
Compléter `donnees.html` (brouillon) avec, en français simple :
- responsable : particulier (bêta gratuite), contact `[adresse de contact dédiée]` ;
- âge : **18 ans et plus** pendant la bêta ;
- sous-traitants : Supabase (base, région Paris ; **société américaine : transfert possible hors UE encadré par les clauses contractuelles types**), Brevo (e-mails, France), OVHcloud (hébergement, France), Tally (questionnaires des testeurs, si utilisé) ;
- base légale par traitement (exécution du service, intérêt légitime pour les statistiques anonymes, consentement pour les entretiens enregistrés) ;
- mesure d'audience : événements sans texte saisi, sans cookie de pistage, sans pixel publicitaire ;
- durées : événements 13 mois, comptes inactifs supprimés après 24 mois, enregistrements d'entretien 3 mois au plus ;
- droits (accès, export, suppression depuis l'appli, rectification, opposition), réclamation CNIL ;
- rien de ce que tu tapes dans un exercice n'est envoyé (les exercices n'appellent aucune IA).
`mentions-legales.html` : éditeur particulier (nom en `[placeholder]`, pas d'adresse personnelle publiée : la loi permet de ne donner que l'hébergeur et un contact pour un non-professionnel), hébergeur OVHcloud (SAS, 2 rue Kellermann, 59100 Roubaix ; téléphone en `[à vérifier]`), propriété intellectuelle, polices sous licence OFL.
Garde la mise en page actuelle de ces pages.

## Livraison
`collab/livraisons/046-…md` : liste des 24 questions en clair (mission, étape, question, bonne réponse) pour relecture par Claude.
