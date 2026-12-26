// Voix enregistrée du guetteur : voix/NN-marche, NN-scene, NN-enquete, NN-promenade, NN-question. Textes à lire : voix/A-LIRE.md.
export function voixGuetteur(liste) {
  const fichiers = Object.fromEntries(liste.map(f => [f.replace(/\.\w+$/, ''), f]));
  let son = null;
  const stop = () => { son?.pause(); son = null; };
  document.addEventListener('visibilitychange', () => document.hidden && stop());
  // Changer d'écran coupe la voix.
  document.addEventListener('click', e => { const a = e.target.closest?.('[data-a]')?.dataset.a; if (a && a !== 'dire') stop(); }, true);
  // Répond vrai si la voix enregistrée s'en occupe. Il faut tous les morceaux de l'écran.
  return { lire(noms) {
    if (!noms.length || !noms.every(n => fichiers[n])) return false;
    if (son) { stop(); return true; }
    const suivant = i => {
      if (i >= noms.length) return stop();
      const a = son = new Audio('voix/' + fichiers[noms[i]]);
      a.onended = () => { if (son === a) suivant(i + 1); };
      a.play().catch(() => { if (son === a) stop(); });
    };
    suivant(0); return true;
  } };
}
