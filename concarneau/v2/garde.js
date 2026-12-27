// Jeu « La garde » : des feux s'allument sur les tours, le joueur refait le même chemin. Quatre alertes, de plus en plus longues et rapides.
// Une erreur ne fait recommencer que l'alerte en cours, avec un nouveau chemin.
import { charge, coup } from './cloches.js';
const TOURS = ['Tour du Major', 'Porte au Vin', 'Tour du Maure', 'Fer à Cheval'], HAUTEUR = [1, 1.26, 1.5, 1.88], LONG = [3, 4, 5, 6];
const tour = '<svg viewBox="0 0 80 78" aria-hidden="true"><path class="feu" d="M30 26q-6-14 10-26 16 14 10 26z"/><path d="M14 78V40h-5V26h11v7h9v-7h22v7h9v-7h11v14h-5v38z" fill="#6b685d"/><path d="M36 78V62q0-7 5-7t5 7v16z" fill="#1a130c"/><path d="M22 48h8M50 52h9M20 64h9" stroke="#4b483f" stroke-width="3"/></svg>';

export function garde(Z, { dire, rate, passe, fini }) {
  let a = 0, suite = [], n = 0, ecoute = 0, jeton = 0, lent = 1, sons = null;
  Z.innerHTML = `<div class="tours">${TOURS.map((t, i) => `<button data-t="${i}">${tour}<span>${t}</span></button>`).join('')}</div><div class="alertes" aria-hidden="true">${LONG.map(() => '<i></i>').join('')}</div><button class="s">Monter au poste</button>`;
  const B = Z.querySelector('.s'), T = [...Z.querySelectorAll('[data-t]')], attend = ms => new Promise(r => setTimeout(r, ms));
  const feu = i => { T[i].classList.add('allume'); if (sons) coup(sons[1], HAUTEUR[i]); };
  const montre = async neuf => {
    const moi = ++jeton, duree = (620 - a * 70) * lent; ecoute = 0; n = 0; B.textContent = 'Revoir l’alerte'; T.forEach(t => t.classList.remove('allume'));
    // Jamais deux fois la même tour de suite : sinon on ne voit pas la différence.
    if (neuf) { suite = []; while (suite.length < LONG[a]) { const t = Math.floor(Math.random() * 4); if (t !== suite.at(-1)) suite.push(t); } }
    sons = await charge(); await attend(500);
    for (const i of suite) { if (moi !== jeton || !Z.isConnected) return; feu(i); await attend(duree * .7); T[i].classList.remove('allume'); await attend(duree * .3); }
    if (moi === jeton) { ecoute = 1; Z.dataset.pret = a; dire('À toi. Refais le même chemin.'); }
  };
  B.onclick = () => { delete Z.dataset.pret; dire('Regarde bien les feux…'); montre(!suite.length); };
  Z.querySelector('.tours').onclick = e => {
    const b = e.target.closest('[data-t]'); if (!b || !ecoute) return;
    const i = +b.dataset.t; feu(i); setTimeout(() => b.classList.remove('allume'), 220);
    if (i !== suite[n]) { ecoute = 0; delete Z.dataset.pret; rate(); const moi = ++jeton; setTimeout(() => { if (Z.isConnected && moi === jeton) montre(1); }, 1600); return; }
    if (++n < suite.length) return;
    ecoute = 0; delete Z.dataset.pret; Z.querySelectorAll('.alertes i')[a].classList.add('ok'); a++; suite = [];
    if (a === LONG.length) { B.disabled = true; jeton++; return fini(); }
    passe(a); const moi = ++jeton; setTimeout(() => { if (Z.isConnected && moi === jeton) montre(1); }, 1600);
  };
  return { eclaire: () => { lent = 1.7; delete Z.dataset.pret; montre(!suite.length); } };
}
