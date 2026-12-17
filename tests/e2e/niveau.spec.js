const { test, expect, largeur, ouvrir, inscrire, verifierStockages } = require('./commun');
const GOOD="Pour ma directrice, en 5 puces, pour décider, uniquement à partir du document sans inventer. Un tableau avec qui et quand. Réponds seulement avec la FAQ, si tu ne sais pas transmets à un conseiller, ton poli, ne demande jamais de données personnelles. Montant en France, sources officielles. Garde le fond, plus court.";
const placement = page => page.evaluate(() => JSON.parse(localStorage.getItem('emile.onboarding.placement')));

async function saisir(page, d, erreur) {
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
}

async function repondre(page, d, erreur) {
  await saisir(page, d, erreur);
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
    await inscrire(page, { depuis: 'landing', prenom: 'TemoinEmile' });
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
  await inscrire(page, { depuis: 'direct' });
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

test('Critère 4 · ni adresse ni prénom dans les deux stockages après le test et le retour au bureau', async ({ page }) => {
  const prenom = 'Zelunatemoina';
  await inscrire(page, { depuis: 'landing', prenom });
  await page.getByRole('link', { name: /Commencer le test/ }).click();
  await jouer(page, 9, () => false);
  await verifierStockages(page, prenom);
  await page.getByRole('link', { name: /Aller à mon bureau/ }).click();
  await expect(page.locator('#bureau')).toContainText('Test fait');
  await verifierStockages(page, prenom);
});

test('Pré-test A · huit défis et bilan enregistré', async ({ page }) => {
  await ouvrir(page, '/positionnement/pre-post.html?forme=A&moment=pre');
  for (let i = 0; i < 8; i++) {
    await expect(page.locator('.counter span')).toHaveText('Défi ' + (i + 1) + ' / 8');
    const defi = await page.evaluate(index => EMILE_FORMES.A[index], i);
    await expect(page.locator('article h1')).toHaveText(defi.titre);
    await saisir(page, defi, false);
    await largeur(page);
    await page.getByRole('button', { name: i === 7 ? 'Terminer' : 'Suivant', exact: true }).click();
  }
  await expect(page.locator('article h1')).toHaveText('Bilan terminé');
  const bilan = await page.evaluate(() => JSON.parse(localStorage.getItem('emile.prepost.v1')));
  expect(bilan.pre.forme).toBe('A');
  expect(Number.isFinite(bilan.pre.theta)).toBe(true);
  expect(bilan.pre.le).toBeGreaterThan(0);
  await expect(page.locator('article')).not.toContainText('logit');
  await expect(page.locator('article')).toContainText('Résultat enregistré');
});
