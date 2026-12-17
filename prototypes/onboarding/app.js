"use strict";

const screen = document.querySelector("#screen");
try { localStorage.removeItem("emile.onboarding.accounts"); } catch {}
const handoffKey = "emile.onboarding.placement";
const programme = window.KENLO_PROGRAMME;
let username;
let answers = [];


function read(storage, key, fallback) {
  try {
    return JSON.parse(window[storage].getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(storage, key, value) {
  try {
    window[storage].setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function node(tag, text = "", className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function button(text, action, className) {
  const element = node("button", text, className);
  element.type = "button";
  element.addEventListener("click", action);
  return element;
}

function link(text, href, className) {
  const element = node("a", text, className);
  element.href = href;
  return element;
}

function note(text) {
  const figure = node("figure", "", "note");
  figure.append(node("blockquote", text), node("figcaption", "Émile"));
  return figure;
}

function mount(content, wide = false, focus = true) {
  const section = node("section", "", wide ? "" : "narrow");
  section.append(content);
  screen.replaceChildren(section);
  const heading = section.querySelector("h1");
  heading.tabIndex = -1;
  document.title = `Émile · ${heading.textContent}`;
  if (focus) {
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  return section;
}

function template(id) {
  return document.getElementById(id).content.cloneNode(true);
}

function showAccount(login = false) {
  const content = template("account");
  content.querySelector("h1").textContent = login ? "Connexion" : "Ton e-mail suffit";
  const section = mount(content);
  const form = section.querySelector("form");
  const email = form.elements.email;
  section.querySelector(".lede").textContent = "Un lien magique et un code pour continuer sans mot de passe.";
  form.onsubmit = event => {
    event.preventDefault();
    if (!email.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s.]+$/.test(email.value.trim())) {
      form.querySelector(".error").textContent = "Cette adresse semble incomplète. Vérifie le @ et la fin (.fr, .com…).";
      email.setAttribute("aria-invalid", "true");
      email.focus();
      return;
    }
    showVerification(login);
  };
}

function showVerification(login) {
  const section = mount(template("verification"));
  const form = section.querySelector("form");
  const error = form.querySelector(".error");
  const cells = Array.from({ length: 6 }, (_, i) => {
    const cell = document.createElement("input");
    cell.inputMode = "numeric";
    cell.autocomplete = i === 0 ? "one-time-code" : "off";
    cell.setAttribute("aria-label", "Chiffre " + (i + 1));
    cell.onfocus = () => cell.select();
    cell.onkeydown = event => {
      if (event.key === "Backspace" && !cell.value && i) {
        event.preventDefault();
        cells[i - 1].value = "";
        cells[i - 1].focus();
      }
    };
    function distribute(text) {
      const digits = text.replace(/\s/g, "");
      const start = digits.length === 6 ? 0 : i;
      if (!/^\d*$/.test(digits) || start + digits.length > 6) {
        error.textContent = "Le code doit contenir 6 chiffres.";
        return;
      }
      error.textContent = "";
      [...digits].forEach((digit, j) => { cells[start + j].value = digit; });
      if (digits) cells[Math.min(5, start + digits.length)].focus();
    }
    cell.onpaste = event => {
      event.preventDefault();
      distribute(event.clipboardData.getData("text"));
    };
    cell.oninput = () => {
      const text = cell.value;
      cell.value = "";
      distribute(text);
    };
    form.querySelector("#digits").append(cell);
    return cell;
  });

  const resend = form.querySelector("#resend");
  let timer;
  function countdown() {
    const until = Date.now() + 30000;
    resend.disabled = true;
    function update() {
      const seconds = Math.ceil((until - Date.now()) / 1000);
      resend.disabled = seconds > 0;
      resend.textContent = seconds > 0 ? "Renvoyer le code dans " + seconds + " s" : "Renvoyer le code";
      if (seconds > 0) timer = setTimeout(update, 1000);
    }
    update();
  }
  countdown();
  resend.onclick = () => {
    countdown();
    cells.forEach(cell => { cell.value = ""; });
    error.textContent = "";
    form.querySelector('[role="status"]').textContent = "Renvoi simulé. Tape un nouveau code à 6 chiffres.";
    cells[0].focus();
  };
  form.querySelector("#change-email").onclick = () => {
    clearTimeout(timer);
    showAccount(login);
  };
  form.onsubmit = event => {
    event.preventDefault();
    const missing = cells.find(cell => !/^\d$/.test(cell.value));
    if (missing) {
      error.textContent = "Complète les 6 chiffres du code.";
      missing.focus();
      return;
    }
    clearTimeout(timer);
    showUsername();
  };
}

function showFirstName() {
  const section = mount(template("firstname"));
  const form = section.querySelector("form");
  const firstName = form.querySelector("#first-name");
  firstName.oninput = () => {
    const name = firstName.value.trim();
    section.querySelector("#name-help").textContent = (name ? "Bienvenue, " + name + " ! " : "") +
      "Ton prénom sera oublié dès que tu quitteras cette page.";
  };
  form.onsubmit = event => {
    event.preventDefault();
    firstName.value = "";
    firstName.oninput();
    const placement = { username, level: "Découverte", modules: [], source: "compte" };
    const local = write("localStorage", handoffKey, placement);
    const session = write("sessionStorage", handoffKey, placement);
    if (!local && !session) {
      section.querySelector("#name-help").textContent = "Active le stockage du navigateur pour transmettre ton pseudo.";
      return;
    }
    location.assign("../atelier/index.html");
  };
}

function verifierPseudo(p) {
  // TODO Supabase : appeler la RPC pseudo_libre.
  return !["emile", "admin", "support", "moderateur", "moderation", "equipe", "contact", "aide"].includes(p.toLowerCase());
}

function showUsername() {
  const section = mount(template("username"));
  const form = section.querySelector("form");
  const field = form.elements.username;
  const status = form.querySelector("#availability");
  const suggestions = form.querySelector(".suggestions");
  const normalize = text => text.normalize("NFD").toLowerCase().replace(/[^a-z0-9_.]/g, "").slice(0, 18);
  const animals = "Lynx Panda Hibou Renard Lion Tigre Castor Lapin Koala Toucan Faucon Loup Chat Ours Aigle Blaireau Dauphin Gecko Colibri Herisson".split(" ");
  const adjectives = "Curieux Agile Vif Sage Calme Rapide Joyeux Discret Malin Serein Libre Habile Hardi Poli Patient Espiegle Vaillant Creatif Paisible Fidele".split(" ");
  const base = animals[Math.floor(Math.random() * animals.length)] +
    adjectives[Math.floor(Math.random() * adjectives.length)];
  field.value = base + (10 + Math.floor(Math.random() * 90));

  function check() {
    const value = field.value.toLowerCase();
    let error = "";
    if (!/^[a-z0-9_.]{3,20}$/.test(value)) error = "Vérifie la longueur et les caractères autorisés.";
    else if (!verifierPseudo(value)) error = "Ce pseudo est réservé.";
    status.textContent = error || "✓ Ce pseudo est disponible.";
    field.setAttribute("aria-invalid", String(!!error));
    form.querySelector(".primary").disabled = !!error;
    suggestions.replaceChildren();
    if (!error) return true;

    const stem = normalize(value) || base;
    for (let n = 10; suggestions.childElementCount < 2; n++) {
      const candidate = stem.slice(0, 20 - String(n).length) + n;
      if (!verifierPseudo(candidate)) continue;
      suggestions.append(button(candidate, () => {
        field.value = candidate;
        check();
        field.focus();
      }));
    }
  }

  field.addEventListener("input", check);
  check();
  const proposal = form.querySelector("#proposal");
  proposal.textContent = field.value;
  const edit = form.querySelector(".link");
  edit.onclick = () => {
    proposal.hidden = edit.hidden = true;
    form.querySelector("#custom").hidden = false;
    form.querySelector(".primary").textContent = "C'est mon pseudo →";
    field.focus();
    field.select();
  };
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!check()) return;
    username = field.value;
    if (window.KenloEngine) window.KenloEngine.track("inscription_terminee");
    else {
      const key = "emile.evenements.v1";
      const queue = read("localStorage", key, []);
      if (Array.isArray(queue)) {
        queue.push({ nom: "inscription_terminee", champs: {}, le: Date.now(), demo: false });
        write("localStorage", key, queue.slice(-200));
      }
    }
    showFirstName();
  });
}

function group(label) {
  const fieldset = node("fieldset");
  fieldset.append(node("legend", label));
  return fieldset;
}

function toggleCards(labels, className, evaluate, ready, style = "") {
  const container = node("div", "", className);
  const selected = new Set();
  labels.forEach((label, index) => {
    const control = button(label, () => {
      if (selected.has(index)) selected.delete(index);
      else selected.add(index);
      control.setAttribute("aria-pressed", String(selected.has(index)));
      ready(selected.size > 0, () => evaluate([...selected]));
    }, style);
    control.setAttribute("aria-pressed", "false");
    container.append(control);
  });
  return container;
}

function assemble(ready) {
  const field = group("Ajoute les blocs utiles à ta consigne.");
  field.append(node("p", "Le client attend un point sur sa livraison. Tes notes parlent d’un retard, mais ne donnent aucune nouvelle date."));
  field.append(toggleCards([
    "Prépare un e-mail de trois lignes pour le client.",
    "Appuie-toi sur les notes de livraison jointes.",
    "Ajoute une date crédible pour rassurer le client.",
    "Si la date manque, indique qu’elle reste à confirmer."
  ], "tray", selected => selected.length === 3 && !selected.includes(2), ready));
  return field;
}

function proofread(ready) {
  const field = group("Barre les phrases que tes notes ne confirment pas.");
  field.append(node("p", "Tes notes · Maquettes vendredi. Mise en ligne visée mi-avril. La date reste à confirmer."));
  field.append(toggleCards([
    "Les maquettes sont attendues vendredi.",
    "La mise en ligne est fixée au 15 avril.",
    "Un séminaire est réservé à Lisbonne."
  ], "document-lines", selected => selected.length === 2 && !selected.includes(0), ready, "struck"));
  return field;
}

function redact(ready) {
  const field = group("Masque les champs personnels avant de demander un résumé.");
  field.append(node("p", "Ton outil est autorisé pour les tickets anonymisés. Le résumé doit garder la panne et la priorité."));
  field.append(toggleCards([
    "Panne · Écran noir au démarrage",
    "Contact · Inès Brunet",
    "Priorité · Haute",
    "Téléphone · 06 XX XX XX XX"
  ], "document-lines", selected => selected.length === 2 && selected.includes(1) && selected.includes(3), ready, "redacted"));
  return field;
}

function sortTasks(ready) {
  const field = group("Oriente les deux tâches vers le modèle qui convient.");
  field.append(node("p", "Tu as un modèle rapide pour les retouches et un modèle de raisonnement pour les dossiers à contraintes."));
  const labels = [
    "Raccourcir un e-mail déjà rédigé",
    "Bâtir un planning avec des absences et des dépendances"
  ];
  const selects = labels.map((text, index) => {
    const row = node("div", "", "sort-row");
    const label = node("label", text);
    const select = node("select");
    select.id = `task-${index}`;
    label.htmlFor = select.id;
    for (const [value, name] of [["", "Choisis un modèle"], ["fast", "Modèle rapide"], ["reason", "Modèle de raisonnement"]]) {
      const option = node("option", name);
      option.value = value;
      select.append(option);
    }
    row.append(label, select);
    field.append(row);
    return select;
  });
  selects.forEach(select => select.addEventListener("change", () => {
    ready(selects.every(item => item.value), () => selects[0].value === "fast" && selects[1].value === "reason");
  }));
  return field;
}

function balance(ready) {
  const field = group("Recalcule le total avant de transmettre la note.");
  field.append(node("p", "L’IA a recopié les trois lignes. Son total est de 91 €."));
  const table = node("table");
  const tbody = node("tbody");
  for (const [item, cost] of [["Train", "52 €"], ["Repas", "18 €"], ["Taxi", "24 €"]]) {
    const row = node("tr");
    const heading = node("th", item);
    heading.scope = "row";
    row.append(heading, node("td", cost));
    tbody.append(row);
  }
  table.append(tbody);
  const label = node("label", "Ton total en euros");
  const input = node("input");
  input.id = "total";
  input.inputMode = "decimal";
  input.maxLength = 12;
  input.autocomplete = "off";
  label.htmlFor = input.id;
  input.addEventListener("input", () => {
    const value = input.value.trim().replace(",", ".");
    ready(/^\d+(\.\d{1,2})?$/.test(value), () => Number(value) === 94);
  });
  field.append(table, label, input);
  return field;
}

function sequence(ready) {
  const field = group("Remets la chaîne dans l’ordre avec les flèches.");
  field.append(node("p", "Trois devis sont arrivés. Prépare une comparaison que ton équipe pourra relire avant de décider."));
  const steps = [
    ["compare", "Compare les offres avec ce tableau."],
    ["extract", "Extrais les prix et délais des devis."],
    ["check", "Vérifie les chiffres dans les devis."]
  ];
  const list = node("ol", "", "workflow");
  function draw(focusId, direction) {
    list.replaceChildren();
    for (const [index, [id, text]] of steps.entries()) {
      const row = node("li", text);
      const controls = node("div");
      for (const [delta, arrow, label] of [[-1, "↑", "Monter"], [1, "↓", "Descendre"]]) {
        const move = button(arrow, () => {
          const target = index + delta;
          if (target < 0 || target >= steps.length) return;
          [steps[index], steps[target]] = [steps[target], steps[index]];
          draw(id, delta);
          ready(true, check);
        });
        move.setAttribute("aria-label", `${label} « ${text} »`);
        move.setAttribute("aria-disabled", String(!steps[index + delta]));
        controls.append(move);
      }
      row.append(controls);
      list.append(row);
      if (focusId === id) controls.children[direction < 0 ? 0 : 1].focus();
    }
  }
  field.append(list);
  draw();
  const check = () => steps.map(([id]) => id).join() === "extract,check,compare";
  ready(false, check);
  return field;
}

const situations = [
  { title: "Un mail qui tient la route", prop: "Consigne à assembler", module: "m-assemble", render: assemble },
  { title: "Lisbonne n’était pas au programme", prop: "Compte rendu à relire", module: "m-chasse", render: proofread },
  { title: "Un ticket sous pli", prop: "Ticket à anonymiser", module: "m-collable", render: redact },
  { title: "Deux dossiers sur ton bureau", prop: "Tâches à aiguiller", module: "m-rapide", render: sortTasks },
  { title: "Les euros disparus", prop: "Note de frais à vérifier", module: "m-total", render: balance },
  { title: "Trois devis, trois gestes", prop: "Chaîne de travail à remettre en ordre", module: "m-etapes", render: sequence }
];

function showSituation(index) {
  const situation = situations[index];
  const content = document.createDocumentFragment();
  const header = node("div", "", "steps meta");
  const label = `Situation ${index + 1} sur ${situations.length}`;
  const progress = node("progress");
  progress.max = situations.length;
  progress.value = index + 1;
  progress.setAttribute("aria-label", label);
  header.append(node("span", label));
  if (index === 3) header.append(node("p", "À mi-chemin. Encore 90 secondes."));
  header.append(progress);

  let evaluate;
  const next = button(index === situations.length - 1 ? "Voir mon point de départ" : "Situation suivante", () => advance(evaluate()), "primary");
  next.disabled = true;
  function advance(correct) {
    answers.push(correct);
    if (answers.length === situations.length) finish();
    else showSituation(answers.length);
  }

  const game = node("div", "", "game");
  game.append(node("span", situation.prop, "meta"), situation.render((enabled, judge) => {
    next.disabled = !enabled;
    evaluate = judge;
  }));
  content.append(header, node("h1", situation.title), game, next,
    button("Je ne m’en sers pas encore pour ça", () => advance(false), "link"),
    button("Arrêter et commencer au niveau Découverte", () => finish(true), "link"));
  mount(content);
}

const levels = [
  {
    name: "Découverte",
    subtitle: "Bonne nouvelle : aucune mauvaise habitude à défaire.",
    note: "On commence par un compte rendu écrit par l’IA : tu repères ce qu’elle a inventé avant de l’envoyer. Cinq minutes.",
    mission: "m-chasse",
    fallback: "m-devin"
  },
  {
    name: "Pratique",
    subtitle: "Le niveau Découverte est validé. On ne te fera pas réviser ce que tu sais.",
    note: "Tu demandes déjà avec du contexte. Ton prochain cap : vérifier ce que l’IA affirme avec aplomb. On commence par là ?",
    mission: "m-collable",
    fallback: "m-assemble"
  },
  {
    name: "Autonome",
    subtitle: "C’est le plus haut qu’on puisse valider en 3 minutes. Pour la suite, il faudra le prouver sur pièces.",
    note: "Tu as de bons réflexes. Je te propose de passer aux procédures et aux agents : c’est là que tu gagneras le plus de temps.",
    mission: "m-skills",
    fallback: "m-sousagents"
  }
];

const modules = programme.flatMap(track => track.modules.map(([id, title, , , , , , , missionId]) => ({
  id, title, missionId, track: track.id
})));

function finish(skipped = false) {
  const score = skipped ? 0 : answers.filter(Boolean).length;
  const level = score >= 5 && answers[1] && answers[2] ? 2 : score >= 3 && answers[0] ? 1 : 0;
  const validated = situations.filter((_, index) => level > 0 && answers[index] && (level === 2 || index < 3));
  showResult({ level, earnedLevel: level, modules: validated.map(situation => situation.module) });
}

function showResult(result) {
  const level = levels[result.level];
  const ids = result.modules;
  const placementData = { username, level: level.name, modules: ids };
  write("localStorage", handoffKey, placementData);
  const saved = write("sessionStorage", handoffKey, placementData);
  const content = document.createDocumentFragment();
  const validated = node("section", "", "acquis");
  validated.append(node("h2", "Tes acquis du tour de chauffe"));
  if (ids.length) {
    const list = node("ul");
    for (const id of ids) list.append(node("li", modules.find(module => module.id === id).title));
    validated.append(list);
  } else {
    validated.append(node("p", "Tu peux explorer toutes les missions depuis le début."));
  }

  const jouables = window.EMILE_JOUABLES || {};
  const candidates = [level.mission, level.fallback, "m-chasse", "m-devin", ...Object.keys(jouables)];
  const recommendedId = candidates.find(id => id && jouables[id] && !ids.includes(id)) || "m-chasse";
  const recommendation = modules.find(module => module.id === recommendedId);
  const playable = jouables[recommendedId];
  const missionHref = playable.href || `../atelier/index.html?mission=${playable.mission}`;

  const settings = node("details", "", "result-settings");
  const select = node("select");
  select.setAttribute("aria-label", "Niveau de départ");
  for (const [index, entry] of levels.entries()) {
    const option = node("option", entry.name);
    option.value = index;
    option.selected = index === result.level;
    select.append(option);
  }
  settings.append(node("summary", "Tu n’es pas d’accord ? Modifie ton niveau de départ."), select,
    button("Enregistrer mon niveau", () => showResult({ ...result, level: Number(select.value) })));

  content.append(node("h1", `Tu démarres au niveau ${level.name}.`),
    node("p", result.level === result.earnedLevel ? level.subtitle : "Tu as choisi ce niveau dans tes réglages.", "subtitle"),
    node("p", result.earnedLevel === 0 ? "Les niveaux se gagnent en mission" : `${result.earnedLevel} niveau${result.earnedLevel > 1 ? "x" : ""} validé${result.earnedLevel > 1 ? "s" : ""} sur 5 · les suivants se gagnent en mission`, "meta"),
    note(level.note), validated,
    node("p", `Première mission proposée · ${playable.title || recommendation.title}`, "meta"),
    link("Voir ma première mission", missionHref, "primary"),
    link("Aller à mon bureau", "../atelier/index.html", "link"), settings);
  if (!saved) content.append(node("p", "Ton résultat n’a pas pu être transmis au bureau. Tu peux refaire le tour de chauffe plus tard.", "demo"));
  mount(content).classList.add("result");
}

screen.addEventListener("click", event => {
  switch (event.target.closest("[data-go]")?.dataset.go) {
    case "signup": showAccount(); break;
    case "login": showAccount(true); break;
    case "welcome": mount(template("welcome"), true); break;
    case "play":
      answers = [];
      showSituation(0);
      break;
    case "skip": finish(true); break;
  }
});

function start() {
  if (location.hash === "#verifier") {
    showVerification(false);
    screen.querySelector(".lede").textContent = "Ouvre le lien envoyé à l'adresse que tu as indiquée. Tu peux aussi saisir le code à 6 chiffres ici.";
  } else if (location.hash === "#inscription") {
    showAccount();
  } else {
    mount(template("welcome"), true, false);
  }
}
start();
