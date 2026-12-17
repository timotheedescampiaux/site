const { test, expect, ouvrir, adresse } = require('./commun');

for (const chemin of ['/landing/', '/onboarding/']) {
  test('Accueil direct ' + chemin, async ({ page }) => {
    await ouvrir(page, chemin);
    await expect(page.locator('h1').first()).toBeVisible();
    if (chemin === '/onboarding/') await expect(page.locator('h1')).toContainText('Une astuce IA');
  });
}

test('Huit formulations, saisie après 4/4 et ajouts guidés', async ({ page }) => {
  await ouvrir(page, '/landing/');
  const zone = page.locator('textarea');
  const score = page.locator('.score');
  await expect(zone).toBeInViewport();
  await expect(page.locator('.live-bar')).toBeInViewport();
  const cas = [
    ["fais un mail sympa pour repousser le rdv avec la cliente", 2, "vendredi à 9 h"],
    ["mail a mme Martin (Delmas) pr decaler la reu de demain 14h a jeudi 10h, le dossier est pas encore pret. N'invente rien stp, fais court", 4, "jeudi à 10 h"],
    ["reformule : rdv décalé à jeudi 10h, devis pas prêt, ton pro, c'est pour une cliente", 4, "jeudi à 10 h"],
    ["Rédige un e-mail à Mme Martin (Delmas) pour reporter notre RDV de demain 14h à jeudi 10h : le chiffrage n'est pas encore finalisé. Style sobre, en 3 phrases.", 4, "jeudi à 10 h"],
    ["mail à Mme Martin, on décale à jeudi 10h car le devis n'est pas encore prêt", 3, "jeudi à 10 h"],
    ["décale ton rdv à jeudi", 0, "jeudi à 9 h"],
    ["a madame martin gentil et pas trop long, le devis nest pas pret, pour jeudi a dix heure", 4, "jeudi à 10 h"],
    ["mail poli à Mme Martin pour décaler au 12 à 15h car le devis n'est pas prêt", 3, "au 12 à 15 h"],
  ];
  for (const [demande, points, horaire] of cas) {
    // Le score peut rester identique entre deux formulations.
    const brouillon = page.locator('.ai-text');
    const precedent = await brouillon.innerText();
    await zone.fill(demande);
    await expect(brouillon).not.toHaveText(precedent);
    await expect(score).toHaveText(points + '/4');
    await expect(page.locator('.ai-answer')).toHaveAttribute('aria-busy', 'false');
    await expect(brouillon).toContainText(horaire);
  }
  await page.locator('.replay').click();
  await zone.fill('');
  await zone.pressSequentially('mail poli à Mme Martin jeudi 10h car le devis n est pas prêt', { delay: 20 });
  await expect(page.locator('.result')).toBeVisible();
  await expect(zone).toBeFocused();
  await page.keyboard.type(' et merci');
  await expect(zone).toHaveValue(/et merci$/);
  await expect(page.locator('.signup input[type=email]')).toHaveValue('');
  await page.locator('.replay').click();
  for (let n = 1; n <= 4; n++) {
    await page.locator(n === 1 ? '[data-add=qui]' : '[data-add]').first().click();
    await expect(score).toHaveText(n + '/4');
    await expect(page.locator('.ai-answer')).toHaveAttribute('aria-busy', 'false');
  }
  await expect(zone).toHaveValue(/Mme Martin/);
  await expect(page.locator('.result')).toBeVisible();
});

test('Solution et formulaire e-mail seul', async ({ page }) => {
  await ouvrir(page, '/landing/');
  const solution = page.locator('.solution-btn');
  await expect(solution).toBeHidden();
  await solution.evaluate(el => { el.hidden = false; });
  await solution.click();
  await expect(page.locator('.score')).toHaveText('4/4');
  await expect(page.locator('.result')).toBeVisible();
  const formulaire = page.locator('.signup');
  await expect(formulaire.locator('input')).toHaveCount(1);
  await expect(formulaire).not.toContainText(/Google|Apple/i);
  const email = formulaire.locator('input[type=email]');
  const envoyer = formulaire.getByRole('button', { name: /Recevoir mon lien/ });
  await expect(envoyer).toBeVisible();
  await email.fill('incomplet');
  await envoyer.click();
  await expect(email).toBeFocused();
  await expect(formulaire.locator('.signup-error')).toContainText('incomplète');
});

test('Adresse directe, code incomplet, renvoi à 30 s et saisie case par case', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-01T12:00:00Z') });
  await ouvrir(page, '/onboarding/index.html#inscription');
  const email = page.locator('#email');
  const envoyer = page.locator('form .primary');
  for (const valeur of ['', 'incomplet']) {
    await email.fill(valeur);
    await envoyer.click();
    await expect(page.locator('#form-error')).toContainText('incomplète');
    await expect(email).toBeFocused();
  }
  await page.clock.pauseAt(new Date('2026-01-01T12:05:00Z'));
  await email.fill(adresse);
  await envoyer.click();
  const renvoi = page.locator('#resend');
  const cases = page.locator('#digits input');
  const verifier = page.getByRole('button', { name: 'Vérifier le code' });
  await expect(renvoi).toBeDisabled();
  await cases.first().fill('0');
  await verifier.click();
  await expect(page.locator('form .error')).toContainText('Complète les 6 chiffres');
  await expect(cases.nth(1)).toBeFocused();
  await page.clock.runFor(29999);
  await expect(renvoi).toBeDisabled();
  await page.clock.runFor(1);
  await expect(renvoi).toBeEnabled();
  await renvoi.click();
  await expect(renvoi).toBeDisabled();
  await expect(cases.first()).toHaveValue('');
  for (const [i, chiffre] of [...'012345'].entries()) {
    await expect(cases.nth(i)).toBeFocused();
    await page.keyboard.press(chiffre);
    await expect(cases.nth(i)).toHaveValue(chiffre);
  }
  await verifier.click();
  await expect(page.locator('h1')).toHaveText('Choisis ton pseudo');
});

test('Collage du code complet avec zéro initial', async ({ page }) => {
  await ouvrir(page, '/onboarding/index.html#verifier');
  const cases = page.locator('#digits input');
  await cases.first().evaluate(champ => {
    const clipboardData = new DataTransfer();
    clipboardData.setData('text/plain', '012345');
    champ.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }));
  });
  for (const [i, chiffre] of [...'012345'].entries()) await expect(cases.nth(i)).toHaveValue(chiffre);
  await page.getByRole('button', { name: 'Vérifier le code' }).click();
  await expect(page.locator('h1')).toHaveText('Choisis ton pseudo');
});
