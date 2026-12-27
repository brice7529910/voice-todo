import { OUVERTURE, LIEUX, CANDIDATS, SOURCES } from './lieux.js';
import { lanterne } from './lanterne.js';
import { garde as veille } from './garde.js';
import { noeuds } from './noeuds.js';
import { bateau } from './bateau.js';
import { lettres } from './lettres.js';
import { cloches } from './cloches.js';
import { maison as facade } from './voisins.js';

const app = document.getElementById('app'), CLE = 'kertizi-concarneau-v2';
const neuf = () => ({ ecran: 'accueil', lieu: 0, pas: 0 });
let E = neuf(), aide = 0, faux = '', saisie = [], trouve = 0, debut = 0, minuteur, joues = {}, maison = 0, jeu = null, vus = 0, face = {}, clous = [], coches = [], pile = 1;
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
  chambre: () => `<svg viewBox="0 0 390 230" role="img" aria-label="Une maison coupée en deux. En haut, un homme dort. En bas, la porte est ouverte"><defs><radialGradient id="lc"><stop stop-color="#f2b90f" stop-opacity=".5"/><stop offset="1" stop-color="#f2b90f" stop-opacity="0"/></radialGradient></defs><path d="M0 0h390v230H0z" fill="#101c26"/><g fill="#c9d1d4"><circle cx="34" cy="40" r="1.6"/><circle cx="352" cy="58" r="1.6"/><circle cx="326" cy="24" r="1.3"/><circle cx="62" cy="86" r="1.3"/></g>
    <path d="M76 214V72L195 8l119 64v142z" fill="#6b685d"/><path d="M90 126V76l105-56 105 56v50z" fill="#3a2a1c"/><path d="M90 136h210v78H90z" fill="#2a2018"/><path d="M68 76L195 6l127 70" fill="none" stroke="#2d373c" stroke-width="9" stroke-linejoin="round"/><path d="M84 126h222v10H84z" fill="#7a5a36"/>
    <circle cx="264" cy="84" r="62" fill="url(#lc)"/><path d="M256 110h22v4h-22zM260 114h4v12h-4zM271 114h4v12h-4z" fill="#8f6233"/><path d="M264 98h6v12h-6z" fill="#e8dfcf"/><path d="M267 84q6 8 0 14-6-6 0-14z" fill="#f2b90f"/>
    <path d="M118 92h7v34h-7zM228 104h6v22h-6zM118 112h114v8H118z" fill="#8f6233"/><path d="M124 104h106v9H124z" fill="#c9c2b0"/><rect x="126" y="95" width="26" height="11" rx="5" fill="#e8dfcf"/><path d="M150 106q8-18 36-16 30 2 42 16z" fill="#6b2f25"/><circle cx="146" cy="93" r="8.5" fill="#c4956f"/><path d="M137 91q1-10 10-9 8 1 8 8-8-4-18 1z" fill="#3a2415"/><path d="M178 98q12 4 14 18" fill="none" stroke="#54241d" stroke-width="7" stroke-linecap="round"/><circle cx="193" cy="119" r="4.5" fill="#c4956f"/><g fill="none" stroke="#f2b90f" stroke-width="2.4"><circle cx="203" cy="117" r="4"/><path d="M203 121l-3 11M206 120l4 11"/></g><g fill="#e6ecee" font-family="sans-serif" font-weight="700"><text x="160" y="80" font-size="13">z</text><text x="171" y="70" font-size="17">z</text><text x="184" y="58" font-size="21">Z</text></g>
    <path d="M118 214v-44q0-18 18-18t18 18v44z" fill="#101c26"/><path d="M154 214v-44q0-9-5-14l26 8v56z" fill="#5a3c1f"/><path d="M222 214l58-78h14l-58 78z" fill="#8f6233"/><path d="M232 201h12M242 188h12M251 175h12M261 162h12M271 149h12" stroke="#5a3c1f" stroke-width="3"/><path d="M0 214h390v16H0z" fill="#3a3a34"/></svg>`,
  large: () => `<svg viewBox="0 0 390 230" role="img" aria-label="La nuit, un bateau à voiles lutte contre le vent, loin de la ville"><path d="M0 0h390v230H0z" fill="#142430"/><path d="M0 34q60-22 120-6t110-8 160 10v38q-80 18-160 4T80 78 0 66z" fill="#22333f"/><path d="M0 104V84h12v-8h14v8h12V72h14v12h22v-8h14v8h14v20z" fill="#0b1116"/><path d="M34 62h10v14H34zM35 62l4-9 4 9z" fill="#0b1116"/><circle cx="39" cy="68" r="2.4" fill="#f2b90f"/>
    <g fill="none" stroke="#9db3bf" stroke-width="3.5" stroke-linecap="round" opacity=".8"><path d="M104 60q50-12 96 0 24 6 20-10-6-10-16-3"/><path d="M118 82q60-10 118 2"/><path d="M96 98q44-8 80 2 20 6 18-6-4-8-12-3"/></g>
    <path d="M0 112q24-10 48 0t48 0 48 0 48 0 48 0 48 0 48 0 54 0v118H0z" fill="#1f4558"/><g transform="rotate(13 286 150)"><path d="M236 152h104l-14 26h-74z" fill="#7a5230"/><path d="M240 160h96" stroke="#54381f" stroke-width="3"/><path d="M284 60h5v92h-5zM316 88h4v64h-4z" fill="#4a3018"/><path d="M290 66q34 34 26 72h-26zM282 78q14 28 0 62h-34q10-34 34-62z" fill="#e8dfcf"/><path d="M284 60l20-4-20-6z" fill="#8c2f2f"/><circle cx="262" cy="145" r="5" fill="#c4956f"/><path d="M257 152q0-6 5-6t6 6z" fill="#2c3b44"/></g>
    <path d="M0 172q26-14 52 0t52 0 52 0 52 0 52 0 52 0 78 0v58H0z" fill="#2b5b72"/><path d="M0 200q30-14 60 0t60 0 60 0 60 0 60 0 90 0v30H0z" fill="#1a3a4a"/><path d="M226 168q8-14 20-8M342 178q10-14 22-4" fill="none" stroke="#cfe3ea" stroke-width="4" stroke-linecap="round"/></svg>`,
  echelle: () => { const ech = (x, y, h, r) => `<g transform="rotate(${r} ${x} 206)" stroke="#a5743f" stroke-linecap="round"><path d="M${x - 11} 206V${y}M${x + 11} 206V${y}" stroke-width="5"/><path d="${[...Array(h)].map((_, i) => `M${x - 11} ${196 - i * 13}h22`).join('')}" stroke-width="3.5"/></g>`; return `<svg viewBox="0 0 390 230" role="img" aria-label="La nuit, une échelle trop courte contre un mur très haut"><defs><radialGradient id="le"><stop stop-color="#f2b90f" stop-opacity=".5"/><stop offset="1" stop-color="#f2b90f" stop-opacity="0"/></radialGradient></defs><path d="M0 0h390v230H0z" fill="#101c26"/><path d="M0 230V26h30V10h32v16h34V10h32v16h34V10h32v16h34V10h32v16h34V10h32v16h34V10h30v220z" fill="#4c4a42"/><path d="M0 52h390M0 84h390M0 116h390M0 148h390M0 180h390M40 26v26M130 26v26M230 26v26M330 26v26M80 52v32M180 52v32M280 52v32M360 52v32M36 84v32M130 84v32M222 84v32M326 84v32M84 116v32M176 116v32M282 116v32M40 148v32M232 148v32M334 148v32" stroke="#3b3932" stroke-width="2.5"/>
    <path d="M44 212v-50q0-26 28-40 28 14 28 40v50z" fill="#1c130c"/><path d="M58 212v-66M72 212v-86M86 212v-66" stroke="#33231a" stroke-width="4"/><g stroke="#8f6233" stroke-width="8" stroke-linecap="round"><path d="M42 208l50-16M52 192l54 16M46 200h58"/></g><path d="M34 212l8-22 8 12 10-18 10 16 12-18 8 18 12-12 10 24z" fill="#c9a24a"/>
    <circle cx="222" cy="150" r="96" fill="url(#le)"/>${ech(206, 104, 8, 4)}${ech(312, 118, 7, -5)}<g><path d="M200 112q-2-24 12-28 16 2 14 28z" fill="#6b2f25"/><path d="M216 90l12-26" stroke="#6b2f25" stroke-width="7" stroke-linecap="round"/><circle cx="229" cy="60" r="4.5" fill="#c4956f"/><circle cx="212" cy="76" r="9" fill="#c4956f"/><path d="M202 74q2-13 12-12 9 1 9 11z" fill="#3b2a1a"/><path d="M206 110l-3 20M220 110l3 18" stroke="#2c3b44" stroke-width="7" stroke-linecap="round"/></g>
    <path d="M234 30v26" stroke="#f2b90f" stroke-width="2.5" stroke-dasharray="5 5"/><path d="M229 35l5-7 5 7M229 51l5 7 5-7" fill="none" stroke="#f2b90f" stroke-width="2.5"/><path d="M262 212v-44" stroke="#5a3c1f" stroke-width="6"/><path d="M255 170q-3-14 7-25 10 11 7 25z" fill="#f2b90f"/><path d="M0 208h390v22H0z" fill="#17232b"/></svg>`; },
  pile: n => `<svg viewBox="0 0 200 300" role="img" aria-label="${n} personne${n > 1 ? 's' : ''} l’une sur l’autre">${Array.from({ length: n }, (_, i) => { const y = 292 - i * 28, x = 100 + (i % 2 ? 2 : -2) * (i > 0), c = ['#c0563f', '#4f7fa0', '#7a9a55', '#c08a2f'][i % 4]; return `<g><path d="M${x - 5} ${y}v-9M${x + 5} ${y}v-9" stroke="#2c3b44" stroke-width="5"/><path d="M${x - 9} ${y - 8}q0-11 9-11t9 11z" fill="${c}"/><path d="M${x - 8} ${y - 14}l-9 ${i % 2 ? -5 : 5}M${x + 8} ${y - 14}l9 ${i % 2 ? 5 : -5}" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y - 23}" r="5.4" fill="#d9a77c"/></g>`; }).join('')}<path d="M40 295h120" stroke="#56636a" stroke-width="4" stroke-linecap="round"/></svg>`,
  garde: () => `<svg viewBox="0 0 390 230" role="img" aria-label="Sur le rempart, la nuit, un garde dort appuyé sur sa pique"><defs><radialGradient id="lg"><stop stop-color="#f2b90f" stop-opacity=".5"/><stop offset="1" stop-color="#f2b90f" stop-opacity="0"/></radialGradient></defs><path d="M0 0h390v230H0z" fill="#101c26"/><circle cx="326" cy="46" r="19" fill="#d8d6c6"/><circle cx="334" cy="41" r="17" fill="#101c26"/><g fill="#c9d1d4"><circle cx="40" cy="34" r="1.6"/><circle cx="96" cy="62" r="1.3"/><circle cx="250" cy="28" r="1.6"/><circle cx="288" cy="92" r="1.3"/><circle cx="140" cy="22" r="1.3"/></g>
    <circle cx="82" cy="120" r="84" fill="url(#lg)"/><path d="M82 190v-64" stroke="#5a3c1f" stroke-width="7"/><path d="M72 128q-5-20 10-36 15 18 10 36z" fill="#f2b90f"/><path d="M78 128q-2-10 4-18 7 9 4 18z" fill="#fff3c4"/>
    <g transform="rotate(8 210 190)"><path d="M172 200q-2-66 24-84h26q26 18 26 84z" fill="#6b2f25"/><path d="M182 200q0-52 18-72h20q18 20 18 72z" fill="#7f8a8f"/><path d="M196 148h28M192 168h36" stroke="#5f696d" stroke-width="3"/><path d="M194 116q-2-26 16-28 18 0 18 24-4 14-18 14-12 0-16-10z" fill="#c4956f"/><path d="M212 108q5 3 9 0" fill="none" stroke="#4a2f1c" stroke-width="2.4" stroke-linecap="round"/><path d="M216 118q5-2 8 0" fill="none" stroke="#4a2f1c" stroke-width="2.4" stroke-linecap="round"/><path d="M186 100q0-30 26-32 26 2 26 32l10 6h-70z" fill="#93a0a5"/><path d="M212 66v32" stroke="#6f7b80" stroke-width="4"/><path d="M232 140q18 4 20 20" fill="none" stroke="#6b2f25" stroke-width="16" stroke-linecap="round"/><circle cx="253" cy="163" r="8" fill="#c4956f"/></g><path d="M250 214L262 30" stroke="#7a5a36" stroke-width="6"/><path d="M262 32l-9-2 11-26 7 28z" fill="#cfd8db"/><g fill="#e6ecee" font-family="sans-serif" font-weight="700"><text x="282" y="124" font-size="22">z</text><text x="300" y="104" font-size="28">z</text><text x="322" y="80" font-size="34">Z</text></g>
    <path d="M0 230v-52h46v16h34v-16h58v16h34v-16h58v16h34v-16h58v16h34v-16h34v52z" fill="#4c4a42"/><path d="M0 212h390M60 194v18M150 212v18M250 194v18M330 212v18" stroke="#37362f" stroke-width="3"/></svg>`,
  foule: () => { const tetes = [...Array(34)].map((_, i) => [i * 12 + (i * 7 % 5), 116 + (i * 13 % 11)]), feux = [18, 62, 101, 149, 188, 232, 279, 318, 362]; return `<svg viewBox="0 0 390 230" role="img" aria-label="La nuit, une foule avec des torches, de l’autre côté de l’eau"><defs><radialGradient id="lf"><stop stop-color="#f2b90f" stop-opacity=".55"/><stop offset="1" stop-color="#f2b90f" stop-opacity="0"/></radialGradient></defs><path d="M0 0h390v230H0z" fill="#0d151b"/><path d="M0 92q60-26 130-14t130-8 130 12v60H0z" fill="#17232b"/><path d="M58 80V52l9-16 9 16v28zM300 74V48l8-14 8 14v26z" fill="#1e2d36"/>
    ${feux.map((x, i) => `<circle cx="${x}" cy="${88 + i * 5 % 9}" r="34" fill="url(#lf)"/>`).join('')}<g fill="#080c0f">${tetes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5"/><path d="M${x - 8} 152v-20q0-11 8-11t8 11v20z"/>`).join('')}</g>${feux.map((x, i) => `<path d="M${x} 130V${92 + i * 5 % 9}" stroke="#4a3018" stroke-width="3"/><path d="M${x - 5} ${94 + i * 5 % 9}q-2-8 5-16 7 8 5 16z" fill="#f2b90f"/>`).join('')}
    <path d="M0 146h390v50H0z" fill="#101c24"/><g stroke="#f2b90f" stroke-width="3" opacity=".4" stroke-linecap="round">${feux.map((x, i) => `<path d="M${x - 7} ${156 + i % 3 * 4}h14M${x - 4} ${168 + i % 3 * 4}h9"/>`).join('')}</g><path d="M0 230v-44h34v14h26v-14h50v14h26v-14h50v14h26v-14h50v14h26v-14h50v14h26v-14h26v44z" fill="#3a3a34"/></svg>`; },
  rue: () => `<svg viewBox="0 0 390 230" role="img" aria-label="Une rue vide, la nuit. Une porte clouée, et l’ombre d’un garde"><path d="M0 0h390v230H0z" fill="#101a22"/><path d="M0 176h390v54H0z" fill="#1d2529"/><path d="M0 196h390M0 214h390M40 176l-20 54M130 176l-10 54M220 176v54M310 176l12 54" stroke="#10171b" stroke-width="2"/>
    <path d="M0 0h176v176H0z" fill="#4c4a42"/><path d="M0 40h176M0 84h176M0 128h176M50 0v40M120 40v44M30 84v44M140 128v48" stroke="#37362f" stroke-width="3"/><path d="M60 176V84q0-30 32-30t32 30v92z" fill="#2c1c0e"/><path d="M60 176V84q0-30 32-30t32 30v92" fill="none" stroke="#77705f" stroke-width="8"/><g stroke="#20140a" stroke-width="2"><path d="M46 88l96 20-4 17-96-20z" fill="#a5743f"/><path d="M140 128l6 15-94 26-6-16z" fill="#8f6233"/></g><g fill="#d5d9da"><circle cx="54" cy="98" r="3"/><circle cx="131" cy="115" r="3"/><circle cx="56" cy="158" r="3"/><circle cx="134" cy="139" r="3"/></g>
    <path d="M176 0h214v176H176z" fill="#2b2f2e"/><path d="M300 176q-60-90 4-176h86v176z" fill="#f2b90f" opacity=".16"/><g fill="#0a0f12"><path d="M296 176l8-84q22-20 44 0l8 84z"/><circle cx="326" cy="68" r="15"/><path d="M306 64q0-24 20-24t20 24l8 5h-56z"/><path d="M276 176V22l5-14 5 14v154z"/></g></svg>`,
  clefs: () => `<svg viewBox="0 0 390 230" role="img" aria-label="Un poing fermé sur un trousseau de clefs"><defs><radialGradient id="lc" cx=".5" cy=".62" r=".6"><stop stop-color="#96681f"/><stop offset=".55" stop-color="#33280f"/><stop offset="1" stop-color="#0d151b"/></radialGradient></defs><path d="M0 0h390v230H0z" fill="url(#lc)"/>
    <g fill="none" stroke="#e2b23c" stroke-width="7" stroke-linecap="round"><circle cx="196" cy="112" r="30"/><g transform="rotate(24 196 142)"><circle cx="196" cy="152" r="9"/><path d="M196 161v50M196 211h14M196 198h11"/></g><g transform="rotate(-3 196 142)"><circle cx="196" cy="154" r="9"/><path d="M196 163v52M196 215h15v-8M196 200h12"/></g><g transform="rotate(-30 196 142)"><circle cx="196" cy="152" r="9"/><path d="M196 161v46M196 207h-13M196 195h-10"/></g></g>
    <path d="M390 14q-80 0-146 26l12 56q64-20 134-18z" fill="#4a1f1b"/><path d="M244 40l12 56-14 4-13-56z" fill="#cfc6b2"/><path d="M232 46q-28-8-50 4-14 10-14 28 0 16 14 24 10 7 24 5 22-2 34-10z" fill="#c4956f"/><path d="M170 70q14-4 26 2M168 84q14-4 28 1M176 97q12-4 22 0M184 50q-4 14 14 16 16 0 26-6" fill="none" stroke="#6b4a2c" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  // Au ras du sol : les pattes du cheval, la botte du cavalier, et la main du portier vers les lettres.
  lettres: () => `<svg viewBox="0 0 390 250" role="img" aria-label="Des lettres tombent aux pieds d’un cheval. Une main se tend pour les ramasser."><defs><radialGradient id="lu" cx=".6" cy=".7" r=".75"><stop stop-color="#96681f"/><stop offset=".55" stop-color="#33280f"/><stop offset="1" stop-color="#0d151b"/></radialGradient></defs><path d="M0 0h390v250H0z" fill="url(#lu)"/><path d="M0 168h390v82H0z" fill="#0d1318" opacity=".72"/>
    <g fill="none" stroke="#2c3538" stroke-width="2">${[178, 194, 214, 238].map((y, j) => `<path d="M0 ${y}h390"/>` + [...Array(9)].map((_, i) => `<path d="M${i * 48 + (j % 2) * 24} ${y}v${[16, 20, 24, 14][j]}"/>`).join('')).join('')}</g>
    <g fill="#07090b"><path d="M0 0h196q-4 30-34 36-70 12-162 4z"/>${[[22, 0], [58, 8], [122, 4], [156, -4]].map(([x, d]) => `<path d="M${x} 30h24l-3 48q4 8 1 16l-2 ${64 + d}q6 6 6 12l5 14h-25l1-16q2-8 0-${70 + d}-4-8-1-16z"/>`).join('')}<path d="M86 30h22l2 44q18 4 20 12v5H84z" stroke="#96681f" stroke-width="1.5"/></g>
    <g><path d="M390 96q-46 8-78 48l22 26q26-18 56-22z" fill="#4b4335"/><path d="M312 144l22 26-8 6-22-26z" fill="#a9a294"/><path d="M308 150q-18 6-30 20-6 8 0 9l12-7-14 15q-4 7 3 6l14-12-9 14q-1 7 6 4l13-14-3 11q2 5 7 0 10-14 18-22z" fill="#b98c68" stroke="#6b4a2c" stroke-width="1.5" stroke-linejoin="round"/></g>
    ${papier(214, 200, -12, 20)}${papier(252, 222, 18, 0)}${papier(180, 226, 8, 40)}</svg>`,
};

const reste = i => Math.max(0, Math.ceil(ATTENTE[i] - (Date.now() - debut) / 1000));
const boutonAide = e => { if (aide >= e.aides.length) return ''; const r = reste(aide), n = (e.type === 'mot' || e.type === 'face') && aide === e.aides.length - 1 ? 'La solution' : 'Un coup de pouce'; return `<button class="s" data-a="aide" ${r ? 'disabled' : ''}>${n}${r ? ` dans ${r} s` : ''}</button>`; };
const aides = e => `${aide ? `<div class="aide"><b>Coup de pouce</b>${p(e.aides.slice(0, aide))}</div>` : ''}`;
const chez = e => maison ? `<div class="photo${e.entier ? ' entier' : ''}"><img src="images/${e.photo}" alt="${e.legende}"></div>` : '<button class="lien" data-a="maison">Je ne le vois pas : montre-moi la photo</button>';

const VUES = {
  va: e => `<div class="photo"><img src="images/${e.image}" alt="${e.alt}"></div><h1>${e.titre}</h1><p class="txt">${e.texte}</p><div class="bas">${k(e.bouton, 'suite')}</div>`,
  cherche: e => `<h2>Range ton téléphone.</h2><div class="txt">${p(e.texte)}</div>${aides(e)}${chez(e)}<div class="bas">${boutonAide(e)}${k(e.bouton, 'suite')}</div>`,
  prouve: e => `<h2>${e.question}</h2><div class="choix">${e.choix.map(([d, t], i) => `<button data-a="choix:${i}">${d}<span>${t}</span></button>`).join('')}</div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}${e.photo ? chez(e) : ''}`,
  pile: e => `<h2>${e.question}</h2><p>${e.consigne}</p><div class="empile"><button data-a="pile:-1" aria-label="Une de moins" ${pile < 2 ? 'disabled' : ''}>−</button><div>${DESSINS.pile(pile)}<b>${pile}</b></div><button data-a="pile:1" aria-label="Une de plus" ${pile > 9 ? 'disabled' : ''}>+</button></div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}<div class="bas">${k('Valider', 'mesure')}</div>`,
  coche: e => `<h2>${e.question}</h2><p>${e.consigne}</p><div class="choix${e.trois ? '' : ' betes'}">${e.choix.map(([d, t], i) => `<button data-a="coche:${i}" aria-pressed="${coches.includes(i)}">${d}<span>${t}</span></button>`).join('')}</div>${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}${e.photo ? chez(e) : ''}<div class="bas">${k('Valider', 'valide', coches.length ? '' : 'disabled')}</div>`,
  reponse: e => `<div class="photo${e.entier ? ' entier' : ''}"><img src="images/${e.image}" alt="${e.alt}"></div><h1>${e.titre}</h1><div class="txt">${p(e.texte)}</div>${guetteur(e.guetteur)}<div class="bas">${k('Continuer', 'suite')}</div>`,
  raconte: e => `<div class="scene">${DESSINS[e.dessin]()}</div><div class="txt">${p(e.texte)}</div><div class="bas">${k(e.bouton, 'suite')}</div>`,
  mot: e => `${e.lettre ? `<div class="papier">${p(e.lettre)}<p class="signe">${e.signe}</p></div>` : trouve ? `<div class="photo${e.entier ? ' entier' : ''}"><img src="images/${e.photo}" alt="${e.legende}"></div>` : ''}${trouve
    ? `<h2>${e.titre || e.mot + ' !'}</h2><div class="txt">${p(e.bravo)}</div>${e.guetteur ? guetteur(e.guetteur) : ''}<div class="bas">${k('Continuer', 'suite')}</div>`
    : `<h2>${e.question}</h2><div class="cases${faux ? ' secoue' : ''}" role="status" aria-label="${saisie.map(i => e.cases[i]).join(' ') || 'Aucune lettre'}">${[...e.mot].map((_, i) => `<b>${e.cases[saisie[i]] || ''}</b>`).join('')}</div>${faux ? `<p class="faux">${faux}</p>` : ''}
      <div class="lettres">${[...e.cases].map((l, i) => `<button data-a="lettre:${i}" ${saisie.includes(i) ? 'disabled' : ''}>${l}</button>`).join('')}</div>${aides(e)}${e.photo ? chez(e) : ''}<div class="bas"><button class="s" data-a="efface" ${saisie.length ? '' : 'disabled'}>Effacer</button>${boutonAide(e)}</div>`}`,
  lanterne: e => `<h2>${e.question}</h2><p id="dit" role="status">${trouve ? e.dit.at(-1) : vus ? e.dit[vus - 1] : e.consigne}</p><div id="lant"></div>${aides(e)}<div class="bas">${trouve ? k('Continuer', 'suite') : boutonAide(e)}</div>`,
  // Face-à-face : on pose les trois questions, puis on choisit la phrase fausse et la preuve. Le jeu ne dit pas lequel des deux choix est mauvais.
  face: e => {
    const { lu = [], dernier, ment, phrase, vus: pris = [], bien } = face, portrait = c => `<div class="visage ${c}"><img src="images/portraits/${e.qui}.jpg" alt="${e.nom}"><b>${e.nom}</b></div>`;
    if (trouve) return `${portrait('honte')}<div class="dit">${p(e.aveu)}</div>${guetteur(e.guetteur)}<div class="bas">${k('Continuer', 'suite')}</div>`;
    if (!ment) return `${portrait('')}<div class="dit" role="status">${p([dernier === undefined ? e.intro : e.questions[dernier][1]])}</div><div class="bas">${e.questions.map(([q], i) => `<button class="s${lu.includes(i) ? ' lu' : ''}" data-a="demande:${i}">${q}</button>`).join('')}${lu.length === e.questions.length ? (e.mensonges ? `<p class="petit">${e.mensonges}</p>` : '') + k(e.ment || 'Il ment !', 'ment') : ''}</div>`;
    const cartes = phrase === undefined
      ? `<h2>Quelle phrase est fausse ?</h2><div class="cartes">${e.questions.map(([, r], i) => `<button data-a="phrase:${i}" ${pris.includes(i) ? 'disabled' : ''}>${pris.includes(i) ? '<b>Mensonge prouvé</b>' : ''}« ${r} »</button>`).join('')}</div>`
      : `<h2>Prouve-le-lui</h2><p class="cite">« ${e.questions[phrase][1]} »</p><div class="cartes">${e.preuves.map(([t, d], i) => `<button data-a="preuve:${i}"><b>${t}</b>${d}</button>`).join('')}</div>`;
    return `${faux ? `<p class="faux secoue" role="status">${faux}</p>` : bien ? `<p class="bien" role="status">${bien}</p>` : ''}${cartes}${aides(e)}<div class="bas">${phrase === undefined ? '' : '<button class="s" data-a="autre">Choisir une autre phrase</button>'}${boutonAide(e)}</div>`;
  },
  voisins: e => {
    const m = i => `<button data-a="cloue:${i}" ${e.maisons[i] || trouve ? 'disabled' : ''} aria-pressed="${clous.includes(i)}" aria-label="${e.maisons[i] || `Porte ${i % 4 + 1}, côté du ${i < 4 ? 'haut' : 'bas'}`}">${facade(i, e.maisons[i], e.maisons[i] || clous.includes(i), trouve && i === e.bon)}<span>${e.maisons[i] || ''}</span></button>`;
    return `<h2>${trouve ? e.titre : e.question}</h2>${trouve ? '' : `<p>${e.consigne}</p>`}<div class="rue"><div>${[0, 1, 2, 3].map(m).join('')}</div><i></i><div>${[4, 5, 6, 7].map(m).join('')}</div></div>${trouve ? `<div class="txt">${p(e.bravo)}</div>${guetteur(e.guetteur)}<div class="bas">${k('Continuer', 'suite')}</div>`
      : `${faux ? `<p class="faux secoue" role="status">${faux}</p>` : ''}<div class="faits">${e.dit.map(([q, t]) => `<div><b>${q}</b>« ${t} »</div>`).join('')}</div>${aides(e)}<div class="bas">${boutonAide(e)}</div>`}`;
  },
  garde: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="garde"></div><div class="bas">${boutonAide(e)}</div>`,
  lettres: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="lettres"></div><div class="bas">${boutonAide(e)}</div>`,
  noeuds: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="noeuds"></div><div class="bas">${boutonAide(e)}</div>`,
  bateau: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="bateau"></div><div class="bas">${boutonAide(e)}</div>`,
  cloches: e => `<h2>${e.question}</h2><p id="dit" role="status">${e.consigne}</p><div id="cloches"></div><div class="bas">${boutonAide(e)}</div>`,
  carnet: e => `<h1>${e.titre}</h1><div class="faits">${e.faits.map(([d, t]) => `<div><b>${d}</b>${t}</div>`).join('')}</div><h2>${e.question}</h2><p>${e.legende}</p><div class="ombres">${Object.entries(CANDIDATS).map(([c, n]) => `<button data-a="ombre" ${e.ecartes?.includes(c) ? 'class="ecarte"' : ''} aria-pressed="${!!e.garde}" aria-label="${e.garde ? n : 'Une ombre'}"><img src="images/portraits/${c}.jpg" alt=""><span>${n}</span></button>`).join('')}</div>
    <details><summary>Défi en famille</summary><p>${e.famille}</p></details><details><summary>Défi pour les parents</summary><div><p>${e.parents[0]}</p><details><summary>Réponse</summary><p>${e.parents[1]}</p></details></div></details><div class="bas">${k('Continuer', 'suite')}</div>`,
  passage: e => `<h1>${e.titre}</h1>${guetteur(e.guetteur)}${e.note ? `<p class="petit">${e.note}</p>` : ''}${k(e.bouton, 'suite')}`,
  fin: e => `<h1>${e.titre}</h1>${guetteur(e.guetteur)}<p class="petit">Fin de l’essai. Le dernier lieu n’est pas encore construit.</p><details><summary>Ce qui est vrai, ce qui est inventé</summary><div><h3>Vrai</h3><ul>${SOURCES.vrai.map(t => `<li>${t}</li>`).join('')}</ul><h3>Inventé pour le jeu</h3><ul>${SOURCES.invente.map(t => `<li>${t}</li>`).join('')}</ul></div></details><button class="s" data-a="recommence">Recommencer</button>`,
};
// Les cinq gestes affichés en haut : va, cherche, prouve, écoute, avance.
const GESTE = { va: 0, cherche: 1, prouve: 2, coche: 2, pile: 2, reponse: 2, raconte: 3, mot: 3, lanterne: 3, face: 3, voisins: 3, cloches: 3, garde: 3, lettres: 3, bateau: 3, noeuds: 3, carnet: 4, passage: 5, fin: 5 }, NOMS = ['Va', 'Cherche', 'Prouve', 'Écoute', 'Avance', 'Gagné'];

function dessine(anime) {
  clearInterval(minuteur);
  if (E.ecran === 'accueil') app.innerHTML = `<div class="plein" style="background-image:url(images/nuit-porte.jpg)"></div><div class="film"><h1>Qui a rouvert la porte ?</h1><p class="txt">En 1576, quelqu’un a sauvé cette ville. Personne ne lui a jamais dit merci.</p>${k('Retrouve-le', 'ouvre')}</div>`;
  else if (E.ecran === 'film') {
    const f = OUVERTURE[E.pas];
    app.innerHTML = f ? `${f.image ? `<div class="plein" style="background-image:url(images/${f.image})"></div>` : ''}<div class="film${f.image ? '' : ' seul'}">${f.t.map(t => `<h1>${t}</h1>`).join('')}${k('Continuer', 'suite')}</div>`
      : `<div class="corps joue"><img class="heros" src="images/portraits/guetteur.jpg" alt="Le guetteur, sous sa capuche, une lanterne à la main"><h2>Je suis le guetteur.</h2><div class="txt"><p>En 1576, je gardais cette ville. Cette nuit-là, j’ai vu une ombre courir. Pas son visage.</p><p>Elle nous a tous sauvés. Je ne quitterai pas mon poste sans lui dire merci. Aide-moi à trouver son nom.</p></div><div class="bas">${k('Je t’aide', 'commence')}</div></div>`;
  } else {
    const e = LIEUX[E.lieu].etapes[E.pas], g = e.geste ?? GESTE[e.type], affiche = e.type === 'fin' || e.type === 'passage';
    app.innerHTML = `<div class="haut"><button data-a="retour" aria-label="Retour">‹</button>${[0, 1, 2, 3, 4].map(i => `<i class="${i <= g ? 'ok' : ''}"></i>`).join('')}<span>${E.lieu + 1} · ${NOMS[g]}</span></div>${affiche ? `<div class="plein" style="background-image:url(images/${e.image});opacity:.45"></div>` : ''}<div class="corps ${e.type}${anime ? ' joue' : ''}" style="position:relative;z-index:1${affiche ? ';justify-content:flex-end' : ''}">${VUES[e.type](e)}</div>`;
    if (e.type === 'lanterne') jeu = lanterne(document.getElementById('lant'), { dire, pas: n => { vus = n; vibre(40); son(n < e.dit.length ? 'fuite' : 'porte'); dire(e.dit[n - 1]); }, reveil: n => { vus = n; vibre([60, 40, 60]); son('erreur', .5); dire(e.reveil); }, fini: () => { trouve = 1; clearInterval(minuteur); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); } });
    if (e.type === 'lettres') jeu = lettres(document.getElementById('lettres'), { trouve: n => { vibre(40); dire(e.dit[n - 1]); }, faux: () => { vibre([40, 60, 40]); dire(e.faux); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); son('clef'); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'noeuds') jeu = noeuds(document.getElementById('noeuds'), { dire, rate: () => { vibre(250); son('erreur', .5); dire(e.rate); }, noeud: n => { vibre(60); son('clef', .5); dire(e.dit[n - 1]); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); son('fuite'); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'bateau') jeu = bateau(document.getElementById('bateau'), { pas: n => { vibre(20); if (e.dit[n - 1]) dire(e.dit[n - 1]); }, choc: () => { vibre([60, 40, 60]); son('erreur', .5); dire(e.choc); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'garde') jeu = veille(document.getElementById('garde'), { dire, passe: n => { vibre(40); dire(e.dit[n - 1]); }, rate: () => { vibre([60, 40, 60]); dire(e.rate); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.type === 'cloches') jeu = cloches(document.getElementById('cloches'), { mot: e.mot, dire, pas: n => { vibre(40); if (e.dit[n - 1]) dire(e.dit[n - 1]); }, faux: () => { vibre([40, 60, 40]); dire(e.faux); }, fini: () => { trouve = 1; clearInterval(minuteur); vibre([60, 40, 120]); dire(e.bravo); document.querySelector('.bas').innerHTML = k('Continuer', 'suite'); scrollTo(0, 0); } });
    if (e.aides && !trouve) minuteur = setInterval(() => { const b = app.querySelector('[data-a=aide]'); if (!b) return clearInterval(minuteur); const n = document.createElement('div'); n.innerHTML = boutonAide(e); if (n.firstChild.textContent !== b.textContent) b.replaceWith(n.firstChild); }, 1000);
  }
  // Pas de retour à la ligne juste avant ? ! : ;
  const w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT); while (w.nextNode()) w.currentNode.data = w.currentNode.data.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
  if (anime) scrollTo(0, 0);
}
function aller(x) {
  Object.assign(E, x); aide = 0; faux = ''; saisie = []; trouve = 0; vus = 0; face = {}; clous = []; coches = []; pile = 1; maison = 0; debut = Date.now(); garde();
  const e = E.ecran === 'film' ? OUVERTURE[E.pas] : E.ecran === 'jeu' ? LIEUX[E.lieu].etapes[E.pas] : 0;
  son(e?.son, e?.son === 'vent' ? .35 : .8); dessine(1);
}
const dire = t => { const d = document.getElementById('dit'); if (d) d.textContent = t; };
const FAIT = {
  ouvre: () => aller({ ecran: 'film', pas: 0 }), commence: () => aller({ ecran: 'jeu', lieu: 0, pas: 0 }),
  suite: () => E.ecran === 'jeu' && !LIEUX[E.lieu].etapes[E.pas + 1] ? aller({ lieu: E.lieu + 1, pas: 0 }) : aller({ pas: E.pas + 1 }),
  retour: () => E.pas ? aller({ pas: E.pas - 1 }) : E.lieu ? aller({ lieu: E.lieu - 1, pas: LIEUX[E.lieu - 1].etapes.length - 1 }) : aller({ ecran: 'film', pas: OUVERTURE.length }),
  recommence: () => { maison = 0; aller(neuf()); }, maison: () => { maison = 1; dessine(); },
  // Dans le jeu de la lanterne, l'aide s'ajoute sans remettre la partie à zéro.
  aide: e => { if (reste(aide)) return; aide++; if (!['lanterne', 'cloches', 'garde', 'lettres', 'bateau', 'noeuds'].includes(e.type)) return dessine(); dire(e.aides[aide - 1]); if (aide === e.aides.length) jeu.eclaire(); const b = app.querySelector('[data-a=aide]'); b.outerHTML = boutonAide(e) || `<button class="s" data-a="eclaire">${e.encore || 'Éclaire-la encore'}</button>`; },
  eclaire: () => jeu.eclaire(),
  choix: (e, i) => { if (+i === e.bon) { vibre(60); return aller({ pas: E.pas + 1 }); } faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); dessine(); },
  ombre: (e, v, b) => { b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', b.textContent); vibre(30); },
  coche: (e, i) => { i = +i; faux = ''; coches = coches.includes(i) ? coches.filter(j => j !== i) : [...coches, i]; vibre(20); dessine(); app.querySelector(`[data-a="coche:${i}"]`).focus({ preventScroll: true }); },
  pile: (e, d) => { pile = Math.min(10, Math.max(1, pile + +d)); faux = ''; vibre(20); dessine(); (app.querySelector(`[data-a="pile:${d}"]:not(:disabled)`) || app.querySelector('[data-a=mesure]')).focus({ preventScroll: true }); },
  mesure: e => { if (pile >= e.bon[0] && pile <= e.bon[1]) { vibre(60); return aller({ pas: E.pas + 1 }); } faux = pile < e.bon[0] ? e.bas : e.haut; vibre([40, 60, 40]); son('erreur', .5); dessine(); },
  valide: e => { if (String([...coches].sort((a, b) => a - b)) === String(e.bon)) { vibre(60); return aller({ pas: E.pas + 1 }); } faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); dessine(); },
  cloue: (e, i) => {
    i = +i; faux = ''; clous = clous.includes(i) ? clous.filter(j => j !== i) : [...clous, i]; vibre(25);
    const reste = e.maisons.map((n, j) => j).filter(j => !e.maisons[j] && !clous.includes(j));
    if (reste.length === 1) { if (reste[0] === e.bon) { trouve = 1; vibre([60, 40, 120]); son('porte'); } else { clous = []; faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); } }
    dessine(); if (trouve) scrollTo(0, 0); else if (!faux) app.querySelector(`[data-a="cloue:${i}"]`).focus({ preventScroll: true });
  },
  demande: (e, i) => { face.dernier = +i; face.lu = [...new Set([...(face.lu || []), +i])]; vibre(20); dessine(); scrollTo(0, 0); },
  ment: () => { face.ment = 1; debut = Date.now(); dessine(); scrollTo(0, 0); },
  phrase: (e, i) => { face.phrase = +i; faux = ''; dessine(); scrollTo(0, 0); }, autre: () => { delete face.phrase; dessine(); },
  preuve: (e, i) => {
    const paires = Array.isArray(e.bon[0]) ? e.bon : [e.bon];
    face.bien = '';
    if (paires.some(([a, b]) => a === face.phrase && b === +i)) { face.vus = [...(face.vus || []), face.phrase]; delete face.phrase; faux = ''; vibre([60, 40, 120]); son('clef'); if (face.vus.length === paires.length) trouve = 1; else face.bien = e.touche; } else { delete face.phrase; faux = e.faux; vibre([40, 60, 40]); son('erreur', .5); }
    dessine(); scrollTo(0, 0);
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
