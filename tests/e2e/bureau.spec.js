const { test, expect, largeur, ouvrir } = require('./commun');

test('Bureau avant estimation à 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await ouvrir(page, '/atelier/');
  const niveau = page.locator('.level-rule');
  await expect(niveau.locator('h3')).toHaveText('Pas encore mesuré');
  const mesure = niveau.getByRole('link', { name: 'Mesurer mon niveau · 4 min' });
  await expect(mesure).toHaveAttribute('href', '../positionnement/index.html');
  await expect(mesure).toBeVisible();
  expect((await mesure.boundingBox()).height).toBeGreaterThanOrEqual(48);
});

test('Parcours et compte rendu vérifié au stylo rouge', async ({ page, isMobile }) => {
  const choisir = l => isMobile ? l.tap() : l.click();
  await ouvrir(page, '/atelier/');
  await expect(page.locator('.level-steps li')).toHaveCount(15);
  await choisir(page.locator('.station').nth(2));
  await expect(page.locator('.playable').first()).toBeVisible();
  await largeur(page);
  await ouvrir(page, '/atelier/');
  await choisir(page.locator('.pilotes-v2 summary'));
  await choisir(page.locator('.pilotes-v2 details button'));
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
  await expect(bureau.locator('.level-test')).toHaveCount(0);
  await expect(bureau).toContainText(/Niveau estimé\s*:\s*Autonome/);
  await expect(bureau).toContainText(/Entraînement\s*:\s*\d+ XP/);
  if (isMobile) {
    await expect(page.locator('.desk-nav')).toBeVisible();
    await expect(page.locator('.desk-nav a')).toHaveText(['Bureau', 'Parcours', 'Carnet']);
  }
  await ouvrir(page, '/landing/donnees.html');
  await expect(page.locator('h1')).toHaveText('Tes données, en clair');
});

for (const [variante, fichier, titre, promesse] of [
  ['logiciel', 'v2', 'Organiser la livraison', 'Fais rédiger deux mails à partir d’un seul échange.'],
  ['fiche', 'fiche', 'Préparer la réponse', 'Compare deux formulations avant de prévenir ton équipe.']
]) {
  test('Bureau · invitation et retour anticipé · ' + variante, async ({page, isMobile}) => {
    if (isMobile) await page.setViewportSize({width: 320, height: 640});
    await ouvrir(page, '/atelier/?variante=' + variante);
    const bloc = page.locator('.pilotes-v2');
    await expect(bloc).toContainText('Une mission en 5 minutes');
    await expect(bloc).toContainText(promesse);
    await expect(bloc.locator('a:visible')).toHaveText([titre]);
    const invitation = bloc.locator('.primary');
    const href = '../missions/reformule-' + fichier + '.html';
    await expect(invitation).toHaveAttribute('href', href);
    await bloc.getByText('Voir les autres missions', {exact:true}).click();
    await expect(bloc.locator('details a')).toHaveText([
      'Une formule pour cinq articles', 'Quatre extraits pour comparer deux options'
    ]);
    await expect(bloc.locator('details a').first()).toHaveAttribute('href', '../missions/formule-v2.html');
    await expect(bloc.locator('details a').last()).toHaveAttribute('href', '../missions/synthese-v2.html');
    await expect(bloc.locator('details button')).toHaveText(
      await page.evaluate(() => EMILE_CATALOGUE.find(m => m.id === 'm-chasse').title));
    await largeur(page);
    const groupe = variante === 'fiche' ? 'logiciel' : 'fiche';
    await page.evaluate(v => localStorage.setItem('emile.variante.mail', v), groupe);
    await invitation.click();
    await expect(page.locator('main h1')).toHaveText(titre);
    await page.getByRole('link', {name:'Retour au bureau'}).click();
    await expect(invitation).toHaveAttribute('href', href);
    expect(await page.evaluate(() => localStorage.getItem('emile.variante.mail'))).toBe(groupe);
  });
}

test('Bureau · atelier sous la mission courte et reprise du premier choix', async ({ page, isMobile }) => {
  if (isMobile) await page.setViewportSize({ width: 320, height: 640 });
  await ouvrir(page, '/atelier/?variante=fiche');
  const bloc = page.locator('.pilotes-v2 + *');
  await expect(bloc).toContainText('Atelier · 18 min');
  await expect(bloc).toContainText('Que peut-on annoncer lundi ?');
  await expect(bloc).toContainText('Vérifie une synthèse avant de déplacer un renfort.');
  const lien = bloc.getByRole('link', { name: 'Ouvrir l’atelier' });
  await expect(lien).toHaveAttribute('href', '../missions/atelier-verifier.html');
  await expect(lien).toBeVisible();
  expect((await lien.boundingBox()).height).toBeGreaterThanOrEqual(48);
  await lien.click();
  await expect(page.locator('header strong')).toHaveText('Atelier · 18 min · Simulation locale');
  await page.getByRole('button', { name: 'Passer au dossier' }).click();
  await page.locator('input[value="Q"]').check();
  await page.getByRole('link', { name: 'Retour au bureau' }).click();
  await expect(page.locator('.pilotes-v2 .primary')).toHaveAttribute('href', '../missions/reformule-fiche.html');
  await bloc.getByRole('link', { name: 'Reprendre l’atelier' }).click();
  await expect(page.locator('input[value="Q"]')).toBeChecked();
  await expect(page.getByRole('button', { name: 'Préparer la note' })).toBeVisible();
});
