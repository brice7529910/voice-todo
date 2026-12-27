// Jeu « Contre le vent » : le bateau avance d'une ou deux cases, puis le vent le repousse d'une case vers le bas. S'il est poussé sur un rocher, il revient en arrière.
// Le trajet le plus court prend neuf coups, donc quatre jours et demi : on arrive toujours après le 22 janvier. C'est la leçon du jeu.
export const COL = 7, LIG = 8, CARTES = [
  '.#P....#....#.#......#..###.#.#.##...#....#........D....',
  'P..#.........#.......#.##.......#.........#..####D......',
  '.....P...........#..##.#...#.....#.#.#......#...#...D...',
];
const lit = c => ({ roc: i => c[i] === '#', port: c.indexOf('P'), debut: c.indexOf('D') });
export function coups(c, a) {
  const { roc, port } = lit(c), l = [];
  for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) for (let k = 1; k < 3; k++) {
    const x = a % COL + dx * k, y = (a / COL | 0) + dy * k, i = y * COL + x; if (x < 0 || x >= COL || y < 0 || y >= LIG || roc(i)) break;
    const j = i === port || y === LIG - 1 ? i : i + COL; l.push({ i, j, choc: roc(j) }); if (i === port) break;
  }
  return l;
}
export function chemin(c, a) {
  const { port } = lit(c), de = new Map([[a, null]]), f = [a];
  while (f.length) { const s = f.shift(); for (const m of coups(c, s)) if (!m.choc && !de.has(m.j)) { de.set(m.j, [s, m.i]); f.push(m.j); if (m.j === port) { const l = []; for (let x = port; de.get(x); x = de.get(x)[0]) l.unshift(de.get(x)[1]); return l; } } }
}
const navire = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 40h44l-7 13H16z" fill="#a5743f"/><path d="M29 6h4v34h-4z" fill="#5a3c1f"/><path d="M27 10Q8 22 12 36h15zM35 10q16 10 14 26H35z" fill="#f4f0e6"/></svg>',
  rocher = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M6 48l10-24 10 6 8-16 20 34z" fill="#6b7478"/><path d="M34 14l-3 18 9 6M16 24l3 12" fill="none" stroke="#4d565a" stroke-width="3"/><path d="M3 50q7-5 14 0t14 0 14 0 12 0" fill="none" stroke="#cfe3ea" stroke-width="3"/></svg>',
  tour = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M10 54V22H5V10h9v6h8v-6h16v6h8v-6h9v12h-5v32z" fill="#c9b893"/><path d="M23 54V40q0-8 7-8t7 8v14z" fill="#1a130c"/></svg>';

export function bateau(Z, { choc, pas, fini }) {
  const c = CARTES[Math.floor(Math.random() * CARTES.length)], { roc, port, debut } = lit(c);
  let a = debut, n = 0, occupe = 0, but = null;
  Z.innerHTML = `<div class="journal"><span>↓ ↓ Vent ↓ ↓</span><b></b></div><div class="mer">${[...c].map((_, i) => `<button data-i="${i}" disabled>${roc(i) ? rocher : i === port ? tour : ''}</button>`).join('')}<div class="navire">${navire}</div></div>`;
  const T = [...Z.querySelectorAll('[data-i]')], N = Z.querySelector('.navire'), attend = ms => new Promise(r => setTimeout(r, ms));
  const met = i => { N.style.transform = `translate(${i % COL * 100}%,${(i / COL | 0) * 100}%)`; };
  const peint = () => { const l = coups(c, a).map(m => m.i); T.forEach((t, i) => { t.disabled = !l.includes(i); t.className = l.includes(i) ? 'libre' : ''; t.setAttribute('aria-label', `Ligne ${(i / COL | 0) + 1}, case ${i % COL + 1}${i === port ? ', la ville' : roc(i) ? ', rocher' : ''}`); }); if (but !== null) T[but].classList.add('montre'); Z.querySelector('.journal b').textContent = `${19 + Math.ceil(n / 2)} janvier`; };
  met(a); peint();
  Z.querySelector('.mer').onclick = async e => {
    const b = e.target.closest('[data-i]'); if (!b || b.disabled || occupe) return;
    const m = coups(c, a).find(x => x.i === +b.dataset.i), avant = a; occupe = 1; n++; but = null; T.forEach(t => { t.disabled = true; t.className = ''; });
    met(m.i); await attend(330); if (!Z.isConnected) return;
    if (m.i === port) { a = port; peint(); T.forEach(t => { t.disabled = true; t.className = ''; }); return fini(); }
    met(m.j); await attend(m.choc ? 420 : 260); if (!Z.isConnected) return;
    a = m.choc ? avant : m.j; met(a); occupe = 0; peint(); if (m.choc) choc(); else pas(n);
  };
  return { eclaire: () => { if (a !== port && !occupe) { but = chemin(c, a)[0]; peint(); } } };
}
