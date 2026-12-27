// Le grand dessin de la nuit du 22 janvier 1576. Il s'éclaire lieu après lieu, et on y touche les gens.
// Une ombre s'y promène. Une fois le coupable trouvé, on voit son visage et on refait son chemin, de la chambre à la porte.
// Dessin d'ambiance : ni le vrai plan, ni les vraies maisons. Les petites scènes sont inventées autour du récit.
const L = 1800, H = 900, JAUNE = '#f2b90f';
let graine = 7;
const hasard = () => (graine = (graine * 16807) % 2147483647) / 2147483647;

// Ce que chaque lieu du jeu éclaire : [x, y, rayon]
const ZONES = [[118, 590, 175], [322, 385, 130], [450, 715, 150], [700, 535, 205], [985, 540, 150], [1270, 740, 215], [880, 205, 190], [1660, 520, 185], [1235, 395, 175], [365, 560, 150]];

// --- Bâtiments
const pierre = (x, y, w, h, c, t) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`; for (let j = 0; j * 13 < h; j++) s += `<path d="M${x} ${y + j * 13}h${w}" stroke="${t}" stroke-width="1.5" stroke-dasharray="${17 + j % 3 * 5} 2" stroke-dashoffset="${j * 9}"/>`; return s; };
function mur(pts, h, c, t) { // pan de mur entre des points, avec ses créneaux
  let s = '';
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = pts[i - 1], [x, y] = pts[i], n = Math.max(2, Math.round(Math.abs(x - a) / 24));
    s += `<path d="M${a} ${b}L${x} ${y}v${h}L${a} ${b + h}z" fill="${c}"/>`;
    for (let k = 1; k * 14 < h; k++) s += `<path d="M${a} ${b + k * 14}L${x} ${y + k * 14}" stroke="${t}" stroke-width="1.5" stroke-dasharray="${19 + k % 3 * 5} 2"/>`;
    for (let k = 0; k < n; k++) { const u = (k + .2) / n, v = (k + .75) / n; s += `<path d="M${a + (x - a) * u} ${b + (y - b) * u + 1}v-12L${a + (x - a) * v} ${b + (y - b) * v - 11}v12z" fill="${c}"/>`; }
  }
  return s;
}
const tour = (x, y, r, h, c = '#66747a') => { const e = r * .34; let s = `<path d="M${x - r} ${y - h}v${h}a${r} ${e} 0 0 0 ${2 * r} 0v-${h}z" fill="${c}"/><path d="M${x + r * .35} ${y - h}v${h + e * .9}q${r * .5}-3 ${r * .65}-${e * .9}v-${h}z" fill="#000" opacity=".22"/>`;
  for (let k = 1; k * 15 < h; k++) s += `<path d="M${x - r} ${y - h + k * 15}a${r} ${e} 0 0 0 ${2 * r} 0" fill="none" stroke="#3a464b" stroke-width="1.5" stroke-dasharray="17 2"/>`;
  for (let k = 0; k < 7; k++) { const a = Math.PI * (k + .5) / 7; s += `<rect x="${x - Math.cos(a) * r - r * .12}" y="${y - h + Math.sin(a) * e - 12}" width="${r * .24}" height="14" fill="${c}"/>`; }
  return s + `<ellipse cx="${x}" cy="${y - h}" rx="${r}" ry="${e}" fill="#48555a"/><path d="M${x - 3} ${y - h * .55}h6v15h-6z" fill="#12181b"/>`; };
const TOITS = ['#3b4a55', '#46424a', '#51433a', '#3a4a48'], MURS = ['#8a8372', '#7d7f78', '#94866b', '#76797a', '#8b7a66'];
const fen = (x, y, on) => `<rect x="${x}" y="${y}" width="15" height="18" fill="${on ? JAUNE : '#1b2327'}" stroke="#3c342a" stroke-width="2.5"/><path d="M${x + 7.5} ${y}v18" stroke="#3c342a" stroke-width="2"/>`;
// x, y : pied de la façade à gauche. barre : porte clouée de planches
function maison(x, y, w, h, { barre = 0, nu = 0, on = 0 } = {}) {
  const k = Math.floor(hasard() * 20), t = TOITS[k % 4], m = MURS[k % 5], p = w * .52;
  let s = `<path d="M${x} ${y}v-${h}l${w / 2}-${p} ${w / 2} ${p}v${h}z" fill="${m}"/><path d="M${x - 6} ${y - h + 7}L${x + w / 2} ${y - h - p - 5}l${w / 2 + 6} ${p + 12}v-11l-${w / 2 + 6}-${p + 9}L${x - 6} ${y - h - 4}z" fill="${t}"/><path d="M${x + w} ${y}v-${h}l-13-${p * .27}v${h + p * .27}z" fill="#000" opacity=".16"/>`;
  if (k % 2) s += `<path d="M${x + 3} ${y - h}h${w - 6}M${x + w / 2} ${y - h}v-${p - 8}M${x + 3} ${y - h * .52}h${w - 6}" stroke="#5a4632" stroke-width="4"/>`;
  s += fen(x + w * .2, y - h + 9, on & 1) + fen(x + w * .62, y - h + 9, on & 2);
  if (nu) return s;
  const d = x + w * (k % 3 ? .54 : .16);
  return s + `<path d="M${d} ${y}v-36q11-9 22 0v36z" fill="#4c3420"/>` + (barre ? `<path d="M${d - 5} ${y - 29}l32 10M${d - 5} ${y - 9}l32-10" stroke="#b79a6a" stroke-width="5"/>` : '');
}
const tonneau = (x, y) => `<path d="M${x - 11} ${y - 30}h22q7 15 0 30h-22q-7-15 0-30z" fill="#8a5d33"/><path d="M${x - 13} ${y - 22}h26M${x - 13} ${y - 8}h26" stroke="#3f3a36" stroke-width="3"/>`;
const flamme = (x, y, e = 1) => `<circle cx="${x}" cy="${y - 9 * e}" r="${30 * e}" fill="${JAUNE}" opacity=".16"/><path d="M${x} ${y}q-${9 * e}-${9 * e} 0-${22 * e} ${9 * e} ${13 * e} 0 ${22 * e}z" fill="${JAUNE}"/><path d="M${x} ${y}q-${4 * e}-${5 * e} 0-${11 * e} ${4 * e} ${6 * e} 0 ${11 * e}z" fill="#fff0b0"/>`;

// --- Personnages : environ 58 de haut, les pieds en (0, 0)
const PEAU = '#d3a17a', COIFFES = {
  nu: '<path d="M-8-47q0-11 8-11t8 11q-8-5-16 0z" fill="#4a2e1a"/>', bonnet: '<path d="M-9-48q0-11 9-11t9 11z" fill="#1d1b26"/><path d="M-10-49h20v4h-20z" fill="#33303f"/>',
  casque: '<path d="M-9-47q0-14 9-15 9 1 9 15z" fill="#aab6bb"/><path d="M-14-46q14-7 28 0z" fill="#7f8c92"/>', chapeau: '<path d="M-8-48q0-11 8-11t8 11z" fill="#182229"/><path d="M-15-47q15-6 30 0-15 5-30 0z" fill="#22303a"/>',
  plume: '<path d="M-8-48q0-11 8-11t8 11z" fill="#182229"/><path d="M-15-47q15-6 30 0-15 5-30 0z" fill="#22303a"/><path d="M-6-52q-16-3-14-17 13 2 16 15z" fill="#c23f2e"/>', capuche: '<path d="M-11-40q-2-21 11-22 13 1 11 22l-5-3q0-10-6-10t-6 10z" fill="#39464c"/>', paille: '<path d="M-7-48q0-9 7-9t7 9z" fill="#b39452"/><path d="M-16-47h32v4h-32z" fill="#c9a961"/>' };
const objets = { pique: '<path d="M15 2V-72" stroke="#6b4a2b" stroke-width="3"/><path d="M15-84l5 13H10z" fill="#d5dde0"/>', fourche: '<path d="M15 2V-62M8-76v10q7 8 14 0v-10M15-76v14" stroke="#8a6a42" stroke-width="3" fill="none"/>',
  torche: '<path d="M13-24l5-20" stroke="#6b4a2b" stroke-width="4"/>' + flamme(19, -43, .7), lanterne: '<path d="M13-30v7" stroke="#aeb8bc" stroke-width="2"/><circle cx="13" cy="-15" r="20" fill="#f2b90f" opacity=".2"/><rect x="8" y="-23" width="10" height="15" fill="#ffd65a" stroke="#aeb8bc" stroke-width="2"/>', clefs: `<g fill="none" stroke="${JAUNE}" stroke-width="2.6"><circle cx="15" cy="-27" r="5"/><path d="M14-22l-3 12M17-22l3 12M11-12h4M18-12h4"/></g>` };
function gens(x, y, { c = '#5a4a3a', b = '#33291f', t = 'nu', o = '', pose = 'debout', dos = 0, e = 1 } = {}) {
  const jambes = { debout: 'M-4-20L-5-1M4-20L5-1', court: 'M-3-20L-14-11-22-15M3-20L14-10 10 0' }[pose], bras = pose === 'court' ? 'M-6-35L-17-27-13-18M6-35L17-30 20-38' : o ? 'M-7-34L-9-20M7-34L14-26' : 'M-7-34L-9-20M7-34L9-20';
  return `<g transform="translate(${x} ${y}) scale(${dos ? -e : e} ${e})"><ellipse cy="1" rx="14" ry="4" fill="#000" opacity=".3"/><path d="${jambes}" stroke="${b}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M-8-37q8-5 16 0l3 21H-11z" fill="${c}"/><path d="${bras}" stroke="${c}" stroke-width="5.5" stroke-linecap="round" fill="none"/><circle cy="-46" r="8" fill="${PEAU}"/><circle cx="4" cy="-46" r="1.3" fill="#20140c"/>${COIFFES[t]}${objets[o] || ''}</g>`;
}
const SOLDAT = { c: '#7b4630', t: 'casque' };

// Ceux qu'on peut toucher : [lieu, x, y (milieu), dessin, ce que dit le guetteur]
const GENS = {
  foule: [0, 52, 560, [[20, 566, 'paille', 'fourche'], [50, 560, 'nu', 'pique'], [84, 566, 'paille', ''], [30, 596, 'bonnet', 'torche'], [66, 600, 'nu', 'fourche']].map(([x, y, t, o], i) => gens(x, y, { t, o, c: ['#6a5a3c', '#4f5a48', '#725040', '#5b5048', '#4a5560'][i] })).join(''), "Ceux du dehors. Des centaines, dans le noir, sans un bruit. Ils attendent."],
  capitaine: [0, 74, 676, gens(74, 706, { c: '#77858c', t: 'plume', dos: 1 }), "Tiens, notre capitaine. Dehors. Comme d'habitude."],
  lettre: [0, 192, 616, '<path d="M180 612l20-6 6 13-20 7z" fill="#efe6cb"/><path d="M180 612l15 4 5-10" fill="none" stroke="#8b7748" stroke-width="1.6"/>', "Le courrier du premier jour. Personne ne l'a ramassé."],
  moi: [1, 322, 330, gens(322, 356, { c: '#39464c', b: '#222c30', t: 'capuche', o: 'lanterne' }), "Ça, c'est moi ! J'étais là-haut. J'ai tout vu, je te l'ai dit."],
  coffres: [2, 438, 752, [410, 446].map((x, i) => `<path d="M${x} 770v-19h30v19z" fill="#7d5530"/><path d="M${x} 751l${i ? 4 : -4}-14h30l${i ? -4 : 4} 14z" fill="#9a6d3f"/><path d="M${x + 13} 753h5v7h-5z" fill="${JAUNE}"/>`).join(''), "Les coffres du capitaine. Et la chambre, au-dessus : vide."],
  chat: [2, 520, 640, '<path d="M508 650q-2-17 9-18l2-8 5 6 6-5 1 10q4 8-3 15z" fill="#11171a"/><path d="M508 650q-12-2-11-15" stroke="#11171a" stroke-width="4" fill="none"/><circle cx="521" cy="633" r="1.6" fill="#f2b90f"/><circle cx="527" cy="633" r="1.6" fill="#f2b90f"/>', "Un chat. Lui aussi, il a tout vu. Et lui non plus, il ne dira rien."],
  enfermes: [3, 636, 417, '<circle cx="628" cy="420" r="6" fill="#d3a17a"/><circle cx="643" cy="423" r="5" fill="#d3a17a"/><path d="M622 416q6-9 12 0z" fill="#e8dcc4"/>', "Une famille, enfermée depuis cinq jours. Regarde la porte : ils ne pouvaient pas sortir."],
  dormeur: [3, 566, 465, `<g transform="rotate(-7 566 490)">${gens(566, 490, { ...SOLDAT, o: 'pique' })}</g><text x="582" y="428" font-size="17" font-weight="700" font-family="sans-serif" fill="#dfe6e8">Zz</text>`, "Un cavalier de garde. Cinq nuits sans dormir. Celui-là ronfle debout."],
  ronde: [3, 716, 560, gens(700, 588, { ...SOLDAT, o: 'lanterne', dos: 1 }) + gens(738, 592, { ...SOLDAT, c: '#63503a', dos: 1 }), "La ronde. Deux gars pour toute la rue, et ils regardent leurs pieds."],
  vigne: [4, 942, 552, gens(942, 580, { c: '#24343f', t: 'plume' }), "La Vigne, avec sa belle plume. Il cherche déjà où se cacher."],
  foin: [4, 1034, 566, '<path d="M1000 588q4-42 36-44 32 4 36 44z" fill="#b8923f"/><path d="M1010 580l8-22M1026 584l3-32M1044 582l-2-30M1058 582l-7-24" stroke="#8a6a25" stroke-width="2.5"/>', "Du foin. Retiens-le bien, ce tas de foin."],
  coureurs: [5, 1220, 710, gens(1190, 742, { ...SOLDAT, pose: 'court', o: 'torche' }) + gens(1246, 748, { ...SOLDAT, c: '#63503a', pose: 'court' }), "Encore une alerte pour rien. Ils courent, ils courent…"],
  assis: [5, 1392, 728, '<path d="M1380 750q-8-26 10-30 14 2 14 18l18 10-3 6z" fill="#7b4630"/><circle cx="1391" cy="712" r="8" fill="#d3a17a"/><path d="M1382 711q0-14 9-15 9 1 9 15z" fill="#aab6bb"/><path d="M1377 712q14-7 28 0z" fill="#7f8c92"/>', "Lui, il s'est assis « juste cinq minutes ». On connaît."],
  echelle: [6, 780, 172, gens(766, 200, { c: '#6a5a3c', t: 'paille' }) + '<path d="M790 202l6-44M806 203l6-44M792 191l16 1M794 179l16 1M795 168l16 1" stroke="#b58a52" stroke-width="4"/>', "L'échelle. Tu as vu le mur ? Tu as vu l'échelle ? Voilà."],
  feu: [6, 948, 172, '<path d="M920 196l54-11M922 184l50 12" stroke="#5e4126" stroke-width="7" stroke-linecap="round"/>' + flamme(938, 186, 1.2) + flamme(956, 186, 1), "Le bois, contre la porte au Vin. Ça a fait beaucoup de fumée. C'est tout."],
  domestique: [7, 1640, 510, gens(1640, 538, { c: '#5a5b48', t: 'bonnet' }) + `<path d="M1634 504q6 7 12 0" stroke="${JAUNE}" stroke-width="2.4" fill="none"/>`, "Le domestique de La Vigne. Il cherche un bateau, là-bas. Il va chercher longtemps."],
  bateau: [7, 1748, 412, '<path d="M1712 424h74l-12 18h-50z" fill="#5e4128"/><path d="M1748 424v-54" stroke="#5e4128" stroke-width="4"/><path d="M1746 374q-32 16-28 42h28z" fill="#d8ceb2"/><path d="M1796 374h-34M1800 390h-24" stroke="#b9cbd2" stroke-width="2.6" stroke-linecap="round"/>', "Les secours de La Rochelle, comme les cavaliers les rêvaient. Le vent les repousse."],
  chef: [8, 1212, 408, '<path d="M1166 436h104v7h-104zM1166 412h6v34h-6zM1264 424h6v22h-6z" fill="#4a3018"/><path d="M1172 424h92v13h-92z" fill="#c9c2b0"/><path d="M1190 426q12-19 42-18 26 1 32 20z" fill="#7a352c"/><circle cx="1184" cy="419" r="8" fill="#d3a17a"/><path d="M1176 418q1-9 9-9 6 0 8 6-9-2-11 8z" fill="#3a2415"/><path d="M1180 420h6" stroke="#20140c" stroke-width="1.6"/><text x="1188" y="400" font-size="15" font-weight="700" font-family="sans-serif" fill="#dfe6e8">Zz</text>', "Kermassonnet, le chef. Il dort chez le marchand, les clefs attachées au bras."],
  sauteur: [9, 412, 478, `<g transform="rotate(14 412 500)">${gens(412, 502, { ...SOLDAT, pose: 'court', dos: 1 })}</g><path d="M398 440q-3-12 0-22M424 438q3-12 2-22" stroke="#dfe6e8" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, "Le soldat ! Il saute du mur, carrément. Il a vu quelqu'un."],
};
// Le chemin du coupable : [lieu, x, y des pieds, pose, avec les clefs, question du guetteur, ce qu'il dit après]
const CHEMIN = [
  [8, 1286, 446, 'debout', 0, "Au début, il est dans une chambre.", "Le chef dort. Le Bris l'a tué, et il a pris les clefs."],
  [8, 1118, 474, 'debout', 1, "Il sort de chez lui.", "Personne ne l'arrête. Il héberge un chef, il a le droit de sortir."],
  [3, 846, 508, 'debout', 1, "Il prend la grande rue. Cherche près des tonneaux.", "La ronde lui tourne le dos. Il attend, et il repart."],
  [3, 618, 500, 'debout', 1, "Il longe les maisons.", "Un garde qui ronfle. Il passe devant, sur la pointe des pieds."],
  [9, 462, 562, 'court', 1, "Là, on l'a vu !", "Le soldat saute du mur. Alors il court."],
  [9, 366, 606, 'court', 1, "Il arrive à la porte.", "Il ouvre. Et tout le pays entre."],
];
const passant = ([, x, y, pose, clefs], j, connu) => `<g class="q" data-q="c${j}" role="button" tabindex="0" aria-label="${connu ? 'Un homme' : 'Une ombre'}">${connu ? gens(x, y, { c: '#8a5a30', b: '#2a2430', t: 'bonnet', o: clefs ? 'clefs' : '', pose, dos: 1 }) : `<g class="omb">${gens(x, y, { c: '#000', b: '#000', t: 'bonnet', pose, dos: 1 })}</g>`}<circle cx="${x}" cy="${y - 28}" r="37" fill="transparent"/></g>`;

function ville() {
  graine = 7;
  let s = `<rect width="${L}" height="${H}" fill="#1f3a46"/>`;
  for (let i = 0; i < 150; i++) s += `<path d="M${hasard() * L} ${20 + hasard() * 860}q10-5 20 0t20 0" stroke="#4b7280" stroke-width="2.4" fill="none" opacity=".6"/>`;
  // La rive et le pont, la vasière au nord, la rive du Passage
  s += '<path d="M0 470q70 10 96 70t30 170Q90 780 0 790z" fill="#4e5a41"/><path d="M100 588l190-20v36l-190 26z" fill="#8a7a5e"/><path d="M118 584v46M150 582v44M182 578v44M214 574v44M246 571v40" stroke="#5d5140" stroke-width="3"/><path d="M640 250q60-90 260-96t240 80v40H640z" fill="#5a5f4c"/>';
  // Le sol de la ville et le mur du nord, vu de l'intérieur
  s += '<path d="M262 430Q420 300 640 262L900 236l330 6 260 60 128 128 10 130-90 130-250 80-330 24-280-10-220-60-108-130z" fill="#77705c"/>';
  s += mur([[262, 420], [420, 316], [630, 252]], 62, '#58666c', '#3a464b') + mur([[630, 252], [900, 226], [1230, 232]], 62, '#5c6a70', '#3a464b') + mur([[1230, 232], [1490, 292], [1606, 410]], 62, '#58666c', '#3a464b');
  s += tour(630, 322, 42, 104) + tour(870, 296, 40, 112) + '<path d="M908 292v-36q17-14 34 0v36z" fill="#2a1d12"/><path d="M908 268h34M925 250v42" stroke="#5e4126" stroke-width="3"/>' + tour(1490, 366, 38, 100) + tour(1604, 476, 36, 96);
  // La rue, la place
  s += '<path d="M300 548q180-44 520-32t420 6 420 14l-4 42q-200-14-420-10t-420 4-516 16z" fill="#978d74"/><ellipse cx="990" cy="556" rx="150" ry="44" fill="#978d74"/>';
  for (let i = 0; i < 90; i++) s += `<path d="M${330 + hasard() * 1290} ${530 + hasard() * 34}h9" stroke="#7a715b" stroke-width="2.4" stroke-linecap="round"/>`;
  // Maisons du fond, puis de la rue côté nord
  for (const [x, y, w, h] of [[470, 408, 78, 44], [556, 396, 72, 46], [700, 384, 80, 48], [786, 380, 74, 44], [1010, 366, 80, 44], [1340, 398, 82, 46], [1430, 420, 76, 42]]) s += maison(x, y, w, h, { nu: 1, on: 0 });
  s += maison(466, 484, 84, 66, { barre: 1 }) + maison(594, 482, 92, 70, { barre: 1, on: 1 }) + maison(696, 484, 80, 60, { barre: 1 }) + maison(762 + 22, 482, 86, 66, { barre: 1 });
  // L'église, sur le côté de la place
  s += pierre(900, 380, 120, 102, '#8d8b7e', '#6b6a60') + '<path d="M890 384l70-62 70 62z" fill="#3b4a55"/>' + pierre(946, 268, 30, 70, '#8d8b7e', '#6b6a60') + '<path d="M940 270l21-44 21 44z" fill="#2f3c46"/><path d="M961 226v-18M954 214h14" stroke="#c9c2a5" stroke-width="3"/><path d="M952 290q9-10 18 0v14h-18z" fill="#1b2327"/><path d="M957 300q0-9 4-9t4 9z" fill="#f2b90f"/><path d="M944 482v-40q16-20 32 0v40z" fill="#3d2a1a"/><circle cx="960" cy="410" r="11" fill="#f2b90f" opacity=".85"/><path d="M960 399v22M949 410h22" stroke="#5c5a50" stroke-width="2.5"/>';
  // La maison du marchand, ouverte comme une maison de poupée
  s += '<path d="M1140 474V350l90-74 90 74v124z" fill="#8b7a66"/><path d="M1130 358l100-86 100 86v-13l-100-88-100 88z" fill="#51433a"/><path d="M1150 452v-96l80-62 80 62v96z" fill="#3b2c20"/><path d="M1150 446h160v8h-160z" fill="#6b4d30"/><path d="M1150 356h160" stroke="#5a4632" stroke-width="5"/><circle cx="1262" cy="352" r="70" fill="#f2b90f" opacity=".12"/><path d="M1244 372h30v4h-30zM1256 376h5v14h-5z" fill="#7d5530"/><rect x="1255" y="356" width="7" height="16" fill="#e9dfbf"/>' + flamme(1258, 356, .55) + '<path d="M1100 392h42M1112 392v7" stroke="#3a2a1a" stroke-width="4"/><g transform="translate(-4 34)"><path d="M1106 366h20q6 11 0 22h-20q-6-11 0-22z" fill="#a8743f"/><path d="M1104 372h24M1104 382h24" stroke="#33291f" stroke-width="2.6"/></g>';
  s += maison(1352, 490, 88, 62, { barre: 1 }) + maison(1452, 496, 82, 58, { barre: 1 });
  s += tonneau(872, 508) + tonneau(898, 514);
  return s;
}
function devant() {
  let s = '';
  // Maisons côté sud : on en voit surtout les toits
  for (const [x, y, w, h] of [[590, 700, 86, 48], [688, 706, 80, 46], [780, 712, 90, 50], [884, 716, 78, 46], [1072, 704, 82, 46], [1404, 660, 78, 44], [1494, 636, 72, 40]]) s += maison(x, y, w, h, { nu: 1 });
  // La maison du capitaine : porte ouverte, chambre vide
  s += '<path d="M392 772v-96l72-60 72 60v96z" fill="#94866b"/><path d="M383 682l81-70 81 70v-13l-81-71-81 71z" fill="#46424a"/><path d="M400 676h128v34H400z" fill="#d1c4a0"/><path d="M400 676h128M400 710h128M430 676v34M464 676v34M498 676v34M402 708l26-30M526 708l-26-30" stroke="#5a4632" stroke-width="4"/><path d="M400 772v-52h100v52z" fill="#3b2c20"/><path d="M508 772v-44h20v44z" fill="#4c3420"/>';
  // La poudre et les munitions du rempart sud : un tas de boulets
  s += [0, 1, 2, 3].map(i => `<circle cx="${1290 + i * 13}" cy="746" r="7" fill="#2b3438"/>`).join('') + [0, 1, 2].map(i => `<circle cx="${1296 + i * 13}" cy="735" r="7" fill="#364146"/>`).join('') + '<circle cx="1309" cy="724" r="7" fill="#43515a"/>';
  return s;
}
function remparts() { // le mur du sud, vu de dehors
  return mur([[318, 712], [430, 790], [650, 806]], 58, '#6b7a80', '#46545a') + mur([[650, 806], [930, 810], [1120, 796]], 58, '#6f7e84', '#46545a') + mur([[1120, 796], [1390, 764], [1560, 660]], 58, '#6b7a80', '#46545a') + mur([[1560, 640], [1590, 560]], 56, '#6b7a80', '#46545a')
    + tour(650, 872, 44, 96, '#73828a') + tour(1110, 864, 44, 98, '#73828a') + tour(1540, 742, 66, 92, '#73828a')
    // La cale du Passage
    + '<path d="M1600 520l120 30v26l-124 4z" fill="#8a8574"/><path d="M1626 530l-4 46M1656 538l-3 39M1688 545l-2 32" stroke="#625e51" stroke-width="3"/>'
    // L'entrée : deux tours, la porte, le pont-levis baissé
    + tour(292, 470, 46, 112, '#73828a') + pierre(248, 474, 84, 100, '#6b7a80', '#46545a') + '<path d="M248 474v-13h15v13M276 474v-13h15v13M304 474v-13h15v13" fill="#6b7a80"/><path d="M264 600v-66q26-32 52 0v66z" fill="#d79c18"/><path d="M272 600v-62q18-24 36 0v62z" fill="#f7d774" opacity=".7"/><path d="M262 520L236 572M318 520l-60 60" stroke="#20160a" stroke-width="3" stroke-dasharray="6 3"/><path d="M232 576l84-10v36l-84 8z" fill="#6b4d2c"/><path d="M252 574v34M274 571v34M296 568v34" stroke="#3a2814" stroke-width="3"/>' + tour(300, 716, 46, 100, '#73828a');
}
const cible = (k, [, x, y, d, t]) => `<g class="q" data-q="${k}" role="button" tabindex="0" aria-label="Regarder de plus près">${d}<circle cx="${x}" cy="${y}" r="38" fill="transparent"/></g>`;

// etat : { ok, trouve (coupable connu), vus, fini } ; sauve(vus, fini)
export function nuit(Z, fleche, visage, etat, sauve) {
  const connu = etat.trouve, vus = { ...etat.vus }, clair = i => connu || etat.ok[i];
  const dessus = Object.entries(GENS).filter(([k, g]) => clair(g[0]) && g[2] > 600 && k !== 'lettre'), dessous = Object.entries(GENS).filter(([k, g]) => clair(g[0]) && !dessus.some(d => d[0] === k));
  const total = Object.keys(GENS).length, nb = ZONES.filter((_, i) => clair(i)).length;
  Z.innerHTML = `<div class="nu"><div class="nu-h"><button class="ic" data-a="zx" aria-label="Fermer">${fleche}</button><b>La nuit du 22 janvier</b><button class="ic nu-z" aria-label="Agrandir le dessin" aria-pressed="false"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg></button></div>
    <div class="nu-v" tabindex="0" aria-label="Dessin de la ville, à faire glisser"><svg class="nu-s" viewBox="0 0 ${L} ${H}"><defs><radialGradient id="nug"><stop offset=".55" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="num" maskUnits="userSpaceOnUse" x="0" y="0" width="${L}" height="${H}"><rect width="${L}" height="${H}" fill="#fff"/>${ZONES.map(([x, y, r], i) => clair(i) ? `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#nug)"/>` : '').join('')}</mask></defs>
      ${ville()}<g class="nu-a"></g>${devant()}${remparts()}<g class="nu-b"></g><rect width="${L}" height="${H}" fill="#0a1624" opacity="${connu ? .3 : .2}" pointer-events="none"/><rect width="${L}" height="${H}" fill="#070c10" opacity="${connu ? .5 : .93}" mask="url(#num)" pointer-events="none"/><path class="nu-t" fill="none" stroke="${JAUNE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 16"/></svg></div>
    <div class="nu-d"><div class="gd voix"><img src="${visage}" alt="Le guetteur"><div><p role="status"></p></div></div><div class="nu-k"></div></div></div>`;
  const V = Z.querySelector('.nu-v'), S = Z.querySelector('.nu-s'), T = Z.querySelector('[role=status]'), K = Z.querySelector('.nu-k'), loupe = Z.querySelector('.nu-z'), trait = Z.querySelector('.nu-t');
  Z.querySelector('.nu-a').innerHTML = dessous.map(([k, g]) => cible(k, g)).join('') + CHEMIN.map((c, j) => clair(c[0]) ? passant(c, j, connu) : '').join('');
  Z.querySelector('.nu-b').innerHTML = dessus.map(([k, g]) => cible(k, g)).join('');
  const dire = t => { T.textContent = t; };
  const montrer = (x, y, doux) => V.scrollTo({ left: x / L * S.clientWidth - V.clientWidth / 2, top: y / H * S.clientHeight - V.clientHeight / 2, behavior: doux && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'auto' });
  let etape = connu ? 0 : -1;
  const compte = () => { const n = Object.keys(vus).filter(k => GENS[k]).length; return `<span class="g">${n} sur ${total} trouvés${nb < 10 ? `. ${nb} ${nb > 1 ? 'lieux éclairés' : 'lieu éclairé'} sur 10.` : '.'}<br>Dessin et petites scènes imaginés.</span>`; };
  const pied = () => {
    if (etape < 0) K.innerHTML = compte();
    else if (etape < CHEMIN.length) K.innerHTML = `<span class="g">Étape ${etape + 1} sur ${CHEMIN.length}</span><button class="s" type="button">Montre-moi</button>`;
    else K.innerHTML = `${compte()}<button class="s" type="button">Refaire le chemin</button>`;
  };
  const tracer = () => trait.setAttribute('d', CHEMIN.slice(0, etape).map(([, x, y], i) => `${i ? 'L' : 'M'}${x} ${y + 8}`).join(''));
  const trouver = j => {
    const c = CHEMIN[j]; if (j) window.sonFuite?.(); etape++; tracer(); S.querySelector(`[data-q=c${j}]`).classList.add('vu'); try { navigator.vibrate?.(40); } catch (e) {}
    if (etape < CHEMIN.length) dire(`${c[6]} ${CHEMIN[etape][5]}`);
    else { dire(`${c[6]} Voilà. Cette nuit-là, j'ai tout vu. Et maintenant, toi aussi.`); sauve(vus, 1); }
    pied();
  };
  const toucher = k => {
    if (GENS[k]) { vus[k] = 1; sauve(vus, 0); S.querySelector(`[data-q=${k}]`).classList.add('vu'); dire(GENS[k][4] + (etape >= 0 && etape < CHEMIN.length ? ' Mais ce n\'est pas lui.' : '')); return pied(); }
    const j = +k.slice(1);
    if (etape < 0) return dire("Tiens, une ombre. Je l'ai vue aussi, cette nuit-là. Mais j'ai promis : je ne te dirai pas qui c'est.");
    if (j === etape) return trouver(j);
    dire(j < etape ? 'Là, on y est déjà passés.' : `C'est bien lui, mais c'est plus tard. ${CHEMIN[etape][5]}`);
  };
  S.onclick = e => { const g = e.target.closest('.q'); if (g) toucher(g.dataset.q); };
  S.onkeydown = e => { const g = e.target.closest('.q'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toucher(g.dataset.q); } };
  K.onclick = e => {
    if (!e.target.closest('button')) return;
    if (etape < CHEMIN.length) return montrer(CHEMIN[etape][1], CHEMIN[etape][2] - 30, 1);
    etape = 0; tracer(); S.querySelectorAll('[data-q^=c].vu').forEach(g => /^c\d$/.test(g.dataset.q) && g.classList.remove('vu')); dire(CHEMIN[0][5]); pied(); montrer(1235, 400, 1);
  };
  loupe.onclick = () => { const x = (V.scrollLeft + V.clientWidth / 2) / S.clientWidth * L, y = (V.scrollTop + V.clientHeight / 2) / S.clientHeight * H, g = S.classList.toggle('grand'); loupe.setAttribute('aria-pressed', g); montrer(x, y); };
  Object.keys(vus).forEach(k => S.querySelector(`[data-q=${k}]`)?.classList.add('vu'));
  Z.showModal();
  const der = [...ZONES.keys()].filter(clair).pop();
  dire(connu ? `Maintenant, tu sais qui c'est. Refais son chemin avec moi. ${CHEMIN[0][5]}` : nb ? 'Fais glisser le dessin, et touche les gens. Chaque clef que tu gagnes éclaire un coin de la ville.' : 'Il fait tout noir. Gagne ta première clef, et un coin de la ville va s\'éclairer.');
  pied(); montrer(...(connu ? [985, 480] : ZONES[der ?? 0]));
}
