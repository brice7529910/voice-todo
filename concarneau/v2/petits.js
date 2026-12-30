// Niveau « Petit guetteur » (5-8 ans, avec un parent) et « missions du petit » ajoutées à l'enquête des grands.
// Une idée par écran, lue par le parent. On bouge, on mime, on touche. On peut toujours passer.
// Même histoire que les grands, avec trois personnages : aucun indice ne doit contredire lieux.js.
import { LIEUX } from './lieux.js';

export const OUVERTURE_PETITS = [
  { guetteur: 1, titre: 'Bonjour, petit guetteur !', t: ['Moi, je garde cette ville depuis très longtemps.', 'Tu veux bien m’aider ?'], bouton: 'Oui !' },
  { dessin: 'cavaliers', t: ['Un jour, des cavaliers méchants sont entrés dans la ville. Ils ont fermé la grande porte.'] },
  { dessin: 'rue', t: ['Plus personne n’avait le droit de sortir de sa maison.'], son: 'vent' },
  { dessin: 'delivre', t: ['Mais une nuit, quelqu’un a ouvert la porte. La ville était sauvée !'], son: 'porte' },
  { guetteur: 1, titre: 'Mais qui ?', t: ['Il faisait noir. Je n’ai vu qu’une ombre.', 'On cherche ce héros ensemble ?'], bouton: 'C’est parti !' },
];

const TROIS = { soldat: 'Le garde', servante: 'La servante', marchand: 'Le marchand' };
const choix = question => LIEUX.flatMap(l => l.etapes).find(e => e.type === 'prouve' && e.question === question);
const main = choix('Que tient-il dans sa main ?'), mange = choix('Qui se fait manger ?');
const HEURES = { jeu: 'heures', question: 'Fais l’horloge !', consigne: 'Tes bras sont les aiguilles. Fais comme sur l’image !', bravo: 'Tic, tac ! Quelle belle horloge !' };
const POISSONS = { jeu: 'attrape', question: 'Le crocodile a faim !', consigne: 'Attrape six poissons. Attention aux bottes !', bravo: 'Miam ! Le crocodile n’a plus faim.' };
const CLEFS = { jeu: 'clefs', question: 'Ouvre la porte !', consigne: 'Quelle clef entre dans ce trou ?', bravo: 'Clic, clac ! La porte s’ouvre.' };
const TOC = { jeu: 'frappe', question: 'Toc, toc, toc !', consigne: 'Tape cinq fois sur la porte, pour réveiller le guetteur.', bravo: 'Oh ! Qui est là ? Entre, petit guetteur !' };
const j = (o, plus) => ({ type: 'jouet', ...o, ...plus });
const pose = (question, consigne, bravo, plus) => j({ jeu: 'pose', secondes: 10, question, consigne, bravo }, plus);

export const PETITS = [
  { nom: 'La porte', etapes: [
    { type: 'va', image: '01-va.jpg', alt: 'La grande porte de la ville, au bout du pont', trajet: 'depart', titre: 'Trouve la grande porte', texte: 'Avance tout droit sur le pont. Donne la main !', bouton: 'On y est !' },
    j(TOC),
    j({ jeu: 'rencontre', qui: TROIS, question: 'Qui est le héros ?', consigne: 'C’est l’un de ces trois-là. Touche-les pour les voir.', dit: { soldat: 'Le garde. Il surveille les murs.', servante: 'La servante. Elle porte du pain.', marchand: 'Le marchand. Il a une grande maison.' }, bravo: 'Regarde-les bien. On va mener l’enquête !' }),
    { type: 'tampon', dit: ['Ton premier tampon ! Il y en a cinq à gagner.'] },
  ] },
  { nom: 'La tour', etapes: [
    { type: 'va', image: '02-va.jpg', alt: 'Une tour avec une horloge et un petit clocher', trajet: 'tour', titre: 'Trouve la tour avec l’horloge', texte: 'Reviens au début du pont, puis retourne-toi. Elle est à gauche !', bouton: 'Je la vois !' },
    j(HEURES),
    { type: 'indice', dessin: 'saut', texte: 'De ma tour, j’ai vu l’ombre courir. Le garde courait derrière elle. Alors, le héros, ce n’est pas le garde !', trois: TROIS, non: ['soldat'] },
    { type: 'tampon', dit: ['Un garde de moins ! Il reste la servante et le marchand.'], note: 'Dans le jeu, la partie gratuite s’arrêtera ici.' },
  ] },
  { nom: 'La statue', etapes: [
    { type: 'va', image: '04-panneau.jpg', cadre: 8, alt: 'Un panneau : La chapelle de l’hôpital', trajet: 'statue', titre: 'Trouve ce panneau', texte: 'Passe les deux portes. Puis va tout droit, 130 mètres. Il est à gauche.', bouton: 'On y est !' },
    { type: 'cache', image: '04-niche.jpg', alt: 'Un petit bonhomme en pierre, dans un creux du mur', titre: 'Qui se cache dans le mur ?', texte: 'Cherche une grande porte. Lève la tête et regarde à droite.', bouton: 'Je l’ai trouvé !' },
    { type: 'prouve', question: 'Que tient-il ?', choix: main.choix, bon: main.bon, faux: 'Regarde encore sa main !', photo: '04-statue.jpg', entier: 1, legende: 'Le petit bonhomme en pierre' },
    pose('Fais la statue !', 'Ne bouge plus. Et surtout, ne ris pas !', 'Bravo ! On dirait de la pierre.', { image: '04-statue.jpg' }),
    { type: 'indice', portrait: 'servante', texte: 'Ici, on soignait les malades. Cette nuit-là, la servante leur apportait du pain. Alors, ce n’est pas elle !', trois: TROIS, non: ['soldat', 'servante'] },
    { type: 'tampon', dit: ['Il ne reste plus que le marchand… Vérifions !'] },
  ] },
  { nom: 'La fontaine', etapes: [
    { type: 'va', image: '05-va.jpg', cadre: 48, alt: 'Une fontaine en métal, avec un crocodile', trajet: 'fontaine', titre: 'Trouve le crocodile', texte: 'Continue tout droit, jusqu’à la place. Il est tout en haut !', bouton: 'Je le vois !' },
    { type: 'prouve', question: 'Que mange-t-il ?', choix: mange.choix, bon: mange.bon, faux: 'Non ! Regarde dans sa gueule.', photo: '05-loupe.jpg', entier: 1, legende: 'La fontaine, vue de près' },
    j(POISSONS),
    { type: 'indice', dessin: 'chambre', texte: 'Le chef des cavaliers dormait chez le marchand, avec les clefs de la porte. Chut… Quelqu’un les a prises !', trois: TROIS, non: ['soldat', 'servante'] },
    j({ jeu: 'soleil', fois: 4, question: 'Chut, il dort !', consigne: 'Vert : avance sans bruit. Rouge : ne bouge plus !', bravo: 'Personne ne t’a entendu !' }),
    { type: 'tampon', dit: ['Plus qu’un tampon ! Je crois que je sais qui c’est. Et toi ?'] },
  ] },
  { nom: 'Le héros', etapes: [
    { type: 'va', image: '10-va.jpg', alt: 'La grande porte, au bout du pont', trajet: 'porte', titre: 'Retourne à la grande porte', texte: 'Reprends la grande rue jusqu’au bout. Passe les deux portes, puis retourne-toi. Donne la main !', bouton: 'On y est !' },
    j(CLEFS),
    { type: 'prouve', question: 'Alors, qui est le héros ?', choix: Object.entries(TROIS).map(([c, n]) => [`<img src="images/portraits/${c}.jpg" alt="">`, n]), bon: 2, faux: 'Non ! Le garde courait derrière l’ombre. La servante portait du pain. Qui reste-t-il ?' },
    { type: 'indice', portrait: 'marchand', son: 'porte', texte: 'Oui, c’est moi ! Je m’appelle Charles Le Bris. J’ai pris les clefs, et j’ai ouvert la porte.', bouton: 'On lui dit merci !' },
    j({ jeu: 'pose', secondes: 5, question: 'Dis-lui merci !', consigne: 'Tous ensemble : « Merci, Charles Le Bris ! »', pret: 'Un, deux, trois !', bravo: 'Il attendait ça depuis longtemps !' }, { image: 'portraits/marchand.jpg' }),
    { type: 'tampon', dit: ['Cinq tampons ! Tu es un vrai petit guetteur.'], bouton: 'Mon diplôme' },
    { type: 'fin', petit: 1, image: '10-va.jpg', titre: 'Bravo, petit guetteur !', guetteur: ['Grâce à toi, on connaît enfin son nom. Merci !'] },
  ] },
];

// Avec un grand et un petit : l'enquête complète, et une mission pour le petit au milieu de chaque lieu.
const MISSIONS = [
  TOC, HEURES,
  pose('Porte la maison !', 'Lève les bras, comme les grosses poutres. Tiens bon !', 'Quelle force ! La maison tient debout.', { image: '03-poutres.jpg' }),
  pose('Fais la statue !', 'Ne bouge plus. Et surtout, ne ris pas !', 'Bravo ! On dirait de la pierre.', { image: '04-statue.jpg' }),
  POISSONS,
  pose('Monte la garde !', 'Tiens-toi tout droit. Le premier qui rit a perdu !', 'Tu ferais un très bon garde.', { image: 'portraits/soldat.jpg' }),
  pose('Grimpe à l’échelle !', 'Fais semblant, sur place. Plus vite, on arrive !', 'Ouf ! Mais l’échelle était trop courte.', { image: 'scenes/echelle.jpg' }),
  pose('Fais le vent !', 'Reste près d’un grand. Souffle très fort sur les bateaux !', 'Les bateaux ennemis n’avancent plus !', { image: 'scenes/large.jpg' }),
  pose('Fais ronfler le chef !', 'Fais semblant de dormir, et ronfle très fort !', 'Tout le monde l’a cru !', { image: 'scenes/chambre.jpg' }),
  CLEFS,
];
export const DUO = LIEUX.map((l, i) => { const n = l.etapes.findIndex(e => e.type === 'reponse' || e.type === 'mot') + 1, m = j(MISSIONS[i], { duo: 1 }); return { ...l, etapes: [...l.etapes.slice(0, n), m, ...l.etapes.slice(n)] }; });

// Les cinq tampons.
const TAMPONS = ['<path d="M28 78V46q0-24 22-24t22 24v32zM50 24v54M28 52h44"/>', '<circle cx="50" cy="50" r="27"/><path d="M50 32v18l13 9"/>', '<path d="M34 80V32M26 40h16"/><circle cx="60" cy="34" r="9"/><path d="M48 80q0-32 12-32t12 32z"/>', '<path d="M20 50q24-26 46 0l14-13v26L66 50q-22 26-46 0z"/><circle cx="34" cy="46" r="2"/>', '<circle cx="50" cy="32" r="13"/><path d="M50 45v36M50 80h13M50 68h9"/>'];
export const tampons = (n, neuf) => `<div class="tampons" role="img" aria-label="${n} tampon${n > 1 ? 's' : ''} sur 5">${TAMPONS.map((d, i) => `<i class="${i < n ? 'ok' : ''}${neuf && i === n - 1 ? ' neuf' : ''}"><svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="50" r="45"/>${i < n ? d : ''}</g></svg></i>`).join('')}</div>`;
export const trois = (l, non = []) => `<div class="trois">${Object.entries(l).map(([c, n]) => `<div class="${non.includes(c) ? 'non' : ''}"><img src="images/portraits/${c}.jpg" alt=""><span>${n}</span></div>`).join('')}</div>`;

// Les petits jeux. Chacun reçoit sa zone, son texte et de quoi vibrer, sonner, parler et finir.
const attend = ms => new Promise(r => setTimeout(r, ms));
const cadran = (h, m) => `<svg viewBox="0 0 200 200" role="img" aria-label="Une horloge"><circle cx="100" cy="100" r="92" fill="#f4f2ea" stroke="#f2b90f" stroke-width="9"/>${[...Array(12)].map((_, i) => `<path d="M100 18v${i % 3 ? 9 : 17}" stroke="#0b1116" stroke-width="5" stroke-linecap="round" transform="rotate(${i * 30} 100 100)"/>`).join('')}<g stroke="#a8321f" stroke-width="13" stroke-linecap="round"><path d="M100 100V46" transform="rotate(${h} 100 100)"/><path d="M100 100V46" transform="rotate(${m} 100 100)"/></g><circle cx="100" cy="100" r="19" fill="#e7b58d" stroke="#0b1116" stroke-width="3"/><path d="M93 98v1M107 98v1M93 106q7 6 14 0" stroke="#0b1116" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`;
const poisson = '<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M8 35Q34 4 66 33L92 14v42L66 37Q34 66 8 35z" fill="#f2b90f"/><circle cx="26" cy="30" r="4.5" fill="#0b1116"/><path d="M42 24q8 11 0 22" fill="none" stroke="#a87a00" stroke-width="4"/></svg>';
const botte = '<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M30 6h26v34q26 2 28 18v6H30z" fill="#a8582f"/><path d="M28 6h30v9H28zM30 58h54v7H30z" fill="#6b3418"/></svg>';
const FORMES = [['<circle cx="50" cy="50" r="21"/>'], ['<path d="M50 26l26 46H24z"/>'], ['<path d="M29 29h42v42H29z"/>'], ['<path d="M50 74L25 48q-6-18 12-21 10 0 13 10 3-10 13-10 18 3 12 21z"/>']].map(x => x[0]);
const melange = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

export const JOUETS = {
  frappe(Z, e, { vibre, son, fini, dire }) {
    let n = 0;
    Z.innerHTML = `<button class="toc" aria-label="La porte"><img src="images/nuit-porte.jpg" alt=""><b></b></button>`;
    const B = Z.firstChild, C = Z.querySelector('b');
    B.onclick = () => { if (n >= 5) return; n++; C.textContent = n; vibre(70); son('toc', 1); B.classList.remove('coup'); void B.offsetWidth; B.classList.add('coup'); if (n === 5) { son('porte'); fini(); } else dire(['Toc !', 'Toc, toc !', 'Plus fort !', 'Encore une fois !'][n - 1]); };
  },
  rencontre(Z, e, { vibre, fini, dire }) {
    const vus = new Set();
    Z.innerHTML = `<div class="ombres">${Object.entries(e.qui).map(([c, n]) => `<button data-c="${c}" aria-pressed="false" aria-label="Une ombre"><img src="images/portraits/${c}.jpg" alt=""><span>${n}</span></button>`).join('')}</div>`;
    Z.onclick = ev => { const b = ev.target.closest('[data-c]'); if (!b) return; vus.add(b.dataset.c); b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', e.qui[b.dataset.c]); vibre(30); if (vus.size === 3) { fini(e.dit[b.dataset.c] + ' ' + e.bravo); Z.onclick = null; } else dire(e.dit[b.dataset.c]); };
  },
  heures(Z, e, { vibre, son, fini, dire }) {
    const L = [[0, 180], [270, 90], [315, 45]]; let n = 0;
    const montre = () => { Z.innerHTML = `<div class="grand">${cadran(...L[n])}</div><button class="s">C’est fait !</button>`; Z.querySelector('.s').onclick = () => { vibre(50); son('clochette', .6); if (++n === L.length) { Z.querySelector('.s').remove(); return fini(); } montre(); dire(['', 'Et maintenant ?', 'Une dernière !'][n]); }; };
    montre();
  },
  pose(Z, e, { vibre, son, fini }) {
    Z.innerHTML = `${e.image ? `<img class="modele" src="images/${e.image}" alt="">` : ''}<button class="k">${e.pret || 'Prêt ? Partez !'}</button>`;
    Z.querySelector('.k').onclick = async () => {
      Z.innerHTML = `<div class="rond" style="--s:${e.secondes}s"><b></b></div>`; const b = Z.querySelector('b'); son('clochette', .6);
      for (let i = e.secondes; i > 0; i--) { b.textContent = i; vibre(20); await attend(1000); if (!Z.isConnected) return; }
      b.textContent = '★'; vibre([60, 40, 120]); son('cloche', .6); fini();
    };
  },
  soleil(Z, e, { vibre, son, fini }) {
    Z.innerHTML = '<div class="feu-s"><b>Prêt ?</b></div><button class="k">On joue !</button>';
    Z.querySelector('.k').onclick = async ev => {
      ev.target.remove(); const F = Z.firstChild, dis = (c, t) => { F.className = 'feu-s ' + c; F.firstChild.textContent = t; };
      for (let i = 0; i < e.fois; i++) {
        dis('va-s', 'Avance !'); vibre(30); son('pas', .7); await attend(2500 + Math.random() * 2500); if (!Z.isConnected) return;
        dis('stop-s', 'Stop !'); vibre([150, 60, 150]); son('erreur', .7); await attend(3000); if (!Z.isConnected) return;
      }
      dis('va-s', 'Gagné !'); son('cloche', .6); fini();
    };
  },
  attrape(Z, e, { vibre, son, fini, dire }) {
    let n = 0;
    Z.innerHTML = `<div class="etang">${[0, 1, 2, 3, 4, 5].map(i => `<button data-p="${i < 4 ? 1 : 0}" aria-label="${i < 4 ? 'Un poisson' : 'Une botte'}">${i < 4 ? poisson : botte}</button>`).join('')}</div><div class="alertes" aria-hidden="true">${'<i></i>'.repeat(6)}</div>`;
    const P = Z.firstChild, B = [...P.children], bouge = b => { b.style.left = 2 + Math.random() * 72 + '%'; b.style.top = 2 + Math.random() * 78 + '%'; };
    B.forEach(bouge); const t = setInterval(() => { if (!Z.isConnected || n >= 6) return clearInterval(t); bouge(B[Math.floor(Math.random() * 6)]); }, 500);
    P.onpointerdown = ev => attrape(ev.target.closest('button')); P.onclick = ev => { if (!ev.detail) attrape(ev.target.closest('button')); };
    const attrape = b => {
      if (!b || n >= 6 || b.classList.contains('pris')) return;
      if (b.dataset.p === '0') { vibre([40, 60, 40]); son('erreur', .4); bouge(b); return dire('Beurk ! Une vieille botte.'); }
      Z.querySelectorAll('.alertes i')[n].classList.add('ok'); n++; vibre(40); son('clef', .5); b.classList.add('pris');
      if (n === 6) { P.classList.add('fini'); return fini(); } dire(n === 5 ? 'Encore un !' : 'Miam !'); setTimeout(() => { bouge(b); b.classList.remove('pris'); }, 450);
    };
  },
  clefs(Z, e, { vibre, son, fini, dire }) {
    const L = melange([0, 1, 2, 3]).slice(0, 3); let n = 0;
    const montre = () => {
      const l = melange([L[n], ...melange([0, 1, 2, 3].filter(i => i !== L[n])).slice(0, 2)]);
      Z.innerHTML = `<div class="trou"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 4h84v92H8z" fill="#6b4524"/><path d="M20 14h60v72H20z" fill="#c9962e"/><g fill="#0b1116">${FORMES[L[n]]}</g></svg></div><div class="choix">${l.map(i => `<button data-f="${i}" aria-label="Clef ${['ronde', 'triangle', 'carrée', 'cœur'][i]}"><svg viewBox="0 0 100 160" aria-hidden="true"><path d="M45 70h10v82H45zM55 122h18v9H55zM55 140h13v9H55z" fill="#f2b90f"/><g fill="#f2b90f" stroke="#f2b90f" stroke-width="7" stroke-linejoin="round">${FORMES[i]}</g></svg></button>`).join('')}</div><div class="alertes" aria-hidden="true">${[0, 1, 2].map(i => `<i class="${i < n ? 'ok' : ''}"></i>`).join('')}</div>`;
    };
    montre();
    Z.onclick = ev => { const b = ev.target.closest('[data-f]'); if (!b || b.disabled || n >= 3) return; if (+b.dataset.f !== L[n]) { vibre([40, 60, 40]); son('erreur', .4); b.disabled = true; return dire('Elle n’entre pas. Essaie une autre clef !'); } n++; vibre([60, 40, 120]); son(n === 3 ? 'porte' : 'clef'); if (n === 3) { Z.querySelectorAll('.alertes i')[2].classList.add('ok'); Z.querySelectorAll('.choix button').forEach(x => x.disabled = true); return fini(); } montre(); dire('Clic ! Et celle-ci ?'); };
  },
};
