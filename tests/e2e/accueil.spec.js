const { test, expect, largeur, ouvrir } = require('./commun');

for (const chemin of ['/landing/', '/onboarding/']) {
  test('Accueil direct ' + chemin, async ({ page }) => {
    await ouvrir(page, chemin);
    await expect(page.locator('h1').first()).toBeVisible();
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
  await expect(page.locator('input[name=name]')).toHaveValue('');
  await page.locator('.replay').click();
  for (let n = 1; n <= 4; n++) {
    await page.locator(n === 1 ? '[data-add=qui]' : '[data-add]').first().click();
    await expect(score).toHaveText(n + '/4');
    await expect(page.locator('.ai-answer')).toHaveAttribute('aria-busy', 'false');
  }
  await expect(zone).toHaveValue(/Mme Martin/);
  await expect(page.locator('.result')).toBeVisible();
});

test('Solution, validation et consommation du transfert vers le pseudo', async ({ page }) => {
  await ouvrir(page, '/landing/');
  const solution = page.locator('.solution-btn');
  await expect(solution).toBeHidden();
  await solution.evaluate(el => { el.hidden = false; });
  await solution.click();
  await expect(page.locator('.score')).toHaveText('4/4');
  await expect(page.locator('.result')).toBeVisible();
  const envoyer = page.locator('.signup .cta-demo');
  const email = page.locator('input[name=email]');
  for (const valeur of ['', 'test@exemple']) {
    await email.fill(valeur);
    await envoyer.click();
    await expect(page.locator('.signup-error')).toContainText('incomplète');
    await expect(email).toBeFocused();
  }
  await page.locator('input[name=name]').fill('Test');
  await email.fill('test@exemple.fr');
  await largeur(page);
  await envoyer.click();
  await expect(page.locator('h1').first()).toHaveText('Choisis ton pseudo');
  expect(await page.evaluate(() => sessionStorage.getItem('emile.landing.inscription'))).toBeNull();
  // Vérifier la création du compte fictif sans exiger la persistance de son adresse.
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('emile.onboarding.accounts')).length)).toBe(1);
  await largeur(page);
  await ouvrir(page, '/onboarding/');
  await expect(page.locator('h1').first()).toContainText('Une astuce IA');
});
