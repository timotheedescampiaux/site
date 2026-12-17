const { test, expect, largeur, ouvrir } = require('./commun');

test('Parcours et compte rendu vérifié au stylo rouge', async ({ page, isMobile }) => {
  const choisir = l => isMobile ? l.tap() : l.click();
  await ouvrir(page, '/atelier/');
  await expect(page.locator('.level-steps li')).toHaveCount(15);
  await choisir(page.locator('.station').nth(2));
  await expect(page.locator('.playable').first()).toBeVisible();
  await largeur(page);
  await ouvrir(page, '/atelier/');
  await choisir(page.getByRole('button', { name: /^(Commencer|Rejouer)/ }).first());
  const suite = page.locator('.report-nav button').last();
  await choisir(suite);
  for (const texte of ["n'inclus jamais", "N'ajoute rien", 'Sépare :', 'Garde les réserves']) {
    await choisir(page.locator('.report-cards button').filter({ hasText: texte }).first());
  }
  await largeur(page);
  await choisir(suite);
  for (const texte of ['1 %', 'factur']) {
    const stylo = page.locator('button.red-pen').filter({ hasText: texte }).first();
    await choisir(stylo);
    await expect(stylo).toHaveAttribute('aria-pressed', 'true');
  }
  await largeur(page);
  await choisir(suite);
  await expect(page.locator('.sent')).toHaveText('Envoyé sans surprise');
});

test('Bureau après estimation et transparence des données', async ({ page, isMobile }) => {
  await ouvrir(page, '/onboarding/');
  await page.evaluate(() => localStorage.setItem('emile.onboarding.placement', JSON.stringify({
    name: '', username: 'TigreDiscret44', level: 'Autonome', source: 'test',
    palier: 6, modules: [], domaines: {}
  })));
  await ouvrir(page, '/atelier/');
  const bureau = page.locator('#bureau');
  expect(await bureau.innerText()).not.toMatch(/\d+\s*%/);
  await expect(bureau).toContainText(Object.keys(await page.evaluate(() => window.EMILE_JOUABLES)).length + ' missions jouables');
  await expect(page.getByText('Jouables maintenant')).toBeVisible();
  await expect(bureau).toContainText(/Niveau estimé\s*:\s*Autonome/);
  await expect(bureau).toContainText(/Entraînement\s*:\s*\d+ XP/);
  if (isMobile) {
    await expect(page.locator('.desk-nav')).toBeVisible();
    await expect(page.locator('.desk-nav a')).toHaveText(['Bureau', 'Parcours', 'Carnet']);
  }
  await ouvrir(page, '/landing/donnees.html');
  await expect(page.locator('h1')).toHaveText('Tes données, en clair');
});
