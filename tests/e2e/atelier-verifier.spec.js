const { test: base, expect, largeur, ouvrir } = require('./commun');

const chemin = '/missions/atelier-verifier.html';
const cle = 'emile:atelier:verifier:v1';
const etat = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), cle);
const bouton = (page, name) => page.getByRole('button', { name, exact: true });
const agir = (page, nom) => bouton(page, nom).click();
const radio = (page, code) => page.locator('input[type=radio][value="' + code + '"]');
const titre = page => page.locator('#feuille > h2');
const brouillon = ['A1', 'B2', 'C1', 'D3', 'E2', 'F1'];

const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    // La feuille ne doit charger que ses ressources statiques locales.
    const envois = [];
    await page.route('**/*', route => {
      const r = route.request();
      const url = new URL(r.url());
      if (url.origin === baseURL && !url.search && r.method() === 'GET' &&
          ['document', 'script', 'stylesheet', 'font', 'image'].includes(r.resourceType())) {
        return route.continue();
      }
      envois.push(r.resourceType());
      return route.abort();
    });
    page.on('websocket', () => envois.push('websocket'));
    await use(page);
    expect(envois).toEqual([]);
  }
});

test('Capsule au clavier, pauses, fin, relecture et destruction', async ({ page }) => {
  const origine = new Date('2026-01-01T12:00:00Z');
  await page.clock.install({ time: origine });
  await ouvrir(page, chemin);
  await page.clock.pauseAt(new Date(origine.getTime() + 60000));
  const temps = page.locator('.capsule-temps');
  const touche = key => page.keyboard.press(key);
  await touche('Tab');
  await expect(page.getByRole('link', { name: 'Retour au bureau' })).toBeFocused();
  await touche('Tab');
  await expect(bouton(page, 'Lire la capsule · 1 min 30')).toBeFocused();
  await touche('Enter');
  await page.clock.fastForward(5500);
  await expect(bouton(page, 'Pause')).toBeFocused();
  await touche('Space');
  const dessin = page.locator('.capsule-dessin');
  const trace = await dessin.innerHTML();
  await page.clock.fastForward(12000);
  await expect(temps).toHaveText('0:05 / 1:30');
  expect(await dessin.innerHTML()).toBe(trace);
  await agir(page, 'Reprendre');
  await page.clock.fastForward(6000);
  await expect(dessin).toContainText('Registre · 100 demandes reçues');
  await page.getByText('Lire la transcription', { exact: true }).click();
  const plans = await page.evaluate(() => AtelierVerifier.plans);
  await expect(page.locator('.capsule-transcription li')).toHaveText(
    plans.map(p => [...p.lignes, p.sousTitre].join('')));
  await page.clock.fastForward(10000);
  await expect(temps).toHaveText('0:11 / 1:30');
  await agir(page, 'Reprendre');
  await expect(page.locator('.capsule-transcription ol')).toBeHidden();
  // Chromium sans interface ne masque pas toujours l’onglet en arrière-plan.
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.clock.fastForward(30000);
  await expect(temps).toHaveText('0:11 / 1:30');
  await agir(page, 'Reprendre');
  await page.clock.fastForward(79000);
  await expect(temps).toHaveText('1:30 / 1:30');
  await expect(bouton(page, 'Lire le dossier')).toBeVisible();
  await agir(page, 'Relire depuis le début');
  await expect(temps).toHaveText('0:00 / 1:30');
  await page.clock.fastForward(2000);
  await expect(temps).toHaveText('0:02 / 1:30');
  const ancien = await temps.elementHandle();
  await agir(page, 'Passer au dossier');
  await page.clock.fastForward(91000);
  await expect(page.locator('.capsule-lecteur')).toHaveCount(0);
  expect(await ancien.textContent()).toBe('0:02 / 1:30');
  await expect(page.locator('#statut')).toHaveText('A · Journal du téléphone');
  await touche('Tab');
  await expect(radio(page, 'P')).toBeFocused();
  await touche('Space');
  await touche('Tab');
  await expect(bouton(page, 'Préparer la note')).toBeFocused();
  await touche('Enter');
  await expect(titre(page)).toBeFocused();
});

test('Mouvement réduit · plans fixes et passage en fin de lecture', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.install();
  await ouvrir(page, chemin);
  await agir(page, 'Lire la capsule · 1 min 30');
  await expect(page.locator('.capsule-trait path')).toHaveCSS('stroke-dashoffset', /^0(px)?$/);
  await page.clock.fastForward(11000);
  await expect(page.locator('.capsule-dessin')).toHaveAttribute('data-motif', 'registre');
  await page.clock.fastForward(80000);
  await agir(page, 'Lire le dossier');
  await expect(page.locator('.parcours-source h3').first()).toBeFocused();
});

async function choisir(page, code) {
  const choix = radio(page, code);
  await choix.check();
  await expect(choix.locator('..').locator('strong')).toBeVisible();
}

async function preparer(page, demandes) {
  await ouvrir(page, chemin);
  await expect(page.locator('.parcours-source h3')).toHaveText('A · Journal du téléphone');
  await agir(page, 'Passer au dossier');
  await expect(page.locator('.parcours-source h3').first()).toBeFocused();
  const actions = ['Préparer la note', 'Demander une vérification', 'Réécrire pour les équipes'];
  const suites = ['Examiner la première phrase', 'Préparer la réécriture', 'Composer ma note'];
  const tours = await page.evaluate(() => AtelierVerifier.tours);
  for (const [i, code] of demandes.entries()) {
    await largeur(page);
    await expect(page.locator('input:checked')).toHaveCount(0);
    await expect(bouton(page, actions[i])).toBeHidden();
    await choisir(page, code);
    await agir(page, actions[i]);
    await expect(titre(page)).toBeFocused();
    const option = tours[i].options.find(o => o.code === code);
    await expect(page.locator('#feuille > .parcours-resultat p').last()).toHaveText(option.production);
    await expect(page.locator('#feuille > p').last()).toHaveText(option.retour);
    await largeur(page);
    await agir(page, suites[i]);
  }
}

async function inscrire(page, code, suite) {
  await choisir(page, code);
  await agir(page, 'Inscrire cette ligne');
  await expect(titre(page)).toBeFocused();
  await agir(page, suite);
}

async function composer(page, codes) {
  for (const [i, code] of codes.entries()) {
    await expect(page.locator('#feuille > .parcours-source').first()).toBeVisible();
    await expect(page.locator('input:checked')).toHaveCount(0);
    await largeur(page);
    await inscrire(page, code, i === 5 ? 'Relire ma note' : 'Ligne suivante');
  }
  const lignes = await page.evaluate(choix => AtelierVerifier.note.groupes.map(
    (g, i) => g.options.find(o => o.code === choix[i]).texte), codes);
  await expect(page.locator('.apercu p')).toHaveText(lignes);
  await largeur(page);
}

async function deposerBrouillon(page) {
  await preparer(page, ['P', 'V', 'Y']);
  await composer(page, brouillon);
  const lignes = await page.locator('.apercu p').allTextContents();
  await agir(page, 'Déposer la note');
  await expect(titre(page)).toHaveText('À reprendre');
  await expect(page.locator('#feuille > p.document')).toHaveText(lignes.filter((_, i) => i !== 4));
  await expect(page.locator('.parcours-participation')).toHaveText('Participation enregistrée · À la source');
}

async function reussir(page, initial, objection) {
  const note = page.locator('.apercu');
  await expect(note).not.toContainText(/relève|240|réservée/i);
  const lignes = await note.locator('p').allTextContents();
  await agir(page, 'Déposer la note');
  await expect(titre(page)).toHaveText('Dossier réglé');
  await page.reload();
  await expect(page.locator('.parcours-participation')).toHaveCount(1);
  expect(await etat(page)).toMatchObject({ participation: true, note: { initial, courant: true } });
  await agir(page, 'Lire le débrief');
  await expect(page.locator('#feuille > .document p')).toHaveText(lignes.join(' '));
  await expect(page.locator('#feuille > p strong').first()).toHaveText(objection);
  await largeur(page);
}

test('P/V/Y · cinq corrections, reçu conservé et participation unique', async ({ page, isMobile }) => {
  if (isMobile) await page.setViewportSize({ width: 320, height: 640 });
  await deposerBrouillon(page);
  await agir(page, 'Corriger la première ligne signalée');
  for (const code of ['A2', 'B1', 'C3', 'D2', 'F2']) {
    const i = 'ABCDEF'.indexOf(code[0]);
    if (i) await bouton(page, 'Modifier cette ligne').nth(i).click();
    await expect(radio(page, brouillon[i])).toBeChecked();
    await inscrire(page, code, 'Relire ma note');
    if (!i) await page.reload();
    await expect(page.getByText('Version déposée · Modifications en cours', { exact: true })).toBeVisible();
    expect((await etat(page)).note.depot.A).toBe('A1');
  }
  await reussir(page, false, 'Si le téléphone proteste.');
});

test('Q/W/Z · note réglée au premier dépôt', async ({ page, isMobile }) => {
  if (isMobile) await page.setViewportSize({ width: 390, height: 780 });
  await preparer(page, ['Q', 'W', 'Z']);
  await composer(page, ['A2', 'B3', 'C3', 'D2', 'E1', 'F2']);
  await reussir(page, true, 'Si le courrier proteste.');
});

async function recommander(page, codes) {
  const feuille = page.locator('#feuille');
  const groupes = await page.evaluate(() => AtelierVerifier.transfert.groupes);
  const options = groupes.map((g, i) => g.options.find(o => o.code === codes[i]));
  await expect(feuille.locator('fieldset')).toHaveCount(4);
  await expect(feuille).not.toContainText(/Revoir la capsule|Revoir les échanges|Lire le débrief|Voir ma fiche/);
  await largeur(page);
  for (const code of codes) {
    await choisir(page, code);
    const texte = await feuille.innerText();
    for (const groupe of groupes) {
      for (const o of groupe.options) expect(texte).not.toContain(o.retour);
    }
  }
  await expect(feuille.locator(':scope > .document p')).toHaveText(options.map(o => o.texte));
  await agir(page, 'Déposer ma recommandation');
  await expect(feuille.locator('p.document')).toHaveText(options.map(o => o.texte));
  for (const o of options) await expect(feuille).toContainText(o.retour);
  await expect(feuille.locator('.parcours-participation')).toHaveCount(0);
}

test('Transfert après échec, reprise, copie refusée et réouverture depuis le bureau', async ({ page, isMobile }) => {
  if (isMobile) await page.setViewportSize({ width: 320, height: 640 });
  await ouvrir(page, '/atelier/');
  const bilan = () => page.evaluate(() => {
    const { week, totals, parcours, next } = KenloEngine.getDashboard();
    return { week, totals, parcours, next };
  });
  const avant = await bilan();
  await deposerBrouillon(page);
  await agir(page, 'Lire le débrief');
  await expect(bouton(page, 'Revenir à ma note')).toBeVisible();
  await agir(page, 'Ouvrir le second dossier');
  const feuille = page.locator('#feuille');
  await expect(feuille).toContainText('Essai autonome · Les explications apparaîtront après le dépôt.');
  await expect(feuille.locator('input:checked, details')).toHaveCount(0);
  await expect(bouton(page, 'Déposer ma recommandation')).toBeHidden();
  const premier = ['G1', 'H1', 'I2', 'J1'];
  await recommander(page, premier);
  const verdict = 'Premier essai autonome · À reprendre';
  await expect(feuille).toContainText(verdict);
  await agir(page, 'Recomposer la recommandation');
  await expect(feuille).toContainText('Reprise après explication');
  for (const code of premier) await expect(radio(page, code)).toBeChecked();
  await recommander(page, ['G2', 'H3', 'I1', 'J4']);
  await expect(feuille).toContainText(verdict);
  await expect(feuille).toContainText('Après explication · Réussi');
  await agir(page, 'Voir ma fiche');
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async () => { throw new DOMException('', 'NotAllowedError'); } }
    });
  });
  await agir(page, 'Copier la fiche');
  await expect(feuille.getByRole('status')).toHaveText('Sélectionne le texte pour le copier.');
  const copie = feuille.locator('textarea');
  await expect(copie).toBeFocused();
  await expect(copie).toHaveJSProperty('readOnly', true);
  expect(await copie.evaluate(el => el.value.slice(el.selectionStart, el.selectionEnd))).toBe(
    await page.evaluate(() => {
      const f = AtelierVerifier.fiche;
      return [f.titre, ...f.points, f.libelle, f.demande].join('\n\n');
    }));
  await largeur(page);
  await page.getByRole('link', { name: 'Retour au bureau' }).click();
  const revoir = page.getByRole('link', { name: 'Revoir l’atelier' });
  await expect(revoir).toBeVisible();
  expect(await bilan()).toEqual(avant);
  await revoir.click();
  await expect(titre(page)).toHaveText('Avant de reprendre une phrase de l’IA');
  await expect(feuille).toContainText(verdict);
  await expect(feuille).toContainText('Après explication · Réussi');
  await expect(bouton(page, 'Revenir à ma note')).toBeVisible();
  const sauvegarde = await etat(page);
  await feuille.getByText('Revoir la capsule', { exact: true }).click();
  await expect(bouton(page, 'Lire la capsule · 1 min 30')).toBeVisible();
  await agir(page, 'Relire le débrief');
  await agir(page, 'Voir ma fiche');
  expect(await etat(page)).toEqual(sauvegarde);
});

test('Stockage bloqué · la note reste jouable en mémoire', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('', 'SecurityError'); }
    });
  });
  await deposerBrouillon(page);
  await expect(page.locator('#memoire')).toHaveText('Ta progression reste disponible tant que cette page est ouverte.');
});

test('Recomposition à 200 % et ligne altérée avant constat', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Fenêtre ordinateur de 1280 × 860 à 200 %');
  // Le zoom navigateur divise par deux les dimensions utiles en pixels CSS.
  await page.setViewportSize({ width: 640, height: 430 });
  await preparer(page, ['Q', 'W', 'Z']);
  await composer(page, ['A2', 'B3', 'C3', 'D2', 'E1', 'F2']);
  await page.locator('.apercu p').nth(3).evaluate(p => { p.textContent = 'Une relève est en discussion.'; });
  await agir(page, 'Déposer la note');
  await expect(page.locator('#feuille h3')).toHaveText('Cette ligne manque ou a changé. Choisis-la à nouveau.');
  expect(await etat(page)).toMatchObject({ participation: false, note: { initial: null } });
  await agir(page, 'Revoir la ligne');
  await expect(radio(page, 'D2')).toBeChecked();
});

test('Changer la première demande conserve la signature et rouvre la vérification', async ({ page }) => {
  await preparer(page, ['P', 'V', 'Y']);
  await inscrire(page, 'A2', 'Ligne suivante');
  await page.getByText('Revoir les échanges', { exact: true }).click();
  await agir(page, 'Quelle première lecture demandes-tu ?');
  await choisir(page, 'Q');
  await agir(page, 'Préparer la note');
  await page.reload();
  expect(await etat(page)).toMatchObject({ demandes: ['Q'], choix: { A: 'A2' } });
  await page.getByText('Revoir les échanges', { exact: true }).click();
  await expect(page.locator('details[open] .parcours-resultat')).toHaveCount(1);
  await agir(page, 'Examiner la première phrase');
  await expect(radio(page, 'V')).not.toBeChecked();
  await expect(bouton(page, 'Demander une vérification')).toBeHidden();
});
