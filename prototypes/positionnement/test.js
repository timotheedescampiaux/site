"use strict";

const main = document.querySelector("main");
const target = new URLSearchParams(location.search).get("palier");
const engine = window.KenloEngine;
let game;
let challenge = 1;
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
  const {manche, numero, total} = target === null ? game.state() : {numero: challenge++, total: game.total};
  const rounds = ["Échauffement", "Montée en puissance", "Le sprint final"];
  const split = d.consigne.lastIndexOf(". ") + 1;
  const context = d.consigne.slice(0, split);
  const instruction = d.consigne.slice(split).trim();
  const heading = target === null ? `Manche ${manche} · ${rounds[manche - 1]}`
    : `Test de palier · ${rank(game.cible)} · ${EMILE_PALIERS[game.cible].label}<br>1 erreur permise`;
  show(`<div class="counter"><strong>${heading}</strong><span>Défi ${numero} / ${total}</span></div>
    <div class="segments">${target !== null ? meter(numero * 100 / total) : rounds.map((_, i) => meter((numero - i * (total / 3)) * 300 / total)).join("")}</div>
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
    status.innerHTML = `<strong class="stamp" data-score="${score}">${["Pas cette fois", "Presque", "Bien vu"][score * 2]}</strong>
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
  return niveau + " " + ["I", "II", "III"][echelon - 1];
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

/* Audit 042 : pas de pourcentage trop précis sur 1 ou 2 défis, jamais « 0 % ». */
function skillLabel(value) {
  if (value == null) return "Pas encore observé";
  return value >= 67 ? "Déjà repéré" : value >= 34 ? "En bonne voie" : "À travailler";
}

function finish() {
  const result = game.result();
  document.querySelector("header a").remove();
  if (result.source === "palier") return finishPalier(result);
  const warning = save(result);
  engine.recordTestSession({ palier: result.palier }); // le test compte comme la 1re session du jour (arbitrage audit 042)
  const {palier, domaines, fourchette} = result;
  engine.loadPlacement(result);
  const {next} = engine.getDashboard();
  const mission = next && EMILE_JOUABLES[next.moduleId];
  show(`<article class="reveal"><h1>Ton niveau de départ : ${rank(palier)} · ${EMILE_PALIERS[palier].label}</h1>
    ${scale(palier)}<small>Fourchette estimée · ${fourchette.map(rank).join(" à ")}</small>
    <h2>Tes compétences</h2>
    ${Object.entries(EmileDefis.DOMAINES).map(([id, label]) =>
      `<div class="skill">${label} ${meter(domaines[id] ?? 0)} ${skillLabel(domaines[id])}</div>`).join("")}
    <small>Repères sur quelques défis seulement : ils se confirment en mission et en révision.</small>
    <p role="alert">${warning}</p>
    ${mission ? `<aside>Ta mission conseillée<h2>${mission.title}</h2></aside>
    <p>Test fait : 1 session sur 2 aujourd'hui. Encore une mission et ton objectif du jour est atteint.</p>
    <a class="primary" href="${mission.href || desk + "?mission=" + mission.mission}">Commencer ma première session · 5 min</a>` : ""}
    <a href="${desk}">Aller à mon bureau</a>
    ${palierOptions(result, engine.getLevel(), engine.getToday()).targets.length
      ? "<p>Tu penses valoir plus ? Passe un test de palier depuis ton bureau (2 min).</p>" : ""}</article>`);
}

function finishPalier({cible, reussi, points, modules, reponses}) {
  engine.track("test_palier", { palier: cible, reussi });
  const {date, sessions} = engine.getToday();
  const attempt = {cible, date, sessionsAuMoment: sessions, reussi};
  const updated = {
    ...profile,
    essaisPalier: [...(profile.essaisPalier || []), attempt],
    reponses: [...(profile.reponses || []), ...reponses]
  };
  if (reussi) {
    updated.palier = Math.max(profile.palier, cible);
    updated.level = updated.niveau = EMILE_PALIERS[updated.palier].niveau;
    updated.modules = [...new Set([...profile.modules, ...modules])];
  }
  const warning = save(updated);
  show(`<article class="reveal">
    ${reussi ? `<h1>Palier validé : ${rank(cible)} · ${EMILE_PALIERS[cible].label}</h1>${scale(cible)}`
      : `<h1>Pas encore : ${points.toLocaleString("fr-FR")} sur 4.</h1><p>Tu gardes ton palier. Fais une mission, puis retente.</p>`}
    <p role="alert">${warning}</p>
    <a class="primary" href="${desk}">Retour au bureau</a>
    ${reussi && cible < 11 && engine.getLevel().paliers[cible + 1]?.atteignable ? `<a href="?palier=${cible + 1}">Viser le palier suivant</a>` : ""}
    </article>`);
}

function start() {
  if (target === null) {
    game = EmilePlacement.createSession(EmileDefis.DEFIS);
  } else {
    document.title = "Émile · Test de palier";
    engine.loadPlacement(profile);
    const {targets, blocked} = palierOptions(profile, engine.getLevel(), engine.getToday());
    const index = targets.find(i => String(i) === target);
    if (!index) {
      show(`<article><h1>${blocked ? "Fais une mission, puis retente." : "Ce test de palier est indisponible."}</h1>
        <a class="primary" href="${desk}">Retour au bureau</a></article>`);
      return;
    }
    game = EmilePlacement.createPalierTest(EmileDefis.DEFIS, index, (profile.reponses || []).map(r => r.id));
  }
  play();
}

start();

// Revalider la cible avant de reprendre un test depuis l'historique.
window.addEventListener("pageshow", event => {
  if (event.persisted && target !== null) location.reload();
});
