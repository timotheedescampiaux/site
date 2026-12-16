# Base de la bêta Émile

Créer deux projets Supabase dédiés en région UE (Paris), recette puis production. La région se choisit à la création du projet. Activer la double authentification. Ne jamais copier de clé dans un fichier, un ticket ou le chat.

## Appliquer en recette

Choisir une seule méthode sur une base neuve. Le script crée les tables une seule fois et utilise les rôles et le schéma Auth fournis par Supabase.

- **Éditeur SQL** — Vérifier le nom du projet dans le tableau de bord, ouvrir SQL Editor, coller tout le contenu de [la migration](migrations/20261217000000_schema_beta.sql), puis exécuter une fois.
- **CLI** — À la racine du dépôt, avec la CLI Supabase installée, initialiser la configuration locale avec `supabase init` si elle manque. Exécuter `supabase login`, puis `supabase link` et choisir la recette. Contrôler la cible et les migrations avec `supabase db push --dry-run`, puis lancer `supabase db push`. Utiliser uniquement les invites interactives pour les accès. Les fichiers de configuration locale générés ne font pas partie de cette livraison.

Une migration collée dans l’éditeur ne crée pas l’historique de la CLI. Ne pas la rejouer avec la seconde méthode.

## Vérifier avant production

Dans la recette, lancer [le test pgTAP](tests/rls.test.sql) en entier dans SQL Editor. Activer pgTAP dans le schéma `extensions` si nécessaire. Vérifier que chaque contrôle produit `ok`, sans `not ok`. Les deux utilisateurs de test sont annulés par `rollback`. Avec Docker et une instance Supabase locale neuve, utiliser `supabase start` puis `supabase test db`. Après validation, appliquer uniquement la migration au projet de production en revérifiant la cible.

## Contrat de stockage

- L’identifiant est celui de Supabase Auth. Le pseudo accepte 3 à 20 caractères ASCII, lettres, chiffres ou souligné. Les noms réservés de l’accueil sont indisponibles. La progression est l’objet JSON de `emile.progression.v1`. Les plafonds de 200 et 2 Kio portent sur la représentation JSON en octets UTF-8. La date de mise à jour est automatique.
- Envoyer uniquement `nom` et `champs` pour les événements. La base attribue l’identité de la session et l’heure. Un visiteur sans session produit un événement sans identifiant. Les champs sont des indicateurs booléens, des nombres ou l’un des huit modules autorisés dans `champs_valides`. Ajouter les futurs modules en migration avant leur mise en ligne. Ne transmettre aucun texte saisi. Dans les erreurs, utiliser un message technique prédéfini et un chemin sans paramètres.
- Les clients ne peuvent pas consulter les journaux. L’export personnel rend le profil, la progression et les événements liés au compte. La suppression via `supprimer_mon_compte()` efface ces lignes et le compte Auth. La suppression dans Brevo reste à intégrer séparément. La vue statistique sans identifiant est réservée au service.
- La purge est inactive par défaut. Elle supprime les événements de plus de 13 mois puis les comptes dont la création, la dernière connexion, la création du profil et la dernière progression remontent à plus de 24 mois, sans événement encore conservé. Les erreurs sans identifiant ne sont pas visées. Valider cette définition et sauvegarder la base avant toute activation. Pour programmer la purge, activer pg_cron et exécuter la dernière instruction commentée de la migration sans le préfixe de commentaire.
