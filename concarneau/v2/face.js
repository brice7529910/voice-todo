// Les interrogatoires. Un seul échange à l'écran : l'enfant parle, le suspect répond, et son calme baisse jusqu'à ce qu'il craque.
// Six temps possibles : demande, parle, accuse, montre, silence, detail, versions. Chaque suspect a son mélange, écrit dans lieux.js.
const ico = (t, d) => `<svg viewBox="0 0 80 64" aria-hidden="true">${d}</svg><span>${t}</span>`;
export const OBJETS = {
  lettre: ico('La lettre', '<path d="M14 12l50-4 4 46-50 4z" fill="#efe3c0"/><path d="M23 21l34-3M24 30l34-3M25 39l20-2" stroke="#5b4a35" stroke-width="3"/><circle cx="55" cy="45" r="7" fill="#a8321f"/>'),
  clefs: ico('Les clefs', '<g fill="none" stroke="#f2b90f" stroke-width="5" stroke-linecap="round"><circle cx="40" cy="17" r="11"/><path d="M34 27L22 56M22 56h9M25 47h8M46 27l12 29M58 56h-9M55 47h-8"/></g>'),
  cloche: ico('La cloche', '<path d="M40 7q17 3 17 26l7 15H16l7-15Q23 10 40 7z" fill="#c9962e"/><path d="M16 48h48" stroke="#8a641b" stroke-width="5"/><circle cx="40" cy="55" r="6" fill="#8a641b"/>'),
  miettes: ico('Les miettes', '<path d="M10 34q2-18 24-18 20 0 20 14 0 12-22 12-20 2-22-8z" fill="#c98f4c"/><path d="M22 24l5 9M34 21l4 10" stroke="#8a5a28" stroke-width="3"/><g fill="#e0b277"><circle cx="60" cy="40" r="3.5"/><circle cx="50" cy="50" r="3"/><circle cx="67" cy="51" r="2.5"/><circle cx="36" cy="53" r="3.5"/><circle cx="24" cy="50" r="2.5"/></g>'),
  panier: ico('Le panier', '<path d="M18 32q2-26 22-26t22 26" fill="none" stroke="#a5743a" stroke-width="5"/><path d="M10 32h60l-7 26H17z" fill="#b98545"/><path d="M13 41h54M15 50h50M28 32l3 26M40 32v26M52 32l-3 26" stroke="#7d5426" stroke-width="3"/>'),
  foin: ico('Le foin', '<path d="M8 56q6-36 32-38 26 2 32 38z" fill="#c9a640"/><path d="M18 52l8-22M30 54l2-30M42 54l4-32M56 54l-6-26M24 22l-6-8M54 24l8-9M40 18V7" stroke="#8a6d1f" stroke-width="3" stroke-linecap="round"/>'),
};
const NEUTRE = { calme: 'Son calme', menteur: 'Menteur !' };

export function interroge(Z, e, { vibre, son, propre, ecrit, bouton }) {
  const T = { ...NEUTRE, ...e.mots }, total = e.temps.filter(t => t.type !== 'demande').length; let faits = 0, n = -1, horloge;
  Z.innerHTML = `<div class="itr-tete"><img src="images/portraits/${e.qui}.jpg" alt="${e.nom}"><b>${e.nom}</b></div><div class="itr-calme"><span>${T.calme}</span><i><u></u></i></div><p class="itr-moi" hidden></p><div class="itr-dit" role="status"></div><div class="itr-acte"></div>`;
  const q = s => Z.querySelector(s), tete = q('.itr-tete'), moi = q('.itr-moi'), bulle = q('.itr-dit'), A = q('.itr-acte');
  const anime = (x, c) => { x.classList.remove(c); void x.offsetWidth; x.classList.add(c); };
  const dit = (t, m) => { if (m !== undefined) { moi.hidden = !m; moi.textContent = m; } bulle.innerHTML = [].concat(t).map(l => `<p>${l}</p>`).join(''); propre(Z); anime(bulle, 'itr-vient'); };
  const acte = h => { clearInterval(horloge); A.innerHTML = h; propre(A); };
  const aide = t => { if (A.querySelector('.g')) return; A.insertAdjacentHTML('afterbegin', ecrit([t])); propre(A); };
  const touche = () => { faits++; vibre([60, 40, 120]); son('clef', .5); q('.itr-calme u').style.width = 100 - faits / total * 100 + '%'; tete.style.setProperty('--pres', 1 + faits / total * .16); anime(tete, 'itr-choc'); };
  const rate = () => vibre([40, 60, 40]);
  const clic = (s, f) => A.querySelectorAll(s).forEach((b, i) => { b.onclick = () => f(+(b.dataset.n ?? i), b); });
  // Une liste de répliques ou d'objets : la bonne fait avancer, les autres font répondre le suspect et disparaissent.
  const liste = (cl, choix, bon, indice) => {
    let faux = 0; acte(`<div class="${cl}">${choix.map(c => `<button class="itr-c">${c.vue}</button>`).join('')}</div>`);
    clic('.itr-c', (i, b) => { if (bon(i)) { touche(); return suite(choix[i]); } rate(); b.disabled = true; dit(choix[i].rep, choix[i].moi); if (++faux === 1) aide(indice); if (faux === 1) A.querySelector('.itr-c:not(:disabled)').focus({ preventScroll: true }); });
  };
  const suite = c => { if (c && c.rep) dit(c.rep, c.moi); n++; const t = e.temps[n]; if (!t) return aveu(); const va = () => { if (t.q) { moi.hidden = false; moi.textContent = t.q; } if (t.dit) dit(t.dit); JOUE[t.type](t); }; if (!t.q) return va(); acte(`<button class="k itr-q">${t.q}</button>`); clic('.itr-q', va); };
  const aveu = () => { tete.classList.add('itr-craque'); son('porte', .35); dit(e.aveu, ''); acte(`${ecrit(e.guetteur)}${bouton}`); scrollTo(0, 0); };
  const JOUE = {
    demande: t => { const lu = new Set(), pose = () => { acte(`<div class="itr-liste">${t.questions.map(([x], i) => lu.has(i) ? '' : `<button class="itr-c" data-n="${i}">${x}</button>`).join('')}</div>`); clic('.itr-c', i => { lu.add(i); vibre(20); dit(t.questions[i][1], t.questions[i][0]); if (lu.size === t.questions.length) suite(); else pose(); }); }; pose(); },
    parle: t => liste('itr-liste', t.choix.map(([m, r]) => ({ vue: m, moi: m, rep: r })), i => t.choix[i][2], t.aide),
    montre: t => liste('itr-sac', t.objets.map(([o, r]) => ({ vue: OBJETS[o], moi: '', rep: r })), i => t.objets[i][0] === t.bon, t.aide),
    // Il déroule ses phrases. Une seule est fausse. « vite » : elles défilent toutes seules.
    accuse: t => {
      let i = 0, tours = 0, pause = 0;
      const phrase = () => { dit(t.phrases[i]); if (t.vite) anime(q('.itr-file'), 'itr-coule'); };
      const apres = () => { i = (i + 1) % t.phrases.length; if (!i && ++tours === 1) aide(t.aide); phrase(); };
      acte(`${t.vite ? `<div class="itr-file" style="--t:${t.vite}ms"></div>` : ''}<p class="itr-regle">${t.regle}</p><button class="k itr-menteur">${T.menteur}</button>${t.vite ? '' : '<button class="s itr-ecoute">Continue, je t’écoute</button>'}`);
      phrase(); clic('.itr-ecoute', () => { vibre(20); if (pause) { pause = 0; return phrase(); } apres(); });
      clic('.itr-menteur', () => { if (pause) return; if (i === t.faux) { touche(); dit(t.pris, T.menteur); return suite(); } rate(); dit(t.non); pause = 1; });
      if (t.vite) { let depuis = Date.now(), vieux = 0; horloge = setInterval(() => { if (!A.isConnected) return clearInterval(horloge); if (pause && !vieux) { depuis = Date.now(); } vieux = pause; if (Date.now() - depuis < (pause ? 2600 : t.vite)) return; depuis = Date.now(); if (pause) { pause = vieux = 0; phrase(); } else apres(); }, 100); }
    },
    // On garde le doigt posé et on se tait. Il ne supporte pas le silence. Si on lâche, il se reprend d'un cran.
    silence: t => {
      let c = 0, tient = 0, depuis = 0, doigt = 0; acte(`<p class="itr-regle">${t.regle}</p><button class="k itr-tais">${t.bouton}</button>`);
      const B = A.querySelector('.itr-tais'), pose = () => { if (tient) return; tient = 1; depuis = Date.now(); Z.classList.add('itr-muet'); B.textContent = 'Chut… Ne lâche pas.'; moi.hidden = true; };
      const lache = () => { if (!tient) return; tient = doigt = 0; Z.classList.remove('itr-muet'); c = Math.max(0, c - 1); B.textContent = t.bouton; tete.style.setProperty('--sue', c / t.lignes.length); dit(t.lache); };
      B.onpointerdown = x => { x.preventDefault(); try { B.setPointerCapture(x.pointerId); } catch (y) { /* pointeur déjà levé */ } doigt = 1; pose(); }; B.onpointerup = B.onpointercancel = B.onlostpointercapture = B.onblur = lache; B.oncontextmenu = x => x.preventDefault();
      B.onkeydown = x => { if ((x.key === ' ' || x.key === 'Enter') && !x.repeat) { x.preventDefault(); pose(); } }; B.onkeyup = lache;
      horloge = setInterval(() => { if (!A.isConnected) return clearInterval(horloge); if (!tient || Date.now() - depuis < 2300) return; depuis = Date.now(); if (c === t.lignes.length) {
        tient = 0; Z.classList.remove('itr-muet'); touche();
        // Le doigt est encore posé là où le bouton suivant apparaît : rien ne répond tant qu'il n'est pas levé.
        if (doigt) { const libre = () => setTimeout(() => { Z.style.pointerEvents = ''; }, 400); Z.style.pointerEvents = 'none'; for (const n of ['pointerup', 'pointercancel']) addEventListener(n, libre, { once: true }); B.addEventListener('touchend', libre, { once: true }); }
        return suite();
      } dit(t.lignes[c++]); vibre(30); tete.style.setProperty('--sue', c / t.lignes.length); }, 100);
    },
    // La lanterne suit le doigt sur le portrait. On touche ce qui le trahit.
    detail: t => {
      let faux = 0, x = .7, y = .25, dep = [0, 0], loin = false; // En glissant, la lumière passe au-dessus du doigt.
      acte(`<p class="itr-regle">${t.regle}</p>`); tete.classList.add('itr-cherche'); tete.insertAdjacentHTML('beforeend', '<svg class="itr-or" viewBox="0 0 320 400" aria-hidden="true"><path d="M117 222q0 28 12 51" fill="none" stroke="#f2b90f" stroke-width="4" stroke-dasharray="1 5.2" stroke-linecap="round"/></svg><button class="itr-lampe" aria-label="Promener la lanterne sur lui"></button>');
      const L = q('.itr-lampe'), bouge = () => { tete.style.setProperty('--x', x * 100 + '%'); tete.style.setProperty('--y', y * 100 + '%'); }, glisse = v => v.pointerType !== 'mouse' && (loin ||= Math.hypot(v.clientX - dep[0], v.clientY - dep[1]) > 10), lit = v => { const r = L.getBoundingClientRect(), haut = glisse(v) ? 70 : 0; x = Math.min(1, Math.max(0, (v.clientX - r.left) / r.width)); y = Math.min(1, Math.max(0, (v.clientY - haut - r.top) / r.height)); bouge(); };
      const juge = () => {
        if (Math.hypot((x - t.ou[0]) * .8, y - t.ou[1]) < .085) { L.remove(); tete.classList.remove('itr-cherche'); tete.classList.add('itr-trouve'); touche(); dit(t.pris, t.moi); return suite(); }
        rate(); dit(t.zones.find(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d)[4]); if (++faux === 3) aide(t.aide); if (faux > 5) tete.classList.add('itr-brille');
      };
      bouge(); L.onpointerdown = v => { v.preventDefault(); L.setPointerCapture(v.pointerId); dep = [v.clientX, v.clientY]; loin = false; lit(v); }; L.onpointermove = v => { if (v.buttons || v.pointerType === 'mouse') lit(v); }; L.onpointerup = v => { lit(v); juge(); };
      L.onkeydown = v => { const d = { ArrowLeft: [-.05, 0], ArrowRight: [.05, 0], ArrowUp: [0, -.05], ArrowDown: [0, .05] }[v.key]; if (d) { x = Math.min(1, Math.max(0, x + d[0])); y = Math.min(1, Math.max(0, y + d[1])); bouge(); v.preventDefault(); } else if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); juge(); } };
    },
    // Deux récits de la même nuit, côte à côte. Une ligne ne colle pas.
    versions: t => {
      let faux = 0; acte(`<p class="itr-regle">${t.regle}</p><div class="itr-deux"><div>${t.qui.map(([c, nom]) => `<span><img src="images/portraits/${c}.jpg" alt="">${nom}</span>`).join('')}</div>${t.lignes.map(([a, b]) => `<button class="itr-c"><span>« ${a} »</span><span>« ${b} »</span></button>`).join('')}</div>`);
      clic('.itr-c', (i, b) => { if (i === t.bon) { touche(); dit(t.pris, t.moi); return suite(); } rate(); b.disabled = true; dit(t.lignes[i][2]); if (++faux === 1) aide(t.aide); });
    },
  };
  dit(e.intro); suite();
}
