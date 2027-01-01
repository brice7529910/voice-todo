import { HISTOIRE, OUVERTURE as OUVERTURE_GRANDS, LIEUX as GRANDS, CANDIDATS, SOURCES } from './lieux.js';
import { carte } from './carte.js';
import { PETITS, DUO, OUVERTURE_PETITS, JOUETS, tampons, trois } from './petits.js';
import { serrure } from './serrure.js';
import { lanterne, scene as ville } from './lanterne.js';
import { garde as veille } from './garde.js';
import { noeuds } from './noeuds.js';
import { loupe } from './loupe.js';
import { bateau } from './bateau.js';
import { lettres } from './lettres.js';
import { cloches } from './cloches.js';
import { interroge } from './face.js';
import { maison as facade } from './voisins.js';

// Le logo de la marque, version arrondie (source : site-kertizi/marque/). Goutte et points en corail, le reste prend la couleur du texte.
const logo = `<div class="logo"><svg viewBox="0 0 346 92" role="img" aria-label="Kertizi"><g transform="translate(-4 -4)"><g transform="translate(50 50) scale(0.137) translate(-400 -317)"><path d="M482.4 60.3A282 282 0 0 1 482.4 599.7M317.6 599.7A282 282 0 0 1 317.6 60.3" fill="none" stroke="currentColor" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="M380.0 206.6Q400 172 420.0 206.6L512.0 365.4Q532 400 492.0 400.0L308.0 400.0Q268 400 288.0 365.4Z" fill="none" stroke="currentColor" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/><path d="M369.5 477.8Q362 466 376.0 466.0L424.0 466.0Q438 466 430.5 477.8L407.5 514.2Q400 526 392.5 514.2Z" fill="currentColor" stroke="currentColor" stroke-width="16" stroke-linejoin="round"/><path transform="translate(400 -4) scale(1.04)" d="M-6 5Q0 -3 6 5C16 20 33 46 33 66A33 33 0 0 1 -33 66C-33 46 -16 20 -6 5Z" fill="#ff6b4a"/><circle cx="286" cy="214" r="26" fill="currentColor"/><circle cx="514" cy="214" r="26" fill="currentColor"/><circle cx="286" cy="476" r="26" fill="currentColor"/><circle cx="514" cy="476" r="26" fill="currentColor"/><circle cx="400" cy="612" r="26" fill="currentColor"/></g></g><g transform="translate(118 17)"><g transform="translate(0 0)"><path d="M0 0V60M25 24L1 45M10 37L27 60" fill="none" stroke="currentColor" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(39 0)"><path d="M1 42H36A18 18 0 1 0 30.500 55" fill="none" stroke="currentColor" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(87 0)"><path d="M0 24V60M0 42A17 17 0 0 1 18 24" fill="none" stroke="currentColor" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(115 0)"><path d="M9 8V47A13 13 0 0 0 22 60H24M0 24H23" fill="none" stroke="currentColor" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(153 0)"><path d="M0 24V60" fill="none" stroke="currentColor" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="7" r="6.5" fill="#ff6b4a"/></g><g transform="translate(167 0)"><path d="M0 24H27L0 60H28" fill="none" stroke="currentColor" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(209 0)"><path d="M0 24V60" fill="none" stroke="currentColor" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="7" r="6.5" fill="#ff6b4a"/></g></g></svg></div>`;
const app = document.getElementById('app'), CLE = 'kertizi-concarneau-v2';
const neuf = () => ({ ecran: 'accueil', lieu: 0, pas: 0, trouvailles: [], temps: [] });
let E = neuf(), aide = 0, faux = '', saisie = [], trouve = 0, debut = 0, minuteur, joues = {}, maison = 0, plan = 0, jeu = null, vus = 0, face = {}, clous = [], coches = [], pile = 1, essais = 0;
try { E = { ...neuf(), ...JSON.parse(localStorage.getItem(CLE)) }; } catch (e) { /* pas de sauvegarde */ }
// Trois façons de jouer : petit (5-8 ans), rien (l'enquête), duo (l'enquête et une mission pour le petit dans chaque lieu).
let LIEUX, OUVERTURE;
const regle = n => { LIEUX = n === 'petit' ? PETITS : n === 'duo' ? DUO : GRANDS; OUVERTURE = n === 'petit' ? OUVERTURE_PETITS : OUVERTURE_GRANDS; };
regle(E.niveau);
if (E.ecran === 'jeu') { const l = LIEUX[E.lieu]; if (l) E.pas = Math.min(E.pas, l.etapes.length - 1); else E = neuf(); } else E = neuf();
// À l'ouverture, on repart toujours de la première page : elle propose de reprendre une partie commencée.
let prets = 0, total = 0, pause = E.ecran === 'jeu', sur = 0, souci = 0;
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(E)); } catch (e) { /* navigation privée */ } };

// La fiche de panne : ce qu'il faut savoir pour aider un joueur bloqué sans voir son téléphone. Rien ne part tout seul : c'est lui qui la copie et l'envoie.
const VERSION = 'essai', PANNE = 'kertizi-panne';
const note = m => { try { localStorage.setItem(PANNE, `${new Date().toLocaleString('fr-FR')} ${String(m).slice(0, 160)}`); } catch (e) { /* navigation privée */ } };
addEventListener('error', e => note(e.message)); addEventListener('unhandledrejection', e => note(e.reason));
const fiche = () => {
  let panne = ''; try { panne = localStorage.getItem(PANNE); } catch (e) { panne = 'mémoire du téléphone bloquée'; }
  const l = LIEUX[E.lieu], ici = E.ecran === 'jeu' && l;
  return [`Jeu : Concarneau, version ${VERSION}`, `Niveau : ${{ petit: 'Petit guetteur', duo: 'Un grand et un petit', '': 'Enquêteur' }[E.niveau] ?? 'pas encore choisi'}`,
    `Bloqué à : ${ici ? `lieu ${E.lieu + 1} sur ${LIEUX.length}, écran ${E.pas + 1} (${l.etapes[E.pas].type})` : 'avant le premier lieu'}`,
    `Chargement : ${prets} sur ${total || '?'}`, `Erreur : ${panne || 'aucune'}`, `Écran : ${innerWidth} x ${innerHeight}`, `Téléphone : ${navigator.userAgent}`].join('\n');
};

// Attente avant chaque coup de pouce, en secondes : le premier après trente secondes, la solution après deux minutes.
// Personne ne doit rester coincé : après PASSE secondes, chaque jeu peut se passer. Après trois erreurs, les cases à cocher donnent la réponse.
const ATTENTE = [30, 75, 120];
const PASSE = 150, JEUX = ['mot', 'coche', 'pile', 'lanterne', 'voisins', 'garde', 'lettres', 'noeuds', 'loupe', 'bateau', 'cloches', 'serrure', 'face', 'tri'];
const p = l => l.map(t => `<p>${t}</p>`).join(''), k = (t, a, off = '') => `<button class="k" data-a="${a}" ${off}>${t}</button>`;
const guetteur = l => `<div class="g"><img src="images/portraits/guetteur.jpg" alt="Le guetteur"><div>${p(l)}</div></div>`;
const son = (n, v = .8) => { Object.values(joues).forEach(a => a.pause()); if (!n) return; const a = joues[n] ??= new Audio(`sons/${n}.mp3`); a.volume = v; a.currentTime = 0; a.play().catch(() => {}); };
const vibre = m => { try { navigator.vibrate?.(m); } catch (e) { /* refusé */ } };

// Scènes peintes : images/scenes/<nom>.jpg.
const SCENES = {
  ile: 'La ville au soir : de longs murs de pierre et une grosse tour, entourés d’eau',
  cavaliers: 'Sous la neige, trois cavaliers aux plumes rouges galopent sur le pont, vers la porte',
  rue: 'La grande rue vide, la nuit. Les portes sont clouées, un garde veille dans l’ombre',
  foule: 'La nuit, des centaines de torches sur le quai, de l’autre côté de l’eau',
  delivre: 'La porte est ouverte. Une foule avance sur le pont avec des torches, vers une ombre',
  lettres: 'Trois lettres tombées aux pieds d’un cheval, devant la porte. Une main les ramasse',
  clefs: 'Une main gantée serre un trousseau de clefs',
  garde: 'En haut du rempart, la nuit, un garde dort debout, appuyé sur sa pique',
  echelle: 'La nuit, trois hommes au pied du mur, avec une échelle trop courte',
  large: 'La nuit, un bateau à voiles lutte contre le vent, loin de la ville',
  chambre: 'Le chef dort sur un lit, les clefs attachées au bras. La porte est entrouverte',
  saut: 'Un soldat saute des marches, derrière une ombre qui court vers la porte',
};
const peint = n => `<div class="scene"><img src="images/scenes/${n}.jpg" alt="${SCENES[n]}"></div>`;
const DESSINS = {
  pile: n => `<svg viewBox="0 0 200 300" role="img" aria-label="${n} personne${n > 1 ? 's' : ''} l’une sur l’autre">${Array.from({ length: n }, (_, i) => { const y = 292 - i * 28, x = 100 + (i % 2 ? 2 : -2) * (i > 0), c = ['#c0563f', '#4f7fa0', '#7a9a55', '#c08a2f'][i % 4]; return `<g><path d="M${x - 5} ${y}v-9M${x + 5} ${y}v-9" stroke="#2c3b44" stroke-width="5"/><path d="M${x - 9} ${y - 8}q0-11 9-11t9 11z" fill="${c}"/><path d="M${x - 8} ${y - 14}l-9 ${i % 2 ? -5 : 5}M${x + 8} ${y - 14}l9 ${i % 2 ? 5 : -5}" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y - 23}" r="5.4" fill="#d9a77c"/></g>`; }).join('')}<path d="M40 295h120" stroke="#56636a" stroke-width="4" stroke-linecap="round"/></svg>`,
};

const reste = i => Math.max(0, Math.ceil(ATTENTE[i] - (Date.now() - debut) / 1000));
const boutonAide = e => { if (aide >= e.aides.length) return ''; const r = reste(aide), n = e.type === 'mot' && aide === e.aides.length - 1 ? 'La solution' : 'Un coup de pouce'; return `<button class="s" data-a="aide" ${r ? 'disabled' : ''}>${n}${r ? ` dans ${r} s` : ''}</button>`; };
// Cases à cocher : dire combien sont bonnes, puis donner un indice sur une de celles qui manquent.
const corrige = e => {
  if (!e.indices) return e.faux;
  const ok = coches.filter(i => e.bon.includes(i)).length, trop = coches.length - ok, i = e.bon.find(j => !coches.includes(j));
  return `${ok} sur ${e.bon.length}.${trop ? ` ${trop > 1 ? `${trop} sont` : 'Un'} en trop.` : ''}${i == null ? '' : ` Il manque celui qui a ${e.indices[i]}.`}`;
};
const aides = e => `${aide ? `<div class="aide"><b>Coup de pouce</b>${p(e.aides.slice(0, aide))}</div>` : ''}`;
const chez = e => maison ? `<div class="photo${e.entier ? ' entier' : ''}"><img src="images/${e.photo}" alt="${e.legende}"></div>` : '<button class="lien" data-a="maison">Je ne le vois pas : montre-moi la photo</button>';

const TROUVAILLES = GRANDS.flatMap(l => l.etapes).filter(e => e.type === 'chemin' && e.choix).length;
const duree = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`, minutes = (a, b) => Math.max(1, Math.round((b - a) / 60000));

// Où regarder dans la photo quand elle est rognée : e.cadre, en pourcentage de la hauteur.
const cadre = e => e.cadre == null ? '' : ` data-c style="--c:${e.cadre}%"`;
const VUES = {
  va: e => `<div class="photo${plan ? ' plan' : ''}">${plan ? carte(e.trajet) : `<img src="images/${e.image}" alt="${e.alt}"${cadre(e)}>`}<button class="voir" data-a="plan">${plan ? 'Voir la photo' : 'Voir le chemin'}</button></div>${e.but ? `<p class="but"><b>Ce qu’on cherche ici</b>${e.but}</p>` : ''}<h1>${e.titre}</h1><p class="txt">${e.texte}</p><div class="bas">${k(e.bouton, 'suite')}</div>`,
  cherche: e => `<h2>Range ton téléphone.</h2><div class="txt">${p(e.texte)}</div>${aides(e)}${chez(e)}<div class="bas">${boutonAide(e)}${k(e.bouton, 'suite')}</div>`,
  // Niveau des petits
  cache: e => `<h1>${e.titre}</h1><p class="txt">${e.texte}</p>${maison ? `<div class="photo"><img src="images/${e.image}" alt="${e.alt}"></div>` : '<button class="s" data-a="maison">Un indice en photo</button>'}<div class="bas">${k(e.bouton, 'suite')}</div>`,
  jouet: e => `${e.duo ? '<p class="mission">Mission du petit</p>' : ''}<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="jouet"></div><div class="bas"><button class="lien" data-a="suite">On passe</button></div>`,
  indice: e => `${e.dessin ? peint(e.dessin) : `<div class="visage"><img src="images/portraits/${e.portrait}.jpg" alt=""></div>`}<p class="txt">${e.texte}</p>${e.trois ? trois(e.trois, e.non) : ''}<div class="bas">${k(e.bouton || 'Continuer', 'suite')}</div>`,
  tampon: e => `<h1>Bravo !</h1>${tampons(E.lieu + 1, 1)}${guetteur(e.dit)}${e.note ? `<p class="petit">${e.note}</p>` : ''}<div class="bas">${k(e.bouton || 'On continue', 'suite')}</div>`,
  prouve: e => `<h2>${e.question}</h2><div class="choix${e.choix.length === 3 ? ' large' : ''}">${e.choix.map(([d, t], i) => `<button data-a="choix:${i}">${d}<span>${t}</span></button>`).join('')}</div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}${e.photo ? chez(e) : ''}`,
  pile: e => `<h2>${e.question}</h2><p>${e.consigne}</p><div class="empile"><button data-a="pile:-1" aria-label="Une de moins" ${pile < 2 ? 'disabled' : ''}>−</button><div>${DESSINS.pile(pile)}<b>${pile}</b></div><button data-a="pile:1" aria-label="Une de plus" ${pile > 9 ? 'disabled' : ''}>+</button></div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}<div class="bas">${k('Valider', 'mesure')}</div>`,
  coche: e => { const reponse3 = essais > 2 ? '<button class="s" data-a="donne">Montre-moi la réponse</button>' : ''; return `<h2>${e.question}</h2><p>${e.consigne}</p><div class="choix${e.trois ? '' : ' betes'}">${e.choix.map(([d, t], i) => `<button data-a="coche:${i}" aria-pressed="${coches.includes(i)}">${d}<span>${t}</span></button>`).join('')}</div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}${e.photo ? chez(e) : ''}<div class="bas">${reponse3}${k('Valider', 'valide', coches.length ? '' : 'disabled')}</div>`; },
  reponse: e => `<div class="photo${e.entier ? ' entier' : ''}"><img src="images/${e.image}" alt="${e.alt}"${cadre(e)}></div><h1>${e.titre}</h1><div class="txt">${p(e.texte)}</div>${e.guetteur ? guetteur(e.guetteur) : ''}<div class="bas">${k('Continuer', 'suite')}</div>`,
  raconte: e => `${peint(e.dessin)}<div class="txt">${p(e.texte)}</div><div class="bas">${k(e.bouton, 'suite')}</div>`,
  mot: e => `${e.lettre ? `<div class="papier">${p(e.lettre)}<p class="signe">${e.signe}</p></div>` : trouve ? `<div class="photo${e.entier ? ' entier' : ''}"><img src="images/${e.photo}" alt="${e.legende}"></div>` : ''}${trouve
    ? `<h2>${e.titre || e.mot + ' !'}</h2><div class="txt">${p(e.bravo)}</div>${e.guetteur ? guetteur(e.guetteur) : ''}<div class="bas">${k('Continuer', 'suite')}</div>`
    : `<h2>${e.question}</h2><div class="cases${faux ? ' secoue' : ''}" role="status" aria-label="${saisie.map(i => e.cases[i]).join(' ') || 'Aucune lettre'}">${[...e.mot].map((_, i) => `<b>${e.cases[saisie[i]] || ''}</b>`).join('')}</div>${faux ? `<p class="faux">${faux}</p>` : ''}
      <div class="touches">${[...e.cases].map((l, i) => `<button data-a="lettre:${i}" ${saisie.includes(i) ? 'disabled' : ''}>${l}</button>`).join('')}</div>${aides(e)}${e.photo ? chez(e) : ''}<div class="bas"><button class="s" data-a="efface" ${saisie.length ? '' : 'disabled'}>Effacer</button>${boutonAide(e)}</div>`}`,
  lanterne: e => `<h2>${e.question}</h2><p id="dit" role="status">${trouve ? e.dit.at(-1) : vus ? e.dit[vus - 1] : e.consigne}</p><div id="lant"></div>${aides(e)}<div class="bas">${trouve ? k('Continuer', 'suite') : boutonAide(e)}</div>`,
  face: () => '<div id="face"></div>',
  voisins: e => {
    const m = i => `<button data-a="cloue:${i}" ${e.maisons[i] || trouve ? 'disabled' : ''} aria-pressed="${clous.includes(i)}" aria-label="${e.maisons[i] || `Porte ${i % 4 + 1}, côté du ${i < 4 ? 'haut' : 'bas'}`}">${facade(i, e.maisons[i], e.maisons[i] || clous.includes(i), trouve && i === e.bon)}<span>${e.maisons[i] || ''}</span></button>`;
    return `<h2>${trouve ? e.titre : e.question}</h2>${trouve ? '' : `<p>${e.consigne}</p>`}<div class="rue"><div>${[0, 1, 2, 3].map(m).join('')}</div><i></i><div>${[4, 5, 6, 7].map(m).join('')}</div></div>${trouve ? `<div class="txt">${p(e.bravo)}</div>${guetteur(e.guetteur)}<div class="bas">${k('Continuer', 'suite')}</div>`
      : `${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}<div class="faits">${e.dit.map(([q, t]) => `<div><b>${q}</b>« ${t} »</div>`).join('')}</div>${aides(e)}<div class="bas">${boutonAide(e)}</div>`}`;
  },
  garde: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="garde"></div><div class="bas">${boutonAide(e)}</div>`,
  lettres: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="lettres"></div><div class="bas">${boutonAide(e)}</div>`,
  noeuds: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="noeuds"></div><div class="bas">${boutonAide(e)}</div>`,
  loupe: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="loupe"></div><div class="bas">${boutonAide(e)}</div>`,
  bateau: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="bateau"></div><div class="bas">${boutonAide(e)}</div>`,
  cloches: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="cloches"></div><div class="bas">${boutonAide(e)}</div>`,
  // Fin de lieu, sur un seul écran : ce qu'on sait, qui reste, et où l'on va. Le reste est rangé dans le carnet.
  carnet: e => `<h1>${e.titre}</h1>${e.ombres ? `<div class="ombres">${Object.entries(CANDIDATS).map(([c, n]) => `<button data-a="ombre" ${e.ecartes?.includes(c) ? 'class="ecarte"' : ''} aria-pressed="${!!e.garde}" aria-label="${e.garde ? n : 'Une ombre'}"><img src="images/portraits/${c}.jpg" alt=""><span>${n}</span></button>`).join('')}</div>` : ''}${e.faits.length ? `<div class="faits">${e.faits.map(([d, t]) => `<div><b>${d}</b>${t}</div>`).join('')}</div>` : ''}${guetteur(e.guetteur)}${e.note ? `<p class="petit">${e.note}</p>` : ''}<div class="bas">${k(e.bouton, 'suite')}</div><details><summary>Carnet et défis</summary><div>${e.famille ? `<h3>Défi en famille</h3><p>${e.famille}</p>` : ''}<h3>Défi pour les parents</h3><p>${e.parents[0]}</p><details><summary>Réponse</summary><p>${e.parents[1]}</p></details><h3>L’histoire depuis le début</h3>${p(HISTOIRE.map(h => h.join(' ')))}<ul>${LIEUX.slice(0, E.lieu + 1).flatMap(l => l.etapes.find(x => x.type === 'carnet')?.faits || []).map(([d, t]) => `<li><b>${d}.</b> ${t}</li>`).join('')}</ul></div></details>`,
  // Entre deux lieux : une trouvaille à repérer ou un défi à faire en marchant. On peut toujours passer.
  chemin: e => trouve ? `<h1>${e.gagne}</h1><div class="txt">${p(e.bravo)}</div><p class="petit">Trouvailles : ${E.trouvailles.length} sur ${TROUVAILLES}</p><div class="bas">${k('On avance', 'suite')}</div>`
    : `<h1>${e.titre}</h1><div class="txt">${p(e.texte)}</div>${e.trajet ? plan ? `<div class="photo plan">${carte(e.trajet)}</div>` : '<button class="lien" data-a="plan">Voir le chemin sur la carte</button>' : ''}${e.photo ? chez(e) : ''}${e.choix ? `<h2>${e.question}</h2><div class="choix">${e.choix.map(([d, t], i) => `<button data-a="repere:${i}">${d}<span>${t}</span></button>`).join('')}</div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}<div class="bas"><button class="s" data-a="suite">On passe, on avance</button></div>` : `<div class="bas">${k(e.bouton, 'suite')}<button class="s" data-a="suite">On passe</button></div>`}`,
  passage: e => `<h1>${e.titre}</h1>${guetteur(e.guetteur)}${e.note ? `<p class="petit">${e.note}</p>` : ''}${k(e.bouton, 'suite')}`,
  tri: e => {
    const l = e.lignes[vus], fait = e.lignes.slice(0, vus + 1);
    return `<h2>${e.question}</h2><p id="dit" class="txt">${l ? l.consigne : e.lignes.at(-1).bravo}</p><div class="tamis"><i></i>${e.noms.map(c => `<span><img src="images/portraits/${c}.jpg" alt="">${CANDIDATS[c]}</span>`).join('')}${fait.map((x, q) => `<b>${x.titre}</b>${e.noms.map(c => `<button ${q < vus ? 'disabled' : `data-a="pointe:${c}"`} aria-pressed="${(q < vus ? x.bon : coches).includes(c)}" aria-label="${CANDIDATS[c]} : ${x.titre}"></button>`).join('')}`).join('')}</div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}${l && maison ? guetteur([l.rappel]) : l && vus && !coches.length ? guetteur([e.lignes[vus - 1].bravo]) : ''}<div class="bas">${l ? `${maison ? '' : '<button class="s" data-a="maison">Rappelle-moi les indices</button>'}${essais > 2 ? '<button class="s" data-a="donneTri">Montre-moi la réponse</button>' : ''}${k('Vérifier', 'verifie', coches.length ? '' : 'disabled')}` : k(e.bouton, 'suite')}</div>`;
  },
  nomme: e => `<h2>${e.question}</h2><p>${e.consigne}</p><div class="choix">${e.noms.map(c => `<button data-a="vise:${c}" aria-pressed="${face.nom === c}"><img src="images/portraits/${c}.jpg" alt=""><span>${CANDIDATS[c]}</span></button>`).join('')}</div>${faux ? `<div role="status">${guetteur([faux, 'Cherche encore.'])}</div>` : ''}<div class="bas">${k(e.bouton, 'nomme', face.nom ? '' : 'disabled')}</div>`,
  aveu: e => `<div class="visage"><img src="images/portraits/${e.qui}.jpg" alt=""><b>${e.nom}</b></div><div class="dit">${p(e.dit)}</div>${guetteur(e.guetteur)}<div class="bas">${k('Continuer', 'suite')}</div>`,
  course: e => {
    const d = e.pas[vus], ou = Object.assign({}, ...e.pas.slice(0, vus + 1).map(x => x.qui));
    return `<h2>${e.question}</h2><div class="scene"><svg viewBox="0 96 390 460" role="img" aria-label="La ville, vue d’en haut"><defs><clipPath id="rond"><circle r="25"/></clipPath></defs>${ville()}<path d="M0 500h390v60H0z" fill="#7a6d54"/><path d="M158 500h76v60h-76z" fill="#54442c"/><path d="M0 90h390v470H0z" fill="#04101c" opacity="${d.jour ? .12 : .5}"/>${d.trait ? `<path d="M262 250V282H126V386H196V${d.jour ? 526 : 440}" fill="none" stroke="#f2b90f" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round"/>` : ''}${d.jour ? '<g fill="#0b1116">' + [...Array(9)].map((_, i) => `<path d="M${248 + i % 5 * 28 + (i > 4) * 14} ${540 - (i / 5 | 0) * 20}a9 9 0 0118 0v14h-18z"/><circle cx="${257 + i % 5 * 28 + (i > 4) * 14}" cy="${524 - (i / 5 | 0) * 20}" r="6"/>`).join('') + '</g>' : ''}
      ${Object.entries(ou).map(([c, [x, y]]) => `<g transform="translate(${x} ${y})" ${d.qui[c] ? '' : 'opacity=".62"'}><image href="images/portraits/${c}.jpg" x="-46" y="-36" width="92" height="115" clip-path="url(#rond)"/><circle r="25" fill="none" stroke="${c === 'marchand' ? '#f2b90f' : '#f4f2ea'}" stroke-width="3"/></g>`).join('')}</svg></div><p id="dit" role="status">${d.t}</p><div class="bas">${k('Continuer', vus < e.pas.length - 1 ? 'avance' : 'suite')}</div>`;
  },
  serrure: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="serrure"></div><div class="bas">${boutonAide(e)}</div>`,
  fin: e => `<h1>${e.titre}</h1>${guetteur(e.guetteur)}<label class="equipe">${e.petit ? 'Ton prénom' : 'Votre nom d’équipe'}<input id="equipe" maxlength="24" autocomplete="off" enterkeyhint="done"></label><div class="diplome"><small>Ville-Close de Concarneau</small>${e.petit ? tampons(5) : ''}<b id="nom"></b><span>a retrouvé ${e.petit ? 'le héros de la ville' : 'le nom oublié'} :</span><strong>Charles Le Bris</strong><small>${new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</small>${logo}</div><p class="petit">Fais une capture d’écran pour garder ton diplôme. Le nom reste sur ce téléphone.</p><p class="petit">${e.petit ? 'Enquête terminée' : `${E.trouvailles.length} trouvaille${E.trouvailles.length > 1 ? 's' : ''} sur ${TROUVAILLES}`}${E.temps[0] && E.temps[LIEUX.length] ? `, en ${duree(minutes(E.temps[0], E.temps[LIEUX.length]))}` : ''}.</p><details><summary>Notre temps, lieu par lieu</summary><ul>${LIEUX.map((l, i) => E.temps[i] && E.temps[i + 1] ? `<li>${l.nom} : ${duree(minutes(E.temps[i], E.temps[i + 1]))}</li>` : '').join('')}</ul></details><details><summary>Ce qui est vrai, ce qui est inventé</summary><div><h3>Vrai</h3><ul>${SOURCES.vrai.map(t => `<li>${t}</li>`).join('')}</ul><h3>Inventé pour le jeu</h3><ul>${SOURCES.invente.map(t => `<li>${t}</li>`).join('')}</ul></div></details><button class="s" data-a="recommence">Recommencer</button>`,
};
// Les cinq gestes affichés en haut : va, cherche, prouve, écoute, avance.
const GESTE = { cache: 1, jouet: 3, indice: 3, tampon: 5, va: 0, cherche: 1, prouve: 2, coche: 2, pile: 2, reponse: 2, raconte: 3, mot: 3, lanterne: 3, face: 3, voisins: 3, cloches: 3, garde: 3, lettres: 3, bateau: 3, noeuds: 3, loupe: 2, serrure: 3, tri: 4, nomme: 4, aveu: 4, course: 4, carnet: 5, chemin: 6, passage: 5, fin: 5 }, NOMS = ['Va', 'Cherche', 'Prouve', 'Écoute', 'Avance', 'Gagné', 'En chemin'];

// Pas de retour à la ligne juste avant ? ! : ;
function propre(x) { const w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const a = w.currentNode.data, b = a.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); if (a !== b) w.currentNode.data = b; } }

// Petits écrans : l'image rétrécit juste assez pour que le texte et le bouton tiennent sans défiler.
function cale() {
  const i = app.querySelector('.corps>.photo:first-child img, .corps>.scene:first-child img, .corps>.heros, .corps>.visage'), b = app.querySelector('.corps>.bas:has(>.k)');
  if (!b) return;
  const trop = () => document.documentElement.scrollHeight - innerHeight;
  b.classList.remove('libre'); if (i) i.style.height = i.style.maxHeight = i.style.width = i.style.objectFit = '';
  if (i && trop() > 0) { const h = Math.max(110, i.offsetHeight - trop()); Object.assign(i.style, { height: h + 'px', maxHeight: 'none' }, i.matches('.heros') ? { width: 'auto' } : { objectFit: 'cover' }); }
  if (trop() > 2) b.classList.add('libre'); // trop long malgré tout : le bouton descend après le texte, il ne cache rien
}
addEventListener('resize', cale); app.addEventListener('load', cale, true); // et à chaque image chargée

// Texte plus grand, pour lire au soleil ou sans lunettes. Gardé à part de la partie : « Recommencer » ne l'efface pas.
const taille = document.createElement('button'), agrandit = oui => { document.documentElement.classList.toggle('grand', oui); taille.setAttribute('aria-pressed', oui); };
taille.id = 'taille'; taille.textContent = 'Aa'; taille.setAttribute('aria-label', 'Texte plus grand'); document.body.append(taille);
try { agrandit(localStorage.getItem('kertizi-grand') === '1'); } catch (e) { agrandit(false); }
taille.onclick = () => { const oui = !document.documentElement.classList.contains('grand'); agrandit(oui); try { localStorage.setItem('kertizi-grand', +oui); } catch (e) { /* navigation privée */ } cale(); };

function dessine(anime) {
  clearInterval(minuteur);
  if (souci) app.innerHTML = `<div class="corps joue"><h1>Ça coince ?</h1><ol class="pannes"><li>Ferme cette page, puis rouvre-la. Ta partie est gardée.</li><li>Pas de son ? Monte le volume et coupe le mode silencieux.</li><li>Toujours bloqué ? Copie cette fiche. Envoie-la à la personne qui t’a donné le jeu.</li></ol><textarea id="fiche" readonly rows="8" aria-label="Fiche de panne">${fiche().replace(/&/g, '&amp;').replace(/</g, '&lt;')}</textarea><p class="petit" id="copie" role="status">Cette fiche ne contient ni ton nom, ni ta position.</p><div class="bas">${k('Copier la fiche', 'copie')}<button class="s" data-a="souci">Retour</button></div></div>`;
  else if (pause || E.ecran === 'accueil') app.innerHTML = `<div class="plein" style="background-image:url(images/nuit-porte.jpg)"></div>${logo}<div class="film"><h1>Qui a rouvert la porte ?</h1><p class="txt">En 1576, quelqu’un a sauvé cette ville. Personne ne lui a jamais dit merci.</p>${pause ? `<div class="bas">${k(`Reprendre au lieu ${E.lieu + 1}`, 'reprends')}<button class="s" data-a="efface0">${sur ? 'Sûr ? Touche encore pour tout effacer' : 'Recommencer du début'}</button></div>` : k('Retrouve-le', 'ouvre')}<p class="petit" id="charge" role="status"></p><button class="lien" data-a="souci">Ça coince ?</button></div>`;
  else if (E.ecran === 'niveau') app.innerHTML = `<div class="corps joue niveaux"><h1>Qui joue ?</h1>${[['petit', 'Petit guetteur', '5 à 8 ans, avec un parent', '5 lieux, environ 45 minutes. On bouge, on mime, on cherche.'], ['', 'Enquêteur', '9 ans et plus, en famille', '10 lieux, de 1 h 30 à 2 heures. On observe, on interroge.'], ['duo', 'Un grand et un petit', 'Ensemble, sur un seul téléphone', 'Toute l’enquête, avec une mission pour le petit dans chaque lieu.']].map(([n, t, a, d]) => `<button data-a="niveau:${n}"><b>${t}</b><strong>${a}</strong><span>${d}</span></button>`).join('')}</div>`;
  else if (E.ecran === 'film') {
    const f = OUVERTURE[E.pas];
    app.innerHTML = `<div class="corps joue">${f.guetteur ? `<img class="heros" src="images/portraits/guetteur.jpg" alt="Le guetteur, sous sa capuche, une lanterne à la main"><h1>${f.titre}</h1>` : peint(f.dessin)}<div class="txt recit">${p(f.t)}</div><div class="bas">${k(f.bouton || 'Continuer', OUVERTURE[E.pas + 1] ? 'suite' : 'commence')}</div></div>`;
  } else {
    const e = LIEUX[E.lieu].etapes[E.pas], g = e.geste ?? GESTE[e.type], affiche = e.type === 'fin' || e.type === 'passage';
    app.innerHTML = `<div class="haut"><button data-a="retour" aria-label="Retour">‹</button>${[0, 1, 2, 3, 4].map(i => `<i class="${i <= (E.niveau === 'petit' ? E.lieu : g) ? 'ok' : ''}"></i>`).join('')}<span>${E.lieu + 1}/${LIEUX.length}${E.niveau === 'petit' ? '' : ` · ${e.duo ? 'Mission' : NOMS[g]}`}</span></div>${affiche || e.type === 'carnet' ? `<div class="plein" style="background-image:url(images/${e.image});opacity:${affiche ? .45 : .28}"></div>` : ''}<div data-t="${e.type}" class="corps ${e.type}${anime ? ' joue' : ''}" style="position:relative;z-index:1${affiche ? ';justify-content:flex-end' : ''}">${VUES[e.type](e)}</div>`;
    if (e.type === 'lanterne') jeu = lanterne(document.getElementById('lant'), { dire, pas: n => { vus = n; vibre(40); son(n < e.dit.length ? 'fuite' : 'porte'); dire(e.dit[n - 1]); }, reveil: n => { vus = n; vibre([60, 40, 60]); son('erreur', .5); dire(e.reveil); }, fini: () => { trouve = 1; clearInterval(minuteur); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); } });
    if (e.type === 'jouet') JOUETS[e.jeu](document.getElementById('jouet'), e, { vibre, son, dire, fini: t => { trouve = 1; dire(t || e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); cale(); } });
    if (e.type === 'lettres') jeu = lettres(document.getElementById('lettres'), { trouve: n => { vibre(40); dire(e.dit[n - 1]); }, faux: () => { vibre([40, 60, 40]); dire(e.faux); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); son('clef'); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'face') interroge(document.getElementById('face'), e, { vibre, son, propre, ecrit: guetteur, bouton: `<div class="bas">${k('Continuer', 'suite')}</div>` });
    if (e.type === 'fin') { const c = document.getElementById('equipe'), m = document.getElementById('nom'), ecrit = () => { m.textContent = E.equipe || (e.petit ? 'Le petit guetteur' : 'Notre équipe'); }; c.value = E.equipe || ''; ecrit(); c.oninput = () => { E.equipe = c.value.trim(); garde(); ecrit(); }; }
    if (e.type === 'serrure') jeu = serrure(document.getElementById('serrure'), { dire, bat: vibre, ressort: n => { vibre([30, 50, 90]); son('clef', .5); dire(e.dit[n - 1]); }, rate: n => { vibre(250); son('erreur', .5); dire(e.rate[+!!n]); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 60, 200]); son('porte'); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'noeuds') jeu = noeuds(document.getElementById('noeuds'), { dire, rate: () => { vibre(250); son('erreur', .5); dire(e.rate); }, noeud: n => { vibre(60); son('clef', .5); dire(e.dit[n - 1]); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); son('fuite'); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'loupe') jeu = loupe(document.getElementById('loupe'), { photo: e.photo, alt: e.legende, points: e.points, rate: () => { vibre([40, 60, 40]); son('erreur', .5); dire(e.faux); }, trouve: n => { vibre(60); son('clef', .5); if (e.dit[n - 1]) dire(e.dit[n - 1]); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'bateau') jeu = bateau(document.getElementById('bateau'), { pas: n => { vibre(20); if (e.dit[n - 1]) dire(e.dit[n - 1]); }, choc: () => { vibre([60, 40, 60]); son('erreur', .5); dire(e.choc); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'garde') jeu = veille(document.getElementById('garde'), { dire, passe: n => { vibre(40); dire(e.dit[n - 1]); }, rate: () => { vibre([60, 40, 60]); dire(e.rate); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'cloches') jeu = cloches(document.getElementById('cloches'), { mot: e.mot, dire, pas: n => { vibre(40); if (e.dit[n - 1]) dire(e.dit[n - 1]); }, faux: () => { vibre([40, 60, 40]); dire(e.faux); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.aides && !trouve) minuteur = setInterval(() => { const b = app.querySelector('[data-a=aide]'); if (!b) return clearInterval(minuteur); const n = document.createElement('div'); n.innerHTML = boutonAide(e); if (n.firstChild.textContent !== b.textContent) b.replaceWith(n.firstChild); }, 1000);
  }
  propre(app); cale(); if (total) jauge(total);
  if (anime) scrollTo(0, 0);
}
// Le bouton « Passer » arrive tout seul, sans toucher au jeu en cours.
setInterval(() => {
  const c = app.querySelector('.corps'), b = app.querySelector('[data-a=saute]'); if (!c || pause || E.ecran !== 'jeu') return;
  const oui = JEUX.includes(LIEUX[E.lieu].etapes[E.pas].type) && Date.now() - debut > PASSE * 1000 && !c.querySelector('[data-a=suite]');
  if (oui && !b) c.insertAdjacentHTML('beforeend', '<button class="lien" data-a="saute">Bloqué ? Passer ce jeu</button>'); else if (!oui) b?.remove();
}, 1000);
function aller(x) {
  Object.assign(E, x); aide = 0; faux = ''; saisie = []; trouve = 0; vus = 0; face = {}; clous = []; coches = []; pile = 1; essais = 0; maison = 0; plan = 0; debut = Date.now(); if (E.ecran === 'jeu') { E.temps[E.lieu] ??= debut; if (LIEUX[E.lieu].etapes[E.pas].type === 'fin') E.temps[LIEUX.length] ??= debut; } garde();
  const e = E.ecran === 'film' ? OUVERTURE[E.pas] : E.ecran === 'jeu' ? LIEUX[E.lieu].etapes[E.pas] : 0;
  son(e?.son, e?.son === 'vent' ? .35 : .8); dessine(1);
}
const dire = t => { const d = document.getElementById('dit'); if (d) d.textContent = t; };
const FAIT = {
  ouvre: () => aller({ ecran: 'niveau', pas: 0 }), niveau: (e, n) => { regle(n); aller({ niveau: n, ecran: 'film', pas: 0 }); }, commence: () => aller({ ecran: 'jeu', lieu: 0, pas: 0 }),
  suite: () => E.ecran === 'jeu' && !LIEUX[E.lieu].etapes[E.pas + 1] ? aller({ lieu: E.lieu + 1, pas: 0 }) : aller({ pas: E.pas + 1 }),
  retour: () => E.pas ? aller({ pas: E.pas - 1 }) : E.lieu ? aller({ lieu: E.lieu - 1, pas: LIEUX[E.lieu - 1].etapes.length - 1 }) : aller({ ecran: 'film', pas: OUVERTURE.length - 1 }),
  souci: () => { souci = +!souci; dessine(); scrollTo(0, 0); },
  copie: async () => {
    const z = document.getElementById('fiche'), c = document.getElementById('copie'); let oui = 0;
    try { await navigator.clipboard.writeText(z.value); oui = 1; } catch (e) { z.focus(); z.select(); try { oui = document.execCommand('copy'); } catch (e) { /* copie refusée */ } }
    c.textContent = oui ? 'Copié. Colle la fiche dans ton message.' : 'Appuie longtemps sur le texte, puis choisis Copier.';
  },
  reprends: () => { pause = 0; aller({}); }, efface0: () => { if (!sur) { sur = 1; return dessine(); } pause = sur = 0; aller(neuf()); },
  recommence: () => { maison = 0; aller(neuf()); }, maison: () => { maison = 1; dessine(); }, plan: () => { plan = +!plan; dessine(); },
  // Dans le jeu de la lanterne, l'aide s'ajoute sans remettre la partie à zéro.
  aide: e => { if (reste(aide)) return; aide++; if (!['lanterne', 'cloches', 'garde', 'lettres', 'bateau', 'noeuds', 'loupe', 'serrure'].includes(e.type)) return dessine(); dire(e.aides[aide - 1]); if (aide === e.aides.length) jeu.eclaire(); const b = app.querySelector('[data-a=aide]'); b.outerHTML = boutonAide(e) || `<button class="s" data-a="eclaire">${e.encore || 'Éclaire-la encore'}</button>`; },
  eclaire: () => jeu.eclaire(),
  choix: (e, i) => { if (+i === e.bon) { vibre(60); return aller({ pas: E.pas + 1 }); } faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); dessine(); },
  repere: (e, i) => { if (+i === e.bon) { trouve = 1; if (!E.trouvailles.includes(E.lieu)) E.trouvailles.push(E.lieu); garde(); vibre([60, 40, 120]); son('clef'); dessine(); return scrollTo(0, 0); } faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); dessine(); },
  ombre: (e, v, b) => { b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', b.textContent); vibre(30); },
  coche: (e, i) => { i = +i; faux = ''; coches = coches.includes(i) ? coches.filter(j => j !== i) : [...coches, i]; vibre(20); dessine(); app.querySelector(`[data-a="coche:${i}"]`).focus({ preventScroll: true }); },
  pile: (e, d) => { pile = Math.min(10, Math.max(1, pile + +d)); faux = ''; vibre(20); dessine(); (app.querySelector(`[data-a="pile:${d}"]:not(:disabled)`) || app.querySelector('[data-a=mesure]')).focus({ preventScroll: true }); },
  pointe: (e, c) => { faux = ''; coches = coches.includes(c) ? coches.filter(j => j !== c) : [...coches, c]; vibre(20); dessine(); app.querySelector(`[data-a="pointe:${c}"]`).focus({ preventScroll: true }); },
  verifie: e => { if (String([...coches].sort()) === String([...e.lignes[vus].bon].sort())) { vus++; essais = 0; coches = []; maison = 0; faux = ''; vibre([60, 40, 120]); son('clef'); } else { essais++; faux = e.faux; maison = 1; vibre([40, 60, 40]); son('erreur', .5); } dessine(); scrollTo(0, 0); },
  vise: (e, c) => { face.nom = c; faux = ''; vibre(20); dessine(); app.querySelector(`[data-a="vise:${c}"]`).focus({ preventScroll: true }); },
  nomme: e => { if (face.nom === e.bon) { vibre([60, 40, 120]); son('clef'); return aller({ pas: E.pas + 1 }); } faux = e.non[face.nom]; delete face.nom; vibre([40, 60, 40]); dessine(); },
  avance: e => { vus++; vibre(20); if (e.pas[vus].son) son(e.pas[vus].son); dessine(); },
  mesure: e => { if (pile >= e.bon[0] && pile <= e.bon[1]) { vibre(60); return aller({ pas: E.pas + 1 }); } faux = pile < e.bon[0] ? e.bas : e.haut; vibre([40, 60, 40]); son('erreur', .5); dessine(); },
  valide: e => { if (String([...coches].sort((a, b) => a - b)) === String(e.bon)) { vibre(60); return aller({ pas: E.pas + 1 }); } essais++; faux = corrige(e); vibre([40, 60, 40]); son('erreur', .5); dessine(); },
  donne: e => { coches = [...e.bon]; faux = ''; dessine(); },
  donneTri: e => { coches = [...e.lignes[vus].bon]; faux = ''; dessine(); },
  saute: () => aller({ pas: E.pas + 1 }),
  cloue: (e, i) => {
    i = +i; faux = ''; clous = clous.includes(i) ? clous.filter(j => j !== i) : [...clous, i]; vibre(25);
    const reste = e.maisons.map((n, j) => j).filter(j => !e.maisons[j] && !clous.includes(j));
    if (reste.length === 1) { if (reste[0] === e.bon) { trouve = 1; vibre([60, 40, 120]); son('porte'); } else { clous = []; faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); } }
    dessine(); if (trouve) scrollTo(0, 0); else if (!faux) app.querySelector(`[data-a="cloue:${i}"]`).focus({ preventScroll: true });
  },
  efface: () => { saisie.pop(); faux = ''; dessine(); },
  lettre: (e, i) => {
    saisie.push(+i); faux = '';
    if (saisie.length === e.mot.length) { if (saisie.map(j => e.cases[j]).join('') === e.mot) { trouve = 1; vibre([60, 40, 120]); son('clef'); } else { saisie = []; faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); } }
    dessine(); if (trouve) scrollTo(0, document.body.scrollHeight);
  },
};
app.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const [a, v] = b.dataset.a.split(':'); FAIT[a](E.ecran === 'jeu' ? LIEUX[E.lieu].etapes[E.pas] : 0, v, b); });
debut = Date.now(); dessine(1);

// Sans réseau : tout est chargé dès le début et gardé en mémoire. Sur un vrai site, sw.js garde aussi le jeu dans le téléphone.
const reserve = [];
const jauge = n => { const c = document.getElementById('charge'); if (c) c.textContent = prets < n ? `Chargement : ${Math.round(prets / n * 100)} %` : 'Tout est chargé. Garde cette page ouverte : le jeu marche même sans réseau.'; };
async function charge() {
  let l; try { l = await (await fetch('fichiers.json')).json(); } catch (e) { return; }
  const file = [...l], un = async u => {
    for (let essai = 0; essai < 3; essai++) try {
      if (/\.jpg$/.test(u)) { const i = new Image(); await new Promise((ok, non) => { i.onload = ok; i.onerror = non; i.src = u; }); reserve.push(i); } else { const b = await (await fetch(u)).blob(), n = u.match(/sons\/(\w+)/)[1]; if (!joues[n]) joues[n] = new Audio(URL.createObjectURL(b)); }
      prets++; return jauge(l.length);
    } catch (e) { await new Promise(r => setTimeout(r, 1500)); }
  };
  total = l.length; jauge(total); await Promise.all([0, 1, 2, 3].map(async () => { while (file.length) await un(file.shift()); }));
  try { await navigator.serviceWorker?.register('sw.js'); } catch (e) { /* refusé dans le lien d'essai */ }
}
charge();
