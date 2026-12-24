// Le récit : tout le scénario et sa mise en scène. Le guetteur raconte, scène par scène.
// Le jeu (jeu/index.html) fournit les règles ; ce fichier fournit les mots. Aucune réponse n'est changée ici.
// s : la scène, une ligne par paragraphe. sx : lignes en plus en mode Enquête (sp : en mode Promenade).
// f : l'indice noté dans le carnet. p : la question qui fait avancer l'enquête.
const LIEUX = [
{ s: ["Halte ! … Tu cherches qui a ouvert la porte ? Alors commençons par celui qui la gardait.",
    "Le 17 janvier, un cavalier s'arrête juste ici. Des lettres lui échappent des mains. Le portier se penche pour les ramasser.",
    "Le cavalier l'a poignardé. Je n'ai même pas eu le temps de crier."],
  f: "Le portier est mort le 17 janvier, au tout début de l'attaque.",
  p: "La porte s'est rouverte cinq jours plus tard. Un mort n'ouvre pas de porte." },
{ s: ["Ils ont surgi l'après-midi même. Une trentaine de cavaliers, à peine.",
    "La porte était ouverte, et plus personne ne la gardait. Ils sont entrés, et la ville était à eux.",
    "Des protestants, en pleine guerre de Religion. Chez nous, on les a appelés les occupants."],
  f: "Les occupants ne sont qu'une trentaine pour tenir toute la ville.",
  p: "Trente hommes, des remparts partout, cinq nuits de garde. Combien de temps tiendront-ils debout ?" },
{ s: ["« Et le capitaine ? Où est le capitaine ? » Absent ! L'homme chargé de défendre la ville n'y était pas.",
    "Le pire, c'est que les cavaliers le savaient. Le portier le leur avait dit, juste avant de mourir."],
  sx: ["Viens, entrons chez lui. Il a laissé trois coffres. Fouille, je regarde ailleurs."],
  f: "Le capitaine était hors de la ville.",
  p: "La porte s'est ouverte de l'intérieur. Lui, il était dehors." },
{ s: ["Les occupants ont enfermé les habitants. Tous, ou presque.",
    "Ceux qui logeaient leurs chefs, eux, allaient et venaient librement. J'en voyais passer un sous mes yeux : un marchand."],
  sx: ["À l'époque, on disait la Grand-Rue. Elle n'a pris le nom de Vauban qu'en 1868.", "Prends ma lanterne. Et rends-la-moi."],
  f: "Les habitants étaient enfermés, sauf ceux qui logeaient les chefs.",
  p: "Pour atteindre la porte, il fallait déjà pouvoir sortir de chez soi." },
{ s: ["Tu entends ? Les cloches. De village en village, elles appellent à l'aide.",
    "Les gens du pays sont arrivés par centaines. En quelques jours, la ville était encerclée.",
    "Mais dedans, les occupants tenaient bon. Ils tenaient même l'église de cette place."],
  f: "Dehors, des centaines de gens encerclent la ville.",
  p: "Ils n'attendaient qu'une chose : que quelqu'un, dedans, leur ouvre." },
{ s: ["Cinq nuits. Cinq nuits sans fermer l'œil.",
    "Dehors, on faisait semblant d'attaquer. Dedans, trente hommes couraient d'un rempart à l'autre. Pour rien.",
    "Leur chef s'appelait Kermassonnet. Il logeait chez un marchand de la ville. Lui aussi tombait de sommeil."],
  f: "Kermassonnet, le chef des occupants, logeait chez un marchand.",
  p: "Un homme épuisé finit toujours par s'endormir. Mais sous quel toit ?" },
{ s: ["Alors, dehors, ils ont tenté le tout pour le tout. Du bois contre la porte, pour la brûler. Des échelles contre le mur, pour passer par-dessus.",
    "Trop courtes, les échelles ! J'ai ri. Pas longtemps.",
    "Au bout du compte, personne n'est entré."],
  f: "Les échelles étaient trop courtes : personne n'est entré de l'extérieur.",
  p: "Si personne n'est entré, c'est que quelqu'un a ouvert de l'intérieur." },
{ s: ["Les occupants gardaient un espoir : des secours, attendus de La Rochelle, par la mer.",
    "Chaque jour, ils guettaient une voile. Chaque jour, le vent soufflait contre eux.",
    "L'horizon est resté vide."],
  f: "Les secours des occupants n'arrivaient pas.",
  p: "Ouvrir la porte, pour un occupant, c'était se livrer à l'ennemi. Qui aurait fait ça ?" },
{ s: ["22 janvier. Kermassonnet n'en peut plus. Il s'allonge, chez le marchand qui le loge."],
  sx: ["Les clefs de la ville ? Il ne les quitte jamais, même pour dormir.", "Tiens, j'ai ramassé ce papier par terre. Il est tout écrasé."],
  sp: ["Les clefs de la ville sont attachées à son bras. Pour les prendre, il faudrait le réveiller. Ou pire.", "Puis la maison est devenue silencieuse."],
  f: "Le chef s'est endormi chez son hôte, les clefs attachées au bras.",
  p: "Pour prendre ces clefs, il fallait être dans la maison. Et ne pas trembler." },
{ s: ["Des pas ! Quelqu'un court vers la porte, les clefs à la main !",
    "Du haut d'une tour, un soldat des occupants l'aperçoit. Il saute du mur. Il le poursuit…",
    "Trop tard. Le pont-levis s'abaisse. La ville est ouverte.",
    "À ton tour. Retrouve la clef qui a tourné dans cette serrure."],
  f: "Le soldat poursuivait le fuyard. La Vigne s'est caché dans le foin. Son domestique a été exécuté des mois plus tard.",
  p: "Un soldat qui poursuit, un chef qui se cache, un serviteur condamné. Il ne reste plus grand monde." },
{ s: ["Je n'avais jamais quitté mes remparts. Avec toi, je veux bien essayer.",
    "La porte rouverte, la ville a fini par en sortir. Le marché s'est installé sur cette place, dans des halles de granite."],
  sx: ["En 1875, un certain Flaubert loge à l'hôtel d'en face."] },
{ s: ["Un pignon sur la rue, une grande cheminée sur le côté. Cette maison a vu passer les sardines, les peintres et les korrigans.",
    "Méfie-toi des korrigans. Ils trichent."] },
{ s: ["Un pilote de Concarneau, consul de Norvège, avait le Nord dans la tête. Il s'est fait bâtir cette maison de bois.",
    "Sous le toit, une grande verrière. C'était pour un peintre."] },
{ s: ["1930. Des gardiens sont laissés sur l'île Saint-Paul, au bout du monde. Le navire promis n'est pas venu.",
    "Ici, il n'y a rien à résoudre. Prends un moment."] },
{ s: ["Après les soldats et les pêcheurs, voici les savants.",
    "Ils étudient la mer depuis le XIXe siècle. Ils n'ont jamais arrêté."] },
{ s: ["Une chapelle pour ceux qui partent. Un phare pour ceux qui rentrent. Une stèle pour les autres.",
    "Allume quelque chose pour ceux qui sont au large."] },
{ s: ["Un trois-mâts russe s'échoue près des Glénan. On récupère ses barils, et on en fait ce quai. C'était en 1904.",
    "Bâtir un quai avec un naufrage… Ça, c'est bien d'ici."] },
];

// Énigmes du mode Enquête : la consigne d'abord, le style ensuite.
const ENQUETE = {
0: { doc: `<p class="pierre acro"><b>R</b>etiens cette date : 17 janvier 1576.<br><b>U</b>n cavalier laisse tomber ses lettres.<br><b>S</b>ans se méfier, le portier se baisse.<br><b>E</b>t le piège se referme.</p>`,
  q: "Comment ont-ils pris la ville ? La réponse tient en quatre lettres. Elles brillent sous tes yeux.",
  h: ["Regarde les lettres jaunes.", "Lis-les de haut en bas.", "Le mot commence par R et finit par E."] },
1: { doc: `<p class="pierre">TEMPUS FUGIT<br>VELUT UMBRA</p><p class="g">« Le temps fuit comme l'ombre. » Attention : un U n'est pas un V.</p>`,
  q: "Cinq lettres de cette devise sont aussi des chiffres romains. Trouve-les, additionne-les, puis règle les roues." },
2: { doc: `<div class="cof"><p><b>Coffre 1</b>L'anneau est rond.</p><p><b>Coffre 2</b>L'anneau n'est pas carré.</p><p><b>Coffre 3</b>L'anneau n'est pas rond.</p></div>`,
  q: "Un seul coffre dit vrai. Quelle forme a l'anneau de la vraie clef, la partie que l'on tient ?" },
3: { q: "Allume la lanterne et fouille le mur. Une seule marque y est gravée deux fois. Laquelle ?" },
4: { q: "Les cloches parlent en code. Compte les animaux de la fontaine et retire ce total à chaque nombre. Puis traduis : A = 1, B = 2, C = 3… Quel est le nom de cette sonnerie d'alarme ?" },
5: { doc: `<div class="cof deux"><p>Le beffroi</p><p>Les remparts</p><p>La fontaine au crocodile</p><p>La chapelle de la Trinité</p><p>Les pointes en pierre sur le mur</p><p>L'église Saint-Guénolé</p><p>L'étage à pans de bois</p><p>Le nom « rue Vauban »</p></div>`,
  q: "De ces huit choses, combien étaient déjà là en 1576 ? La vraie clef a autant de dents." },
6: { doc: `<p class="g">Aujourd'hui, le mur fait 7 mètres de haut. Mais au début du XXe siècle, on a relevé le sol de 50 cm. Les mesures du mur et de l'échelle sont inventées pour l'énigme.</p>`,
  q: "Leur échelle a 20 barreaux, un tous les 30 cm. Combien en manquait-il pour atteindre le haut du mur, en 1576 ?" },
7: { q: "Prends la barre ! Pars du E, en bas à gauche. À chaque étape, avance, puis le vent te pousse d'une case à droite. Touche chaque case où tu arrives : les lettres te donnent la dernière marque de la vraie clef.",
  h: ["N'oublie pas le vent : une case à droite après chaque étape.", "Deuxième étape : depuis N, monte de 2 cases, puis 1 à droite. Tu arrives sur T.", "E, N, T, A… C'est une marque faite au couteau."] },
8: { q: "Les voyelles ont disparu et les mots sont collés. Retrouve la phrase : où sont attachées les clefs ? Un seul mot suffit.",
  h: ["Il manque les A, les E, les I, les O et les U.", "Le message commence par : LES CLEFS…", "LES CLEFS SONT ATTACHÉES À SON…"] },
9: { q: "Neuf clefs, une seule serrure. Relis les trois marques notées dans ton carnet, puis choisis la vraie." },
10: { q: "Cet hôtel avait deux ans quand la Bastille a été prise. En quelle année a-t-il été construit ?", h: ["Il te faut une date d'école.", "La Bastille est prise le 14 juillet 1789.", "1789 moins 2."] },
11: { q: "De quel siècle est cette maison ? Compte les lettres de KORRIGANS, puis celles de SARDINES, et additionne." },
12: { q: "En quelle année a-t-elle été construite ? C'est au XIXe siècle. Deux chiffres identiques se suivent. Les quatre chiffres additionnés font 22." },
14: { q: "Derrière ces murs, il y a un L _ _ _ _ _ _ _ _ _ E. Trouve le mot et compte ses lettres. Ajoute ce nombre à 1848, la date du phare voisin : tu as l'année d'ouverture." },
15: { q: "Devant toi : un phare, une stèle et une chapelle. Un seul existait déjà en 1576. Lequel ?" },
16: { q: "Que contenaient les barils ? Pour lire ce mot, prends l'alphabet à l'envers : A devient Z, B devient Y…", h: ["Écris l'alphabet, puis écris-le à l'envers juste en dessous.", "B devient Y, C devient X.", "X donne C, R donne I, N donne M."] },
};
const PROMENADE = {
0: { q: "Ils entrent le 17 janvier. La porte se rouvre le 22. Combien de jours ont-ils tenu la ville ?" },
3: { q: "La ville est prise en 1576. La Grand-Rue devient la rue Vauban 292 ans plus tard. En quelle année ?" },
9: { q: "Neuf clefs, une seule serrure. Laquelle est la vraie ?" },
};
const SUSPECTS = { portier: "Il gardait la porte.", capitaine: "Il devait défendre la ville.", marchand: "Il loge des occupants chez lui.", vigne: "Un des chefs des occupants.", domestique: "Il suit son maître partout.", soldat: "Il monte la garde pour les occupants." };
const INTRO = [
  ["Concarneau, 17 janvier 1576", "Un cavalier laisse tomber des lettres.", "Le portier se baisse pour les ramasser. Il ne se relèvera pas."],
  ["Le même jour", "Trente hommes prennent la ville.", "Ils s'enferment derrière les remparts. Dehors, tout le pays accourt pour la reprendre."],
  ["Cinq jours plus tard", "La porte s'ouvre. De l'intérieur.", "Quelqu'un a pris les clefs. Quelqu'un a couru dans la nuit."],
];

export function recit(J) {
  const { V, A, L, X, SUS, DEP, JEU, PLUS, IMG, K, P } = J, S = J.S, U = J.U;
  const ancien = { lieu: V.lieu, mission: V.mission, apres: V.apres };
  const moreau = L.map(l => l.m);
  LIEUX.forEach((t, i) => { L[i].m = 0; L[i].r = ''; if (X[i]) delete X[i].r; if (t.f) { L[i].f = t.f; if (X[i]) delete X[i].f; } });
  for (const i in ENQUETE) Object.assign(X[i], ENQUETE[i]);
  for (const i in PROMENADE) Object.assign(L[i], PROMENADE[i]);
  L[0].tri = ["Les pointes en pierre, en haut du mur, qui empêchent de passer", 0, "On les appelle des « dames ». Elles ont été ajoutées en 1844, pour empêcher de marcher sur le mur."];
  L[2].k = "Son anneau, la partie que l'on tient, est carré."; L[7].k = "Sa tige porte une entaille.";
  Object.assign(SUS, { vigne: "La Vigne", domestique: "Le domestique de La Vigne" });
  Object.assign(DEP.portier, { v: "Il est mort ici. C'est moi qui réponds pour lui." });
  DEP.capitaine.l = "À la maison du Gouverneur";
  DEP.domestique.q[1] = ["Et si tu es pris ?", "J'offrirai ma chaîne d'or contre ma vie. Si on me laisse le temps."];
  DEP.soldat.w = "Le pont-levis était déjà baissé. Il est arrivé trop tard.";

  const breton = i => S().lg === 'br' && i < 2;
  // Une scène ne s'anime qu'à son arrivée, pas à chaque redessin.
  let vue = '';
  const anime = c => { const neuve = c !== vue; vue = c; return neuve ? ' joue' : ''; };
  const lignes = (t, d = 0) => t.map((x, j) => `<p style="--d:${(d + j * 0.55).toFixed(2)}s">${x}</p>`).join('');
  const quiEstQui = () => `<ul class="qui">${Object.keys(SUSPECTS).map(k => `<li><b>${SUS[k]}</b> ${SUSPECTS[k]}</li>`).join('')}</ul>`;

  // --- Ouverture
  V.mission = () => {
    if (S().lg === 'br') return ancien.mission();
    const n = U().s || 0, a = anime('intro' + n);
    if (n < INTRO.length) {
      const [t, g, d] = INTRO[n];
      return `<div class="film f${n}${a}" data-a="sl:${n + 1}" style="background-image:url(${n === 1 ? IMG.plan : IMG.nuit})">
        <button class="s passe" data-a="sl:4">Passer</button>
        <div><b class="j">${t}</b><h1>${g}</h1><p>${d}</p></div>
        <div class="points" aria-hidden="true">${INTRO.map((_, j) => `<i class="${j === n ? 'on' : ''}"></i>`).join('')}</div>
        <button class="k" data-a="sl:${n + 1}">Continuer</button></div>`;
    }
    if (n === 3) return `<div class="p${a} suite"><b class="j">Les suspects</b><h1>Ils sont six. Un seul a ouvert.</h1>${quiEstQui()}<div class="bas">${K('Continuer', 'sl:4')}</div></div>`;
    return `<div class="p${a} suite"><div class="veille"><img src="${IMG.garde}" alt=""><div><b class="j">Le guetteur</b>
      <p>« Cette nuit-là, j'étais de garde. J'ai tout vu.</p><p>Je t'emmène sur les lieux, et je te raconte. Mais je ne dénonce personne : le nom, c'est à toi de le trouver. »</p></div></div>
      <h2>Comment veux-tu jouer ?</h2>
      <button class="mode" data-a="debut:1"><b>Enquête</b><span>Des codes à percer. Tu écartes les suspects toi-même.</span></button>
      <button class="mode" data-a="debut:0"><b>Promenade</b><span>Des questions simples, le jeu écarte les suspects pour toi. Idéal avec des enfants.</span></button>
      <details><summary>Jouer à plusieurs</summary><p>Écris les prénoms. À chaque lieu, le jeu dit qui mène.</p><div style="display:grid;gap:8px;margin-top:10px">${[0, 1, 2, 3, 4, 5].map(k => `<input type="text" data-eq="${k}" id="j${k}" maxlength="14" placeholder="Joueur ${k + 1}" aria-label="Prénom du joueur ${k + 1}" value="${J.esc((S().eqp || [])[k] || '')}">`).join('')}</div></details>
      <details><summary>Le vrai et l'inventé</summary><p class="g">L'histoire vient de récits anciens, surtout celui de Jean Moreau, un prêtre catholique de l'époque. Il détestait les protestants : son récit n'est pas neutre. Le guetteur, les énigmes et les interrogatoires sont inventés. Quand on ne sait pas, on te le dit.</p></details>
      <p class="g">Récit violent par moments, conseillé dès 12 ans. L'été, pars avant 10 h ou après 19 h. Attention aux quais et aux pavés mouillés.</p></div>`;
  };
  A.sl = n => { U().s = +n; J.draw(); scrollTo(0, 0); };

  // --- Un lieu : la scène, puis l'énigme, puis ce que l'on gagne
  const titre = i => `<div><b class="j">${i > 9 ? `Arrêt ${i - 9} sur 7` : `Clef ${i + 1} sur 10`}</b><h2>${L[i].n}</h2></div>`;
  function scene(i, fini) {
    const t = LIEUX[i], l = [...t.s, ...((S().m ? t.sx : t.sp) || [])], a = anime('scene' + i);
    const bouton = i === 13 ? K(fini ? 'Retour à la carte' : 'Continuer', fini ? 'go:carte' : 'rien') : fini ? K('Retour', 'relire') : K("Relever l'énigme", 'enigme');
    return `${J.photo(i)}<div class="p${a} recit">${titre(i)}${J.tour(i)}<div class="gd voix${i === 13 ? ' seul' : ''}">${i === 13 ? '' : `<img src="${IMG.face}" alt="Le guetteur">`}<div>${lignes(l, 0.15)}</div></div>
      <div class="bas" style="--d:${(0.3 + l.length * 0.55).toFixed(2)}s">${bouton}${K(i === 13 ? 'Écouter' : 'Écouter le guetteur', 'dire', 's w')}</div></div>`;
  }
  function enigme(i) {
    const h = ancien.lieu(), c = h.indexOf('<p></p>', h.indexOf('</h2>'));
    if (c < 0) return h; // le jeu a changé de forme : on garde son écran
    const e = S().er[i] || 0;
    return `<div class="court">${J.photo(i)}</div><div class="p${anime('enigme' + i)} enigme">${titre(i)}${U().no ? J.bul(J.FAUX[Math.min(2, Math.max(0, e - 1))]) : ''}${h.slice(c + 7).replace(/<\/div>$/, '')}<button class="g lien" data-a="relire">Réécouter la scène</button></div>`;
  }
  V.lieu = () => {
    const s = S(), i = s.i;
    if (breton(i)) return ancien.lieu();
    if (i === 13) return scene(i, s.ok[i]);
    if (U().relire) return scene(i, s.ok[i]);
    if (s.ok[i]) return gain(i);
    return U().enigme ? enigme(i) : scene(i, false);
  };
  A.enigme = () => { U().enigme = 1; U().relire = 0; J.draw(); scrollTo(0, 0); };
  A.relire = () => { const u = U(); if (S().ok[S().i]) u.relire = u.relire ? 0 : 1; else { u.enigme = 0; } J.draw(); scrollTo(0, 0); };

  // Étapes après une bonne réponse : une idée par écran.
  function etapes(i) {
    const s = S(), l = J.G(i), e = [], su = Object.keys(DEP).find(k => DEP[k].i === i);
    e.push(() => i < 10
      ? `<div class="gain">${J.clef(...(i < 9 ? J.CL[i] : J.CL[6]))}<h1>${i === 9 ? "La porte s'ouvre" : 'Clef gagnée'}</h1><p class="g">${J.sceau(i)} sceau${J.sceau(i) > 1 ? 'x' : ''} sur 3. Une erreur ou une aide coûte un sceau.</p></div>${U().rep ? `<p>${U().rep}</p>` : ''}
        <div class="carte"><b class="j">Noté dans ton carnet</b><p>${l.f}</p>${l.k ? `<p><b>Une marque de la vraie clef.</b> ${l.k}</p>` : ''}</div><p class="pense">${LIEUX[i].p}</p>`
      : `<div class="gain"><b class="j">${l.dl}</b><h1 class="date">${l.d}</h1></div>${U().rep ? `<p>${U().rep}</p>` : ''}<p style="text-align:center">Cette date rejoint ton carnet.</p>`);
    if (su) e.push(() => `<div class="gain"><b class="j">Un suspect</b><h1>${SUS[su]}</h1></div><p>${DEP[su].l}. ${DEP[su].v}</p>${s.me[su] ? '<p class="j">Tu as prouvé son mensonge.</p>' : ''}${K(s.vu[su] ? 'Revoir ses réponses' : su === 'portier' ? 'Examiner' : 'Interroger', 'dep:' + su, 's w')}`);
    if (i < 10) e.push(() => { const t = s.tri[i]; return `<div class="gain"><b class="j">Déjà là en 1576 ?</b><h1>${l.tri[0]}</h1></div>${t == null ? `<div class="r">${K('Déjà là', 'tri:1', 's')}${K('Venu après', 'tri:0', 's')}</div>` : `<p><b>${t == l.tri[1] ? 'Bien vu.' : 'Raté.'}</b> ${l.tri[2]}</p>`}`; });
    const x = plus(i);
    // « Pour les curieux » seul ne mérite pas un écran : il rejoint le dernier.
    if (x.startsWith('<details')) { const der = e.pop(); e.push(() => der() + plus(i)); }
    else if (x) e.push(() => `<h1>Envie de rester un peu ?</h1><p>Rien d'obligatoire. L'enquête t'attend.</p>${x}`);
    return e;
  }
  function plus(i) {
    const s = S(), j = JEU[i], pn = 'pose-' + (i + 1); let c = '';
    const po = { 0: "Rejouez la ruse : l'un laisse tomber une lettre, l'autre se baisse.", 6: "Monte la garde devant la porte, l'air méfiant.", 16: "Toute l'équipe, dos au rempart, face à la mer." }[i];
    if (j) c += `<div class="carte"><b class="j">Défi${s.jx[j[0]] ? ' réussi' : ''}</b><h3>${j[1]}</h3><p>${j[2]}</p>${K(s.jx[j[0]] ? 'Rejouer' : 'Jouer', 'jeu:' + j[0], 's w')}</div>`;
    if (po) c += `<div class="carte"><b class="j">Mission photo</b><p>${po}</p>${P[pn] ? `<img src="${P[pn]}" alt="Ta photo">` : ''}${K(P[pn] ? 'Refaire la photo' : 'Prendre la photo', 'pose:' + pn, 's w')}</div>`;
    if (i === 0) c += `<div class="carte"><b class="j">Fais apparaître le guetteur</b><p>Vise la porte avec ton téléphone. Il prend son poste devant toi.</p>${P['pose-18'] ? `<img src="${P['pose-18']}" alt="Le guetteur devant la porte">` : ''}${K('Viser la porte', 'pose:ar', 's w')}${K('Essayer sans photo', 'ar', 's w')}</div>`;
    if (PLUS[i]) { const [a, b] = PLUS[i].split('|'); c += `<details><summary>Pour les curieux</summary><p>${a}</p><p class="g" style="margin-top:8px">Source : ${b}</p>${moreau[i] ? `<p class="g">La scène vient du récit de Jean Moreau, un prêtre catholique qui détestait les protestants. À prendre avec prudence.</p>` : ''}</details>`; }
    return c;
  }
  function gain(i) {
    const e = etapes(i), n = Math.min(U().et || 0, e.length - 1), a = anime('gain' + i + '-' + n);
    if (a) requestAnimationFrame(() => scrollTo(0, 0)); // le jeu fait défiler vers le bas après une bonne réponse
    return `<div class="p${a} suite gagne"><div class="haut"><button class="ic" data-a="go:carte" aria-label="Retour à la carte">${J.ret}</button><b>${L[i].n}</b></div>
      ${e[n]()}<div class="bas"><div class="points" aria-hidden="true">${e.map((_, j) => `<i class="${j === n ? 'on' : ''}"></i>`).join('')}</div>
      ${n < e.length - 1 ? K('Continuer', 'et') : K("Reprendre l'enquête", 'suite')}${n ? '' : '<button class="g lien" data-a="relire">Réécouter la scène</button>'}</div></div>`;
  }
  A.et = () => { U().et = (U().et || 0) + 1; J.draw(); scrollTo(0, 0); };

  const carnet = V.carnet;
  V.carnet = () => carnet().replace('</h1>', `</h1><details><summary>Qui est qui ?</summary>${quiEstQui()}</details>`);
}
