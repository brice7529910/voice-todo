// Le récit : tout le scénario et sa mise en scène. Le guetteur raconte, scène par scène.
// Le jeu (jeu/index.html) fournit les règles ; ce fichier fournit les mots. Aucune réponse n'est changée ici.
// s : la scène, une ligne par paragraphe. sx : lignes en plus en mode Enquête (sp : en mode Promenade).
// f : l'indice noté dans le carnet. p : la question qui fait avancer l'enquête.
// w : la marche jusqu'ici, avec le guetteur. o : ce qu'il faut chercher des yeux pour savoir qu'on est arrivé.
// g : comment le guetteur présente la personne que l'on croise ici.
const LIEUX = [
{ s: ["Regarde cette porte. En janvier 1576, un seul homme la gardait : le portier.",
    "Le 17, un cavalier s'arrête ici, là où tu es. Des lettres lui échappent des mains. Le portier se penche pour les ramasser.",
    "C'était un piège. Le cavalier l'a poignardé. J'ai tout vu d'en haut, et je n'ai même pas eu le temps de crier."],
  g: "Tu le vois, là, sous la porte ? C'est lui, le portier. Il ne parle plus. Pose tes questions, je répondrai à sa place.",
  f: "Le portier est mort le 17 janvier, au tout début de l'attaque.",
  p: "La porte s'est rouverte cinq jours plus tard. Un mort n'ouvre pas de porte." },
{ w: ["Viens, on entre. Exactement comme eux.", "Le portier était à terre, la porte grande ouverte. Ils n'avaient plus qu'à passer."],
  o: "un beffroi, avec une horloge et un cadran solaire",
  s: ["À la place de ce beffroi, il y avait un poste de guet. Le mien.",
    "De là-haut, je les ai comptés : une trentaine de cavaliers, des protestants en armes. En quelques instants, la ville était à eux. On les a appelés les occupants.",
    "Leur chef s'appelait Kermassonnet. Il a réclamé les clefs de la ville. Retiens bien ça : il ne les a plus jamais lâchées."],
  f: "Les occupants ne sont qu'une trentaine pour tenir toute la ville. Leur chef, Kermassonnet, garde les clefs.",
  p: "Trente hommes, des remparts partout, cinq jours de garde. Combien de temps tiendront-ils debout ?" },
{ w: ["Tu te demandes où étaient nos soldats ? Moi aussi. Je me le demande depuis 450 ans.", "La ville avait pourtant un capitaine. Allons voir s'il est rentré."],
  o: "la maison du Gouverneur, une très vieille façade",
  s: ["C'est ici que je l'attends. Le capitaine. Défendre la ville, c'était son métier.",
    "Le jour de l'attaque, il n'était pas là. Le pire, c'est que les cavaliers le savaient : le portier le leur avait dit, juste avant de mourir."],
  sx: ["Entrons. Il a laissé trois coffres. Fouille, je regarde ailleurs."],
  g: "Des pas… Le voilà, notre capitaine ! Il arrive toujours après la bataille. Il va te jurer qu'il n'y est pour rien.",
  f: "Le capitaine était hors de la ville.",
  p: "La porte s'est ouverte de l'intérieur. Lui, il était dehors." },
{ w: ["Suis-moi dans la rue principale. Aujourd'hui, on s'y bouscule.", "Cette semaine-là, il n'y avait pas un chat. Je vais te dire pourquoi."],
  o: "la rue Vauban et ses maisons à pignon",
  s: ["Les occupants avaient enfermé les habitants. Tous, ou presque.",
    "Il leur fallait bien dormir quelque part. Ceux qui logeaient leurs chefs gardaient donc le droit d'aller et venir."],
  sx: ["À l'époque, on disait la Grand-Rue. Elle n'a pris le nom de Vauban qu'en 1868.", "Il fait sombre. Prends ma lanterne, et rends-la-moi."],
  g: "Chut ! Une porte s'ouvre. Quelqu'un sort, tranquillement, alors que toute la rue est enfermée. C'est un marchand. Demande-lui donc pourquoi il est libre.",
  f: "Les habitants étaient enfermés, sauf ceux qui logeaient les chefs.",
  p: "Pour atteindre la porte, il fallait déjà pouvoir sortir de chez soi." },
{ w: ["Continue tout droit, jusqu'à la place.", "Tu entends les gens parler, les couverts sur les terrasses. Moi, j'entends encore les cloches."],
  o: "la place Saint-Guénolé et sa fontaine au crocodile",
  s: ["Elles sonnaient dans tous les villages alentour. « La ville est prise ! »",
    "Les gens du pays sont arrivés par centaines. En quelques jours, Concarneau était encerclée : les occupants dedans, tout le pays dehors.",
    "Ici, sur cette place, ils tenaient l'église. Et ils commençaient à avoir peur."],
  g: "Cet homme qui écoute les cloches, c'est La Vigne, un des chefs des occupants. Il se tient bien droit. Regarde ses mains : elles tremblent.",
  f: "Dehors, des centaines de gens encerclent la ville.",
  p: "Ils n'attendaient qu'une chose : que quelqu'un, dedans, leur ouvre." },
{ w: ["Rapprochons-nous des remparts. C'est là que tout se jouait, la nuit.", "Tu es fatigué ? Eux aussi l'étaient. Bien plus que toi."],
  o: "la poudrière, un petit bâtiment de pierre près du rempart",
  s: ["Chaque nuit, ceux du dehors faisaient semblant d'attaquer. Des cris, du bruit, et puis plus rien.",
    "Et chaque nuit, les trente couraient d'un rempart à l'autre. Pour rien. Ils ne dormaient plus.",
    "Kermassonnet, leur chef, était à bout. Il rentrait se reposer chez l'homme qui le logeait : un marchand."],
  f: "Kermassonnet, le chef des occupants, logeait chez un marchand.",
  p: "Un marchand… Tu en as croisé un, non ? Un homme épuisé finit toujours par s'endormir quelque part." },
{ w: ["Longeons le mur. Pose ta main dessus, si tu veux.", "Un jour, ceux du dehors en ont eu assez de faire semblant. Ils ont attaqué pour de vrai."],
  o: "la porte au Vin, au pied de sa tour",
  s: ["Ils ont entassé du bois contre la porte, pour la brûler. Ils ont dressé des échelles, pour passer par-dessus le mur.",
    "Trop courtes, les échelles ! J'ai ri. Pas longtemps.",
    "Au bout du compte, personne n'est entré."],
  f: "Les échelles étaient trop courtes : personne n'est entré de l'extérieur.",
  p: "Si personne n'est entré, c'est que quelqu'un a ouvert de l'intérieur." },
{ w: ["Descendons vers l'eau. Tu sens l'air ? Le vent compte beaucoup, dans cette histoire.", "Les occupants ne pouvaient plus sortir. Il ne leur restait qu'un espoir, et il devait venir de la mer."],
  o: "la cale du Passage, là où part le bac",
  s: ["Des secours leur étaient promis, de La Rochelle, une ville protestante.",
    "Chaque jour, ils guettaient une voile. Chaque jour, le vent soufflait du mauvais côté.",
    "L'horizon est resté vide."],
  g: "Il y en a un qui guette encore. Là, au bout de la cale. C'est le domestique de La Vigne : son maître l'envoie surveiller la mer.",
  f: "Les secours des occupants n'arrivaient pas.",
  p: "Ouvrir la porte, pour un occupant, c'était se livrer à l'ennemi. Qui aurait fait ça ?" },
{ w: ["Remontons vers les maisons. Doucement. Nous arrivons à la dernière nuit.", "Tu connais tout le monde, maintenant. Il ne te manque que ce qui s'est passé dans une chambre."],
  o: "une cour, avec un vieux puits",
  s: ["22 janvier. Kermassonnet n'en peut plus. Il rentre chez le marchand et s'allonge.", "Où était cette maison ? Plus personne ne le sait. Imagine-la ici, dans cette cour."],
  sx: ["Les clefs de la ville, il les garde sur lui. Même pour dormir.", "Tiens, j'ai ramassé ce papier par terre. Il est tout écrasé."],
  sp: ["Les clefs de la ville sont attachées à son bras. Pour les prendre, il faudrait le réveiller. Ou pire.", "Puis la maison est devenue silencieuse."],
  f: "Le chef s'est endormi chez son hôte, les clefs attachées au bras.",
  p: "Pour prendre ces clefs, il fallait être dans la maison. Et ne pas trembler." },
{ w: ["Plus vite ! Il a couru par ici, avec les clefs. Suis-le jusqu'à la porte.", "Tu fais le même chemin que lui, 450 ans plus tard."],
  o: "la porte d'entrée, celle du début, mais vue de l'intérieur",
  s: ["Des pas ! Quelqu'un court vers la porte, les clefs à la main !",
    "Du haut d'une tour, un soldat des occupants l'aperçoit. Il saute du mur. Il le poursuit…",
    "Trop tard. Le pont-levis s'abaisse. Les gens du pays entrent. La ville est délivrée.",
    "À ton tour. Retrouve la clef qui a tourné dans cette serrure."],
  g: "Et voici l'homme qui a sauté du mur. Le soldat. Il n'a toujours pas repris son souffle.",
  f: "Le soldat poursuivait le fuyard. La Vigne s'est caché dans le foin. Son domestique a été exécuté des mois plus tard.",
  p: "Tu as fait le tour de la ville, et tu les as tous croisés. Il ne te reste qu'à dire le nom." },
{ w: ["Tu as dit le nom. Les autres sont partis, enfin en paix. Moi, j'ai encore envie de marcher un peu.", "Je n'ai jamais franchi cette porte, tu sais. On y va ?"],
  o: "les halles et leur horloge, juste en face de la Ville-Close",
  s: ["Alors c'est ça, dehors ! Après la délivrance, la ville a fini par déborder de ses remparts. Le marché s'est installé ici, dans des halles de granite."],
  sx: ["En 1875, un certain Flaubert loge à l'hôtel d'en face."] },
{ w: ["Montre-moi où vivent les gens, maintenant.", "On m'a parlé d'une maison où courent des korrigans. Je n'y crois pas. Enfin, pas trop."],
  o: "une maison à pignon, avec une grande cheminée sur le côté",
  s: ["Cette maison a vu passer les sardines, les peintres et les korrigans.", "Méfie-toi des korrigans. Ils trichent."] },
{ w: ["Marchons vers le bord de mer. Je veux la voir sans guetter personne.", "Pour une fois."],
  o: "une haute maison de bois, avec une verrière tout en haut",
  s: ["Un pilote de Concarneau, consul de Norvège, avait le Nord dans la tête. Il s'est fait bâtir cette maison de bois.",
    "Sous le toit, une grande verrière. C'était pour un peintre."] },
{ w: ["Ici, on va parler moins fort.", "Je connais ça, attendre une relève qui ne vient pas."],
  o: "le square des Oubliés, face à la mer",
  s: ["1930. Des gardiens sont laissés sur l'île Saint-Paul, au bout du monde. Le navire promis n'est pas venu.",
    "Ici, il n'y a rien à résoudre. Prends un moment."] },
{ w: ["Reprenons le bord de mer.", "De mon temps, on craignait la mer. Certains ont préféré l'étudier."],
  o: "le Marinarium, une façade tournée vers la mer",
  s: ["Après les soldats et les pêcheurs, voici les savants.", "Ils étudient la mer depuis le XIXe siècle. Ils n'ont jamais arrêté."] },
{ w: ["Encore quelques pas. Je vois une lumière.", "Un phare ? Voilà un guetteur qui ne s'endort jamais."],
  o: "une chapelle et un phare, côte à côte",
  s: ["Une chapelle pour ceux qui partent. Un phare pour ceux qui rentrent. Une stèle pour les autres.", "Allume quelque chose pour ceux qui sont au large."] },
{ w: ["Dernière marche. Après, je te laisse.", "Merci. Je n'avais pas fait une promenade pareille depuis 450 ans."],
  o: "un quai fait de gros blocs en forme de barils",
  s: ["Un trois-mâts russe s'échoue près des Glénan. On récupère ses barils, et on en fait ce quai. C'était en 1904.",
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
  ["Concarneau, aujourd'hui", "Devant toi, la Ville-Close.", "Une petite île entourée de remparts. Il y a 450 ans, c'était toute la ville. Et une nuit d'hiver y est restée un mystère."],
  ["Il y a 450 ans", "La France se déchire.", "Catholiques et protestants se font la guerre. Ici, le pays est catholique. Et derrière ses murs, Concarneau est une place forte : chacun la veut."],
  ["17 janvier 1576", "Trente cavaliers prennent la ville.", "Des protestants, entrés par ruse. Ils enferment les habitants et ferment la porte. Dehors, tout le pays accourt pour reprendre Concarneau."],
  ["22 janvier 1576", "La porte s'ouvre. De l'intérieur.", "Cette nuit-là, quelqu'un a pris les clefs et délivré la ville. Qui ? C'est ce que tu vas découvrir, en marchant."],
];

export function recit(J) {
  const { V, A, L, X, SUS, DEP, JEU, PLUS, IMG, PIN, K, P } = J, S = J.S, U = J.U;
  const ancien = { lieu: V.lieu, mission: V.mission, apres: V.apres };
  const moreau = L.map(l => l.m);
  PIN[9] = [54, 176, -46]; // « Retour à la porte » : la même porte qu'au lieu 1, vue de l'intérieur
  LIEUX.forEach((t, i) => { L[i].m = 0; L[i].r = ''; if (X[i]) delete X[i].r; if (t.f) { L[i].f = t.f; if (X[i]) delete X[i].f; } });
  for (const i in ENQUETE) Object.assign(X[i], ENQUETE[i]);
  for (const i in PROMENADE) Object.assign(L[i], PROMENADE[i]);
  L[0].tri = ["Les pointes en pierre, en haut du mur, qui empêchent de passer", 0, "On les appelle des « dames ». Elles ont été ajoutées en 1844, pour empêcher de marcher sur le mur."];
  L[2].k = "Son anneau, la partie que l'on tient, est carré."; L[7].k = "Sa tige porte une entaille.";
  Object.assign(SUS, { vigne: "La Vigne", domestique: "Le domestique de La Vigne" });
  DEP.portier.v = '';
  DEP.vigne.v = "On sait qu'il était dans la ville. Le croiser sur cette place est un choix du jeu."; DEP.domestique.v = "Le croiser ici est un choix du jeu.";
  DEP.capitaine.v = "On ignore où il logeait. Le croiser ici est un choix du jeu."; DEP.marchand.v = "On ignore où était sa maison. Le croiser dans cette rue est un choix du jeu.";
  DEP.capitaine.l = "À la maison du Gouverneur";
  DEP.domestique.q[1] = ["Et si tu es pris ?", "J'offrirai ma chaîne d'or contre ma vie. Si on me laisse le temps."];
  DEP.soldat.w = "Le pont-levis était déjà baissé. Il est arrivé trop tard.";

  const breton = i => S().lg === 'br' && i < 2;
  // Une scène ne s'anime qu'à son arrivée, pas à chaque redessin.
  let vue = '';
  const anime = c => { const neuve = c !== vue; vue = c; return neuve ? ' joue' : ''; };
  const lignes = (t, d = 0) => t.map((x, j) => `<p style="--d:${(d + j * 0.55).toFixed(2)}s">${x}</p>`).join('');
  const croise = k => S().ok[DEP[k].i] || S().libre;
  const quiEstQui = () => `<ul class="qui">${Object.keys(SUSPECTS).filter(croise).map(k => `<li><b>${SUS[k]}</b> ${SUSPECTS[k]}</li>`).join('')}</ul>`;

  // --- Ouverture
  V.mission = () => {
    if (S().lg === 'br') return ancien.mission();
    const n = U().s || 0, a = anime('intro' + n);
    if (n < INTRO.length) {
      const [t, g, d] = INTRO[n];
      return `<div class="film f${n}${a}" data-a="sl:${n + 1}" style="background-image:url(${[IMG.plan, IMG.mur, IMG.nuit, IMG.nuit][n]})">
        <button class="s passe" data-a="sl:${INTRO.length}">Passer</button>
        <div><b class="j">${t}</b><h1>${g}</h1><p>${d}</p></div>
        <div class="points" aria-hidden="true">${INTRO.map((_, j) => `<i class="${j === n ? 'on' : ''}"></i>`).join('')}</div>
        <button class="k" data-a="sl:${n + 1}">Continuer</button></div>`;
    }
    return `<div class="p${a} suite"><div class="veille"><img src="${IMG.garde}" alt=""><div><b class="j">Le guetteur</b>
      <p>« N'aie pas peur. Je suis le guetteur. Cette nuit-là, j'étais de garde.</p></div></div>
      <div class="voix"><p>Nous sommes restés, moi et ceux qu'on a soupçonnés. Tant que personne ne dit qui a ouvert, nous ne pouvons pas partir.</p><p>Moi, j'ai juré de me taire. Mais toi, tu peux trouver. Marche avec moi dans la ville : je te raconte, et tu les croiseras en chemin. »</p></div>
      <h2>Comment veux-tu jouer ?</h2>
      <button class="mode" data-a="debut:1"><b>Enquête</b><span>Des codes à percer. Tu écartes les suspects toi-même.</span></button>
      <button class="mode" data-a="debut:0"><b>Promenade</b><span>Des questions simples, le jeu écarte les suspects pour toi. Idéal avec des enfants.</span></button>
      <details><summary>Jouer à plusieurs</summary><p>Écris les prénoms. À chaque lieu, le jeu dit qui mène.</p><div style="display:grid;gap:8px;margin-top:10px">${[0, 1, 2, 3, 4, 5].map(k => `<input type="text" data-eq="${k}" id="j${k}" maxlength="14" placeholder="Joueur ${k + 1}" aria-label="Prénom du joueur ${k + 1}" value="${J.esc((S().eqp || [])[k] || '')}">`).join('')}</div></details>
      <details><summary>Le vrai et l'inventé</summary><p class="g">L'histoire vient de récits anciens, surtout celui de Jean Moreau, un prêtre catholique de l'époque. Il détestait les protestants : son récit n'est pas neutre. Le guetteur, les rencontres, les énigmes et les interrogatoires sont inventés. Quand on ne sait pas, on te le dit.</p></details>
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
  // La marche : on va d'un lieu à l'autre avec le guetteur, avant toute énigme.
  function marche(i) {
    const t = LIEUX[i], a = anime('marche' + i), [x, y] = PIN[i - 1] || [], [X2, Y2] = PIN[i] || [];
    const cx = (x + X2) / 2, cy = (y + Y2) / 2, w = Math.max(170, Math.abs(X2 - x) + 90), h = w * 0.62;
    const vx = Math.min(390 - w, Math.max(0, cx - w / 2)), vy = Math.min(330 - h, Math.max(0, cy - h / 2));
    const plan = Y2 ? `<svg class="trajet" viewBox="${vx} ${vy} ${w} ${h}" role="img" aria-label="Le trajet, dessin d'ambiance"><image href="${IMG.plan}" width="390" height="330" preserveAspectRatio="xMidYMid slice"/>
      <path d="M${x} ${y}L${X2} ${Y2}" pathLength="100"/><circle class="but" cx="${X2}" cy="${Y2}" r="5"/><circle class="moi" cx="${X2}" cy="${Y2}" r="3.5" style="--x:${x - X2}px;--y:${y - Y2}px"/></svg>`
      : `<div class="trajet dehors" style="background-image:url(${IMG.nuit})"></div>`;
    return `${plan}<div class="p${a} recit marche"><div><b class="j">En marche vers</b><h2>${L[i].n}</h2></div>
      <div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div>${lignes(t.w, 0.15)}</div></div>
      <div class="carte"><b class="j">Avance jusqu'à voir</b><p>${t.o[0].toUpperCase() + t.o.slice(1)}.</p></div>
      <div class="bas" style="--d:1.2s">${K("J'y suis", 'arrive')}${K('Voir la carte', 'go:carte', 's w')}<button class="g lien" data-a="dire">Écouter le guetteur</button></div></div>`;
  }
  A.arrive = () => { U().la = 1; J.draw(); scrollTo(0, 0); };
  // Après une clef, on repart à pied vers le lieu suivant, sans repasser par la carte.
  const suite = A.suite;
  A.suite = () => { const n = J.suiv(); n > 0 ? A.lieu(n) : suite(); };
  V.lieu = () => {
    const s = S(), i = s.i;
    if (breton(i)) return ancien.lieu();
    if (i && !s.ok[i] && !U().la) return marche(i);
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
    if (su) e.push(() => `<div class="gain"><b class="j">Tu croises quelqu'un</b><h1>${SUS[su]}</h1></div>
      <div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div><p>${LIEUX[i].g}</p></div></div>${s.me[su] ? '<p class="j">Tu as prouvé son mensonge.</p>' : ''}${K(s.vu[su] ? 'Revoir ses réponses' : 'Lui parler', 'dep:' + su, 's w')}${DEP[su].v ? `<p class="g">${DEP[su].v}</p>` : ''}`);
    if (i < 10) e.push(() => { const t = s.tri[i]; return `<div class="gain"><b class="j">Déjà là en 1576 ?</b><h1>${l.tri[0]}</h1></div>${t == null ? `<div class="r">${K('Déjà là', 'tri:1', 's')}${K('Venu après', 'tri:0', 's')}</div>` : `<p><b>${t == l.tri[1] ? 'Bien vu.' : 'Raté.'}</b> ${l.tri[2]}</p>`}`; });
    const x = plus(i);
    // « Pour les curieux » seul ne mérite pas un écran : il rejoint le dernier.
    if (x.startsWith('<details')) { const der = e.pop(); e.push(() => der() + plus(i)); }
    else if (x) e.push(() => `<h1>Envie de rester un peu ?</h1><p>Rien d'obligatoire. Le guetteur t'attend pour repartir.</p>${x}`);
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
      ${n < e.length - 1 ? K('Continuer', 'et') : K(i === 9 ? 'Dire le nom' : 'Se remettre en marche', 'suite')}${n ? '' : '<button class="g lien" data-a="relire">Réécouter la scène</button>'}</div></div>`;
  }
  A.et = () => { U().et = (U().et || 0) + 1; J.draw(); scrollTo(0, 0); };

  // Sur la carte et dans le carnet, seuls les gens déjà croisés apparaissent.
  const connus = h => {
    for (const k in SUS) if (!croise(k)) h = h.replace(new RegExp(`<button data-a="ec:${k}"[^>]*><h3[^>]*>[^<]*</h3></button>`), '').replace(new RegExp(`<h3 class="x?">${SUS[k]}</h3>`), '');
    return h.replace(/<div class="sus"><\/div>(<p class="g">[^<]*<\/p>)?/, '<p>Tu n\'as encore croisé personne. Suis le guetteur.</p>');
  };
  const carnet = V.carnet, carte = V.carte;
  V.carte = () => connus(carte());
  V.carnet = () => connus(carnet()).replace('</h1>', `</h1>${Object.keys(SUS).some(croise) ? `<details><summary>Qui est qui ?</summary>${quiEstQui()}</details>` : ''}`);
}
