// Défi « lettres mêlées » : glisser d'une lettre à sa voisine pour former les mots cachés.
// Chaque lettre sert une seule fois : quand tout est trouvé, le plateau est vide.
const COL = 4, LIG = 5; // la somme des lettres de chaque liste doit faire 20
export const LISTES = {
  mots1: ['TRENTE', 'CHEF', 'CLEFS', 'GARDE'],
  mots2: ['ECHELLE', 'COURTE', 'MUR', 'BOIS'],
  mots3: ['SECOURS', 'BATEAU', 'VENT', 'MER'],
};
const VOISINS = [...Array(COL * LIG).keys()].map(a => [...Array(COL * LIG).keys()].filter(b =>
  a !== b && Math.abs(a % COL - b % COL) < 2 && Math.abs((a / COL | 0) - (b / COL | 0)) < 2));
const melange = t => { t = [...t]; for (let i = t.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [t[i], t[j]] = [t[j], t[i]]; } return t; };

// Nombre de façons d'écrire un mot sur la grille (on s'arrête à 2).
export function chemins(g, mot) {
  let n = 0;
  const va = (c, i, vus) => {
    if (n > 1 || g[c] !== mot[i] || vus.includes(c)) return;
    if (i === mot.length - 1) { n++; return; }
    for (const v of VOISINS[c]) va(v, i + 1, [...vus, c]);
  };
  g.forEach((_, c) => va(c, 0, []));
  return n;
}
function tenter(mots) {
  const g = Array(COL * LIG).fill('');
  let essais = 0;
  const poser = (m, i, c) => {
    if (++essais > 3000 || g[c]) return false;
    g[c] = mots[m][i];
    const fini = i === mots[m].length - 1;
    if (fini && m === mots.length - 1) return true;
    const suite = fini ? melange(g.keys()).filter(x => !g[x]) : melange(VOISINS[c]);
    for (const v of suite) if (fini ? poser(m + 1, 0, v) : poser(m, i + 1, v)) return true;
    g[c] = '';
    return false;
  };
  return melange(g.keys()).some(c => poser(0, 0, c)) ? g : null;
}
// Un seul chemin par mot : impossible de se bloquer en prenant la mauvaise lettre.
export function grille(mots) {
  for (;;) {
    const g = tenter(melange(mots));
    if (g && mots.every(m => chemins(g, m) === 1)) return g;
  }
}

export function mots(k, Z, afficher, gagne, bip) {
  const liste = LISTES[k], g = grille(liste), trouves = [];
  let sel = [], glisse = false, appui = false, aide = { m: -1, k: 0 };
  afficher(`<div class="mo-l">${liste.map((m, i) => `<div data-m="${i}" aria-label="Mot de ${m.length} lettres">${[...m].map((c, j) => `<i>${j ? '' : c}</i>`).join('')}</div>`).join('')}</div>
    <p class="mo-c" aria-live="polite">&nbsp;</p>
    <div class="mo-g">${g.map((c, i) => `<b data-c="${i}">${c}</b>`).join('')}</div>
    <button class="s w" type="button">Un indice</button>`);
  const G = Z.querySelector('.mo-g'), T = [...G.children], cours = Z.querySelector('.mo-c');
  const peindre = () => {
    T.forEach((t, i) => t.classList.toggle('on', sel.includes(i)));
    cours.textContent = sel.map(i => g[i]).join('') || '\u00a0';
  };
  const ajouter = i => {
    if (i == null || !g[i]) return;
    if (sel.length > 1 && i === sel[sel.length - 2]) { sel.pop(); return peindre(); } // on revient en arrière
    if (sel.includes(i) || (sel.length && !VOISINS[sel[sel.length - 1]].includes(i))) return;
    sel.push(i); bip(260 + sel.length * 45, 0.08); peindre();
  };
  const verifier = () => {
    const m = liste.indexOf(sel.map(i => g[i]).join(''));
    if (m < 0 || trouves.includes(m)) return false;
    trouves.push(m);
    [...Z.querySelector(`[data-m="${m}"]`).children].forEach((e, j) => { e.textContent = liste[m][j]; });
    Z.querySelector(`[data-m="${m}"]`).classList.add('ok');
    sel.forEach(i => { g[i] = ''; T[i].className = 'parti'; });
    sel = []; peindre(); bip(620, 0.35);
    try { navigator.vibrate?.([30, 40, 60]); } catch (e) {}
    if (trouves.length === liste.length) { Z.querySelector('.jeu .s').hidden = true; gagne(); }
    return true;
  };
  // Seul le centre d'une lettre compte, pour que les diagonales passent sans accrocher la voisine.
  const sous = e => {
    const t = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-c]');
    if (!t) return null;
    const r = t.getBoundingClientRect();
    return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) < r.width * 0.42 ? +t.dataset.c : null;
  };
  G.onpointerdown = e => {
    e.preventDefault(); appui = true; glisse = false;
    const i = +(e.target.closest('[data-c]')?.dataset.c ?? -1);
    if (i < 0 || !g[i]) return;
    if (sel.length && !VOISINS[sel[sel.length - 1]].includes(i)) sel = [];
    ajouter(i);
    try { G.setPointerCapture(e.pointerId); } catch (x) {}
  };
  G.onpointermove = e => {
    if (!appui) return;
    const i = sous(e);
    if (i != null && i !== sel[sel.length - 1]) { glisse = true; ajouter(i); }
  };
  G.onpointerup = G.onpointercancel = () => {
    if (!appui) return;
    appui = false;
    if (!verifier() && glisse) { sel = []; peindre(); } // sans glisser, on peut aussi toucher lettre par lettre
  };
  Z.querySelector('.jeu .s').onclick = () => {
    // Une lettre de plus à chaque appui, toujours sur le même mot tant qu'il n'est pas trouvé.
    if (aide.m < 0 || trouves.includes(aide.m)) aide = { m: liste.findIndex((_, i) => !trouves.includes(i)), k: 0 };
    const mot = liste[aide.m], c = chemin(g, mot);
    aide.k = Math.min(mot.length, aide.k + 1);
    c.slice(0, aide.k).forEach((x, j) => {
      T[x].classList.add('indice');
      Z.querySelector(`[data-m="${aide.m}"]`).children[j].textContent = mot[j];
    });
  };
}
// Les cases d'un mot, dans l'ordre.
function chemin(g, mot) {
  const va = (c, i, vus) => {
    if (g[c] !== mot[i] || vus.includes(c)) return null;
    const v2 = [...vus, c];
    if (i === mot.length - 1) return v2;
    for (const v of VOISINS[c]) { const r = va(v, i + 1, v2); if (r) return r; }
    return null;
  };
  for (let c = 0; c < g.length; c++) { const r = va(c, 0, []); if (r) return r; }
}
