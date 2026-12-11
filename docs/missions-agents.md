# Contenu des missions « Skills » et « Sous-agents » (bêta, v1)

**Statut** : contenu rédigé par Claude. La mise en forme et les moteurs de jeu viendront ensuite.
**À vérifier** : les noms d'interface sont donnés à titre indicatif, le support varie selon l'outil et l'offre.

---

## Mission « Skills : la fiche procédure » (P6, niveau 2)

**Promesse.** En 5 minutes, tu écris une fiche procédure que ton IA appliquera toute seule, à chaque fois.

**Pour qui, quand.** Pour toute tâche que tu refais souvent avec l'IA (rapport hebdo, compte rendu, réponse type) et pour laquelle tu en as assez de tout réexpliquer.

**Tu emportes.**
1. La règle « nom + description = déclencheur ».
2. Ton `SKILL.md`, prêt à installer.

**Aperçu avant / après.** On envoie la même demande, « Fais le rapport hebdo » :
- **sans skill**, le format change à chaque fois et la charte est oubliée ;
- **avec skill**, on obtient toujours les 4 mêmes sections, les chiffres contrôlés et le ton maison.

### 1. L'enjeu (0:00)
« Chaque lundi, tu demandes le rapport hebdo à l'IA. Chaque lundi, tu réexpliques le format. Ta collègue, elle, a écrit la procédure une seule fois. Son IA l'applique sans qu'on lui redise. »

### 2. Le jeu (0:30), en 3 manches
**Manche 1, Où ranger cette consigne ?** On trie 8 consignes dans 4 cases.

| Consigne | Bonne case |
|---|---|
| « Je suis chargé de communication dans une PME. » | Instructions perso (vaut pour tout) |
| « Tutoie-moi, sois concis. » | Instructions perso |
| « Voici les 12 documents du dossier Brunet. » | Projet (vaut pour un dossier) |
| « Pour ce client, le ton est formel. » | Projet |
| « Rapport hebdo : 4 sections, chiffres vérifiés, charte jointe. » | Skill (procédure réutilisable, déclenchée au besoin) |
| « Pour un devis : grille tarifaire jointe, calcul TVA, mentions légales. » | Skill |
| « Résume ce mail en 3 lignes. » | Demande ponctuelle |
| « Traduis ce paragraphe en anglais. » | Demande ponctuelle |

*Retour* : « Une skill, c'est une **procédure** qu'on garde de côté. L'IA ne l'ouvre que quand la tâche correspond. »

**Manche 2, La description qui déclenche.** L'IA ne lit d'abord que le nom et la description de chaque skill. Elle n'ouvre le reste que si ça correspond. Quelle description fera charger la skill au bon moment ?
- A. « Skill rapport. » (trop vague : elle se déclenche mal ou jamais)
- B. « Rédige le rapport hebdomadaire d'activité de l'équipe marketing (4 sections, chiffres vérifiés). À utiliser quand on demande le rapport hebdo, le point de la semaine ou le reporting du lundi. » ✔
- C. « Utilise toujours cette skill. » (elle se déclencherait partout)

On rejoue ensuite 5 demandes et l'écran montre si la skill B se déclenche :
- « fais le point de la semaine » : oui ;
- « reporting du lundi » : oui ;
- « résume ce mail » : non ;
- « prépare le rapport hebdo » : oui ;
- « rapport annuel » : non, et c'est voulu.

**Manche 3, Répare la fiche.** Un `SKILL.md` est montré, et il lui manque un élément. Lequel ?
- l'exemple de sortie ✔ (sans exemple, le format dérive) ;
- le nom de l'auteur ;
- la date de création.

### 3. La règle (2:30)
« Une skill, c'est une fiche procédure, avec ses fichiers, que l'IA ouvre toute seule quand la description correspond à ta demande. Tu l'écris une fois, elle sert à toute l'équipe. »

Elle contient trois choses :
1. une description précise, qui sert de déclencheur ;
2. les étapes ;
3. un exemple de sortie et, si besoin, des fichiers (charte, modèle, grille).

### 4. À toi (3:15)
Gabarit à remplir pour l'une de tes tâches récurrentes :
```
---
name: rapport-hebdo
description: Rédige le rapport hebdomadaire de [équipe] (4 sections). À utiliser quand on demande [3 formulations que tu emploies vraiment].
---
# Rapport hebdo
## Étapes
1. Demande les chiffres de la semaine s'ils ne sont pas fournis. Ne les invente jamais.
2. Rédige les 4 sections : Faits marquants · Chiffres · Blocages · Semaine prochaine.
3. Vérifie chaque chiffre contre la source fournie ; écris « à confirmer » sinon.
## Exemple de sortie
[colle un rapport réussi]
```
Le coach (optionnel, un appel) teste ta description sur 3 demandes et te dit si elle se déclenche.

### 5. Emporter et essayer (4:30)
- **Emporter** : ton `SKILL.md` et la règle du déclencheur.
- **Essayer**, selon ton outil :
  - dans les outils qui gèrent les skills, installer le fichier ;
  - sinon, le coller dans les instructions d'un projet ou d'un assistant personnalisé.
- **Rappel à J+2** : « Ta skill s'est-elle déclenchée quand il fallait ? »

**Notions mesurées** : X (créer ses outils), D (bien demander).

---

## Mission « Sous-agents : ton équipe » (P6, niveau 3)

**Promesse.** En 5 minutes, tu apprends à confier une grosse tâche à une équipe d'IA, et à en garder le contrôle.

**Pour qui, quand.** Pour les tâches longues : comparer beaucoup de documents, explorer plusieurs pistes, vérifier sous plusieurs angles. C'est le cas dans les outils d'agents (agents de bureau, agents de code).

**Tu emportes.**
1. La checklist « quand déléguer ».
2. Le gabarit de brief de sous-agent.

**Aperçu.** L'écran est coupé en deux, avec la même tâche : « Compare ces 12 devis fournisseurs. »
- À gauche, l'agent seul : sa mémoire de travail se remplit, et au 9e devis il attribue les prix du fournisseur B au fournisseur F.
- À droite, 4 sous-agents lisent chacun 3 devis et rendent une fiche de 5 lignes. Le chef compare les 4 fiches.

### 1. L'enjeu (0:00)
« Plus on donne à lire à une IA d'un coup, plus elle mélange. Un sous-agent, c'est une IA neuve à qui l'agent principal confie un morceau. Elle travaille de son côté et ne rend que l'essentiel. »

### 2. Le jeu (0:30), en 3 manches
**Manche 1, Je délègue ou je garde ?** On glisse 6 tâches de la mission « choisir un fournisseur ».
- **Je délègue** :
  - lire les devis 1 à 3 et en sortir prix, délai et garanties ;
  - idem pour les devis 4 à 6 ;
  - vérifier les mentions légales des 12 devis ;
  - chercher les avis publics sur les 3 finalistes.
- **Je garde** :
  - fixer les critères de choix (c'est toi qui décides) ;
  - comparer les fiches et recommander (l'agent principal a besoin de tout voir).

*Retour* : « On délègue ce qui est **indépendant et lourd à lire**. On garde ce qui demande **la vue d'ensemble ou une décision**. »

**Manche 2, En parallèle ou à la suite ?** Pour 4 paires de tâches : peuvent-elles tourner en même temps ?
- lire devis 1–3 / lire devis 4–6 : oui ;
- extraire les prix / comparer les prix : non, la 2ᵉ a besoin de la 1ʳᵉ ;
- vérifier les mentions légales / chercher les avis : oui ;
- choisir les finalistes / chercher les avis sur les finalistes : non.

**Manche 3, Le bon brief.** Trois briefs sont proposés pour le sous-agent n° 2.
- A. « Fais pareil pour les devis 4 à 6. » ✗ Le sous-agent n'a pas vu la conversation : « pareil » ne veut rien dire pour lui.
- B. « Analyse les devis. » ✗ Lesquels ? Pour quoi faire ? Pour rendre quoi ?
- C. ✔ « Tu reçois les devis 4, 5 et 6 (PDF joints). Pour chacun, rends une fiche de 5 lignes : fournisseur, prix TTC, délai, garantie, point d'attention. Ne compare pas les devis entre eux. Si une info manque, écris "non précisé". »

On demande « Tu es sûr ? » avant la correction.

### 3. La règle (2:30)
« Un sous-agent, c'est un stagiaire brillant mais neuf, dans une pièce fermée : il ne sait que ce que tu écris dans son brief. Donne-lui tout le contexte, un livrable précis et un format de retour court. Il te rend un résumé, pas son brouillon. Et c'est toi, ou l'agent principal, qui compares et décides. »

### 4. À toi (3:15)
Gabarit de brief :
```
Contexte : [ce que le sous-agent doit savoir, en 2 lignes — il n'a rien vu d'autre]
Ta tâche : [une seule, délimitée]
Entrées : [fichiers / pages / données précises]
Livrable : [format exact, longueur]
Interdits : [ce qu'il ne doit pas faire — ex. ne pas conclure, ne pas modifier les fichiers]
Si une info manque : [écris « non précisé » / pose la question]
```
Checklist « quand déléguer » :
1. La tâche se découpe en morceaux **indépendants**.
2. Chaque morceau demande de **lire beaucoup** pour rendre **peu**.
3. Plusieurs **angles** sont utiles : un sous-agent par angle.
4. Tu peux **vérifier** le résultat.

Si une seule case est cochée, fais-le dans une conversation normale.

### 5. Emporter et essayer (4:30)
- **Emporter** : le gabarit de brief et la checklist.
- **Essayer** :
  - dans un outil d'agent qui le permet (agent de bureau ou agent de code), demander : « Utilise des sous-agents en parallèle pour [tâche], un par [morceau], avec ce brief : … » ;
  - dans un chat classique, simuler en ouvrant une conversation par morceau avec le même brief, puis coller les fiches dans une dernière conversation qui compare.

**Notions mesurées** : X (créer ses outils, déléguer), D (découper).
