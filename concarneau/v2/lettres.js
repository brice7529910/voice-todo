// Jeu « Les mots cachés » : neuf mots en ligne ou en colonne, jamais en diagonale ni à l'envers. Les lettres qui restent, lues dans l'ordre, donnent la réponse.
// On glisse d'un bout à l'autre du mot, ou on touche la première puis la dernière lettre.
export const COL = 7, RESTE = 'DEDANS', GRILLES = [
  { g: 'CDPORTEOEDANPBUHAUTARRTOURIUTBOISLLECHELLESCORDER', mots: ['ECHELLE', 'PAILLE', 'COURTE', 'BRULER', 'CORDE', 'PORTE', 'HAUT', 'TOUR', 'BOIS'] },
  { g: 'EMONTERCTOURDFHPAILLEEEDTANULSOLDATLCORDESECOURTE', mots: ['ECHELLE', 'PAILLE', 'COURTE', 'MONTER', 'SOLDAT', 'CORDE', 'NUIT', 'TOUR', 'FEU'] },
  { g: 'MONTERBFDEODAREHAUTNUUCORDELECHELLEPAILLERSCOURTE', mots: ['ECHELLE', 'PAILLE', 'COURTE', 'BRULER', 'MONTER', 'CORDE', 'TOUR', 'HAUT', 'FEU'] },
];
export const place = (g, m) => { for (let i = 0; i < g.length; i++) for (const s of [1, COL]) { const l = [...m].map((_, j) => i + j * s); if ((s > 1 || i % COL + m.length <= COL) && l.at(-1) < g.length && l.every((c, j) => g[c] === m[j])) return l; } };

export function lettres(Z, { trouve, faux, fini }) {
  const { g, mots } = GRILLES[Math.floor(Math.random() * GRILLES.length)], vus = new Set();
  let a = null, b = null, tire = 0;
  Z.innerHTML = `<div class="mots">${mots.map(m => `<span>${m[0]}${'<i></i>'.repeat(m.length - 1)}</span>`).join('')}</div><div class="tableau">${[...g].map((l, i) => `<button data-i="${i}">${l}</button>`).join('')}</div>`;
  const G = Z.querySelector('.tableau'), T = [...G.children], M = Z.querySelectorAll('.mots span');
  // Suite de cases entre deux lettres : même ligne ou même colonne, sinon rien.
  const suite = () => { if (a === null) return []; const f = b ?? a, [x, y] = [Math.min(a, f), Math.max(a, f)], s = x % COL === y % COL ? COL : 1; return s === 1 && (x / COL | 0) !== (y / COL | 0) ? [a] : Array.from({ length: (y - x) / s + 1 }, (_, i) => x + i * s); };
  const peint = () => { const l = suite(); T.forEach((t, i) => t.classList.toggle('sel', l.includes(i))); };
  const valide = () => {
    const l = suite(), n = mots.indexOf(l.map(i => g[i]).join('')); a = b = null; peint();
    if (n < 0) return l.length > 1 && faux(); if (vus.has(n)) return;
    vus.add(n); l.forEach(i => T[i].classList.add('pris')); T.forEach(t => t.classList.remove('montre')); M[n].textContent = mots[n]; M[n].className = 'ok';
    if (vus.size < mots.length) return trouve(mots.length - vus.size);
    T.forEach((t, i) => { t.disabled = true; if (!t.classList.contains('pris')) t.classList.add('reste'); }); fini();
  };
  const sous = e => { const t = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-i]'); return t && G.contains(t) ? +t.dataset.i : null; };
  G.onpointerdown = e => { const i = sous(e); if (i === null || vus.size === mots.length) return; e.preventDefault(); tire = 1; if (a !== null && a !== i) { b = i; tire = 0; return valide(); } a = i; b = null; peint(); };
  G.onpointermove = e => { if (!tire) return; const i = sous(e); if (i !== null) { b = i; peint(); } };
  // Doigt levé sur la même lettre : on attend la deuxième touche.
  G.onpointerup = () => { if (!tire) return; tire = 0; if (b !== null && b !== a) valide(); else { b = null; peint(); } };
  G.onpointercancel = () => { tire = 0; a = b = null; peint(); };
  // Au clavier, la touche Entrée fait un clic sans doigt.
  G.onclick = e => { const i = e.target.dataset.i; if (e.detail || i === undefined) return; if (a !== null && a !== +i) { b = +i; valide(); } else { a = +i; peint(); } };
  return { eclaire: () => { const n = mots.findIndex((_, i) => !vus.has(i)); if (n < 0) return; const l = place(g, mots[n]); T[l[0]].classList.add('montre'); T[l.at(-1)].classList.add('montre'); } };
}
