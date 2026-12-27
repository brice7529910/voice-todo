// Petites retouches dans le code du jeu : [texte du chat, texte affiché]. Appliquées par scripts/build.js.
// L'histoire et les énigmes sont dans src/recit.js. jeu/index.html reste intact.
// Dans une chaîne du jeu entre '…', écrire \\' pour une apostrophe ; jamais de " droit.
module.exports = [
// Passe la main à src/recit.js juste avant que le jeu démarre
[`const act=e=>{const b=e.target.closest("[data-a]")`,
 `window.recit&&window.recit({V,A,L,X,SUS,DEP,JEU,PLUS,FAUX,IMG,PIN,suiv,out,gps:window.gps,rue:window.rue,nuit:window.nuit,gagne,save,voix:window.voixGuetteur,photos:window.photosLivrees||[],K,P,G,CL,clef,sceau,photo,tour,bul,esc,ret,draw,S:()=>S,U:()=>U});\nconst act=e=>{const b=e.target.closest("[data-a]")`],

// Pas encore de photo : une vue dessinée (src/dessins.js) à la place de « Photo à venir »
[`function photo(i){const k=`, `function photo(i){if(window.dessin&&!P[nom(i,0)]&&!P[nom(i,1)])return window.dessin(i,ret);const k=!P[nom(i,0)]?1:!P[nom(i,1)]?0:`],
// Avec photo : vraie légende, bascule jour / nuit, et pas d'onglet vers une photo qui n'existe pas
['alt="${u?esc(L[i].ph[k]):""}"', 'alt="${u?esc(window.legende(i,k)):""}"'],
['${K("1576","av:1",av?"on":"")}${K("Aujourd\'hui","av:0",av?"":"on")}', '${K("La nuit","av:1",av?"on":"",`aria-pressed="${!!av}"`)}${K("Le jour","av:0",av?"":"on",`aria-pressed="${!av}"`)}'],
['<div class="r" style="padding:10px 22px 0">${K(T("Vue large"),"ph:0","s",k?"":\'style="border-color:var(--j)"\')}${K(T("Détail"),"ph:1","s",k?\'style="border-color:var(--j)"\':"")}</div>`}',
 '${P[nom(i,0)]&&P[nom(i,1)]?`<div class="r deux" style="padding:10px 22px 0">${[0,1].map(x=>K(window.legende(i,x),"ph:"+x,"s",`aria-pressed="${k==x}"`)).join("")}</div>`:""}`}'],
// Portraits dans les interrogatoires et l'accusation
['<div><b class="j">${d.l}</b><h2>${SUS[k]}</h2></div>${d.q', '<div class="tete">${window.portrait(k)}<div><b class="j">${d.l}</b><h2>${SUS[k]}</h2></div></div>${d.q'],
[`</b>. Choisis trois preuves.</p>`, `</b>. Choisis trois preuves : une qui montre qu'il pouvait aller jusqu'à la porte, et deux qui montrent qu'il pouvait prendre les clefs.</p>`],
['Object.entries(SUS).map(([k,v])=>K(v,"sus:"+k))', 'Object.entries(SUS).map(([k,v])=>K(window.carteSuspect(k,v,{eteint:out().has(k)}),"sus:"+k,"csb"))'],

// Défis ajoutés : lettres mêlées (src/mots.js) et serrure (src/serrure.js)
[`const JEU={4:`, `const JEU={9:["serrure","Ouvrir la porte","Tourne la clef avec le doigt. Quand ça vibre et que ça brille, ne bouge plus. Trois ressorts à ouvrir."],4:`],
[` if(k=="puz"){let o=`, ` if(k.startsWith("mots"))window.mots(k,Z,app2,gagn,bip);\n if(k=="serrure")window.serrure(Z,app2,gagn,bip);\n if(k=="bras")window.bras(Z,app2,gagn,bip);\n if(k=="puz"){let o=`],

// Un défi réussi répond à une question de l'enquête, ou donne un indice gratuit (src/recit.js)
[`const gagn=()=>{fini=1;if(!S.jx[k])`, `const gagn=()=>{fini=1;const neuve=!S.jx[k];if(!S.jx[k])`],
[`document.getElementById("ji").innerHTML='<b class="j">Réussi. Le guetteur te regarde autrement.</b>'`, `document.getElementById("ji").innerHTML='<b class="j">'+window.jeuGagne(k,neuve)+'</b>'`],
[`if(q.length==6)return gagn()`, `if(q.length==(S.m?5:4))return gagn()`],
[`!hh&&S.c>4?K("Le guetteur te souffle un indice, gratuitement"`, `!hh&&(S.c>4||S.bo)?K("Le guetteur te souffle un indice, gratuitement"`],

// Énigme du bateau
[`Touche les cases pour tracer ta route. Nord en haut. Manœuvres : 1 nord, 2 nord, 1 sud, 3 nord, 2 sud, 3 sud, 4 ouest.`,
 `Les étapes : 1 en haut, 2 en haut, 1 en bas, 3 en haut, 2 en bas, 3 en bas, 4 à gauche. Exemple : pour la première, monte d\\'une case, puis va d\\'une case à droite. Tu arrives sur N.`],

// Suspects et interrogatoires
['${SUS[q].toLowerCase()}', '${SUS[q][0].toLowerCase()+SUS[q].slice(1)}'],
[`À toi de les écarter : touche un nom pour le barrer. Le jeu ne te dira pas si tu te trompes.`,
 `Tu penses que ce n\\'est pas lui ? Touche son nom pour le barrer. Si tu te trompes, je ne dirai rien.`],
[`"Ça ne tient pas"`, `"Là, tu mens !"`],
[`<p class="g">Paroles imaginées pour le jeu`,
 '${d.m>=0&&!S.me[k]&&U.dq.length?`<p class="g">Il ment sur une de ces réponses. La preuve est dans ton carnet.</p>`:""}<p class="g">Paroles imaginées pour le jeu'],
[`Tu n'as encore aucun fait contre lui. Reviens l'interroger plus tard, depuis ton carnet.`,
 `Tu as peut-être raison, mais tu n'as pas encore de preuve. Reviens le voir plus tard, depuis ton carnet.`],
[`"Cette phrase tient. Relis ton carnet."`, `"Là, il a l'air sincère. Relis ton carnet."`],

// Carte, achat
[`Évocation, pas le vrai plan. Il sera redessiné.`, `Dessin d'ambiance, pas le vrai plan.`],
[`<h1>Tu as deux clefs. Il en reste huit.</h1><p>La suite de l'enquête, l'accusation, puis la ville hors les murs jusqu'à la onzième clef.</p>`,
 `<h1>Déjà deux clefs. On continue ?</h1><p>Il te reste huit clefs à trouver et cinq suspects à rencontrer. Et quand tu auras le coupable, le guetteur t'emmène hors des murs, chercher la onzième.</p>`],
[`Une date se cache à chaque arrêt. Dans l'ordre, elles donnent la onzième clef.`,
 `Encore sept arrêts, hors des remparts. À chaque fois, tu trouves une date. Remets-les dans l'ordre, et tu as la onzième clef.`],

// Accusation et fin
[`["Le chef dormait chez lui",1]`, `["Le chef dormait chez le marchand",1]`],
[`["Les habitants étaient enfermés, pas lui",1]`, `["Les habitants étaient enfermés, mais pas le marchand",1]`],
[`Une accusation tient si l'on sait où étaient les clefs, et qui pouvait les approcher. Relis ton carnet.`,
 `C'est bien lui, mais il va falloir le prouver. Où étaient les clefs ? Où dormait le chef ? Et qui avait encore le droit de sortir ? Relis ton carnet.`],
[`Le chef dormait chez lui, les clefs au bras. Le Bris le tue, prend les clefs et court à la porte. On raconte`,
 `Le chef dormait chez lui, les clefs attachées au bras. Le Bris l'a tué dans son sommeil. Il a pris les clefs, il a couru, et il a ouvert. Voilà, tu sais tout. On raconte`],
[`Moreau, lui, avait choisi son camp.`, `Jean Moreau, le prêtre qui a raconté cette histoire, avait choisi son camp.`],
// Fin : les ombres s'en vont
['<p><b>Et pour toi, qui était-il ?</b>', "<p>Les autres s'en vont, un par un. Le portier te fait un signe de tête. Il ne reste que le guetteur. Il a encore une question.</p><p><b>Et pour toi, qui était-il ?</b>"],
[`portier:"On n'accuse pas un mort. Le guetteur baisse les yeux, et tu restes seul sur le pont.",capitaine:"Le capitaine rentre, furieux. Il a des témoins, loin d'ici. C'est toi qu'on interroge.",vigne:"On le tire du foin pour t'entendre. Il rit. Lui, rouvrir la ville à ses ennemis ?",domestique:"Il ouvre la main : une chaîne d'or, pour racheter sa vie. Celui qui livre la ville n'a rien à payer.",soldat:"Il est couvert de vase. Il courait, oui. Mais derrière l'autre."`,
 `portier:"Le portier ? Mais il est mort le premier jour ! Le guetteur te regarde de travers. Allez, on recommence.",capitaine:"Le capitaine est furieux, et pour une fois il a raison : il n'était même pas en ville. Cherche quelqu'un qui était dedans.",vigne:"La Vigne éclate de rire. Lui, ouvrir à ceux qui voulaient sa peau ? Il s'est caché dans le foin, tellement il avait peur.",domestique:"Le pauvre sort sa chaîne en or pour sauver sa vie. S'il avait ouvert la porte, on l'aurait remercié. On ne l'aurait pas exécuté.",soldat:"Il courait, ça oui. Mais il courait derrière celui qui avait les clefs. Cherche devant."`],
[`h:"Tu as choisi : un sauveur. La ville est libre, et les cloches sonnent. Personne ne parle de l'homme tué dans son sommeil.",a:"Tu as choisi : un meurtrier. Un homme dormait, sous le toit de son hôte. La ville est libre, et le marchand ne dort plus.",d:"Tu as choisi : les deux. C'est sans doute le plus honnête.`,
 `h:"Un sauveur, pour toi. C'est vrai qu'il nous a tous sortis de là. Mais on n'aime pas trop parler de l'homme tué dans son lit.",a:"Un meurtrier, pour toi. C'est vrai que l'autre dormait, et chez lui en plus. Mais sans ça, on y serait peut-être encore.",d:"Les deux, pour toi. Je crois que tu as raison.`],
[`"Le guetteur referme la porte derrière toi. Tu as trouvé la vérité, mais il ne te dira jamais son nom.","Le guetteur te salue de loin. Tu as vu ce que peu de gens voient. Il s'en souviendra peut-être.","Le guetteur pose sa lanterne à tes pieds. « Garde-la. La prochaine nuit, c'est toi qui veilles. »"`,
 `"Le guetteur te serre la main. « Tu as eu du mal, hein ? Mais tu as trouvé. C'est ce qui compte. »","Le guetteur te tape sur l'épaule. « Bien joué. Je n'y croyais plus, tu sais. »","Le guetteur te tend sa lanterne. « Garde-la, va. Tu l'as bien méritée. »"`],
[`"Halte. Personne n'entre sans me dire comment cette ville est tombée."`, `"Alors, comment ils ont fait, à ton avis ?"`],
];
