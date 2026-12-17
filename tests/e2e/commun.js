const { test: base, expect } = require('@playwright/test');

async function largeur(page) {
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await expect.poll(() => page.evaluate(() =>
    document.documentElement.scrollWidth - innerWidth
  ), { message: 'Débordement horizontal sur ' + page.url() }).toBeLessThanOrEqual(0);
}

const test = base.extend({
  page: async ({ page }, use) => {
    const erreurs = [];
    page.on('pageerror', e => erreurs.push(e.message));
    page.on('console', m => {
      if (m.type() === 'error') erreurs.push(m.text());
    });
    await use(page);
    expect.soft(erreurs).toEqual([]);
    if (!page.isClosed()) await largeur(page);
  }
});

async function ouvrir(page, chemin) {
  const reponse = await page.goto(chemin);
  expect(reponse.ok()).toBeTruthy();
  await largeur(page);
}

const adresse = 'test@exemple.fr';

async function verifierStockages(page, prenom) {
  const valeurs = await page.evaluate(() => [localStorage, sessionStorage].map(stockage => ({
    comptes: stockage.getItem('emile.onboarding.accounts'),
    transfert: stockage.getItem('emile.landing.inscription'),
    contenu: Object.values(stockage).map(v => v.toLowerCase())
  })));
  for (const { comptes, transfert, contenu } of valeurs) {
    expect(comptes).toBeNull();
    expect(transfert).toBeNull();
    for (const valeur of contenu) {
      expect(valeur).not.toContain(adresse);
      if (prenom) expect(valeur).not.toContain(prenom.toLowerCase());
    }
  }
}

async function inscrire(page, { depuis, prenom = '' }) {
  if (depuis === 'landing') {
    await ouvrir(page, '/landing/');
    await page.locator('textarea').fill('mail poli à Mme Martin, jeudi 10h, car le devis n est pas prêt');
    await page.locator('.signup input[type=email]').fill(adresse);
    await page.getByRole('button', { name: /Recevoir mon lien/ }).click();
    await expect(page).toHaveURL('/onboarding/index.html#verifier');
    await expect(page.locator('#screen .lede')).toContainText('adresse que tu as indiquée');
    await expect(page.locator('main')).not.toContainText(adresse);
  } else if (depuis === 'direct') {
    await ouvrir(page, '/onboarding/index.html#inscription');
    await page.locator('#email').fill(adresse);
    await page.locator('form .primary').click();
  } else {
    throw new Error('Entrée inconnue ' + depuis);
  }
  await expect(page.locator('h1')).toHaveText('Vérifie ta boîte');
  await verifierStockages(page, prenom);
  await largeur(page);
  const cases = page.locator('#digits input');
  await expect(cases).toHaveCount(6);
  await cases.first().fill('012345');
  await page.getByRole('button', { name: 'Vérifier le code' }).click();
  await expect(page.locator('h1')).toHaveText('Choisis ton pseudo');
  await verifierStockages(page, prenom);
  await expect(page.locator('#proposal')).toHaveText(/^\w{3,20}$/);
  await expect(page.locator('#proposal')).not.toContainText(/test/i);
  if (depuis === 'landing') {
    await page.getByRole('button', { name: 'En choisir un autre' }).click();
    const pseudo = page.locator('input[name=username]');
    const suite = page.locator('form.username .primary');
    await pseudo.fill('admin');
    await expect(page.locator('#availability')).toContainText('réservé');
    await expect(suite).toBeDisabled();
    await pseudo.fill('test_055');
    await expect(page.locator('#availability')).toContainText('disponible');
    await largeur(page);
    await suite.click();
  } else {
    await page.getByRole('button', { name: 'Garder ce pseudo' }).click();
  }
  await page.locator('#first-name').fill(prenom);
  if (prenom) await expect(page.locator('#name-help')).toContainText(prenom);
  await verifierStockages(page, prenom);
  await page.getByRole('button', { name: 'Continuer vers mon bureau' }).click();
  await expect(page.locator('#bureau')).toContainText('Commencer le test');
  await verifierStockages(page, prenom);
  await largeur(page);
}

module.exports = { test, expect, largeur, ouvrir, inscrire, verifierStockages, adresse };
