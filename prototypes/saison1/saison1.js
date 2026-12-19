'use strict';
const main = document.querySelector('main');
const key = 'declic.saison1.v1';
let s = {page:'home', door:0};
let temporary = false;
try { Object.assign(s, JSON.parse(localStorage.getItem(key))); }
catch { temporary = true; }

const titles = ['Le frigo parle','Le menu mystère','Le perroquet de poche',
  'La photo qu’on croyait ratée','Vrai ou faux ?','Le coffre-fort','Le courrier qui fait peur',
  'L’hymne de la vaisselle','Panique à Rome','Le détective du dimanche + Piège à bobards',
  'Radio Canapé','Dimanche sous la pluie'];
const minutes = ['5–6','5','5–6','6–7','7','6','8','7–8','7–9','8–10','7–8','12'];
const promptText = 'À partir de ma photo ou de ma liste, énumère les ingrédients identifiés. En cas de doute, demande-moi confirmation. Propose trois dîners avec seulement ces ingrédients, sans four. Donne les étapes du plus rapide.';
const bets = ['Oui, on dîne !','Non, frigo trop vide…'];
const verdicts = ['Je garde','À retester','Pas pour moi'];
const labels = ['Ça me sert quand je sèche sur le dîner.', 'À réessayer avec des restes.', 'Je préfère improviser en cuisine.'];
const cards = [
  [0,'J’ai faim','Défi express','Assistant photo ou texte','mint'],
  [3,'Sauve ma photo','Coup de magie','Galerie avec gomme IA','sun'],
  [7,'Fais-moi rire','Création','Navigateur mobile','pink']
];
const art = [
  `<rect x="24" y="8" width="73" height="104" rx="10" fill="#fff8df"/>
  <rect x="34" y="18" width="53" height="84" rx="5" fill="#c4ecff"/>
  <path fill="#fff" d="M43 43Q37 36 47 25Q56 23 56 37Q57 44 43 43ZM65 43Q59 36 69 25Q78 23 78 37Q79 44 65 43Z"/>
  <path fill="#ffda68" d="M43 70V59L70 49L80 59V70Z"/><path d="M43 59H80M53 65h1m16 0h1"/>
  <g fill="#ff6753"><circle cx="52" cy="89" r="10"/><circle cx="72" cy="89" r="10"/></g>
  <path d="M48 78l5 4 3-5m12 1 5 4 3-5M34 44H87M34 71H87"/>
  <path fill="#fffbef" d="M25 15L5 24V102L25 109Z"/><path d="M14 49v18"/> `,
  `<path fill="#fff" d="M14 36H34L41 23H76L83 36H102V95H14Z"/>
  <path fill="#ff917d" d="M14 50H102V81H14Z"/><circle cx="58" cy="66" r="24" fill="#b59aff"/>
  <circle cx="58" cy="66" r="15" fill="#282342"/><circle cx="53" cy="60" r="5" fill="white"/><path d="M22 43h8"/> `,
  `<path fill="#b59aff" d="M18 71V56C18 1 102 1 102 56V71H91V56C91 16 29 16 29 56V71Z"/>
  <rect x="12" y="57" width="24" height="38" rx="10" fill="#fff"/><rect x="84" y="57" width="24" height="38" rx="10" fill="#fff"/>
  <path fill="#ffda68" d="M72 48V84a11 9 0 1 1-8-9V46L80 52V61L72 57Z"/> `
];
function draw(i) {
  return `<svg aria-hidden="true" viewBox="0 0 120 120" stroke="#24213e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none">${art[i]}
  <path fill="white" d="M102 6l3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/><path d="M104 88v12m-6-6h12"/></svg>`;
}
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn = (go, text, cls='') => `<button class="${cls}" data-go="${go}">${text}</button>`;
const next = (go,text) => btn(go,text,'primary');
const title = (tag,text) => `<div class="tag">${tag}</div><h1 tabindex="-1">${text}</h1>`;
const step = (n,text,back) => `<div class="row">${btn(back,'← Retour','back')}<small>Le frigo parle · ${n}/5</small></div><h1 tabindex="-1">${text}</h1>`;
const scene = `<div class="scene">${draw(0)}<p><strong>Dans le frigo</strong><br>2 œufs<br>Du fromage<br>2 tomates</p></div>`;
const due = () => s.when && !s.answered && Date.now() >= s.when;
function home(){
  return title('Saison 01   /   12 missions','On tente quoi ?') +
    (s.resume ? next(s.resume,'Reprendre · Le frigo parle →') : '') +
    `<div class="tabs row" role="group" aria-label="Envie du moment">${['Épate-moi','Facilite-moi la vie'].map((t,i)=>`<button data-go="door${i}" aria-pressed="${s.door===i}">${t}</button>`).join('')}</div>` +
    (s.door ? [0,1,2] : [1,0,2]).map(i=>{
      const [id,name,type,device,color]=cards[i];
      return `<button data-go="card${i}" class="card ${color}">${draw(i)}<span><b>${type}</b><strong>${name}</strong><small>${minutes[id]} min · ${i?'Gratuit limité':'Gratuit'}<br>${device}</small></span><i aria-hidden="true">↗</i></button>`;
    }).join('');
}
function preview(){
  const [id,,,device,color]=cards[s.preview];
  return btn('home','← Retour','back')+title('🔒 Aperçu · Mission '+(id+1),titles[id])+
    `<div class="scene ${color}">${draw(s.preview)}<p>${s.preview===1?'Efface un intrus et repère les traces de la retouche.':'Transforme ta corvée de vaisselle en tube.'}</p></div>
    <p>${device} · ${minutes[id]} min</p><p>Seule la mission du frigo est jouable dans cette démo.</p>`+next('card0','Jouer à « J’ai faim »');
}
function bet(){
  return step(1,'Le frigo parle','home')+scene+
    '<p>Un assistant peut lire une photo. Tu paries qu’il trouve un vrai dîner avec juste ça ?</p>'+
    next('bet0',bets[0])+btn('bet1',bets[1]);
}
function taste(){
  return step(2,'Démasque l’intrus','bet')+scene+
    `<div class="panel stack"><small>Réponse simulée · 3 idées</small><ol>
    <li>Tomates gratinées au fromage</li><li>Omelette aux champignons</li><li>Œufs brouillés à la tomate</li></ol></div>
    <strong>Quel ingrédient l’assistant a-t-il inventé ?</strong>`+
    (s.solved ? '<p class="panel mint">Bien vu ! Aucun champignon. Vérifie toujours la liste avant de cuisiner.</p>'+next('crisis','Choisir les tomates gratinées →') :
    btn('wrong','Les tomates')+btn('correct','Les champignons')+btn('wrong','Les œufs')+'<p role="status"></p>');
}
function crisis(){
  return step(2,'Four en panne !','taste')+
    `<div class="panel pink stack"><strong>⚡ Carte catastrophe</strong><p>Les tomates sont prêtes à gratiner… et le four vient de lâcher.</p></div>`+
    (s.adapted ? '<div class="panel stack"><h2>Tomates fondantes à la poêle</h2><ol><li>Coupe les tomates en deux, pose-les côté peau dans une poêle antiadhésive.</li><li>Couvre à feu doux jusqu’à ce qu’elles soient tendres.</li><li>Ajoute le fromage et couvre pour le faire fondre.</li></ol></div>'+next('take','Emporter la consigne →') : next('adapt','Demander une version sans four'));
}
function take(){
  return step(3,'Tu veux ça chez toi ?',s.verdict!=null?'shelf':'crisis')+
    `<div class="panel stack"><label for="prompt">Ta consigne réutilisable</label><textarea id="prompt" rows="6" readonly>${promptText}</textarea>${next('copy','Copier la consigne')}<small role="status"></small></div>
    <ol><li>Quitte la démo et ouvre l’assistant déjà installé sur ton téléphone.</li>
    <li>Dans une nouvelle discussion, colle la consigne. Ajoute une liste d’aliments ou une photo cadrée sur eux seuls, sans visage ni information personnelle. Envoie et vérifie la réponse.</li>
    <li>Garde la consigne dans tes notes et place l’icône de l’assistant sur ton écran d’accueil. Reviens ici.</li></ol>`+
    next('installed','J’ai préparé mon raccourci et ma note')+
    btn('later','Je le ferai plus tard')+'<small>Sans assistant ? Tu peux donner ton avis sur la démo et reprendre depuis l’étagère.</small>';
}
function judge(){
  return step(4,'Ton verdict ?','take')+'<p>Trier, c’est aussi réussir. Tu peux changer d’avis.</p>'+
    verdicts.map((v,i)=>`<button aria-pressed="${s.choice===i}" data-go="pick${i}">${v}</button>`).join('')+
    (s.choice==null?'':`<label for="label">Ton étiquette · sans info personnelle</label><input id="label" maxlength="80" value="${escapeText(s.draft)}">`+next('save',s.decided?'Enregistrer':'Voir mon pari'));
}
function result(){
  return step(5,s.bet===0?'Pari gagné !':'Le frigo t’a surpris !','judge')+
    `<div class="panel sun stack"><strong>Ton pari · ${bets[s.bet]}</strong><p>Les tomates au fromage font un dîner, même sans four. Et tu as repéré l’intrus !</p></div>
    <h2>On fait le point dans 7 jours ?</h2><p>« Ça t’a resservi sans qu’on te le demande ? »</p>
    <small>Une seule fois, ici à ton retour dès l’heure choisie. Aucune notification.</small>
    <label for="time">Heure locale</label><input type="time" id="time" required value="18:30">`+
    next('schedule','Choisir cette heure')+btn('skip','Non merci');
}
function shelf(){
  const status = s.adopted ? 'Adopté' : s.installed ? 'Installé' : 'Découvert';
  const tool = `<article class="panel stack"><div class="row"><h2>Assistant cuisine</h2><strong class="badge ${s.adopted?'gold':'mint'}">${status}</strong></div>
    <small>${verdicts[s.verdict]}</small><p>« ${escapeText(s.label)} »</p>
    ${btn('review','Modifier mon avis ou mon étiquette')}
    ${next('take',s.installed?'Retrouver la consigne':'Reprendre l’installation')}</article>`;
  return title('Saison 01','Mon étagère')+
    (due()? `<div class="panel sun stack"><strong>J+7 · Le frigo parle</strong><h2>Ça t’a resservi sans qu’on te le demande ?</h2>${next('yes','Oui, de moi-même')}${btn('no','Pas cette fois')}</div>`:'')+
    (s.verdict==null ? '<p>Ton premier outil se posera ici après ton verdict.</p>'+next(s.resume||'bet',s.resume?'Reprendre la mission':'Jouer · Le frigo parle') :
    (s.decided?'':next('result','Voir le pari et choisir la relance'))+
    (s.verdict===2?`<details open><summary>Tiroir · 1 outil écarté</summary>${tool}</details>`:tool)+
    '<small>Découvert au verdict · Installé après configuration · Adopté si réutilisé à J+7</small>'+
    (s.when && !s.answered && !due()?'<p>Point à J+7 ici le '+new Date(s.when).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'})+'</p>':''))+
    '<h2>La suite de la saison</h2><small>11 missions verrouillées · Prochaine étape, traduire un menu avec la caméra.</small><div>'+
    titles.slice(1).map((t,i)=>`<div class="lock"><b>${String(i+2).padStart(2,'0')}</b><span>${t}<br><small>${minutes[i+1]} min</small></span>🔒</div>`).join('')+'</div>'+btn('home','Retour aux cartes');
}
const pages={home,preview,bet,taste,crisis,take,judge,result,shelf};
function persist(){
  try { localStorage.setItem(key,JSON.stringify(s)); }
  catch { temporary=true; }
}
function show(page,focus){
  s.page=page;
  if(['bet','taste','crisis','take','judge','result'].includes(page)) s.resume=page;
  if(page==='shelf' && s.verdict!=null){
    if(s.decided) delete s.resume;
    else s.resume='result';
  }
  persist();
  main.innerHTML=pages[page]()+(temporary?'<small>Stockage indisponible. Progression limitée à cette fenêtre.</small>':'');
  if(!focus) window.scrollTo(0,0);
  main.querySelector(focus||'h1').focus({preventScroll:true});
}
async function copy(){
  const field=document.querySelector('#prompt');
  const message=main.querySelector('[role=status]');
  try { await navigator.clipboard.writeText(promptText); }
  catch {
    field.focus();
    field.select();
    let copied=false;
    try { copied=document.execCommand('copy'); } catch {}
    if(!copied){ message.textContent='Texte sélectionné. Utilise la commande Copier de ton appareil.'; return; }
  }
  message.textContent='Consigne copiée !';
}
document.addEventListener('input',e=>{
  if(e.target.id==='label'){s.draft=e.target.value;persist();}
});
document.addEventListener('click',e=>{
  const go=e.target.closest('button')?.dataset.go;
  if(!go)return;
  const index=Number(go.at(-1));
  switch(go){
    case 'door0': case 'door1':
      s.door=index;
      return show('home','[aria-pressed=true]');
    case 'card0': return show(s.resume || (s.verdict==null?'bet':'shelf'));
    case 'card1': case 'card2': s.preview=index;return show('preview');
    case 'bet0': case 'bet1': s.bet=index;return show('taste');
    case 'wrong': main.querySelector('[role=status]').textContent='Regarde encore, il y en a deux dans le frigo !';return;
    case 'correct': s.solved=true;return show('taste');
    case 'adapt': s.adapted=true;return show('crisis');
    case 'copy': return copy();
    case 'installed': s.installed=true;
      return show(s.verdict==null?'judge':'shelf');
    case 'later': return show(s.verdict==null?'judge':'shelf');
    case 'review': s.choice=s.verdict;s.draft=s.label;return show('judge');
    case 'pick0': case 'pick1': case 'pick2':
      if(!s.draft || s.draft===labels[s.choice])s.draft=labels[index];
      s.choice=index;
      return show('judge','[aria-pressed=true]');
    case 'save':
      s.verdict=s.choice;
      s.label=s.draft.trim()||labels[s.choice];
      return show(s.decided?'shelf':'result');
    case 'schedule': {
      const input=document.querySelector('#time');
      if(!input.reportValidity())return;
      const date=new Date();
      date.setDate(date.getDate()+7);
      date.setHours(...input.value.split(':').map(Number),0,0);
      s.when=date.getTime();
      s.decided=true;
      return show('shelf');
    }
    case 'skip': s.decided=true;return show('shelf');
    case 'yes': case 'no':
      s.answered=true;
      if(go==='yes')s.adopted=true;
      return show('shelf');
    default: show(go);
  }
});
show(due()?'shelf':Object.hasOwn(pages,s.page)?s.page:'home');
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden && due())show('shelf');
});
