const { test, expect, ouvrir, largeur } = require('./commun');

async function pilote(page, isMobile, fichier, reprise) {
  if (isMobile) await page.setViewportSize({width: reprise ? 390 : 320, height: 690});
  await ouvrir(page, '/missions/' + fichier + '.html');
  const feuille = page.locator('.parcours-guide');
  const travail = feuille.locator('.parcours-travail');
  const recu = feuille.locator('.parcours-recu');
  const resultat = travail.locator('.parcours-resultat');
  const essai = recu.locator('.parcours-essai');
  const bouton = name => feuille.getByRole('button', {name, exact:true});
  const activer = cible => isMobile ? cible.tap() : cible.click();
  const clic = async name => {
    expect(await feuille.locator("button:not(.second):visible").count()).toBeLessThanOrEqual(1);
    await activer(bouton(name));
  };
  const choisir = texte => activer(feuille.locator('label:visible').getByText(texte, {exact:true}));
  async function etape(n) {
    const phases = ['Choisis ce qui compte', 'Fais produire', 'Utilise le résultat'];
    await expect(feuille.locator('.parcours-etape')).toHaveText('Étape ' + n + ' sur 3 · ' + phases[n-1]);
    await expect(recu).toBeHidden();
    await largeur(page);
  }
  async function production() {
    await etape(3);
    await expect(resultat.locator('h3')).toHaveText('Production de l’Assistant');
    await expect(resultat.locator('h3')).toBeFocused();
    await expect(travail.locator('.parcours-production .parcours-source h3')).toHaveText('À partir de');
  }
  async function participation(id, score) {
    const events = await page.evaluate(() => JSON.parse(localStorage.getItem('emile.evenements.v1') || '[]'));
    const champs = nom => events.filter(e => e.nom === nom).map(e => e.champs);
    expect(champs('mission_debut')).toEqual([{module:id}]);
    expect(champs('mission_terminee')).toEqual(score === undefined ? [] : [
      {module:id, score, total:1, obtenue:true}
    ]);
    if (id === 'm-reformule') {
      expect(champs('variante_mail')).toEqual([{variante:fichier === 'reformule-fiche' ? 'fiche' : 'logiciel'}]);
    }
  }
  async function constat(message, regle = true) {
    await expect(recu.locator('h2')).toHaveText(regle ? 'Dossier réglé' : 'À reprendre');
    await expect(recu.locator('h2')).toBeFocused();
    await expect(recu).toContainText(message);
    await expect(recu.locator('.parcours-participation')).toContainText('Participation enregistrée');
    const stamp = await recu.locator('.parcours-participation strong').innerText();
    expect(await page.evaluate(s => KenloEngine.hasStamp(s), stamp)).toBe(true);
    await expect(essai).toHaveCount(regle ? 1 : 0);
    if (regle) {
      await expect(recu).toContainText('Tu sais maintenant');
      await expect(recu.locator('textarea')).toHaveJSProperty('readOnly', true);
      await expect(recu.locator('textarea')).not.toHaveValue('');
    } else await expect(recu).not.toContainText('Tu sais maintenant');
    await largeur(page);
  }
  await expect(feuille).toContainText('5 min · Simulation locale');
  await expect(feuille.locator('input:checked, textarea')).toHaveCount(0);
  await etape(1);
  return {travail, resultat, essai, bouton, clic, choisir, etape, production, participation, constat};
}

async function rediger(p, accord) {
  await p.etape(2);
  await expect(p.travail).toContainText('Note lue par l’Assistant · Aucun fichier joint au mail');
  await expect(p.bouton('Rédiger le mail')).toBeHidden();
  await p.choisir(accord ? 'Un accord pour 16 h' : 'Un accusé de lecture');
  await expect(p.travail).toContainText(accord
    ? 'Demande de confirmer la livraison à cette heure.' : 'Demande un accusé de lecture.');
  await p.clic('Rédiger le mail');
  await p.production();
  await expect(p.resultat).toContainText('Brouillon · Rien envoyé');
  await expect(p.resultat).toContainText('Bonjour, le quai est libre à 16 h. ' + (accord
    ? 'Pouvez-vous confirmer la livraison à cette heure ? Merci !'
    : 'Pouvez-vous me dire si vous avez lu ce message ? Merci !'));
}

async function fournisseur(p, accord) {
  await rediger(p, accord);
  await p.clic('Envoyer au fournisseur');
  await expect(p.travail).toContainText('Demande envoyée · En attente');
  await p.clic('Lire sa réponse');
  await expect(p.travail).toContainText(accord ? 'Je réserve 16 h.' : 'Message lu. Aucun créneau réservé.');
  await expect(p.travail).not.toContainText('Nous pouvons livrer');
  await expect(p.bouton('Rédiger la consigne')).toBeHidden();
}

async function reception(p, confirme) {
  await p.choisir(confirme ? 'Horaire confirmé' : 'Accord en attente');
  await p.clic('Rédiger la consigne');
  await p.production();
  await expect(p.resultat).toContainText(confirme
    ? 'Le fournisseur a confirmé la livraison à 16 h. Préparez le quai pour cette heure.'
    : 'Livraison envisagée à 16 h. Attendez la confirmation avant de préparer le quai.');
  await p.clic('Envoyer à la réception');
}

async function casCourrier(p, reprise) {
  await p.essai.locator('summary').click();
  await expect(p.essai).toHaveJSProperty('open', true);
  await expect(p.essai.locator('legend')).toHaveText([
    'Nouvelle livraison · Offre à 9 h ou 17 h. Le quai ouvre à 15 h. Quelle heure faire confirmer ?',
    'Avant la réponse, quel statut annoncer ?'
  ]);
  await p.choisir('17 h');
  await expect(p.bouton('Vérifier')).toBeHidden();
  await expect(p.essai).not.toHaveAttribute('data-premier-essai');
  if (reprise) {
    await p.choisir('Confirmé');
    await p.clic('Vérifier');
    await expect(p.essai).toContainText('Une demande ne réserve pas le quai.');
  }
  await p.choisir('En attente');
  await p.clic('Vérifier');
  await expect(p.essai.getByRole('status')).toHaveText('17 h est possible. L’accord reste à obtenir.');
  await expect(p.essai).toHaveAttribute('data-premier-essai', reprise ? 'erreur' : 'reussi');
  await p.participation('m-reformule', reprise ? 0 : 1);
}

for (const accord of [true, false]) for (const confirme of [true, false]) {
  const reprise = !accord || !confirme;
  test('Messagerie · ' + (accord ? 'réservation' : 'lecture') + (confirme ? ' / confirmée' : ' / en attente'), async ({page,isMobile}) => {
    const p = await pilote(page, isMobile, 'reformule-v2', reprise);
    await p.clic('Donner la note à l’Assistant');
    await fournisseur(p, accord);
    await p.participation('m-reformule');
    await reception(p, confirme);
    if (!accord) {
      if (confirme) {
        await p.constat('L’équipe prépare le quai à 16 h sans réservation.', false);
        await p.participation('m-reformule', 0);
        await p.clic('Rectifier le message');
        await p.production();
        await expect(p.resultat).toContainText('Attendez la confirmation avant de préparer le quai.');
        await p.clic('Envoyer à la réception');
      }
      await p.constat('L’équipe attend. Le créneau reste à réserver.', false);
      await p.participation('m-reformule', 0);
      await p.clic('Demander une confirmation');
      await expect(page.locator('details').filter({hasText:'Échanges passés'})).toContainText('Message lu. Aucun créneau réservé.');
      await fournisseur(p, true);
    } else if (!confirme) {
      await p.constat('Le fournisseur a réservé 16 h, mais l’équipe attend encore.', false);
      await p.participation('m-reformule', 0);
      await p.clic('Corriger la consigne');
      await p.etape(3);
      await expect(p.travail).toContainText('Je réserve 16 h.');
    }
    if (reprise) await reception(p, true);
    await p.constat('Réception prévenue · L’équipe préparera le quai à 16 h.');
    await casCourrier(p, reprise);
  });
}

for (const reprise of [false, true]) {
  const mode = reprise ? 'après correction' : 'réussite directe';
  test('Fiche · ' + mode, async ({page,isMobile}) => {
    const p = await pilote(page, isMobile, 'reformule-fiche', reprise);
    await p.clic('Donner la note à l’Assistant');
    if (reprise) {
      await rediger(p, false);
      await p.clic('Comparer avec l’exemple');
      await expect(p.travail).toContainText('Tu sauras si le message a été lu. L’heure restera à réserver.');
      await expect(p.travail.locator('input')).toHaveCount(0);
      await p.participation('m-reformule');
      await p.clic('Changer la demande');
    }
    await rediger(p, true);
    await expect(page.getByRole('button', {name:/Envoyer/})).toHaveCount(0);
    await p.clic('Comparer avec l’exemple');
    await expect(p.travail).toContainText('Les deux questions demandent de réserver 16 h.');
    if (reprise) {
      await p.choisir('16 h confirmé');
      await p.clic('Vérifier ma consigne');
      await p.constat('Seul l’exemple contient un accord. Ton brouillon n’est pas parti.', false);
      await p.participation('m-reformule', 0);
      await p.clic('Revoir ma consigne');
      await p.etape(3);
    }
    await p.choisir('16 h envisagé, accord attendu');
    await p.clic('Vérifier ma consigne');
    await expect(p.travail.locator('.parcours-source')).toContainText('Accord reçu');
    await expect(p.travail).toContainText('Ton dossier · Brouillon sans envoi');
    await p.constat('Fiche prête · Accord demandé dans le brouillon, aucun créneau réservé.');
    await casCourrier(p, reprise);
  });

  test('Tableur · ' + mode, async ({page,isMobile}) => {
    const p = await pilote(page, isMobile, 'formule-v2', reprise);
    const valeurs = p.travail.locator('table:visible td:last-child');
    if (reprise) {
      await p.clic('Compter zéro');
      await p.etape(2);
      await expect(p.travail).toContainText('Rubans · Achat proposé');
      await p.clic('Écrire la formule');
      await p.production();
      await expect(p.resultat.locator('code')).toHaveText('=SI(B2<C2;"Oui";"Non")');
      await p.clic('Recopier jusqu’en D6');
      await expect(valeurs.nth(2)).toHaveText('Oui');
      await expect(p.travail).toContainText('Les rubans sont ajoutés sans inventaire.');
      await expect(p.bouton('Préparer la commande')).toBeHidden();
      await p.participation('m-formule');
      await p.clic('Revoir la règle du stock manquant');
      await p.etape(1);
      await expect(p.travail.locator('details table tr')).toHaveCount(6);
    }
    await p.clic('Attendre le relevé');
    await p.etape(2);
    await expect(p.travail).toContainText('Si le stock manque, laisse la réponse vide.');
    await p.clic('Écrire la formule');
    await p.production();
    await expect(p.resultat.locator('code')).toHaveText('=SI(ESTNUM(B2);SI(B2<C2;"Oui";"Non");"")');
    await p.clic('Recopier jusqu’en D6');
    const attendus = ['Oui','Non','','Non','Oui'];
    await expect(valeurs).toHaveText(attendus);
    await expect(valeurs.nth(2)).toHaveAttribute('title', '=SI(ESTNUM(B4);SI(B4<C4;"Oui";"Non");"")');
    await largeur(page);
    await expect(p.bouton('Préparer la commande')).toBeHidden();
    await p.clic('Tester un arrivage');
    for (const ligne of ['Stock inconnu → En attente','Stock 0 → Oui','Stock 5 → Non']) {
      await expect(p.travail).toContainText(ligne);
    }
    await expect(valeurs).toHaveText(attendus);
    await p.participation('m-formule');
    await p.clic('Préparer la commande');
    await p.constat('Commande prête · Stylos et Pochettes. Rubans en attente du relevé.');
    await p.essai.locator('summary').click();
    await p.choisir('Oui');
    await p.clic('Vérifier');
    await expect(p.essai).toContainText('Oui. Zéro est une quantité connue, inférieure à 3.');
    await p.participation('m-formule', 1);
  });

  test('Document · ' + mode, async ({page,isMobile}) => {
    const p = await comparaison(page, isMobile, reprise);
    if (reprise) {
      await p.choisir('On observe 8 retards sur 100 partout.');
      await p.clic('Insérer la conclusion');
      await expect(p.travail).toContainText('Un seul secteur a été testé. Les autres restent à étudier.');
      await expect(p.bouton('Déposer la note')).toBeHidden();
      await p.participation('m-synthese');
      await p.clic('Préciser le périmètre');
      await p.etape(3);
      await expect(p.resultat).not.toContainText('partout');
    }
    await conclure(p);
    await p.clic('Déposer la note');
    await p.constat('Note déposée · La direction peut comparer les deux options et retrouver les 8 retards page 14.');
    await p.essai.locator('summary').click();
    await p.choisir('25');
    await p.clic('Vérifier');
    await expect(p.essai).toContainText('150 € moins 120 € laissent 30 € par semaine.');
    await p.participation('m-synthese', 1);
  });
}

async function comparaison(page, isMobile, reprise) {
  const p = await pilote(page, isMobile, 'synthese-v2', reprise);
  await p.choisir(reprise ? 'Résumer les faits' : 'Comparer deux options');
  await p.etape(2);
  await expect(p.bouton('Préparer la note')).toBeHidden();
  await p.clic('Ajouter les références');
  if (reprise) {
    await p.clic('Préparer la note');
    await p.production();
    await expect(p.resultat).toContainText('Retards · 18 sur 100 actuellement (p. 6), 8 sur 100 pendant l’essai (p. 14).');
    await expect(p.bouton('Déposer la note')).toBeHidden();
    await p.clic('Faire ressortir les deux options');
    await p.etape(2);
    await expect(p.travail.getByText('Voir le résumé')).toBeVisible();
  }
  await expect(p.travail).toContainText('Sources prévues · p. 6, 14, 25 et 37');
  await p.clic('Préparer la note');
  await p.production();
  await expect(p.resultat.locator('button')).toHaveText(['p. 6','p. 14','p. 25','p. 37']);
  await p.clic('p. 14');
  await expect(p.resultat.getByRole('status')).toContainText('Avec le second passage, 8 retards pour 100 colis.');
  await expect(p.bouton('Déposer la note')).toBeHidden();
  await p.clic('Vérifier les 8 retards');
  await expect(p.resultat).toContainText('p. 37 · Un seul secteur testé.');
  return p;
}

async function conclure(p) {
  await p.choisir('On observe 8 retards sur 100 sur le seul secteur testé.');
  await p.clic('Insérer la conclusion');
  await expect(p.bouton('Déposer la note')).toBeVisible();
}

for (const alteration of ['texte', 'renvoi']) {
  test('Document · refus du dépôt après modification du ' + alteration, async ({page,isMobile}) => {
    const p = await comparaison(page, isMobile, false);
    await conclure(p);
    if (alteration === 'texte') {
      await p.resultat.locator('u').first().evaluate(n => { n.textContent = '99 retards sur 100 colis'; });
    } else {
      // Même tâche JavaScript, avant la notification du MutationObserver.
      await p.bouton('Déposer la note').evaluate(b => {
        document.querySelector('.parcours-resultat [data-page="25"]').dataset.page = '6';
        b.click();
      });
    }
    await expect(p.bouton('Déposer la note')).toHaveCount(0);
    await p.etape(3);
    await p.participation('m-synthese');
  });
}
