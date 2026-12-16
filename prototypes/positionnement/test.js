"use strict";

const main = document.querySelector("main");
const game = EmilePlacement.createSession(EmileDefis.DEFIS);
const desk = "../atelier/index.html";
const placementKey = "emile.onboarding.placement";

function read(storage, key) {
  try { return JSON.parse(window[storage].getItem(key)); }
  catch { return null; }
}

const profile = read("sessionStorage", placementKey) || read("localStorage", placementKey) || {};

function save(result) {
  const {name = "", username = ""} = profile;
  const test = {name, username, level: result.niveau, ...result};
  let saved = false;
  for (const storage of ["sessionStorage", "localStorage"]) {
    try {
      window[storage].setItem(placementKey, JSON.stringify(test));
      saved = true;
    } catch { /* L'autre stockage peut rester accessible. */ }
  }
  const key = "emile.onboarding.accounts";
  const accounts = read("localStorage", key);
  const account = username && accounts?.find(item => item.username === username);
  if (account) {
    account.test = test;
    try { localStorage.setItem(key, JSON.stringify(accounts)); }
    catch { return "Le résultat ne pourra pas être repris à la prochaine connexion."; }
  }
  return saved ? "" : "Stockage indisponible, ton résultat n’a pas été enregistré.";
}

const hints = {
  strike: "Touche chaque ligne à rayer, puis valide ton choix.",
  redact: "Touche les passages à cacher avant de partager le texte.",
  order: "Touche toutes les étapes dans l’ordre, en commençant par la première.",
  sort: "Choisis un des deux bacs sous chaque carte.",
  prompt: "Complète la demande pour allumer les pastilles.",
  fix: "Saisis le nombre corrigé sans son unité.",
  trust: "Déplace le curseur selon les vérifications que tu ferais."
};

function shuffled(steps) {
  const ids = steps.map((_, i) => i);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  if (ids.every((id, i) => id === i)) ids.reverse();
  return ids;
}

// Chaque interaction fournit sa correction et signale les réponses complètes.
function interaction(d, box, respond) {
  function choice(parent, label, action) {
    const button = document.createElement("button");
    button.textContent = label;
    button.setAttribute("aria-pressed", "false");
    button.onclick = action;
    parent.append(button);
    return button;
  }

  if (d.mech === "sort") {
    const answers = Array(d.cartes.length).fill(null);
    const rows = d.cartes.map(([text], i) => {
      const row = document.createElement("div");
      row.innerHTML = `<strong>${text}</strong>`;
      row.setAttribute("role", "group");
      row.setAttribute("aria-label", text);
      box.append(row);
      const buttons = d.bacs.map((label, j) => choice(row, label, () => {
        answers[i] = j;
        buttons.forEach((b, k) => b.setAttribute("aria-pressed", k === j));
        row.dataset.bin = j;
        respond(answers.includes(null) ? null : answers);
      }));
      return buttons;
    });
    return () => rows.forEach((buttons, i) => {
      const correct = buttons[d.cartes[i][1]];
      correct.classList.add("correct");
      correct.prepend("✓ ");
    });
  }

  if (d.mech === "prompt") {
    box.innerHTML = '<textarea aria-label="Ta demande" rows="5"></textarea><div aria-live="polite"></div>';
    const field = box.firstChild;
    field.value = d.depart;
    field.oninput = () => {
      const found = EmileDefis.ingredientsPresents(d, field.value);
      box.lastChild.innerHTML = d.ingredients.map(({label}, i) =>
        `<span class="${found[i] ? "found" : ""}">${found[i] ? "✓" : "+"} ${label}</span>`).join("");
      respond(field.value.trim() && field.value.trim() !== d.depart ? field.value : null);
    };
    field.oninput();
    return () => box.querySelectorAll("span:not(.found)").forEach(tag => {
      tag.textContent = "À ajouter · " + tag.textContent.slice(2);
    });
  }

  if (d.mech === "fix") {
    box.innerHTML = `<label><input inputmode="decimal" aria-label="Valeur en ${d.unite}" autocomplete="off"> ${d.unite}</label>`;
    const input = box.querySelector("input");
    input.oninput = () => respond(/^\d+([.,]\d+)?$/.test(input.value.replace(/\s/g, "")) ? input.value : null);
    return () => box.append(" → " + d.reponse.toLocaleString("fr-FR") + " " + d.unite);
  }

  if (d.mech === "trust") {
    box.innerHTML = `<blockquote>${d.doc}</blockquote>
      <label>Ma vérification · <output>50</output> / 100
      <input type="range" min="0" max="100" value="50"></label>
      <div class="ends"><span>Je m'en sers tel quel</span><span>Je vérifie tout, source à l'appui</span></div>`;
    const slider = box.querySelector("input");
    slider.oninput = slider.onclick = () => {
      box.querySelector("output").value = slider.value;
      respond(slider.valueAsNumber);
    };
    return () => {
      const [low, high] = d.zone;
      slider.style.background = `linear-gradient(to right, transparent ${low}%, #a2dfbc ${low}% ${high}%, transparent ${high}%)`;
      box.append(`Zone juste · ${low} à ${high}`);
    };
  }

  const order = d.mech === "order";
  const labels = d.etapes || d.lignes || d.morceaux.map(([text]) => text);
  const ids = order ? shuffled(labels) : labels.map((_, i) => i);
  if (d.source) box.innerHTML = `<aside>${d.source}</aside>`;
  const selected = [];
  const controls = [];
  for (const i of ids) {
    controls[i] = choice(box, labels[i], () => {
      const index = selected.indexOf(i);
      if (index < 0) selected.push(i);
      else selected.splice(index, 1);
      controls.forEach((button, j) => {
        const rank = selected.indexOf(j) + 1;
        button.setAttribute("aria-pressed", rank > 0);
        if (order) button.textContent = (rank || "·") + "　" + labels[j];
      });
      respond(selected.length && (!order || selected.length === labels.length) ? selected : null);
    });
  }
  return () => controls.forEach((button, i) => {
    if (order) {
      button.textContent = (i + 1) + "　" + labels[i];
      box.append(button);
    } else if (d.faux?.includes(i) || d.morceaux?.[i][1] === 1) {
      button.classList.add("marked");
      button.prepend(d.faux ? "À rayer · " : "À masquer · ");
    }
  });
}

let streak = 0;
let best = 0;

function show(html) {
  main.innerHTML = html;
  const title = main.querySelector("h1");
  title.tabIndex = -1;
  title.focus({preventScroll: true});
  window.scrollTo(0, 0);
}

function play() {
  const d = game.current();
  const {manche, numero, total} = game.state();
  const rounds = ["Échauffement", "Montée en puissance", "Le sprint final"];
  const split = d.consigne.lastIndexOf(". ") + 1;
  const context = d.consigne.slice(0, split);
  const instruction = d.consigne.slice(split).trim();
  show(`<div class="counter"><strong>Manche ${manche} · ${rounds[manche - 1]}</strong><span>Défi ${numero} / ${total}</span></div>
    <div class="segments">${rounds.map((_, i) => meter((numero - i * (total / 3)) * 300 / total)).join("")}</div>
    <article><h1>${d.titre}</h1><p>${context}</p>
    <p><strong>${instruction}</strong></p>
    <fieldset class="${d.mech}" aria-label="${d.titre}"></fieldset>
    <div role="status" aria-live="polite"></div>
    <button class="primary" disabled>Valider</button></article>`);
  const box = main.querySelector("fieldset");
  const status = main.querySelector("[role=status]");
  const action = main.querySelector(".primary");
  let timer, answer;
  function idle() {
    clearTimeout(timer);
    status.textContent = "";
    timer = setTimeout(() => status.textContent = hints[d.mech], 20000);
  }
  idle();
  const correct = interaction(d, box, value => {
    idle();
    answer = value;
    action.disabled = value === null;
  });
  action.onclick = () => {
    clearTimeout(timer);
    box.disabled = true;
    const score = EmileDefis.scorer(d, answer);
    const turn = game.answer(score);
    streak = score === 1 ? streak + 1 : 0;
    correct();
    const [summary, ...details] = d.explication.split(/(?<=\.) (?=[A-ZÉÀ])/);
    status.innerHTML = `<strong class="stamp">${["Pas cette fois", "Presque", "Bien vu"][score * 2]}</strong>
      ${streak >= 2 ? `<b class="series">${streak} d'affilée</b>` : ""}
      <p>${summary}</p>
      ${details.length ? `<details><summary>Pourquoi ?</summary>${details.join(" ")}</details>` : ""}`;
    action.textContent = turn.fin ? "Voir mon résultat" : "Défi suivant";
    action.onclick = turn.fin ? finish : turn.finManche ? () => unlock(turn) : play;
    action.focus();
    action.scrollIntoView({block: "nearest"});
  };
}

function meter(percent) {
  return `<span class="meter"><i style="width:${Math.max(0, Math.min(100, percent))}%"></i></span>`;
}

function rank(i) {
  const {niveau, echelon} = EMILE_PALIERS[i];
  return niveau + " " + echelon;
}

function scale(index) {
  return `<div class="scale" aria-hidden="true">${EMILE_PALIERS.map((p, i) =>
    `<i class="${i <= index ? "lit" : ""}" style="--step:${i}" title="${rank(i)}"></i>`).join("")}</div>`;
}

function unlock({state, prochaine}) {
  best = Math.max(best, state.palier);
  show(`<article class="reveal"><h1>Manche ${state.manche + 1} débloquée : défis niveau ${prochaine}</h1>
    ${scale(best)}<p>Rang provisoire atteint · <strong>${rank(best)}</strong></p>
    <button class="primary">Continuer →</button></article>`);
  main.querySelector("button").onclick = play;
}

function finish() {
  const result = game.result();
  const warning = save(result);
  const {palier, modules, domaines, fourchette} = result;
  const order = EMILE_ORDRE[Math.min(2, Math.floor(palier / 3))];
  const mission = EMILE_JOUABLES[order.find(id => !modules.includes(id)) || order[0]];
  document.querySelector("header a").remove();
  show(`<article class="reveal"><h1>Ton niveau de départ : ${rank(palier)} · ${EMILE_PALIERS[palier].label}</h1>
    ${scale(palier)}<small>Fourchette estimée · ${fourchette.map(rank).join(" à ")}</small>
    <h2>Tes compétences</h2>
    ${Object.entries(EmileDefis.DOMAINES).map(([id, label]) =>
      `<div class="skill">${label} ${meter(domaines[id] ?? 0)} ${id in domaines ? domaines[id] + " %" : "Non évalué"}</div>`).join("")}
    <aside>Ta mission conseillée<h2>${mission.title}</h2></aside>
    <p role="alert">${warning}</p>
    <a class="primary" href="${mission.href || desk + "?mission=" + mission.mission}">Commencer cette mission</a>
    <a href="${desk}">Aller à mon bureau</a></article>`);
}

play();
