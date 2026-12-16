"use strict";

function trackLanding(nom, champs = {}) {
  try {
    const key = "emile.evenements.v1";
    const queue = JSON.parse(localStorage.getItem(key) || "[]");
    queue.push({ nom, champs, le: Date.now(), demo: false });
    localStorage.setItem(key, JSON.stringify(queue.slice(-200)));
  } catch { /* La démo reste jouable sans stockage. */ }
}
trackLanding("landing_vue");

const game = document.querySelector("#jeu");

// Mini-jeu « La consigne qui change tout » : le visiteur écrit librement sa demande,
// la réponse simulée de l'IA s'améliore à chaque ingrédient détecté.
// Règle : le simulateur reprend ce que le visiteur a écrit (jour, heure, raison) et n'invente
// que ce qui manque, en le surlignant. Mots-clés élargis après les tests de 18 formulations réelles.
const START_PROMPT = "Écris un mail pour décaler la réunion.";
const SOLUTION_PROMPT = "Écris un mail poli de 3 lignes à Mme Martin (société Delmas) pour décaler notre réunion de demain 14 h à jeudi 10 h, car le devis n’est pas encore prêt.";
const SIGNUP_HANDOFF = "emile.landing.inscription";
const DAYS = /\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|apres-demain|apres demain|semaine prochaine|(?:le|au) \d{1,2}(?! ?(?:h|:|heures?)\b))\b/g;
const HOUR = /\b(\d{1,2}) ?(?:h|:|heures?)(?: ?(\d{2}))?\b|\b(dix|neuf|onze|quatorze|quinze|seize) heures?\b/g;
const WORD_HOURS = { neuf:9, dix:10, onze:11, quatorze:14, quinze:15, seize:16 };
const INGREDIENTS = [
  { id:"qui", label:"Pour qui", add:" à Mme Martin",
    test:/\b(martin|delmas|client|cliente|clients|madame|mme|interlocut\w*|contact)\b|\bm\. ?\w/ },
  { id:"pourquoi", label:"Pourquoi", add:", car le devis n’est pas encore prêt",
    test:/(devis|chiffrage|chiffres|proposition|dossier|document|pas (encore )?pret|pas (encore )?fini|pas (encore )?termine|finalis|en cours|manque|attend|retard|plus de temps|parce|\bcar\b|imprevu|empech|indisponible|absent|malade|souci|probleme)/ },
  // « Quand » ne compte que si le jour ET l'heure sont ceux des notes : jeudi 10 h.
  // Un jour sans heure laissait l'IA inventer 9 h tout en affichant 4/4 (audit 042).
  { id:"quand", label:"Quand", add:" à jeudi 10 h",
    test: text => { const d = details(text); return /jeudi/.test(d.day || "") && d.h === 10; } },
  { id:"forme", label:"Quelle forme", add:". Sois poli et bref, 3 lignes max.",
    test:/(poli|courtois|formel|vouvo|tutoi|bref|breve|court|courte|\d+ ?(lignes?|phrases?|mots)|ligne|max|\bton (poli|pro|cordial|amical|neutre|chaleureux|sympa)|professionnel|amical|cordial|simple|concis|succinct|sympa|gentil|aimable|chaleureu|sobre|direct|rapide|quelques mots|pas trop long|pas de blabla|resume)/ },
];
// Dernière occurrence : « demain 14 h → jeudi 10 h » doit donner jeudi 10 h, pas 14 h.
const last = (text, re) => { const all = [...text.matchAll(re)]; return all.length ? all[all.length - 1] : null; };
const has = (ingredient, text) => typeof ingredient.test === "function" ? ingredient.test(text) : ingredient.test.test(text);
const normalize = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'").toLowerCase();
const flag = (text, why) => `<mark class="flag" data-why="${why}">${text}</mark>`;

// Ce que le visiteur a écrit, repris tel quel dans le mail simulé.
function details(text) {
  const day = last(text, DAYS)?.[0]?.replace(/^au /, "le ").replace("apres-demain", "après-demain").replace("apres demain", "après-demain").replace("semaine prochaine", "la semaine prochaine");
  const h = last(text, HOUR);
  const hour = h ? `${h[1] ? +h[1] : WORD_HOURS[h[3]]} h${h[2] && h[2] !== "00" ? " " + h[2] : ""}` : null;
  const reason = /devis/.test(text) ? "le devis n’est pas encore prêt"
    : /chiffr/.test(text) ? "le chiffrage n’est pas encore prêt"
    : /proposition/.test(text) ? "la proposition n’est pas encore prête"
    : /dossier|document/.test(text) ? "le dossier n’est pas encore prêt"
    : "j’ai besoin d’un peu plus de temps pour vous présenter un travail abouti";
  return { day, hour, h: h ? (h[1] ? +h[1] : WORD_HOURS[h[3]]) : null, reason, named: /martin|delmas/.test(text) };
}

function when(ok, d) {
  if (!d.day && !d.hour) return "à " + flag("vendredi à 9 h", "inventé");
  const day = d.day ? (d.day.startsWith("le ") ? d.day.replace(/^le /, "au ") : `à ${d.day}`) : null;
  if (day && d.hour) return ok ? `${day} à ${d.hour}` : flag(`${day} à ${d.hour}`, "≠ tes notes");
  if (day) return `${day} ${flag("à 9 h", "heure inventée")}`;
  return `à ${flag("vendredi", "jour inventé")} à ${d.hour}`;
}

function draft(found, d) {
  const hello = found.qui ? (d.named ? "Bonjour Madame Martin," : "Bonjour Madame,") : `Bonjour ${flag("[Nom du destinataire]", "à compléter")},`;
  const vague = flag("un imprévu de dernière minute", "vague");
  const reason = found.pourquoi ? d.reason.charAt(0).toUpperCase() + d.reason.slice(1) : `En raison d’${vague}`;
  if (found.forme) {
    return `<p>${hello}</p><p>${reason} : puis-je vous proposer de décaler notre réunion de demain ${when(found.quand, d)}&nbsp;?</p><p>Merci de votre compréhension. Bien cordialement.</p>`;
  }
  return `<p>${hello}</p><p class="wordy">J’espère que vous allez bien. Je me permets de revenir vers vous concernant notre réunion prévue demain. ${found.pourquoi ? `Comme ${d.reason}` : `En raison d’${vague}`}, je me vois malheureusement contraint de vous proposer de la reporter. Seriez-vous disponible ${when(found.quand, d).replace(/^à /, "")}&nbsp;? Je reste bien entendu à votre entière disposition pour toute autre proposition et vous prie de bien vouloir excuser ce contretemps. N’hésitez surtout pas à revenir vers moi si besoin.</p><p>Dans l’attente de votre retour, je vous prie d’agréer mes salutations distinguées.</p>`;
}

function problems(found, d) {
  const list = [];
  if (!found.quand) list.push(!d.day && !d.hour ? "<strong>Date inventée.</strong> Tu ne lui as pas donné la date : elle en a choisi une."
    : !d.hour ? "<strong>Heure inventée.</strong> Tu as donné le jour, pas l’heure : elle a mis 9 h."
    : !d.day ? "<strong>Jour inventé.</strong> Tu as donné l’heure, pas le jour : elle a choisi vendredi."
    : "<strong>Pas la date de tes notes.</strong> Tes notes disent jeudi 10 h. Vérifie avant d’envoyer.");
  if (!found.qui) list.push("<strong>Destinataire manquant.</strong> Elle ne sait pas à qui tu écris.");
  if (!found.pourquoi) list.push("<strong>Raison vague.</strong> Sans la vraie raison, elle reste floue.");
  if (!found.forme) list.push("<strong>Trop long.</strong> Sans consigne de forme, elle délaye.");
  return list;
}

function playDemo() {
  game.querySelector(".consigne")?.remove();
  const root = document.createElement("div");
  root.className = "consigne";
  root.innerHTML = `
    <p class="sim-note">Exercice fictif : aucune IA n’est appelée, rien n’est envoyé.</p>
    <div class="v-book"><strong>Ce que tu sais :</strong> réunion demain 14 h avec Mme Martin (société Delmas). Le devis n’est pas prêt. Tu veux proposer jeudi 10 h.</div>
    <label class="ask-label" for="consigne-texte">Ta demande à l’IA <span>· écris librement, ou touche un « + »</span></label>
    <div class="live-bar"><ul class="ingredients" aria-label="Ce que ta demande précise"></ul><span class="score" aria-live="polite"></span></div>
    <textarea id="consigne-texte" rows="3" spellcheck="true"></textarea>
    <ul class="ai-issues"></ul>
    <div class="ai-answer" aria-live="polite" aria-busy="false">
      <header>${Visuel.icon("pen")} Réponse de l’IA <span class="ai-typing" hidden>· écrit…</span></header>
      <div class="ai-text"></div>
    </div>
    <div class="game-actions"><button type="button" class="solution-btn" hidden>Voir une demande complète</button></div>
    <div hidden class="result">${Visuel.stamp("Conforme à tes notes")}
      <p class="before-after">Avant : 9 lignes, une date inventée. <strong>Après : 3 lignes, tout vient de tes notes.</strong></p>
      <p class="tip"><strong>L’astuce à garder :</strong> dis à l’IA pour qui, pourquoi, quand exactement et sous quelle forme. Sinon, elle invente. Puis relis : c’est toi qui envoies.</p>
      <form class="signup" novalidate>
        <h3 class="signup-title">Astuce 2 : repère en 30 s ce que l’IA a inventé</h3>
        <p class="signup-sub">Crée ton compte gratuit pour la débloquer, puis découvre ton niveau.</p>
        <div class="signup-fields">
          <label>Ton prénom <span class="optional">(facultatif)</span> <input name="name" autocomplete="given-name" maxlength="40"></label>
          <label>Ton e-mail <input name="email" type="email" autocomplete="email" inputmode="email" maxlength="254" placeholder="sacha@exemple.fr" required></label>
        </div>
        <p class="signup-error" role="alert"></p>
        <button class="button cta-demo" type="submit">Commencer gratuitement <span aria-hidden="true">→</span></button>
        <p class="cta-note">Gratuit pendant la bêta · ton e-mail sert à te connecter et à retrouver ta progression · pas de pub, pas de newsletter · <a href="#questions">Que deviennent mes données&nbsp;?</a></p>
        <p class="alt-signup"><a href="../onboarding/index.html#inscription">Ou continuer avec Google ou Apple</a></p>
      </form>
      <div class="result-actions">
        <button type="button" class="copy">Copier ma demande</button>
        <button type="button" class="replay">Rejouer</button>
      </div>
    </div>`;
  game.append(root);
  const area = root.querySelector("textarea"), text = root.querySelector(".ai-text"), typing = root.querySelector(".ai-typing");
  const chips = root.querySelector(".ingredients"), issues = root.querySelector(".ai-issues"), score = root.querySelector(".score");
  const result = root.querySelector(".result"), solutionBtn = root.querySelector(".solution-btn");
  area.value = START_PROMPT;
  let timer, done = false, lastKey = "";

  function update(instant) {
    const value = normalize(area.value);
    const found = Object.fromEntries(INGREDIENTS.map(i => [i.id, has(i, value)]));
    const d = details(value);
    const count = Object.values(found).filter(Boolean).length;
    chips.innerHTML = INGREDIENTS.map(i => found[i.id]
      ? `<li class="on"><span aria-hidden="true">✓</span> ${i.label}<span class="sr-only"> : présent</span></li>`
      : `<li><button type="button" data-add="${i.id}" aria-label="Ajouter ${i.label} à ta demande">+ ${i.label}</button></li>`).join("");
    score.textContent = `${count}/4`;
    const key = JSON.stringify([found, d]);
    if (key === lastKey) return;
    const render = () => {
      text.innerHTML = draft(found, d);
      // Sur téléphone, seul le premier problème s'affiche : il reste visible clavier ouvert.
      issues.innerHTML = problems(found, d).map(p => `<li>${p}</li>`).join("");
      typing.hidden = true;
      root.querySelector(".ai-answer").setAttribute("aria-busy", "false");
      if (count === 4 && !done) finish(count);
      // Si la demande redevient incomplète, le tampon disparaît (audit cyber).
      if (done) result.classList.toggle("stale", count < 4);
    };
    const first = lastKey === "";
    lastKey = key;
    if (instant || first) return render();
    typing.hidden = false;
    root.querySelector(".ai-answer").setAttribute("aria-busy", "true");
    text.classList.add("rewriting");
    setTimeout(() => { text.classList.remove("rewriting"); render(); }, 450);
  }
  function finish(count) {
    done = true;
    trackLanding("demo_terminee", { score: count });
    root.classList.add("done"); // la barre collante ne recouvre plus le texte une fois le jeu fini
    solutionBtn.hidden = true;
    result.hidden = false;
    // Pas de focus automatique : le visiteur peut encore être en train de taper.
    if (document.activeElement !== area) result.scrollIntoView({block:"nearest", behavior:"smooth"});
  }
  area.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(update, 350); });
  chips.addEventListener("click", event => {
    const id = event.target.closest("[data-add]")?.dataset.add;
    if (!id) return;
    const ingredient = INGREDIENTS.find(i => i.id === id);
    area.value = area.value.replace(/[.\s]+$/, "") + ingredient.add + (ingredient.add.endsWith(".") ? "" : ".");
    clearTimeout(timer);
    update();
  });
  // Sortie de secours : 30 s sans réussir, on propose la demande complète.
  const offerSolution = () => { if (!done) solutionBtn.hidden = false; };
  const solutionTimer = setTimeout(offerSolution, 30000);
  solutionBtn.onclick = () => {
    area.value = SOLUTION_PROMPT;
    clearTimeout(timer);
    update();
  };
  root.querySelector(".signup").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.target, error = form.querySelector(".signup-error");
    const name = form.elements.name, email = form.elements.email;
    const address = email.value.trim().toLowerCase();
    [name, email].forEach(field => field.removeAttribute("aria-invalid"));
    const fail = (message, field) => { error.textContent = message; field.setAttribute("aria-invalid", "true"); field.focus(); };
    if (!/^[^@\s]+@[^@\s]+\.[^@\s.]+$/.test(address)) return fail("Cette adresse semble incomplète. Vérifie le @ et la fin (.fr, .com…).", email);
    // Prototype : transmis à l'onboarding pour la session seulement, puis effacé là-bas.
    try { sessionStorage.setItem(SIGNUP_HANDOFF, JSON.stringify({ name: name.value.trim(), email: address })); } catch {}
    location.href = "../onboarding/index.html";
  });
  root.querySelector(".copy").onclick = async event => {
    try { await navigator.clipboard.writeText(area.value); event.target.textContent = "Demande copiée ✓"; }
    catch { area.select(); event.target.textContent = "Sélectionnée : Ctrl+C"; }
  };
  root.querySelector(".replay").onclick = () => { clearTimeout(solutionTimer); playDemo(); game.querySelector("textarea").focus({preventScroll:true}); };
  update(true);
}
playDemo();

const plan = document.querySelector("#plan");
for (const family of new Set(EMILE_PARCOURS.map(p => p.famille))) {
  const column = element("section");
  const list = element("ul");
  for (const track of EMILE_PARCOURS.filter(p => p.famille === family)) {
    const item = element("li");
    item.style.setProperty("--p", track.color);
    item.append(emblem(stationArt[track.id]), element("strong", track.name), element("span", track.accroche));
    list.append(item);
  }
  column.append(element("h3", family), list);
  plan.append(column);
}

// Exemple après une première carte, indépendant de la session de l’atelier.
const [first, second] = EMILE_PALIERS;
const xp = 10;
const panel = levelRule({...first, levelIndex: 0, index: 0, xp, xpMax: 160, xpFloor: first.points * 10,
  estime: first, paliers: EMILE_PALIERS.map(p => ({...p, atteignable: p.points * 10 <= 160})),
  xpNext: second.points * 10, next: {...second, missingXp: second.points * 10 - xp}});
panel.querySelector("h2").textContent = "Exemple après une carte";
document.querySelector("#level").append(panel);

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add("arrive");
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll("#plan section, .example, .level-rule, .closing").forEach(node => observer.observe(node));
}
