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

test('Le bandeau ouvre le support choisi et la fiche distingue demande et accord', async ({page}) => {
  await page.setViewportSize({width: 320, height: 640});
  const lien = page.locator('.pilotes-v2 a').first();
  await ouvrir(page, '/atelier/?variante=logiciel');
  await expect(lien).toHaveAttribute('href', '../missions/reformule-v2.html');
  await ouvrir(page, '/atelier/?variante=fiche');
  await lien.click();
  await expect(page).toHaveURL(/reformule-fiche\.html$/);
  await expect(page.locator('#exemple')).toBeHidden();
  await page.fill('#jet', 'premier-jet-prive');
  await page.click('#composer');
  await page.check('[value=accord]');
  await page.click('#inserer');
  await expect(page.locator('#exemple')).toBeVisible();
  await page.click('#envoyer');
  await page.click('#ouvrir');
  await expect(page.locator('#reponse')).toContainText('Quel créneau dois-je réserver ?');
  await page.click('#reprendre');
  await page.click('#modifier');
  await page.check('#piece');
  await page.click('#inserer');
  await expect(page.locator('#mail')).toHaveValue(/16 h/);
  await page.click('#envoyer');
  await expect(page.locator('#reponse')).toBeHidden();
  await expect(page.locator('#interne')).toHaveValue(/reste à confirmer/);
  await page.click('#ouvrir');
  await expect(page.locator('#etat')).toContainText('Confirmation demandée');
  await expect(page.locator('#reponse')).toContainText('Confirmé');
  await expect(page.locator('#interne')).toHaveValue(/16 h/);
  await page.click('#prevenir');
  await largeur(page);
  await page.click('#revanche');
  await page.click('#composer');
  await expect(page.locator('#aide')).not.toHaveAttribute('open', '');
  await page.check('#piece');
  await page.check('[value=accord]');
  await page.selectOption('#creneau', '17');
  await page.click('#inserer');
  await expect(page.locator('#mail')).toHaveValue(/15 h.*17 h/);
  await page.fill('#mail', 'retouche-privee');
  await expect(page.locator('#envoyer')).toBeDisabled();
  await page.selectOption('#intention', '17');
  await page.click('#envoyer');
  await page.click('#ouvrir');
  await expect(page.locator('#reponse')).toContainText(/déclaré.*17 h/);
  await page.click('#prevenir');
  const events = await page.evaluate(() => JSON.parse(localStorage.getItem('emile.evenements.v1')));
  expect(events.filter(e => e.nom === 'mission_terminee')).toHaveLength(1);
  expect(events.find(e => e.nom === 'variante_mail').champs).toEqual({variante:'fiche'});
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]))).not.toMatch(/premier-jet-prive|retouche-privee/);
});
