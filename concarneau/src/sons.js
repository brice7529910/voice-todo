// Sons enregistrés du dossier sons/. Un fichier absent est simplement ignoré.
const CLE = 'porte1576-son';
const VOLUME = { mer: 0.6, vent: 0.45, porte: 0.8, clef: 0.9, erreur: 0.6, mensonge: 0.8, pas: 0.7, fuite: 0.8 };
const BOUCLES = ['mer', 'vent'], FONDU = 1.5;

export function sons() {
  let ctx, ambiance, tampons = {}, attente = null, encours = {};
  let actif = localStorage.getItem(CLE) !== '0';
  const liste = fetch('sons/liste.json').then(r => r.json()).catch(() => ({}));

  // Fond la fin sur le début : la boucle ne s'entend pas.
  function boucle(b) {
    const n = Math.floor(Math.min(FONDU, b.duration / 4) * b.sampleRate), L = b.length - n;
    const o = ctx.createBuffer(b.numberOfChannels, L, b.sampleRate);
    for (let c = 0; c < b.numberOfChannels; c++) {
      const e = b.getChannelData(c), s = o.getChannelData(c);
      s.set(e.subarray(0, L));
      for (let i = 0; i < n; i++) s[i] = e[i] * Math.sin(i / n * Math.PI / 2) + e[L + i] * Math.cos(i / n * Math.PI / 2);
    }
    return o;
  }
  function lancer(nom, loop) {
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = tampons[nom]; s.loop = loop; g.gain.value = VOLUME[nom];
    s.connect(g).connect(loop ? ambiance : ctx.destination); s.start();
    if (!loop) encours[nom] = { s, g };
  }
  const etat = () => { if (ctx) actif && !document.hidden ? ctx.resume() : ctx.suspend(); };

  // Android n'autorise le son qu'après un premier toucher.
  async function demarrer() {
    if (ctx || !actif) return;
    ctx = new AudioContext();
    ambiance = ctx.createGain(); ambiance.gain.value = 0; ambiance.connect(ctx.destination);
    etat();
    await Promise.all(Object.entries(await liste).map(async ([nom, f]) => {
      if (!(nom in VOLUME)) return;
      try {
        const b = await ctx.decodeAudioData(await (await fetch('sons/' + f)).arrayBuffer());
        const fond = BOUCLES.includes(nom);
        tampons[nom] = fond ? boucle(b) : b;
        if (fond) lancer(nom, true);
        else if (attente?.nom === nom && Date.now() - attente.t < 1500) lancer(nom, false);
      } catch (e) { console.warn('son illisible : ' + f, e); }
    }));
    // L'ambiance baisse pendant la lecture à voix haute.
    setInterval(() => ambiance.gain.setTargetAtTime(window.speechSynthesis?.speaking ? 0.2 : 1, ctx.currentTime, 0.4), 300);
  }
  document.addEventListener('pointerdown', demarrer, true);
  document.addEventListener('click', demarrer, true);
  document.addEventListener('visibilitychange', etat);

  // Bouton « Sons » ajouté dans la fenêtre Confort, s'il y a des sons.
  const d = document.getElementById('d');
  new MutationObserver(async () => {
    const vide = !Object.keys(await liste).length, ch = d.querySelector('[data-a="co:n"]')?.parentElement;
    if (vide || !ch || ch.querySelector('.son')) return;
    const b = document.createElement('button');
    const peindre = () => { b.className = 'son' + (actif ? ' on' : ''); b.setAttribute('aria-pressed', actif); };
    b.type = 'button'; b.textContent = 'Sons'; peindre(); ch.append(b);
    b.onclick = () => {
      actif = !actif;
      try { localStorage.setItem(CLE, actif ? '1' : '0'); } catch (e) {}
      peindre(); demarrer(); etat();
    };
  }).observe(d, { childList: true });

  const jouer = nom => {
    if (!actif) return;
    if (ctx && tampons[nom]) lancer(nom, false);
    else attente = { nom, t: Date.now() }; // encore en chargement
  };
  // Éteint en douceur un son ponctuel (les pas, quand on arrive).
  jouer.couper = nom => {
    if (attente?.nom === nom) attente = null;
    const x = encours[nom]; if (!x) return;
    delete encours[nom]; x.g.gain.setTargetAtTime(0, ctx.currentTime, 0.12); x.s.stop(ctx.currentTime + 0.6);
  };
  return jouer;
}
