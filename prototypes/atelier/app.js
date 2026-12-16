"use strict";

const engine = window.KenloEngine;
const brandLine = document.querySelector("#brand-line");
const screen = document.querySelector("#screen");
let session;
const trackEmblems = {
  P1: "M6 16H26M16 6V26M9 9L23 23M9 23L23 9",
  P2: "M6 9H26M6 16H26M6 23H26M12 6V12M21 13V19M15 20V26",
  P3: "M5 7H27V21H15L9 26V21H5Z M10 12H22M10 16H18",
  P4: "M16 5L26 9V15C26 21 22 25 16 28C10 25 6 21 6 15V9Z M11 16L15 20L21 13",
  P5: "M17 4L7 18H15L14 28L25 13H17Z",
  P6: "M5 16H14L23 8H27M14 16L23 24H27M23 5L27 8L24 11M24 21L27 24L23 27",
  P7: "M6 8H25V26H6Z M6 15H25M15 15V26M10 5V8M20 5V8",
  P8: "M4 16C10 5 22 5 28 16C22 27 10 27 4 16Z M19 16A3 3 0 1 1 13 16A3 3 0 1 1 19 16"
};
const missionEmblems = {
  "m-chasse": "M16 5L26 9V15C26 21 22 25 16 28C10 25 6 21 6 15V9Z M11 16L15 20L21 13",
  "m-devin": "M4 16Q16 3 28 16Q16 29 4 16Z M19 16A3 3 0 1 1 13 16A3 3 0 1 1 19 16",
  "m-rapide": "M17 4L7 18H15L14 28L25 13H17Z",
  "m-assemble": "M5 8H14V13H18V8H27V24H18V19H14V24H5Z",
  "m-collable": "M6 8H26V24H6Z M10 12H22M10 16H22M10 20H18",
  "m-recherche": "M21 13A8 8 0 1 1 5 13A8 8 0 1 1 21 13 M19 19L27 27",
  "m-skills": "M7 5H25V27H7Z M10 12L12 14L15 10M17 12H22M10 20L12 22L15 18M17 20H22",
  "m-sousagents": "M16 6H7V26H16M5 12H17V26H5Z M20 8H27V26H20Z M22 13H25M22 18H25"
};
const completedReviews = new Set();
function element(tag, value = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = value;
  node.className = className;
  return node;
}

function emblem(path) {
  const namespace = "http://www.w3.org/2000/svg";
  const icon = document.createElementNS(namespace, "svg");
  icon.setAttribute("viewBox", "0 0 32 32");
  icon.setAttribute("width", "32");
  icon.setAttribute("height", "32");
  icon.setAttribute("aria-hidden", "true");
  const line = document.createElementNS(namespace, "path");
  line.setAttribute("d", path);
  icon.append(line);
  return icon;
}

function emileNote(message) {
  const note = element("figure", "", "emile-note");
  note.append(element("blockquote", message), element("figcaption", "Émile"));
  return note;
}

function button(label, action, style = "primary") {
  const control = element("button", label, style);
  control.type = "button";
  if (action) control.addEventListener("click", action);
  return control;
}

function mountScreen(title, subtitle = "", moveFocus = true) {
  session?.abort();
  session = new AbortController();
  missionQuit.hidden = false;
  brandLine.hidden = true;
  window.scrollTo(0, 0);
  const section = element("section");
  const heading = element("h1", title);
  heading.tabIndex = -1;
  const intro = element("div", "", "intro");
  if (subtitle) {
    const headingGroup = element("div");
    headingGroup.append(heading, element("p", subtitle, "subtitle"));
    intro.append(headingGroup);
  } else {
    intro.append(heading);
  }
  section.append(intro);
  screen.replaceChildren(section);
  if (moveFocus) heading.focus();
  return section;
}

function meter(value, max, label) {
  const progress = element("progress", "", "dashboard-meter");
  progress.max = max;
  progress.value = value;
  progress.setAttribute("aria-label", label);
  return progress;
}

function readPlacement() {
  try {
    const value = JSON.parse(sessionStorage.getItem("emile.onboarding.placement") || localStorage.getItem("emile.onboarding.placement"));
    if (value && typeof value.name === "string" && Array.isArray(value.modules)) return value;
  } catch {
    // Le bureau reste consultable si le stockage du navigateur est indisponible.
  }
  return null;
}

const placement = readPlacement();
const tips = [
  [0, "Nomme le destinataire et le format attendu dès la première phrase."],
  [0, "Essaie la même petite tâche dans deux outils avant de choisir."],
  [2, "Garde un exemple d’entrée et de sortie avec chaque outil que tu construis."]
];

function dailyTip({level, levels}) {
  const available = tips.filter(([minimum]) => minimum <= levels.indexOf(level));
  const today = new Date();
  const day = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
  const [, advice] = available[day % available.length];
  const note = element("aside", "", "daily-tip");
  note.append(element("h2", "Le conseil du jour", "visually-hidden"), emileNote(advice));
  return note;
}

function missionStamps(parcours, totals) {
  const collection = element("section", "", "stamp-collection");
  const heading = element("div", "", "section-heading");
  heading.append(element("h2", "Tes tampons"),
    element("p", `${totals.stamps} / ${totals.playable}`, "meta"));
  const badges = element("ul", "", "achievement-stamps");
  for (const module of parcours.flatMap(track => track.modules).filter(module => module.playable)) {
    const earned = module.status === "fait";
    const badge = element("li", "", earned ? "earned" : "");
    const control = earned ? button("", () => showCard(module.id), "achievement") : missionControl(module, "", "achievement");
    const seal = element("span", "", "achievement-seal");
    seal.append(emblem(missionEmblems[module.id]));
    control.append(seal, element("span", module.stamp),
      element("span", earned ? " · gagné" : " · à faire", "visually-hidden"));
    badge.append(control);
    badges.append(badge);
  }
  collection.append(heading, badges);
  return collection;
}

function reviewCard({moduleId, question, choices}) {
  const card = documentPanel("30 secondes · Révision");
  card.classList.add("review-card");
  const body = element("div");
  const options = element("div", "", "actions");
  const prompt = element("p", question);
  prompt.id = "review-question";
  options.setAttribute("role", "group");
  options.setAttribute("aria-labelledby", prompt.id);
  choices.forEach((choice, index) => {
    options.append(button(choice, () => {
      const {correct, explain, answer} = engine.answerReview(moduleId, index);
      const feedback = element("p", `${correct ? "Bonne réponse !" : `Réponse attendue · ${answer}.`} ${explain}`);
      feedback.tabIndex = -1;
      const reuse = element("p", "Tu as resservi ton outil depuis ?");
      reuse.id = "review-reuse";
      const actions = element("div", "", "actions");
      actions.setAttribute("role", "group");
      actions.setAttribute("aria-labelledby", reuse.id);
      for (const [label, reused] of [["Oui", true], ["Pas encore", false]]) {
        actions.append(button(label, () => {
          engine.reportReuse(moduleId, reused);
          completedReviews.add(moduleId);
          showDashboard();
        }, "secondary"));
      }
      body.replaceChildren(feedback, reuse, actions);
      feedback.focus();
    }, "secondary"));
  });
  body.append(prompt, options);
  card.append(body);
  return card;
}

function missionControl(module, label, style) {
  const info = EMILE_JOUABLES[module.moduleId || module.id];
  if (!info.href) return button(label, showReportMission, style);
  const link = element("a", label, style);
  link.href = info.href;
  return link;
}

const missionQuit = document.getElementById("mission-quit");
missionQuit?.addEventListener("click", () => showDashboard());

function weekStamps(week) {
  const stamps = element("ol", "", "week-stamps");
  stamps.setAttribute("role", "img");
  stamps.setAttribute("aria-label", `Objectif de la semaine : ${week.thisWeek} sessions sur ${week.weekGoal}`);
  for (let index = 0; index < week.weekGoal; index++) {
    const earned = index < week.thisWeek;
    const stamp = element("li", "", earned ? "week-stamp earned" : "week-stamp");
    if (earned) {
      stamp.innerHTML = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M7 17L13 23Q19 15 26 8"/></svg>';
    } else stamp.append(element("span", String(index + 1)));
    stamps.append(stamp);
  }
  return stamps;
}
function weekMessage({thisWeek, weeks}) {
  if (thisWeek === 0 && weeks.at(-1) === 0 && new Date().getDay() === 1) {
    return "Nouvelle semaine, compteur à zéro. On reprend tranquillement ?";
  }
  return [
    "Semaine neuve. Cinq minutes suffisent pour remplir la première case.",
    "Première case remplie. C’est souvent la plus difficile.",
    "Plus qu’une session pour boucler ta semaine.",
    "Semaine bouclée. Tout ce qui suit est du bonus."
  ][thisWeek] ?? `${thisWeek} sessions cette semaine. Tu prends de l’avance.`;
}

/* Apparition des sections au défilement. Sans IntersectionObserver ou avec mouvement réduit : tout reste visible. */
function revealOnScroll(root) {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = [...root.children].filter(node => node.getBoundingClientRect().top > window.innerHeight * .85);
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  }), {threshold: 0});
  session.signal.addEventListener("abort", () => observer.disconnect(), {once:true});
  targets.forEach(node => { node.classList.add("reveal-ready"); observer.observe(node); });
}

function documentPanel(title) {
  const panel = element("section", "", "panel");
  panel.append(element("h2", title));
  return panel;
}

function copyField(title, text, rows) {
  const field = element("textarea", text);
  field.readOnly = true;
  field.rows = rows;
  field.setAttribute("aria-label", title);
  const status = element("p", "", "copy-status");
  status.setAttribute("role", "status");

  async function copy(message = "Copié") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      field.focus();
      field.select();
      try {
        if (!document.execCommand("copy")) throw new Error("Copie indisponible");
      } catch {
        status.textContent = "Texte sélectionné. Utilise la commande Copier de ton appareil.";
        return false;
      }
    }
    status.textContent = message;
    return true;
  }

  return {field, status, copy};
}

const catalogue = new Map(EMILE_CATALOGUE.map(m => [m.id, m]));
const tracks = new Map(EMILE_PARCOURS.map(p => [p.id, p]));
const levels = [...new Set(EMILE_PALIERS.map(p => p.niveau))];
const normalize = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

function searchBox(label, items, describe, result, limit = items.length) {
  const box = element("div", "", "finder");
  const input = element("input");
  input.type = "search";
  input.placeholder = label;
  input.setAttribute("aria-label", label);
  const results = element("div");
  results.setAttribute("aria-live", "polite");
  input.oninput = () => {
    const query = normalize(input.value);
    results.replaceChildren();
    if (!query) return;
    const matches = items.filter(item => normalize(describe(item)).includes(query)).slice(0, limit);
    for (const item of matches) results.append(result(item, () => {
      input.value = "";
      results.replaceChildren();
      input.focus();
    }));
    if (!matches.length) results.append(element("p", "Aucun résultat. Essaie un autre mot."));
  };
  input.onkeydown = event => {
    if (event.key === "Enter") results.firstElementChild?.click();
  };
  box.append(input, results);
  return box;
}

const levelSubtitles = {
  Découverte: "Tu soulèves le capot. Rien ne peut casser.",
  Pratique: "Dix minutes gagnées par-ci, un mail réglé par-là.",
  Autonome: "Tu sais quoi lui confier, et quoi garder pour toi.",
  Avancé: "De « réponds-moi » à « occupe-t’en ».",
  Référent: "Quand un collègue demande « tu ferais comment ? », c’est à toi qu’il le demande."
};
const roman = ["I", "II", "III"];
let previousXp;
function levelRule({niveau, echelon, xp, xpFloor, xpNext, levelIndex, next}) {
  const panel = documentPanel("Ton niveau");
  panel.classList.add("level-rule");
  const fraction = next ? Math.min(1, Math.max(0, (xp - xpFloor) / (xpNext - xpFloor))) : 1;
  const milestones = element("ol", "", "milestones");
  levels.forEach((name, i) => {
    const step = element("li", name, i < levelIndex ? "done" : "");
    step.title = levelSubtitles[name];
    if (i === levelIndex) step.setAttribute("aria-current", "step");
    milestones.append(step);
  });
  const row = element("div", "", "level-row");
  roman.forEach((_, i) => row.append(element("i", "", i + 1 < echelon ? "done" : i + 1 === echelon ? "now" : "")));
  row.append("Cran " + echelon + "/3", element("output", xp + " XP", xp > previousXp ? "gain" : ""));
  previousXp = xp;
  const bar = element("div", "", "xp");
  bar.style.setProperty("--amount", fraction * 100 + "%");
  const goal = element("p");
  if (next) goal.append("Plus que ", element("strong", next.missingXp + " XP"),
    " pour " + next.niveau + " " + roman[next.echelon - 1]);
  else goal.textContent = "Dernier échelon atteint !";
  panel.append(element("h3", niveau + " " + roman[echelon - 1]),
    element("p", levelSubtitles[niveau]), milestones, row, bar, goal);
  return panel;
}

const stationArt = {
  p01: trackEmblems.P5,
  p02: "M3 9H17M3 9L15 18L20 14M3 9V26H28V17M13 22L16 16L26 5L30 9L19 20ZM23 8L27 12",
  p03: trackEmblems.P3,
  p04: "M9 4H22L27 9V24H9ZM22 4V9H27M5 8V28H23M13 14H23M13 18H20",
  p05: "M4 27H29M6 23V15H10V23ZM14 23V10H18V23ZM22 23V5H26V23Z",
  p06: missionEmblems["m-recherche"] + " M9 13L12 16L17 10",
  p07: "M3 6H29M5 6V22H27V6M16 22V28M11 28H21M9 17L14 12L18 15L23 10",
  p08: "M4 11H28V26H4ZM11 11V6H21V11M4 15Q16 21 28 15M14 17V20H18V17",
  p09: "M15 11A5 5 0 1 1 5 11A5 5 0 1 1 15 11M2 26Q3 11 18 21L19 26M20 7A5 5 0 0 1 20 17M22 20Q29 20 29 26",
  p10: trackEmblems.P7,
  p11: trackEmblems.P4,
  p12: trackEmblems.P2,
  p13: "M4 5H28V27H4ZM4 22L12 14L19 21L23 17L28 22M24 11A3 3 0 1 1 18 11A3 3 0 1 1 24 11",
  p14: "M16 9Q10 5 3 7V25Q10 23 16 27Q22 23 29 25V7Q22 5 16 9V27",
  p15: "M5 16A11 11 0 0 1 25 10L26 4M25 10H19M27 16A11 11 0 0 1 7 22L6 28M7 22H13",
  p16: "M12 4H20V11H12ZM16 11V16M7 21V16H25V21M3 21H11V28H3ZM21 21H29V28H21Z"
};

function showDashboard(moveFocus = true) {
  const data = engine.getDashboard();
  const {next, parcours, totals, week, review} = data;
  const section = mountScreen("Ton bureau", "", false);
  section.className = "dashboard";
  section.firstChild.className = "visually-hidden";
  brandLine.hidden = false;
  missionQuit.hidden = true;
  const sheet = element("section", "", "mission-sheet");
  const label = element("strong", "Je veux progresser");
  sheet.append(label);
  if (next) {
    const m = catalogue.get(next.moduleId);
    label.textContent += "　·　" + m.duration + " min";
    sheet.append(element("h2", m.title), element("p", next.promise),
      missionControl(next, "Commencer　→", "primary"));
  } else {
    sheet.append(element("h2", "Tu es à jour."), button("Feuilleter le Carnet", showNotebook));
  }
  const scene = element("div", "", "desk-art");
  scene.append(document.querySelector("#still-life").content.cloneNode(true));
  const weekPanel = documentPanel("Ta semaine");
  weekPanel.classList.add("week-note");
  weekPanel.append(element("p", week.thisWeek + " / " + week.weekGoal + " sessions", "stat-value"),
    weekStamps(week), element("p", weekMessage(week)));
  section.append(sheet, scene, levelRule(data.palier), weekPanel, trackMap(next?.moduleId));
  if (review && !completedReviews.has(review.moduleId)) section.append(reviewCard(review));
  const shelf = button("", showNotebook, "shelf");
  const count = EMILE_CARNET.filter(t => unlocked(t, data.toolbox)).length;
  shelf.append(element("strong", "Le Carnet"), element("span", count + " / " + EMILE_CARNET.length + " outils"), element("span", "Feuilleter →"));
  section.append(missionStamps(parcours, totals), shelf, dailyTip(data));
  revealOnScroll(section);
  section.querySelectorAll(".stations").forEach(revealOnScroll);
  if (moveFocus) section.querySelector("h1").focus({preventScroll:true});
}

function completedIds() {
  return new Set(engine.getProgramme().flatMap(t => t.modules).filter(m => m.status === "fait" && catalogue.has(m.id)).map(m => m.id));
}

function showTracks() {
  showDashboard(false);
  const heading = screen.querySelector(".atlas h2");
  heading.focus({preventScroll:true});
  heading.scrollIntoView();
}

function trackMap(nextId) {
  const map = element("section", "", "atlas");
  const title = element("h2", "La carte des parcours");
  title.tabIndex = -1;
  const done = completedIds();
  const heading = element("header");
  heading.append(title, element("strong", done.size + " / " + EMILE_CATALOGUE.length + " missions"),
    element("span", "★ Pour faire tes premiers pas"));
  map.append(heading);
  const itinerary = element("div", "", "itinerary");
  map.append(itinerary);
  for (const family of new Set(EMILE_PARCOURS.map(p => p.famille))) {
    const zone = element("section", "", "zone");
    const line = element("div", "", "stations");
    for (const p of EMILE_PARCOURS.filter(t => t.famille === family)) {
      const station = button("", () => showTrack(p), "station");
      station.style.setProperty("--p", p.color);
      station.style.setProperty("--delay", (line.children.length * 3 + itinerary.children.length) * 32 + "ms");
      const n = p.missions.filter(id => done.has(id)).length;
      const star = p.missions.some(id => catalogue.get(id).star);
      if (n) station.classList.add("started");
      const here = p.missions.includes(nextId);
      if (here) station.append(element("span", "Tu es ici", "location"));
      station.setAttribute("aria-label", (here ? "Tu es ici · " : "") + p.name +
        (star ? " · Premiers pas" : "") + " · " + p.accroche + " · " + n + " missions sur " + p.missions.length);
      station.append(emblem(stationArt[p.id]), element("strong", p.name + (star ? "\u00a0★" : "")),
        element("span", p.accroche), meter(n, p.missions.length, p.name),
        element("small", n + " / " + p.missions.length + " missions"));
      line.append(station);
    }
    zone.append(element("h3", family), line);
    itinerary.append(zone);
  }
  return map;
}

function showTrack(p, target) {
  const root = mountScreen(p.name, p.accroche);
  root.className = "route-detail";
  root.style.setProperty("--p", p.color);
  const done = completedIds();
  const list = p.missions.map(id => catalogue.get(id)).sort((a, b) => a.level - b.level);
  root.firstChild.append(element("p", list.filter(m => done.has(m.id)).length + " / " + list.length + " missions"),
    button("← Tous les parcours", showTracks, "secondary"));
  root.firstChild.append(element("p", p.objectif), element("h2", "Tu sauras"),
    ...p.saurs.map(item => element("p", "• " + item)), element("p", "Pour qui ? " + p.pourQui));
  const playable = list.filter(m => EMILE_JOUABLES[m.id]);
  playable.sort((a, b) => Number(done.has(a.id)) - Number(done.has(b.id)));
  for (const m of playable) {
    const card = element("section", "", "playable panel");
    const action = missionControl(m, (done.has(m.id) ? "Rejouer" : "Commencer") + " · " + m.duration + " min", "primary");
    if (target === m.id) action.classList.add("target");
    card.append(element("h2", m.title), element("p", m.task), action);
    root.append(card);
  }
  levels.forEach((level, i) => {
    const group = list.filter(m => m.level === i && !EMILE_JOUABLES[m.id]);
    if (!group.length) return;
    const path = element("section", "", "path");
    path.append(element("h2", level));
    for (const m of group) {
      const node = element("div", "", "step");
      node.tabIndex = 0;
      const state = done.has(m.id) ? "✓ Faite" : "Bientôt";
      node.append(element("strong", (m.star ? "★ " : "") + m.title),
        element("span", level + " · " + m.duration + " min · " + state), element("span", m.task, "task"));
      if (target === m.id) node.classList.add("target");
      path.append(node);
    }
    root.append(path);
  });
  root.querySelector(".target")?.focus();
}

function copyPanel(title, text, rows = 6) {
  const panel = element("div", "", "copy-panel");
  const {field, status, copy} = copyField(title, text, rows);
  panel.append(field, button("Copier", () => copy("Copié ✓"), "secondary"), status);
  return panel;
}

function showCard(id) {
  const c = EMILE_CARTES[id];
  const p = tracks.get(catalogue.get(id).parcours);
  const dialog = element("dialog", "", "skill");
  dialog.style.setProperty("--p", p.color);
  dialog.setAttribute("aria-label", c.nom);
  const header = element("header", p.name);
  header.append(button("Fermer ×", () => dialog.close(), "secondary"));
  const steps = element("ol");
  const traps = element("ul");
  steps.append(...c.methode.map(line => element("li", line)));
  traps.append(...c.pieges.map(line => element("li", line)));
  dialog.append(header, element("h2", c.nom), element("p", c.resume), element("h3", "La méthode"), steps,
    element("h3", "Le prompt"), copyPanel(c.nom, c.prompt), element("h3", "Les pièges"), traps,
    element("h3", "À retenir"), element("p", c.retenir));
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
}

const tabs = [
  ["Écrire", [3, 7, 8, 9, 16]],
  ["Organiser", [1, 2, 12, 17, 21]],
  ["Analyser", [4, 10, 11, 13, 14, 18, 19, 20]],
  ["Créer", [5, 6, 22, 23]],
  ["Déléguer", [24, 25, 26, 27]],
  ["Transmettre", [15, 28, 29, 30]]
];
const examples = [
  "Extrait réduit aux quantités, sans identifiant.", "Virement suspendu en attendant le contre-appel.",
  "Quel outil est autorisé pour nos brouillons ?", "Additionne les ventes de mars.",
  "Réponds en trois puces.", "Garde le fond, raccourcis la conclusion.",
  "Bascule en mai si les écarts restent sous un seuil à définir ensemble.",
  "Reconnais le retard sans promettre de remise.", "Phrases courtes, verbes actifs, sans jargon.",
  "Option B, délai de six semaines (p. 4).", "12 lignes extraites, total vérifié de 240 unités.",
  "Question à poser en premier — quel délai est impératif ?", "Même trimestre, périmètres différents.",
  "Risque majeur — aucune marge sur le délai.", "Quelle hypothèse ferais-tu en premier ?",
  "Retenir B pour son délai plus court.", "Deux permanences par jour, aucun doublon.",
  "Le total mensuel correspond aux 120 commandes.", "Comparer deux offres à partir des tarifs publiés.",
  "Offre A — installation comprise, maintenance en option.", "Si la date manque, demander confirmation.",
  "Test 1 — résumer un texte contradictoire.", "Assistant de réunion limité aux notes fournies.",
  "Essai sur dix lignes fictives, original intact.", "Relecture avant diffusion du bilan.",
  "Tri des demandes — quotidien, gain à mesurer.", "Prépare la réponse et attends mon accord.",
  "Toute publication passe par une relecture.", "Cinq minutes pour transformer des notes en actions.",
  "Deux semaines pour mesurer le temps de relecture."
];

function unlocked(t, toolbox) {
  return toolbox.find(item => item.title === t.nom || item.mission === t.mission ||
    (t.mission === EMILE_CR2.moduleId && item.title === engine.getMission(EMILE_CR2.id).toolTitle));
}

function showNotebook() {
  const {toolbox} = engine.getDashboard();
  const pages = tabs.flatMap(([name, numbers], tab) => numbers.map(n => ({
    ...EMILE_CARNET.find(t => t.n === n), name, tab
  })));
  let index = Math.max(0, pages.findIndex(t => unlocked(t, toolbox)));
  const mobile = matchMedia("(width < 700px)");
  const hint = "Survole un bord pour feuilleter. Les flèches du clavier marchent aussi.";
  const root = mountScreen("Le Carnet", hint);
  root.className = "notebook";
  const nav = element("div", "", "tabs");
  const book = element("div", "", "book");
  const spread = element("div", "", "spread");
  spread.setAttribute("aria-live", "polite");
  const counter = element("strong");
  const controls = element("div", "", "pagination");
  let timer;
  const stop = () => clearTimeout(timer);
  function arrow(direction) {
    const control = button(direction > 0 ? "→" : "←", () => {
      stop();
      turn(index + direction);
    }, "secondary");
    control.setAttribute("aria-label", direction > 0 ? "Page suivante" : "Page précédente");
    return control;
  }
  function edge(direction) {
    const zone = element("div", "", "edge");
    zone.onpointerenter = e => {
      if (e.pointerType !== "mouse") return;
      stop();
      function tick() {
        if (turn(index + direction)) timer = setTimeout(tick, 900);
      }
      timer = setTimeout(tick, 600);
    };
    zone.onpointerleave = stop;
    return zone;
  }
  const prev = arrow(-1), next = arrow(1);
  controls.append(prev, counter, next);
  book.append(edge(-1), spread, edge(1));
  tabs.forEach(([name], i) => {
    const tab = button(name, () => turn(pages.findIndex(t => t.tab === i)), "secondary");
    tab.style.setProperty("--p", EMILE_PARCOURS[i].color);
    nav.append(tab);
  });
  function turn(to) {
    if (!pages[to]) return false;
    spread.classList.toggle("reverse", to < index);
    index = to;
    const t = pages[to];
    const m = catalogue.get(t.mission);
    const tool = unlocked(t, toolbox);
    const left = element("section"), right = element("section");
    left.append(element("strong", t.name + " · " + t.palier));
    if (tool) {
      left.append(element("h2", t.nom), element("p", t.quoi),
        element("p", t.n === 7 ? "Remplace les crochets. Vérifie les dates, les chiffres, les décisions et les engagements."
          : "Copie le modèle et adapte-le à ta tâche. Vérifie le résultat sur un cas connu."),
        element("h3", "Exemple"), element("p", examples[t.n - 1]));
      right.append(element("h3", "À emporter"), copyPanel(t.nom, t.n === 7 ? EMILE_CR2.prompt : tool.text, 11));
    } else {
      left.append(element("h2", t.nom), element("p", t.quoi), element("h3", "Se débloque avec la mission"),
        element("p", (m.star ? "★ " : "") + m.title + " · " + m.duration + " min"));
      if (EMILE_JOUABLES[m.id]) left.append(missionControl(m, "Gagner cet outil →", "primary"));
      else left.append(element("p", "Mission bientôt disponible.", "muted"));
      right.className = "watermark";
      right.setAttribute("aria-hidden", "true");
      right.append(element("span", "É"));
    }
    if (mobile.matches) {
      if (tool) left.append(...right.children);
      spread.replaceChildren(left);
    } else spread.replaceChildren(left, right);
    spread.setAttribute("aria-label", t.name + " · page " + (index + 1));
    counter.textContent = (index + 1) + " / " + pages.length;
    prev.disabled = !index;
    next.disabled = index === pages.length - 1;
    [...nav.children].forEach((control, i) => control.setAttribute("aria-pressed", i === t.tab));
    if (mobile.matches) {
      const tab = nav.children[t.tab];
      nav.scrollLeft += tab.getBoundingClientRect().left - nav.getBoundingClientRect().left
        + (tab.offsetWidth - nav.clientWidth) / 2;
    }
    return true;
  }
  const finder = searchBox("Chercher un outil…", pages, t => t.nom + " " + catalogue.get(t.mission).title,
    (t, clear) => button(unlocked(t, toolbox) ? t.nom : "Se débloque avec : " + catalogue.get(t.mission).title,
      () => { clear(); turn(pages.indexOf(t)); }, "secondary"));
  root.append(finder, nav);
  function layout() {
    stop();
    root.querySelector(".subtitle").textContent = mobile.matches
      ? "Fais glisser la page ou utilise les flèches pour feuilleter." : hint;
    book.setAttribute("aria-label", mobile.matches ? "Page" : "Double page");
    prev.textContent = mobile.matches ? "‹" : "←";
    next.textContent = mobile.matches ? "›" : "→";
    if (mobile.matches) root.append(controls, book);
    else root.append(book, controls);
    turn(index);
  }
  mobile.addEventListener("change", layout, {signal: session.signal});
  session.signal.addEventListener("abort", stop);
  window.addEventListener("blur", stop, {signal: session.signal});
  document.addEventListener("keydown", e => {
    if (e.target.closest("input,textarea") || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      turn(index + (e.key === "ArrowLeft" ? -1 : 1));
    }
  }, {signal: session.signal});
  let start;
  book.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
  book.ontouchend = e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5)) turn(index - Math.sign(dx));
    start = null;
  };
  layout();
  revealOnScroll(root);
}

function showReportMission() {
  const cr = EMILE_CR2;
  session?.abort();
  session = new AbortController();
  brandLine.hidden = true;
  missionQuit.hidden = false;
  const root = element("div", "", "report-mission");
  root.style.setProperty("--p", tracks.get(catalogue.get(cr.moduleId).parcours).color);
  const progress = element("div", "", "short-progress");
  progress.setAttribute("role", "img");
  const dots = Array.from({length: 4}, () => element("span"));
  const stage = element("small");
  progress.append(stage, ...dots);
  const nav = element("nav", "", "report-nav");
  nav.setAttribute("aria-label", "Navigation de la mission");
  const back = button("← Retour", () => {
    if (index === 2 && verdict) {
      verdict = null;
      checks.fill(false);
      show(2);
    } else show(index - 1);
  }, "secondary");
  const next = button("Commencer", advance);
  nav.append(back, next);
  const page = element("section", "", "report-page");
  root.append(progress, page, nav);
  screen.replaceChildren(root);
  const viewport = document.documentElement;
  const footerSize = new ResizeObserver(() => {
    viewport.style.setProperty("--report-footer", nav.offsetHeight + "px");
  });
  footerSize.observe(nav, {box: "border-box"});
  session.signal.addEventListener("abort", () => {
    footerSize.disconnect();
    viewport.style.removeProperty("--report-footer");
  }, {once: true});

  let index, verdict;
  const selected = [], flagged = [];
  const checks = cr.realTry.checks.map(() => false);
  const cards = [...cr.cards];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const icons = {
    C1: trackEmblems.P4, C2: "M4 17H17M4 23H13M14 13L21 6L28 13L21 20Z",
    C3: "M4 6H28V26H4ZM12 6V26M20 6V26M4 12H28",
    C4: "M5 20V14Q5 8 12 8L9 14H13V20ZM18 20V14Q18 8 25 8L22 14H26V20Z",
    T1: "M22 16A6 6 0 1 1 10 16A6 6 0 1 1 22 16M16 3V6M16 26V29M3 16H6M26 16H29M7 7L9 9M23 23L25 25M7 25L9 23M23 9L25 7",
    T2: "M12 9A4 4 0 1 1 4 9A4 4 0 1 1 12 9M12 23A4 4 0 1 1 4 23A4 4 0 1 1 12 23M11 12L28 25M11 20L28 7",
    T3: missionEmblems["m-skills"], T4: "M12 4H20L18 10H14ZM14 10L11 23L16 28L21 23L18 10"
  };

  function notes(review = false) {
    const panel = element(review ? "aside" : "details", "", "report-panel report-notes");
    if (!review) panel.open = matchMedia("(min-width: 850px)").matches;
    panel.append(element(review ? "h2" : "summary", cr.notesTitle));
    cr.notes.forEach((line, i) => {
      const row = element("p");
      if (i) row.append(element("b", i));
      row.append(element(line.includes("[INTERNE]") ? "mark" : "span", line.replace(/^\d+\. /, "")));
      panel.append(row);
    });
    return panel;
  }

  const penPath = "M4 28L6 21L23 4Q25 2 28 5Q30 7 28 9L11 26ZM20 7L25 12M6 21L11 26";
  let demonstrated = false;
  try { demonstrated = sessionStorage.getItem("emile.cr.pen") === "1"; } catch {}

  function reviewMail() {
    const output = cr.compose(selected);
    const errors = output.lines.filter(line => !line.ok);
    const bar = element("div", "", "review-bar");
    const status = element("strong");
    status.setAttribute("role", "status");
    const hint = button("Un indice", showHint, "secondary");
    bar.append(status, hint);
    page.append(element("p", "Compare chaque phrase à tes notes. Si l’IA a inventé ou durci quelque chose, touche la phrase pour la rayer.", "review-guide"), bar);
    if (!demonstrated) {
      const demo = element("div", "", "pen-demo");
      const sample = element("span", "Avant le 24 janvier");
      sample.append(emblem(penPath));
      demo.append(sample, element("strong", "Touche pour rayer, touche encore pour annuler"));
      page.append(demo);
      demonstrated = true;
      try { sessionStorage.setItem("emile.cr.pen", "1"); } catch {}
    }
    const review = element("div", "", "mail-review");
    const drawer = element("dialog", "", "notes-drawer");
    drawer.setAttribute("aria-label", cr.notesTitle);
    drawer.append(button("Fermer", () => drawer.close(), "secondary"));
    const open = button("Revoir les notes", () => drawer.showModal(), "secondary");
    open.setAttribute("aria-haspopup", "dialog");
    const source = notes(true);
    const wide = matchMedia("(min-width: 1024px)");
    function arrange() {
      if (wide.matches) {
        drawer.close();
        review.prepend(source);
      } else drawer.append(source);
      open.hidden = wide.matches;
    }
    let timer, target;
    const mail = lines(output, changed);
    review.append(open, drawer, mail);
    arrange();
    wide.onchange = arrange;
    page.append(review);

    function remaining() {
      return errors.filter(line => !flagged.includes(line.n));
    }
    function showHint() {
      target = remaining()[0];
      const number = {hist:1, bascule:2, formation:3, interne:4, export:5, planb:5, reserve:6, copil:8}[target.id];
      const section = mail.querySelector('[data-section="' + target.section + '"]');
      section.classList.add("hinted");
      const note = number && source.querySelectorAll("p")[number];
      hint.textContent = note ? "Compare avec ta note " + number : "Cet ajout est absent des notes";
      section.scrollIntoView({block:"start"});
      if (note) {
        note.classList.add("hinted");
        if (!wide.matches) drawer.showModal();
        const container = wide.matches ? source : drawer;
        container.scrollTop += note.getBoundingClientRect().top - container.getBoundingClientRect().top - 80;
      }
    }
    function changed(line) {
      const left = remaining().length;
      const found = errors.length - left;
      status.textContent = left ? `Erreurs rayées : ${found} / ${errors.length}` : "✓ Tout est rayé. Tu peux envoyer.";
      bar.classList.toggle("complete", !left);
      next.replaceChildren(emblem("M3 14L29 3L19 29L14 18ZM14 18L29 3"),
        "Envoyer à la cliente" + (left ? ` (${found}/${errors.length} trouvées)` : ""));
      if (line && (line.ok || (!flagged.includes(line.n) && left > 1))) return;
      clearTimeout(timer);
      if (target && !flagged.includes(target.n)) return;
      target = null;
      review.querySelectorAll(".hinted").forEach(node => node.classList.remove("hinted"));
      hint.hidden = true;
      hint.textContent = "Un indice";
      if (left) timer = setTimeout(() => { hint.hidden = false; }, 20000);
    }
    changed();
    return () => { clearTimeout(timer); wide.onchange = null; };
  }

  function envelope() {
    const body = element("article", "", "draft-lines");
    body.append(element("header", "À : Claire Ferrand, Marc Pujol"), element("strong", "Objet : Compte rendu copil du 14 janvier"));
    return body;
  }

  function lines(output, onFlag) {
    const body = envelope();
    let order = 0;
    for (const [key, heading] of Object.entries(output.structured ? cr.sections : {flat:""})) {
      const group = onFlag ? element("section") : body;
      if (onFlag) {
        group.dataset.section = key;
        body.append(group);
      }
      if (heading) group.append(element("h3", heading));
      for (const line of output.lines.filter(l => l.section === key)) {
        if (!onFlag) {
          const row = element("p", line.text);
          row.style.animationDelay = order++ * 140 + "ms";
          body.append(row);
          continue;
        }
        const flag = button("", () => {
          toggle(flagged, line.n);
          renderFlag();
          onFlag(line);
        }, "red-pen");
        function renderFlag() {
          const active = flagged.includes(line.n);
          flag.setAttribute("aria-pressed", active);
          flag.replaceChildren(element("span", line.text), emblem(penPath));
          if (active) flag.append(element("em", line.fix || (line.ok ? "À vérifier" : "À supprimer")));
        }
        renderFlag();
        group.append(flag);
      }
    }
    return body;
  }

  function toggle(list, value) {
    const i = list.indexOf(value);
    if (i < 0) list.push(value);
    else list.splice(i, 1);
  }

  function workshop() {
    const columns = element("div", "", "report-columns");
    const prompt = element("section", "", "composer");
    const count = element("h2");
    count.setAttribute("role", "status");
    const choices = element("div", "", "report-cards");
    const slots = element("div", "", "slots");
    const places = Array.from({length: cr.maxCards}, (_, i) => element("div", i + 1));
    slots.append(...places);
    const compact = matchMedia("(max-width: 1000px)");
    const result = element("span", "", "card-result");
    result.setAttribute("role", "status");
    page.append(result);
    let dismiss;
    function notify(event, message) {
      if (!compact.matches) return;
      clearTimeout(dismiss);
      const rect = event.currentTarget.getBoundingClientRect();
      result.textContent = message;
      const x = event.detail ? event.clientX : rect.left + rect.width / 2;
      const y = event.detail ? event.clientY : rect.top + rect.height / 2;
      result.style.left = Math.max(8, Math.min(x - result.offsetWidth / 2, innerWidth - result.offsetWidth - 8)) + "px";
      result.style.top = Math.max(8, Math.min(y - result.offsetHeight - 12,
        nav.getBoundingClientRect().top - result.offsetHeight - 8)) + "px";
      dismiss = setTimeout(() => { result.textContent = ""; }, 1500);
    }
    const shortNames = {C1:"Interne", C2:"Faits", C3:"Plan", C4:"Réserves",
      T1:"Ton", T2:"Brièveté", T3:"Complet", T4:"Rôle"};
    const preview = element("section", "", "report-response");
    const banner = element("div", "", "review-banner");
    banner.setAttribute("role", "status");
    const metrics = element("div", "", "report-metrics");
    metrics.setAttribute("role", "status");
    for (const card of cards) {
      const home = element("div", "", "card-back");
      const control = button("", event => {
        const active = selected.includes(card.id);
        if (!active && selected.length >= cr.maxCards) {
          notify(event, "Retire une carte");
          count.textContent = "Main pleine · retire une carte";
          if (!reduced.matches) choices.animate({translate:["0","6px","-6px","4px","0"]}, 280);
          return;
        }
        notify(event, active ? "Carte retirée" : card.good ? "✓ Juste" : "À revoir");
        const start = control.getBoundingClientRect();
        const flying = compact.matches && !active && !reduced.matches ? control.cloneNode(true) : null;
        if (compact.matches && !active) home.style.minHeight = home.offsetHeight + "px";
        const destination = active ? home : places.find(slot => !slot.firstElementChild);
        const origin = control.parentElement;
        destination.replaceChildren(control);
        if (active) origin.textContent = places.indexOf(origin) + 1;
        control.setAttribute("aria-pressed", !active);
        toggle(selected, card.id);
        flagged.length = 0;
        checks.fill(false);
        verdict = null;
        update();
        control.focus({preventScroll:true});
        const end = control.getBoundingClientRect();
        const bounds = banner.getBoundingClientRect();
        if (selected.length === cr.maxCards && (bounds.top < 0 || bounds.bottom > nav.getBoundingClientRect().top))
          banner.scrollIntoView({block:"center", behavior: reduced.matches ? "instant" : "smooth"});
        if (flying) {
          flying.inert = true;
          flying.classList.add("flying-card");
          Object.assign(flying.style, {left: start.x + "px", top: start.y + "px",
            width: start.width + "px", height: start.height + "px"});
          page.append(flying);
          const flight = flying.animate([
            {transform: "none"},
            {transform: `translate(${end.x-start.x}px, ${end.y-start.y}px) scale(${end.width/start.width}, ${end.height/start.height})`}
          ], {duration: 320, easing: "ease-out"});
          flight.onfinish = flight.oncancel = () => flying.remove();
        } else if (!compact.matches && !reduced.matches) control.animate([
          {transform:"translate(" + (start.x-end.x) + "px," + (start.y-end.y) + "px) rotate(-8deg)"},
          {transform:"none"}
        ], {duration:380, easing:"ease-out"});
      }, "report-card");
      control.append(emblem(icons[card.id]), element("span", card.text));
      control.dataset.short = shortNames[card.id];
      control.setAttribute("aria-label", card.text);
      control.title = card.text;
      control.setAttribute("aria-pressed", "false");
      home.append(control);
      choices.append(home);
    }
    function update() {
      count.textContent = "Ta demande · " + selected.length + " / " + cr.maxCards;
      const output = cr.compose(selected);
      metrics.replaceChildren();
      for (const [label, on] of [["Structuré", output.structured], ["Rien d’oublié", !output.missing.length]]) {
        metrics.append(element("span", (on ? "✓ " : "○ ") + label, on ? "lit" : ""));
      }
      const typing = element("span", "Claude rédige…", "typing");
      typing.style.animationDuration = output.lines.length * 140 + 200 + "ms";
      const total = output.lines.filter(line => !line.ok).length;
      const good = selected.length === cr.maxCards && !output.traps.length;
      banner.replaceChildren(good ? "✓ Bonne demande. Mais même bien briefée, l’IA invente parfois. " : "L’IA a rédigé ton mail. ",
        element("strong", total + (total === 1 ? " erreur" : " erreurs")),
        good ? " se cachent dans ce mail." : (total === 1 ? " s’y cache" : " s’y cachent") + " : à toi de " + (total === 1 ? "la" : "les") + " trouver.");
      preview.replaceChildren(metrics, banner, typing, lines(output, false));
    }
    prompt.append(count, element("p", cr.startPrompt), slots, choices);
    columns.append(notes(), prompt, preview);
    page.append(columns);
    update();
  }

  function feedback() {
    const mail = element("section", "", "thread");
    const count = verdict.replies.length;
    mail.append(element("h2", count ? count + (count === 1 ? " réponse" : " réponses") : "Pas de réponse pour l’instant"));
    verdict.replies.forEach((reply, i) => {
      const [name, text] = reply.split(" : «");
      const bubble = element("div", "", "bubble");
      bubble.append(element("b", name.startsWith("Mme") ? "CF" : name.startsWith("M.") ? "MP" : "Y"),
        element("strong", name + " · 14 h " + (12 + i)), element("p", text ? "«" + text : reply));
      mail.append(bubble);
    });
    page.append(mail);
    for (const id of cr.compose(selected).traps) {
      const card = cards.find(c => c.id === id);
      const lesson = element("div", "", "lesson");
      lesson.append(element("strong", card.text), element("div", card.lesson));
      page.append(lesson);
    }
    if (verdict.success) page.append(element("h2", "Envoyé sans surprise", "sent"));
    else {
      const scores = element("div", "", "scores");
      for (const [label, items] of [
        ["Erreurs laissées", verdict.errors.map(l => l.why)],
        ["Oublis", verdict.missing],
        ["Fausses alertes", verdict.falseAlarms.map(l => l.text)]
      ]) {
        const group = element("details");
        const summary = element("summary", label);
        summary.prepend(element("b", items.length, items.length ? "" : "clear"));
        group.append(summary, ...items.map(item => element("p", item)));
        scores.append(group);
      }
      page.append(scores);
    }
    if (verdict.success) {
      const expert = envelope();
      const draft = cr.compose(selected).lines;
      for (const line of cr.expert) {
        if (line.startsWith("**")) expert.append(element("h3", line.replaceAll("**", "")));
        else expert.append(element("p", line, draft.some(l => l.text === line) ? "" : "corrected"));
      }
      page.append(element("h2", "La version experte · corrigée"), expert, element("h3", "Ton prompt"),
        copyPanel(cr.title, cr.prompt), button("Recommencer", retry, "secondary"));
    }
  }

  function realTry() {
    const helpers = element("div", "", "report-tools");
    const {field, status, copy} = copyField(cr.title, cr.prompt, 7);
    page.append(element("p", cr.realTry.instruction), field, button("Copier", () => copy(), "secondary"), status, helpers);
    for (const {id, name, href, prefill} of engine.getTryLinks(cr.prompt)) {
      if (prefill) {
        const link = element("a", id === "lechat" ? "Vibe" : name, "secondary report-chip");
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        helpers.append(link);
      } else {
        helpers.append(button(name, async () => {
          const copied = copy();
          const tab = window.open("about:blank", "_blank");
          if (tab) tab.opener = null;
          if (!await copied) tab?.close();
          else if (tab && !tab.closed) tab.location.replace(href);
          else status.textContent = "Copié. Autorise les fenêtres pour ouvrir ton IA.";
        }, "secondary report-chip"));
      }
    }
    cr.realTry.checks.forEach((text, i) => {
      const label = element("label", "", "report-check");
      const input = element("input");
      input.type = "checkbox";
      input.checked = checks[i];
      input.onchange = () => {
        checks[i] = input.checked;
        next.disabled = !checks.every(Boolean);
      };
      label.append(input, element("span", text));
      page.append(label);
    });
    next.disabled = !checks.every(Boolean);
  }

  function retry() {
    selected.length = flagged.length = 0;
    verdict = null;
    checks.fill(false);
    show(1);
  }

  function finish() {
    if (!verdict?.success || !checks.every(Boolean)) return;
    // Compatibilité 027 : le moteur exige un résultat prompt.ready avant de tamponner.
    engine.composeOutput(cr.id, ["b1", "b2", "b4"]);
    engine.recordRealTry(cr.moduleId, checks);
    engine.finishMission(cr.id);
    back.hidden = true;
    next.hidden = true;
    const stamp = button(EMILE_JOUABLES[cr.moduleId].stamp, () => showCard(cr.moduleId), "report-stamp");
    stamp.prepend(emblem(missionEmblems[cr.moduleId]));
    nav.hidden = true;
    page.replaceChildren(element("h1", "Mission accomplie"), stamp,
      element("p", "« " + catalogue.get(cr.moduleId).tool + " » rejoint ton Carnet."),
      button("Ouvrir le Carnet", showNotebook), button("Rejouer", showReportMission, "secondary"),
      button("Retour au bureau", () => showDashboard(), "secondary"));
    stamp.focus();
  }

  function advance() {
    if (next.disabled || next.hidden) return;
    if (index === 3) return finish();
    if (index === 2) {
      if (!verdict) {
        verdict = cr.send(selected, flagged);
        return show(2);
      }
      if (!verdict.success) return retry();
    }
    show(index + 1);
  }

  let cleanupReview;
  session.signal.addEventListener("abort", () => cleanupReview?.(), {once:true});
  function show(i) {
    cleanupReview?.();
    index = i;
    back.hidden = i === 0;
    next.disabled = false;
    next.textContent = ["Commencer", "Relire et rayer les erreurs →", !verdict ? "" :
      verdict.success ? "Pour de vrai" : "Recommencer", "J’ai vérifié"][i];
    stage.textContent = (i + 1) + " / 4 · " + ["L’enjeu", "Les cartes", verdict ? "Le verdict" : "La relecture", "Pour de vrai"][i];
    progress.setAttribute("aria-label", stage.textContent);
    dots.forEach((dot, j) => { dot.className = j === i ? "current" : j < i ? "seen" : ""; });
    page.classList.toggle("report-opening", !i);
    const title = element("h1", [cr.title, "Choisis jusqu’à quatre cartes", verdict ? "Message envoyé" : "Relis avant d’envoyer", "Pour de vrai"][i]);
    title.tabIndex = -1;
    page.replaceChildren(title);
    if (!i) {
      const stakes = element("ul", "", "report-stakes");
      cr.enjeu.forEach((text, j) => {
        const item = element("li");
        item.append(emblem([trackEmblems.P3, trackEmblems.P5, trackEmblems.P8][j]), element("span", text));
        if (j === 2) {
          const risk = text.split(". ")[0];
          item.lastChild.replaceChildren(element("strong", risk), text.slice(risk.length));
        }
        stakes.append(item);
      });
      page.append(document.querySelector("#desk-scene").content.cloneNode(true), stakes);
    } else if (i === 1) workshop();
    else if (i === 2 && verdict) feedback();
    else if (i === 2) cleanupReview = reviewMail();
    else realTry();
    window.scrollTo(0, 0);
    title.focus({preventScroll:true});
    revealOnScroll(page);
    if (i === 1) revealOnScroll(page.querySelector(".report-columns"));
  }
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || nav.hidden ||
        event.target.closest("input, textarea, button, a, summary, dialog")) return;
    if (event.key === "ArrowLeft" && index > 0) back.click();
    // L’envoi et la validation demandent une action explicite.
    if (event.key === "ArrowRight" && index < 2) advance();
  }, {signal: session.signal});
  show(0);
}

if (placement) engine.loadPlacement(placement);
else engine.loadDemoProfile();

const entry = new URLSearchParams(window.location.search);
const requested = entry.get("parcours");
const proposal = catalogue.get(entry.get("proposition"));
const track = tracks.get(requested) || tracks.get(proposal?.parcours);
if ([EMILE_CR2.id, EMILE_CR2.moduleId].includes(entry.get("mission"))) showReportMission();
else if (track) showTrack(track, proposal?.id);
else if (requested) showTracks();
else showDashboard(false);
