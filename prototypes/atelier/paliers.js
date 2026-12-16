"use strict";

// Même règle au bureau et à l'ouverture d'un lien direct.
function palierOptions(profile, level, today) {
  const targets = [];
  if (profile?.source !== "test" || level.index >= 11 || level.paliers[level.index + 1]?.atteignable === false) return {targets};
  const last = profile.essaisPalier?.at(-1);
  if (last && !last.reussi) {
    let resumed = today.date === last.date
      ? today.sessions > last.sessionsAuMoment
      : today.sessions > 0;
    if (!resumed && today.date > last.date) {
      // Une session a pu avoir lieu entre l'essai et la visite du jour.
      try {
        const progress = JSON.parse(localStorage.getItem("emile.progression.v1"));
        resumed = progress?.sessions?.[last.date] > last.sessionsAuMoment ||
          progress?.days?.some(day => day > last.date);
      } catch { /* Le compteur du jour reste disponible. */ }
    }
    if (!resumed) return {targets, blocked: true};
  }
  for (let i = level.index + 1; i <= Math.min(11, level.index + 3); i++) {
    if (level.paliers[i]?.atteignable) targets.push(i);
  }
  return {targets};
}
