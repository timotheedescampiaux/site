"use strict";

// Les scènes relisent l’état de play() à chaque retour. Après le bilan, consultation seule.
window.Visuel = (() => {
  const gauge = (n, max) => `<span class="v-meter" aria-hidden="true"><i style="width:${100*n/max}%"></i></span>`;
  const stamp = (label, bad = false) => `<span class="v-stamp ${bad ? "bad" : ""}">${label}</span>`;
  const reply = text => `<div class="v-reply">${text}</div>`;
  const flight = to => `<div class="v-flight"><i aria-hidden="true"></i>${to}</div>`;
  const icons = {
    marker: "M2 22l2-5 3 3z M4 14L16 2l6 6-12 12z M13 5l6 6",
    pen: "M2 22l2-6L18 2l4 4L8 20z M15 5l4 4",
    lens: "M15 15l7 7 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0"
  };
  const icon = name => `<svg class="v-${name}" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${icons[name]}"/></svg>`;

  function page({title, text, next, hint, ready, content, choose, counter}) {
    return {title, text, next, ready, scene(section, step, total, locked, update) {
      section.querySelector(".v-scene")?.remove();
      const scene = document.createElement("div");
      scene.className = "v-scene";
      scene.innerHTML = `<div class="v-banner">
        <span>Étape ${step} / ${total}${gauge(step,total)}</span>
        <strong role="status">${counter?.() || ""}</strong>
        ${hint && !locked ? '<button hidden class="secondary">Un indice</button>' : ""}
        <div hidden class="v-hint" role="status">${hint || ""}</div></div>${content()}`;
      section.append(scene);
      const help = scene.querySelector(".v-banner button");
      let timer;
      function reset() {
        clearTimeout(timer);
        if (help?.hidden && scene.querySelector(".v-hint").hidden) timer = setTimeout(() => { help.hidden = false; }, 20000);
      }
      reset();
      if (help) help.onclick = () => {
        scene.querySelector(".v-hint").hidden = false;
        help.hidden = true;
        clearTimeout(timer);
      };
      const frames = new Map();
      function type(el, value = el.textContent) {
        cancelAnimationFrame(frames.get(el));
        el.textContent = value;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        el.setAttribute("aria-label", value);
        const start = performance.now();
        function tick(now) {
          const n = Math.max(0, Math.floor((now-start)/16));
          el.textContent = value.slice(0,n);
          if (n < value.length) frames.set(el,requestAnimationFrame(tick));
        }
        tick(start);
      }
      scene.querySelectorAll("[data-type]").forEach(el => type(el));
      const buttons = scene.querySelectorAll("[data-choice]");
      buttons.forEach(button => {
        button.disabled = locked;
        button.onclick = () => {
          reset();
          choose(Number(button.dataset.choice), scene, type);
          if (counter) scene.querySelector("strong[role=status]").textContent = counter();
          update();
        };
      });
      return () => {
        clearTimeout(timer);
        frames.forEach(id => cancelAnimationFrame(id));
      };
    }};
  }
  return {page, gauge, stamp, reply, flight, icon};
})();
