/* Émile · Moteur du test de positionnement (adaptatif).
 *
 * Principe (décision du fondateur, 16/12/2026) : 15 défis en 3 manches de 5.
 * La manche 1 est commune. Ses résultats débloquent les défis de la manche 2,
 * puis ceux de la manche 3, comme un classement de jeu vidéo.
 *
 * Mécanique : modèle de Rasch (1 paramètre). Chaque défi a une difficulté b
 * (en logits) ; le niveau du joueur θ est estimé par la moyenne a posteriori
 * (EAP) sur toutes ses réponses, avec un a priori N(0, 1,5²). Conséquence
 * voulue : une seule erreur fait bouger θ d'un cran au plus, jamais d'un niveau
 * entier. Les scores partiels (0, 0,5, 1) sont acceptés.
 *
 * Les difficultés sont des estimations d'expert. À recalibrer sur les réponses
 * réelles de la bêta (voir docs/test-positionnement.md).
 */
(function (root) {
  "use strict";

  const GRID = [];
  for (let t = -4; t <= 4.0001; t += 0.05) GRID.push(+t.toFixed(2));
  const PRIOR_SD = 1.5;
  /* Décision du 16/12 (2e version) : test d'entrée court, 3 manches de 3 défis (≈ 4 min).
     Le niveau s'affine ensuite par les tests de palier, plus courts encore. */
  const MANCHES = 3, PAR_MANCHE = 3;
  /* Le test place au plus sur « Avancé 3 » (index 11). Référent se prouve en mission. */
  const PALIER_MAX = 11;

  const p = (theta, b) => 1 / (1 + Math.exp(-(theta - b)));

  /* answers : [{ b, score }] avec score ∈ [0, 1]. */
  function estimate(answers) {
    let sw = 0, st = 0, st2 = 0;
    for (const t of GRID) {
      let logL = -(t * t) / (2 * PRIOR_SD * PRIOR_SD);
      for (const a of answers) {
        const pr = p(t, a.b);
        logL += a.score * Math.log(pr) + (1 - a.score) * Math.log(1 - pr);
      }
      const w = Math.exp(logL);
      sw += w; st += w * t; st2 += w * t * t;
    }
    const theta = st / sw;
    return { theta, se: Math.sqrt(Math.max(0, st2 / sw - theta * theta)) };
  }

  /* θ → palier (0 à 11) : un palier tous les 0,5 logit, « Découverte 1 » sous −2,25. */
  function palierFromTheta(theta) {
    return Math.max(0, Math.min(PALIER_MAX, Math.floor((theta + 2.75) / 0.5)));
  }
  const NIVEAUX = ["Découverte", "Pratique", "Autonome", "Avancé"];
  const niveauFromPalier = i => NIVEAUX[Math.min(3, Math.floor(i / 3))];

  /* Manche suivante : les 5 défis non joués les plus proches de θ,
     au plus 2 par mécanique pour garder de la variété. */
  function pickManche(pool, used, theta, size = PAR_MANCHE) {
    const left = pool.filter(it => !used.has(it.id))
      .sort((x, y) => Math.abs(x.b - theta) - Math.abs(y.b - theta));
    const chosen = [], perMech = {};
    for (const it of left) {
      if ((perMech[it.mech] || 0) >= 2) continue;
      chosen.push(it); perMech[it.mech] = (perMech[it.mech] || 0) + 1;
      if (chosen.length === size) break;
    }
    for (const it of left) if (chosen.length < size && !chosen.includes(it)) chosen.push(it);
    /* On joue du plus facile au plus dur dans la manche : ça monte en tension. */
    return chosen.sort((x, y) => x.b - y.b);
  }

  /* Profil par compétence : moyenne des scores, pour recommander les missions. */
  function profile(history) {
    const by = {};
    for (const h of history) {
      const d = by[h.domaine] || (by[h.domaine] = { total: 0, n: 0 });
      d.total += h.score; d.n += 1;
    }
    return Object.fromEntries(Object.entries(by).map(([k, v]) => [k, Math.round(100 * v.total / v.n)]));
  }

  /* Session de test : l'interface appelle current(), puis answer(score) à chaque défi. */
  function createSession(pool) {
    const fixes = pool.filter(it => it.fixe).sort((x, y) => x.b - y.b);
    const used = new Set(), history = [];
    /* Manche 1 : 3 défis communs bien étalés (facile, moyen, difficile). Les autres défis fixes restent en banque. */
    let manche = 1, queue = [fixes[0], fixes[Math.floor(fixes.length / 2)], fixes[fixes.length - 1]];
    queue.forEach(it => used.add(it.id));
    let idx = 0;

    const state = () => {
      const est = estimate(history);
      const palier = palierFromTheta(est.theta);
      return { manche, index: idx, numero: (manche - 1) * PAR_MANCHE + idx + 1, total: MANCHES * PAR_MANCHE,
               theta: est.theta, se: est.se, palier, niveau: niveauFromPalier(palier) };
    };

    return {
      current: () => (manche > MANCHES ? null : queue[idx]),
      state,
      history: () => history.slice(),
      /* Renvoie { finManche, fin, state } pour que l'interface puisse fêter le passage de manche. */
      answer(score) {
        const it = queue[idx];
        const s = Math.max(0, Math.min(1, Number(score) || 0));
        history.push({ id: it.id, b: it.b, score: s, domaine: it.domaine, mech: it.mech, module: it.module });
        idx += 1;
        if (idx < queue.length) return { finManche: false, fin: false, state: state() };
        const before = state();
        manche += 1; idx = 0;
        if (manche > MANCHES) return { finManche: true, fin: true, state: before };
        queue = pickManche(pool, used, before.theta);
        queue.forEach(q => used.add(q.id));
        return { finManche: true, fin: false, state: before, prochaine: niveauFromPalier(palierFromTheta(before.theta)) };
      },
      result() {
        const st = state();
        return {
          source: "test", date: new Date().toISOString().slice(0, 10),
          theta: +st.theta.toFixed(2), se: +st.se.toFixed(2), palier: st.palier, niveau: st.niveau,
          /* Fourchette honnête : ±1 erreur type. */
          fourchette: [palierFromTheta(st.theta - st.se), palierFromTheta(st.theta + st.se)],
          domaines: profile(history),
          /* Missions validées : défi réussi en entier et pas au-dessus du niveau estimé. */
          modules: [...new Set(history.filter(h => h.score === 1 && h.module && h.b <= st.theta).map(h => h.module))],
          reponses: history.map(h => ({ id: h.id, score: h.score }))
        };
      }
    };
  }

  /* ───────── Tests de palier (façon « passer au niveau » de Duolingo) ─────────
     4 défis un peu sous le palier visé (ce qu'il faut savoir faire sans hésiter pour l'occuper).
     Validé avec 3 points sur 4 : une erreur permise. Simulation : réussi 8 fois sur 10 quand on a
     2 paliers d'avance, 5 sur 10 au niveau exact, 2 sur 10 avec 2 paliers de retard.
     En cas d'échec : aucune baisse, nouvel essai après une mission. Le joueur peut viser le palier suivant
     ou en sauter plusieurs (jusqu'à Avancé 3). */
  const thetaOfPalier = i => -2.75 + 0.5 * i + 0.25; /* centre du palier */
  function createPalierTest(pool, cible, dejaVus = []) {
    const target = Math.max(1, Math.min(PALIER_MAX, cible));
    const used = new Set(dejaVus);
    const visee = thetaOfPalier(target) - 1;
    let queue = pickManche(pool, used, visee, 4);
    if (queue.length < 4) queue = pickManche(pool, new Set(), visee, 4);
    const history = [];
    let idx = 0;
    return {
      cible: target, total: queue.length,
      current: () => queue[idx] || null,
      answer(score) {
        const it = queue[idx++];
        history.push({ id: it.id, b: it.b, score: Math.max(0, Math.min(1, Number(score) || 0)), domaine: it.domaine, module: it.module });
        return { fin: idx >= queue.length, points: history.reduce((t, h) => t + h.score, 0) };
      },
      result() {
        const points = history.reduce((t, h) => t + h.score, 0);
        const reussi = points >= 3;
        return { source: "palier", cible: target, reussi, points, sur: queue.length,
                 /* En cas d'échec, pas de baisse : on garde le palier actuel. */
                 modules: reussi ? [...new Set(history.filter(h => h.score === 1 && h.module).map(h => h.module))] : [],
                 reponses: history.map(h => ({ id: h.id, score: h.score })) };
      }
    };
  }

  const api = { estimate, createPalierTest, thetaOfPalier, palierFromTheta, niveauFromPalier, pickManche, createSession, profile, PALIER_MAX, MANCHES, PAR_MANCHE };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.EmilePlacement = api;
})(typeof window !== "undefined" ? window : globalThis);
