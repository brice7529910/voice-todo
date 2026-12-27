// Jeu « Les cloches » : chaque lettre est sonnée. Gros coups = la ligne, petits coups = la case. La grille reste affichée, rien à calculer.
// Les cloches s'allument en même temps que le son : on peut jouer sans le son.
// Les deux sons sont pris dès le démarrage : le jeu doit sonner même sans réseau.
const octets = Promise.all(['cloche', 'clochette'].map(n => fetch(`sons/${n}.mp3`).then(r => r.arrayBuffer()))); octets.catch(() => {});
const GRILLE = ['ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVXYZ'];
const cloche = c => `<svg class="${c}" viewBox="0 0 60 64" aria-hidden="true"><path d="M30 4v6" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M12 48q6-6 6-20 0-18 12-18t12 18q0 14 6 20z" fill="currentColor"/><circle cx="30" cy="54" r="6" fill="currentColor"/></svg>`;
let audio, tampons;
export const charge = async () => {
  try { audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); tampons ??= octets.then(l => Promise.all(l.map(b => audio.decodeAudioData(b.slice(0))))); return await tampons; } catch (e) { return null; /* sans son */ }
};
export const coup = (t, vitesse = 1) => { const s = audio.createBufferSource(); s.buffer = t; s.playbackRate.value = vitesse; s.connect(audio.destination); s.start(); };

export function cloches(Z, { mot, dire, pas, faux, fini }) {
  let n = 0, tour = 0;
  const place = l => { const r = GRILLE.findIndex(g => g.includes(l)); return [r, GRILLE[r].indexOf(l)]; };
  Z.innerHTML = `<div class="sonnerie"><div>${cloche('grosse')}<b>La ligne</b></div><button class="s">Écouter</button><div>${cloche('petite')}<b>La case</b></div></div>
    <div class="cases">${[...mot].map(() => '<b></b>').join('')}</div>
    <div class="grille">${GRILLE.map((g, r) => `<i>${r + 1}</i>${[...g].map(l => `<button data-l="${l}">${l}</button>`).join('')}`).join('')}<i></i>${[1, 2, 3, 4, 5].map(i => `<i>${i}</i>`).join('')}</div>`;
  const B = Z.querySelector('.s'), C = Z.querySelectorAll('.cases b'), attend = ms => new Promise(r => setTimeout(r, ms));
  const sonne = async () => {
    const moi = ++tour, [r, c] = place(mot[n]), sons = await charge(); B.textContent = 'Réécouter';
    for (const [k, fois, pause] of [[0, r + 1, 620], [1, c + 1, 480]]) {
      for (let i = 0; i < fois; i++) {
        if (moi !== tour || !Z.isConnected) return;
        if (sons) coup(sons[k]);
        const v = Z.querySelector(k ? '.petite' : '.grosse'); v.classList.add('sonne'); await attend(pause * .5); v.classList.remove('sonne'); await attend(pause * .5);
      }
      await attend(500);
    }
  };
  B.onclick = sonne;
  Z.querySelector('.grille').onclick = e => {
    const l = e.target.dataset.l; if (!l || n >= mot.length) return;
    tour++; Z.querySelectorAll('.sonne,.montre').forEach(x => x.classList.remove('sonne', 'montre'));
    if (l !== mot[n]) { faux(); return; }
    C[n].textContent = l; n++; pas(n);
    if (n === mot.length) { B.disabled = true; fini(); } else setTimeout(() => { if (Z.isConnected) sonne(); }, 700);
  };
  return { eclaire: () => { if (n < mot.length) Z.querySelector(`[data-l="${mot[n]}"]`).classList.add('montre'); } };
}
