const { test, expect, largeur, ouvrir } = require('./commun');
const GOOD="Pour ma directrice, en 5 puces, pour décider, uniquement à partir du document sans inventer. Un tableau avec qui et quand. Réponds seulement avec la FAQ, si tu ne sais pas transmets à un conseiller, ton poli, ne demande jamais de données personnelles. Montant en France, sources officielles. Garde le fond, plus court.";
const placement = page => page.evaluate(() => JSON.parse(localStorage.getItem('emile.onboarding.placement')));

async function repondre(page, d, erreur) {
  const zone = page.locator('fieldset');
  const boutons = zone.getByRole('button');
  const saisie = zone.locator('input');
  switch (d.mech) {
    case 'strike':
    case 'redact': {
      const indices = d.faux || d.morceaux.flatMap((m, i) => m[1] === 1 ? [i] : []);
      const faux = d.lignes ? d.lignes.findIndex((_, i) => !indices.includes(i))
        : d.morceaux.findIndex(m => m[1] === 2);
      for (const i of erreur ? [faux] : indices) await boutons.nth(i).click();
      break;
    }
    case 'sort':
      for (const [i, [, bac]] of d.cartes.entries()) {
        await zone.getByRole('group').nth(i).getByRole('button').nth(erreur ? 1 - bac : bac).click();
      }
      break;
    case 'order':
      for (const nom of erreur ? [...d.etapes].reverse() : d.etapes) {
        await zone.getByRole('button', { name: nom }).click();
      }
      break;
    case 'fix':
      await saisie.fill(String(d.reponse + (erreur ? 7 : 0)).replace('.', ','));
      break;
    case 'trust': {
      const [min, max] = d.zone;
      await saisie.fill(String(erreur ? (min > 50 ? 0 : 100) : Math.round((min + max) / 2)));
      break;
    }
    case 'prompt':
      await zone.locator('textarea').fill(erreur ? 'vite' : GOOD);
      break;
    default: throw new Error('Défi inconnu ' + d.mech);
  }
  const valider = page.getByRole('button', { name: 'Valider' });
  await expect(valider).toBeEnabled();
  await valider.click();
  const tampon = page.locator('.stamp');
  await expect(tampon).toHaveText(erreur ? 'Pas cette fois' : 'Bien vu');
  await expect(tampon).toHaveCSS('color', erreur ? 'rgb(148, 46, 32)' : 'rgb(23, 97, 62)');
  await largeur(page);
}

async function jouer(page, nombre, enErreur) {
  for (let i = 0; i < nombre; i++) {
    if (nombre === 9 && i && i % 3 === 0) {
      await expect(page.locator('article h1')).toContainText('débloquée');
      await page.getByRole('button', { name: /^Continuer/ }).click();
    }
    const titre = await page.locator('article h1').innerText();
    const d = await page.evaluate(t => EmileDefis.DEFIS.find(x => x.titre === t), titre);
    expect(d, titre).toBeDefined();
    await repondre(page, d, enErreur(i, d));
    await page.getByRole('button', { name: i + 1 === nombre ? /Voir mon résultat/ : /Défi suivant/ }).click();
  }
  await expect(page.locator('article.reveal')).toBeVisible();
  await largeur(page);
}

for (const profil of ['avancé', 'intermédiaire']) {
  test('Inscription depuis la démo et test adaptatif ' + profil, async ({ page }) => {
    await ouvrir(page, '/landing/');
    await page.locator('textarea').fill('mail poli à Mme Martin, jeudi 10h, car le devis n est pas prêt');
    await page.locator('input[name=name]').fill('Test');
    await page.locator('input[name=email]').fill('test@exemple.fr');
    await page.locator('.signup .cta-demo').click();
    const proposition = page.locator('#proposal');
    await expect(proposition).toHaveText(/^\w{3,20}$/);
    await expect(proposition).not.toContainText(/test/i);
    await page.getByRole('button', { name: 'En choisir un autre' }).click();
    const pseudo = page.locator('input[name=username]');
    await pseudo.fill('sacha');
    await expect(page.locator('main')).toContainText('déjà pris');
    await pseudo.fill('test_044');
    await expect(page.locator('main')).toContainText('disponible');
    await largeur(page);
    await page.locator('form.username .primary').click();
    const commencer = page.getByRole('link', { name: /Commencer le test/ });
    await expect(commencer).toBeVisible();
    await largeur(page);
    await commencer.click();
    await jouer(page, 9, (_, d) => profil === 'intermédiaire' && d.b > 0.5);
    await expect(page.locator('h1')).toContainText('Ton niveau de départ');
    const resultat = await placement(page);
    expect(resultat.source).toBe('test');
    expect(resultat.reponses).toHaveLength(9);
    await page.getByRole('link', { name: /Aller à mon bureau/ }).click();
    await expect(page.locator('#bureau')).toContainText('Test fait');
    await expect(commencer).toHaveCount(0);
  });
}

test('Palier, échec, reprise après une session, réussite et rappel', async ({ page }) => {
  await ouvrir(page, '/onboarding/index.html#inscription');
  await page.locator('#first-name').fill('Test');
  await page.locator('#email').fill('test@exemple.fr');
  await page.locator('form .primary').first().click();
  await page.getByRole('button', { name: 'Garder ce pseudo' }).click();
  await expect(page.locator('#bureau')).toContainText('Commencer le test');
  await largeur(page);
  await ouvrir(page, '/positionnement/');
  await jouer(page, 9, i => i >= 4);
  const avant = (await placement(page)).palier;
  await ouvrir(page, '/atelier/');
  const lien = page.getByRole('link', { name: /Valider le palier suivant/ }).first();
  await lien.click();
  await jouer(page, 4, i => i < 2);
  await expect(page.locator('h1')).toContainText('Pas encore');
  expect((await placement(page)).palier).toBe(avant);
  await ouvrir(page, '/atelier/');
  await expect(lien).toHaveCount(0);
  await expect(page.locator('#bureau')).toContainText('retente');
  const jour = await page.evaluate(() => {
    const cle = 'emile.progression.v1';
    const v = JSON.parse(localStorage.getItem(cle));
    const date = new Date().toLocaleDateString('sv-SE');
    v.sessions[date] = (v.sessions[date] || 0) + 1;
    v.days = [...new Set([...v.days, date])];
    localStorage.setItem(cle, JSON.stringify(v));
    return date;
  });
  await page.reload();
  await largeur(page);
  await lien.click();
  await jouer(page, 4, i => i === 0);
  await expect(page.locator('h1')).toContainText('Palier validé');
  expect((await placement(page)).palier).toBe(avant + 1);
  await ouvrir(page, '/atelier/');
  await expect(page.locator('#bureau')).toContainText('Objectif du jour atteint');
  await page.locator('.reminder input').check();
  expect(await page.evaluate(() => localStorage.getItem('emile.rappel.v1'))).toBe(jour);
});
