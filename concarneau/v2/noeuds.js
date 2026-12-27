// Jeu « Les trois nœuds » : dénouer les clefs au bras du chef sans le réveiller. On maintient le bouton quand il ronfle, on lâche dès qu'il bouge.
// Chaque nœud défait est acquis. À chaque nœud, il dort un peu moins bien.
const TEMPS = { ronfle: f => 2300 - f * 450 + Math.random() * 1500, bouge: () => 800, oeil: () => 1300 }, SUITE = { ronfle: 'bouge', bouge: 'oeil', oeil: 'ronfle' };
const DIT = { ronfle: 'Il ronfle. Tire !', bouge: 'Il bouge… Lâche !', oeil: 'Il écoute. Ne touche à rien.' }, PALIERS = [34, 67, 100];
const LIT = `<svg viewBox="0 0 340 230" role="img" aria-label="Le chef endormi, les clefs attachées au bras">
  <rect width="340" height="230" fill="#0b1013"/><circle cx="292" cy="66" r="86" fill="#f2b90f" opacity=".09"/>
  <path d="M284 88h16v-26h-16z" fill="#d9cfae"/><path d="M292 40q10 12 0 22-10-10 0-22z" fill="#ffd65a"/><path d="M272 88h40v7h-40z" fill="#5a4630"/><path d="M262 95h64v8h-64zM270 103h8v110h-8zM310 103h8v110h-8z" fill="#3a2c1d"/>
  <path d="M8 84h12v136H8zM8 176h242v18H8zM238 150h12v70h-12z" fill="#3f2e1e"/>
  <rect x="20" y="118" width="86" height="42" rx="18" fill="#c9c2b0"/><path d="M20 152h224v26H20z" fill="#8f897b"/>
  <path d="M92 158q14-44 66-42 62 0 84 44v18H88z" fill="#5b2f2a"/><path d="M120 128q30 14 34 48M172 118q24 20 26 58" stroke="#45211e" stroke-width="3" fill="none"/>
  <g class="br-t"><path d="M44 118q2-34 34-34t32 34-8 34-24 12-26-12-8-34z" fill="#c99b74"/><path d="M42 112q0-36 36-36 30 0 33 26-14-12-34-8-22 4-24 26-8 2-11-8z" fill="#3a2415"/><path d="M58 142q20 12 42 0 0 26-20 30-20-4-22-30z" fill="#4a2e1a"/><ellipse class="br-b" cx="80" cy="146" rx="6" ry="4" fill="#24100b"/>
  <path d="M80 116q-3 12-7 15 3 4 9 3" stroke="#7a4d2c" stroke-width="2.4" fill="none"/>
  <g class="f" fill="none" stroke="#2b180c" stroke-width="2.6" stroke-linecap="round"><path d="M58 118q7 5 14 0M88 118q7 5 14 0"/></g>
  <g class="o"><ellipse cx="65" cy="118" rx="8" ry="5" fill="#efe3cf"/><circle cx="67" cy="118" r="3" fill="#20140c"/><path d="M88 118q7 5 14 0" fill="none" stroke="#2b180c" stroke-width="2.6"/></g></g>
  <path d="M150 140q34 6 48 26l10 30" stroke="#6d3a33" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="209" cy="200" r="11" fill="#c99b74"/>
  <path class="br-c" d="M200 178q14 8 16 2" stroke="#d9cfae" stroke-width="4" fill="none"/>
  <g class="br-k" fill="none" stroke="#f2b90f" stroke-width="4"><circle cx="222" cy="188" r="9"/><path d="M220 197l-6 24M214 221h7M216 213h6M226 196l7 22M233 218l-7 2"/></g>
  <text class="br-z" x="112" y="78" fill="#a3abae" font-family="sans-serif" font-weight="700" font-size="24">Z z z</text></svg>`;

export function noeuds(Z, { dire, rate, noeud, fini }) {
  let etat = 'ronfle', fin = performance.now() + 2600, p = 0, tient = 0, puni = 0, avant = performance.now(), fait = 0, vite = 9;
  Z.innerHTML = `<div class="br" data-e="ronfle">${LIT}</div><div class="alertes" aria-hidden="true"><i></i><i></i><i></i></div><div class="tire"><i></i></div><button class="k">Maintiens pour tirer</button>`;
  const B = Z.querySelector('.br'), M = Z.querySelector('.k'), J = Z.querySelector('.tire i'), C = Z.querySelector('.br-k');
  const lache = () => { tient = puni = 0; M.classList.remove('on'); };
  M.onpointerdown = e => { e.preventDefault(); tient = 1; M.classList.add('on'); try { M.setPointerCapture(e.pointerId); } catch (x) { /* pointeur déjà levé */ } };
  M.onpointerup = M.onpointercancel = M.onlostpointercapture = M.onblur = lache; M.oncontextmenu = e => e.preventDefault();
  M.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); tient = 1; M.classList.add('on'); } }; M.onkeyup = lache;
  const tour = setInterval(() => {
    if (!M.isConnected) return clearInterval(tour);
    const t = performance.now(), dt = Math.min(100, t - avant) / 1000; avant = t;
    if (t > fin) { etat = SUITE[etat]; fin = t + TEMPS[etat](fait); B.dataset.e = etat; if (!puni) dire(DIT[etat]); }
    if (tient && etat === 'oeil' && !puni) { puni = 1; p = PALIERS[fait - 1] || 0; rate(); }
    if (tient && !puni && etat !== 'oeil') p = Math.min(PALIERS[fait], p + vite * dt);
    J.style.width = p + '%'; C.setAttribute('transform', `translate(${p * .5} ${p * -.12})`);
    if (p < PALIERS[fait]) return;
    Z.querySelectorAll('.alertes i')[fait].classList.add('ok'); fait++; if (fait < 3) return noeud(fait);
    clearInterval(tour); M.remove(); Z.querySelector('.tire').remove(); Z.querySelector('.br-c').remove(); B.dataset.e = 'oeil'; fini();
  }, 40);
  return { eclaire: () => { vite = 26; } };
}
