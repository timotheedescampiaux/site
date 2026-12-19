"use strict";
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

function documentPanel(title) {
  const panel = element("section", "", "panel");
  panel.append(element("h2", title));
  return panel;
}

const levels = [...new Set(EMILE_PALIERS.map(p => p.niveau))];

const levelSubtitles = {
  Découverte: "Tu soulèves le capot. Rien ne peut casser.",
  Pratique: "Dix minutes gagnées par-ci, un mail réglé par-là.",
  Autonome: "Tu sais quoi lui confier, et quoi garder pour toi.",
  Avancé: "De « réponds-moi » à « occupe-t’en ».",
  Référent: "Quand un collègue demande « tu ferais comment ? », c’est à toi qu’il le demande."
};
const roman = ["I", "II", "III"];
function meter(value, max, label) {
  const progress = element("progress", "", "dashboard-meter");
  progress.max = max;
  progress.value = value;
  progress.setAttribute("aria-label", label);
  return progress;
}
function levelRule({estime, xp, xpMax, index, next, paliers}) {
  const panel = documentPanel("Ton niveau");
  panel.classList.add("level-rule");
  const label = p => p.niveau + " " + roman[p.echelon - 1];
  panel.append(element("h3", estime ? "Niveau estimé : " + label(estime) : "Pas encore mesuré"));
  if (!estime) {
    const test = element("a", "Mesurer mon niveau · 4 min", "secondary level-test");
    test.href = "../positionnement/index.html";
    panel.append(element("p", "Ce test nous aide à te proposer des missions adaptées à ton niveau."), test);
  }
  panel.append(element("p", "Entraînement : " + xp + " XP sur " + xpMax + " disponibles en bêta"),
    meter(xp, xpMax, "Entraînement"));
  if (next && paliers[index + 1]?.atteignable) {
    panel.append(element("p", "Plus que " + next.missingXp + " XP pour " + label(next)));
  }
  const list = element("ol", "", "level-steps");
  paliers.forEach((p, i) => {
    const step = element("li", label(p), p.atteignable ? "" : "future");
    if (i === index) step.setAttribute("aria-current", "step");
    list.append(step);
  });
  panel.append(list);
  if (paliers.some(p => !p.atteignable)) panel.append(element("p", "Arrive avec les prochains parcours", "future"));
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
  p16: "M12 4H20V11H12ZM16 11V16M7 21V16H25V21M3 21H11V28H3ZM21 21H29V28H21Z",
  p17: "M11 9L4 16L11 23M21 9L28 16L21 23M18 6L14 26",
  p18: "M4 13H9L22 6V26L9 19H4ZM9 19L12 27H15L13 19M26 12Q29 16 26 20"
};
