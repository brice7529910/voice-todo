// Version 2 : tout le contenu est ici, le moteur est dans jeu.js. Cahier des charges : onglet « Concarneau V2 ».
// Règle des temps : aujourd'hui au présent, 1576 au passé. Trois phrases au plus par écran.

const feuilles = [...Array(16)].map((_, i) => { const a = i * Math.PI / 8; return `<ellipse cx="${(60 + 40 * Math.cos(a)).toFixed(1)}" cy="${(62 + 46 * Math.sin(a)).toFixed(1)}" rx="10" ry="6" transform="rotate(${i * 22.5 + 60} ${(60 + 40 * Math.cos(a)).toFixed(1)} ${(62 + 46 * Math.sin(a)).toFixed(1)})"/>`; }).join('');
const blason = milieu => `<svg viewBox="0 0 120 124" aria-hidden="true"><path d="M4 4h112v116H4z" fill="#8d8674"/><path d="M4 4h112v116H4z" fill="none" stroke="#5d5849" stroke-width="4"/><g fill="#c9c0a6" stroke="#6f6856" stroke-width="1.5">${feuilles}</g><ellipse cx="60" cy="62" rx="30" ry="36" fill="#a69e88" stroke="#6f6856" stroke-width="2"/>${milieu}</svg>`;
const lys = (x, y) => `<path d="M${x} ${y - 11}q7 8 0 17-7-9 0-17zM${x - 2} ${y + 5}q-10 2-9-7 7-1 9 7zM${x + 2} ${y + 5}q10 2 9-7-7-1-9 7zM${x - 6} ${y + 5}h12v3h-12z" fill="#3b372c"/>`;

// Le bas de l'étage en bois, avec trois bouts de poutre.
const poutres = f => `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M0 0h120v110H0z" fill="#d9b878"/><path d="M0 0h120v30H0z" fill="#e6cb92"/><path d="M14 0h9v30h-9zM56 0h9v30h-9zM98 0h9v30h-9z" fill="#77706a"/><path d="M0 28h120v13H0z" fill="#8a8279"/>${[22, 60, 98].map(x => `<g transform="translate(${x} 41)">${f}</g>`).join('')}<path d="M0 92h120v18H0z" fill="#3c3834"/></svg>`;

const saint = f => `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M0 0h120v120H0z" fill="#8f877b"/><path d="M26 112V54q0-38 34-38t34 38v58z" fill="#2f2c28"/><path d="M40 108l4-46q16-14 32 0l4 46z" fill="#b9b0a2"/><circle cx="60" cy="42" r="13" fill="#b9b0a2"/><path d="M55 41h1M64 41h1" stroke="#4a443c" stroke-width="3" stroke-linecap="round"/>${f}</svg>`;

const bete = f => `<svg viewBox="0 0 100 80" aria-hidden="true"><g fill="#8fb0a0" stroke="#8fb0a0" stroke-linecap="round" stroke-linejoin="round">${f}</g></svg>`, oeil = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#0b1116" stroke="none"/>`;

const tuyau = f => `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M0 0h120v110H0z" fill="#8fa9bd"/><path d="M58 0h62v110H58z" fill="#a99b80"/><path d="M58 30h62M58 62h62M58 94h62M88 0v30M78 30v32M100 62v32" stroke="#857962" stroke-width="2.5"/><path d="M50 0h70v12H50z" fill="#39434a"/>${f}</svg>`;

const quai = f => `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M0 0h120v110H0z" fill="#b9cbd6"/><path d="M0 62h120v48H0z" fill="#4f7f94"/>${f}<path d="M76 90q6-5 11 0t11 0 11 0 11 0v20H76z" fill="#4f7f94"/></svg>`;

const puits = c => `<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M0 0h120v130H0z" fill="#b9cbd6"/><path d="M56 6h8v10h-8z" fill="#8b8d8a"/><path d="M26 44q2-32 34-32t34 32z" fill="#6f8a4a"/><path d="M20 42h80v9H20z" fill="#8b8d8a"/><path d="M34 51h52v36H34z" fill="#5d686d"/><g fill="${c}" stroke="#5f625f" stroke-width="1.5"><path d="M25 51h11v37H25zM54 51h12v37H54zM84 51h11v37H84z"/></g><path d="M18 87h84v9H18z" fill="#a5a7a3"/><path d="M25 96h70v26H25z" fill="#949692"/><path d="M20 120h80v10H20z" fill="#7c7e7a"/></svg>`;

// Le haut de la porte, avec ses deux fentes.
const entree = f => `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M0 0h120v110H0z" fill="#a39a86"/><path d="M0 24h120M0 48h120M0 72h120M18 0v24M60 0v8M102 0v24M10 24v24M110 24v24M22 48v24M98 48v24" stroke="#7d7564" stroke-width="1.5"/><path d="M33 8h7v36h-7zM80 8h7v36h-7z" fill="#14181a"/><path d="M48 10h24v30H48z" fill="#cbbf9f"/><path d="M38 110V80q0-22 22-22t22 22v30z" fill="#1a1712"/>${f}</svg>`;

export const CANDIDATS = { capitaine: 'Capitaine', servante: 'Servante', vigne: 'La Vigne', marchand: 'Marchand', domestique: 'Domestique', soldat: 'Garde' };

// L'histoire, dans l'ordre. Le guetteur la raconte au début, et on peut la relire dans chaque carnet.
export const HISTOIRE = [
  ['Concarneau, janvier 1576.', 'Une petite ville sur une île, avec de hauts murs. Pour entrer, un pont et une grande porte.'],
  ['En France, c’était la guerre, à cause de la religion.', 'Le 17 janvier, trente cavaliers ennemis ont pris notre ville par surprise.'],
  ['Ils ont fermé la porte à clef.', 'Ils ont enfermé les habitants dans leurs maisons. Nous étions prisonniers.'],
  ['Dehors, des centaines d’amis sont venus nous délivrer.', 'Mais ils ne pouvaient pas entrer. La porte était fermée, et les murs trop hauts.'],
  ['Le 22 janvier, quelqu’un a volé les clefs au chef des cavaliers.', 'Il a couru jusqu’à la porte et il l’a ouverte. Nos amis sont entrés. La ville était sauvée !'],
];
export const OUVERTURE = [
  { guetteur: 1, titre: 'Je suis le guetteur.', t: ['En 1576, je gardais cette ville, du haut de ma tour.', 'Je vais te raconter ce qui nous est arrivé.'], bouton: 'Raconte' },
  { dessin: 'ile', t: HISTOIRE[0], son: 'vent' }, { dessin: 'cavaliers', t: HISTOIRE[1] }, { dessin: 'rue', t: HISTOIRE[2], son: 'vent' }, { dessin: 'foule', t: HISTOIRE[3], son: 'vent' },
  { dessin: 'delivre', t: HISTOIRE[4], son: 'porte' },
  { guetteur: 1, titre: 'Mais qui était-ce ?', t: ['Il faisait nuit. Moi, je n’ai vu qu’une ombre.', 'Six personnes ont pu le faire. Elles sont encore là, et toi, tu peux leur parler.', 'Aide-moi à trouver notre héros. Je voudrais lui dire merci.'], bouton: 'Je t’aide' },
];

// Petits dessins des trouvailles, à faire en marchant d'un lieu à l'autre.
const icone = d => `<svg viewBox="0 0 120 100" aria-hidden="true"><g fill="none" stroke="#d8cfb4" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
const chiffre = n => `<svg viewBox="0 0 120 100" aria-hidden="true"><g fill="#d8cfb4">${({ 2: [[42, 50], [78, 50]], 3: [[60, 28], [38, 66], [82, 66]], 5: [[36, 26], [84, 26], [60, 50], [36, 74], [84, 74]] })[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join('')}</g></svg>`;
const dessinFer = icone('<path d="M36 84q-14-66 24-66t24 66" stroke-width="13"/>'), dessinCanon = icone('<path d="M22 58l66-26 8 18-66 26q-12 2-14-8t6-10z"/><circle cx="48" cy="76" r="13"/>'), dessinTonneau = icone('<path d="M38 18h44q14 32 0 64H38q-14-32 0-64zM32 38h56M32 62h56"/>'), dessinPoisson = icone('<path d="M20 50q30-34 62 0-32 34-62 0zM82 50l20-16v32z"/><path d="M38 46v1"/>'), dessinSac = icone('<path d="M50 34q-28 16-24 40 34 16 68 0 4-24-24-40zM46 18l8 16h12l8-16"/>'), dessinAncre = icone('<path d="M60 32v52M42 44h36M32 62q4 22 28 22t28-22"/><circle cx="60" cy="22" r="9"/>'), dessinOiseau = icone('<path d="M24 66q10-32 40-32 6-14 20-12l12 10-14 6q0 32-34 34zM52 72v14M66 70v16"/>');

export const LIEUX = [{
  nom: 'La porte',
  etapes: [
    { type: 'va', image: '01-va.jpg', alt: 'La porte de la Ville-Close, au bout du pont',
      but: 'Comment les cavaliers sont-ils entrés ?', titre: 'Trouve cette porte', texte: 'Elle est au bout du pont. Mets-toi devant, sur le côté.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Lève la tête.', 'Au-dessus de la porte, il y a un blason.', 'Regarde ce qu’il y a au milieu.'], bouton: 'J’ai trouvé',
      aides: ['Il est clair, presque blanc. Le reste du mur est gris.', 'Il est entre deux longs trous noirs, au-dessus de l’arche.'], photo: '01-blason.jpg', legende: 'Le blason, vu de près' },

    { type: 'prouve', question: 'Qu’est-ce qu’il y a au milieu ?',
      choix: [
        [blason('<path d="M60 40v42M48 50h24M42 68q3 16 18 16t18-16" fill="none" stroke="#3b372c" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="36" r="5" fill="none" stroke="#3b372c" stroke-width="4"/>'), 'Une ancre'],
        [blason(lys(48, 52) + lys(72, 52) + lys(60, 78)), 'Trois fleurs'],
        [blason('<path d="M42 48l10 5M66 42l8 9M48 72l12-4M68 78l9-7M55 58l8 3" stroke="#8a826d" stroke-width="2.5"/>'), 'Plus rien'],
      ], bon: 2, faux: 'Non. Lève encore la tête, et regarde bien le milieu.', photo: '01-blason.jpg', legende: 'Le blason, vu de près' },

    { type: 'reponse', image: '01-blason.jpg', alt: 'Le blason, tout lisse au milieu', titre: 'Effacé !',
      texte: ['Le blason du roi, cassé au marteau en 1830.'],
      guetteur: ['On a effacé un roi. Notre héros, lui, on l’a oublié.'] },

    { type: 'raconte', dessin: 'lettres', son: 'vent',
      texte: ['Le 17 janvier, un cavalier a fait tomber ses lettres ici, exprès.', 'Le portier s’est baissé pour les ramasser. Le cavalier l’a tué.'], bouton: 'Ramasser une lettre' },

    { type: 'mot', mot: 'RUSE', cases: 'EAUTSLRIMO',
      lettre: ['Rendez-vous à la porte le 17.', 'Un seul homme la garde.', 'S’il se baisse, frappez.', 'Ensuite, entrez tous.'],
      signe: 'Notre mot de passe se lit debout.', question: 'Quel est leur mot de passe ?',
      faux: 'Ce n’est pas ça. Relis la dernière phrase de la lettre.',
      aides: ['Toi, quand tu es debout, tu vas du haut vers le bas.', 'Regarde seulement le début de chaque ligne.', 'C’est RUSE.'],
      bravo: ['RUSE : un piège. Voilà comment trente cavaliers ont pris la ville.'] },

    { type: 'carnet', image: 'nuit-tour.jpg', titre: 'L’un de ces six est notre héros', ombres: 1, bouton: 'J’arrive',
      faits: [],
      guetteur: ['Touche une ombre pour voir son visage.', 'Puis viens voir d’où je gardais la ville : la tour avec l’horloge.'],
      parents: ['Un nouveau roi est arrivé en 1830. Lequel venait d’être chassé ?', 'Charles X, chassé en juillet 1830. C’est pour ça qu’on a cassé les blasons de sa famille.'] },

    { type: 'chemin', titre: 'Combien de pas ?', texte: ['Chacun annonce son nombre de pas jusqu’au bout du pont.', 'Comptez en marchant. Le plus proche a gagné.'], bouton: 'C’est fait' },
  ],
}, {
  nom: 'Le beffroi',
  etapes: [
    { type: 'va', image: '02-va.jpg', alt: 'Une tour avec une horloge et un petit clocher',
      but: 'Qu’a vu le guetteur, la nuit du 22 ?', titre: 'Trouve cette tour', texte: 'Reviens au début du pont. Regarde à gauche de la porte.', bouton: 'Je la vois' },

    { type: 'cherche', texte: ['Sous l’horloge, il y a un grand cadran blanc, avec des chiffres.', 'Une phrase est écrite tout en bas.', 'Retiens son dernier mot.'], bouton: 'Je l’ai',
      aides: ['Il est plus bas que la fenêtre, sur le mur.', 'La phrase du haut est en latin. Lis celle du bas, en français.'], photo: '02-cadran.jpg', entier: 1, legende: 'Le cadran, vu de près' },

    { type: 'mot', geste: 2, mot: 'OMBRE', cases: 'RTBAEOLMSU', question: 'Le temps passe comme l’…', titre: 'Le temps passe comme l’ombre',
      faux: 'Non. Relis la phrase du bas, jusqu’au dernier mot.', photo: '02-cadran.jpg', entier: 1, legende: 'Le cadran, vu de près',
      aides: ['Il en faut une pour que ce cadran marche.', 'Elle te suit partout quand il y a du soleil.', 'C’est OMBRE.'],
      bravo: ['Un cadran solaire, posé en 1853.'],
      guetteur: ['Une ombre… Voilà tout ce que j’ai vu de notre héros.'] },

    { type: 'raconte', dessin: 'clefs', son: 'vent',
      texte: ['La nuit du 22, j’étais là-haut. Kermassonnet, le chef des cavaliers, gardait les clefs sur lui.', 'Et soudain, quelque chose a bougé entre les maisons.'], bouton: 'Prendre la lanterne' },

    { type: 'lanterne', question: 'Retrouve l’ombre', consigne: 'Glisse ton doigt : la lumière est juste au-dessus. Garde l’ombre dedans, sans réveiller les gardes !', reveil: 'Le garde s’est réveillé ! L’ombre s’est cachée. Éloigne vite la lumière.',
      dit: ['Là ! Entre les maisons.', 'Il est passé sans bruit. Le garde dormait.', 'Des clefs ! Il avait des clefs à la main.', 'La porte ! Il l’a ouverte, et nos amis sont entrés.'],
      aides: ['Elle va et vient dans une rue. Attends-la. Si la lumière devient rouge, un garde est tout près.', 'Je te montre où elle est. Regarde, puis suis-la.'] },

    { type: 'carnet', image: 'nuit-tour.jpg', titre: 'Le premier des six t’attend', garde: 1, bouton: 'J’y vais',
      faits: [['Les clefs', 'Leur chef les gardait sur lui, jour et nuit.'], ['L’ombre', 'Elle venait des maisons, pas du mur.']],
      guetteur: ['C’est le capitaine. Il a perdu la ville : il a pu vouloir se racheter.', 'Attention, les six vont tous te mentir.'],
      famille: 'Trouvez sur le cadran le chiffre de l’heure du goûter. Le premier qui le montre a gagné.',
      parents: ['S’il y a du soleil, lisez l’heure sur le cadran. Elle ne tombe pas juste avec votre montre. Pourquoi ?', 'Le cadran suit le soleil. Nos montres ont une heure d’avance sur lui l’hiver, deux l’été, et encore un quart d’heure parce que Concarneau est à l’ouest.'] },

    { type: 'chemin', titre: 'Pas un bruit', texte: ['Traversez la porte sans faire un seul bruit, comme notre héros.', 'Le premier qu’on entend a perdu.'], bouton: 'C’est fait' },
  ],
}, {
  nom: 'La maison du Gouverneur',
  etapes: [
    { type: 'va', image: '03-va.jpg', alt: 'Une vieille maison jaune, avec un étage en bois',
      but: 'Où était le capitaine, la nuit du 22 ?', titre: 'Trouve cette maison', texte: 'Passe la porte. La maison est tout près, collée au rempart.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Lève la tête.', 'L’étage dépasse au-dessus de toi.', 'Regarde les bouts de bois qui le portent.'], bouton: 'Je les vois',
      aides: ['L’étage est jaune, avec des bandes de bois. Regarde juste en dessous.', 'Ce sont de grosses poutres sombres, alignées au-dessus des grandes portes.'], photo: '03-poutres.jpg', entier: 1, legende: 'Le bas de l’étage, vu de près' },

    { type: 'prouve', question: 'Quelle forme ont-ils ?',
      choix: [
        [poutres('<path d="M-10 0h20l-10 34z" fill="#4d463f"/>'), 'Des pointes'],
        [poutres('<path d="M-11 0h22v14q0 17-11 17t-11-17z" fill="#4d463f"/>'), 'Des bouts ronds'],
        [poutres('<path d="M-12 0h24l-2 22-10 12-10-12z" fill="#4d463f"/><circle cx="-5" cy="11" r="2.6" fill="#d9b878"/><circle cx="5" cy="11" r="2.6" fill="#d9b878"/><path d="M-5 21q5 5 10 0" fill="none" stroke="#d9b878" stroke-width="2.4"/>'), 'Des visages'],
      ], bon: 1, faux: 'Non. Mets-toi juste en dessous, et regarde encore.', photo: '03-poutres.jpg', entier: 1, legende: 'Le bas de l’étage, vu de près' },

    { type: 'reponse', image: '03-poutres.jpg', entier: 1, alt: 'De grosses poutres au bout arrondi', titre: 'Une maison qui ment',
      texte: ['On l’appelle « maison du Gouverneur ». Pourtant, il n’y habitait pas : il vivait dans la grosse tour, juste à côté.'],
      guetteur: ['Un faux nom. Les gens aussi racontent des choses fausses. Voilà le capitaine.'] },

    { type: 'face', qui: 'capitaine', nom: 'Le capitaine', intro: 'Tu veux me parler ? Fais vite.',
      temps: [
        { type: 'demande', questions: [
          ['Où étais-tu, le 17 ?', 'Loin d’ici, en voyage. Quand on m’a prévenu, c’était trop tard.'],
          ['Et la nuit du 22 ?', 'Dehors, avec nos amis. Nous n’avons pas pu passer le mur.']] },
        { type: 'accuse', q: 'Qui gardait la porte ?', regle: 'Écoute-le bien. Arrête-le dès qu’il ment.', faux: 2,
          phrases: ['Cette ville, c’est moi qui devais la défendre.', 'Le portier est mort devant sa porte. Un homme courageux.', 'Dix soldats la gardaient avec lui, jour et nuit.', 'Les cavaliers sont entrés par ruse. Moi, je n’étais pas là.'],
          non: 'Mais non, c’est la vérité ! Je continue.', pris: 'Menteur, moi ? Prouve-le !', aide: 'Souviens-toi de la lettre que tu as ramassée. Combien d’hommes gardaient la porte ?' },
        { type: 'montre', bon: 'lettre', aide: 'Les cavaliers avaient tout écrit avant de venir.', objets: [
          ['clefs', 'Les clefs ? Leur chef les a prises. Ça ne prouve rien.'], ['lettre', '« Un seul homme la garde »… Où as-tu trouvé ça ?'], ['cloche', 'Une cloche ? Tu te moques de moi ?']] },
        { type: 'parle', aide: 'Il baisse les yeux. Il n’a pas peur de toi, il a honte.', choix: [
          ['Tu étais avec les ennemis ?', 'Jamais ! Plutôt mourir !'], ['Tu savais qu’il était seul ?', '', 1], ['Tu ne sais pas compter ?', 'Très drôle. J’ai compté bien assez de morts.']] },
      ],
      aveu: ['Oui. Il était seul.', 'Je le savais, et je suis parti quand même. Il est mort à cause de moi.'],
      guetteur: ['Voilà ce qu’il cachait : il a honte.'] },

    { type: 'carnet', image: 'nuit-gouverneur.jpg', titre: 'Une seule porte s’ouvrait', garde: 1, note: 'Dans le jeu, la partie gratuite s’arrête ici.', bouton: 'Je continue',
      faits: [['Le capitaine', 'Il avait laissé un seul homme à la porte. Il en a honte.'], ['La nuit du 22', 'Il dit qu’il était dehors.']],
      guetteur: ['Il a menti, mais ça ne prouve rien.', 'L’ombre venait des maisons. Or toutes les portes étaient clouées, sauf une. Viens la trouver.'],
      parents: ['Trois coffres, une seule clef, et une seule étiquette qui dit vrai. Le rouge : « La clef est ici. » Le vert : « La clef n’est pas ici. » Le bleu : « La clef n’est pas dans le rouge. » Où est la clef ?', 'Dans le vert. Si elle était dans le rouge, le rouge et le vert diraient vrai. Si elle était dans le bleu, le vert et le bleu diraient vrai. Dans le vert, seul le bleu dit vrai.'] },

    { type: 'chemin', titre: 'Qui ment ?', texte: ['Chacun raconte trois choses sur sa journée. Une seule est fausse.', 'Les autres doivent la trouver avant la prochaine étape.'], bouton: 'C’est fait' },
  ],
}, {
  nom: 'La rue Vauban',
  etapes: [
    { type: 'va', image: '04-va.jpg', alt: 'Une longue rue pavée, avec des maisons des deux côtés',
      but: 'Qui pouvait sortir de chez soi ?', titre: 'Remonte cette rue', texte: 'C’est la grande rue. Avance doucement et regarde les murs.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Quelqu’un t’observe depuis un mur. Il est tout petit, en pierre, près d’une vieille porte.', 'Que tient-il dans sa main ?'], bouton: 'Je l’ai trouvé',
      aides: ['Il est assis dans un creux, avec une petite arche au-dessus de lui.', 'Le mur est en vieille pierre. C’est la façade d’une ancienne chapelle.'], photo: '04-statue.jpg', entier: 1, legende: 'Le petit personnage, vu de près' },

    { type: 'prouve', question: 'Que tient-il dans sa main ?',
      choix: [
        [saint('<path d="M42 78h24" stroke="#8d8577" stroke-width="6" stroke-linecap="round"/><g fill="none" stroke="#e8dfcf" stroke-width="5" stroke-linecap="round"><circle cx="42" cy="70" r="7"/><path d="M42 77v26M42 102h9M42 92h7"/></g>'), 'Une clef'],
        [saint('<path d="M44 72h34v22H44z" fill="#e8dfcf"/><path d="M61 72v22M48 78h9M48 84h9M65 78h9M65 84h9" stroke="#6d6557" stroke-width="2.5"/>'), 'Un livre'],
        [saint('<path d="M43 52v58" stroke="#e8dfcf" stroke-width="6" stroke-linecap="round"/><path d="M37 72h12" stroke="#8d8577" stroke-width="8" stroke-linecap="round"/>'), 'Un bâton'],
      ], bon: 2, faux: 'Non. Regarde encore sa main, à gauche pour toi.', photo: '04-statue.jpg', entier: 1, legende: 'Le petit personnage, vu de près' },

    { type: 'reponse', image: '04-statue.jpg', entier: 1, alt: 'Un saint en pierre, assis, un bâton à la main', titre: 'Le gardien des malades',
      texte: ['C’est saint Guénolé, posé là en 1954. Ce mur, c’était la chapelle de l’hôpital.'],
      guetteur: ['Les malades n’avaient plus rien à manger. Pourtant, la nuit, quelqu’un leur apportait du pain. Retiens ça.'] },

    { type: 'raconte', dessin: 'rue', son: 'vent',
      texte: ['Toutes les portes étaient clouées. Pourtant, deux nuits de suite, trois voisins en ont entendu une s’ouvrir.', 'Laquelle ?'], bouton: 'Écouter les voisins' },

    { type: 'voisins', question: 'Quelle porte s’ouvrait ?', consigne: 'Touche les portes qui ne vont pas pour les clouer. Il doit en rester une.',
      maisons: ['Boulanger', '', '', 'Couturière', '', '', 'Pêcheur', ''], bon: 5,
      dit: [['Le boulanger', 'C’était de l’autre côté de la rue.'], ['Le pêcheur', 'C’était tout près : juste à côté de chez moi, ou juste en face.'], ['La couturière', 'Ce n’était pas la porte en face de chez moi.']],
      faux: 'Non. Un des voisins n’est pas d’accord. Réécoute-les un par un.',
      aides: ['Commence par le boulanger. Cloue toutes les portes de son côté de la rue.', 'Il reste trois portes en bas. Le pêcheur n’a entendu que ses voisins.', 'Il en reste deux. La couturière en écarte une : celle qui est en face d’elle.'],
      titre: 'La porte du marchand', bravo: ['C’est la maison de Le Bris. Des cavaliers dormaient chez lui : sa porte n’était pas clouée.'],
      guetteur: ['Le voilà. Demande-lui qui sortait, la nuit.'] },

    { type: 'face', qui: 'marchand', nom: 'Le Bris, le marchand', intro: 'Je n’ai rien à cacher. Demande.',
      temps: [
        { type: 'demande', questions: [
          ['Pourquoi n’étais-tu pas enfermé ?', 'Des cavaliers logeaient chez moi. Je ne les avais pas invités.'],
          ['Et la nuit du 22 ?', 'J’étais dans mon lit, bougie soufflée. Ce sont les cris qui m’ont réveillé.']] },
        { type: 'parle', q: 'Ta porte s’ouvrait, la nuit ?', dit: 'Jamais. Le soir, je fermais tout.', aide: 'Qui habite dans cette rue ? Tu viens de leur parler.', choix: [
          ['Tu ronflais trop fort pour entendre ?', 'Je ne ronfle pas. Autre chose ?'], ['Trois voisins l’ont entendue.', 'Les voisins rêvent. C’était le vent.', 1], ['Les cavaliers l’avaient clouée ?', 'Clouée ? Non. Ils dormaient chez moi.']] },
        { type: 'parle', aide: 'Les voisins ne l’ont pas entendue une seule fois.', choix: [
          ['C’est vrai qu’il soufflait fort.', 'Tu vois. On a fini ?'], ['Alors, les voisins mentent ?', 'Je n’ai pas dit ça. Ce sont de braves gens.'], ['Le vent, deux nuits de suite ?', 'Bon. Elle s’ouvrait. Mais ça ne te regarde pas.', 1]] },
        { type: 'parle', aide: 'Il n’a pas l’air d’avoir peur pour lui.', choix: [
          ['Tu aidais les cavaliers ?', 'Moi, un traître ? Qui t’a dit ça ? Qui ?'], ['Tu protèges quelqu’un ?', '', 1], ['C’est toi qui as sauvé la ville !', 'Moi ? Je suis marchand. Pas héros.']] },
      ],
      aveu: ['Ce n’était pas moi qui sortais. C’était quelqu’un de chez moi.', 'Et je ne te dirai pas qui.'],
      guetteur: ['Il protège quelqu’un.'] },

    { type: 'carnet', image: 'nuit-rue.jpg', titre: 'Et si c’était un ennemi ?', garde: 1, bouton: 'J’y vais',
      faits: [['Le marchand', 'Il pouvait sortir : sa porte n’était pas clouée.'], ['La nuit', 'Quelqu’un sortait de chez lui. Il refuse de dire qui.']],
      guetteur: ['Un cavalier a pu ouvrir la porte pour se rendre, parce qu’il avait peur.', 'Peur de quoi ? Viens sur la place.'],
      parents: ['Tout en haut des vieilles maisons, il y a de toutes petites ouvertures. À quoi servaient-elles ?', 'À faire passer le vent. Les marins mettaient leurs filets à sécher dans le grenier.'] },

    { type: 'chemin', titre: 'Attention où tu marches', texte: ['Allez jusqu’à la place sans poser le pied sur les petits pavés du milieu.', 'Celui qui en touche un recule de trois pas.'], bouton: 'C’est fait' },
  ],
}, {
  nom: 'La fontaine',
  etapes: [
    { type: 'va', image: '05-va.jpg', cadre: 48, alt: 'Une fontaine en métal, avec des animaux sculptés',
      but: 'Un ennemi a-t-il ouvert la porte ?', titre: 'Trouve cette fontaine', texte: 'Continue jusqu’à la place. Quelqu’un est en train de manger, là-haut.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Quatre animaux se cachent sur la fontaine. Fais le tour, en haut et en bas.', 'N’oublie pas celui qui se fait manger.'], bouton: 'On a bien cherché',
      aides: ['Il y a un long museau, une carapace, des nageoires, et un corps poilu.', 'À Noël, des cloches rouges cachent la tête du plus grand. Regarde dessous.', 'Tu en as deux ou trois ? Avance. Le jeu t’aidera à trouver les autres.'], photo: '05-loupe.jpg', entier: 1, legende: 'La fontaine, vue de près' },

    { type: 'coche', question: 'Quels animaux as-tu vus ?', consigne: 'Il y en a quatre. Touche-les, puis valide.',
      choix: [
        [bete('<path d="M20 48q0-26 27-26t29 26z"/><path d="M76 42q14-8 18 2-2 8-18 6z" stroke-width="2"/><path d="M28 50l-6 12M66 50l6 12M20 46l-9 5" stroke-width="9" fill="none"/><path d="M34 46l6-18M48 46V24M62 46l-6-18" stroke="#0b1116" stroke-width="2.4"/>' + oeil(88, 43)), 'Tortue'],
        [bete('<ellipse cx="50" cy="44" rx="22" ry="15"/><path d="M30 38L14 28M70 38l16-10M32 54L20 66M68 54l12 12M42 58l-6 12M58 58l6 12" fill="none" stroke-width="5"/><path d="M14 30q-10-14 4-20l-2 9 8-4q2 14-10 15zM86 30q10-14-4-20l2 9-8-4q-2 14 10 15z"/>' + oeil(43, 38) + oeil(57, 38)), 'Crabe'],
        [bete('<path d="M12 40Q38 12 66 38L88 22v36L66 44Q38 68 12 40z"/><path d="M40 26l10-12 8 16z"/><path d="M34 32q6 8 0 17" fill="none" stroke="#0b1116" stroke-width="2.4"/>' + oeil(25, 37)), 'Poisson'],
        [bete('<path d="M12 64q-4-14 12-14t16-12 18-12 16-10" fill="none" stroke-width="10"/><path d="M70 10q16-6 18 5-4 10-18 7z"/><path d="M88 16l8-1M88 16l7 4" stroke-width="2" fill="none"/>' + oeil(80, 13)), 'Serpent'],
        [bete('<path d="M4 50q14-18 34-16 14-10 26 0l32 3v5l-32 2q-10 8-26 8Q18 46 4 50z"/><path d="M34 48l-6 14h9M54 48l4 14h9" fill="none" stroke-width="6"/><path d="M68 42h26" stroke="#0b1116" stroke-width="2" stroke-dasharray="2 3"/><path d="M26 34l4-6 5 5 5-7 5 5" fill="none" stroke-width="3"/>' + oeil(60, 34)), 'Crocodile'],
        [bete('<path d="M20 50Q36 28 60 34q14-18 26-6l10 4-12 4Q74 58 46 58z"/><path d="M20 50L6 56l14 4zM44 58l-4 14M54 57l2 15" stroke-width="4"/><path d="M34 46q12 4 24-2" fill="none" stroke="#0b1116" stroke-width="2.4"/>' + oeil(80, 30)), 'Mouette'],
        [bete('<path d="M22 66q-2-26 18-34 4-20 22-18 12 0 18 10l-2 8-14 2q-4 6-2 14l6 12-8 2-10-10q-2 8 2 14z"/><path d="M26 62Q10 66 4 54" fill="none" stroke-width="7"/><circle cx="58" cy="14" r="4"/><path d="M76 27l12-3M76 29l12 2" stroke-width="1.6"/>' + oeil(69, 22)), 'Loutre'],
        [bete('<path d="M32 38q-4-30 18-30t18 30z"/><path d="M34 36q-4 16-18 16-8 0-6 8M42 38q0 20-12 24-6 4-2 10M58 38q0 20 12 24 6 4 2 10M66 36q4 16 18 16 8 0 6 8M50 38v30" fill="none" stroke-width="7"/>' + oeil(43, 26) + oeil(57, 26)), 'Pieuvre'],
      ], bon: [0, 2, 4, 6], indices: { 0: 'une carapace', 2: 'des nageoires', 4: 'un long museau', 6: 'des poils et une longue queue' }, photo: '05-loupe.jpg', entier: 1, legende: 'La fontaine, vue de près' },

    { type: 'loupe', question: 'L’œil du guetteur', consigne: 'Regarde ce morceau dans la loupe. Touche-le sur la photo.', photo: '05-loupe.jpg', legende: 'La fontaine, avec ses animaux sculptés',
      points: [[.333, .889], [.338, .409], [.316, .517], [.194, .598], [.417, .194]], faux: 'Pas là. Regarde bien les formes, en haut et en bas.',
      dit: ['Un enfant sculpté ! Et ça, c’est quoi ?', 'Des griffes ! Et cette bouche ouverte ?', 'Trouvée ! Va voir en vrai à qui est cette tête. Et ça ?', 'Le bout de sa queue ! Elle fait le tour. Dernier morceau.'],
      aides: ['Regarde ce qu’il y a autour du morceau.', 'Je t’entoure l’endroit.'], encore: 'Montre-moi l’endroit',
      bravo: 'Des écailles : c’est le poisson ! Il est coincé dans la gueule du crocodile.' },

    { type: 'reponse', image: '05-fontaine.jpg', cadre: 45, entier: 1, alt: 'Un crocodile tient un poisson dans sa gueule', titre: 'Attrapé, mais pas avalé',
      texte: ['Tortue, loutre, poisson et crocodile. Avant, la fontaine était au port : les marins y prenaient leur eau.'],
      guetteur: ['Le poisson, c’était nous : attrapés, mais pas encore avalés.'] },

    { type: 'raconte', dessin: 'foule', son: 'vent',
      texte: ['Les cloches ont appelé tous les villages. Des centaines de gens sont venus nous délivrer.', 'De l’autre côté de l’eau, ils nous ont envoyé un message.'], bouton: 'Écouter les cloches' },

    { type: 'cloches', mot: 'ECHELLE', question: 'Que disent les cloches ?', consigne: 'Compte les gros coups : c’est la ligne. Puis les petits : c’est la case.',
      dit: ['Une lettre !', 'Continue. Écoute bien.', 'Encore quatre.', 'Tu devines le mot ?', 'Encore deux.', 'La dernière !'], faux: 'Non. Réécoute, et compte sans te presser.', encore: 'Montre-moi la lettre',
      aides: ['Pas de son ? Regarde les cloches : elles s’allument à chaque coup.', 'Je t’éclaire la lettre dans la grille.'],
      bravo: 'ÉCHELLE ! Nos amis fabriquaient des échelles pour passer le mur.' },

    { type: 'face', qui: 'vigne', nom: 'La Vigne, un ennemi', intro: 'Je commande les cavaliers, avec Kermassonnet. Que veux-tu ?',
      temps: [
        { type: 'demande', questions: [
          ['Vous étiez combien ?', 'Trente. Et trente cavaliers valent bien une armée.'],
          ['Et la nuit du 22 ?', 'J’étais à mon poste, l’épée à la main.']] },
        { type: 'vante', q: 'Raconte ta victoire.', dit: 'Avec plaisir ! Écoute bien.', regle: 'Une seule phrase est fausse. Touche-la.', faux: 2,
          phrases: [
            ['Notre ruse à la porte ? Parfaite !', 'Bien sûr que c’est vrai. Nous sommes entrés, non ?'],
            ['J’ai enfermé les habitants.', 'C’est vrai. J’ai même fait clouer leurs portes.'],
            ['Dehors, il n’y avait personne.', ''],
            ['Mes hommes gardaient les murs.', 'C’est vrai. Jour et nuit. Les pauvres.']],
          pris: 'Bon. Deux ou trois paysans, peut-être. Tu as une preuve ?', aide: 'Pense à ce que tu viens d’entendre sur la place. Qui était de l’autre côté de l’eau ?' },
        { type: 'montre', bon: 'cloche', aide: 'Qu’est-ce qui a appelé les gens de tous les villages ?', objets: [
          ['cloche', 'Bon, d’accord. Ils étaient des centaines. Et alors ? Moi, j’avais les clefs !'], ['lettre', 'Notre lettre ! Belle ruse. Mais quel rapport ?'], ['panier', 'Un panier ? Tu m’apportes à manger ?']] },
        { type: 'parle', aide: 'Les clefs, un seul homme les gardait sur lui. Tu te rappelles qui ?', choix: [
          ['Alors, tu as ouvert la porte ?', 'Moi ? Ouvrir à des centaines d’ennemis ? Jamais !'], ['Garde-les bien.', 'Merci du conseil.'], ['Kermassonnet les gardait sur lui.', '', 1]] },
      ],
      aveu: ['Oui, bon. Il ne les donnait à personne. Même pas à moi.', 'Et tous ces gens, dehors… Je les voyais depuis le mur. J’avais peur.'],
      guetteur: ['Il avait une raison d’ouvrir, mais pas les clefs.'] },

    { type: 'carnet', image: 'nuit-chemin.jpg', titre: 'Un garde a couru vers la porte', garde: 1, bouton: 'J’y vais',
      faits: [['La Vigne', 'Il avait peur. Mais il n’a jamais eu les clefs.'], ['La nuit du 22', 'Il dit qu’il était à son poste.']],
      guetteur: ['Le 22, un garde payé par les ennemis a sauté du mur, puis il a couru.', 'Pour ouvrir la porte ? Viens lui demander.'],
      famille: 'Chacun choisit un animal de la fontaine et prend la même pose. Aux autres de deviner lequel.',
      parents: ['Sur combien de pattes se tiennent les quatre animaux de la fontaine, tous ensemble ?', 'Douze. Quatre pour le crocodile, quatre pour la tortue, quatre pour la loutre, et aucune pour le poisson.'] },

    { type: 'chemin', titre: 'Trouve le clocher rond', texte: ['Cherche une tour ronde, au-dessus d’une façade claire.', 'Compte les grandes arches bouchées, en bas.'], photo: '05-eglise.jpg', legende: 'La façade claire et son clocher rond', question: 'Combien d’arches ?', choix: [[chiffre(2), 'Deux'], [chiffre(3), 'Trois'], [chiffre(5), 'Cinq']], bon: 1, faux: 'Recompte. Un arbre en cache peut-être une.', gagne: 'Une église sans église', bravo: ['Passe sur le côté : derrière ce mur, il n’y a plus d’église.', 'On a construit l’église en 1830. On n’a gardé que l’avant.'] },
  ],
}, {
  nom: 'La poudrière',
  etapes: [
    { type: 'va', image: '06-va.jpg', alt: 'Un grand bâtiment de pierre, avec une porte et une fenêtre aux volets rouges',
      but: 'Pourquoi un garde a-t-il couru vers la porte ?', titre: 'Trouve ce bâtiment', texte: 'Quitte la place et marche vers le bout de la ville. Cherche les volets rouges.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Quand il pleut, l’eau coule sur le toit. Par où sort-elle ?', 'Va voir sur le côté, tout en haut du mur.'], bouton: 'J’ai trouvé',
      aides: ['Cherche quelque chose qui dépasse, juste sous le toit.', 'Il y en a plusieurs, en pierre. On appelle ça des gargouilles.'], photo: '06-gargouille.jpg', entier: 1, legende: 'Le haut du mur, vu du côté' },

    { type: 'prouve', question: 'Par où sort l’eau ?',
      choix: [
        [tuyau('<path d="M60 34H40l-12-8-4 8-10 2 4 8-4 6 14 2q6 10 32 8z" fill="#6f675a"/><circle cx="30" cy="36" r="2.6" fill="#f2b90f"/><path d="M14 46l4 3 3-3 4 3" fill="none" stroke="#e8dfcf" stroke-width="2.4"/>'), 'Un monstre'],
        [tuyau('<path d="M60 34H24v22h36z" fill="#6f675a"/><ellipse cx="24" cy="45" rx="6" ry="11" fill="#8b8272"/><ellipse cx="24" cy="45" rx="3" ry="6" fill="#26231f"/>'), 'Un tuyau rond'],
        [tuyau('<path d="M60 36H22q-6 0-6-6v-4M60 50H30q-22 0-22-22" fill="none" stroke="#6f675a" stroke-width="4"/><path d="M58 38H26q-12-2-14-12l-4 2q2 20 20 20h30z" fill="#6f675a"/>'), 'Une corne'],
      ], bon: 1, faux: 'Non. Va sur le côté du bâtiment, et regarde juste sous le toit.', photo: '06-gargouille.jpg', entier: 1, legende: 'Le haut du mur, vu du côté' },

    { type: 'reponse', image: '06-gargouille.jpg', cadre: 8, entier: 1, alt: 'Un tuyau de pierre sort du mur, sous le toit', titre: 'Garder la poudre au sec',
      texte: ['Dès 1835, on gardait ici la poudre à canon, jusqu’à 53 tonneaux. Mouillée, elle ne servait plus à rien.'],
      guetteur: ['Ici, on se battait contre l’eau. Les gardes, contre le sommeil.'] },

    { type: 'raconte', dessin: 'garde', son: 'vent',
      texte: ['Chaque nuit, nos amis faisaient semblant d’attaquer. Les gardes couraient d’une tour à l’autre, pour rien.', 'Cinq nuits sans dormir ! Prends la place d’un garde.'], bouton: 'Monter la garde' },

    { type: 'garde', question: 'Suis les alertes', consigne: 'Des feux vont s’allumer sur les tours. Retiens le chemin, puis refais-le.',
      dit: ['Bien vu. La suivante est plus longue.', 'Encore une alerte ! Ils vont plus vite.', 'La dernière. Tiens bon !'], rate: 'Raté ! Tu cours du mauvais côté. Regarde, ça recommence.', encore: 'Plus lentement',
      aides: ['Dis le nom des tours à voix haute. À deux, c’est plus facile.', 'Je ralentis les feux pour toi.'],
      bravo: 'Le jour se lève. Au pied du mur, des miettes de pain. Quelqu’un est passé.' },

    { type: 'face', qui: 'soldat', nom: 'Le garde, payé par les ennemis', intro: 'Tu ne vas rien répéter à mes chefs ?',
      temps: [
        { type: 'demande', questions: [
          ['Pourquoi étais-tu ici ?', 'On me payait. Moi, je n’avais rien contre cette ville.'],
          ['Et la nuit du 22 ?', 'J’étais sur le mur, près de la porte. J’ai sauté en bas, et j’ai couru.']] },
        { type: 'parle', q: 'Tu étais fatigué ?', dit: 'Moi ? J’étais en pleine forme !', aide: 'Tu as pris sa place, tout à l’heure. Combien de nuits a-t-il couru ?', choix: [
          ['C’est vrai, tu as bonne mine.', 'Merci. Enfin… tu trouves ?'], ['Après cinq nuits sans dormir ?', 'Bon. Je tenais debout. À peine.', 1], ['Alors, fais dix pompes.', 'Avec l’armure ? Non merci.']] },
        { type: 'montre', q: 'Qui passait devant toi, la nuit ?', dit: 'Personne. Pas un chat.', bon: 'miettes', aide: 'Au lever du jour, tu as trouvé quelque chose au pied du mur.', objets: [
          ['clefs', 'Je ne les ai jamais touchées. Je le jure.'], ['cloche', 'Ne me parle plus de cloches. J’en rêve encore.'], ['miettes', 'Des miettes ? C’est… un oiseau. Voilà. Un oiseau.']] },
        { type: 'silence', regle: 'N’insiste pas. Pose ton doigt, fixe-le, et ne dis plus un mot. Toute la famille.', bouton: 'Pose ton doigt et tais-toi', lache: 'Ah. Tu vois ? Je n’ai rien à dire.',
          lignes: ['Quoi ?', 'C’était un oiseau, je te dis.', 'Un gros oiseau.', 'Arrête de me regarder comme ça…', 'Bon ! D’accord ! D’ACCORD !'] },
      ],
      aveu: ['Une femme passait, avec un panier. Elle me donnait du pain, et je me taisais.', 'Le 22, elle partait vers le bout de la ville. Juste après, j’ai entendu courir vers la porte.'],
      guetteur: ['La femme d’un côté, l’ombre de l’autre. Ce sont deux personnes.'] },

    { type: 'carnet', image: 'nuit-passage.jpg', titre: 'Et les échelles ?', garde: 1, bouton: 'J’y vais',
      faits: [['Le garde', 'Il a couru vers la porte. On ne sait pas pourquoi.'], ['La femme au panier', 'Le 22, elle s’éloignait de la porte.']],
      guetteur: ['Nos amis avaient des échelles. Si l’un d’eux a passé le mur, notre héros venait de dehors.', 'Viens vérifier.'],
      famille: 'Trouvez le cadre vide sur la façade. Une plaque a disparu ! Chacun invente ce qu’il y avait d’écrit dessus.',
      parents: ['Les murs ont de toutes petites fentes. À quoi servaient-elles ?', 'À faire passer l’air, pour que la poudre reste sèche.'] },

    { type: 'chemin', titre: 'Trouve le Fer à Cheval', texte: ['C’est une énorme tour ronde, au bout de la ville, au-dessus de l’eau.', 'Reste derrière les barrières.'], question: 'À quoi servait-elle ?', choix: [[dessinFer, 'Aux chevaux'], [dessinCanon, 'Aux canons'], [dessinTonneau, 'Au vin']], bon: 1, faux: 'Non. Regarde ce qu’elle surveille.', gagne: 'Pas un seul cheval', bravo: ['Elle avait trois étages de canons. Ceux du bas tiraient au ras de l’eau.', 'On l’appelle Fer à Cheval à cause de sa forme.'] },
  ],
}, {
  nom: 'La porte au Vin',
  etapes: [
    { type: 'va', image: '07-va.jpg', cadre: 80, alt: 'Une grande porte en pointe, percée dans un mur très haut',
      but: 'Le héros est-il passé par-dessus le mur ?', titre: 'Trouve cette porte', texte: 'Elle donne sur le port. Reste devant, côté ville.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Envoie quelqu’un au pied du mur, puis éloigne-toi de dix pas.', 'Ferme un œil. Mesure cette personne avec ton pouce.', 'Combien de fois tient-elle jusqu’en haut du mur ?'], bouton: 'J’ai compté',
      aides: ['Tends bien le bras. Fais monter ton pouce, une personne après l’autre.', 'Tu es seul ? Imagine-toi debout devant la porte, puis empile-toi.'], photo: '07-mur.jpg', entier: 1, legende: 'Le mur, au-dessus de la porte au Vin' },

    { type: 'pile', question: 'Combien de personnes empilées ?', consigne: 'Arrête-toi quand la pile touche le haut du mur.', bon: [4, 7],
      bas: 'Trop court ! Le haut du mur est encore loin. Mesure encore.', haut: 'Trop haut ! La pile dépasse le mur. Mesure encore.' },

    { type: 'reponse', image: '07-mur.jpg', entier: 1, alt: 'Le haut du mur, avec ses petites fentes', titre: 'Un mur de géant',
      texte: ['Les murs font 8 à 10 mètres, vus du dehors : six ou sept enfants comme toi.', 'Ici, des bateaux déchargeaient leur vin. La porte a gardé ce nom.'] },

    { type: 'raconte', dessin: 'echelle', son: 'vent',
      texte: ['Nos amis ont posé leurs échelles contre le mur, tout près d’ici.', 'Trop courtes ! Personne n’a pu passer.'], bouton: 'Alors, qui a ouvert ?' },

    { type: 'lettres', question: 'Les mots cachés', consigne: 'Trouve les neuf mots, en ligne ou en colonne. Les lettres qui restent disent où était le héros.',
      dit: ['Encore un !', 'Plus que deux.', 'Plus que trois.', 'Encore quatre.', 'Encore cinq.', 'Encore six.', 'Encore sept.', 'Un de trouvé. Encore huit.'], faux: 'Ce mot n’est pas dans la liste.', encore: 'Montre-moi un mot',
      aides: ['Commence par le plus long. Tu l’as entendu dans les cloches.', 'Je t’éclaire le début et la fin d’un mot.'],
      bravo: 'Il reste DEDANS ! La porte a été ouverte de l’intérieur.' },

    { type: 'prouve', geste: 3, question: 'Et qui était dehors, le 22 ?', choix: Object.entries(CANDIDATS).map(([c, n]) => [`<img src="images/portraits/${c}.jpg" alt="">`, n]), bon: Object.keys(CANDIDATS).indexOf('capitaine'),
      faux: 'Non. Un seul t’a dit qu’il était dehors, la nuit du 22.' },

    { type: 'carnet', image: 'nuit-mur.jpg', titre: 'Il en reste cinq', garde: 1, ombres: 1, ecartes: ['capitaine'], bouton: 'Je vais le voir',
      faits: [['La porte', 'On l’a ouverte de l’intérieur.'], ['Le capitaine', 'Le guetteur l’a vu dehors, le 22. Ce n’est pas lui.']],
      guetteur: ['Un homme se vante d’avoir sauvé la ville : le domestique de La Vigne.', 'Il est tout au bout, il regarde la mer.'],
      famille: 'Avec la même astuce du pouce, combien de fois le plus grand de la famille tient-il dans la hauteur de la porte ?',
      parents: ['Une échelle a 20 barreaux, un tous les 30 centimètres. Le mur fait 9 mètres. Combien de barreaux manque-t-il ?', 'Dix. L’échelle monte à 6 mètres. Il manque 3 mètres, donc 10 barreaux. Les mesures de l’échelle sont inventées.'] },

    { type: 'chemin', titre: 'Trouve les boulets', texte: ['Des boulets de métal sont coincés dans le mur, près de la tour au Vin.', 'Cherche-les bien, et compte.'], question: 'Combien de boulets ?', choix: [[chiffre(2), 'Deux'], [chiffre(3), 'Trois'], [chiffre(5), 'Cinq']], bon: 1, faux: 'Pas tout à fait. Regarde encore le mur.', gagne: 'Trois boulets, et un piège', bravo: ['Ils ne sont pas de notre histoire.', 'Ils datent du 19e siècle, 300 ans après la nuit du 22.'] },
  ],
}, {
  nom: 'La cale',
  etapes: [
    { type: 'va', image: '08-va.jpg', alt: 'Un sol en pavés qui descend vers l’eau, entre deux murs',
      but: 'Le domestique a-t-il sauvé la ville ?', titre: 'Va au bout de la ville', texte: 'Suis la rue jusqu’à l’eau. Reste en haut de la pente : ça glisse.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Ici, une porte fermait la ville. Elle a disparu.', 'Reste en haut. Comment descend-on jusqu’à l’eau ?'], bouton: 'J’ai trouvé',
      aides: ['Regarde sous tes pieds, puis suis le sol des yeux jusqu’à l’eau.', 'Une charrette pourrait descendre par là. Dans un escalier, non.'], photo: '08-cale.jpg', entier: 1, legende: 'Le sol, au bout de la rue' },

    { type: 'prouve', question: 'Comment descend-on ?',
      choix: [
        [quai('<path d="M0 30h30v14h16v14h16v14h16v14h42v24H0z" fill="#8b8272"/><path d="M0 30h30v14h16v14h16v14h16v14" fill="none" stroke="#d8cbb0" stroke-width="3"/>'), 'Un escalier'],
        [quai('<path d="M0 30h26v80H0z" fill="#8b8272"/><path d="M26 34l62 26" stroke="#7a5a36" stroke-width="8"/><path d="M26 6l58 50" stroke="#39434a" stroke-width="3"/><path d="M20 0h10v34H20z" fill="#6f675a"/>'), 'Un pont-levis'],
        [quai('<path d="M0 30l120 56v24H0z" fill="#8b8272"/><path d="M0 30l120 56" stroke="#d8cbb0" stroke-width="3"/><path d="M14 46l8-6M34 56l8-6M54 65l8-6M74 74l8-6M10 66l8-6M30 76l8-6M50 85l8-6M12 88l8-6M32 96l8-6" stroke="#6b6354" stroke-width="3"/>'), 'Une pente en pavés'],
      ], bon: 2, faux: 'Non. Regarde encore le sol, jusqu’au bord de l’eau. Sans descendre.', photo: '08-cale.jpg', entier: 1, legende: 'Le sol, au bout de la rue' },

    { type: 'reponse', image: '08-cale.jpg', cadre: 45, entier: 1, alt: 'La pente en pavés, avec des algues en bas', titre: 'La porte du Passage',
      texte: ['On a détruit la porte et fait cette pente pour le bac, le bateau qui traverse.'],
      guetteur: ['En 1576, les cavaliers attendaient des bateaux. La Vigne venait voir tous les jours, avec sa grosse chaîne d’or.'] },

    { type: 'raconte', dessin: 'large', son: 'vent',
      texte: ['Les cavaliers avaient appelé La Rochelle à l’aide. Si ses bateaux arrivaient à temps, nous étions perdus.', 'Mais le vent soufflait contre eux.'], bouton: 'Prendre la barre' },

    { type: 'bateau', question: 'Contre le vent', consigne: 'Te voilà marin ennemi. Touche un point pour avancer vers la ville. Après chaque coup, le vent te repousse d’une case.',
      choc: 'Le vent t’a jeté sur un rocher ! Tu repars d’où tu étais.', dit: ['Tu vois ? Tu avances, il te repousse.', 'Regarde où tu vas finir, pas où tu vas.'], encore: 'Montre-moi le chemin',
      aides: ['Avance de deux cases quand tu peux. Avec une seule, tu fais du sur-place.', 'Je t’éclaire la prochaine case.'],
      bravo: 'Trop tard ! La porte est déjà ouverte.' },

    { type: 'face', qui: 'domestique', nom: 'Le domestique de La Vigne', intro: 'Je travaille pour La Vigne. Il m’envoie regarder la mer.',
      temps: [
        { type: 'demande', questions: [
          ['Et la nuit du 22 ?', 'J’étais avec mon maître. On se cachait dans le foin.'],
          ['Il paraît que tu as sauvé la ville ?', 'Parfaitement ! Et on m’a bien récompensé.']] },
        { type: 'parle', q: 'Les bateaux arrivent quand ?', dit: 'Demain. Le vent est très bon.', aide: 'Tu viens de tenir la barre. Il soufflait comment, ce vent ?', choix: [
          ['Super, j’attends avec toi.', 'C’est ça. Assieds-toi. Ça peut être long.'], ['Tu vois déjà des voiles ?', 'Là-bas ! Ah non. C’est une mouette.'], ['Le vent les repousse.', 'Bon. Ils ne viendront pas. Mais j’ai quand même sauvé la ville !', 1]] },
        { type: 'detail', q: 'Montre-moi ta récompense.', dit: 'Ma récompense ? Heu… je l’ai laissée chez moi.', regle: 'Il la cache sur lui. Glisse ton doigt, et lâche sur ce qui brille.', ou: [.385, .62], moi: 'Et ça, à ton cou ?', aide: 'Il a remonté son col. Regarde de plus près.',
          zones: [[0, .5, .16, 1, 'Ça, c’est ma lanterne.'], [.16, 0, .75, .24, 'Mes cheveux ? Il y a encore du foin dedans.'], [.35, .24, .72, .53, 'Quoi ? J’ai quelque chose sur le nez ?'], [.16, .56, 1, 1, 'Ma veste ? Elle est vieille. Rien à voir.'], [0, 0, 1, 1, 'C’est un mur. Tu interroges les murs ?']],
          pris: 'Cette chaîne en or ? C’est… un cadeau.' },
        { type: 'parle', aide: 'Je t’ai déjà parlé d’une grosse chaîne d’or. Qui la portait, sur le mur ?', choix: [
          ['Un cadeau de qui ?', 'Heu… du roi. En personne.'], ['Elle est à La Vigne.', '', 1], ['Elle te va bien.', 'N’est-ce pas ?']] },
      ],
      aveu: ['Oui, elle est à mon maître. Je la gardais pour racheter ma vie.', 'On m’a attrapé quand même, et condamné. On ne fait pas ça à un héros.'],
      guetteur: ['Le foin, par contre, c’est vrai.'] },

    { type: 'coche', geste: 3, trois: 1, question: 'Qui peux-tu écarter ?', consigne: 'Le 22, deux d’entre eux se cachaient. Touche-les, puis valide.',
      choix: Object.entries(CANDIDATS).filter(([c]) => c !== 'capitaine').map(([c, n]) => [`<img src="images/portraits/${c}.jpg" alt="">`, n]), bon: [1, 3], faux: 'Pas encore. Qui était dans le foin, cette nuit-là ?' },

    { type: 'carnet', image: 'nuit-chenal.jpg', titre: 'Il en reste trois', garde: 1, ombres: 1, ecartes: ['capitaine', 'vigne', 'domestique'], bouton: 'J’y vais',
      faits: [['La Vigne et son domestique', 'Le 22, ils se cachaient dans le foin.']],
      guetteur: ['Cette nuit-là, le chef s’est endormi, les clefs attachées au bras.', 'Mais dans quelle maison ? Viens, je vais te montrer.'],
      parents: ['Avec un bon vent, il fallait 24 heures entre Concarneau et La Rochelle. Un messager part le 17 au soir. Quand les secours peuvent-ils arriver, au plus tôt ?', 'Le 19 au soir : un jour pour aller, un jour pour revenir. C’est trois jours avant la fin. Le vent aussi a sauvé la ville.'] },

    { type: 'chemin', titre: 'Trouve ce panneau', texte: ['Il est écrit « Carré des Larrons ».', 'Tout près, une petite porte perce le mur.'], photo: '08-larrons.jpg', legende: 'Le panneau du Carré des Larrons', question: 'Un larron, c’est quoi ?', choix: [[dessinPoisson, 'Un poisson'], [dessinSac, 'Un voleur'], [dessinAncre, 'Un marin']], bon: 1, faux: 'Non. C’est quelqu’un qu’on n’invite pas chez soi.', gagne: 'La porte qui porte malheur', bravo: ['Seuls les voleurs condamnés passaient par cette porte. Une barque les attendait.', 'On disait que passer dessous portait malheur. Qui ose ?'] },
  ],
}, {
  nom: 'La cour au puits',
  etapes: [
    { type: 'va', image: '09-va.jpg', alt: 'Un vieux puits en pierre, avec un toit rond couvert de mousse',
      but: 'Qui pouvait prendre les clefs du chef ?', titre: 'Trouve ce puits', texte: 'Reviens vers les maisons. Il se cache dans une cour, couvert de mousse.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Il est gris. Mais une partie n’a pas la même couleur.', 'Laquelle ? Fais le tour, sans grimper dessus.'], bouton: 'J’ai trouvé',
      aides: ['Regarde entre le bas et le toit.', 'Regarde les colonnes. Compare-les au reste.'], photo: '09-puits.jpg', entier: 1, legende: 'Le puits, vu de près' },

    { type: 'prouve', question: 'De quelle couleur sont les colonnes ?',
      choix: [[puits('#2f3335'), 'Noires'], [puits('#c98d76'), 'Roses'], [puits('#eceae2'), 'Blanches']],
      bon: 1, faux: 'Non. Mets la main sur une colonne, et regarde la pierre de près.', photo: '09-puits.jpg', entier: 1, legende: 'Le puits, vu de près' },

    { type: 'reponse', image: '09-puits.jpg', entier: 1, alt: 'Les colonnes roses du puits', titre: 'Un puits voyageur',
      texte: ['Il n’était pas là en 1576. Il vient du château de Kériolet, et on l’a posé ici dans les années 1960.'],
      guetteur: ['Le Bris habitait par ici. Et devine qui dormait chez lui : le chef des cavaliers, avec les clefs.'] },

    { type: 'raconte', dessin: 'chambre', son: 'vent',
      texte: ['Le 22, le chef dormait tout habillé, les clefs attachées au bras.', 'Notre héros est entré sans bruit. Prends sa place.'], bouton: 'Entrer sans bruit' },

    { type: 'noeuds', question: 'Les trois nœuds', consigne: 'Maintiens le bouton quand il ronfle. Lâche dès qu’il bouge.',
      rate: 'Il a ouvert un œil ! Lâche, et recommence ce nœud.', dit: ['Un nœud ! Il dort moins bien.', 'Encore un seul. Doucement…'], encore: 'Reste calme',
      aides: ['Dès qu’il bouge, lève le doigt. N’attends pas qu’il ouvre l’œil.', 'Tes doigts vont plus vite, maintenant.'],
      bravo: 'Tu as les clefs… et il ouvre les yeux ! Le héros l’a assommé, puis il a couru.' },

    { type: 'face', qui: 'servante', nom: 'La servante de Le Bris', intro: 'Attends, je pose mon panier. Voilà. Demande.',
      temps: [
        { type: 'demande', questions: [
          ['Tu habitais où ?', 'Ici, chez Le Bris. Le chef des cavaliers dormait dans la chambre du haut.'],
          ['Qui a pris les clefs ?', 'Je ne sais pas. On a retrouvé leur chef par terre, assommé.']] },
        { type: 'versions', q: 'Que faisait ton maître, le 22 ?', dit: 'Il dormait. Demande-lui, il te dira pareil.', regle: 'Il te l’a déjà raconté. Compare. Touche la ligne qui ne colle pas.', qui: [['marchand', 'Le Bris'], ['servante', 'La servante']], bon: 2,
          lignes: [['J’étais dans mon lit.', 'Il était couché.', 'Couché, dans son lit. C’est bien ce qu’il t’a dit, non ?'], ['J’avais soufflé ma bougie.', 'Sa chambre était toute noire.', 'Sans bougie, il fait noir. Où est le problème ?'], ['Les cris m’ont réveillé.', 'Je l’ai secoué pour le réveiller.']],
          moi: 'Lui, il dit que ce sont les cris !', pris: 'Ah… Je me suis trompée. En tout cas, je n’ai pas quitté la maison.', aide: 'Regarde comment il s’est réveillé.' },
        { type: 'montre', bon: 'panier', aide: 'Le garde t’a parlé d’une femme. Que portait-elle ?', objets: [
          ['foin', 'Du foin ? Ce n’est pas moi qui me cachais là-dedans.'], ['panier', 'Mon panier ? Je… je l’emporte partout.'], ['clefs', 'Je ne les ai jamais eues. C’est vrai, ça.']] },
        { type: 'parle', aide: 'Elle a peur qu’on la punisse. Pourtant, elle n’a rien fait de mal.', choix: [
          ['Tu volais les cavaliers ?', 'Moi, une voleuse ? Va-t’en !'], ['Le garde m’a parlé du pain. Bravo.', '', 1], ['Dis la vérité, ou j’appelle le garde !', 'Appelle-le. Je n’ai pas peur de lui.']] },
      ],
      aveu: ['C’est moi qui sortais. Je portais du pain aux gens enfermés. Mon maître se taisait pour me protéger.', 'Le 22, j’étais dehors. Je ne l’ai pas vu dormir.'],
      guetteur: ['Voilà donc qui il protégeait.'] },

    { type: 'carnet', image: 'nuit-puits.jpg', titre: 'Il ne reste que la porte', garde: 1, ombres: 1, ecartes: ['capitaine', 'vigne', 'domestique'], bouton: 'J’y retourne',
      faits: [['La servante', 'Le 22, elle portait du pain, loin de la porte.'], ['Le marchand', 'Il dit qu’il dormait. Personne ne l’a vu.'], ['Le garde', 'Il a couru vers la porte.']],
      guetteur: ['Retourne là où tout a commencé. C’est l’heure de donner un nom.'],
      famille: 'Le puits a trois sortes de pierres. Le premier qui touche une grise, une rose et une noire a gagné.',
      parents: ['Pourquoi un château a-t-il donné son puits à la ville ?', 'Son propriétaire voulait lui vendre le château. Il espérait que le puits donnerait envie. Raté.'] },

    { type: 'chemin', titre: 'Trouve les trous', texte: ['Il y a des trous dans le mur, juste à côté du puits.', 'Ce n’est pas un hasard.'], question: 'À quoi servaient-ils ?', choix: [[dessinOiseau, 'Aux oiseaux'], [dessinPoisson, 'Aux sardines'], [dessinCanon, 'Aux canons']], bon: 1, faux: 'Non. Pense à ce qu’on pêche ici.', gagne: 'Écrasées !', bravo: ['On y coinçait une grosse poutre. Elle écrasait les sardines dans un tonneau.', 'L’huile qui coulait servait à s’éclairer.'] },
  ],
}, {
  nom: 'Retour à la porte',
  etapes: [
    { type: 'va', image: '10-va.jpg', alt: 'L’arche de la porte, au bout du pont',
      but: 'Comment s’appelle notre héros ?', titre: 'Reviens à la porte', texte: 'Sors de la ville, puis retourne-toi. Reste sur le côté.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['De chaque côté du blason cassé, il y a un long trou, tout étroit.', 'À ton avis, qu’est-ce qui en sortait ?'], bouton: 'J’ai une idée',
      aides: ['Il y en a deux, de la même taille, juste au-dessus de l’arche.', 'C’était long, solide, et ça bougeait de haut en bas.'], photo: '10-fentes.jpg', entier: 1, legende: 'Les deux trous, de chaque côté du blason' },

    { type: 'prouve', question: 'Qu’est-ce qui en sortait ?',
      choix: [
        [entree('<path d="M38 26l-8 16M82 26l8 16" stroke="#2b3236" stroke-width="9"/><circle cx="29" cy="44" r="6" fill="#2b3236"/><circle cx="91" cy="44" r="6" fill="#2b3236"/>'), 'Des canons'],
        [entree('<path d="M36 14v44M84 14v44" stroke="#6d4a26" stroke-width="3"/><path d="M37 16h16v26l-8-6-8 6zM85 16h16v26l-8-6-8 6z" fill="#a52f20"/>'), 'Des drapeaux'],
        [entree('<path d="M36 20l-14 32M84 20l14 32" stroke="#7a5230" stroke-width="7" stroke-linecap="round"/><path d="M22 52v44M98 52v44" stroke="#2b3236" stroke-width="2.5" stroke-dasharray="4 2"/><path d="M42 88h36l22 12H20z" fill="#8f6233"/><path d="M36 92h48M28 96h64" stroke="#5a3c1f" stroke-width="1.5"/>'), 'Deux grands bras'],
      ], bon: 2, faux: 'Non. Le trou est haut et très étroit. Qu’est-ce qui peut monter et descendre dedans ?', photo: '10-fentes.jpg', entier: 1, legende: 'Les deux trous, de chaque côté du blason' },

    { type: 'reponse', image: '10-fentes.jpg', entier: 1, alt: 'Deux fentes étroites, de chaque côté du blason', titre: 'Un pont qui se lève',
      texte: ['Deux grands bras de bois. Ils tiraient le pont avec des chaînes : un pont-levis.'],
      guetteur: ['Cette nuit-là, le pont était levé. Pour le faire tomber, il fallait ouvrir la porte.'] },

    { type: 'raconte', dessin: 'saut', son: 'fuite',
      texte: ['Notre héros arrive avec un tas de clefs. Laquelle est la bonne ?', 'Le garde saute du mur, l’épée à la main : « Trahison ! »'], bouton: 'Prendre les clefs' },

    { type: 'serrure', question: 'La serrure', consigne: 'Fais tourner la clef avec ton doigt. Quand elle brille, ne bouge plus. Trois fois, avant que le garde arrive !',
      dit: ['Un ressort ! Encore deux.', 'Encore un seul. Il arrive !'], rate: ['Il t’a rattrapé ! Recommence.', 'Il t’a rattrapé ! Un ressort s’est refermé.'], encore: 'Éloigne le garde',
      aides: ['Tourne lentement. Plus tu approches, plus la serrure brille.', 'Le garde a trébuché. Et la serrure devient plus facile.'],
      bravo: 'Elle tourne ! En 1576, la toute première clef était la bonne.' },

    { type: 'tri', question: 'Qui a pu le faire ?', noms: ['servante', 'marchand', 'soldat'], bouton: 'J’ai un nom',
      // Une question à la fois. « bon » : la réponse. Le rappel s'ouvre à la demande, ou après une erreur.
      lignes: [
        { titre: 'Pouvait sortir', consigne: 'Qui pouvait être dehors, la nuit ? Touche tous ceux qui le pouvaient.', bon: ['servante', 'marchand', 'soldat'],
          rappel: 'La servante portait du pain. La porte du marchand n’était pas clouée. Le garde surveillait le mur.', bravo: 'Oui, tous les trois. Il faut chercher plus loin.' },
        { titre: 'Même maison que le chef', consigne: 'Qui vivait dans la maison où dormait le chef, avec les clefs ?', bon: ['servante', 'marchand'],
          rappel: 'Le chef dormait chez Le Bris, le marchand. La servante t’a dit où elle habitait.', bravo: 'Oui, la servante et le marchand. Le garde, lui, vivait ailleurs.' },
        { titre: 'Personne ne l’a vu', consigne: 'La nuit du 22, qui n’a été vu par personne ?', bon: ['marchand'],
          rappel: 'Le garde a vu passer la servante, et elle l’a vu aussi. Le marchand dit qu’il dormait. Qui peut le prouver ?', bravo: 'Regarde le tableau. Une seule personne a ses trois cases.' },
      ], faux: 'Pas tout à fait. Relis les indices.' },

    { type: 'nomme', question: 'Qui a rouvert la porte ?', consigne: 'Mettez-vous d’accord. Puis touche son visage.', noms: ['servante', 'marchand', 'soldat'], bon: 'marchand', bouton: 'C’est mon héros',
      non: { servante: 'Elle a eu beaucoup de courage. Mais le 22, le garde l’a vue partir de l’autre côté, vers le bout de la ville.', soldat: 'Il courait, oui. Mais derrière notre héros, pour l’arrêter. Il n’a jamais eu les clefs.' } },

    { type: 'aveu', qui: 'marchand', nom: 'Charles Le Bris, marchand',
      dit: ['Oui. C’était moi.', 'Leur chef dormait chez moi. J’avais peur de passer pour un traître. Alors, j’ai menti.'],
      guetteur: ['Charles Le Bris. Alors, c’était toi.'] },

    { type: 'course', question: 'La nuit du 22 janvier', pas: [
      { t: 'Le chef des cavaliers s’est endormi chez Le Bris. Le Bris lui a pris les clefs.', qui: { marchand: [262, 250] } },
      { t: 'La Vigne et son domestique avaient peur. Ils se cachaient dans le foin.', qui: { vigne: [304, 368], domestique: [360, 368] } },
      { t: 'La servante portait du pain. Le garde l’a vue partir vers le bout de la ville.', qui: { servante: [88, 140], soldat: [128, 386] } },
      { t: 'Dehors, le capitaine et des centaines d’amis attendaient.', qui: { capitaine: [90, 526] } },
      { t: 'Le Bris a couru jusqu’à la porte. Le garde a sauté du mur pour l’arrêter.', qui: { marchand: [196, 440], soldat: [132, 440] }, trait: 1, son: 'fuite' },
      { t: 'La première clef a tourné. Nos amis sont entrés. La ville était sauvée !', qui: { marchand: [196, 526], soldat: [128, 440] }, trait: 1, jour: 1, son: 'porte' },
    ] },

    { type: 'passage', image: 'nuit-porte.jpg', titre: 'Dis-lui merci',
      guetteur: ['Personne ne l’a jamais fait. Mettez-vous devant la porte.', 'Tous ensemble, à voix haute : « Merci, Charles Le Bris ! »'], bouton: 'C’est fait' },

    { type: 'fin', image: 'nuit-porte.jpg', titre: 'Je peux quitter mon poste',
      guetteur: ['J’attendais son nom depuis si longtemps. Vous me l’avez rendu.', 'Garde bien la ville. C’est ton tour.'] },
  ],
}];

export const SOURCES = {
  vrai: ['Les cavaliers étaient protestants, et la ville était catholique. C’était l’époque des guerres de Religion. (Jean Moreau)', 'Le Bris ne savait pas quelle clef ouvrait la porte. La première essayée a été la bonne, et le pont-levis est tombé. Un soldat avait sauté du mur et le suivait, l’épée à la main. (Jean Moreau)', 'Charles Le Bris était un jeune marchand, né à Quimper. (Jean Moreau)', 'Les bras du pont-levis passaient dans les deux fentes. Il a disparu au début du 20e siècle. (Guide de la Ville-Close)', 'La porte a été refaite entre 1692 et 1699. (Réseau des sites Vauban)',
    'Kermassonnet logeait chez Le Bris. Il dormait tout habillé, les clefs attachées au bras. (Jean Moreau)', 'D’après Jean Moreau, Le Bris n’a pas assommé Kermassonnet et l’homme qui dormait avec lui : il les a tués. Le jeu adoucit ce passage.', 'Le puits vient du château de Kériolet. Il a été installé dans les années 1960. (Guide de la Ville-Close)',
    'Un messager est parti en bateau pour La Rochelle, à 24 heures de mer. Le vent était contraire, et le secours n’est jamais venu. (Jean Moreau)', 'La Vigne portait une grosse chaîne d’or. On l’a trouvé caché dans le foin. (Jean Moreau)', 'Son domestique a voulu racheter sa vie avec cette chaîne. Il a été jugé à Rennes et exécuté. (Jean Moreau)', 'La porte du Passage a été détruite à la fin du 18e siècle. (Guide de la Ville-Close)',
    'La deuxième nuit, des échelles ont été posées entre la porte au Vin et une tour voisine. Elles étaient trop courtes. (Jean Moreau)', 'Du bois et de la paille avaient été apportés pour brûler la porte. (Jean Moreau)', 'Les murs font 8 à 10 mètres de haut. (Ville de Concarneau)', 'Au 15e siècle, on déchargeait du vin d’Aquitaine à la porte au Vin. (Guide de la Ville-Close)',
    'La poudrière date de 1835 et pouvait contenir 53 tonneaux. (Guide de la Ville-Close ; Ouest-France)', 'La nuit, les gens du dehors faisaient de fausses attaques, et un soldat a sauté du mur pour courir vers la porte. (Jean Moreau)',
    'La fontaine date de 1856. Elle était d’abord sur le quai Pénéroff. (Ville de Concarneau)', 'Son crocodile est un gavial du Gange. (Le Télégramme)', 'Des centaines de gens sont venus au secours de la ville. (Jean Moreau)',
    'La façade de la chapelle de l’hôpital date du 16e siècle, et sa statue de saint Guénolé de 1954. (Diocèse de Quimper)', 'Les habitants étaient enfermés, sauf ceux qui logeaient des cavaliers. Le marchand Le Bris en logeait. (Jean Moreau)', 'Les marins séchaient leurs filets dans les greniers. (Guide de la Ville-Close)',
    'Le capitaine était absent le jour de l’attaque. (Jean Moreau)', 'D’après le guide de la Ville-Close, aucun gouverneur n’a habité la maison du Gouverneur, et son étage en bois date du 17e siècle.',
    'Le 17 janvier 1576, des cavaliers ont pris la ville par ruse. Le portier a été tué en ramassant des lettres. (Jean Moreau)',
    'La porte a été rouverte le 22 janvier. (Jean Moreau)', 'Une trentaine de cavaliers, et un chef, Kermassonnet, qui gardait les clefs. (Jean Moreau)', 'Un poste de guet se trouvait à la place du beffroi. (Guide de la Ville-Close)', 'Le cadran solaire date de 1853. (Ouest-France)', 'Le blason royal a été posé en 1819 et martelé en 1830. (Guide de la Ville-Close, office de tourisme)',
    'Il ne reste que l’avant de l’église de 1830. Le reste a été démoli. (Guide de la Ville-Close)', 'Le Fer à Cheval avait trois étages de canons. (Guide de la Ville-Close)', 'Trois boulets du 19e siècle sont fichés dans le mur, près de la tour au Vin. (Guide de la Ville-Close)', 'La porte des Larrons servait aux condamnés à mort. (Guide de la Ville-Close)', 'Les trous près du puits tenaient les presses à sardines. (Guide de la Ville-Close, circuit des conserveries)'],
  invente: ['Tous les interrogatoires. Personne n’a écrit ce que ces gens ont répondu.', 'Les aveux de Le Bris, et la raison de son mensonge.', 'L’endroit de la maison du marchand, et tout ce que raconte la servante.', 'La course en pleine nuit. D’après Jean Moreau, les cavaliers veillaient la nuit et dormaient le jour : la porte a sans doute été rouverte de jour.', 'Ce que raconte le domestique, et sa cachette dans le foin avec son maître.', 'La carte du bateau et ses rochers.', 'Le pain, les miettes et la femme au panier.', 'Ce que raconte le soldat.', 'Le code des cloches.', 'Ce que raconte La Vigne. Lui a vraiment existé.', 'Le guetteur et ce qu’il dit.', 'Tout ce que raconte le capitaine, et ses dix soldats.', 'Les trois voisins, et la porte qui s’ouvrait la nuit.', 'L’endroit où habitait le marchand, et ce qu’il raconte.', 'Le chemin de l’ombre dans la ville.', 'La lettre et son mot de passe.', 'La servante, l’une des six ombres.', 'Tous les visages. Ce sont des images créées par IA.'],
};
