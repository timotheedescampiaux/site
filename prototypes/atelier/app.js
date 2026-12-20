"use strict";

const engine = window.KenloEngine;
// Le forçage suit les retours au bureau dans cet onglet sans changer le groupe tiré.
function choisirMailDuBureau() {
  const variante = new URLSearchParams(window.location.search).get("variante");
  const cle = "emile.variante.mail.forcee";
  try {
    if (variante === "fiche" || variante === "logiciel") {
      window.sessionStorage.setItem(cle, variante);
    } else {
      const forcee = window.sessionStorage.getItem(cle);
      if (forcee === "fiche" || forcee === "logiciel") {
        window.choisirVarianteMail(forcee);
        return;
      }
    }
  } catch {}
  window.choisirVarianteMail();
}
choisirMailDuBureau();
const brandLine = document.querySelector("#brand-line");
const screen = document.querySelector("#screen");
let session;
const completedReviews = new Set();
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

/* meter() est défini dans bureau.js (partagé avec l'accueil). */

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
    seal.append(emblem(missionEmblems[module.id] || stationArt[catalogue.get(module.id).parcours]));
    control.append(seal, element("span", module.stamp),
      element("small", engine.competence(module.id)));
    badge.append(control);
    badges.append(badge);
  }
  collection.append(heading, badges);
  return collection;
}

function reviewCard({moduleId, question, choices, etape, etapes}) {
  const card = documentPanel("30 secondes · Révision " + etape + " sur " + etapes);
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
      const due = engine.nextReviewAt(moduleId);
      feedback.append(!correct ? " On la revoit demain." : due
        ? " Prochaine révision dans " + Math.round((due - Date.now()) / 86400000) + " jours."
        : " Toutes les révisions sont faites.");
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
      if (field.closest("details")) field.closest("details").open = true;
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
const mailPilote = EMILE_JOUABLES["m-reformule"];
const autresPilotes = ["m-formule", "m-synthese"];
for (const id of ["m-reformule", ...autresPilotes]) {
  const {title, promise} = EMILE_JOUABLES[id];
  catalogue.set(id, {...catalogue.get(id), title, task: promise});
}
const tracks = new Map(EMILE_PARCOURS.map(p => [p.id, p]));
const normalize = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

function placementCard() {
  const card = element("section", "", "placement-invite desk-test");
  const link = element("a", "Commencer le test →");
  link.href = "../positionnement/index.html";
  const copy = element("div");
  copy.append(element("h2", "Fais ton test de niveau"),
    element("p", "9 défis, 4 minutes, zéro QCM. Le test s'adapte à tes réponses, puis tes missions s'adaptent à ton niveau."), link);
  const art = element("div", "", "placement-art");
  art.setAttribute("aria-hidden", "true");
  art.append(element("i"), element("b"));
  card.append(copy, art);
  return card;
}

function dailyGauge(today) {
  const gauge = element("span", "", "daily-gauge");
  const count = Math.min(today.sessions, today.goal);
  for (let i = 0; i < today.goal; i++) gauge.append(element("i", "", i < count ? "filled" : ""));
  gauge.append(count + "/" + today.goal + " aujourd'hui");
  return gauge;
}

function reminder() {
  const key = "emile.rappel.v1";
  const label = element("label", "", "reminder");
  const input = element("input");
  input.type = "checkbox";
  const status = element("small", "Pour penser à ta session. Ce prototype garde ton choix ici, sans envoyer de message.");
  status.setAttribute("aria-live", "polite");
  const date = engine.getToday().date;
  try { input.checked = localStorage.getItem(key) === date; } catch {}
  input.onchange = () => {
    try {
      if (input.checked) localStorage.setItem(key, date);
      else localStorage.removeItem(key);
      status.textContent = input.checked ? "Choix enregistré ici. Aucun message ne sera envoyé." : "Choix retiré.";
    } catch {
      input.checked = !input.checked;
      status.textContent = "Stockage indisponible. Choix inchangé.";
    }
  };
  label.append(input, "M'envoyer un rappel demain", status);
  return label;
}

function addPalierLinks(panel, level, today) {
  const {targets, blocked} = palierOptions(placement, level, today);
  if (blocked) panel.append(element("p", "Fais une mission, puis retente."));
  if (!targets.length) return;
  function link(index, text, style) {
    const a = element("a", text, style);
    a.href = "../positionnement/index.html?palier=" + index;
    return a;
  }
  panel.append(link(targets[0], "Valider le palier suivant · 4 défis, 2 min", "palier-link"));
  if (targets.length === 1) return;
  const choices = element("details", "", "palier-choices");
  choices.append(element("summary", "Viser plus haut"));
  for (const index of targets.slice(1)) {
    const p = level.paliers[index];
    choices.append(link(index, p.niveau + " " + ["I", "II", "III"][p.echelon - 1], "palier-chip"));
  }
  panel.append(choices);
}

function choixMissions(next) {
  const pilotes = element("aside", "", "pilotes-v2");
  pilotes.style.cssText = "display:grid;grid-template-columns:minmax(0,1fr);overflow-wrap:anywhere";
  const invitation = missionControl({id: "m-reformule"}, mailPilote.title, "primary");
  invitation.style.cssText = "background:var(--ocre-lumiere);color:var(--encre-900);justify-content:center";
  const autres = element("details");
  const ouvrir = element("summary", "Voir les autres missions");
  ouvrir.style.cssText = "min-height:48px;padding-block:14px;cursor:pointer";
  const liste = element("div");
  liste.style.cssText = "display:grid;grid-template-columns:minmax(0,1fr);gap:.5rem";
  const ids = new Set(autresPilotes);
  if (next && EMILE_JOUABLES[next.moduleId] && next.moduleId !== "m-reformule") ids.add(next.moduleId);
  for (const id of ids) {
    const action = missionControl({id}, catalogue.get(id).title, "secondary");
    action.style.minHeight = "48px";
    liste.append(action);
  }
  autres.append(ouvrir, liste);
  pilotes.append(element("strong", "Une mission en 5 minutes"),
    element("span", mailPilote.promise), invitation, autres);
  return pilotes;
}

function libelleAtelier() {
  try {
    const etat = JSON.parse(localStorage.getItem("emile:atelier:verifier:v1"));
    if (etat?.ficheVue === true || etat?.phase === "fiche") return "Revoir l’atelier";
    if (etat?.phase || etat?.phase === 0) return "Reprendre l’atelier";
  } catch {
    // Le lien reste disponible si le stockage est bloqué ou illisible.
  }
  return "Ouvrir l’atelier";
}

function atelierVerifier() {
  const bloc = documentPanel("Que peut-on annoncer lundi ?");
  bloc.style.cssText = "grid-column:1/-1;background:var(--papier);overflow-wrap:anywhere";
  bloc.prepend(element("strong", "Atelier · 18 min"));
  const lien = element("a", libelleAtelier(), "secondary");
  lien.href = "../missions/atelier-verifier.html";
  lien.style.minHeight = "48px";
  bloc.append(element("p", "Vérifie une synthèse avant de déplacer un renfort."), lien);
  return bloc;
}

function showDashboard(moveFocus = true) {
  const data = engine.getDashboard();
  const {next, parcours, totals, week, review} = data;
  const section = mountScreen("Ton bureau", "", false);
  section.className = "dashboard";
  section.firstChild.className = "visually-hidden";
  brandLine.hidden = false;
  missionQuit.hidden = true;
  const sheet = element("section", "", "mission-sheet");
  const today = engine.getToday();
  const tested = placement?.source === "test";
  const series = today.streak
    ? "🔥 " + today.streak + " jour" + (today.streak > 1 ? "s" : "") + " d'affilée"
    : today.firstDay ? "Série à commencer" : "Nouvelle série aujourd'hui";
  brandLine.setAttribute("aria-live", "polite");
  // Sans test de niveau préalable, le premier jour tient en une mission.
  const jauge = today.firstDay && !tested ? {...today, goal: 1} : today;
  brandLine.replaceChildren(dailyGauge(jauge), element("span", series));
  section.append(choixMissions(next));
  section.append(atelierVerifier());

  if (tested) {
    sheet.append(dailyGauge(today));
    if (today.reached) {
      sheet.append(element("h2", "Objectif du jour atteint"), element("strong", series),
        element("p", "Reviens demain pour garder ta série"), reminder());
    } else if (today.firstDay && !today.sessions) {
      sheet.append(element("p", "Une mission suffit pour ton premier jour."));
    } else if (today.firstDay && today.sessions === 1) {
      sheet.append(element("p", "Test fait : c'était ta 1re session. Encore une mission de 5 min et ton objectif du jour est atteint."));
    } else if (today.sessions) {
      sheet.append(element("p", "Encore une, et l'objectif du jour est atteint"));
    }
  }
  if (!next) sheet.append(element("h2", "Tu es à jour."), button("Voir ma collection →", showNotebook, "secondary"));
  const scene = element("div", "", "desk-art");
  scene.append(document.querySelector("#still-life").content.cloneNode(true));
  const weekPanel = documentPanel("Ta semaine");
  weekPanel.classList.add("week-note");
  weekPanel.append(element("p", week.thisWeek + " / " + week.weekGoal + " sessions", "stat-value"),
    weekStamps(week), element("p", weekMessage(week)));
  const level = levelRule(data.palier);
  addPalierLinks(level, data.palier, today);
  section.append(scene);
  if (placement && !tested) section.append(placementCard());
  if (sheet.childElementCount) {
    sheet.style.gridColumn = "1 / -1";
    section.append(sheet);
  }
  if (data.palier.faites >= 3) showOffer(section);
  section.append(level, weekPanel, trackMap(next?.moduleId));
  if (review && !completedReviews.has(review.moduleId)) section.append(reviewCard(review));
  const shelf = button("", showNotebook, "shelf");
  const count = collection(data).count;
  shelf.append(element("strong", "Le Carnet"), element("span", count + " / " + EMILE_CARNET.length + " outils"), element("span", "Voir ma collection →"));
  section.append(missionStamps(parcours, totals), shelf, dailyTip(data));
  section.id = "bureau";
  const compte = element("a", "Mon compte", "emile-note");
  compte.href = "compte.html";
  section.querySelector(".daily-tip").append(compte);
  shelf.id = "carnet";
  const nav = element("nav", "", "desk-nav");
  nav.setAttribute("aria-label", "Dans le bureau");
  for (const title of ["Bureau", "Parcours", "Carnet"]) {
    const anchor = element("a", title);
    anchor.href = "#" + title.toLowerCase();
    nav.append(anchor);
  }
  screen.append(nav);
  revealOnScroll(section);
  section.querySelectorAll(".stations").forEach(revealOnScroll);
  if (moveFocus) section.querySelector("h1").focus({preventScroll:true});
}

function showOffer(section) {
  const key = placement ? "emile.offre.vue" : "emile.offre.demo.vue";
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, "1");
  } catch { return; }
  const offer = documentPanel("Ce qui arrive après la bêta");
  offer.classList.add("offer");
  offer.append(element("p", "La bêta reste gratuite. Les outils gagnés restent à toi. L’offre complète coûtera autour de 29 € les 3 mois. Ce prix reste à tester."),
    button("Ça m'intéresse", () => {
      engine.track("offre_interet");
      offer.replaceChildren(element("p", "Merci pour ton avis !"));
    }, "secondary"), button("Pas maintenant", () => offer.remove(), "skip-test"));
  section.append(offer);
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

let fullProgramme = false;
function trackMap(nextId) {
  const map = element("section", "", "atlas");
  const title = element("h2", "La carte des parcours");
  title.tabIndex = -1;
  const done = completedIds();
  const heading = element("header");
  map.id = "parcours";
  heading.append(title, element("strong", Object.keys(EMILE_JOUABLES).length + " missions jouables en bêta · " + EMILE_PARCOURS.length + " parcours en préparation"),
    element("span", "★ Pour faire tes premiers pas"));
  for (const [all, label] of [[false, "Jouables maintenant"], [true, "Tout le programme"]]) {
    const filter = button(label, () => {
      fullProgramme = all;
      const updated = trackMap(nextId);
      map.replaceWith(updated);
      updated.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    }, "secondary");
    filter.setAttribute("aria-pressed", String(all === fullProgramme));
    heading.append(filter);
  }
  map.append(heading);
  const itinerary = element("div", "", "itinerary");
  map.append(itinerary);
  for (const family of new Set(EMILE_PARCOURS.map(p => p.famille))) {
    const zone = element("section", "", "zone");
    const line = element("div", "", "stations");
    for (const p of EMILE_PARCOURS.filter(t => t.famille === family)) {
      const missions = p.missions.filter(id => fullProgramme || EMILE_JOUABLES[id]);
      if (!missions.length) continue;
      const station = button("", () => showTrack({...p, missions}), "station");
      station.style.setProperty("--p", p.color);
      station.style.setProperty("--delay", (line.children.length * 3 + itinerary.children.length) * 32 + "ms");
      const n = missions.filter(id => done.has(id)).length;
      const star = missions.some(id => catalogue.get(id).star);
      if (n) station.classList.add("started");
      const here = missions.includes(nextId);
      if (here) station.append(element("span", "Tu es ici", "location"));
      station.setAttribute("aria-label", (here ? "Tu es ici · " : "") + p.name +
        (star ? " · Premiers pas" : "") + " · " + p.accroche + " · " + n + " missions sur " + missions.length);
      station.append(emblem(stationArt[p.id]), element("strong", p.name + (star ? "\u00a0★" : "")),
        element("span", p.accroche), meter(n, missions.length, p.name),
        element("small", n + " / " + missions.length + (missions.length > 1 ? " missions" : " mission")));
      line.append(station);
    }
    if (!line.children.length) continue;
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
  root.firstChild.append(element("p", list.filter(m => done.has(m.id)).length + " / " + list.length + (list.length > 1 ? " missions" : " mission")),
    button("← Tous les parcours", showTracks, "secondary"));
  root.firstChild.append(element("p", p.objectif), element("h2", "Tu sauras"),
    ...p.saurs.map(item => element("p", "• " + item)), element("p", "Pour qui ? " + p.pourQui));
  const playable = list.filter(m => EMILE_JOUABLES[m.id]);
  playable.sort((a, b) => Number(done.has(a.id)) - Number(done.has(b.id)));
  for (const m of playable) {
    const card = element("section", "", "playable panel");
    const action = missionControl(m, (done.has(m.id) ? "Rejouer" : "Commencer") + " · " + m.duration + " min", "primary");
    if (target === m.id) action.classList.add("target");
    card.append(element("h2", m.title), element("p", m.task), element("strong", engine.competence(m.id)), action);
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
      node.append(element("strong", (m.star ? "★ " : "") + m.title),
        element("span", level + " · " + m.duration + " min · En préparation"), element("span", m.task, "task"));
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
  if (!c) {
    const {cards} = collection(engine.getDashboard());
    const index = cards.findIndex(card => card.mission === id);
    return index >= 0 ? inspectCard(cards, index) : showNotebook();
  }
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

function collection({toolbox, parcours, stampedAt}) {
  const done = new Set(parcours.flatMap(p => p.modules).filter(m => m.status === "fait").map(m => m.id));
  const cards = Carnet.cards.map(t => {
    const report = t.mission === EMILE_CR2.moduleId;
    const item = toolbox.find(x => x.title === t.nom || x.mission === t.mission ||
      (report && x.title === engine.getMission(EMILE_CR2.id).toolTitle));
    return {...t, earned: Boolean(t.offerte || item || done.has(t.mission)),
      text: report ? EMILE_CR2.prompt : item?.text || Carnet.texts[t.mission]};
  });
  const earned = cards.filter(t => t.earned);
  const latest = earned.sort((a, b) => (stampedAt[b.mission] || 0) - (stampedAt[a.mission] || 0))[0];
  return {cards, count: earned.length, latest};
}

function inspectCard(cards, index) {
  const dialog = element("dialog", "", "card-detail");
  dialog.setAttribute("aria-labelledby", "tool-name");
  const nav = element("div");
  const content = element("div");
  content.setAttribute("aria-live", "polite");
  function control(label, name, action) {
    const b = button(label, action, "secondary");
    b.setAttribute("aria-label", name);
    return b;
  }
  const close = control("✕", "Fermer", () => dialog.close());
  close.autofocus = true;
  const prev = control("←", "Carte précédente", () => show(index - 1));
  const next = control("→", "Carte suivante", () => show(index + 1));
  nav.append(prev, next, close);
  dialog.append(nav, content);
  dialog.insertAdjacentHTML("beforeend", Carnet.face(cards[index], true));
  dialog.lastElementChild.setAttribute("aria-hidden", "true");

  function show(to) {
    const t = cards[to];
    if (!t) return;
    index = to;
    prev.disabled = !index;
    next.disabled = index === cards.length - 1;
    dialog.style.setProperty("--family", t.color);
    content.innerHTML = Carnet.face(t);
    content.querySelector("strong").id = "tool-name";
    content.querySelector("small").prepend(t.family + " · ");
    content.append(element("p", t.quoi));
    const m = catalogue.get(t.mission);
    if (t.earned && t.text) {
      const {field, status, copy} = copyField(t.nom, t.text, 4);
      const details = element("details", "", "copy-panel");
      details.append(element("summary", "Lire l’outil"), field);
      const action = button("Copier l’outil", () => copy());
      content.append(details, action, status);
    } else {
      if (!t.earned) content.append(element("p", "Se gagne avec la mission « " + m.title + " »"));
      if (EMILE_JOUABLES[m.id]) {
        const action = missionControl(m, t.earned ? "Revoir la mission" : "Gagner cette carte →", "primary");
        action.addEventListener("click", () => dialog.close(), true);
        content.append(action);
      } else content.append(element("p", "En préparation"));
    }
    dialog.scrollTop = 0;
  }
  dialog.onkeydown = e => {
    if (e.target.matches("textarea") || e.altKey || e.metaKey || e.ctrlKey) return;
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      show(index + (e.key === "ArrowLeft" ? -1 : 1));
    }
  };
  dialog.onclick = e => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
  };
  dialog.onclose = () => dialog.remove();
  show(index);
  document.body.append(dialog);
  dialog.showModal();
}

function showNotebook() {
  const {cards, count, latest} = collection(engine.getDashboard());
  const root = mountScreen("Le Carnet", count + " / " + cards.length + " outils");
  root.className = "album";
  const input = element("input");
  input.type = "search";
  input.placeholder = "Chercher un outil…";
  input.setAttribute("aria-label", "Chercher un outil ou une mission");
  root.firstChild.firstChild.append(meter(count, cards.length, "Outils gagnés"));
  root.firstChild.append(input);
  const empty = element("p", "", "album-results");
  empty.setAttribute("role", "status");
  root.append(empty);
  let visible = cards;
  const groups = Carnet.families.map(([family, color]) => {
    const section = element("section");
    section.style.setProperty("--family", color);
    const grid = element("div", "", "album-grid");
    section.append(element("h2", family), grid);
    root.append(section);
    return {family, section, grid};
  });
  function render(initial) {
    const q = normalize(input.value);
    visible = cards.filter(t => normalize([String(t.n).padStart(2, "0"), t.family, t.nom, t.quoi,
      t.palier, catalogue.get(t.mission).title].join(" ")).includes(q));
    empty.textContent = visible.length ? "" : "Aucun résultat. Essaie un autre mot.";
    for (const {family, section, grid} of groups) {
      grid.replaceChildren();
      for (const t of visible.filter(t => t.family === family)) {
        const i = visible.indexOf(t);
        const b = button("", () => inspectCard(visible, i), "album-card");
        b.innerHTML = Carnet.face(t, !t.earned, latest === t);
        b.setAttribute("aria-haspopup", "dialog");
        if (initial && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          b.animate([{opacity: 0, transform: "translateY(24px) rotate(-5deg)"}, {opacity: 1, transform: "none"}],
            {duration: 330, delay: i * 26, fill: "backwards", easing: "ease-out"});
        }
        if (t.earned) b.onpointermove = e => {
          if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const r = b.getBoundingClientRect();
          b.style.setProperty("--x", (e.clientX - r.left) / r.width);
          b.style.setProperty("--y", (e.clientY - r.top) / r.height);
        };
        grid.append(b);
      }
      section.hidden = !grid.childElementCount;
    }
  }
  input.oninput = () => render(false);
  render(true);
}

function showReportMission() {
  const cr = EMILE_CR2;
  engine.recordMissionStart?.(EMILE_JOUABLES[cr.moduleId]?.stamp);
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
    /* Le pré-remplissage par lien (?q=) n'est documenté par aucun éditeur : on copie toujours le texte avant d'ouvrir. */
    for (const {id, name, href} of engine.getTryLinks(cr.prompt)) {
      helpers.append(button(id === "lechat" ? "Vibe" : name, async () => {
        const copied = copy();
        const tab = window.open("about:blank", "_blank");
        if (tab) tab.opener = null;
        if (!await copied) tab?.close();
        else if (tab && !tab.closed) {
          tab.location.replace(href);
          status.textContent = "Texte copié. Si le champ est vide dans " + name.split(" (")[0] + ", colle-le (Ctrl+V ou appui long).";
        }
        else status.textContent = "Copié. Autorise les fenêtres pour ouvrir ton IA.";
      }, "secondary report-chip"));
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
    const reward = element("div");
    reward.innerHTML = Carnet.reward(cr.moduleId);
    reward.firstChild.onclick = e => { e.preventDefault(); showNotebook(); };
    page.replaceChildren(element("h1", "Mission accomplie"), stamp,
      element("p", "« " + catalogue.get(cr.moduleId).tool + " » rejoint ton Carnet."),
      reward.firstChild,
      button("Défier un collègue", event => Carnet.challenge(catalogue.get(cr.moduleId).title, event.currentTarget), "secondary"),
      button("Rejouer", showReportMission, "secondary"),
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
else if (entry.has("carnet")) showNotebook();
else if (track) showTrack(track, proposal?.id);
else if (requested) showTracks();
else showDashboard(false);

// Un retour depuis une mission ou un test peut restaurer l'ancien bureau en mémoire.
window.addEventListener("pageshow", event => {
  if (event.persisted && screen.querySelector(".dashboard")) location.reload();
});
