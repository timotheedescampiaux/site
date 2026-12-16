"use strict";

window.EmileScreens = (() => {
  const make = (tag, text = "", className = "") => {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
  };

  function opening(id, title, takeaway) {
    return [
      ...window.EMILE_ENJEUX[id].map(({titre, texte}) => ({title: titre, text: texte, opening: true})),
      {title: "À toi de jouer", text: title + " · 5 min", html: "<p>" + takeaway + "</p>", next: "Commencer", opening: true}
    ];
  }

  function debrief({score, total, stamp, earned, summary, errors = [], tool, attempt, restart, exit}) {
    const detail = errors.slice(2);
    return [
      {
        title: "Ton score",
        announcement: `${score} / ${total} · ${earned ? "Tampon gagné" : "Tampon en attente"}`,
        html: `<p>${score} / ${total} · ${earned ? "Tampon gagné" : "Tampon en attente"}</p>
          ${earned ? `<p class="screen-stamp">${stamp}</p>` : ""}`,
        text: summary
      },
      ...errors.slice(0, 2).map((error, index) => ({
        ...error,
        html: (error.html || "") + (index === 1 && detail.length ?
          `<details><summary>Voir le détail</summary>${detail.map(item =>
            `<h3>${item.title}</h3><p>${item.text}</p>${item.html || ""}`).join("")}</details>` : "")
      })),
      {title: "Ton outil", ...tool},
      {title: "Essaie-le pour de vrai", ...attempt},
      {
        title: "À la prochaine mission",
        html: exit,
        next: "Rejouer",
        complete: restart
      }
    ];
  }

  function mount(host, pages, finish) {
    let index = 0;
    let swipe;
    const session = new AbortController();
    const root = make("div", "", "short-mission");
    const progress = make("div", "", "short-progress");
    progress.setAttribute("role", "img");
    const stage = make("div", "", "short-stage");
    const status = make("div", "", "visually-hidden");
    status.setAttribute("role", "status");
    const nav = make("nav", "", "short-nav");
    nav.setAttribute("aria-label", "Navigation de la mission");
    const back = make("button", "Retour", "secondary");
    const next = make("button", "Suivant", "primary");
    back.type = next.type = "button";
    nav.append(back, next);
    root.append(progress, stage, nav, status);
    host.replaceChildren(root);

    let leaveScene;
    const sceneCount = pages.filter(page => page.scene).length;
    function render() {
      leaveScene?.();
      leaveScene = null;
      const entry = pages[index];
      if (!entry.node) {
        const page = typeof entry === "function" ? entry() : entry;
        const section = make("section", "", page.opening ? "short-page short-opening" : "short-page");
        const title = make("h1", page.title);
        title.tabIndex = -1;
        if (page.id) title.id = page.id;
        section.append(title);
        if (page.text) section.append(make("p", page.text));
        if (page.html) section.insertAdjacentHTML("beforeend", page.html);
        if (page.options) {
          const group = make("div", "", "short-options");
          group.setAttribute("role", "group");
          group.setAttribute("aria-label", "Réponses");
          page.options.forEach((option, i) => {
            const {label, html, disabled} = typeof option === "string" ? {label: option} : option;
            const control = make("button", label, "secondary");
            control.type = "button";
            if (html) control.insertAdjacentHTML("beforeend", html);
            control.disabled = Boolean(disabled);
            control.setAttribute("aria-pressed", "false");
            control.addEventListener("click", () => {
              entry.answer = i;
              for (const [position, choice] of [...group.children].entries()) {
                choice.setAttribute("aria-pressed", String(position === i));
              }
              updateNav();
            });
            group.append(control);
          });
          section.append(group);
        }
        entry.node = section;
        entry.page = page;
      }

      const visual = Boolean(entry.page.scene);
      root.classList.toggle("visual", visual);
      progress.hidden = visual;
      stage.replaceChildren(entry.node);
      if (visual) {
        const step = pages.slice(0, index + 1).filter(page => page.scene).length;
        leaveScene = entry.page.scene(entry.node, step, sceneCount, !finish, updateNav);
      }
      entry.node.getAnimations().forEach(animation => animation.cancel());
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        entry.node.animate([{opacity: 0}, {opacity: 1}], {duration: 170, easing: "ease-out"});
      }
      const count = pages.length + (finish ? 4 : 0);
      progress.setAttribute("aria-label", `Écran ${index + 1} sur ${finish ? "au moins " : ""}${count}`);
      progress.replaceChildren(...Array.from({length: count}, (_, i) =>
        make("span", "", i === index ? "current" : i < index ? "seen" : "")));
      updateNav();
      window.scrollTo(0, 0);
      entry.node.querySelector("h1").focus({preventScroll: true});
      status.textContent = entry.page.announcement || "";
    }

    function updateNav() {
      const {page, answer} = pages[index];
      back.disabled = index === 0;
      next.textContent = page.next || "Suivant";
      next.disabled = page.ready ? !page.ready() : Boolean(page.options && answer === undefined);
    }

    function move(direction) {
      if (direction < 0) {
        if (index > 0) { index--; render(); }
        return;
      }
      if (next.disabled) return;
      const entry = pages[index];
      if (!entry.locked) {
        entry.locked = true;
        entry.node.querySelectorAll(".short-options button").forEach(control => { control.disabled = true; });
        entry.page.complete?.(entry.answer);
        if (session.signal.aborted) return;
      }
      if (index === pages.length - 1 && finish) {
        pages.push(...finish());
        finish = null;
      }
      if (index < pages.length - 1) { index++; render(); }
    }

    back.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    document.addEventListener("keydown", event => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          event.target.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }, {signal: session.signal});

    stage.addEventListener("touchstart", event => {
      const touch = event.touches[0];
      swipe = event.touches.length === 1 && !event.target.closest("button, a, input, select, textarea, summary") ?
        [touch.clientX, touch.clientY] : null;
    }, {passive: true});
    stage.addEventListener("touchend", event => {
      if (!swipe) return;
      const dx = event.changedTouches[0].clientX - swipe[0];
      const dy = event.changedTouches[0].clientY - swipe[1];
      swipe = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
    }, {passive: true});
    stage.addEventListener("touchcancel", () => { swipe = null; });

    function positionNav() {
      const viewport = window.visualViewport;
      const offset = viewport ? Math.max(0, window.innerHeight - viewport.offsetTop - viewport.height) : 0;
      root.style.setProperty("--short-keyboard", offset + "px");
    }
    window.visualViewport?.addEventListener("resize", positionNav, {signal: session.signal});
    window.visualViewport?.addEventListener("scroll", positionNav, {signal: session.signal});
    positionNav();

    root.addEventListener("click", async event => {
      const control = event.target.closest("[data-copy]");
      if (!control) return;
      const field = document.getElementById(control.dataset.copy);
      const status = control.parentElement.querySelector("[role=status]");
      try {
        await navigator.clipboard.writeText(field.textContent);
        status.textContent = "Copié";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(field);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Texte sélectionné. Tu peux le copier.";
      }
    });
    render();
    return () => { leaveScene?.(); session.abort(); root.remove(); };
  }

  return {opening, debrief, mount};
})();
