"use strict";

const game = document.querySelector("#jeu");

// Mini-jeu « La consigne qui change tout » : le visiteur écrit librement sa demande,
// la réponse simulée de l'IA s'améliore à chaque ingrédient détecté.
const START_PROMPT = "Écris un mail pour décaler la réunion.";
const SOLUTION_PROMPT = "Écris un mail poli de 3 lignes à Mme Martin (société Delmas) pour décaler notre réunion de demain 14 h à jeudi 10 h, car le devis n’est pas encore prêt.";
const SIGNUP_HANDOFF = "emile.landing.inscription";
const INGREDIENTS = [
  { id:"qui", label:"Pour qui", hint:"Dis à l’IA à qui tu écris (Mme Martin, une cliente).",
    test:/\b(martin|delmas|client|cliente|clients|madame|mme)\b/ },
  { id:"pourquoi", label:"Pourquoi", hint:"Donne la vraie raison du report (le devis n’est pas prêt).",
    test:/(devis|pas pret|pas fini|pas termine|retard|parce|\bcar\b|imprevu|empech|indisponible|absent|malade)/ },
  { id:"quand", label:"Quand", hint:"Précise la nouvelle date (jeudi à 10 h).",
    test:/(jeudi|10 ?h|dix heures)/ },
  { id:"forme", label:"Quelle forme", hint:"Indique le ton ou la longueur (poli, 3 lignes max).",
    test:/(poli|courtois|formel|vouvo|bref|breve|court|courte|ligne|max|\bton\b|professionnel|amical|cordial|simple|concis|phrase)/ },
];
const normalize = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const flag = (text, why) => `<mark class="flag" data-why="${why}">${text}</mark>`;

function draft(has) {
  const hello = has.qui ? "Bonjour Madame Martin," : `Bonjour ${flag("[Nom du destinataire]", "à compléter")},`;
  const reason = flag("un imprévu de dernière minute", "vague");
  const when = has.quand ? "jeudi à 10 h" : flag("vendredi à 9 h", "inventé");
  if (has.forme) {
    const why = has.pourquoi ? "Le devis n’est pas encore prêt" : `En raison d’${reason}`;
    return `<p>${hello}</p><p>${why} : puis-je vous proposer de décaler notre réunion de demain à ${when}&nbsp;?</p><p>Merci de votre compréhension. Bien cordialement.</p>`;
  }
  return `<p>${hello}</p><p class="wordy">J’espère que vous allez bien. Je me permets de revenir vers vous concernant notre réunion prévue demain. ${has.pourquoi ? "Le devis que je vous ai promis n’étant pas encore prêt" : `En raison d’${reason}`}, je me vois malheureusement contraint de vous proposer de la reporter. Seriez-vous disponible ${when}&nbsp;? Je reste bien entendu à votre entière disposition pour toute autre proposition et vous prie de bien vouloir excuser ce contretemps. N’hésitez surtout pas à revenir vers moi si besoin.</p><p>Dans l’attente de votre retour, je vous prie d’agréer mes salutations distinguées.</p>`;
}

function problems(has) {
  const list = [];
  if (!has.quand) list.push("<strong>Date inventée.</strong> Tu ne lui as pas donné la date : elle en a choisi une.");
  if (!has.qui) list.push("<strong>Destinataire manquant.</strong> Elle ne sait pas à qui tu écris.");
  if (!has.pourquoi) list.push("<strong>Raison vague.</strong> Sans la vraie raison, elle reste floue.");
  if (!has.forme) list.push("<strong>Trop long.</strong> Sans consigne de forme, elle délaye.");
  return list;
}

function playDemo() {
  game.querySelector(".consigne")?.remove();
  const root = document.createElement("div");
  root.className = "consigne";
  root.innerHTML = `
    <div class="v-book"><strong>Ce que tu sais :</strong> réunion demain 14 h avec Mme Martin (société Delmas). Le devis n’est pas prêt. Tu veux proposer jeudi 10 h.</div>
    <label class="ask-label" for="consigne-texte">Ta demande à l’IA <span>· écris librement, la réponse change en direct</span></label>
    <textarea id="consigne-texte" rows="3" spellcheck="true"></textarea>
    <ul class="ingredients" aria-label="Ce que ta demande précise"></ul>
    <div class="ai-answer" aria-live="polite" aria-busy="false">
      <header>${Visuel.icon("pen")} Réponse de l’IA <span class="ai-typing" hidden>· écrit…</span></header>
      <div class="ai-text"></div>
    </div>
    <ul class="ai-issues"></ul>
    <div class="game-actions"><span><button type="button" class="hint-btn">Un indice</button> <button type="button" class="solution-btn" hidden>Voir une demande complète</button></span><span class="score" aria-live="polite"></span></div>
    <div hidden class="result">${Visuel.stamp("Prêt à envoyer")}
      <p class="tip"><strong>L’astuce à garder :</strong> dis à l’IA pour qui, pourquoi, quoi exactement et sous quelle forme. Sinon, elle invente.</p>
      <div class="result-actions">
      </div>
      <form class="signup" novalidate>
        <h3 class="signup-title">Reçois l’astuce suivante</h3>
        <div class="signup-fields">
          <label>Ton prénom <input name="name" autocomplete="given-name" maxlength="40" required></label>
          <label>Ton e-mail <input name="email" type="email" autocomplete="email" maxlength="254" placeholder="sacha@exemple.fr" required></label>
        </div>
        <p class="signup-error" role="alert"></p>
        <button class="button cta-demo" type="submit">Créer mon compte gratuit <span aria-hidden="true">→</span></button>
        <p class="cta-note">Gratuit pendant la bêta · pas de carte bancaire · ton e-mail sert seulement à retrouver ta progression</p>
      </form>
      <div class="result-actions">
        <button type="button" class="copy">Copier ma demande</button>
        <button type="button" class="replay">Rejouer</button>
      </div>
    </div>`;
  game.append(root);
  const area = root.querySelector("textarea"), text = root.querySelector(".ai-text"), typing = root.querySelector(".ai-typing");
  const chips = root.querySelector(".ingredients"), issues = root.querySelector(".ai-issues"), score = root.querySelector(".score");
  const result = root.querySelector(".result"), hintBtn = root.querySelector(".hint-btn");
  area.value = START_PROMPT;
  let timer, done = false, lastKey = "";

  function update(instant) {
    const value = normalize(area.value);
    const has = Object.fromEntries(INGREDIENTS.map(i => [i.id, i.test.test(value)]));
    const count = Object.values(has).filter(Boolean).length;
    chips.innerHTML = INGREDIENTS.map(i => `<li class="${has[i.id] ? "on" : ""}"><span aria-hidden="true">${has[i.id] ? "✓" : "○"}</span> ${i.label}<span class="sr-only">${has[i.id] ? " : présent" : " : manquant"}</span></li>`).join("");
    score.textContent = `${count}/4`;
    const key = JSON.stringify(has);
    if (key === lastKey) return;
    const render = () => {
      text.innerHTML = draft(has);
      issues.innerHTML = problems(has).map(p => `<li>${p}</li>`).join("");
      typing.hidden = true;
      root.querySelector(".ai-answer").setAttribute("aria-busy", "false");
      if (count === 4 && !done) finish();
    };
    const first = lastKey === "";
    lastKey = key;
    if (instant || first) return render();
    typing.hidden = false;
    root.querySelector(".ai-answer").setAttribute("aria-busy", "true");
    text.classList.add("rewriting");
    setTimeout(() => { text.classList.remove("rewriting"); render(); }, 450);
  }
  function finish() {
    done = true;
    hintBtn.hidden = true;
    solutionBtn.hidden = true;
    result.hidden = false;
    result.querySelector('input[name="name"]').focus({preventScroll:true});
    result.scrollIntoView({block:"nearest", behavior:"smooth"});
  }
  area.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(update, 350); });
  // Sortie de secours : après 2 indices ou 45 s sans réussir, on propose la demande complète.
  const solutionBtn = root.querySelector(".solution-btn");
  let hints = 0;
  const offerSolution = () => { if (!done) solutionBtn.hidden = false; };
  const solutionTimer = setTimeout(offerSolution, 45000);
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
    if (!name.value.trim()) return fail("Un prénom suffit, même un surnom.", name);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s.]+$/.test(address)) return fail("Cette adresse semble incomplète. Vérifie le @ et la fin (.fr, .com…).", email);
    // Prototype : transmis à l'onboarding pour la session seulement, puis effacé là-bas.
    try { sessionStorage.setItem(SIGNUP_HANDOFF, JSON.stringify({ name: name.value.trim(), email: address })); } catch {}
    location.href = "../onboarding/index.html";
  });
  hintBtn.onclick = () => {
    const value = normalize(area.value);
    const missing = INGREDIENTS.find(i => !i.test.test(value));
    if (++hints >= 2) offerSolution();
    if (missing) { issues.insertAdjacentHTML("afterbegin", `<li class="hint">💡 ${missing.hint}</li>`); area.focus(); }
  };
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
const panel = levelRule({...first, levelIndex: 0, xp, xpFloor: first.points * 10,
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
