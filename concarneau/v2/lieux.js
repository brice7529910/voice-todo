// Version 2 : tout le contenu est ici, le moteur est dans jeu.js. Cahier des charges : onglet « Concarneau V2 ».
// Règle des temps : aujourd'hui au présent, 1576 au passé. Trois phrases au plus par écran.

const feuilles = [...Array(16)].map((_, i) => { const a = i * Math.PI / 8; return `<ellipse cx="${(60 + 40 * Math.cos(a)).toFixed(1)}" cy="${(62 + 46 * Math.sin(a)).toFixed(1)}" rx="10" ry="6" transform="rotate(${i * 22.5 + 60} ${(60 + 40 * Math.cos(a)).toFixed(1)} ${(62 + 46 * Math.sin(a)).toFixed(1)})"/>`; }).join('');
const blason = milieu => `<svg viewBox="0 0 120 124" aria-hidden="true"><path d="M4 4h112v116H4z" fill="#8d8674"/><path d="M4 4h112v116H4z" fill="none" stroke="#5d5849" stroke-width="4"/><g fill="#c9c0a6" stroke="#6f6856" stroke-width="1.5">${feuilles}</g><ellipse cx="60" cy="62" rx="30" ry="36" fill="#a69e88" stroke="#6f6856" stroke-width="2"/>${milieu}</svg>`;
const lys = (x, y) => `<path d="M${x} ${y - 11}q7 8 0 17-7-9 0-17zM${x - 2} ${y + 5}q-10 2-9-7 7-1 9 7zM${x + 2} ${y + 5}q10 2 9-7-7-1-9 7zM${x - 6} ${y + 5}h12v3h-12z" fill="#3b372c"/>`;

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

    { type: 'fin', image: 'nuit-tour.jpg', titre: 'Le premier des six t’attend',
      guetteur: ['Le capitaine. Il devait défendre la ville.', 'Le jour de l’attaque, il n’était pas là. Viens, on va lui demander où il était.'] },
  ],
}];

export const SOURCES = {
  vrai: ['Le 17 janvier 1576, des cavaliers ont pris la ville par ruse. Le portier a été tué en ramassant des lettres. (Jean Moreau)',
    'La porte a été rouverte le 22 janvier. (Jean Moreau)', 'Une trentaine de cavaliers, et un chef, Kermassonnet, qui gardait les clefs. (Jean Moreau)', 'Un poste de guet se trouvait à la place du beffroi. (Guide de la Ville-Close)', 'Le cadran solaire date de 1853. (Ouest-France)', 'Le blason royal a été posé en 1819 et martelé en 1830. (Guide de la Ville-Close, office de tourisme)'],
  invente: ['Le guetteur et ce qu’il dit.', 'Le chemin de l’ombre dans la ville.', 'La lettre et son mot de passe.', 'La servante, l’une des six ombres.', 'Tous les visages. Ce sont des images créées par IA.'],
};
