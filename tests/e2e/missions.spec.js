const { readdirSync } = require('node:fs');
const { join } = require('node:path');
const { test, expect, ouvrir } = require('./commun');

const dossier = join(__dirname, '../../prototypes/missions');
for (const fichier of readdirSync(dossier).sort()) {
  if (!fichier.endsWith('.html') || fichier === 'rapport-hebdo.html') continue;
  test('Premier écran de mission · ' + fichier, async ({ page }) => {
    await ouvrir(page, '/missions/' + fichier);
    const titre = page.locator('#game h1:visible, main h1:visible').first();
    await expect(titre).toBeVisible();
    await expect(titre).toHaveText(/\S/);
    await expect(titre).toBeInViewport();
  });
}
