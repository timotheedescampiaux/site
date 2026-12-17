const { test, expect, ouvrir } = require('./commun');

async function pilote(page, isMobile, nom) {
  if (isMobile) await page.setViewportSize({width:320,height:690});
  await ouvrir(page, '/missions/' + nom + '-v2.html');
  const bouton = name => page.getByRole('button',{name,exact:true});
  const clic = name => bouton(name).click();
  const verifier = async () => {
    await expect(page.locator('#objectif')).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  };
  const demander = async texte => {
    const ouvrirChat = page.locator('#ouvrir');
    if (await ouvrirChat.isVisible()) await ouvrirChat.click();
    if (await bouton('Ajuster').isVisible()) await clic('Ajuster');
    await page.getByRole('textbox',{name:'Ta demande'}).fill(texte);
    await clic('Demander');
    await verifier();
  };
  return {bouton,clic,verifier,demander};
}

async function participation(page, stamp) {
  expect(await page.evaluate(s=>window.KenloEngine.hasStamp(s),stamp)).toBe(true);
  const events = await page.evaluate(()=>JSON.parse(localStorage.getItem('emile.evenements.v1')));
  expect(events.filter(e=>e.nom==='mission_terminee')).toHaveLength(1);
  if (stamp==='Plume fidèle') {
    expect(events.filter(e=>e.nom==='variante_mail').map(e=>e.champs)).toEqual([{variante:'logiciel'}]);
    await expect(page.locator('#modele')).toHaveValue('À partir de [message], demande à [destinataire] de confirmer [créneau disponible] en tenant compte de [contrainte].');
    expect(await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage]))).not.toMatch(/jet-prive|retouche-privee/);
  } else {
    await expect(page.locator('.temps')).toHaveText(/Fait en \d+\smin\s\d{2}/);
    await expect(page.locator('.fin textarea').first()).not.toHaveValue('');
    await expect(page.locator('.album-reward')).toBeVisible();
    await expect(page.getByRole('button',{name:'Défier un collègue'})).toBeVisible();
  }
  await page.reload();
  expect(await page.evaluate(s=>window.KenloEngine.hasStamp(s),stamp)).toBe(true);
}

test('Messagerie · demande, lecture différée, correction et revanche', async ({page,isMobile})=>{
  const {clic,bouton,verifier} = await pilote(page,isMobile,'reformule');
  const mail = page.getByRole('textbox',{name:'Ta réponse'});
  const ouvrirReponse = 'Ouvrir la réponse du fournisseur';
  await expect(page.locator('.reception button')).toHaveCount(2);
  await page.locator('#jet').fill('jet-prive · ne confirme surtout pas 16 h');
  await verifier();
  await clic('Composer ma demande');
  await page.getByLabel('Joindre la note du quai').check();
  await clic('Obtenir un accord');
  await expect(page.locator('.composition [role=status]')).toContainText('note jointe');
  await clic('Insérer le brouillon');
  await expect(mail).toHaveValue(/confirmer la livraison à 16 h/);
  await clic('Envoyer →');
  await expect(page.locator('.suite:visible')).toContainText('Confirmation demandée');
  await expect(page.getByText(/Confirmé ·/)).toHaveCount(0);
  await clic('Prévenir la réception');
  await expect(mail).toHaveValue(/reste à confirmer/);
  await mail.fill('retouche-privee');
  await expect(bouton('Envoyer →')).toBeDisabled();
  await page.getByRole('combobox').selectOption('ok');
  await clic('Envoyer →');
  await expect(page.locator('#dossier')).toContainText(/déclaré.*sans avoir reçu/);
  await clic('Retour au fournisseur');
  await clic(ouvrirReponse);
  await expect(page.locator('.volet:visible article')).toContainText(/Réponse simulée.*Confirmé · Je réserve 16 h/);
  await clic('Prévenir la réception');
  await expect(mail).toHaveValue('retouche-privee');
  await expect(bouton('Envoyer →')).toBeDisabled();
  await clic('Rétablir');
  await expect(mail).toHaveValue(/confirme la livraison à 16 h/);
  await clic('Envoyer →');
  await clic('Revanche · nouvelle offre');
  await expect(page.locator('#objectif')).toContainText(/9 h ou 17 h.*15 h/);
  await clic('Composer ma demande');
  await expect(page.locator('details')).not.toHaveAttribute('open','');
  await page.getByLabel('Joindre la note du quai').check();
  await clic('Obtenir un accord');
  await page.getByLabel('Créneau à demander').selectOption('15');
  await clic('Insérer le brouillon');
  await clic('Envoyer →');
  await clic(ouvrirReponse);
  await expect(page.locator('article')).toContainText('Je ne propose pas 15 h');
  await clic('Reprendre le fournisseur');
  await clic('Modifier ma demande');
  await page.getByLabel('Créneau à demander').selectOption('17');
  await clic('Insérer le brouillon');
  await expect(mail).toHaveValue(/ouvre à 15 h.*livraison à 17 h/);
  await clic('Envoyer →');
  await clic(ouvrirReponse);
  await clic('Prévenir la réception');
  await expect(mail).toHaveValue(/confirme la livraison à 17 h/);
  await clic('Envoyer →');
  await verifier();
  await participation(page,'Plume fidèle');
});

test('Messagerie · informer, retirer la note, reprendre et déclarer', async ({page,isMobile})=>{
  const {clic,bouton} = await pilote(page,isMobile,'reformule');
  const mail = page.getByRole('textbox',{name:'Ta réponse'});
  await clic('Composer ma demande');
  const note = page.getByLabel('Joindre la note du quai');
  await note.check();
  await clic('Informer');
  await clic('Insérer le brouillon');
  await expect(mail).not.toHaveValue(/confirmer/);
  await clic('Envoyer →');
  await expect(page.locator('#dossier')).toContainText('Information envoyée');
  await clic('Reprendre le fournisseur');
  await clic('Modifier ma demande');
  await note.uncheck();
  await clic('Obtenir un accord');
  await clic('Insérer le brouillon');
  await expect(mail).not.toHaveValue(/16 h/);
  await clic('Envoyer →');
  await clic('Ouvrir la réponse du fournisseur');
  await expect(page.locator('article')).toContainText('Quel créneau dois-je réserver ?');
  await clic('Reprendre le fournisseur');
  await mail.fill('retouche-privee');
  await clic('Modifier ma demande');
  await note.check();
  page.once('dialog',dialog=>dialog.dismiss());
  await clic('Insérer le brouillon');
  await expect(mail).toHaveValue('retouche-privee');
  await expect(bouton('Envoyer →')).toBeDisabled();
  await page.getByRole('combobox').selectOption('16');
  await clic('Envoyer →');
  await clic('Ouvrir la réponse du fournisseur');
  await expect(page.locator('article')).toContainText(/Confirmé.*résultat déclaré/);
  await clic('Prévenir la réception');
  await clic('Envoyer →');
  await participation(page,'Plume fidèle');
});

test('Tableur · recopie, cas vide, essai et annulation', async ({page,isMobile})=>{
  const {clic,demander} = await pilote(page,isMobile,'formule');
  const valeurs = page.locator('tr td:last-child');
  await demander('Compare B2 et C2');
  await clic('Coller dans D2');
  await expect(valeurs).toHaveText(['Oui','','','','']);
  await valeurs.first().click();
  await expect(valeurs).toHaveText(['Oui','Non','Oui','Non','Oui']);
  await demander('Si B est vide laisse D vide');
  await clic('Coller dans D2');
  await expect(valeurs).toHaveText(['Oui','Non','','Non','Oui']);
  await clic('Tester un arrivage');
  await expect(page.locator('.pense')).toContainText(/Vide → en attente.*0 → Oui.*5 → Non/);
  await clic('Fermer l’essai');
  await expect(valeurs).toHaveText(['Oui','Non','','Non','Oui']);
  await clic('Annuler');
  await expect(valeurs).toHaveText(['Oui','Non','Oui','Non','Oui']);
  await demander('Merci');
  await clic('Coller dans D2');
  await clic('Terminer le tableau');
  await expect(valeurs).toHaveText(['Oui','Non','','Non','Oui']);
  await participation(page,'Formule éprouvée');
});

test('Tableur · condition dès le premier essai',async ({page,isMobile})=>{
  const {clic,demander} = await pilote(page,isMobile,'formule');
  await demander('Si le stock manque, laisse la case vide');
  await clic('Coller dans D2');
  await clic('Recopier jusqu’à D6 ↓');
  await expect(page.locator('#objectif')).toContainText('5 / 5');
  await clic('Terminer le tableau');
  await expect(page.locator('tr td:last-child')).toHaveText(['Oui','Non','','Non','Oui']);
});

test('Document · retouche, retour aux deux citations et annulation', async ({page,isMobile})=>{
  const {clic,demander} = await pilote(page,isMobile,'synthese');
  await demander('En une page avec deux options sans sources');
  await expect(page.locator('.reponse .citation')).toHaveCount(0);
  await clic('Insérer dans la note');
  const budget = page.getByLabel('Note de décision · budget');
  await budget.fill('À revoir jeudi.');
  await demander('Cite les pages');
  for (const zone of ['.reponse','.note']) {
    const lien = page.locator(zone+' .citation').filter({hasText:'p. 14'});
    await lien.click();
    await expect(page.locator('.lecteur mark')).toContainText('8 retards');
    await expect(page.locator('.lecteur mark')).toBeInViewport();
    await clic('Retour au passage');
    await expect(lien).toBeFocused();
    if (zone==='.reponse') await clic('Insérer dans la note');
  }
  await expect(budget).toHaveValue('À revoir jeudi.');
  await clic('Remplacer ce passage · budget');
  await expect(budget).toHaveValue(/120/);
  await clic('Annuler');
  await clic('Finaliser la note');
  await expect(page.locator('.note')).toContainText('À revoir jeudi.');
  await participation(page,'Pages à l’appui');
});
