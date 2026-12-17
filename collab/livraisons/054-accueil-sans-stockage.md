# 054 · Accueil sans stockage de l’e-mail

## Fichiers modifiés

- `prototypes/landing/landing.js` conserve le formulaire après le mini-jeu, valide et vide le champ avant la redirection. L’envoi Supabase reste à brancher au commentaire TODO.
- `prototypes/landing/landing.css` supprime la grille à deux colonnes et les styles du lien Google et Apple.
- `prototypes/onboarding/app.js` ouvre la vérification sur `#verifier` et retire la compatibilité avec `emile.landing.inscription`. L’entrée `#inscription` et l’événement `inscription_terminee` restent inchangés.

## Accueil après réussite du mini-jeu

| Sélecteur Playwright | Texte exact ou contrôle |
| --- | --- |
| `.signup-title` | Astuce 2 : repère en 30 s ce que l’IA a inventé |
| `.signup-sub` | Crée ton compte gratuit pour la débloquer, puis découvre ton niveau. |
| `.signup input[name="email"]` | Ton e-mail |
| `.signup-error` | Cette adresse semble incomplète. Vérifie le @ et la fin (.fr, .com…). |
| `.signup button[type="submit"]` | Recevoir mon lien |
| `.signup .cta-note` | Gratuit, sans carte bancaire. Ton e-mail sert à te connecter et à retrouver ta progression. Pas de pub, pas de newsletter. Que deviennent mes données ? |

Compter un seul champ dans `.signup`. Vérifier l’absence de `.alt-signup`. Sur erreur, attendre `aria-invalid="true"` et le focus sur le champ. Pour isoler la soumission des événements de visite et de fin du jeu, relever les appels à `Storage.prototype.setItem` après apparition du formulaire. Aucun appel attendu à la validation. L’URL cible est exactement `../onboarding/index.html#verifier`, sans paramètre.

## Vérification directe

| Sélecteur Playwright | Texte exact ou contrôle |
| --- | --- |
| `#screen h1` | Vérifie ta boîte |
| `#screen .lede` | Ouvre le lien envoyé à l'adresse que tu as indiquée. Tu peux aussi saisir le code à 6 chiffres ici. |
| `#screen .demo` | Prototype : aucun e-mail n'est envoyé |
| `#screen .demo + p` | Pour essayer, choisis six chiffres au hasard. |
| `#screen legend` | Code à 6 chiffres |
| `#digits input` | Six champs de « Chiffre 1 » à « Chiffre 6 » |
| `#screen .primary` | Vérifier le code |
| `#resend` | Renvoyer le code dans 30 s |
| `#resend` après le décompte | Renvoyer le code |
| `#screen [role="status"]` après renvoi | Renvoi simulé. Tape un nouveau code à 6 chiffres. |
| `#change-email` | Changer d’adresse |

Après validation des six chiffres, attendre « Choisis ton pseudo » dans `#screen h1`.

## Contrôles effectués

Syntaxe JavaScript et `git diff --check` validés. Tests Node avec DOM simulé réussis pour le rejet d’une adresse incomplète, la soumission sans écriture, la redirection, les six champs, le gestionnaire de renvoi et le passage au pseudo. Playwright reste à exécuter en navigateur. Le bac à sable a bloqué Chromium et la demande d’autorisation a échoué.
