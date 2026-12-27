// Version 2 : tout le contenu est ici, le moteur est dans jeu.js. Cahier des charges : onglet « Concarneau V2 ».
// Règle des temps : aujourd'hui au présent, 1576 au passé. Trois phrases au plus par écran.

const feuilles = [...Array(16)].map((_, i) => { const a = i * Math.PI / 8; return `<ellipse cx="${(60 + 40 * Math.cos(a)).toFixed(1)}" cy="${(62 + 46 * Math.sin(a)).toFixed(1)}" rx="10" ry="6" transform="rotate(${i * 22.5 + 60} ${(60 + 40 * Math.cos(a)).toFixed(1)} ${(62 + 46 * Math.sin(a)).toFixed(1)})"/>`; }).join('');
const blason = milieu => `<svg viewBox="0 0 120 124" aria-hidden="true"><path d="M4 4h112v116H4z" fill="#8d8674"/><path d="M4 4h112v116H4z" fill="none" stroke="#5d5849" stroke-width="4"/><g fill="#c9c0a6" stroke="#6f6856" stroke-width="1.5">${feuilles}</g><ellipse cx="60" cy="62" rx="30" ry="36" fill="#a69e88" stroke="#6f6856" stroke-width="2"/>${milieu}</svg>`;
const lys = (x, y) => `<path d="M${x} ${y - 11}q7 8 0 17-7-9 0-17zM${x - 2} ${y + 5}q-10 2-9-7 7-1 9 7zM${x + 2} ${y + 5}q10 2 9-7-7-1-9 7zM${x - 6} ${y + 5}h12v3h-12z" fill="#3b372c"/>`;

// Le bas de l'étage en bois, avec trois bouts de poutre.
const poutres = f => `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M0 0h120v110H0z" fill="#d9b878"/><path d="M0 0h120v30H0z" fill="#e6cb92"/><path d="M14 0h9v30h-9zM56 0h9v30h-9zM98 0h9v30h-9z" fill="#77706a"/><path d="M0 28h120v13H0z" fill="#8a8279"/>${[22, 60, 98].map(x => `<g transform="translate(${x} 41)">${f}</g>`).join('')}<path d="M0 92h120v18H0z" fill="#3c3834"/></svg>`;

const saint = f => `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M0 0h120v120H0z" fill="#8f877b"/><path d="M26 112V54q0-38 34-38t34 38v58z" fill="#2f2c28"/><path d="M40 108l4-46q16-14 32 0l4 46z" fill="#b9b0a2"/><circle cx="60" cy="42" r="13" fill="#b9b0a2"/><path d="M55 41h1M64 41h1" stroke="#4a443c" stroke-width="3" stroke-linecap="round"/>${f}</svg>`;

export const CANDIDATS = { capitaine: 'Capitaine', servante: 'Servante', vigne: 'La Vigne', marchand: 'Marchand', domestique: 'Domestique', soldat: 'Soldat' };

export const OUVERTURE = [
  { t: ['22 janvier 1576.', 'La nuit.'] },
  { t: ['Quelqu’un courait dans la ville.', 'Des clefs à la main.'], son: 'fuite' },
  { t: ['Il a ouvert cette porte.', 'Il a sauvé Concarneau.'], image: 'nuit-porte.jpg', son: 'porte' },
];

export const LIEUX = [{
  nom: 'La porte',
  etapes: [
    { type: 'va', image: '01-va.jpg', alt: 'La porte de la Ville-Close, au bout du pont',
      titre: 'Trouve cette porte', texte: 'Elle est au bout du pont. Mets-toi devant, sur le côté.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Lève la tête.', 'Au-dessus de la porte, il y a un blason.', 'Regarde ce qu’il y a au milieu.'], bouton: 'J’ai trouvé',
      aides: ['Il est clair, presque blanc. Le reste du mur est gris.', 'Il est entre deux longs trous noirs, au-dessus de l’arche.'], photo: '01-blason.jpg', legende: 'Le blason, vu de près' },

    { type: 'prouve', question: 'Qu’est-ce qu’il y a au milieu ?',
      choix: [
        [blason('<path d="M60 40v42M48 50h24M42 68q3 16 18 16t18-16" fill="none" stroke="#3b372c" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="36" r="5" fill="none" stroke="#3b372c" stroke-width="4"/>'), 'Une ancre'],
        [blason(lys(48, 52) + lys(72, 52) + lys(60, 78)), 'Trois fleurs'],
        [blason('<path d="M42 48l10 5M66 42l8 9M48 72l12-4M68 78l9-7M55 58l8 3" stroke="#8a826d" stroke-width="2.5"/>'), 'Plus rien'],
      ], bon: 2, faux: 'Non. Lève encore la tête, et regarde bien le milieu.', photo: '01-blason.jpg', legende: 'Le blason, vu de près' },

    { type: 'reponse', image: '01-blason.jpg', alt: 'Le blason, tout lisse au milieu', titre: 'Effacé !',
      texte: ['C’était le blason du roi. En 1830, on l’a cassé au marteau.', 'En 1576, il n’était pas encore là.'],
      guetteur: ['Un roi, on l’efface. Un héros, on l’oublie.', 'Moi, je n’ai pas oublié.'] },

    { type: 'raconte', dessin: 'lettres', son: 'vent',
      texte: ['17 janvier 1576. Un cavalier s’est arrêté ici. Il a laissé tomber ses lettres.', 'Le portier s’est baissé pour les ramasser.', 'Il ne s’est jamais relevé.'], bouton: 'Ramasser une lettre' },

    { type: 'mot', mot: 'RUSE', cases: 'EAUTSLRIMO',
      lettre: ['Rendez-vous à la porte le 17.', 'Un seul homme la garde.', 'S’il se baisse, frappez.', 'Ensuite, entrez tous.'],
      signe: 'Notre mot de passe se lit debout.', question: 'Quel est leur mot de passe ?',
      faux: 'Ce n’est pas ça. Relis la dernière phrase de la lettre.',
      aides: ['Toi, quand tu es debout, tu vas du haut vers le bas.', 'Regarde seulement le début de chaque ligne.', 'C’est RUSE.'],
      bravo: ['RUSE. Une ruse, c’est un piège.', 'Trente cavaliers sont entrés derrière lui. La ville était à eux.'] },

    { type: 'carnet', titre: 'Ce que tu sais',
      faits: [['17 janvier', 'La ville est tombée. Le portier est mort.'], ['22 janvier', 'Quelqu’un a rouvert la porte.']],
      question: 'Ce n’était pas le portier. Alors, qui ?', legende: 'L’un de ces six a ouvert la porte. Touche une ombre pour l’éclairer.',
      famille: 'Traversez la porte sans faire un seul bruit. Le premier qu’on entend a perdu.',
      parents: ['Un nouveau roi est arrivé en 1830. Lequel venait d’être chassé ?', 'Charles X, chassé en juillet 1830. C’est pour ça qu’on a cassé les blasons de sa famille.'] },

    { type: 'passage', image: 'nuit-tour.jpg', titre: 'Monte la garde avec moi',
      guetteur: ['Tu vois la tour avec l’horloge ? À sa place, il y avait mon poste de guet.', 'C’est de là que j’ai vu l’ombre.'], bouton: 'J’arrive' },
  ],
}, {
  nom: 'Le beffroi',
  etapes: [
    { type: 'va', image: '02-va.jpg', alt: 'Une tour avec une horloge et un petit clocher',
      titre: 'Trouve cette tour', texte: 'Reviens au début du pont. Regarde à gauche de la porte.', bouton: 'Je la vois' },

    { type: 'cherche', texte: ['Sous l’horloge, il y a un grand cadran blanc, avec des chiffres.', 'Une phrase est écrite tout en bas.', 'Retiens son dernier mot.'], bouton: 'Je l’ai',
      aides: ['Il est plus bas que la fenêtre, sur le mur.', 'La phrase du haut est en latin. Lis celle du bas, en français.'], photo: '02-cadran.jpg', entier: 1, legende: 'Le cadran, vu de près' },

    { type: 'mot', geste: 2, mot: 'OMBRE', cases: 'RTBAEOLMSU', question: 'Le temps passe comme l’…', titre: 'Le temps passe comme l’ombre',
      faux: 'Non. Relis la phrase du bas, jusqu’au dernier mot.', photo: '02-cadran.jpg', entier: 1, legende: 'Le cadran, vu de près',
      aides: ['Il en faut une pour que ce cadran marche.', 'Elle te suit partout quand il y a du soleil.', 'C’est OMBRE.'],
      bravo: ['C’est un cadran solaire, posé en 1853. Le soleil tourne, l’ombre avance, et tu lis l’heure.'],
      guetteur: ['Une ombre qui passe… Moi aussi, j’en ai vu une.'] },

    { type: 'raconte', dessin: 'clefs', son: 'vent',
      texte: ['Une trentaine de cavaliers tenaient la ville. Personne ne pouvait plus sortir.', 'Leur chef s’appelait Kermassonnet. Il gardait les clefs sur lui, jour et nuit.', 'Et pourtant, la nuit du 22 janvier, quelqu’un les a prises.'], bouton: 'Prendre la lanterne' },

    { type: 'lanterne', question: 'Retrouve l’ombre', consigne: 'Éclaire la ville avec ton doigt. Touche l’ombre. Mais ne réveille pas les gardes !', reveil: 'Le garde s’est réveillé ! L’ombre s’est cachée. Éloigne vite la lumière.',
      dit: ['Là ! Entre les maisons.', 'Il est passé sans bruit. Le garde dormait.', 'Des clefs ! Il avait des clefs à la main.', 'La porte. Il l’a ouverte.'],
      aides: ['Elle va et vient dans une rue. Attends-la. Si la lumière devient rouge, un garde est tout près.', 'Je dirige la lanterne pour toi. Regarde.'] },

    { type: 'carnet', titre: 'Ce que tu sais', garde: 1,
      faits: [['Les clefs', 'Kermassonnet les gardait sur lui, jour et nuit.'], ['L’ombre', 'Elle venait des maisons. Elle n’est pas descendue du mur.']],
      question: 'Qui pouvait approcher Kermassonnet ?', legende: 'Regarde-les encore. As-tu déjà une idée ? Garde-la pour toi.',
      famille: 'Trouvez sur le cadran le chiffre de l’heure du goûter. Le premier qui le montre a gagné.',
      parents: ['S’il y a du soleil, lisez l’heure sur le cadran. Elle ne tombe pas juste avec votre montre. Pourquoi ?', 'Le cadran suit le soleil. Nos montres ont une heure d’avance sur lui l’hiver, deux l’été, et encore un quart d’heure parce que Concarneau est à l’ouest.'] },

    { type: 'passage', image: 'nuit-tour.jpg', titre: 'Le premier des six t’attend',
      guetteur: ['Le capitaine. Il devait défendre la ville.', 'Le jour de l’attaque, il n’était pas là. Viens, on va lui demander où il était.'], bouton: 'J’y vais' },
  ],
}, {
  nom: 'La maison du Gouverneur',
  etapes: [
    { type: 'va', image: '03-va.jpg', alt: 'Une vieille maison jaune, avec un étage en bois',
      titre: 'Trouve cette maison', texte: 'Passe la porte et entre dans la ville. La maison est tout près, collée au rempart.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Lève la tête.', 'L’étage dépasse au-dessus de toi.', 'Regarde les bouts de bois qui le portent.'], bouton: 'Je les vois',
      aides: ['L’étage est jaune, avec des bandes de bois. Regarde juste en dessous.', 'Ce sont de grosses poutres sombres, alignées au-dessus des grandes portes.'], photo: '03-poutres.jpg', entier: 1, legende: 'Le bas de l’étage, vu de près' },

    { type: 'prouve', question: 'Quelle forme ont-ils ?',
      choix: [
        [poutres('<path d="M-10 0h20l-10 34z" fill="#4d463f"/>'), 'Des pointes'],
        [poutres('<path d="M-11 0h22v14q0 17-11 17t-11-17z" fill="#4d463f"/>'), 'Des bouts ronds'],
        [poutres('<path d="M-12 0h24l-2 22-10 12-10-12z" fill="#4d463f"/><circle cx="-5" cy="11" r="2.6" fill="#d9b878"/><circle cx="5" cy="11" r="2.6" fill="#d9b878"/><path d="M-5 21q5 5 10 0" fill="none" stroke="#d9b878" stroke-width="2.4"/>'), 'Des visages'],
      ], bon: 1, faux: 'Non. Mets-toi juste en dessous, et regarde encore.', photo: '03-poutres.jpg', entier: 1, legende: 'Le bas de l’étage, vu de près' },

    { type: 'reponse', image: '03-poutres.jpg', entier: 1, alt: 'De grosses poutres au bout arrondi', titre: 'Une maison qui ment',
      texte: ['Elle s’appelle « maison du Gouverneur ». Pourtant, le gouverneur n’y habitait pas. Il vivait dans la grosse tour, juste à côté.', 'Et l’étage en bois a sans doute été construit après 1576.'],
      guetteur: ['Ici, même les murs racontent des histoires.', 'Le capitaine est là. Écoute-le bien.'] },

    { type: 'face', qui: 'capitaine', nom: 'Le capitaine', intro: 'Tu veux me parler ? Fais vite.',
      questions: [
        ['Où étais-tu le 17 ?', 'Loin d’ici, en voyage. Quand on m’a prévenu, c’était trop tard.'],
        ['Qui gardait la porte ?', 'Dix de mes soldats, jour et nuit. J’avais tout prévu.'],
        ['Et la nuit du 22 ?', 'Dehors, au pied du mur. On voulait reprendre la ville. Personne n’a pu monter.'],
      ],
      preuves: [
        ['Les clefs', 'Kermassonnet les gardait sur lui, jour et nuit.'],
        ['La lettre des cavaliers', '« Rendez-vous à la porte le 17. Un seul homme la garde. S’il se baisse, frappez. Ensuite, entrez tous. »'],
        ['L’ombre', 'Elle venait des maisons. Elle n’est pas descendue du mur.'],
      ],
      bon: [1, 1], faux: 'Il hausse les épaules. Ta preuve ne contredit pas cette phrase. Essaie encore.',
      aides: ['Il ne ment pas sur son voyage. Moi aussi, je sais qu’il n’était pas là.', 'Relis chaque indice. L’un d’eux parle de la porte.', 'Il parle de dix soldats. La lettre dit : un seul homme.'],
      aveu: ['Un seul homme. Oui.', 'Je le savais. Je suis parti quand même. Et le portier en est mort.'],
      guetteur: ['Je ne l’avais jamais vu baisser les yeux.'] },

    { type: 'carnet', titre: 'Ce que tu sais', garde: 1,
      faits: [['Le capitaine', 'Il avait laissé un seul homme à la porte. Il en a honte.'], ['La nuit du 22', 'Il dit qu’il était dehors, au pied du mur.']],
      question: 'Il a menti. Alors, c’est lui ?', legende: 'Chacun des six cache quelque chose. À toi de comprendre pourquoi.',
      famille: 'Chacun raconte trois choses sur sa journée. Une seule est fausse. Les autres doivent trouver laquelle.',
      parents: ['Trois coffres, une seule clef, et une seule étiquette qui dit vrai. Le rouge : « La clef est ici. » Le vert : « La clef n’est pas ici. » Le bleu : « La clef n’est pas dans le rouge. » Où est la clef ?', 'Dans le vert. Si elle était dans le rouge, le rouge et le vert diraient vrai. Si elle était dans le bleu, le vert et le bleu diraient vrai. Dans le vert, seul le bleu dit vrai.'] },

    { type: 'passage', note: 'Dans le jeu, la partie gratuite s’arrête ici.', image: 'nuit-gouverneur.jpg', titre: 'Une seule porte s’ouvrait',
      guetteur: ['Les cavaliers avaient enfermé tout le monde. Personne n’avait le droit de sortir de chez soi.', 'Mais la nuit, dans la grande rue, une porte s’ouvrait quand même. Viens voir laquelle.'], bouton: 'Je continue' },
  ],
}, {
  nom: 'La rue Vauban',
  etapes: [
    { type: 'va', image: '04-va.jpg', alt: 'Une longue rue pavée, avec des maisons des deux côtés',
      titre: 'Remonte cette rue', texte: 'C’est la grande rue de la ville. Avance doucement et regarde bien les murs.', bouton: 'J’y suis' },

    { type: 'cherche', texte: ['Quelqu’un t’observe depuis un mur.', 'Il est tout petit, en pierre, à droite d’une vieille porte.', 'Trouve-le. Regarde ce qu’il tient dans sa main.'], bouton: 'Je l’ai trouvé',
      aides: ['Il est assis dans un creux, avec une petite arche au-dessus de lui.', 'Le mur est en vieille pierre. C’est la façade d’une ancienne chapelle.'], photo: '04-statue.jpg', entier: 1, legende: 'Le petit personnage, vu de près' },

    { type: 'prouve', question: 'Que tient-il dans sa main ?',
      choix: [
        [saint('<path d="M42 78h24" stroke="#8d8577" stroke-width="6" stroke-linecap="round"/><g fill="none" stroke="#e8dfcf" stroke-width="5" stroke-linecap="round"><circle cx="42" cy="70" r="7"/><path d="M42 77v26M42 102h9M42 92h7"/></g>'), 'Une clef'],
        [saint('<path d="M44 72h34v22H44z" fill="#e8dfcf"/><path d="M61 72v22M48 78h9M48 84h9M65 78h9M65 84h9" stroke="#6d6557" stroke-width="2.5"/>'), 'Un livre'],
        [saint('<path d="M43 52v58" stroke="#e8dfcf" stroke-width="6" stroke-linecap="round"/><path d="M37 72h12" stroke="#8d8577" stroke-width="8" stroke-linecap="round"/>'), 'Un bâton'],
      ], bon: 2, faux: 'Non. Regarde encore sa main, à gauche pour toi.', photo: '04-statue.jpg', entier: 1, legende: 'Le petit personnage, vu de près' },

    { type: 'reponse', image: '04-statue.jpg', entier: 1, alt: 'Un saint en pierre, assis, un bâton à la main', titre: 'Le gardien des malades',
      texte: ['C’est saint Guénolé. Lui, il est récent : on l’a installé en 1954.', 'Mais le mur est très vieux. C’était la chapelle de l’hôpital, où l’on soignait les pauvres.'],
      guetteur: ['Cette semaine-là, les malades étaient enfermés, eux aussi. Personne ne leur portait à manger.', 'Enfin, c’est ce que je croyais.'] },

    { type: 'raconte', dessin: 'rue', son: 'vent',
      texte: ['Les cavaliers avaient interdit à tout le monde de sortir. La rue était vide.', 'Mais la nuit du 19 et celle du 20, trois voisins ont entendu une porte s’ouvrir.', 'Laquelle ?'], bouton: 'Écouter les voisins' },

    { type: 'voisins', question: 'Quelle porte s’ouvrait ?', consigne: 'Touche les portes qui ne vont pas pour les clouer. Il doit en rester une.',
      maisons: ['Boulanger', '', '', 'Couturière', '', '', 'Pêcheur', ''], bon: 5,
      dit: [['Le boulanger', 'C’était de l’autre côté de la rue.'], ['Le pêcheur', 'C’était tout près : juste à côté de chez moi, ou juste en face.'], ['La couturière', 'Ce n’était pas la porte en face de chez moi.']],
      faux: 'Non. Un des voisins n’est pas d’accord. Réécoute-les un par un.',
      aides: ['Commence par le boulanger. Cloue toutes les portes de son côté de la rue.', 'Il reste trois portes en bas. Le pêcheur n’a entendu que ses voisins.', 'Il en reste deux. La couturière en écarte une : celle qui est en face d’elle.'],
      titre: 'La porte du marchand', bravo: ['C’est ici qu’habitait Le Bris, un marchand.', 'Des cavaliers dormaient chez lui. Alors, sa porte n’était pas clouée.'],
      guetteur: ['Il est là. Va lui parler.'] },

    { type: 'face', qui: 'marchand', nom: 'Le Bris, le marchand', intro: 'Je n’ai rien à cacher. Demande.',
      questions: [
        ['Pourquoi n’étais-tu pas enfermé ?', 'Des cavaliers logeaient chez moi. Je ne les avais pas invités.'],
        ['Ta porte s’ouvrait la nuit ?', 'Jamais. Le soir, je fermais tout, et plus personne ne bougeait.'],
        ['Et la nuit du 22 ?', 'J’étais dans mon lit. Ce sont les cris qui m’ont réveillé.'],
      ],
      preuves: [
        ['L’ombre', 'Le 22, elle courait entre les maisons, des clefs à la main.'],
        ['Les clefs', 'Kermassonnet les gardait sur lui, jour et nuit.'],
        ['Les trois voisins', 'Le 19 et le 20, ils ont entendu une porte s’ouvrir. C’était celle du marchand.'],
      ],
      bon: [1, 2], faux: 'Il te regarde sans bouger. Ta preuve ne contredit pas cette phrase. Essaie encore.',
      aides: ['Des cavaliers dormaient vraiment chez lui. Là-dessus, il dit vrai.', 'Fais attention aux dates. Quelles nuits les voisins ont-ils entendu la porte ?', 'Il dit que sa porte ne s’ouvrait jamais. Les trois voisins l’ont entendue.'],
      aveu: ['D’accord. Elle s’ouvrait.', 'Mais ce n’était pas moi. Et je ne te dirai pas qui.'],
      guetteur: ['En disant ça, il a regardé vers sa maison.'] },

    { type: 'carnet', titre: 'Ce que tu sais', garde: 1,
      faits: [['Le marchand', 'Des cavaliers dormaient chez lui. Il pouvait sortir.'], ['Sa porte', 'Quelqu’un sortait la nuit. Il refuse de dire qui.']],
      question: 'Qui protège-t-il ?', legende: 'Tu as peut-être une idée. Garde-la, tu la vérifieras plus loin.',
      famille: 'Marchez jusqu’à la place sans jamais poser le pied sur les petits pavés du milieu.',
      parents: ['Tout en haut des vieilles maisons, il y a de toutes petites ouvertures. À quoi servaient-elles ?', 'À faire passer le vent. Les marins mettaient leurs filets à sécher dans le grenier.'] },

    { type: 'fin', image: 'nuit-rue.jpg', titre: 'Tu entends les cloches ?',
      guetteur: ['Cette semaine-là, elles sonnaient dans tous les villages, de l’autre côté de l’eau.', 'Elles ne sonnaient pas pour rien. Viens sur la place.'] },
  ],
}];

export const SOURCES = {
  vrai: ['La façade de la chapelle de l’hôpital date du 16e siècle, et sa statue de saint Guénolé de 1954. (Diocèse de Quimper)', 'Les habitants étaient enfermés, sauf ceux qui logeaient des cavaliers. Le marchand Le Bris en logeait. (Jean Moreau)', 'Les marins séchaient leurs filets dans les greniers. (Guide de la Ville-Close)',
    'Le capitaine était absent le jour de l’attaque. (Jean Moreau)', 'D’après le guide de la Ville-Close, aucun gouverneur n’a habité la maison du Gouverneur, et son étage en bois date du 17e siècle.',
    'Le 17 janvier 1576, des cavaliers ont pris la ville par ruse. Le portier a été tué en ramassant des lettres. (Jean Moreau)',
    'La porte a été rouverte le 22 janvier. (Jean Moreau)', 'Une trentaine de cavaliers, et un chef, Kermassonnet, qui gardait les clefs. (Jean Moreau)', 'Un poste de guet se trouvait à la place du beffroi. (Guide de la Ville-Close)', 'Le cadran solaire date de 1853. (Ouest-France)', 'Le blason royal a été posé en 1819 et martelé en 1830. (Guide de la Ville-Close, office de tourisme)'],
  invente: ['Le guetteur et ce qu’il dit.', 'Tout ce que raconte le capitaine, et ses dix soldats.', 'Les trois voisins, et la porte qui s’ouvrait la nuit.', 'L’endroit où habitait le marchand, et ce qu’il raconte.', 'Le chemin de l’ombre dans la ville.', 'La lettre et son mot de passe.', 'La servante, l’une des six ombres.', 'Tous les visages. Ce sont des images créées par IA.'],
};
