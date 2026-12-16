# Plan technique · Comptes et progression en ligne

État au 16/12/2026. Ce plan reprend les choix déjà actés : **Supabase hébergé dans l'UE + Brevo** (`livrables.md`), **lien magique par e-mail** et **RGPD minimal** (`plan-beta.md` §4). Il dit comment passer du prototype, où tout reste dans le navigateur, à une bêta où la progression suit la personne d'un appareil à l'autre.

## 1 · Ce que le prototype stocke aujourd'hui (inventaire)

| Clé du navigateur | Contenu | Devenir |
|---|---|---|
| `emile.progression.v1` (localStorage) | `done` (missions faites), `toolbox` (outils du Carnet), `stampedAt` (dates des tampons), `reviews` (révisions J+2/7/21), `reuse` (réemploi déclaré), `days` (jours d'activité) | → table `progression` (une ligne par personne, JSON) |
| `emile.progression.demo.v1` | La même chose, pour le profil démo | Reste local : la démo n'a pas de compte |
| `emile.missions.<id>` et `:at` | Score et date de chaque mission autonome (`missions/*.html`) | → fusionné dans `progression.scores` |
| `emile.missions.skills.best`, `…sous-agents.best` | Ancien meilleur score (compatibilité) | Lu une fois pour migrer, puis abandonné |
| `emile.onboarding.placement` (local + session) | Niveau et modules du questionnaire d'accueil | → `profil.placement` |
| `emile.landing.inscription` (session, effacée dès la lecture) | Prénom et e-mail saisis dans la carte du mini-jeu, transmis à l'onboarding | ⚠️ Données personnelles : à remplacer par l'envoi direct du lien magique (Brevo) avant la bêta |
| `emile.onboarding.accounts` | **Faux comptes du prototype (e-mails saisis)** | ⚠️ **À supprimer avant la bêta** : aucune adresse ne doit rester dans le navigateur |
| `emile.cr.pen` (session) | La démo du stylo rouge a été vue | Reste local, c'est un confort |

Constat : la progression est éparpillée en 4 familles de clés. La première étape est donc de **tout faire passer par le moteur** (`engine.js`), qui devient le seul à lire et écrire.

## 2 · Architecture cible (la plus simple qui tienne)

```
Navigateur (site statique)          Supabase (UE)                 Brevo (UE)
  engine.js ── EmileStore ──────►  Auth : lien magique ─────────► e-mail du lien
     │  local d'abord               Postgres + RLS                 e-mail J+2
     └─ file d'événements ───────►  tables profil, progression,
                                    evenements
```

- **Le site reste statique**, sans serveur à maintenir. Supabase fournit l'authentification, la base et les règles d'accès (RLS).
- **Local d'abord.** Le moteur écrit toujours dans le navigateur, puis synchronise quand une session existe. Si le réseau tombe, rien ne se perd et la mission continue.
- **Une adresse e-mail par personne, et rien d'autre** : ni nom, ni téléphone, ni entreprise. Le niveau et la progression ne sont pas des données sensibles.

## 3 · Modèle de données

```sql
-- Une ligne par personne (id = auth.users.id)
create table profil (
  id uuid primary key references auth.users on delete cascade,
  cree_le timestamptz default now(),
  pseudo text not null,        -- visible des amis (Communauté), unique sans tenir compte de la casse
  placement jsonb,            -- résultat du test de niveau : { source, palier, theta, se, domaines, modules, reponses }
  consent_nouveautes boolean default false,
  consent_entretien boolean default false
);
create unique index profil_pseudo_unique on profil (lower(pseudo));
-- Le contrôle « pseudo libre ? » passe par une fonction RPC qui renvoie seulement vrai/faux,
-- pour ne pas exposer la liste des pseudos. Liste réservée : emile, admin, support, moderateur…

create table progression (
  id uuid primary key references auth.users on delete cascade,
  donnees jsonb not null,     -- même forme que saved dans engine.js + scores
  version int not null default 1,
  maj_le timestamptz default now()
);

create table evenements (
  id bigint generated always as identity primary key,
  personne uuid references auth.users on delete cascade,
  nom text not null,          -- landing_view, mission_complete… (plan-beta §3)
  champs jsonb,
  le timestamptz default now()
);

-- Chacun ne voit et n'écrit que ses lignes
alter table profil enable row level security;
alter table progression enable row level security;
alter table evenements enable row level security;
create policy soi_profil on profil for all using (auth.uid() = id) with check (auth.uid() = id);
create policy soi_prog on progression for all using (auth.uid() = id) with check (auth.uid() = id);
create policy soi_evt_ecrire on evenements for insert with check (auth.uid() = personne);
```

**Supprimer mon compte** supprime l'utilisateur dans Auth, et les 3 tables suivent par `on delete cascade`. Pour cela, une fonction serveur Supabase (*Edge Function*) appelée avec le jeton de la personne.

## 4 · Fusion des progressions (local et compte)

Cas : la personne a joué sans compte, puis se connecte sur un appareil où un compte existe déjà.
- `done`, `toolbox`, `days` : **union**.
- `stampedAt`, `scores` : **le meilleur score**, et la première date de tampon.
- `reviews`, `reuse` : **le plus récent** gagne, champ par champ.

C'est une fonction pure dans `engine.js` (`merge(local, distant)`), testable sans réseau.

## 5 · Étapes, dans l'ordre

| # | Étape | Qui | Dépend de |
|---|---|---|---|
| 1 | Regrouper toutes les clés dans le moteur, derrière une interface `EmileStore` (`load`, `save`), avec une seule implémentation locale pour l'instant | Claude | rien, faisable maintenant |
| 2 | Ajouter `merge()` et ses tests | Claude | 1 |
| 3 | File d'événements locale (`track(nom, champs)`) branchée sur les moments du plan bêta. Elle n'envoie rien tant qu'il n'y a pas de back-end | Claude | 1 |
| 4 | Retirer `emile.onboarding.accounts` et brancher l'onboarding sur le futur lien magique | Claude + ChatGPT (écran) | 1 |
| 5 | **Créer les comptes Supabase (UE) et Brevo, signer les DPA** | **Fondateur** | — |
| 6 | Créer les tables et la RLS (script ci-dessus), le lien magique, l'expéditeur Brevo | Claude | 5 |
| 7 | Implémentation `EmileStore` distante et synchronisation | Claude | 2, 6 |
| 8 | Bouton « Supprimer mon compte », page de confidentialité | Claude + ChatGPT | 6 |
| 9 | E-mail J+2 « As-tu resservi ta consigne ? » (Brevo, déclenché par une tâche planifiée Supabase) | Claude | 6 |

Les étapes 1 à 4 avancent **sans compte externe**. L'étape 5 est la seule qui demande le fondateur : c'est son nom sur les contrats, et aucune clé ne doit transiter par le dépôt.

## 6 · Sécurité et secrets

- **Dans le site**, seule la clé publique Supabase (`anon`) est présente. Elle ne donne accès qu'à ce que la RLS autorise.
- **La clé de service** Supabase et la clé Brevo ne quittent jamais les fonctions serveur. Elles ne vont **jamais dans le dépôt**.
- On n'envoie aucun contenu saisi dans les missions : seulement des identifiants de mission, des scores et des dates.
