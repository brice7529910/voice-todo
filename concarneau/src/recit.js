import { PORTRAITS, vue as dessin } from './dessins.js';

// Le récit : tout le scénario et sa mise en scène. Le guetteur raconte, scène par scène.
// Le jeu (jeu/index.html) fournit les règles ; ce fichier fournit les mots. Aucune réponse n'est changée ici.
// s : la scène, une ligne par paragraphe. sx : lignes en plus en mode Enquête (sp : en mode Promenade).
// f : l'indice noté dans le carnet. p : la question qui fait avancer l'enquête.
// w : la marche jusqu'ici, avec le guetteur. o : ce qu'il faut chercher des yeux pour savoir qu'on est arrivé.
// g : comment le guetteur présente la personne que l'on croise ici.
// Le ton : un vieux du port qui te parle. Oral, simple, chaleureux. Une pique de temps en temps, pas de phrases d'effet.
export const LIEUX = [
{ s: ["Tu vois cette porte ? En 1576, il n'y avait qu'un gars pour la garder. Le portier. Je le connaissais bien, un brave homme.",
    "Le 17 janvier, un cavalier arrive. Il s'arrête là, juste où tu es, et il fait tomber son courrier. Le portier se baisse pour l'aider. Normal, tu aurais fait pareil.",
    "Eh ben l'autre l'a poignardé. Comme ça. J'étais là-haut, j'ai tout vu, et j'ai rien pu faire."],
  g: "Tiens, il est toujours là, le pauvre. Depuis ce jour-là, il ne dit plus un mot. Demande-moi ce que tu veux, je réponds pour lui.",
  f: "Le portier a été tué le 17 janvier, au tout début.",
  p: "La porte a été rouverte le 22, cinq jours après. Donc lui, tu peux déjà le rayer de ta liste." },
{ w: ["Allez viens, on entre. Reste près de moi.", "C'est ce qu'ils ont fait, eux aussi. Plus de portier, la porte ouverte : ils sont passés tranquillement."],
  o: "un beffroi, avec une horloge et un cadran solaire",
  s: ["Tu vois le beffroi ? Avant, à cet endroit, il y avait un poste de guet. C'était ma place.",
    "Je les ai comptés, les cavaliers : une trentaine, pas plus. Des protestants, et armés. Le temps que je descende, c'était fini. Ils avaient la ville.",
    "Leur chef s'appelait Kermassonnet. La première chose qu'il a demandée, c'est les clefs. Et il ne les a plus lâchées, même pas pour manger."],
  f: "Une trentaine de cavaliers tiennent toute la ville. Leur chef, Kermassonnet, garde les clefs sur lui.",
  p: "Trente bonshommes pour surveiller toute la ville, jour et nuit. À ton avis, ils vont tenir combien de temps ?" },
{ w: ["Tu te demandes où étaient nos soldats, hein ? Moi aussi. Ça fait 450 ans que je me le demande.", "On avait un capitaine, pourtant. Viens, on va voir s'il est rentré."],
  o: "la maison du Gouverneur, une très vieille façade",
  s: ["C'est ici que je l'attends, notre capitaine. C'était lui qui devait défendre la ville. Il était payé pour ça.",
    "Sauf que le 17, il n'était pas là. Et le pire, c'est que les cavaliers étaient au courant : le portier le leur avait dit. Il ne pensait pas à mal."],
  sx: ["Bon, entre. Il a laissé trois coffres. Vas-y, fouille. Moi, je n'ai rien vu."],
  g: "Ah, quand on parle du loup ! Le voilà, notre capitaine. En retard, comme d'habitude. Va le voir, il a sûrement une bonne excuse.",
  f: "Le capitaine n'était pas en ville.",
  p: "La porte a été ouverte de l'intérieur. Et lui, il était dehors. Tu vois où je veux en venir ?" },
{ w: ["On prend la grande rue. Il y a du monde, aujourd'hui, hein ? Des glaces, des cartes postales…", "Cette semaine-là, il n'y avait personne. Pas un chat. Je t'explique en arrivant."],
  o: "la rue Vauban et ses maisons à pignon",
  s: ["Les cavaliers avaient enfermé tout le monde. Interdiction de sortir de chez soi.",
    "Enfin, presque tout le monde. Il fallait bien que leurs chefs dorment quelque part. Alors ceux qui les hébergeaient, eux, on les laissait tranquilles."],
  sx: ["De mon temps, on disait la Grand-Rue. Le nom de Vauban, c'est venu en 1868.", "On n'y voit rien, par ici. Tiens, prends ma lanterne. Mais tu me la rends, hein ?"],
  g: "Chut, regarde. Il y a une porte qui s'ouvre. C'est un marchand. Toute la rue est enfermée, et lui, il sort prendre l'air. Tu ne trouves pas ça bizarre, toi ? Va lui parler.",
  f: "Tout le monde était enfermé, sauf ceux qui hébergeaient les chefs.",
  p: "Pour aller ouvrir la porte de la ville, il fallait déjà pouvoir sortir de chez soi." },
{ w: ["Continue, la place est au bout.", "Toi, tu entends les gens qui discutent. Moi, à cet endroit, j'entends toujours les cloches."],
  o: "la place Saint-Guénolé et sa fontaine au crocodile",
  s: ["Ça sonnait dans tous les villages autour. Ça voulait dire : « Venez vite, Concarneau est prise ! »",
    "Et ils sont venus. Des centaines. Des paysans, des voisins, tout le pays. En quelques jours, ils faisaient le tour de la ville.",
    "Les cavaliers, eux, étaient coincés dedans. Ils s'étaient installés dans l'église, là, sur la place. Ils rigolaient déjà moins."],
  g: "Tu vois celui-là, avec sa belle plume ? C'est La Vigne, un des chefs des cavaliers. Il fait le malin, mais regarde ses mains : il tremble. Vas-y, il adore parler de lui.",
  f: "Dehors, des centaines de gens entourent la ville.",
  p: "Eux, dehors, ils n'attendaient qu'une chose : que quelqu'un leur ouvre." },
{ w: ["On va du côté des remparts. C'est là que ça se passait, la nuit.", "Tu commences à avoir mal aux pieds ? Dis-toi que les cavaliers, eux, ça faisait des nuits qu'ils couraient."],
  o: "la poudrière, un petit bâtiment en pierre près du rempart",
  s: ["Ceux du dehors étaient malins. Toutes les nuits, ils faisaient semblant d'attaquer. Ça criait, ça tapait, et puis plus rien.",
    "Et à chaque fois, mes trente bonshommes se levaient et couraient partout. Pour rien ! Au bout de quelques nuits, ils ne tenaient plus debout.",
    "Le chef, Kermassonnet, c'était pareil. Il rentrait se poser chez celui qui l'hébergeait. Un marchand."],
  f: "Kermassonnet, le chef des cavaliers, dormait chez un marchand.",
  p: "Un marchand… Dis donc, on n'en aurait pas croisé un, tout à l'heure ?" },
{ w: ["On longe le mur. Touche-le, si tu veux. Il en a vu, celui-là.", "À force de faire semblant, ceux du dehors ont fini par attaquer pour de bon."],
  o: "la porte au Vin, au pied de sa tour",
  s: ["Ils ont mis du bois contre la porte pour la brûler. Et ils ont sorti les échelles, pour passer par-dessus le mur.",
    "Sauf que les échelles étaient trop courtes ! Je te jure. J'ai rigolé tout seul dans mon coin.",
    "Résultat : personne n'est entré. Ni par la porte, ni par-dessus."],
  f: "Les échelles étaient trop courtes : personne n'est entré de l'extérieur.",
  p: "Si personne n'a pu entrer, c'est que quelqu'un a ouvert de l'intérieur. Quelqu'un d'ici." },
{ w: ["On descend vers l'eau. Tu sens le vent ? Garde ça dans un coin de ta tête.", "Les cavaliers ne pouvaient plus sortir. Il leur restait un seul espoir, et ça devait arriver par la mer."],
  o: "la cale du Passage, là où part le bac",
  s: ["On leur avait promis de l'aide. Des bateaux, qui devaient venir de La Rochelle. C'était une ville protestante, comme eux.",
    "Tous les matins, ils venaient regarder la mer. Et tous les matins, le vent soufflait du mauvais côté.",
    "Ils n'ont jamais vu arriver personne."],
  g: "Il y en a un qui regarde encore, là, au bout. C'est le domestique de La Vigne. Son patron l'envoie surveiller la mer. Pas bavard, mais essaie toujours.",
  f: "Les bateaux qui devaient aider les cavaliers n'arrivaient pas.",
  p: "Mets-toi à la place d'un cavalier. Tu ouvres la porte, et tout le pays te tombe dessus. Tu l'ouvrirais, toi ?" },
{ w: ["On remonte vers les maisons. Doucement, là. On arrive à la dernière nuit.", "Tu as déjà rencontré presque tout le monde. Il te manque juste ce qui s'est passé dans une chambre."],
  o: "une cour, avec un vieux puits",
  s: ["On est le 22 janvier. Kermassonnet n'en peut plus. Il rentre chez le marchand et il s'écroule sur le lit.",
    "La maison, on ne sait plus laquelle c'était. Alors je m'arrête ici, dans cette cour. Il faut bien choisir."],
  sx: ["Et les clefs de la ville ? Il les gardait sur lui, même pour dormir.", "Tiens, j'ai ramassé ce papier par terre. Il est tout écrabouillé. Tu y comprends quelque chose, toi ?"],
  sp: ["Les clefs de la ville étaient attachées à son bras. Pour les prendre sans le réveiller, bon courage."],
  f: "Le chef dormait chez le marchand, les clefs attachées au bras.",
  p: "Pour lui prendre les clefs, il fallait être dans la maison. Ça ne fait plus beaucoup de monde." },
{ w: ["Dépêche-toi ! Il est passé par ici, avec les clefs à la main. On retourne à la porte !", "Tu fais le même chemin que lui, tu te rends compte ?"],
  o: "la porte d'entrée, celle du début, mais vue de l'intérieur",
  s: ["J'étais là. J'entends courir. Je me penche : un homme, avec les clefs à la main !",
    "Un soldat des cavaliers l'a vu aussi. Il saute du mur, carrément, et il lui court après.",
    "Trop tard ! Le pont-levis descend, et tout le pays entre en criant. C'était fini. On était libres.",
    "Bon, à toi. Tu as neuf clefs. Laquelle ouvre cette porte ?"],
  g: "Et lui, c'est le soldat qui a sauté du mur. Ça fait 450 ans, et il n'a toujours pas digéré.",
  f: "Le soldat a couru après le fuyard. La Vigne s'est caché dans le foin. Son domestique a été exécuté des mois plus tard.",
  p: "Voilà, on a fait le tour, et tu les as tous vus. Moi, j'ai promis de me taire. À toi de dire qui c'est." },
{ w: ["Tu l'as dit, le nom. Les autres sont partis. Enfin tranquilles.", "Moi, je n'ai pas envie de rentrer tout de suite. Je n'ai jamais passé cette porte, tu sais. On y va ?"],
  o: "les halles et leur horloge, juste en face de la Ville-Close",
  s: ["Alors c'est comme ça, dehors ! Il y a de la place, dis donc. Petit à petit, les gens sont sortis des remparts, et le marché s'est installé ici."],
  sx: ["Et l'hôtel, en face ? Il paraît qu'un écrivain y a dormi en 1875. Flaubert, il s'appelait."] },
{ w: ["Montre-moi où les gens habitent, maintenant.", "On m'a parlé d'une maison pleine de korrigans. Je n'y crois pas. Enfin… pas trop."],
  o: "une maison à pignon, avec une grande cheminée sur le côté",
  s: ["Il y a eu des sardines ici, et puis des peintres. Et maintenant, des korrigans sur les murs.", "Méfie-toi d'eux. Aux cartes, ils trichent."] },
{ w: ["On va vers la mer ? J'aimerais bien la regarder sans surveiller personne.", "Pour une fois que je suis en congé."],
  o: "une haute maison en bois, avec une verrière tout en haut",
  s: ["Celle-là, c'est un pilote du port qui l'a fait construire. Il était consul de Norvège, et il aimait tellement le Nord qu'il a voulu la même maison que là-bas.",
    "Tout en haut, la grande verrière, c'était pour un peintre. Pour la lumière."] },
{ w: ["Ici, on va parler un peu moins fort.", "Attendre une relève qui ne vient pas, je sais ce que c'est."],
  o: "le square des Oubliés, face à la mer",
  s: ["En 1930, on a laissé des gardiens sur une île, au bout du monde. L'île Saint-Paul. Un bateau devait revenir les chercher. Il n'est pas venu.",
    "Il n'y a pas d'énigme ici. Assieds-toi deux minutes."] },
{ w: ["Allez, on continue le long de l'eau.", "Nous, la mer, on en avait surtout peur. Il y en a qui ont préféré regarder ce qu'il y avait dedans."],
  o: "le Marinarium, un grand bâtiment tourné vers la mer",
  s: ["Ici, ce sont des savants. Ils étudient les poissons, les algues, tout ce qui vit là-dessous.", "Ils ont commencé au XIXe siècle, et ils y sont toujours. Des gens sérieux."] },
{ w: ["On y est presque. Tu vois la lumière, là-bas ?", "Un phare, c'est comme moi. Sauf que lui, il ne s'endort jamais."],
  o: "une chapelle et un phare, côte à côte",
  s: ["La chapelle, c'était pour ceux qui partaient en mer. Le phare, pour ceux qui rentraient. Et la stèle, pour les autres.", "Prends ton temps, ici."] },
{ w: ["Dernière balade. Après, je te laisse.", "Merci, hein. Ça faisait 450 ans que personne ne m'avait emmené promener."],
  o: "un quai fait de gros blocs en forme de barils",
  s: ["Regarde bien ces blocs. Un grand voilier russe s'est échoué près des Glénan, plein de barils. On les a récupérés, et on en a fait un quai. C'était en 1904.",
    "Rien ne se perd, ici."] },
];

// Énigmes du mode Enquête : la consigne d'abord, le style ensuite.
const ENQUETE = {
0: { doc: `<p class="pierre acro"><b>R</b>etiens cette date : 17 janvier 1576.<br><b>U</b>n cavalier fait tomber ses lettres.<br><b>S</b>ans se méfier, le portier se baisse.<br><b>E</b>t l'autre le poignarde.</p>`,
  q: "Comment ont-ils pris la ville ? C'est un mot de quatre lettres. Regarde bien, il est écrit devant toi.",
  h: ["Regarde les lettres jaunes.", "Lis-les de haut en bas.", "Ça commence par R et ça finit par E."] },
1: { doc: `<p class="pierre">TEMPUS FUGIT<br>VELUT UMBRA</p><p class="g">Du latin : « Le temps file comme l'ombre. » Attention, un U n'est pas un V.</p>`,
  q: "Dans ces mots, cinq lettres sont aussi des chiffres romains. Trouve-les, additionne-les, et règle les roues." },
2: { doc: `<div class="cof"><p><b>Coffre 1</b>L'anneau est rond.</p><p><b>Coffre 2</b>L'anneau n'est pas carré.</p><p><b>Coffre 3</b>L'anneau n'est pas rond.</p></div>`,
  q: "Un seul coffre dit vrai, les deux autres mentent. Alors, il a quelle forme, l'anneau de la vraie clef ? L'anneau, c'est la partie qu'on tient." },
3: { q: "Allume la lanterne et promène-la sur le mur. Chaque marque y est une seule fois, sauf une, gravée deux fois. Laquelle ?" },
4: { q: "Chaque nombre cache une lettre. Compte les animaux de la fontaine, et enlève ce total à chaque nombre. Ensuite, A = 1, B = 2, C = 3… Comment s'appelle cette sonnerie d'alarme ?" },
5: { doc: `<div class="cof deux"><p>Le beffroi</p><p>Les remparts</p><p>La fontaine au crocodile</p><p>La chapelle de la Trinité</p><p>Les pointes en pierre sur le mur</p><p>L'église Saint-Guénolé</p><p>L'étage à pans de bois</p><p>Le nom « rue Vauban »</p></div>`,
  q: "Dans cette liste, il y a combien de choses qui existaient déjà en 1576 ? La vraie clef a le même nombre de dents." },
6: { doc: `<p class="g">Aujourd'hui, le mur fait 7 mètres de haut. Mais depuis 1576, on a remonté le sol de 50 cm. Les mesures du mur et de l'échelle sont inventées pour l'énigme.</p>`,
  q: "Leur échelle a 20 barreaux, un tous les 30 cm. Il leur en manquait combien pour arriver en haut du mur, en 1576 ?" },
7: { q: "À toi de tenir la barre ! Pars du E, en bas à gauche. À chaque étape, tu avances, puis le vent te pousse d'une case à droite. Touche chaque case où tu arrives : les lettres forment un mot. C'est la dernière marque de la vraie clef.",
  h: ["N'oublie pas le vent : une case à droite après chaque étape.", "Deuxième étape : depuis N, monte de 2 cases, puis 1 à droite. Tu arrives sur T.", "E, N, T, A… C'est une marque faite au couteau."] },
8: { q: "Il manque toutes les voyelles, et les mots sont collés. Elles sont attachées où, ces clefs ? Un seul mot suffit.",
  h: ["Il manque les A, les E, les I, les O et les U.", "Ça commence par : LES CLEFS…", "LES CLEFS SONT ATTACHÉES À SON…"] },
9: { q: "Neuf clefs, une seule bonne. Tu as noté trois marques dans ton carnet : relis-les, et choisis." },
10: { q: "Cet hôtel avait deux ans quand on a pris la Bastille. Il date de quelle année ?", h: ["C'est une date qu'on apprend à l'école.", "La Bastille, c'est le 14 juillet 1789.", "1789 moins 2."] },
11: { q: "Cette maison est de quel siècle ? Compte les lettres de KORRIGANS, puis celles de SARDINES, et additionne." },
12: { q: "Elle date de quelle année ? C'est au XIXe siècle. Deux chiffres pareils se suivent. Et si tu additionnes les quatre, ça fait 22." },
14: { q: "Là-dedans, il y a un L _ _ _ _ _ _ _ _ _ E. Trouve le mot, compte ses lettres, et ajoute ce nombre à 1848. C'est l'année où ça a ouvert." },
15: { q: "Un phare, une stèle, une chapelle. Il n'y en a qu'un des trois qui était déjà là en 1576. Lequel ?" },
16: { q: "Il y avait quoi, dans les barils ? Pour lire ce mot, prends l'alphabet à l'envers : A devient Z, B devient Y…", h: ["Écris l'alphabet, puis écris-le à l'envers juste en dessous.", "B devient Y, C devient X.", "X donne C, R donne I, N donne M."] },
};
const PROMENADE = {
0: { q: "Ils sont entrés le 17 janvier, et la porte s'est rouverte le 22. Ça fait combien de jours ?" },
3: { q: "La ville a été prise en 1576. La Grand-Rue est devenue la rue Vauban 292 ans après. C'était en quelle année ?" },
6: { q: "Regarde bien la tour. Il y a combien de boulets plantés dans le mur ?" },
9: { q: "Neuf clefs, une seule bonne. Laquelle ?" },
};
const SUSPECTS = { portier: "Il gardait la porte.", capitaine: "Il devait défendre la ville.", marchand: "Il héberge des cavaliers chez lui.", vigne: "Un des chefs des cavaliers.", domestique: "Il travaille pour La Vigne.", soldat: "Il monte la garde pour les cavaliers." };
// Interrogatoires : l'ordre des réponses compte, la fausse reste à la même place que dans le jeu.
const PAROLES = {
portier: [["Il faisait quoi, quand c'est arrivé ?", "Il ramassait des lettres. Il rendait service, c'est tout."], ["Il est mort quand ?", "Le 17. Les cavaliers n'étaient même pas encore tous entrés."], ["Il était seul pour garder la porte ?", "Tout seul. Un homme pour toute une ville, tu imagines ?"]],
capitaine: [["Tu étais où, le 17 ?", "En déplacement ! Ça arrive à tout le monde, non ?"], ["Et tes clefs, qui les a ?", "Ceux qui ont pris la ville, évidemment. Moi, j'étais loin, je te dis."], ["Elle était bien gardée, la ville ?", "Très bien gardée ! J'avais tout prévu. Rien à me reprocher."]],
marchand: [["Pourquoi tu n'es pas enfermé, toi ?", "Oh, moi, j'héberge du monde. Je rends service, voilà."], ["Tu héberges qui ?", "Des cavaliers. Des gens simples. Personne d'important, vraiment."], ["Et la nuit, tu fais quoi ?", "J'écoute les alertes, comme tout le monde. Avec ce bruit, qui peut dormir ?"]],
vigne: [["Tu es qui, toi ?", "La Vigne ! Un des chefs. Tu n'as jamais entendu parler de moi ?"], ["C'est toi qui as les clefs ?", "Non. C'est Kermassonnet. Il dort avec, si tu veux savoir."], ["Et si la ville est reprise ?", "Je me battrai jusqu'au bout. Me cacher, moi ? Tu veux rire."]],
domestique: [["Tu travailles pour qui ?", "Pour La Vigne. Je fais ce qu'on me dit."], ["Et si on t'attrape ?", "J'ai une chaîne en or. Je la donnerai. Peut-être que ça suffira."], ["Et les bateaux ?", "Ils arrivent demain. Le vent est bon."]],
soldat: [["Tu as vu quoi ?", "Un gars qui courait, avec des clefs à la main."], ["Et tu as fait quoi ?", "J'ai sauté du mur ! Tu as vu la hauteur ? Et je lui ai couru après."], ["Et après ?", "Je l'ai rattrapé avant le pont-levis. Enfin… je l'avais presque."]],
};
const PREUVES = { capitaine: "Un seul homme à l'entrée, tu parles d'une ville bien gardée !", marchand: "Il hébergeait Kermassonnet, le chef en personne. Tu parles d'un « personne d'important ».", vigne: "On l'a retrouvé caché dans le foin. Bravo, le héros.", domestique: "Le vent était mauvais, et aucun bateau n'arrivait. Il le savait bien.", soldat: "Le pont-levis était déjà en bas. Il est arrivé trop tard." };
const INTRO = [
  ["Concarneau, aujourd'hui", "Tu vois cette petite ville, sur l'eau ?", "C'est la Ville-Close. Il y a 450 ans, tout Concarneau tenait là-dedans, derrière ces murs. Et il s'y est passé une drôle d'histoire."],
  ["Il y a 450 ans", "C'était la guerre, chez nous.", "En France, les catholiques et les protestants se battaient entre eux. Ici, les gens étaient plutôt catholiques. Et une ville avec des murs pareils, tout le monde la voulait."],
  ["17 janvier 1576", "Trente cavaliers nous ont pris la ville.", "Des protestants. Ils nous ont eus par ruse. Ils ont fermé la porte et enfermé les gens chez eux. Dehors, tout le pays est arrivé pour nous sortir de là."],
  ["22 janvier 1576", "Et une nuit, la porte s'est ouverte.", "Quelqu'un, à l'intérieur, a volé les clefs et ouvert à ceux du dehors. On était sauvés. Mais qui a fait ça ? C'est à toi de trouver."],
];

export function recit(J) {
  const { V, A, L, X, SUS, DEP, JEU, PLUS, FAUX, IMG, PIN, K, P } = J, S = J.S, U = J.U;
  const ancien = { lieu: V.lieu, mission: V.mission, apres: V.apres };
  const moreau = L.map(l => l.m);
  PIN[9] = [54, 176, -46]; // « Retour à la porte » : la même porte qu'au lieu 1, vue de l'intérieur
  LIEUX.forEach((t, i) => { L[i].m = 0; L[i].r = ''; if (X[i]) delete X[i].r; if (t.f) { L[i].f = t.f; if (X[i]) delete X[i].f; } });
  for (const i in ENQUETE) Object.assign(X[i], ENQUETE[i]);
  for (const i in PROMENADE) Object.assign(L[i], PROMENADE[i]);
  L[0].tri = ["Les pointes en pierre, en haut du mur, qui empêchent de passer", 0, "On les appelle des « dames ». Elles ont été ajoutées en 1844, pour empêcher de marcher sur le mur."];
  L[2].k = "Son anneau, la partie qu'on tient, est carré."; L[7].k = "Sa tige porte une entaille.";
  Object.assign(SUS, { vigne: "La Vigne", domestique: "Le domestique de La Vigne" });
  DEP.portier.v = '';
  DEP.vigne.v = "On sait qu'il était dans la ville. Le croiser sur cette place est un choix du jeu."; DEP.domestique.v = "Le croiser ici est un choix du jeu.";
  DEP.capitaine.v = "On ignore où il logeait. Le croiser ici est un choix du jeu."; DEP.marchand.v = "On ignore où était sa maison. Le croiser dans cette rue est un choix du jeu.";
  DEP.capitaine.l = "À la maison du Gouverneur";
  for (const k in PAROLES) { DEP[k].q = PAROLES[k]; if (PREUVES[k]) DEP[k].w = PREUVES[k]; }
  FAUX.splice(0, 3, "Ah non, raté. Essaie encore.", "Toujours pas. Tu as essayé le bouton Aide ? Je ne le dirai à personne.", "Bon. Même le capitaine aurait trouvé, tu sais.");
  // Photos livrées avec l'appli (dossier photos/). Celles prises sur le téléphone passent devant.
  for (const n of J.photos) P[n] ??= 'photos/' + n;

  const breton = i => S().lg === 'br' && i < 2;
  // Une scène ne s'anime qu'à son arrivée, pas à chaque redessin.
  let vue = '';
  const anime = c => { const neuve = c !== vue; vue = c; return neuve ? ' joue' : ''; };
  const lignes = (t, d = 0) => t.map((x, j) => `<p style="--d:${(d + j * 0.55).toFixed(2)}s">${x}</p>`).join('');
  const croise = k => S().ok[DEP[k].i] || S().libre;
  const quiEstQui = () => `<ul class="qui">${Object.keys(SUSPECTS).filter(croise).map(k => `<li>${PORTRAITS[k]()}<b>${SUS[k]}</b> ${SUSPECTS[k]}</li>`).join('')}</ul>`;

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
      <p>« Hé, n'aie pas peur ! Moi, c'est le guetteur. Cette nuit-là, j'étais de garde.</p></div></div>
      <div class="voix"><p>On est restés coincés ici, moi et tous ceux qu'on a soupçonnés. Tant que personne ne dit qui a ouvert, on ne peut pas partir.</p><p>Moi, j'ai promis de ne rien dire. Mais toi, tu peux trouver. Allez, viens marcher avec moi. Je te raconte, et tu vas les croiser en chemin.&nbsp;»</p></div>
      <h2>Comment veux-tu jouer ?</h2>
      <button class="mode" data-a="debut:1"><b>Enquête</b><span>Des codes à trouver. C'est toi qui élimines les suspects.</span></button>
      <button class="mode" data-a="debut:0"><b>Promenade</b><span>Des questions simples, et le jeu élimine les suspects pour toi. Parfait avec des enfants.</span></button>
      <details><summary>Jouer à plusieurs</summary><p>Écris les prénoms. À chaque lieu, le jeu dit qui mène.</p><div style="display:grid;gap:8px;margin-top:10px">${[0, 1, 2, 3, 4, 5].map(k => `<input type="text" data-eq="${k}" id="j${k}" maxlength="14" placeholder="Joueur ${k + 1}" aria-label="Prénom du joueur ${k + 1}" value="${J.esc((S().eqp || [])[k] || '')}">`).join('')}</div></details>
      <details><summary>Le vrai et l'inventé</summary><p class="g">L'histoire vient de récits anciens, surtout celui de Jean Moreau, un prêtre catholique de l'époque. Il détestait les protestants : son récit n'est pas neutre. Le guetteur, les rencontres, les énigmes et les interrogatoires sont inventés. Quand on ne sait pas, on te le dit.</p></details>
      <p class="g">Récit violent par moments, conseillé dès 12 ans. L'été, pars avant 10 h ou après 19 h. Attention aux quais et aux pavés mouillés.</p></div>`;
  };
  A.sl = n => { U().s = +n; J.draw(); scrollTo(0, 0); };

  // --- Un lieu : la scène, puis l'énigme, puis ce que l'on gagne
  const titre = i => `<div><b class="j">${i > 9 ? `Arrêt ${i - 9} sur 7` : `Clef ${i + 1} sur 10`}</b><h2>${L[i].n}</h2></div>`;
  function scene(i, fini) {
    const t = LIEUX[i], l = [...t.s, ...((S().m ? t.sx : t.sp) || [])], a = anime('scene' + i);
    const bouton = i === 13 ? K(fini ? 'Retour à la carte' : 'Continuer', fini ? 'go:carte' : 'rien') : fini ? K('Retour', 'relire') : K("Voir l'énigme", 'enigme');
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
      : `<div class="trajet dehors" style="background-image:url(${dessin(i).replace(/[()']/g, escape)})"></div>`;
    return `${plan}<div class="p${a} recit marche"><div><b class="j">En marche vers</b><h2>${L[i].n}</h2></div>
      <div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div>${lignes(t.w, 0.15)}</div></div>
      <div class="carte"><b class="j">Avance jusqu'à voir</b><p>${t.o[0].toUpperCase() + t.o.slice(1)}.</p>${J.gps.bloc(i)}</div>
      <div class="bas" style="--d:1.2s">${K("J'y suis", 'arrive')}${K('Voir la carte', 'go:carte', 's w')}<button class="g lien" data-a="dire">Écouter le guetteur</button></div></div>`;
  }
  A.arrive = () => { U().la = 1; J.draw(); scrollTo(0, 0); };
  // Voix du guetteur : enregistrements du dossier voix/ s'ils y sont tous, sinon la voix du téléphone.
  const dire = A.dire;
  A.dire = x => {
    const s = S(), i = s.i, n = String(i + 1).padStart(2, '0');
    const p = s.v !== 'lieu' ? [] : i && !s.ok[i] && !U().la ? ['marche']
      : !s.ok[i] || U().relire ? ['scene', ...(s.m ? (LIEUX[i].sx ? ['enquete'] : []) : LIEUX[i].sp ? ['promenade'] : [])] : [];
    if (!J.voix.lire(p.map(k => n + '-' + k))) dire(x);
  };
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
    if (su) e.push(() => `<div class="gain">${PORTRAITS[su]()}<b class="j">Tu croises quelqu'un</b><h1>${SUS[su]}</h1></div>
      <div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div><p>${LIEUX[i].g}</p></div></div>${s.me[su] ? `<p class="j">Tu l'as eu : il mentait.</p>` : ''}${K(s.vu[su] ? 'Revoir ses réponses' : 'Lui parler', 'dep:' + su, 's w')}${DEP[su].v ? `<p class="g">${DEP[su].v}</p>` : ''}`);
    if (i < 10) e.push(() => { const t = s.tri[i]; return `<div class="gain"><b class="j">Déjà là en 1576 ?</b><h1>${l.tri[0]}</h1></div>${t == null ? `<div class="r">${K('Déjà là', 'tri:1', 's')}${K('Venu après', 'tri:0', 's')}</div>` : `<p><b>${t == l.tri[1] ? 'Bien vu !' : 'Eh non.'}</b> ${l.tri[2]}</p>`}`; });
    const x = plus(i);
    // « Pour les curieux » seul ne mérite pas un écran : il rejoint le dernier.
    if (x.startsWith('<details')) { const der = e.pop(); e.push(() => der() + plus(i)); }
    else if (x) e.push(() => `<h1>Envie de rester un peu ?</h1><p>Tu n'es pas obligé. Le guetteur a tout son temps.</p>${x}`);
    return e;
  }
  function plus(i) {
    const s = S(), j = JEU[i], pn = 'pose-' + (i + 1); let c = '';
    const po = { 0: "Rejouez la scène : l'un fait tomber une lettre, l'autre se baisse.", 6: "Monte la garde devant la porte, l'air méfiant.", 16: "Toute l'équipe, dos au rempart, face à la mer." }[i];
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
    return h.replace(/<div class="sus"><\/div>(<p class="g">[^<]*<\/p>)?/, '<p>Tu n\'as encore rencontré personne. Suis le guetteur.</p>');
  };
  const carnet = V.carnet, carte = V.carte;
  V.carte = () => connus(carte());
  const photos = V.photos;
  V.photos = () => photos().replace('</h1>', `</h1>${J.gps.reperage(L.map(l => l.n))}`);
  V.carnet = () => connus(carnet()).replace('</h1>', `</h1>${Object.keys(SUS).some(croise) ? `<details><summary>Qui est qui ?</summary>${quiEstQui()}</details>` : ''}`);
}
