# Audit 042 — Expert SEO et GEO

## Partie A · Ce que je voudrais apprendre et découvrir avec Émile

Par ordre de priorité, du point de vue d’un professionnel du référencement.

1. Je veux savoir vérifier les faits d’un texte produit par IA.
2. Je veux savoir faire une recherche sourcée et remonter aux originaux.
3. Je veux savoir rédiger une consigne à partir d’un brief éditorial.
4. Je veux savoir protéger les données avant de transmettre un document.
5. Je veux savoir transformer des notes en synthèse publiable.
6. Je veux savoir comparer deux réponses avec des critères explicites.
7. Je veux savoir réutiliser une procédure de contrôle éditorial.
8. Je veux découvrir comment regrouper des requêtes françaises par intention.
9. Je veux savoir construire un plan de page qui répond immédiatement au lecteur.
10. Je veux savoir structurer une réponse que les moteurs génératifs peuvent citer.
11. Je veux savoir contrôler le balisage d’une page avec l’IA.
12. Je veux savoir mesurer la visibilité dans les résultats classiques et génératifs.

## Partie B · Audit

### 1. Première impression en cinq lignes

Émile possède un positionnement distinctif et une identité visuelle mémorisable.  
Le mini-jeu constitue une excellente démonstration de valeur et un potentiel générateur de liens naturels.  
La promesse commerciale est convaincante, mais le vocabulaire recherché par les internautes reste trop discret.  
Les meilleurs contenus pédagogiques du produit sont actuellement difficiles à découvrir depuis un moteur.  
Le potentiel SEO et GEO est considérable si chaque savoir-faire devient une ressource publique autonome.

**Mon diagnostic pré-bêta**

| Dimension | Note |
|---|---:|
| Différenciation et marque | 9/10 |
| Structure sémantique de l’accueil | 7/10 |
| Accessibilité du catalogue aux moteurs | 3/10 |
| Architecture de référencement | 2/10 |
| Autorité éditoriale visible | 3/10 |
| Potentiel de citation par les IA | 9/10 |
| Préparation SEO/GEO actuelle | 4/10 |

Notes d’expert établies sur le prototype, sans mesures de trafic, de positionnement ou de performance en production.

### 2. Problèmes à régler

Les chemins ci-dessous sont relatifs à `prototypes/`, sauf indication contraire.

| Gravité | Problème | Où | Pourquoi |
|---|---|---|---|
| Bloquant | La racine du dépôt présente encore « Néo » | `/index.html` | Risque de publier une identité concurrente d’Émile. |
| Bloquant | Les 16 parcours ne possèdent aucun lien individuel | `landing/landing.js:186-198` | Impossible de construire un maillage exploratoire depuis l’accueil. |
| Bloquant | Catalogue vide dans le HTML initial | `landing/index.html:171` | `<div id="plan"></div>` dépend entièrement du rendu JavaScript. |
| Majeur | Catalogue et contenus disponibles confondus | Accueil, `atelier/catalogue.js` | 193 missions référencées dans la v4, huit jouables. Risque de promesse excessive. |
| Majeur | Titre peu descriptif | `landing/index.html:10` | « Ton compagnon de pratique » exprime peu l’intention « apprendre à utiliser l’IA au travail ». |
| Majeur | Sous-titre explicatif masqué sur téléphone | `landing/landing.css:151` | La capture mobile perd la précision sur les situations professionnelles. |
| Majeur | Résultat pédagogique conditionné par l’interaction | `landing/landing.js` | Le meilleur exemple avant/après est difficilement récupérable sans jouer. |
| Majeur | Absence de canonique, sitemap et politique robots explicite | Dépôt | Préparation insuffisante à la séparation entre site public et application. |
| Majeur | Absence de données structurées | Accueil | L’identité de l’organisation et la nature de l’application restent implicites. |
| Majeur | Vérification éditoriale invisible | `verification-faits-2026-12.md`, accueil | Un travail de vérification existe, mais le visiteur ne peut pas l’évaluer. |
| Majeur | Test de niveau sans page publique explicative dédiée | `positionnement/index.html` | Une intention de recherche très pertinente reste inexploitée. |
| Majeur | Deux référentiels coexistent | `catalogue.js`, `programme.js` | Les huit parcours v3 et les seize parcours v4 peuvent produire des informations contradictoires. |
| Mineur | Open Graph incomplet | `landing/index.html:7-9` | Absence d’image et d’URL de prévisualisation. |
| Mineur | Barre fixe superposée au champ | Capture `landing-fin-jeu-m` | La lecture de la consigne terminée devient difficile. |
| Mineur | Pied de page presque vide | Accueil ordinateur | Peu de possibilités de découverte et de navigation éditoriale. |

JavaScript reste compatible avec Google. Le problème concret est la dépendance au rendu, aggravée ici par l’absence de liens vers de véritables pages.

### 3. Améliorations et changements proposés

#### A. Optimisations prioritaires

| Proposition précise | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Publier Émile à la racine et retirer les anciennes identités du déploiement public. | Fort | S | `/index.html` |
| Adopter le titre « Apprendre à utiliser l’IA au travail en 5 min \| Émile ». | Fort | S | `landing/index.html` |
| Conserver le H1 validé et ajouter « Apprends à utiliser l’intelligence artificielle au travail avec des exercices pratiques. » | Fort | S | Accueil |
| Afficher cette phrase sur mobile, en deux lignes si possible. | Fort | S | `landing.css` |
| Générer le catalogue en HTML statique depuis la v4. | Fort | M | `catalogue.js`, génération HTML |
| Transformer chaque parcours publié en véritable `<a href>`. | Fort | M | `landing.js` |
| Distinguer « Disponible » et « À venir ». Alimenter les compteurs depuis une source unique. | Fort | S | `catalogue.js` |
| Présenter un exemple corrigé accessible sans interaction dans un `<details>`. | Fort | S | `landing/index.html` |
| Ajouter canonique absolue, `og:image`, `og:url`, `og:locale="fr_FR"`. | Moyen | S | Toutes les pages publiques |
| Créer `robots.txt` et un sitemap limité aux URL publiques canoniques. | Fort | S | Racine |
| Appliquer `noindex` aux écrans personnels, résultats et maquettes accessibles publiquement. | Fort | S | Atelier, onboarding, positionnement |
| Ajouter `Organization`, `WebSite` et `WebApplication` en JSON-LD avec propriétés vérifiables. | Moyen | S | Accueil |
| Ajouter `BreadcrumbList` aux pages profondes et `Article` aux véritables guides. | Moyen | M | Futurs modèles |
| Prévoir une image attractive du mini-jeu pour les partages. | Moyen | S | Accueil |
| Mesurer LCP, INP et CLS sur téléphone réel avant lancement. | Fort | M | CSS, scripts, polices |
| Corriger la superposition de `.live-bar` en fin de jeu. | Moyen | S | `landing.css` |

**Méta-description proposée**

> Apprends à utiliser l’IA au travail en 5 minutes par jour. Entraîne-toi à rédiger, vérifier et protéger tes données. Essaie gratuitement sans compte.

La dernière phrase concerne le premier exercice.

#### B. Architecture éditoriale recommandée

Je créerais une bibliothèque publique adossée au produit.

| URL proposée | Intention française ciblée |
|---|---|
| `/` | Apprendre à utiliser l’IA au travail |
| `/parcours/` | Formation IA pratique pour débutants |
| `/parcours/ecrire-et-repondre/` | Utiliser l’IA pour rédiger ses mails |
| `/exercices/compte-rendu-ia/` | Faire un compte rendu avec l’IA |
| `/exercices/verifier-sources-ia/` | Vérifier les informations de ChatGPT |
| `/modeles/prompt-mail-professionnel/` | Exemple de prompt pour mail professionnel |
| `/test-niveau-ia/` | Test de compétences IA gratuit |
| `/guides/ia-et-donnees-confidentielles/` | Quelles données donner à une IA |
| `/methode/` | Comment fonctionne Émile |
| `/entreprises/` | Formation IA pour les salariés |
| `/ecoles/` | Apprendre l’IA en classe |

Ces requêtes constituent des hypothèses éditoriales à valider. Aucun volume de recherche n’est supposé.

| Proposition | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Publier huit fiches correspondant aux missions effectivement jouables. | Fort | M | `missions/*.html`, `atelier/mission-cr.js` |
| Relier chaque fiche à son parcours, son modèle et deux exercices complémentaires. | Fort | M | Futurs modèles |
| Créer une page publique expliquant les neuf défis, les quinze paliers et les limites du diagnostic. | Fort | M | `/test-niveau-ia/` |
| Ouvrir une sélection de modèles du Carnet, avec personnalisation et sauvegarde après inscription. | Fort | M | `atelier/carnet.js` |
| Générer des pages uniquement lorsqu’elles apportent une réponse originale complète. | Fort | M | Générateur du catalogue |
| Réserver les pages écoles et entreprises à une offre suffisamment définie. | Moyen | S | Futures pages |

**Je déconseille de publier immédiatement 193 pages.** Huit ressources remarquables constituent un meilleur lancement éditorial que 193 descriptions de missions futures.

#### C. Devenir une source que les IA peuvent citer

Chaque fiche publique devrait contenir une question explicite, une réponse courte, un exemple, une erreur fréquente, une méthode reproductible et des références.

Exemple issu de la mission compte rendu :

> **Comment éviter qu’une IA invente des décisions dans un compte rendu ?**
>
> Fournis les notes originales et demande à l’IA de distinguer les décisions prises, les actions attribuées et les points à confirmer. Vérifie ensuite chaque date, montant et engagement dans les notes. Toute information absente doit rester signalée comme incertaine.

| Proposition | Impact | Effort | Fichier concerné |
|---|---|---|---|
| Publier la méthode de vérification, la date de révision et les sources officielles de chaque fiche. | Fort | M | Guides, documentation interne |
| Distinguer explicitement exercices fictifs et faits documentés. | Fort | S | `missions/recherche.html` |
| Créer une page « Qui est Émile ? » présentant mission, méthode et responsabilité éditoriale. | Fort | S | `/a-propos/` |
| Vérifier l’accès des robots de recherche Google, OpenAI et Perplexity au contenu public. | Fort | S | Serveur, robots.txt |
| Suivre les requêtes, inscriptions organiques et citations sur vingt questions françaises stables. | Fort | M | Search Console, tableau de suivi |
| Publier ultérieurement un observatoire anonymisé des erreurs courantes, avec méthode et limites statistiques. | Fort | L | `/observatoire/` |

L’observatoire serait le pari le plus différenciant. Émile pourrait produire des connaissances originales sur l’apprentissage de l’IA.

Aucun balisage ne garantit une citation. Google recommande de privilégier les fondamentaux SEO et les contenus utiles pour ses expériences génératives. [Documentation Google](https://developers.google.com/search/docs/appearance/ai-features) · [Robots OpenAI](https://platform.openai.com/docs/bots) · [Robots Perplexity](https://docs.perplexity.ai/guides/bots).

### 4. Couverture de mes attentes

Évaluation du catalogue v4 et des missions disponibles. Une mission programmée ne vaut pas une expérience jouable validée.

| Nº | Attente | Couverture | Module identifié |
|---|---|---|---|
| 1 | Vérification factuelle | Couverte | `m-devin`, `m-source` |
| 2 | Recherche sourcée | Couverte | `m-recherche` |
| 3 | Brief éditorial | Partiellement | `m-assemble`, `m-ligne-edito` |
| 4 | Confidentialité | Couverte | `m-collable` |
| 5 | Synthèse publiable | Couverte | `m-chasse`, `m-synthese` |
| 6 | Comparaison de réponses | Partiellement | `m-deux-ia`, `m-banc` |
| 7 | Procédure éditoriale | Partiellement | `m-skills` |
| 8 | Regroupement de requêtes SEO | Non couverte | `m-faq` est voisin |
| 9 | Plan de page | Partiellement | `m-page-web` |
| 10 | Contenu citable par les IA | Non couverte | Aucun module dédié |
| 11 | Audit du balisage | Non couverte | Aucun module dédié |
| 12 | Mesure SEO/GEO | Non couverte | Aucun module dédié |

**Bilan : 4 couvertes, 4 partiellement couvertes, 4 absentes.**

Le tronc commun répond bien aux besoins professionnels. Une spécialisation « Marketing, référencement et visibilité IA » pourrait compléter ultérieurement le parcours Contenus et visuels.

### 5. Les trois décisions sur lesquelles je ne céderais pas

1. **Une URL publique par savoir-faire réellement enseigné.** Chaque fiche doit rester utile sans inscription, avec une navigation HTML fonctionnelle.
2. **Une autorité éditoriale démontrable.** Sources originales, vérifications datées, exemples fictifs identifiés et corrections transparentes.
3. **Une identité et un catalogue cohérents.** Émile partout, une seule source de vérité, une distinction claire entre programme prévu et contenu disponible.

**Compromis acceptables**

- Conserver intégralement l’accroche commerciale validée.
- Commencer avec huit fiches publiques.
- Reporter les pages spécialisées B2B et les données structurées avancées.
- Maintenir le test complet, la progression et les fonctionnalités personnelles derrière l’inscription.

**Verdict :** le principal actif SEO d’Émile existe déjà dans ses missions. La priorité consiste à rendre leur valeur pédagogique découvrable, vérifiable et partageable, tout en conservant le plaisir de jouer.