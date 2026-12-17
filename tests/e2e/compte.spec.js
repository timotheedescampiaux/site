const { test, expect, largeur, ouvrir } = require('./commun');
const path = require('node:path');
const fs = require('node:fs/promises');

const origine = 'https://emile.invalid';
test.beforeEach(async ({ page }) => {
  // Servir les fichiers du dépôt en mémoire, sans connexion.
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origine) return route.abort();
    return route.fulfill({ path: path.join(__dirname, '../../prototypes', url.pathname) });
  });
  await ouvrir(page, origine + '/atelier/compte.html');
});

test('export JSON des cinq rubriques', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('emile.progression.v1', '{"palier":2}');
    localStorage.setItem('emile.evenements.v1', '[]');
    localStorage.setItem('emile.signalements.v1', '[]');
    localStorage.setItem('emile.prepost.v1', '{"pre":1}');
    sessionStorage.setItem('emile.onboarding.placement', '{"level":2}');
  });
  const attente = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Exporter mes données' }).click();
  const fichier = await attente;
  expect(fichier.suggestedFilename()).toBe('emile-donnees.json');
  expect(JSON.parse(await fs.readFile(await fichier.path(), 'utf8'))).toEqual({
    progression: { palier: 2 }, evenements: [], signalements: [], prepost: { pre: 1 }, placement: { level: 2 }
  });
});

test('confirmation exacte et effacement avant le premier script de l’accueil', async ({ page }) => {
  await page.evaluate(() => {
    for (const stockage of [localStorage, sessionStorage]) {
      stockage.setItem('emile.progression.v1', '{}');
      stockage.setItem('emile-tampon:essai', '1');
      stockage.setItem('autre', '1');
    }
  });
  await page.addInitScript(() => {
    window.stockagesAvantAccueil = [Object.keys(localStorage), Object.keys(sessionStorage)];
  });
  const champ = page.getByLabel(/Pour confirmer/);
  const bouton = page.getByRole('button', { name: 'Supprimer mon compte' });
  await champ.fill('supprimer');
  await expect(bouton).toBeDisabled();
  await champ.fill('SUPPRIMER');
  await expect(bouton).toBeEnabled();
  await champ.press('Enter');
  await page.waitForURL(origine + '/landing/index.html?compte=supprime');
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['autre']);
  expect(await page.evaluate(() => window.stockagesAvantAccueil)).toEqual([['autre'], ['autre']]);
});

test('aucun débordement à 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await largeur(page);
});

test('accès au compte depuis le bureau', async ({page}) => {
  await ouvrir(page, origine + '/atelier/index.html');
  await page.getByRole('link', {name:'Mon compte'}).click();
  await expect(page).toHaveURL(origine + '/atelier/compte.html');
});
