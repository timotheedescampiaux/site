# 053 · E-mail seul et signalement

## Périmètre

- `prototypes/onboarding/index.html`, `app.js` et `styles.css` portent le parcours e-mail, vérification, pseudo et prénom facultatif. Le bureau propose ensuite le test de positionnement existant. Le moteur est chargé après programme.js.
- `prototypes/atelier/signaler.js` et `signaler.css` sont nouveaux. Claude peut les intégrer indépendamment de l’onboarding.
- Aucun envoi, lien réel, compte ni authentification. Le lien magique est expliqué à l’écran. Six chiffres quelconques permettent de continuer. Les deux entrées suivent le même parcours. Seuls les pseudos réservés sont indisponibles en attendant la RPC.
- L’onboarding supprime l’ancien registre local et consomme puis efface le transfert de la landing. Le prénom ne sert qu’à la salutation sur la page. Le placement contient le pseudo, le niveau, les modules et la source.

**Point bloquant pour le critère 4 sur le parcours complet** — La landing hors zone écrit encore le prénom et l’adresse dans `emile.landing.inscription` et affiche Google et Apple. Retirer ces champs et fournisseurs de la landing et diriger le bouton vers `../onboarding/index.html#inscription`, sans transfert. On pourra alors supprimer la lecture de compatibilité.

## Intégration par Claude

Dans le head des pages sœurs de l’atelier, ajouter les lignes suivantes. Depuis l’atelier, utiliser simplement `signaler.css` et `signaler.js`.

```html
<link rel="stylesheet" href="../atelier/signaler.css">
<script defer src="../atelier/signaler.js"></script>
```

Dans le script de page exécuté après le chargement du composant, appeler une fois `window.EmileSignaler.monter();`. Le montage est idempotent. Le bouton reste dans le flux sur petit écran. Le panneau natif gère Échap. Le tableau local `emile.signalements.v1` contient type, message, page sans paramètres ni fragment et version issue de `<meta name="version" content="…">` ou, par défaut, `prototype-053`. Le message libre est enregistré tel que saisi après suppression des espaces aux extrémités. L’avertissement ne filtre pas les données personnelles.

## Adaptations Playwright à prévoir dans tests/e2e

- Dans `accueil.spec.js` et `niveau.spec.js`, après le formulaire actuel de la landing, attendre « Vérifie ta boîte ». Après correction de la landing, déplacer les contrôles d’adresse sur `#email` et `#form-error` dans l’onboarding et supprimer la saisie du prénom en amont.
- Pour l’entrée directe `#inscription`, remplir `#email` puis cliquer sur `form .primary`. Déplacer la saisie de `#first-name` après le pseudo.
- Partager cette étape avant les assertions sur `#proposal`.

```js
await expect(page.locator('h1')).toHaveText('Vérifie ta boîte');
await expect(page.locator('#digits input')).toHaveCount(6);
await page.locator('#digits input').first().fill('012345');
await page.getByRole('button', { name: 'Vérifier le code' }).click();
await expect(page.locator('h1')).toHaveText('Choisis ton pseudo');
```

- Tester aussi la saisie case par case, le collage complet, le refus d’un code incomplet et `#resend` désactivé pendant 30 s avec l’horloge Playwright.
- Dans `niveau.spec.js`, remplacer le cas « déjà pris » par `admin` dans `input[name=username]` et « réservé » dans `#availability`. Garder le test du pseudo libre. Après `form.username .primary` ou « Garder ce pseudo », remplir ou laisser vide `#first-name`, puis cliquer sur « Continuer vers mon bureau ». Conserver le lien « Commencer le test ».
- Dans `accueil.spec.js`, remplacer le comptage des comptes par l’absence de `emile.onboarding.accounts` et conserver l’absence du transfert. Vérifier après le code et au bureau que les deux stockages ne contiennent ni l’adresse fictive ni le prénom témoin.

## Vérifications

Syntaxe Node et tests isolés avec DOM simulé sur les pseudos, le code incomplet, le collage avec zéro initial, le délai de renvoi, le placement sans prénom et la limite du message. Chromium bloqué par le bac à sable. Parcours réel, clavier et rendu mobile à vérifier sous Playwright.
