const { test, expect, ouvrir, largeur } = require('./commun');

test('Bureau · signaler un bug et le retrouver dans le stockage local', async ({ page }) => {
  const chemin = '/atelier/index.html';
  await ouvrir(page, chemin);
  const name = 'Signaler un problème';
  const bouton = page.getByRole('button', { name });
  await expect(bouton).toBeVisible();
  await bouton.click();
  const panneau = page.getByRole('dialog', { name });
  await expect(panneau).toBeVisible();
  await largeur(page);
  expect(await panneau.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  const message = 'Le bouton reste grisé après validation.';
  await panneau.locator('select[name=type]').selectOption('bug');
  await panneau.locator('textarea[name=message]').fill(message);
  await panneau.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(panneau.getByRole('status')).toContainText('signalement est enregistré');
  await largeur(page);
  const rapports = await page.evaluate(() => JSON.parse(localStorage.getItem('emile.signalements.v1')));
  expect(rapports).toEqual([{ type: 'bug', message, page: chemin, version: expect.any(String) }]);
  await panneau.getByRole('button', { name: 'Fermer' }).click();
  await expect(panneau).toBeHidden();
});
