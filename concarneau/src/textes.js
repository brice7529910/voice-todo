// Petites retouches dans le code du jeu : [texte du chat, texte affiché]. Appliquées par scripts/build.js.
// L'histoire et les énigmes sont dans src/recit.js. jeu/index.html reste intact.
// Dans une chaîne du jeu entre '…', écrire \\' pour une apostrophe ; jamais de " droit.
module.exports = [
// Passe la main à src/recit.js juste avant que le jeu démarre
[`const act=e=>{const b=e.target.closest("[data-a]")`,
 `window.recit&&window.recit({V,A,L,X,SUS,DEP,JEU,PLUS,FAUX,IMG,PIN,suiv,K,P,G,CL,clef,sceau,photo,tour,bul,esc,ret,draw,S:()=>S,U:()=>U});\nconst act=e=>{const b=e.target.closest("[data-a]")`],

// Défis ajoutés : lettres mêlées (src/mots.js) et serrure (src/serrure.js)
[`const JEU={4:`, `const JEU={9:["serrure","Crocheter la serrure","Tourne la clef avec le doigt. Quand ça vibre et que ça brille, ne bouge plus. Trois ressorts à ouvrir."],1:["mots1","Les mots du cadran","Trouve 4 mots sur le thème du cadran solaire. Glisse d'une lettre à sa voisine, même en diagonale."],6:["mots2","Les mots de l'assaut","Trouve 4 mots sur le thème de l'attaque. Glisse d'une lettre à sa voisine, même en diagonale."],7:["mots3","Les mots de la mer","Trouve 4 mots sur le thème de la mer. Glisse d'une lettre à sa voisine, même en diagonale."],4:`],
[` if(k=="puz"){let o=`, ` if(k.startsWith("mots"))window.mots(k,Z,app2,gagn,bip);\n if(k=="serrure")window.serrure(Z,app2,gagn,bip);\n if(k=="puz"){let o=`],

// Énigme du bateau
[`Touche les cases pour tracer ta route. Nord en haut. Manœuvres : 1 nord, 2 nord, 1 sud, 3 nord, 2 sud, 3 sud, 4 ouest.`,
 `Les étapes : 1 en haut, 2 en haut, 1 en bas, 3 en haut, 2 en bas, 3 en bas, 4 à gauche. Exemple : pour la première, monte d\\'une case, puis va d\\'une case à droite. Tu arrives sur N.`],

// Suspects et interrogatoires
['${SUS[q].toLowerCase()}', '${SUS[q][0].toLowerCase()+SUS[q].slice(1)}'],
[`À toi de les écarter : touche un nom pour le barrer. Le jeu ne te dira pas si tu te trompes.`,
 `Tu crois un suspect innocent ? Touche son nom pour le barrer. Je ne te dirai pas si tu te trompes.`],
[`"Ça ne tient pas"`, `"C'est un mensonge"`],
[`<p class="g">Paroles imaginées pour le jeu`,
 '${d.m>=0&&!S.me[k]&&U.dq.length?`<p class="g">Une de ces réponses est fausse. Ton carnet peut le prouver.</p>`:""}<p class="g">Paroles imaginées pour le jeu'],
[`Tu n'as encore aucun fait contre lui. Reviens l'interroger plus tard, depuis ton carnet.`,
 `Tu n'as pas encore de quoi le prouver. Avance dans l'enquête, puis reviens l'interroger depuis ton carnet.`],
[`"Cette phrase tient. Relis ton carnet."`, `"Rien ne prouve que cette phrase est fausse. Relis ton carnet."`],

// Carte, achat
[`Évocation, pas le vrai plan. Il sera redessiné.`, `Dessin d'ambiance, pas le vrai plan.`],
[`<h1>Tu as deux clefs. Il en reste huit.</h1><p>La suite de l'enquête, l'accusation, puis la ville hors les murs jusqu'à la onzième clef.</p>`,
 `<h1>Deux clefs en main. Huit t'attendent.</h1><p>Suis le guetteur jusqu'au bout. Démasque celui qui a ouvert la porte, puis franchis les remparts, à la recherche de la onzième clef.</p>`],
[`Une date se cache à chaque arrêt. Dans l'ordre, elles donnent la onzième clef.`,
 `Sept arrêts hors des remparts. Note les dates que tu trouves : remises dans l'ordre, elles donnent la onzième clef.`],

// Accusation et fin
[`["Le chef dormait chez lui",1]`, `["Le chef dormait chez le marchand",1]`],
[`["Les habitants étaient enfermés, pas lui",1]`, `["Les habitants étaient enfermés, mais pas le marchand",1]`],
[`Une accusation tient si l'on sait où étaient les clefs, et qui pouvait les approcher. Relis ton carnet.`,
 `Il te faut trois preuves : où étaient les clefs, où dormait le chef, et qui pouvait encore circuler dans la ville. Relis ton carnet.`],
[`Le chef dormait chez lui, les clefs au bras. Le Bris le tue, prend les clefs et court à la porte. On raconte`,
 `Le chef des occupants dormait sous son toit, les clefs attachées au bras. Le Bris l'a tué, a pris les clefs et a couru ouvrir la porte. La ville était délivrée. On raconte`],
[`Moreau, lui, avait choisi son camp.`, `Jean Moreau, le prêtre qui a raconté cette histoire, avait choisi son camp.`],
// Fin : les ombres s'en vont
['<p><b>Et pour toi, qui était-il ?</b>', '<p>Le nom est dit. Une à une, les ombres quittent la ville. Seul le guetteur attend encore ta réponse.</p><p><b>Et pour toi, qui était-il ?</b>'],
];
