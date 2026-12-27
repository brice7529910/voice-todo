import { OUVERTURE, LIEUX, CANDIDATS, SOURCES } from './lieux.js';

const app = document.getElementById('app'), CLE = 'kertizi-concarneau-v2';
const neuf = () => ({ ecran: 'accueil', lieu: 0, pas: 0 });
let E = neuf(), aide = 0, faux = '', saisie = [], trouve = 0, debut = 0, minuteur, joues = {}, maison = 0;
try { E = { ...neuf(), ...JSON.parse(localStorage.getItem(CLE)) }; } catch (e) { /* pas de sauvegarde */ }
if (E.ecran === 'jeu' && !LIEUX[E.lieu]?.etapes[E.pas]) E = neuf();
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(E)); } catch (e) { /* navigation privée */ } };

// Attente avant chaque coup de pouce, en secondes : le premier après une minute, la solution après trois.
const ATTENTE = [60, 120, 180];
const p = l => l.map(t => `<p>${t}</p>`).join(''), k = (t, a, off = '') => `<button class="k" data-a="${a}" ${off}>${t}</button>`;
const guetteur = l => `<div class="g"><img src="images/portraits/guetteur.jpg" alt="Le guetteur"><div>${p(l)}</div></div>`;
const son = (n, v = .8) => { Object.values(joues).forEach(a => a.pause()); if (!n) return; const a = joues[n] ??= new Audio(`sons/${n}.wav`); a.volume = v; a.currentTime = 0; a.play().catch(() => {}); };
const vibre = m => { try { navigator.vibrate?.(m); } catch (e) { /* refusé */ } };

const papier = (x, y, r, c) => `<g class="vol" style="--x:${c}px"><g transform="translate(${x} ${y}) rotate(${r})"><path d="M-22-14h44v28h-44z" fill="#e9dfc3"/><path d="M-22-14L0 4l22-18" fill="none" stroke="#8b7748" stroke-width="2"/><circle cy="4" r="5" fill="#a52f20"/></g></g>`;
const DESSINS = {
  // Au ras du sol : les pattes du cheval, la botte du cavalier, et la main du portier vers les lettres.
  lettres: () => `<svg viewBox="0 0 390 250" role="img" aria-label="Des lettres tombent aux pieds d’un cheval. Une main se tend pour les ramasser."><defs><radialGradient id="lu" cx=".6" cy=".7" r=".75"><stop stop-color="#96681f"/><stop offset=".55" stop-color="#33280f"/><stop offset="1" stop-color="#0d151b"/></radialGradient></defs><path d="M0 0h390v250H0z" fill="url(#lu)"/><path d="M0 168h390v82H0z" fill="#0d1318" opacity=".72"/>
    <g fill="none" stroke="#2c3538" stroke-width="2">${[178, 194, 214, 238].map((y, j) => `<path d="M0 ${y}h390"/>` + [...Array(9)].map((_, i) => `<path d="M${i * 48 + (j % 2) * 24} ${y}v${[16, 20, 24, 14][j]}"/>`).join('')).join('')}</g>
    <g fill="#07090b"><path d="M0 0h196q-4 30-34 36-70 12-162 4z"/>${[[22, 0], [58, 8], [122, 4], [156, -4]].map(([x, d]) => `<path d="M${x} 30h24l-3 48q4 8 1 16l-2 ${64 + d}q6 6 6 12l5 14h-25l1-16q2-8 0-${70 + d}-4-8-1-16z"/>`).join('')}<path d="M86 30h22l2 44q18 4 20 12v5H84z" stroke="#96681f" stroke-width="1.5"/></g>
    <g><path d="M390 96q-46 8-78 48l22 26q26-18 56-22z" fill="#4b4335"/><path d="M312 144l22 26-8 6-22-26z" fill="#a9a294"/><path d="M308 150q-18 6-30 20-6 8 0 9l12-7-14 15q-4 7 3 6l14-12-9 14q-1 7 6 4l13-14-3 11q2 5 7 0 10-14 18-22z" fill="#b98c68" stroke="#6b4a2c" stroke-width="1.5" stroke-linejoin="round"/></g>
    ${papier(214, 200, -12, 20)}${papier(252, 222, 18, 0)}${papier(180, 226, 8, 40)}</svg>`,
};

const reste = i => Math.max(0, Math.ceil(ATTENTE[i] - (Date.now() - debut) / 1000));
const boutonAide = e => { if (aide >= e.aides.length) return ''; const r = reste(aide), n = e.type === 'mot' && aide === e.aides.length - 1 ? 'La solution' : 'Un coup de pouce'; return `<button class="s" data-a="aide" ${r ? 'disabled' : ''}>${n}${r ? ` dans ${r} s` : ''}</button>`; };
const aides = e => `${aide ? `<div class="aide"><b>Coup de pouce</b>${p(e.aides.slice(0, aide))}</div>` : ''}`;
const chez = e => maison ? `<div class="photo"><img src="images/${e.photo}" alt="Le blason, vu de près"></div>` : '<button class="lien" data-a="maison">J’essaie depuis chez moi : montre-moi la photo</button>';

const VUES = {
  va: e => `<div class="photo"><img src="images/${e.image}" alt="${e.alt}"></div><h1>${e.titre}</h1><p class="txt">${e.texte}</p><div class="bas">${k(e.bouton, 'suite')}</div>`,
  cherche: e => `<h2>Range ton téléphone.</h2><div class="txt">${p(e.texte)}</div>${aides(e)}${chez(e)}<div class="bas">${boutonAide(e)}${k(e.bouton, 'suite')}</div>`,
  prouve: e => `<h2>${e.question}</h2><div class="choix">${e.choix.map(([d, t], i) => `<button data-a="choix:${i}">${d}<span>${t}</span></button>`).join('')}</div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}${chez(e)}`,
  reponse: e => `<div class="photo"><img src="images/${e.image}" alt="${e.alt}"></div><h1>${e.titre}</h1><div class="txt">${p(e.texte)}</div>${guetteur(e.guetteur)}<div class="bas">${k('Continuer', 'suite')}</div>`,
  raconte: e => `<div class="scene">${DESSINS[e.dessin]()}</div><div class="txt">${p(e.texte)}</div><div class="bas">${k(e.bouton, 'suite')}</div>`,
  mot: e => `<div class="papier">${p(e.lettre)}<p class="signe">${e.signe}</p></div>${trouve
    ? `<h2>${e.mot} !</h2><div class="txt">${p(e.bravo)}</div><div class="bas">${k('Continuer', 'suite')}</div>`
    : `<h2>${e.question}</h2><div class="cases${faux ? ' secoue' : ''}" role="status" aria-label="${saisie.map(i => e.cases[i]).join(' ') || 'Aucune lettre'}">${[...e.mot].map((_, i) => `<b>${e.cases[saisie[i]] || ''}</b>`).join('')}</div>${faux ? `<p class="faux">${faux}</p>` : ''}
      <div class="lettres">${[...e.cases].map((l, i) => `<button data-a="lettre:${i}" ${saisie.includes(i) ? 'disabled' : ''}>${l}</button>`).join('')}</div>${aides(e)}<div class="bas"><button class="s" data-a="efface" ${saisie.length ? '' : 'disabled'}>Effacer</button>${boutonAide(e)}</div>`}`,
  carnet: e => `<h1>${e.titre}</h1><div class="faits">${e.faits.map(([d, t]) => `<div><b>${d}</b>${t}</div>`).join('')}</div><h2>${e.question}</h2><p>${e.legende}</p><div class="ombres">${Object.entries(CANDIDATS).map(([c, n]) => `<button data-a="ombre" aria-pressed="false" aria-label="Une ombre"><img src="images/portraits/${c}.jpg" alt=""><span>${n}</span></button>`).join('')}</div>
    <details><summary>Défi en famille</summary><p>${e.famille}</p></details><details><summary>Défi pour les parents</summary><div><p>${e.parents[0]}</p><details><summary>Réponse</summary><p>${e.parents[1]}</p></details></div></details><div class="bas">${k('Lieu suivant', 'suite')}</div>`,
  fin: e => `<h1>${e.titre}</h1>${guetteur(e.guetteur)}<p class="petit">Fin de l’essai. Le deuxième lieu commence ici.</p><details><summary>Ce qui est vrai, ce qui est inventé</summary><div><h3>Vrai</h3><ul>${SOURCES.vrai.map(t => `<li>${t}</li>`).join('')}</ul><h3>Inventé pour le jeu</h3><ul>${SOURCES.invente.map(t => `<li>${t}</li>`).join('')}</ul></div></details><button class="s" data-a="recommence">Recommencer</button>`,
};
// Les cinq gestes affichés en haut : va, cherche, prouve, écoute, avance.
const GESTE = { va: 0, cherche: 1, prouve: 2, reponse: 2, raconte: 3, mot: 3, carnet: 4, fin: 5 }, NOMS = ['Va', 'Cherche', 'Prouve', 'Écoute', 'Avance', 'Gagné'];

function dessine(anime) {
  clearInterval(minuteur);
  if (E.ecran === 'accueil') app.innerHTML = `<div class="plein" style="background-image:url(images/nuit-porte.jpg)"></div><div class="film"><h1>Qui a rouvert la porte ?</h1><p class="txt">En 1576, quelqu’un a sauvé cette ville. Personne ne lui a jamais dit merci.</p>${k('Retrouve-le', 'ouvre')}</div>`;
  else if (E.ecran === 'film') {
    const f = OUVERTURE[E.pas];
    app.innerHTML = f ? `${f.image ? `<div class="plein" style="background-image:url(images/${f.image})"></div>` : ''}<div class="film${f.image ? '' : ' seul'}">${f.t.map(t => `<h1>${t}</h1>`).join('')}${k('Continuer', 'suite')}</div>`
      : `<div class="corps joue"><img class="heros" src="images/portraits/guetteur.jpg" alt="Le guetteur, sous sa capuche, une lanterne à la main"><h2>Je suis le guetteur.</h2><div class="txt"><p>En 1576, je gardais cette ville. Cette nuit-là, j’ai vu une ombre courir. Pas son visage.</p><p>Elle nous a tous sauvés. Je ne quitterai pas mon poste sans lui dire merci. Aide-moi à trouver son nom.</p></div><div class="bas">${k('Je t’aide', 'commence')}</div></div>`;
  } else {
    const e = LIEUX[E.lieu].etapes[E.pas], g = GESTE[e.type];
    app.innerHTML = `<div class="haut"><button data-a="retour" aria-label="Retour">‹</button>${[0, 1, 2, 3, 4].map(i => `<i class="${i <= g ? 'ok' : ''}"></i>`).join('')}<span>${NOMS[g]}</span></div>${e.type === 'fin' ? `<div class="plein" style="background-image:url(images/${e.image});opacity:.45"></div>` : ''}<div class="corps ${e.type}${anime ? ' joue' : ''}" style="position:relative;z-index:1${e.type === 'fin' ? ';justify-content:flex-end' : ''}">${VUES[e.type](e)}</div>`;
    if (e.aides && !trouve) minuteur = setInterval(() => { const b = app.querySelector('[data-a=aide]'); if (!b) return clearInterval(minuteur); const n = document.createElement('div'); n.innerHTML = boutonAide(e); if (n.firstChild.textContent !== b.textContent) b.replaceWith(n.firstChild); }, 1000);
  }
  if (anime) scrollTo(0, 0);
}
function aller(x) {
  Object.assign(E, x); aide = 0; faux = ''; saisie = []; trouve = 0; debut = Date.now(); garde();
  const e = E.ecran === 'film' ? OUVERTURE[E.pas] : E.ecran === 'jeu' ? LIEUX[E.lieu].etapes[E.pas] : 0;
  son(e?.son, e?.son === 'vent' ? .35 : .8); dessine(1);
}
const FAIT = {
  ouvre: () => aller({ ecran: 'film', pas: 0 }), commence: () => aller({ ecran: 'jeu', lieu: 0, pas: 0 }),
  suite: () => aller({ pas: E.pas + 1 }), retour: () => E.pas ? aller({ pas: E.pas - 1 }) : aller({ ecran: 'film', pas: OUVERTURE.length }),
  recommence: () => { maison = 0; aller(neuf()); }, maison: () => { maison = 1; dessine(); },
  aide: e => { if (!reste(aide)) { aide++; dessine(); } },
  choix: (e, i) => { if (+i === e.bon) { vibre(60); return aller({ pas: E.pas + 1 }); } faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); dessine(); },
  ombre: (e, v, b) => { b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', b.textContent); vibre(30); },
  efface: () => { saisie.pop(); faux = ''; dessine(); },
  lettre: (e, i) => {
    saisie.push(+i); faux = '';
    if (saisie.length === e.mot.length) { if (saisie.map(j => e.cases[j]).join('') === e.mot) { trouve = 1; vibre([60, 40, 120]); son('clef'); } else { saisie = []; faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); } }
    dessine(); if (trouve) scrollTo(0, document.body.scrollHeight);
  },
};
app.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const [a, v] = b.dataset.a.split(':'); FAIT[a](E.ecran === 'jeu' ? LIEUX[E.lieu].etapes[E.pas] : 0, v, b); });
debut = Date.now(); dessine(1);
