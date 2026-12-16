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

module.exports = { test, expect, largeur, ouvrir };
