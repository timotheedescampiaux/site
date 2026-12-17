const { test, expect, ouvrir, largeur } = require('./commun');

// Les projets desktop et mobile jouent chacun tous les cas, dans des contextes vierges.
async function bureau(page, id, variante) {
  // Sans positionnement, le bureau lit la progression de démo, séparée des missions.
  await ouvrir(page, '/onboarding/');
  await page.evaluate(forcee => {
    sessionStorage.setItem('emile.onboarding.placement', JSON.stringify({
      source: 'test', palier: 0, modules: [], domaines: {}
    }));
    // Un tirage contraire rend toute perte du forçage reproductible.
    if (forcee) localStorage.setItem('emile.variante.mail', forcee === 'fiche' ? 'logiciel' : 'fiche');
  }, variante);
  await ouvrir(page, '/atelier/' + (variante ? '?variante=' + variante : ''));
  const tampon = await page.evaluate(id => window.EMILE_JOUABLES[id].stamp, id);
  const badge = page.locator('.achievement-stamps li').filter({
    has: page.getByText(tampon, { exact: true })
  });
  await expect(badge).toHaveCount(1);
  await expect(badge).not.toHaveClass(/earned/);
  return { tampon, badge };
}

async function verifierFin(page, id, badge, variante) {
  await largeur(page);
  const evenements = await page.evaluate(() => JSON.parse(localStorage.getItem('emile.evenements.v1') || '[]'));
  const champs = nom => evenements.filter(e => e.nom === nom).map(e => e.champs);
  expect(champs('mission_terminee')).toEqual([expect.objectContaining({ module: id, obtenue: true })]);
  if (variante) expect(champs('variante_mail')).toEqual([{ variante }]);

  await page.getByRole(id === 'm-chasse' ? 'button' : 'link', {
    name: 'Retour au bureau', exact: true
  }).click();
  await expect(badge).toHaveClass(/earned/);
  const lienAuRetour = variante && await page.locator('.pilotes-v2 a').first().getAttribute('href');
  await page.reload();
  await expect(badge).toHaveClass(/earned/);
  const progression = await page.evaluate(() => JSON.parse(localStorage.getItem('emile.progression.v1')));
  expect(progression.done).toContain(id);
  expect(progression.stampedAt[id]).toBeGreaterThan(0);
  return lienAuRetour;
}

test('m-chasse · corriger le compte rendu et valider les trois contrôles', async ({ page }) => {
  const { badge, tampon } = await bureau(page, 'm-chasse');
  await badge.getByRole('button').click();
  const suite = page.locator('.report-nav .primary');
  await suite.click();
  for (const texte of ["n'inclus jamais", "N'ajoute rien", 'Sépare :', 'Garde les réserves']) {
    await page.locator('.report-cards button').filter({ hasText: texte }).click();
  }
  await suite.click();
  for (const texte of ['1 %', '2 jours, facturés']) {
    await page.locator('button.red-pen').filter({ hasText: texte }).click();
  }
  await suite.click();
  await expect(page.locator('.sent')).toHaveText('Envoyé sans surprise');
  await suite.click();
  const controles = page.locator('.report-check input');
  await expect(controles).toHaveCount(3);
  for (const controle of await controles.all()) await controle.check();
  await suite.click();
  await expect(page.locator('.report-stamp')).toContainText(tampon);
  await verifierFin(page, 'm-chasse', badge);
});

// Chaque étape désigne le bouton de sortie de l’écran et les cartes à toucher
// avant de l’utiliser (data-choice, dans l’ordre des gestes).
const parcours = {
  'm-devin': [
    ['Compléter le volume', 0], ['Relire la fiche', 0], ['Ouvrir la plaquette'],
    ['Vérifier le volume', 1], ['Déposer au service qualité', 1], ['Voir le résultat']
  ],
  'm-rapide': [
    ['Préparer le planning', 0], ['Traiter la date', 1], ['Examiner le planning', 2],
    ['Préparer le contrôle'], ['Voir les besoins', 0], ['Consulter la date', 0],
    ['Transmettre à la régie'], ['Voir le résultat']
  ],
  'm-assemble': [
    ['Envoyer à 140 clients'], ['Ajouter un garde-fou'], ['Renvoyer à 140 clients', 2], ['Voir le résultat']
  ],
  'm-collable': [
    ['Coller dans l’assistant RH →', 0, 1, 3, 5], ['Voir le résultat']
  ],
  'm-recherche': [
    ['Lire le rapport', 0],
    ['Ouvrir la source'], ['Lire la fiche 2', 1],
    ['Ouvrir la source'], ['Lire la fiche 3', 0],
    ['Ouvrir la source'], ['Lire la fiche 4', 1],
    ['Ouvrir la source'], ['Relire la diapo', 0],
    ['Présenter'], ['Voir le résultat']
  ],
  'm-skills': [
    ['Tester le mail'], ['Changer l’étiquette'], ['Tester le rapport', 2],
    ['Tester le mail'], ['Tester le point de la semaine'], ['Comparer les sorties'], ['Voir le résultat']
  ],
  'm-sousagents': [
    ['Lancer en parallèle', 0], ['Cadrer la lecture'], ['Relancer Orme', 1],
    ['Ouvrir le devis Orme'], ['Comparer les offres', 2], ['Voir le résultat', 0]
  ],
  'm-fil': [
    ['Extrait suivant', 1], ['Extrait suivant', 0], ['Faire le point', 1], ['Voir le résultat']
  ],
  'm-mes-mots': [
    ['Contrôler l’exemple', 0], ['Relire ensemble', 0, 1], ['Voir le résultat']
  ],
  'm-ton-metier': [['Relire le brouillon', 1, 2, 3], ['Voir le bilan']],
  'm-sans-ia': [['Relire le plan'], ['Voir le bilan']],
  'm-rapprochement': [
    // Chaque clic fait défiler Manquant, Conforme, Doublon possible.
    ['Pointer les lignes'], ['Recompter au tableur', 0, 0, 1, 2, 2, 2], ['Voir le bilan']
  ]
};

for (const [id, etapes] of Object.entries(parcours)) {
  test(id + ' · du bureau au tampon', async ({ page }) => {
    const { badge, tampon } = await bureau(page, id);
    await badge.getByRole('link').click();
    const suite = page.locator('.short-nav .primary');
    await expect(suite).toBeVisible();
    while (await suite.innerText() === 'Suivant') await suite.click();
    await expect(suite).toHaveText('Commencer');
    await suite.click();

    if (id === 'm-sans-ia') {
      const outils = ['Tableur', 'Site officiel du salon', 'Procédure interne', 'Karim, seul habilité'];
      for (const [i, label] of outils.entries()) {
        await page.locator('[data-task="' + i + '"]').selectOption({ label });
      }
    }
    for (const [action, ...choix] of etapes) {
      await test.step(action, async () => {
        await expect(suite).toHaveText(action);
        for (const i of choix) await page.locator('[data-choice="' + i + '"]').click();
        await expect(suite).toBeEnabled();
        await suite.click();
      });
    }
    await expect(page.locator('.screen-stamp')).toHaveText(tampon);
    // Les missions du lot A titrent leur dernier écran « À toi ».
    for (const titre of ['Ton score', 'Ton outil', /^(Essaie-le pour de vrai|À toi)$/]) {
      await expect(page.locator('.short-stage h1')).toHaveText(titre);
      await suite.click();
    }
    await verifierFin(page, id, badge);
  });
}

for (const [variante, fichier] of [['fiche', 'reformule-fiche.html'], ['logiciel', 'reformule-v2.html']]) {
  test('m-reformule · ' + variante + ' forcée jusqu’au retour au bureau', async ({ page }) => {
    const { badge } = await bureau(page, 'm-reformule', variante);
    const pilote = page.locator('.pilotes-v2 a').first();
    const destination = '../missions/' + fichier;
    await expect(pilote).toHaveAttribute('href', destination);
    await expect(badge.getByRole('link')).toHaveAttribute('href', destination);
    await pilote.click();
    await expect(page).toHaveURL(url => url.pathname === '/missions/' + fichier);
    const clic = name => page.getByRole('button', { name, exact: true }).click();
    if (variante === 'fiche') {
      await page.locator('#composer').click();
      await page.locator('#piece').check();
      await page.locator('[value=accord]').check();
      await page.locator('#inserer').click();
      await page.locator('#envoyer').click();
      await page.locator('#ouvrir').click();
      await expect(page.locator('#reponse')).toContainText('Confirmé');
      await page.locator('#prevenir').click();
    } else {
      await clic('Composer ma demande');
      await page.getByLabel('Joindre la note du quai').check();
      await clic('Obtenir un accord');
      await clic('Insérer le brouillon');
      await clic('Envoyer →');
      await clic('Ouvrir la réponse du fournisseur');
      await clic('Prévenir la réception');
      await expect(page.getByRole('textbox', { name: 'Ta réponse' })).toHaveValue(/confirme la livraison à 16 h/);
      await clic('Envoyer →');
    }
    await expect(page.locator('#fin')).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname === '/missions/' + fichier);
    const retour = await verifierFin(page, 'm-reformule', badge, variante);
    expect(retour, 'Version proposée au retour au bureau').toBe(destination);
  });
}
