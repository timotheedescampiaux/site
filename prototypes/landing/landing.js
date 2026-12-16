"use strict";

const game = document.querySelector("#jeu");
function playDemo() {
  let found = false;
  const demo = Visuel.page({
    hint: "Tes notes précisent-elles une heure ?",
    counter: () => found ? "1/1 trouvée" : "0/1 trouvée",
    content: () => `
      <div class="v-book">Tes notes · Budget validé à 2 000 €. Livraison mardi.</div>
      <div class="mail" role="group" aria-labelledby="jeu-titre">
        <header>${Visuel.icon("pen")} Objet · Compte rendu de réunion</header>
        <button data-choice="0">Le budget de 2 000 € est validé.</button>
        <button data-choice="1">Le créneau de 10 h est confirmé.</button>
        <button data-choice="2">La livraison est prévue mardi.</button>
      </div>
      <p role="status" class="feedback"></p>
      <div hidden class="result">${Visuel.stamp("Envoyé sans surprise")}
        <p class="tip"><strong>L’astuce à garder :</strong> avant d’envoyer un texte de l’IA, compare chaque chiffre, date et heure à tes notes.</p>
        <div class="result-actions">
          <a class="button cta-demo" href="../onboarding/index.html">Recevoir l’astuce suivante <span aria-hidden="true">→</span></a>
          <button class="replay">Rejouer</button>
        </div>
        <p class="cta-note">Compte gratuit en 30 s · prénom et e-mail</p>
      </div>`,
    choose(index, scene) {
      const feedback = scene.querySelector(".feedback");
      if (index !== 1) {
        feedback.textContent = index === 0 ? "Le budget figure dans tes notes. Essaie encore." :
          "Tes notes indiquent bien mardi. Essaie encore.";
        return;
      }
      found = true;
      dispose();
      scene.querySelector(".secondary").hidden = true;
      scene.querySelector(".v-hint").hidden = true;
      scene.querySelector('[data-choice="1"]').classList.add("struck");
      scene.querySelectorAll("[data-choice]").forEach(button => button.disabled = true);
      feedback.textContent = "Bien vu ! Tes notes ne précisent pas l’heure.";
      const result = scene.querySelector(".result");
      result.hidden = false;
      result.querySelector(".cta-demo").focus({preventScroll:true});
    }
  });
  const dispose = demo.scene(game, 1, 1, false, () => {});
  game.querySelector(".result .replay").onclick = () => {
    playDemo();
    game.querySelector("[data-choice]").focus({preventScroll:true});
  };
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
