// Textes clarifiés : [texte du chat, texte affiché dans l'appli]. Appliqués par scripts/build.js.
// jeu/index.html reste intact. Aucune réponse d'énigme n'est changée ici.
// Dans une chaîne du jeu entre '…', écrire \\' pour une apostrophe ; jamais de " droit.
const QUI = `<ul class="qui"><li><b>Le portier</b> Il gardait la porte.</li><li><b>Le capitaine</b> Il devait défendre la ville.</li><li><b>Le marchand</b> Il loge des occupants chez lui.</li><li><b>La Vigne</b> C'est un des chefs des occupants.</li><li><b>Son domestique</b> Il est au service de La Vigne.</li><li><b>Le soldat</b> Il monte la garde pour les occupants.</li></ul>`;

module.exports = [
// Qui est qui, à quoi sert chaque indice (une ligne par lieu, affichée après la clef)
['const loupe=', 'const QUI=' + JSON.stringify(QUI) + ',PENSE=' + JSON.stringify([
  "Le portier est mort le 17. La porte est rouverte le 22. Peut-il être le coupable ?",
  "Trente hommes pour garder toute une ville, c'est très peu. Ils vont s'épuiser.",
  "Le capitaine était hors de la ville. A-t-il pu ouvrir la porte de l'intérieur ?",
  "Un habitant enfermé ne peut pas aller jusqu'à la porte. Qui pouvait encore circuler ?",
  "Dehors, ils n'attendent qu'une chose : que quelqu'un leur ouvre.",
  "Le chef des occupants dort chez un marchand. Qui peut l'approcher la nuit ?",
  "Personne n'est entré par le mur. Donc quelqu'un a ouvert de l'intérieur.",
  "Les occupants sont coincés. Ouvrir la porte, pour eux, c'est se livrer à l'ennemi.",
  "Pour ouvrir, il fallait lui prendre les clefs pendant son sommeil. Qui était dans la maison ?",
  "Le soldat courait après le coupable. La Vigne se cachait. Qui reste-t-il ?",
]) + ';\nconst loupe='],
['</p>`:""}`}\n else c=', '</p><p><b class="j">Réfléchis.</b> ${PENSE[i]}</p>`:""}`}\n else c='],
['<h1>Ton carnet</h1>${suspects()}', '<h1>Ton carnet</h1>${suspects()}<details><summary>Qui est qui ?</summary>${QUI}</details>'],
// Défis ajoutés : lettres mêlées (src/mots.js) et serrure (src/serrure.js)
[`const JEU={4:`, `const JEU={9:["serrure","Crocheter la serrure","Tourne la clef avec le doigt. Quand ça vibre et que ça brille, ne bouge plus. Trois ressorts à ouvrir."],1:["mots1","Les mots du cadran","Trouve 4 mots sur le thème du cadran solaire. Glisse d'une lettre à sa voisine, même en diagonale."],6:["mots2","Les mots de l'assaut","Trouve 4 mots sur le thème de l'attaque. Glisse d'une lettre à sa voisine, même en diagonale."],7:["mots3","Les mots de la mer","Trouve 4 mots sur le thème de la mer. Glisse d'une lettre à sa voisine, même en diagonale."],4:`],
[` if(k=="puz"){let o=`, ` if(k.startsWith("mots"))window.mots(k,Z,app2,gagn,bip);\n if(k=="serrure")window.serrure(Z,app2,gagn,bip);\n if(k=="puz"){let o=`],

// Présentation
[`<h1>Une ville, une nuit, dix clefs</h1><p>En janvier 1576, des cavaliers prennent la Ville-Close par ruse. Cinq jours plus tard, quelqu'un rouvre la porte.</p><p>Tu vas marcher sur leurs traces. À chaque lieu, une énigme, une clef et un indice. À la fin, tu accuses.</p><p><b class="j">Tout est vrai, ou presque.</b> Les faits viennent de sources anciennes. Ta mission, le guetteur, les clefs, les codes, les messages cachés, les dépositions et les fins ratées sont inventés pour le jeu. Quand on ne sait pas, on te le dit.</p><p>L'été, pars avant 10 h ou après 19 h : moins de monde, moins chaud. Attention aux quais et aux pavés mouillés.</p><p class="g">Récit violent par moments. Conseillé dès 12 ans.</p>`,
 `<h1>Cinq jours, dix clefs, un coupable</h1><h3 class="j">L'histoire</h3><p>Janvier 1576. Une trentaine de cavaliers protestants prennent la Ville-Close par ruse et s'y enferment. Ce sont les occupants. Dehors, les gens du pays encerclent la ville pour la reprendre. Ils n'arrivent pas à entrer.</p><p>Au bout de cinq jours, quelqu'un ouvre la porte de l'intérieur. Les occupants ont perdu.</p><h3 class="j">Ta mission : trouver qui a ouvert</h3>${QUI}<h3 class="j">Comment jouer</h3><p>Dix lieux, dix énigmes. À chaque réponse, tu gagnes une clef et un indice, noté dans ton carnet. À la fin, tu désignes le coupable.</p><p class="g">L'histoire vient de récits anciens, surtout celui de Jean Moreau, un prêtre catholique de l'époque. Le guetteur qui t'accompagne, les énigmes et les interrogatoires sont inventés. Quand on ne sait pas, on te le dit.</p><p class="g">Récit violent par moments, conseillé dès 12 ans. L'été, pars avant 10 h ou après 19 h. Attention aux quais et aux pavés mouillés.</p>`],
[`<b>Enquête :</b> codes, logique, messages brouillés. Lanterne, radar, cadenas. Tu interroges les suspects et tu les écartes toi-même.<br><b>Promenade :</b> plus simple, avec des enfants ou pour flâner.`,
 `<b>Enquête :</b> des codes à déchiffrer, et c'est toi qui écartes les suspects.<br><b>Promenade :</b> des questions simples, et le jeu écarte les suspects pour toi. Idéal avec des enfants.`],

// Le chanoine
[`Raconté par le chanoine Moreau, qui déteste les protestants. À prendre avec prudence.`,
 `D\\'après Jean Moreau, un prêtre catholique de l\\'époque. Il détestait les protestants : son récit n\\'est pas neutre.`],
[`Moreau, lui, avait choisi son camp.`, `Jean Moreau, le prêtre qui raconte l'histoire, avait choisi son camp.`],

// Suspects
[`vigne:"La Vigne",domestique:"Son domestique"`, `vigne:"La Vigne, un des chefs",domestique:"Le domestique de La Vigne"`],
['${SUS[q].toLowerCase()}', '${SUS[q][0].toLowerCase()+SUS[q].slice(1)}'],
[`À toi de les écarter : touche un nom pour le barrer. Le jeu ne te dira pas si tu te trompes.`,
 `Tu penses qu\\'un suspect est innocent ? Touche son nom pour le barrer. Le jeu ne te dira pas si tu te trompes.`],
[`C'est ici qu'il est mort. Il ne répondra pas. Le guetteur parle pour lui.`, `Il a été tué ici. Le guetteur répond à sa place.`],
[`"Au logis qui porte le nom du gouverneur"`, `"À la maison du Gouverneur"`],
[`["Que vaut ta vie ?","Une chaîne d'or, peut-être. Si on me laisse le temps de la donner."]`,
 `["Et si tu es pris ?","J'offrirai ma chaîne d'or contre ma vie. Si on me laisse le temps."]`],
[`"Le pont-levis est tombé. Il est arrivé trop tard."`, `"Le pont-levis était déjà baissé. Il est arrivé trop tard."`],
[`"Ça ne tient pas"`, `"C'est un mensonge"`],
[`<p class="g">Paroles imaginées pour le jeu`,
 '${d.m>=0&&!S.me[k]&&U.dq.length?`<p class="g">Une de ses réponses est fausse. Trouve laquelle, grâce aux faits notés dans ton carnet.</p>`:""}<p class="g">Paroles imaginées pour le jeu'],
[`Tu n'as encore aucun fait contre lui. Reviens l'interroger plus tard, depuis ton carnet.`,
 `Tu n'as pas encore de quoi le prouver. Avance dans l'enquête, puis reviens l'interroger depuis ton carnet.`],
[`"Cette phrase tient. Relis ton carnet."`, `"Rien ne prouve que cette phrase est fausse. Relis ton carnet."`],

// Clef gagnée, vrai ou pas, apparition
['sur 3</p></div>${U.rep', 'sur 3. Une erreur ou une aide coûte un sceau.</p></div>${U.rep'],
[`Vrai ou pas en 1576 ?`, `Déjà là en 1576 ?`],
[`Fais-le apparaître`, `Fais apparaître le guetteur`],
[`Évocation, pas le vrai plan. Il sera redessiné.`, `Dessin d'ambiance, pas le vrai plan.`],

[` prend les clefs et court à la porte. On raconte`, ` prend les clefs et court ouvrir la porte. La ville est libérée. On raconte`],

// Récits du mode Promenade, ou communs aux deux modes
[`17 janvier 1576. Un cavalier laisse tomber des lettres devant la porte. Le portier se baisse pour les ramasser. Il ne se relève pas.`,
 `17 janvier 1576. Un cavalier s'arrête devant la porte et laisse tomber des lettres. Le portier se baisse pour les ramasser. Le cavalier le poignarde.`],
[`L'après-midi même, une trentaine de cavaliers protestants entrent par la porte restée ouverte. La ville est à eux.`,
 `17 janvier, l'après-midi. Plus personne ne garde la porte. Une trentaine de cavaliers protestants entrent. La ville est à eux : on les appelle les occupants.`],
[`On cherche le capitaine de la place. Il n'est pas là. Le portier l'avait dit aux cavaliers, avant de mourir.`,
 `17 janvier. Qui défend la ville ? Normalement, le capitaine. Mais il est absent, et les cavaliers le savent : le portier le leur a dit avant de mourir.`],
[`Les habitants sont enfermés. Pas tous : ceux qui logent les chefs restent libres. Parmi eux, un marchand, Le Bris.`,
 `Les occupants enferment les habitants. Sauf ceux qui logent leurs chefs : eux circulent librement. Parmi eux, un marchand, Le Bris.`],
[`r:"Les habitants sont enfermés. `, `r:"Les occupants enferment les habitants. `],
[`Chaque nuit, les assiégeants donnent de fausses alertes. Dedans, trente hommes pour tout surveiller. Ils ne dorment plus.`,
 `Chaque nuit, ceux du dehors donnent de fausses alertes. Les occupants ne sont que trente pour tout surveiller : ils ne dorment plus.`],
[`Les assiégeants entassent du bois pour brûler la porte. D'autres dressent des échelles. Elles sont trop courtes.`,
 `Ceux du dehors attaquent. Ils entassent du bois pour brûler la porte. Ils dressent des échelles contre le mur, mais elles sont trop courtes. Personne n'entre.`],
[`22 janvier. Le chef, Kermassonnet, loge chez le marchand Le Bris. Il s'endort. Les clefs de la ville sont attachées à son bras.`,
 `22 janvier. Kermassonnet, le chef des occupants, est épuisé. Il s'endort chez le marchand Le Bris, où il loge. Les clefs de la ville sont attachées à son bras.`],

// 1. L'entrée
[`"Les obstacles pointus posés sur les murs"`, `"Les pointes en pierre, en haut du mur, qui empêchent de passer"`],
[`Ces « dames » ont été ajoutées en 1844, pour empêcher de marcher sur le mur.`,
 `On les appelle des « dames ». Elles ont été ajoutées en 1844, pour empêcher de marcher sur le mur.`],
[`"Halte. Personne n'entre sans me dire comment cette ville est tombée."`, `"Halte. Dis-moi d'abord comment ces cavaliers ont pris la ville."`],
[`r:"Rien ne presse, ce 17 janvier 1576. Un cavalier laisse tomber des lettres devant la porte. Sans se méfier, le portier se baisse. Et il ne se relève pas."`,
 `r:"<b class='j'>R</b>etiens cette date : 17 janvier 1576. <br><b class='j'>U</b>n cavalier s'arrête devant la porte et laisse tomber des lettres. <br><b class='j'>S</b>ans se méfier, le portier se baisse pour les ramasser. <br><b class='j'>E</b>t le cavalier le poignarde."`],
[`Comment la ville est-elle tombée ? Un mot de quatre lettres. Le portier n'a regardé que ce qui tombait. Toi, regarde ce qui commence.`,
 `Comment les cavaliers ont-ils pris la ville ? Un mot de quatre lettres est caché dans ce récit. Regarde comment commence chaque phrase.`],

// 2. Le cadran solaire
[`Dans cette devise, certaines lettres sont aussi des chiffres. Trouve-les, additionne-les.`,
 `Dans cette phrase latine, cinq lettres sont aussi des chiffres romains. Trouve-les et additionne-les.`],
[`Le temps fuit comme l\\'ombre. Le U ne compte pas pour un V.`, `Cela veut dire : le temps fuit comme l\\'ombre. Attention, un U n\\'est pas un V.`],

// 3. La maison du Gouverneur
[`r:"On cherche le capitaine. Il n'est pas là. Dans son logis, trois coffres. L'un d'eux garde la forme de la bonne clef."`,
 `r:"17 janvier. Qui défend la ville ? Normalement, le capitaine. Mais il est absent. Chez lui, tu trouves trois coffres. Sur chacun, une phrase parle de la bonne clef : celle qui ouvre la porte de la ville."`],
[`Une seule de ces trois phrases est vraie. Quel anneau a la bonne clef ?`,
 `Une seule de ces trois phrases est vraie. Quelle est la forme de l'anneau, la partie de la clef que l'on tient ?`],
[`<b>Coffre rond</b>`, `<b>Coffre 1</b>`], [`<b>Coffre carré</b>`, `<b>Coffre 2</b>`], [`<b>Coffre trèfle</b>`, `<b>Coffre 3</b>`],
[`k:"Son anneau est carré."`, `k:"Son anneau, la partie que l'on tient, est carré."`],

// 4. La rue Vauban
[`Pas tous : ceux qui logent les chefs vont et viennent.`, `Sauf ceux qui logent leurs chefs : eux circulent librement.`],
[`Des tailleurs de pierre ont signé ce mur. Chacun a sa marque, gravée une seule fois. Sauf un, qui a signé deux fois. Lequel ?`,
 `Allume la lanterne et cherche les marques gravées dans le mur. Une seule y est deux fois. Laquelle ?`],

// 5. La place Saint-Guénolé
[`Dehors, le tocsin sonne de clocher en clocher. Les gens du pays arrivent par centaines et entourent la ville.`,
 `Dehors, la nouvelle se répand. Les cloches des villages sonnent l'alarme. Des centaines de gens du pays arrivent et encerclent la ville.`],
[`L'église, gothique à l'époque, est aux mains des occupants. Dehors, d'autres clochers se répondent. Les gens du pays arrivent et entourent la ville.`,
 `Dehors, la nouvelle se répand. Les cloches des villages sonnent l'alarme. Des centaines de gens du pays arrivent et encerclent la ville. Les occupants, eux, tiennent l'église de cette place.`],
[`Chaque nombre est une lettre de l'alphabet. Mais la fontaine a tout brouillé : elle a ajouté à chacun autant qu'elle porte d'animaux. Quel mot sonnent les clochers ?`,
 `Compte les animaux de la fontaine. Enlève ce total à chaque nombre, puis change les nombres en lettres : A = 1, B = 2, C = 3… Quel mot trouves-tu ? C'est le nom de cette sonnerie.`],

// 6. La poudrière
[`Chaque nuit, de fausses alertes. Trente hommes pour tout surveiller, et plus de sommeil. Kermassonnet, leur chef, loge chez un marchand de la ville.`,
 `Chaque nuit, ceux du dehors donnent de fausses alertes. Les occupants ne sont que trente pour tout surveiller : ils ne dorment plus. Leur chef s'appelle Kermassonnet. Il loge chez un marchand de la ville.`],
[`Combien de ces huit choses existaient déjà en 1576 ? Ce nombre est aussi celui des dents de la bonne clef.`,
 `Combien de ces huit choses existaient déjà en 1576 ? La bonne clef a le même nombre de dents.`],
[`<p>Les dames sur les murs</p>`, `<p>Les pointes en pierre sur le mur</p>`],

// 7. La porte au Vin
[`Une échelle a 20 barreaux, un tous les 30 cm. Le mur fait 7 mètres au-dessus du sol d'aujourd'hui. Combien de barreaux manquaient en 1576 ?`,
 `Leur échelle a 20 barreaux, un tous les 30 cm. Combien de barreaux manquait-il pour atteindre le haut du mur, en 1576 ?`],
[`Au début du XXe siècle, on a relevé la chaussée de 50 cm. Les mesures du mur et de l\\'échelle sont inventées pour l\\'énigme.`,
 `Aujourd\\'hui, le mur fait 7 mètres de haut. Mais au début du XXe siècle, on a relevé le sol de 50 cm. Les mesures du mur et de l\\'échelle sont inventées pour l\\'énigme.`],
[`"Leurs échelles étaient trop courtes. J'ai ri. Pas longtemps."`, `"Ils ont voulu grimper au mur. Leurs échelles étaient trop courtes. J'ai bien ri."`],

// 8. La cale du Passage
[`Des secours doivent venir de La Rochelle, par la mer. Ils ne luttent pas contre des hommes. Ils luttent contre le vent.`,
 `Les occupants attendent des secours de La Rochelle, par la mer. Mais le vent est contraire : les bateaux n'arrivent pas.`],
[`Des secours doivent venir de La Rochelle, par la mer. Le vent est contraire. Personne n'arrive.`,
 `Les occupants attendent des secours de La Rochelle, par la mer. Le vent est contraire. Personne n'arrive.`],
[`Pars du E, en bas à gauche. Après chaque manœuvre, le vent te pousse d'une case vers l'est. Note la lettre de chaque arrêt, départ compris. Quelle marque porte la bonne clef ?`,
 `Pars du E, en bas à gauche. À chaque étape, avance, puis le vent te pousse d'une case à droite. Touche la case où tu arrives. Les lettres forment un mot : la dernière marque de la bonne clef.`],
[`Touche les cases pour tracer ta route. Nord en haut. Manœuvres : 1 nord, 2 nord, 1 sud, 3 nord, 2 sud, 3 sud, 4 ouest.`,
 `Les étapes : 1 en haut, 2 en haut, 1 en bas, 3 en haut, 2 en bas, 3 en bas, 4 à gauche. Exemple : pour la première, monte d\\'une case, puis va d\\'une case à droite. Tu arrives sur N.`],
[`Après « 1 nord », tu n'es pas juste au-dessus du départ.`, `N'oublie pas le vent : une case à droite après chaque étape.`],
[`Fais la manœuvre, puis décale-toi d'une case à droite. Alors seulement, lis la lettre.`, `Deuxième étape : depuis N, monte de 2 cases, puis 1 à droite. Tu arrives sur T.`],
[`k:"Une entaille barre sa tige."`, `k:"Sa tige porte une entaille."`],

// 9. La rue Théophile-Louarn
[`Épuisé, Kermassonnet s'endort à son logis. Les clefs de la ville ne sont pas sur la table.`,
 `Kermassonnet, le chef des occupants, est épuisé. Il s'endort dans la maison où il loge. Il garde les clefs de la ville sur lui.`],
[`On a pressé ce message comme une sardine. Tout ce qui était mou a coulé. Où sont les clefs ? Réponds en un mot.`,
 `Dans ce message, on a retiré toutes les voyelles et collé les mots. Où sont attachées les clefs ? Réponds en un mot.`],
[`Quelles lettres manquent ? Aucune n'est là.`, `Il manque les A, les E, les I, les O et les U.`],
[`Remets les voyelles. Les mots sont collés.`, `Le message commence par : LES CLEFS…`],
[`Le chef s'est endormi à son logis, les clefs attachées au bras.`, `Le chef s'est endormi là où il logeait, les clefs attachées au bras.`],

// 10. Retour à la porte
[`Un homme court, les clefs en main. Du haut d'une tour, un soldat le voit, saute du mur et le poursuit. Trop tard : le pont-levis tombe.`,
 `22 janvier. Un homme court vers la porte, les clefs de la ville à la main. Un soldat des occupants le voit du haut d'une tour, saute du mur et le poursuit. Trop tard : le pont-levis s'abaisse, la ville est ouverte.`],
[`Tu as neuf clefs. On raconte que le fuyard trouva la bonne du premier coup. Et toi ?`,
 `Tu as neuf clefs. Une seule ouvre la porte de la ville. Trois lieux t'ont donné une marque pour la reconnaître : relis ton carnet, puis choisis.`],

// Accusation et fin
[`["Le chef dormait chez lui",1]`, `["Le chef dormait chez le marchand",1]`],
[`["Les habitants étaient enfermés, pas lui",1]`, `["Les habitants étaient enfermés, mais pas le marchand",1]`],
[`Une accusation tient si l'on sait où étaient les clefs, et qui pouvait les approcher. Relis ton carnet.`,
 `Il faut prouver trois choses : où étaient les clefs, où dormait le chef, et qui pouvait encore circuler dans la ville. Relis ton carnet.`],
[`Le chef dormait chez lui, les clefs au bras. Le Bris le tue,`, `Le chef des occupants dormait chez lui, les clefs attachées au bras. Le Bris le tue,`],
[`La suite de l'enquête, l'accusation, puis la ville hors les murs jusqu'à la onzième clef.`,
 `La suite de l'enquête, le coupable à trouver, puis sept arrêts hors des remparts et une onzième clef.`],

// Hors des remparts
[`Une date se cache à chaque arrêt. Dans l'ordre, elles donnent la onzième clef.`,
 `Sept arrêts hors des remparts. Note les dates que tu trouves : classées dans l'ordre, elles donnent la onzième clef.`],
[`Cet hôtel avait deux ans quand la Bastille est tombée. De quand date-t-il ?`, `Cet hôtel avait deux ans quand la Bastille a été prise. En quelle année a-t-il été construit ?`],
[`La Bastille tombe un 14 juillet.`, `La Bastille est prise le 14 juillet 1789.`],
[`Additionne les lettres de ses deux habitants, les KORRIGANS et les SARDINES. Tu auras son siècle.`,
 `De quel siècle est cette maison ? Compte les lettres de KORRIGANS, puis celles de SARDINES, et additionne.`],
[`Année du XIXe siècle. Deux chiffres jumeaux, côte à côte. Les quatre additionnés font 22.`,
 `En quelle année a-t-elle été construite ? C'est au XIXe siècle. Deux chiffres identiques se suivent. Les quatre chiffres additionnés font 22.`],
[`Le phare voisin est de 1848. Ajoute une année par lettre de ce qui se cache derrière ces murs : un L _ _ _ _ _ _ _ _ _ E.`,
 `Derrière ces murs, il y a un L _ _ _ _ _ _ _ _ _ E. Trouve le mot et compte ses lettres. Ajoute ce nombre à 1848, la date du phare voisin : tu as l'année d'ouverture.`],
[`Ici, un seul monument a pu être vu par le fuyard de 1576. Écris-le.`,
 `Devant toi : un phare, une stèle et une chapelle. Un seul existait déjà en 1576. Lequel ?`],
[`Le navire s'est retourné, et l'alphabet avec lui. Que contenaient les barils ?`,
 `Que contenaient les barils ? Pour lire ce mot, prends l'alphabet à l'envers : A devient Z, B devient Y…`],
[`Quand l'alphabet se retourne, A devient Z.`, `Écris l'alphabet, puis écris-le à l'envers juste en dessous.`],
];
