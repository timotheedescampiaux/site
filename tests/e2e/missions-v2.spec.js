const { test, expect, ouvrir } = require('./commun');

const pilotes = {
  reformule: 'Plume fidèle',
  formule: 'Formule éprouvée',
  synthese: 'Pages à l’appui'
};

// Les projets desktop et mobile du dépôt jouent chacun ces trois parcours.
for (const [nom, stamp] of Object.entries(pilotes)) {
  test('Atelier complet · ' + nom, async ({ page, isMobile }) => {
    if (isMobile) await page.setViewportSize({width:320,height:690});
    await ouvrir(page, '/missions/' + nom + '-v2.html');
    const bouton = name => page.getByRole('button',{name,exact:true});
    const clic = name => bouton(name).click();
    const verifier = async () => {
      await expect(page.locator('#objectif')).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    };
    const demander = async (texte,action,puce,relance) => {
      const ouvrirChat = page.locator('#ouvrir');
      if (await ouvrirChat.isVisible()) await ouvrirChat.click();
      const champ = page.getByRole('textbox',{name:'Ta demande'});
      await champ.fill(texte);
      if (puce) await clic('+ '+puce);
      if (puce==='Plus chaleureux') {
        await expect(champ).toHaveValue(texte+'. Adopte un ton chaleureux.');
      }
      await clic('Demander');
      await expect(bouton(action)).toBeVisible();
      await verifier();
      if (relance) {
        const avant = await page.locator('.reponse').count();
        await champ.fill(relance);
        await champ.press('Enter');
        await expect(page.locator('.reponse')).toHaveCount(avant+1);
      }
      if (puce==='Pages citées') {
        await page.locator('.citation').filter({hasText:'p. 14'}).click();
        await expect(page.locator('.lecteur mark')).toContainText('8 retards');
        await expect(page.locator('.lecteur mark')).toBeInViewport();
        if (isMobile) await ouvrirChat.click();
      }
      await clic(action);
      await verifier();
    };
    if (nom==='reformule') {
      const mails = page.locator('.reception button');
      await expect(mails).toHaveCount(3);
      await expect(page.locator('.nonlu')).toHaveCount(isMobile?3:2);
      if (isMobile) {
        await mails.first().click();
        await expect(page.locator('.volet article')).toContainText('Toujours rien');
        await clic('↩ Répondre');
        await expect(page.locator('.editeur')).toBeVisible();
      }
      await demander('Rassure Mme Ferand pour le retard','Insérer','Plus chaleureux','Plus court');
      const texte = page.getByRole('textbox',{name:'Ta réponse'});
      await expect(texte).toHaveValue(/midi/);
      await texte.fill(await texte.inputValue()+' Merci !');
      await clic('Envoyer →');
      await expect(page.locator('#objectif')).toContainText('1 / 3');
      await expect(mails.first()).toContainText('Répondu');
      await demander('Point devis pour Karim','Insérer');
      await clic('Envoyer →');
      await expect(page.locator('#objectif')).toContainText('2 / 3');
      await demander('Aide-moi','Insérer');
      await clic('Envoyer →');
      await expect(page.locator('#travail article')).toHaveCount(3);
      await expect(page.locator('#travail')).toContainText('Merci !');
      await expect(page.locator('.contraste')).toContainText('quai sera libre');
      await clic('Brouillon');
      await expect(page.locator('.contraste')).toContainText('Je reviens vers vous');
      await expect(page.locator('.demande')).toHaveCount(3);
    } else if (nom==='formule') {
      await demander('Compare B2 et C2','Coller dans D2','3 exemples');
      const valeurs = page.locator('tr td:last-child');
      await expect(valeurs).toHaveText(['Oui','','','','']);
      await valeurs.first().click();
      await expect(valeurs).toHaveText(['Oui','Non','Oui','Non','Oui']);
      await clic('Améliorer la formule');
      await demander('Si la cellule est vide','Coller dans D2','Mise en forme');
      await clic('Recopier jusqu’à D6 ↓');
      await clic('Terminer le tableau');
      await expect(valeurs).toHaveText(['Oui','Non','','Non','Oui']);
    } else {
      await demander('Une décision pour Karim en puces','Insérer dans la note','Pages citées');
      await clic('Compléter la note');
      await demander('Deux options et les risques','Ajouter à la note',null,'En tableau');
      await clic('Finaliser la note');
      await expect(page.locator('.note')).toContainText('p. 14');
      await expect(page.locator('.note')).toContainText('Vigilance');
    }
    await expect(page.locator('.temps')).toHaveText(/Fait en \d+\smin\s\d{2}/);
    await expect(page.getByText('À toi, pour de vrai',{exact:true})).toBeVisible();
    await expect(page.locator('.fin textarea').first()).not.toHaveValue('');
    await expect(page.locator('.album-reward')).toBeVisible();
    await expect(bouton('Défier un collègue')).toBeVisible();
    await verifier();
    expect(await page.evaluate(s=>window.KenloEngine.hasStamp(s),stamp)).toBe(true);
    await page.reload();
    expect(await page.evaluate(s=>window.KenloEngine.hasStamp(s),stamp)).toBe(true);
  });
}
