import { carteSuspect, dosSuspect, vue as dessin, fente } from './dessins.js';

// Le récit : tout le scénario et sa mise en scène. Le guetteur raconte, scène par scène.
// Le jeu (jeu/index.html) fournit les règles ; ce fichier fournit les mots. Aucune réponse n'est changée ici.
// s : la scène, une ligne par paragraphe. sx : lignes en plus en mode Enquête (sp : en mode Promenade).
// f : l'indice noté dans le carnet. p : la question qui fait avancer l'enquête.
// w : la marche jusqu'ici, avec le guetteur. o : ce qu'il faut chercher des yeux pour savoir qu'on est arrivé.
// g : comment le guetteur présente la personne que l'on croise ici.
// y : pourquoi on joue ici, dit juste avant l'énigme (yp : en mode Promenade). jeu : le lieu se gagne avec ce jeu.
// v : « Ouvre l'œil », une chose vraie à regarder sur place : [où regarder, ce que c'est, source]. Faits : docs/histoire.md.
// Le ton : un vieux du port qui te parle. Oral, simple, chaleureux. Une pique de temps en temps, pas de phrases d'effet.
export const LIEUX = [
{ s: ["Tu vois cette porte ? En 1576, il n'y avait qu'un gars pour la garder. Le portier. Je le connaissais bien, un brave homme.",
    "Le 17 janvier, un cavalier arrive. Il s'arrête là, juste où tu es, et il fait tomber son courrier. Le portier se baisse pour l'aider. Normal, tu aurais fait pareil.",
    "Eh ben l'autre l'a poignardé. Comme ça. J'étais là-haut, j'ai tout vu, et j'ai rien pu faire."],
  g: "Tu vois cette ombre, près de la porte ? C'est lui, le portier. Il est mort ce jour-là, et il n'a plus jamais dit un mot. Mais moi, j'ai tout vu de là-haut. Demande-moi, je te raconte.",
  y: ["Une de leurs lettres est restée par terre. Lis-la. Je veux savoir comment ils ont préparé leur coup."], yp: ["Avant de chercher qui a ouvert, il faut savoir combien de temps on est restés enfermés. Tu comptes avec moi ?"],
  v: ["Lève la tête, côté pont. Au-dessus de la porte, il y a un blason. Qu'est-ce qu'il a de bizarre ?", "Il est tout abîmé, et c'est fait exprès ! C'était le blason du roi, posé en 1819. En 1830, on l'a cassé à coups de marteau.", "Guide de la Ville-Close, office de tourisme"],
  f: "Ils sont entrés par ruse. Le portier a été tué tout de suite, le 17 janvier.",
  p: "La porte a été rouverte le 22, cinq jours après. Donc lui, tu peux déjà le rayer de ta liste." },
{ w: ["Allez viens, on entre. Reste près de moi.", "C'est ce qu'ils ont fait, eux aussi. Plus de portier, la porte ouverte : ils sont passés tranquillement."],
  o: "un beffroi, avec une horloge et un cadran solaire. Il est peut-être caché par des échafaudages : on le répare",
  s: ["Tu vois le beffroi ? Avant, à cet endroit, il y avait un poste de guet. C'était ma place.",
    "Je les ai comptés, les cavaliers : une trentaine, pas plus. Des protestants, et armés. Le temps que je descende, c'était fini. Ils avaient la ville.",
    "Leur chef s'appelait Kermassonnet. La première chose qu'il a demandée, c'est les clefs. Et il ne les a plus lâchées, même pas pour manger."],
  y: ["Je les ai notés au fur et à mesure, en chiffres romains, comme sur le cadran. Additionne tout ça. S'ils ne sont pas nombreux, ils vont vite fatiguer."],
  v: ["Regarde l'horloge, puis le cadran solaire. À ton avis, lequel est le plus vieux ?", "Le cadran : il est là depuis 1853. L'horloge, c'est 1906. Et elle est restée bloquée des années sur 11 h 55 ! Le cadran, lui, n'est jamais tombé en panne.", "Ouest-France, juillet 2026"],
  f: "Une trentaine de cavaliers tiennent toute la ville. Leur chef, Kermassonnet, garde les clefs sur lui.",
  p: "Trente bonshommes pour surveiller toute la ville, jour et nuit. À ton avis, ils vont tenir combien de temps ?" },
{ w: ["Tu te demandes où étaient nos soldats, hein ? Moi aussi. Ça fait 450 ans que je me le demande.", "On avait un capitaine, pourtant. Viens, on va voir s'il est rentré."],
  o: "la maison du Gouverneur, une très vieille façade",
  s: ["C'est ici que je l'attends, notre capitaine. C'était lui qui devait défendre la ville. Il était payé pour ça.",
    "Sauf que le 17, il n'était pas là. Et le pire, c'est que les cavaliers étaient au courant : le portier le leur avait dit. Il ne pensait pas à mal."],
  sx: ["Bon, entre. Il a laissé trois coffres. Vas-y, fouille. Moi, je n'ai rien vu."],
  g: "Ah, quand on parle du loup ! Le voilà, notre capitaine. En retard, comme d'habitude. Va le voir, il a sûrement une bonne excuse.",
  y: ["Il connaissait la clef de la ville mieux que personne. Trouve à quoi elle ressemble : tu en auras besoin à la fin, pour rouvrir la porte."],
  v: ["Elle s'appelle « maison du Gouverneur ». Et le gouverneur, il dormait où ?", "Pas ici ! D'après le guide de la ville, il logeait dans la grosse tour, à l'entrée : la tour du Gouverneur. Et dans le logis d'à côté, il y a eu le gardien des remparts, avec sa famille. Jusqu'en 1977.", "Guide de la Ville-Close, office de tourisme"],
  f: "Le capitaine n'était pas en ville.",
  p: "La porte a été ouverte de l'intérieur. Et lui, il était dehors. Tu vois où je veux en venir ?" },
{ w: ["On prend la grande rue. Il y a du monde, aujourd'hui, hein ? Des glaces, des cartes postales…", "Cette semaine-là, il n'y avait personne. Pas un chat. Je t'explique en arrivant."],
  o: "la rue Vauban et ses maisons à pignon",
  s: ["Les cavaliers avaient enfermé tout le monde. Interdiction de sortir de chez soi.",
    "Enfin, presque tout le monde. Il fallait bien que leurs chefs dorment quelque part. Alors ceux qui les hébergeaient, eux, on les laissait tranquilles."],
  sx: ["De mon temps, on disait la Grand-Rue. Le nom de Vauban, c'est venu en 1868.", "On n'y voit rien, par ici. Tiens, prends ma lanterne. Mais tu me la rends, hein ?"],
  g: "Chut, regarde. Il y a une porte qui s'ouvre. C'est un marchand. Toute la rue est enfermée, et lui, il sort prendre l'air. Tu ne trouves pas ça bizarre, toi ? Va lui parler.",
  y: ["Ils ont barré toutes les portes de la rue. Toutes, sauf une. Trouve-la : c'est quelqu'un qui pouvait sortir, la nuit du 22."], yp: ["Pour ouvrir la porte de la ville, il fallait d'abord pouvoir sortir de chez soi. Réfléchis un peu : qui pouvait ?"],
  v: ["Regarde tout en haut des maisons, sous le toit. Tu vois de toutes petites ouvertures ?", "C'était pour faire des courants d'air. Les marins mettaient leurs filets à sécher dans le grenier.", "Guide de la Ville-Close, office de tourisme"],
  f: "Tout le monde était enfermé, sauf ceux qui hébergeaient les chefs.",
  p: "Pour aller ouvrir la porte de la ville, il fallait déjà pouvoir sortir de chez soi." },
{ w: ["Continue, la place est au bout.", "Toi, tu entends les gens qui discutent. Moi, à cet endroit, j'entends toujours les cloches."],
  o: "la place Saint-Guénolé et sa fontaine au crocodile",
  s: ["Ça sonnait dans tous les villages autour. Ça voulait dire : « Venez vite, Concarneau est prise ! »",
    "Et ils sont venus. Des centaines. Des paysans, des voisins, tout le pays. En quelques jours, ils faisaient le tour de la ville.",
    "Les cavaliers, eux, étaient coincés dedans. Ils s'étaient installés dans l'église, pas loin d'ici. Ils rigolaient déjà moins."],
  g: "Tu vois celui-là, avec sa belle plume ? C'est La Vigne, un des chefs des cavaliers. Il fait le malin, mais regarde ses mains : il tremble. Vas-y, il adore parler de lui.",
  y: ["Les cloches nous disaient quelque chose. Trouve le mot, et tu sauras ce que les gens du dehors étaient en train de préparer."], yp: ["Ils arrivaient de partout, par groupes. J'en ai compté autant qu'il y a d'animaux sur la fontaine. Combien ?"],
  v: ["Regarde bien le museau du crocodile. Tu en as déjà vu un avec un museau aussi fin, toi ?", "C'est normal : ce n'est pas un crocodile. C'est un gavial du Gange, une bête qu'on trouve en Inde. On s'en est rendu compte en la réparant, pour son retour en 2024.", "Le Télégramme, 13 juin 2024"],
  f: "Dehors, des centaines de gens entourent la ville.",
  p: "Eux, dehors, ils n'attendaient qu'une chose : que quelqu'un leur ouvre." },
{ w: ["On va du côté des remparts. C'est là que ça se passait, la nuit.", "Tu commences à avoir mal aux pieds ? Dis-toi que les cavaliers, eux, ça faisait des nuits qu'ils couraient."],
  o: "la poudrière, un petit bâtiment en pierre près du rempart",
  s: ["Ceux du dehors étaient malins. Toutes les nuits, ils faisaient semblant d'attaquer. Ça criait, ça tapait, et puis plus rien.",
    "Et à chaque fois, mes trente bonshommes se levaient et couraient partout. Pour rien ! Au bout de quelques nuits, ils ne tenaient plus debout.",
    "Le chef, Kermassonnet, c'était pareil. Il rentrait se poser chez celui qui l'hébergeait. Un marchand."],
  jeu: 'garde', y: ["Tiens, prends mon poste pour une nuit. Les feux s'allument sur les tours, et toi, tu dois suivre. Tu vas comprendre pourquoi leur chef est allé se coucher."],
  f: "Kermassonnet, le chef des cavaliers, dormait chez un marchand.",
  p: "Un marchand… Dis donc, on n'en aurait pas croisé un, tout à l'heure ?" },
{ w: ["On longe le mur. Touche-le, si tu veux. Il en a vu, celui-là.", "À force de faire semblant, ceux du dehors ont fini par attaquer pour de bon."],
  o: "la porte au Vin, au pied de sa tour. Si elle est barrée à cause de la mer, reste devant : tout ce qu'il te faut est de ce côté-ci",
  s: ["Ils ont mis du bois contre la porte pour la brûler. Et ils ont sorti les échelles, pour passer par-dessus le mur.",
    "Sauf que les échelles étaient trop courtes ! Je te jure. J'ai rigolé tout seul dans mon coin.",
    "Résultat : personne n'est entré. Ni par la porte, ni par-dessus."],
  y: ["Est-ce que quelqu'un a pu passer par-dessus le mur ? C'est ça qu'on doit savoir. Fais le calcul avec moi."],
  v: ["Si tu peux, cherche des boules de fer plantées dans le mur, du côté de la tour Neuve. Pas les lampes rondes, hein ! Combien tu en vois ?", "Trois boulets. Ils sont du XIXe siècle, rien à voir avec nous. Mais une fois, en 1373, la ville a été prise parce qu'on avait creusé sous le mur. En 1576, pas de trou, pas de boulet : la porte s'est ouverte, c'est tout.", "Guide de la Ville-Close, office de tourisme"],
  f: "Les échelles étaient trop courtes : personne n'est entré de l'extérieur.",
  p: "Si personne n'a pu entrer, c'est que quelqu'un a ouvert de l'intérieur. Quelqu'un d'ici." },
{ w: ["On descend vers l'eau. Tu sens le vent ? Garde ça dans un coin de ta tête.", "Les cavaliers ne pouvaient plus sortir. Il leur restait un seul espoir, et ça devait arriver par la mer."],
  o: "la cale du Passage, là où part le bac",
  s: ["On leur avait promis de l'aide. Des bateaux, qui devaient venir de La Rochelle. C'était une ville protestante, comme eux.",
    "Tous les matins, ils venaient regarder la mer. Et tous les matins, le vent soufflait du mauvais côté.",
    "Ils n'ont jamais vu arriver personne."],
  g: "Il y en a un qui regarde encore, là, au bout. C'est le domestique de La Vigne. Son patron l'envoie surveiller la mer. Pas bavard, mais essaie toujours.",
  y: ["Si leurs bateaux arrivent, ils sont sauvés, et ils gardent la porte fermée. Est-ce qu'ils pouvaient arriver, avec ce vent ? Prends la barre, tu vas voir."], yp: ["Si leurs bateaux arrivent, ils sont sauvés. Mais regarde le vent. Tu crois qu'ils pouvaient arriver, toi ?"],
  v: ["Pas loin de la cale, cherche une petite porte dans le mur : la porte des Larrons. Tu oserais passer dessous ?", "Les larrons, ce sont les voleurs. Seuls les condamnés à mort passaient par là. Une barque les attendait, pour les emmener au gibet, en face. On disait que ça portait malheur de prendre le même chemin.", "Guide de la Ville-Close, office de tourisme"],
  f: "Les bateaux qui devaient aider les cavaliers n'arrivaient pas.",
  p: "Mets-toi à la place d'un cavalier. Tu ouvres la porte, et tout le pays te tombe dessus. Tu l'ouvrirais, toi ?" },
{ w: ["On remonte vers les maisons. Doucement, là. On arrive à la dernière nuit.", "Tu as déjà rencontré presque tout le monde. Il te manque juste ce qui s'est passé dans une chambre."],
  o: "une cour, avec un vieux puits",
  s: ["On est le 22 janvier. Kermassonnet n'en peut plus. Il rentre chez le marchand et il s'écroule sur le lit.",
    "La maison, on ne sait plus laquelle c'était. Alors je m'arrête ici, dans cette cour. Il faut bien choisir."],
  sx: ["Et les clefs de la ville ? Il les a attachées à son bras. Même pour dormir."],
  sp: ["Et les clefs de la ville ? Il les a attachées à son bras. Même pour dormir."],
  jeu: 'bras', y: ["Quelqu'un les lui a prises, pourtant. Comment on fait ça, avec un homme qui dort ? Mets-toi à sa place, et essaie. Doucement, hein !"],
  v: ["Cherche des trous dans un mur, faits pour y caler une poutre. Tu devines à quoi ça servait ?", "À presser les sardines dans les tonneaux. L'huile qui coulait, on s'éclairait avec. D'après le guide de la ville, ce sont les seuls trous de ce genre qu'on peut voir depuis la rue.", "Guide de la Ville-Close, office de tourisme"],
  f: "Le chef dormait chez le marchand, les clefs attachées au bras.",
  p: "Pour lui prendre les clefs, il fallait être dans la maison. Ça ne fait plus beaucoup de monde." },
{ w: ["Dépêche-toi ! Il est passé par ici, avec les clefs à la main. On retourne à la porte !", "Tu fais le même chemin que lui, tu te rends compte ?"],
  o: "la porte d'entrée, celle du début, mais vue de l'intérieur",
  s: ["J'étais là. J'entends courir. Je me penche : un homme, avec les clefs à la main !",
    "Un soldat des cavaliers l'a vu aussi. Il saute du mur, carrément, et il lui court après.",
    "Trop tard ! Le pont-levis descend, et tout le pays entre en criant. C'était fini. On était libres.",
    "Bon, à toi. Tu as neuf clefs. Laquelle ouvre cette porte ?"],
  g: "Et lui, c'est le soldat qui a sauté du mur. Ça fait 450 ans, et il n'a toujours pas digéré.",
  y: ["Tu as les trois marques dans ton carnet. Trouve la bonne clef, et ouvre. Lui, il l'a fait dans le noir, avec un soldat aux trousses."],
  v: ["Regarde de chaque côté de la porte : une longue fente dans la pierre. Et cherche aussi les gros gonds.", "Les fentes, c'était pour les bras du pont-levis. Les gonds portaient une porte de 8 cm d'épaisseur. Tout ça a failli disparaître : en 1898, l'armée voulait vendre les remparts. Des habitants et des peintres ont signé une pétition, et les murs ont été classés en 1899.", "Guide de la Ville-Close ; Becedia"],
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
0: { doc: `<p class="lettre"><b>R</b>endez-vous le 17, devant la porte.<br><b>U</b>n seul homme la garde.<br><b>S</b>'il se baisse, frappez.<br><b>E</b>nsuite, entrez tous.</p><p class="g">La lettre est inventée pour le jeu.</p>`,
  q: "Leur plan tient en un mot de quatre lettres, caché dans la lettre. Lequel ?",
  h: ["Regarde les lettres rouges.", "Lis-les de haut en bas.", "Ça commence par R et ça finit par E."] },
1: { t: 'code', a: 31, doc: `<p class="pierre">XIV<br>IX<br>VIII</p><p class="g">X vaut 10, V vaut 5, I vaut 1. Un I placé devant s'enlève : IV, c'est 5 moins 1. Le compte exact est inventé pour le jeu.</p>`,
  q: "Une trentaine, d'accord. Mais combien exactement ? Règle les deux dernières roues, et laisse les deux premières sur 0.",
  h: ["XIV, c'est 10, plus 4.", "IX, c'est 10 moins 1. VIII, c'est 5 plus 3.", "14 + 9 + 8."] },
2: { doc: `<p>Sur chaque coffre, il a écrit quelque chose sur l'anneau de la clef. L'anneau, c'est la partie qu'on tient.</p><div class="cof"><p><b>Coffre 1</b>L'anneau est rond.</p><p><b>Coffre 2</b>L'anneau n'est pas carré.</p><p><b>Coffre 3</b>L'anneau n'est pas rond.</p></div>`,
  q: "Un seul coffre dit vrai, les deux autres mentent. Alors, il a quelle forme, cet anneau ?" },
3: { c: ["Le poisson", "La botte", "L'ancre", "Le tonneau", "Le soleil"], a: 3,
  doc: `<button class="loup" data-a="rue"><span>Allumer la lanterne</span></button><p class="g">Rue et enseignes inventées pour le jeu.</p>`,
  q: "Une seule porte n'est pas barrée par des planches. Quelle enseigne il y a à côté ?",
  h: ["Va jusqu'au bout de la rue, dans les deux sens.", "Une porte barrée a deux planches en travers.", "Il y a de la lumière derrière la bonne porte. Son enseigne sert à garder le vin."] },
4: { q: "Chaque nombre cache une lettre. Compte les animaux de la fontaine, et enlève ce total à chaque nombre. Ensuite, A = 1, B = 2, C = 3… Comment s'appelle cette sonnerie d'alarme ?" },
6: { doc: `<p class="g">Aujourd'hui, le mur fait 7 mètres de haut. Mais depuis 1576, on a remonté le sol de 50 cm. Les mesures du mur et de l'échelle sont inventées pour l'énigme.</p>`,
  q: "Leur échelle a 20 barreaux, un tous les 30 cm. Il leur en manquait combien pour arriver en haut du mur, en 1576 ?" },
7: { q: "À toi de tenir la barre ! Pars du E, en bas à gauche. À chaque étape, tu avances, puis le vent te pousse d'une case à droite. Touche chaque case où tu arrives : les lettres forment un mot. C'est la dernière marque de la vraie clef.",
  h: ["N'oublie pas le vent : une case à droite après chaque étape.", "Deuxième étape : depuis N, monte de 2 cases, puis 1 à droite. Tu arrives sur T.", "E, N, T, A… C'est une marque faite au couteau."] },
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
1: { q: "J'ai noté X, puis encore X, et encore X. X, ça veut dire 10. Alors, ils étaient combien ?", c: ["13", "30", "300"], a: 1, h: ["X, c'est 10 en chiffres romains.", "Il y a trois X.", "10 + 10 + 10."] },
2: { q: "J'ai caché un dessin de la clef dans la partie en bois de la façade. C'est où ?" },
3: { q: "Les cavaliers enferment tout le monde, sauf ceux qui logent leurs chefs. Lequel de ces trois-là peut sortir ?", t: 'choix', c: ["Le boulanger, qui vit seul", "Le marchand, qui loge un chef", "Le pêcheur et ses enfants"], a: 1, h: ["Relis la question tranquillement.", "Qui a un chef chez lui ?", "Ce n'est ni le boulanger, ni le pêcheur."] },
4: { q: "Il y a combien d'animaux sur la fontaine ? Fais bien le tour, il y en a un dans la gueule d'un autre." },
6: { q: "Pour passer le mur, il fallait une échelle de 25 barreaux. La leur en avait 20. Il en manquait combien ?", a: 5, h: ["C'est une soustraction.", "25 moins 20.", "Autant que les doigts d'une main."] },
7: { q: "Leurs bateaux arrivent du large, et le vent souffle contre eux. Il se passe quoi ?", c: ["Ils arrivent plus vite", "Ils sont repoussés", "Ils entrent quand même"], a: 1, h: ["Souffle sur un bateau en papier.", "À l'époque, pas de moteur.", "Personne n'est jamais arrivé."] },
9: { q: "Neuf clefs, une seule bonne. Laquelle ?" },
};
// Tout ce que le guide officiel signale dans la Ville-Close, rangé par lieu du jeu (docs/histoire.md, « Tout voir »).
// Sans texte : on le voit forcément en jouant. Avec texte : à cocher, quand on l'a repéré.
export const VOIR = [
  [0, "La porte et son blason"],
  [0, "Les deux cours, avant la porte", "Avant d'arriver à la porte, on traverse deux petites cours fortifiées. Un ennemi qui prenait la première ne pouvait se cacher nulle part. La petite maison, c'était celle des gardes."],
  [1, "Le beffroi"], [1, "Le cadran solaire"],
  [1, "Les mots du cadran", "Il y a une phrase écrite dessus : « Le temps passe comme l'ombre ». Lis-la en vrai."],
  [2, "La maison du Gouverneur"],
  [2, "La Maison du Patrimoine", "Entre, c'est gratuit. Il y a une exposition, et c'est par là qu'on monte sur les remparts."],
  [3, "La rue Vauban et ses maisons à pignon"],
  [3, "La vieille porte du Musée de la Pêche", "L'arc en pointe, au-dessus de l'entrée, vient d'une chapelle. Elle était réservée aux soldats. Le musée est en travaux, mais la porte se regarde de la rue."],
  [3, "Le grand mur de la Trinité", "Un pignon avec une grande verrière. Ici, on soignait les pauvres. Les malades suivaient la messe depuis leur lit."],
  [4, "La fontaine"],
  [4, "Les maisons des presseurs de sardines", "Sur la place, elles montrent leur côté le plus long. Celle qui a trois étages est plus récente : 1930, après un grand incendie."],
  [5, "La poudrière"],
  [5, "Le Fer à Cheval et le Petit Château", "La grosse tour ronde, face à la mer. Juste à côté, les Concarnois appellent ça le Petit Château. Les soldats s'y entraînaient."],
  [5, "La tour de la Fortune et la tour du Maure", "Deux tours, côté sud. Leurs noms, personne ne sait d'où ils viennent. Dans celle du Maure, il reste les traces d'une cheminée : quelqu'un vivait là."],
  [6, "La porte au Vin et sa tour"], [6, "Les trois boulets"],
  [6, "La façade de l'église", "Une façade toute seule, avec son clocher rond, et plus d'église derrière. Celle-là date de 1830. L'église où les cavaliers s'étaient installés était ailleurs dans la ville, près du prieuré. Il n'en reste rien."],
  [7, "La cale et le bac"], [7, "La porte des Larrons"],
  [7, "Le carré des Larrons", "Le petit théâtre en plein air, près de la porte des Larrons. L'été, il y a des spectacles."],
  [8, "Les trous de presse à sardines"],
  [8, "Les trois pierres du puits", "Gris, rose et noir : trois pierres différentes. Il vient d'un château. Le propriétaire l'a offert dans les années 1960, en espérant que la ville achèterait le château avec. Raté !"],
  [9, "Les traces du pont-levis"],
  [9, "La tour du Major", "L'autre grosse tour de l'entrée. Regarde en haut : les pierres qui dépassent ressemblent à des pyramides à l'envers. En 1840, on l'a remplie pour qu'elle résiste aux canons."],
];
// Les trois questions de l'enquête, et les lieux qui y répondent.
export const QUESTIONS = [
  ["Qui pouvait aller jusqu'à la porte ?", [0, 2, 3, 6]],
  ["Qui pouvait prendre les clefs ?", [1, 5, 8]],
  ["Qui avait envie d'ouvrir ?", [4, 7, 9]],
];
const SUSPECTS = { portier: "Il gardait la porte.", capitaine: "Il devait défendre la ville.", marchand: "Il héberge des cavaliers chez lui.", vigne: "Un des chefs des cavaliers.", domestique: "Il travaille pour La Vigne.", soldat: "Il monte la garde pour les cavaliers." };
// Interrogatoires : l'ordre des réponses compte, la fausse reste à la même place que dans le jeu.
const PAROLES = {
portier: [["Il faisait quoi, quand c'est arrivé ?", "Il ramassait les lettres du cavalier. Il rendait service, c'est tout."], ["Il est mort quand ?", "Le 17, tout de suite. Les cavaliers n'étaient même pas encore tous entrés."], ["Il était seul pour garder la porte ?", "Tout seul. Un homme pour toute une ville, tu imagines ?"]],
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

// Ce que montrent les photos livrées (photos/) : [vue large, détail].
const LEGENDES = [["Vue du quai", "La porte"], ["Le beffroi", "Le cadran"], ["La maison", "La tour"], ["La rue", "Saint Guénolé"], ["La place", "L'ancienne église"],
  ["La poudrière", "Tout en haut"], ["La porte au Vin", "La tour"], ["La cale", "Vu du rempart"], ["Le puits", "Le mur"], ["La porte", "La cour d'entrée"]];

export function recit(J) {
  const { V, A, L, X, SUS, DEP, JEU, PLUS, FAUX, IMG, PIN, K, P } = J, S = J.S, U = J.U;
  const ancien = { lieu: V.lieu, mission: V.mission, apres: V.apres };
  const moreau = L.map(l => l.m);
  PIN[9] = [54, 176, -46]; // « Retour à la porte » : la même porte qu'au lieu 1, vue de l'intérieur
  LIEUX.forEach((t, i) => { L[i].m = 0; L[i].r = ''; if (X[i]) delete X[i].r; if (t.f) { L[i].f = t.f; if (X[i]) delete X[i].f; } });
  for (const i in ENQUETE) Object.assign(X[i], ENQUETE[i]);
  for (const i in PROMENADE) Object.assign(L[i], PROMENADE[i]);
  L[0].tri = ["Les pointes en pierre, en haut du mur, qui empêchent de passer", 0, "On les appelle des « dames ». Elles ont été ajoutées en 1844, pour empêcher de marcher sur le mur."];
  L[5].k = "Elle a trois dents : un garde l'avait dessinée sur le mur."; L[2].k = "Son anneau, la partie qu'on tient, est carré."; L[7].k = "Sa tige porte une entaille.";
  // Un seul jeu compte pour l'enquête à chaque lieu. Les autres font gagner un indice gratuit.
  JEU[1] = ['mots1', "Ce que tu sais des cavaliers", "Retrouve 4 mots de l'histoire. Glisse d'une lettre à sa voisine, même en diagonale."];
  JEU[4] = ['puz', "Le plan de ceux du dehors", "Ils avaient dessiné la ville pour savoir où attaquer. Le plan est déchiré : recolle-le."];
  JEU[5] = ['garde', "La garde de nuit", "Des feux s'allument sur les tours. Touche-les dans le même ordre."];
  JEU[6] = ['mots2', "Pourquoi l'attaque a raté", "Retrouve 4 mots de l'histoire. Glisse d'une lettre à sa voisine, même en diagonale."];
  JEU[7] = ['mots3', "Ce que les cavaliers attendaient", "Retrouve 4 mots de l'histoire. Glisse d'une lettre à sa voisine, même en diagonale."];
  JEU[8] = ['bras', "Les clefs au bras du chef", "Garde le doigt appuyé pendant qu'il ronfle. Lâche dès qu'il bouge."];
  const PHRASE = { mots1: "Trente hommes, un chef qui garde les clefs, et pas assez de monde pour la garde.", mots2: "Le bois n'a pas brûlé la porte, et l'échelle était trop courte pour le mur.", mots3: "Les secours étaient en mer, mais le vent repoussait les bateaux.", puz: "La ville était entourée de tous les côtés. Il ne manquait que la porte." };
  const principal = i => LIEUX[i]?.jeu || (i === 9 && U().cle ? 'serrure' : 0);
  // Appelé par le jeu quand un défi est réussi. Renvoie le message à afficher.
  window.jeuGagne = (k, nouveau) => {
    if (S().v === 'lieu' && !S().ok[S().i] && principal(S().i) === k) {
      U().jg = 1;
      document.querySelector('#z .jeu').insertAdjacentHTML('beforeend', K('Continuer', 'jf'));
      return { garde: "Une nuit de garde, et tu es déjà fatigué ? Eux, ils en ont fait cinq.", bras: "Tu les as ! Celui qui a fait ça était dans la maison.", serrure: "La porte s'ouvre !" }[k];
    }
    if (nouveau && PHRASE[k]) { S().bo = (S().bo || 0) + 1; J.save(); return PHRASE[k] + ' Bravo : ton prochain indice est gratuit.'; }
    return PHRASE[k] || 'Bravo !';
  };
  A.jf = () => { const i = S().i; if (document.getElementById('z').open) document.getElementById('z').close(); J.gagne(i); };
  A.passe = () => { const s = S(); s.ai[s.i] = Math.max(1, s.ai[s.i] || 0); J.gagne(s.i, "Le guetteur l'a fait pour toi."); };
  const sol = A.sol; A.sol = () => LIEUX[S().i].jeu ? A.passe() : sol();
  // Indice gratuit gagné avec un défi : il sert dès qu'on demande de l'aide.
  const grat = A.grat; A.grat = () => { const s = S(); if (s.c <= 4 && s.bo) s.bo--; grat(); };
  A.rue = () => J.rue(document.getElementById('z'), J.ret);
  // La bonne clef choisie, il reste à la tourner dans la serrure.
  const ok = A.ok;
  A.ok = () => { const s = S(), u = U(); if (s.v !== 'lieu' || s.i !== 9 || s.ok[9] || u.c !== L[9].a) return ok(); u.cle = 1; u.no = 0; J.draw(); scrollTo(0, 0); };
  Object.assign(SUS, { vigne: "La Vigne", domestique: "Le domestique de La Vigne" });
  DEP.portier.v = ''; DEP.portier.l = 'Il est mort. Le guetteur répond pour lui';
  DEP.vigne.v = "On sait qu'il était dans la ville. Le croiser sur cette place est un choix du jeu."; DEP.domestique.v = "Le croiser ici est un choix du jeu.";
  DEP.capitaine.v = "On ignore où il logeait. Le croiser ici est un choix du jeu."; DEP.marchand.v = "On ignore où était sa maison. Le croiser dans cette rue est un choix du jeu.";
  DEP.capitaine.l = "À la maison du Gouverneur";
  for (const k in PAROLES) { DEP[k].q = PAROLES[k]; if (PREUVES[k]) DEP[k].w = PREUVES[k]; }
  FAUX.splice(0, 3, "Ah non, raté. Essaie encore.", "Toujours pas. Tu as essayé le bouton Aide ? Je ne le dirai à personne.", "Bon. Même le capitaine aurait trouvé, tu sais.");
  Object.assign(PLUS, { 0: "Derrière la porte, il y avait aussi une herse : une grille qu'on laissait tomber d'en haut.|Guide de la Ville-Close",
    1: "Combien étaient-ils vraiment ? Jean Moreau parle d'une trentaine de cavaliers. Le guide de la ville dit une cinquantaine. Et un historien, en 1936, compte 36 gentilshommes et 45 soldats à pied.|Moreau ; guide de la Ville-Close ; Société d'histoire et d'archéologie de Bretagne, 1936",
    2: "On raconte que la maison a été louée un temps à un menuisier. À confirmer.|Wikipédia, d'après Flohic, 1998",
    3: PLUS[3].replace('|', " Et beaucoup de Concarnois sont nés dans cette rue : il y avait une maternité ici, jusqu'au début des années 1970.|Ouest-France, 2022 ; "),
    7: "Au Moyen Âge, pour prendre le bac, on descendait par des marches taillées dans le roc. Depuis 2015, il est électrique.|Guide de la Ville-Close",
    8: "On ignore où se trouvait la maison du marchand. Et une autre version de l'histoire, celle d'Agrippa d'Aubigné, raconte qu'il avait d'abord fait boire les soldats.|Société d'histoire et d'archéologie de Bretagne, 1936" });
  // Photos livrées avec l'appli (dossier photos/). Celles prises sur le téléphone passent devant.
  for (const n of J.photos) P[n] ??= 'photos/' + n;
  window.legende = (i, k) => (LEGENDES[i] || ['Vue large', 'Détail'])[k];
  const ambiance = (n, sinon) => P[`ambiance-${n}.jpg`] || sinon;

  const breton = i => S().lg === 'br' && i < 2;
  // Une scène ne s'anime qu'à son arrivée, pas à chaque redessin.
  let vue = '';
  const anime = c => { const neuve = c !== vue; vue = c; return neuve ? ' joue' : ''; };
  const lignes = (t, d = 0) => t.map((x, j) => `<p style="--d:${(d + j * 0.55).toFixed(2)}s">${x}</p>`).join('');
  const croise = k => S().ok[DEP[k].i] || S().libre;
  const reste = () => Object.keys(SUS).length - J.out().size;

  // --- Ouverture
  V.mission = () => {
    if (S().lg === 'br') return ancien.mission();
    const n = U().s || 0, a = anime('intro' + n);
    if (n < INTRO.length) {
      const [t, g, d] = INTRO[n];
      return `<div class="film f${n}${a}" data-a="sl:${n + 1}" style="background-image:url(${ambiance(n + 1, [IMG.plan, IMG.mur, IMG.nuit, IMG.nuit][n])})">
        <button class="s passe" data-a="sl:${INTRO.length}">Passer</button>
        <div><b class="j">${t}</b><h1>${g}</h1><p>${d}</p></div>
        <div class="points" aria-hidden="true">${INTRO.map((_, j) => `<i class="${j === n ? 'on' : ''}"></i>`).join('')}</div>
        <button class="k" data-a="sl:${n + 1}">Continuer</button></div>`;
    }
    return `<div class="p${a} suite"><div class="veille"><img src="${IMG.garde}" alt=""><div><b class="j">Le guetteur</b>
      <p>« Hé, n'aie pas peur ! Moi, c'est le guetteur. Cette nuit-là, j'étais de garde.</p></div></div>
      <div class="voix"><p>Oui, je suis mort depuis 450 ans. Ça surprend, au début. On est restés coincés ici, moi et tous ceux qu'on a soupçonnés : des ombres. Tant que personne ne dit qui a ouvert, on ne peut pas partir.</p><p>Moi, j'ai promis de ne rien dire. Mais toi, tu peux trouver. Allez, viens marcher avec moi. Je te raconte, et tu vas les croiser en chemin.&nbsp;»</p></div>
      <div class="carte"><b class="j">Ton enquête</b><p>Celui que tu cherches, c'est celui qui répond aux trois questions. Chaque lieu te donne un morceau de réponse.</p><ul class="q3">${QUESTIONS.map(([q]) => `<li><b>${q}</b></li>`).join('')}</ul></div>
      <h2>Comment veux-tu jouer ?</h2>
      <button class="mode" data-a="debut:1"><b>Enquête</b><span>Des codes à trouver. C'est toi qui élimines les suspects.</span></button>
      <button class="mode" data-a="debut:0"><b>Promenade</b><span>Des questions simples, et le jeu élimine les suspects pour toi. Parfait avec des enfants.</span></button>
      <details><summary>Jouer à plusieurs</summary><p>Écris les prénoms. À chaque lieu, le jeu dit qui mène.</p><div style="display:grid;gap:8px;margin-top:10px">${[0, 1, 2, 3, 4, 5].map(k => `<input type="text" data-eq="${k}" id="j${k}" maxlength="14" placeholder="Joueur ${k + 1}" aria-label="Prénom du joueur ${k + 1}" value="${J.esc((S().eqp || [])[k] || '')}">`).join('')}</div></details>
      <details><summary>Le vrai et l'inventé</summary><p class="g">L'histoire vient de récits anciens, surtout celui de Jean Moreau, un prêtre catholique de l'époque. Il détestait les protestants : son récit n'est pas neutre. Le guetteur, les rencontres, les énigmes et les interrogatoires sont inventés. Quand on ne sait pas, on te le dit.</p></details>
      <p class="g">Récit violent par moments, conseillé dès 12 ans. L'été, pars avant 10 h ou après 19 h. Attention aux quais et aux pavés mouillés. Une partie des remparts n'ouvre que des vacances de printemps à la Toussaint, de 9 h 30 à 18 h 30.</p></div>`;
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
  const pourquoi = i => (!S().m && LIEUX[i].yp) || LIEUX[i].y;
  function enigme(i) {
    const no = U().no, y = pourquoi(i), jeu = principal(i), J2 = Object.values(JEU).find(x => x[0] === jeu);
    const tete = `<div class="court">${J.photo(i)}</div><div class="p${anime('enigme' + i + jeu)} enigme">${titre(i)}`, pied = '<button class="g lien" data-a="relire">Réécouter la scène</button></div>';
    const dit = t => `<div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div>${t.map(x => `<p>${x}</p>`).join('')}</div></div>`;
    if (jeu) return `${tete}${dit(jeu === 'serrure' ? ["C'est elle ! Anneau carré, trois dents, une entaille. Maintenant, tourne-la. Vite, le soldat arrive !"] : y)}
      <div class="carte"><h3>${J2[1]}</h3><p>${J2[2]}</p></div>${U().jg ? K('Continuer', 'jf') : K(jeu === 'serrure' ? 'Tourner la clef' : 'Commencer', 'jeu:' + jeu)}${K('Trop dur ? Le guetteur le fait pour toi', 'passe', 's w')}${pied}`;
    const h = ancien.lieu(), c = h.indexOf('<p></p>', h.indexOf('</h2>'));
    if (c < 0) return h; // le jeu a changé de forme : on garde son écran
    const e = S().er[i] || 0;
    return `${tete}${no ? J.bul(J.FAUX[Math.min(2, Math.max(0, e - 1))]) : y ? dit(y) : ''}${h.slice(c + 7).replace(/<\/div>$/, '')}${pied}`;
  }
  // La marche : on va d'un lieu à l'autre avec le guetteur, avant toute énigme.
  const vueDe = i => { const n = L[i].s + '-large.jpg'; return P[n] ? `<img class="repere" src="${P[n]}" alt="${window.legende(i, 0)}">` : ''; };
  function marche(i) {
    const t = LIEUX[i], a = anime('marche' + i), [x, y] = PIN[i - 1] || [], [X2, Y2] = PIN[i] || [];
    const cx = (x + X2) / 2, cy = (y + Y2) / 2, w = Math.max(170, Math.abs(X2 - x) + 90), h = w * 0.62;
    const vx = Math.min(390 - w, Math.max(0, cx - w / 2)), vy = Math.min(330 - h, Math.max(0, cy - h / 2));
    const plan = Y2 ? `<svg class="trajet" viewBox="${vx} ${vy} ${w} ${h}" role="img" aria-label="Le trajet, dessin d'ambiance"><image href="${IMG.plan}" width="390" height="330" preserveAspectRatio="xMidYMid slice"/>
      <path d="M${x} ${y}L${X2} ${Y2}" pathLength="100"/><circle class="but" cx="${X2}" cy="${Y2}" r="5"/><circle class="moi" cx="${X2}" cy="${Y2}" r="3.5" style="--x:${x - X2}px;--y:${y - Y2}px"/></svg>`
      : `<div class="trajet dehors" style="background-image:url(${dessin(i).replace(/[()']/g, escape)})"></div>`;
    return `${plan}<div class="p${a} recit marche"><div><b class="j">En marche vers</b><h2>${L[i].n}</h2></div>
      <div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div>${lignes(t.w, 0.15)}</div></div>
      <div class="carte"><b class="j">Avance jusqu'à voir</b>${vueDe(i)}<p>${t.o[0].toUpperCase() + t.o.slice(1)}.</p>${J.gps.bloc(i)}</div>
      <div class="bas" style="--d:1.2s">${K("J'y suis", 'arrive')}${K('Voir la carte', 'go:carte', 's w')}<button class="g lien" data-a="dire">Écouter le guetteur</button></div></div>`;
  }
  A.arrive = () => { U().la = 1; J.draw(); scrollTo(0, 0); };
  // Voix du guetteur : enregistrements du dossier voix/ s'ils y sont tous, sinon la voix du téléphone.
  const dire = A.dire;
  A.dire = x => {
    const s = S(), i = s.i, n = String(i + 1).padStart(2, '0');
    const p = s.v !== 'lieu' ? [] : U().enigme && !s.ok[i] ? [!s.m && LIEUX[i].yp ? 'question-promenade' : 'question'] : i && !s.ok[i] && !U().la ? ['marche']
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
    const s = S(), l = J.G(i), e = [], su = Object.keys(DEP).find(k => DEP[k].i === i), muet = su === 'portier';
    e.push(() => i < 10
      ? `<div class="gain">${J.clef(...(i < 9 ? J.CL[i] : J.CL[6]))}<h1>${i === 9 ? "La porte s'ouvre" : 'Clef gagnée'}</h1><p class="g">${J.sceau(i)} sceau${J.sceau(i) > 1 ? 'x' : ''} sur 3. Une erreur ou une aide coûte un sceau.</p></div>${U().rep ? `<p>${U().rep}</p>` : ''}
        <div class="carte"><b class="j">Ce qu'on vient d'apprendre</b><p>${l.f}</p>${l.k ? `<p><b>Une marque de la vraie clef.</b> ${l.k}</p>` : ''}</div><p class="g">Ça aide à répondre à : <b class="j">${QUESTIONS.find(q => q[1].includes(i))[0]}</b></p><p class="pense">${LIEUX[i].p}</p>`
      : `<div class="gain"><b class="j">${l.dl}</b><h1 class="date">${l.d}</h1></div>${U().rep ? `<p>${U().rep}</p>` : ''}<p style="text-align:center">Cette date rejoint ton carnet.</p>`);
    if (su) e.push(() => `<div class="gain">${carteSuspect(su, SUS[su], { texte: SUSPECTS[su], plus: 'grande' })}<b class="j">${muet ? "L'ombre du portier" : "Tu croises quelqu'un"}</b></div>
      <div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div><p>${LIEUX[i].g}</p></div></div>${s.me[su] ? `<p class="j">Tu l'as eu : il mentait.</p>` : ''}${K(muet ? (s.vu[su] ? 'Revoir ses réponses' : 'Demander au guetteur') : s.vu[su] ? 'Revoir ses réponses' : 'Lui parler', 'dep:' + su, 's w')}${DEP[su].v ? `<p class="g">${DEP[su].v}</p>` : ''}`);
    // En Promenade, le jeu écarte les suspects tout seul : on le montre.
    const hors = s.m ? [] : (L[i].x || []).filter(croise);
    if (hors.length) e.push(() => `<div class="gain"><b class="j">On avance</b><h1>${hors.length > 1 ? 'Eux, on les écarte' : 'Lui, on l\'écarte'}</h1></div><div class="cartes">${hors.map(k => carteSuspect(k, SUS[k], { eteint: 1, plus: 'souffle' })).join('')}</div><p class="pense">${hors.length > 1 ? 'Leurs lanternes s\'éteignent.' : 'Sa lanterne s\'éteint.'} Il ${reste() > 1 ? `reste ${reste()} suspects` : 'ne reste qu\'un suspect'}.</p>`);
    if (i === 5) e.push(meurtriere);
    if (LIEUX[i].v) e.push(() => { const [q, r, src] = LIEUX[i].v, vu = (s.oe || {})[i];
      return `<div class="gain"><b class="j">Ouvre l'œil</b></div><p class="pense">${q}</p>${vu ? `<div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div><p>${r}</p></div></div><p class="g">Source : ${src}</p>` : K("J'ai regardé. Alors ?", 'oeil', 's w')}`; });
    if (i < 10) e.push(() => { const t = s.tri[i]; return `<div class="gain"><b class="j">Déjà là en 1576 ?</b><h1>${l.tri[0]}</h1></div>${t == null ? `<div class="r">${K('Déjà là', 'tri:1', 's')}${K('Venu après', 'tri:0', 's')}</div>` : `<p><b>${t == l.tri[1] ? 'Bien vu !' : 'Eh non.'}</b> ${l.tri[2]}</p>`}`; });
    const x = plus(i);
    // « Pour les curieux » seul ne mérite pas un écran : il rejoint le dernier.
    if (x.startsWith('<details')) { const der = e.pop(); e.push(() => der() + plus(i)); }
    else if (x) e.push(() => `<h1>Envie de rester un peu ?</h1><p>Tu n'es pas obligé. Le guetteur a tout son temps.${JEU[i] && !LIEUX[i].jeu && i !== 9 ? " Si tu réussis le défi, ton prochain indice est gratuit." : ''}</p>${x}`);
    return e;
  }
  A.oeil = () => { const s = S(); (s.oe ??= {})[s.i] = 1; J.save(); J.draw(); };
  // Le détour par les remparts : ce qu'on voit par deux meurtrières du Fer à Cheval.
  function meurtriere() {
    const r = S().mr;
    return `<div class="gain"><b class="j">Le détour du guetteur</b><h1>Par la meurtrière</h1></div>${P['ambiance-meurtriere.jpg'] ? `<figure class="vraie"><img src="${P['ambiance-meurtriere.jpg']}" alt="La mer et des maisons, vues par une fente du rempart"><figcaption>Une vraie meurtrière de la Ville-Close.</figcaption></figure>` : ''}
      <div class="gd voix"><img src="${IMG.face}" alt="Le guetteur"><div><p>Si les remparts sont ouverts, monte jusqu'au Fer à Cheval, la grosse tour qui regarde la mer. Et colle ton œil aux meurtrières.</p><p>Une montre le large. Une autre montre la tour du Gouverneur, juste à côté de l'entrée. Le soir du 22, laquelle il fallait surveiller ?</p></div></div>
      <div class="fentes">${[1, 0].map(l => K(fente(l) + (l ? 'Le large' : "L'entrée"), 'mr:' + (l ? 1 : 2), r === (l ? 1 : 2) ? 'on' : '')).join('')}</div>
      ${r ? `<p class="pense">${r === 2 ? 'Eh oui, l\'entrée !' : 'Eux aussi, ils regardaient par là.'} Ils attendaient leurs bateaux. Pendant ce temps, personne ne pensait à la porte.</p>` : ''}
      <p class="g">Fermé, ou trop de marches ? Réponds avec les dessins. Le chemin est gratuit, mais une partie n'ouvre qu'à la belle saison, et des travaux peuvent bloquer le passage. Les deux vues sont vraies. La scène est imaginée.</p>`;
  }
  A.mr = n => { S().mr = +n; J.save(); J.draw(); };
  function plus(i) {
    const s = S(), j = LIEUX[i].jeu || i === 9 ? 0 : JEU[i], pn = 'pose-' + (i + 1); let c = '';
    const po = { 0: "Rejouez la scène : l'un fait tomber une lettre, l'autre se baisse.", 6: "Monte la garde devant la porte, l'air méfiant.", 16: "Toute l'équipe, dos au rempart, face à la mer." }[i];
    if (j) c += `<div class="carte"><b class="j">Défi${s.jx[j[0]] ? ' réussi' : ''}</b><h3>${j[1]}</h3><p>${j[2]}</p>${K(s.jx[j[0]] ? 'Rejouer' : 'Jouer', 'jeu:' + j[0], 's w')}</div>`;
    const vo = VOIR.map((v, j) => v[0] === i && v[2] ? j : -1).filter(j => j >= 0);
    if (vo.length) c = `<div><b class="j">Pendant que tu es là</b><ul class="voir">${vo.map(ligneVoir).join('')}</ul></div>` + c;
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

  // Les cartes des suspects : face visible si on l'a croisé, lanterne éteinte si on l'a écarté.
  const ec = A.ec; A.ec = k => { U().ec = k; ec(k); };
  const jeuDeCartes = role => { const s = S(), out = J.out(), n = Object.keys(SUS).filter(croise).length;
    return `<div class="cartes sus">${Object.keys(SUS).filter(croise).map(k => { const c = carteSuspect(k, SUS[k], { eteint: out.has(k), texte: role ? SUSPECTS[k] : '', plus: U().ec === k ? 'souffle' : '' });
      return s.m ? `<button class="csb" data-a="ec:${k}" aria-pressed="${out.has(k)}">${c}</button>` : c; }).join('')}${dosSuspect().repeat(Object.keys(SUS).length - n)}</div>
      <p class="g">${!n ? "Tu n'as encore rencontré personne. Suis le guetteur." : s.m ? "Tu penses que ce n'est pas lui ? Touche sa carte pour éteindre sa lanterne. Si tu te trompes, je ne dirai rien." : "Une lanterne éteinte, c'est quelqu'un qu'on a écarté."}</p>`; };
  const connus = (h, role) => h.replace(/<div class="sus">.*?<\/div>(<p class="g">[^<]*<\/p>)?/s, () => jeuDeCartes(role) + (role ? toutVoir() : ''));
  const carnet = V.carnet, carte = V.carte;
  // Le grand dessin de la nuit du 22 janvier (src/nuit.js) : sur la carte pendant l'enquête, et à la fin pour refaire le chemin.
  const trouve = () => S().fin === 'gagne';
  A.nuit = () => { const s = S(); J.nuit(document.getElementById('z'), J.ret, IMG.face, { ok: s.ok, trouve: trouve(), vus: s.nv || {} }, (vus, fini) => { s.nv = vus; if (fini) s.nf = 1; J.save(); }); };
  V.carte = () => connus(carte()).replace('<b class="j">Qui a rouvert', () => K(trouve() ? 'Refaire son chemin dans la nuit' : 'Voir la nuit du 22 janvier', 'nuit', 's w') + '<b class="j">Qui a rouvert');
  const fin = V.fin; V.fin = () => fin().replace(/<button[^>]*data-a="go:carte"/, m => (trouve() && S().av ? K('Refaire son chemin', 'nuit') : '') + (trouve() ? m.replace('class="k"', 'class="s w"') : m));
  const photos = V.photos;
  V.photos = () => photos().replace('</h1>', `</h1>${J.gps.reperage(L.map(l => l.n))}`);
  // Tout voir : une ligne par curiosité, cochée en jouant ou à la main.
  const aVu = j => VOIR[j][2] ? !!(S().vo || {})[j] : !!S().ok[VOIR[j][0]];
  const ligneVoir = j => `<li><button data-a="voir:${j}" aria-pressed="${aVu(j)}"><i aria-hidden="true"></i><span><b>${VOIR[j][1]}</b>${VOIR[j][2]}</span></button></li>`;
  A.voir = j => { const s = S(); s.vo ??= {}; s.vo[j] = s.vo[j] ? 0 : 1; U().voir = 1; J.save(); J.draw(); };
  const toutVoir = () => { const n = VOIR.filter((_, j) => aVu(j)).length, fini = n === VOIR.length;
    return `<details${U().voir ? ' open' : ''}><summary>Tout voir : ${n} sur ${VOIR.length}</summary>${fini ? '<p class="pense">Tu as tout vu ! Moi, il m\'a fallu 450 ans.</p>' : ''}<ul class="voir">${VOIR.map((v, j) => s2(v, j)).join('')}</ul><p class="g">D'après, surtout, le guide de la Ville-Close de l'office de tourisme.</p></details>`; };
  const s2 = (v, j) => !S().ok[v[0]] ? `<li class="g">${L[v[0]].n} : à découvrir</li>` : v[2] ? ligneVoir(j) : `<li class="vu"><i aria-hidden="true"></i><b>${v[1]}</b></li>`;
  // Le carnet range les indices sous les trois questions de l'enquête.
  const avancee = () => { const s = S(); return `<div><b class="j">Où en est l'enquête</b><ul class="q3" style="margin-top:12px">${QUESTIONS.map(([q, l]) => { const f = l.filter(i => s.ok[i]);
    return `<li class="${f.length === l.length ? 'su' : ''}"><b>${q}</b>${f.map(i => `<p>${J.G(i).f}</p>`).join('') || '<p class="g">On ne sait pas encore.</p>'}</li>`; }).join('')}</ul></div>`; };
  const rangee = h => { for (let i = 0; i < 10; i++) h = h.replace(`<div style="border-top:1px solid var(--l);padding-top:12px"><b>${L[i].n}</b><p>${J.G(i).f}</p></div>`, ''); return h.replace("<p>Il est vide. Gagne ta première clef pour y écrire un indice.</p>", ''); };
  V.carnet = () => rangee(connus(carnet(), 1)).replace('</h1>', `</h1>${avancee()}`);
}
