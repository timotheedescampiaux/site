(function () {
  'use strict';

  function ajouter(parent, balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) element.className = 'capsule-' + classe;
    if (texte != null) element.textContent = texte;
    parent.append(element);
    return element;
  }

  function temps(secondes) {
    return Math.floor(secondes / 60) + ':' + String(Math.floor(secondes % 60)).padStart(2, '0');
  }

  function dessiner(feuille, plan) {
    const lignes = plan.lignes;
    const motif = plan.motif;
    const effets = [];
    feuille.replaceChildren();
    const dessin = ajouter(feuille, 'div', 'dessin');
    dessin.dataset.motif = motif;

    // Toutes les positions sont calculées depuis le temps local, même après une reprise.
    function effet(debut, duree, appliquer) {
      let precedent;
      effets.push(t => {
        const valeur = Math.max(0, Math.min(1, (t - debut) / duree));
        if (valeur !== precedent) appliquer(valeur);
        precedent = valeur;
      });
    }

    function tracer(parent, classe, d, debut, duree) {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 100 40');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('class', 'capsule-' + classe);
      const trait = document.createElementNS(ns, 'path');
      trait.setAttribute('d', d);
      trait.setAttribute('pathLength', '1');
      trait.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.append(trait);
      parent.append(svg);
      effet(debut, duree, p => { trait.style.strokeDashoffset = 1 - p; });
    }

    function souligner(parent, texte, mot, debut) {
      const index = texte.indexOf(mot);
      if (index < 0) {
        parent.textContent = texte;
        return;
      }
      parent.append(document.createTextNode(texte.slice(0, index)));
      const cible = ajouter(parent, 'span', 'mot', mot);
      tracer(cible, 'trait', 'M2 28 Q38 6 98 17', debut, 1.1);
      parent.append(document.createTextNode(texte.slice(index + mot.length)));
    }

    function imprimer(element, debut, duree) {
      effet(debut, duree, p => {
        element.style.clipPath = 'inset(0 ' + (100 - Math.floor(p * 28) * 100 / 28) + '% 0 0)';
      });
    }

    const blocs = lignes.map(texte => ajouter(dessin, 'div', 'ligne', texte));
    const [a, b, c] = blocs;
    if (motif === 'bilan' && b && lignes[1].includes(' sont ')) {
      b.replaceChildren();
      const coupure = lignes[1].indexOf(' sont ');
      const sujet = ajouter(b, 'span', 'impression', lignes[1].slice(0, coupure));
      b.append(document.createTextNode(' '));
      const suite = ajouter(b, 'span', 'impression');
      souligner(suite, lignes[1].slice(coupure + 1), 'traitées', 5);
      imprimer(sujet, 0, 1.8);
      imprimer(suite, 2.3, 1.4);
    } else if (motif === 'registre') {
      effet(0, 1.8, p => { dessin.style.transform = 'translateY(' + 3 * (1 - p) ** 3 + 'em)'; });
      if (b) imprimer(b, 1, 1.4);
    } else if (motif === 'calcul' && c) {
      tracer(a, 'accolade', 'M98 2 Q98 15 88 15 H35 Q25 15 25 38 Q25 15 15 15 H10 Q2 15 2 2', 1, 1.7);
      tracer(b, 'case', 'M14 20 L41 34 L88 5', 3, 0.65);
    } else if (motif === 'jalons' && c) {
      [a, b].forEach((bloc, i) => imprimer(ajouter(bloc, 'span', 'date', ['lundi', 'mardi'][i]), 1 + i * 2, 0.75));
    } else if (motif === 'citation' && b) {
      a.replaceChildren();
      b.replaceChildren();
      souligner(a, lignes[0], 'traitées', 4);
      souligner(b, lignes[1], 'envoyés', 5);
      effet(1, 1.5, p => {
        b.style.opacity = p;
        b.style.transform = 'translateY(' + 2 * (1 - p) ** 3 + 'em)';
      });
    } else if (motif === 'correction' && b) {
      const avant = lignes[0].replace(/ ont reçu .*/, ' sont traitées.');
      effet(0, 2, p => {
        const texte = p < 1 ? avant : lignes[0];
        if (a.textContent !== texte) a.textContent = texte;
      });
      imprimer(b, 4, 1.5);
    } else if (motif === 'action') {
      tracer(a, 'filet', 'M50 1 V37 M40 26 L50 38 L60 26', 1, 1.5);
      if (b) imprimer(b, 2.5, 1.5);
    } else {
      blocs.forEach((bloc, i) => imprimer(bloc, i * 1.8, 0.9));
    }
    return t => effets.forEach(appliquer => appliquer(t));
  }

  function monter(zone, { plans, fin, passer }) {
    let total = 0;
    const sequence = plans.map(plan => {
      const debut = total;
      total += plan.duree;
      return { ...plan, debut };
    });
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)');
    const racine = ajouter(zone, 'div', 'lecteur');
    const feuille = ajouter(racine, 'div', 'feuille');
    const legende = ajouter(racine, 'div', 'legende');
    const barre = ajouter(racine, 'div', 'barre');
    const progression = ajouter(barre, 'div', 'progression');
    const compteur = ajouter(barre, 'span', 'temps');
    const commandes = ajouter(racine, 'div', 'commandes');

    function bouton(libelle, action) {
      const element = ajouter(commandes, 'button', 'bouton', libelle);
      element.type = 'button';
      element.addEventListener('click', action);
      return element;
    }

    const lecture = bouton('Lire la capsule · ' + Math.floor(total / 60) + ' min ' + temps(total).slice(-2),
      () => enCours ? pause() : jouer());
    bouton('Relire depuis le début', relire);
    const passage = bouton('Passer au dossier', () => {
      pause();
      if (passer) passer();
    });
    const transcription = ajouter(racine, 'details', 'transcription');
    const resume = ajouter(transcription, 'summary', '', 'Lire la transcription');
    resume.addEventListener('click', () => { if (!transcription.open) pause(); });
    transcription.addEventListener('toggle', () => { if (transcription.open) pause(); });
    const liste = ajouter(transcription, 'ol');
    for (const plan of sequence) {
      const item = ajouter(liste, 'li');
      for (const ligne of plan.lignes) ajouter(item, 'div', '', ligne);
      ajouter(item, 'p', '', plan.sousTitre);
    }

    let position = 0;
    let origine, frame, actuel, animer;
    let enCours = false;
    let detruit = false;
    let affiche = true;

    function afficher() {
      const plan = sequence.find(p => position < p.debut + p.duree) || sequence[sequence.length - 1];
      if (actuel !== plan) {
        actuel = plan;
        animer = dessiner(feuille, plan);
        legende.textContent = plan.sousTitre;
      }
      animer(affiche || reduit.matches || position === total ? Infinity : position - plan.debut);
      progression.style.setProperty('--avance', (reduit.matches ? Math.floor(position) : position) / total);
      const valeur = temps(position) + ' / ' + temps(total);
      if (compteur.textContent !== valeur) compteur.textContent = valeur;
    }

    function avancer() {
      position = Math.min(total, (performance.now() - origine) / 1000);
      afficher();
      if (position === total) {
        enCours = false;
        const focalise = document.activeElement === lecture;
        lecture.hidden = true;
        passage.textContent = 'Lire le dossier';
        if (focalise) passage.focus();
        if (fin) fin();
      } else {
        frame = requestAnimationFrame(avancer);
      }
    }

    function pause() {
      if (!enCours) return;
      cancelAnimationFrame(frame);
      enCours = false;
      lecture.textContent = 'Reprendre';
    }

    function jouer() {
      if (detruit || document.hidden) return;
      transcription.open = false;
      affiche = false;
      enCours = true;
      lecture.hidden = false;
      lecture.textContent = 'Pause';
      passage.textContent = 'Passer au dossier';
      origine = performance.now() - position * 1000;
      afficher();
      frame = requestAnimationFrame(avancer);
    }

    function relire() {
      pause();
      position = 0;
      jouer();
    }

    function visibilite() {
      if (document.hidden) pause();
    }

    function detruire() {
      pause();
      detruit = true;
      document.removeEventListener('visibilitychange', visibilite);
      reduit.removeEventListener('change', afficher);
      racine.remove();
    }

    document.addEventListener('visibilitychange', visibilite);
    reduit.addEventListener('change', afficher);
    afficher();
    return { pause, relire, detruire };
  }

  window.Capsule = { monter };
})();
