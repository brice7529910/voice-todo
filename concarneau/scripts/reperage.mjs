// Feuille de route pour vérifier le parcours sur place : node scripts/reperage.mjs <fichier.html>
import fs from 'fs';
const { carte, TRAJETS, FOND } = await import('data:text/javascript;base64,' + fs.readFileSync(new URL('../v2/carte.js', import.meta.url)).toString('base64'));
const P = [
  ['La porte', 'depart', ['Pars du quai, au début du pont.', 'Avance tout droit sur le pont.'], ['Le blason clair se voit sans zoomer', 'Son milieu est vide', 'Les deux longs trous étroits se voient', 'On peut s’arrêter sur le côté sans gêner'], ['La porte entière, de face', 'Le blason, bien droit, sans guirlande']],
  ['La tour à l’horloge', 'tour', ['Fais demi-tour, jusqu’au début du pont.', 'Retourne-toi : la tour est à gauche de la porte.'], ['Le grand cadran blanc se voit d’ici', 'La phrase du bas se lit, ou il faut s’approcher'], ['La tour entière', 'Le cadran, avec la phrase lisible']],
  ['La maison du Gouverneur', 'maison', ['Reprends le pont. Passe la première porte.', 'Traverse la cour, passe la deuxième porte.', 'Juste après, tourne à droite dans la petite cour.'], ['La façade jaune est bien dans cette petite cour', 'Les bouts de poutre ronds se voient', 'Le puits est-il visible d’ici ? (il sert plus tard, au lieu 9)'], ['La façade entière', 'Les bouts de poutre, de près']],
  ['Le panneau et la statue', 'panneau', ['Ressors de la cour. Prends la grande rue à droite.', 'Avance 130 mètres. Le panneau est à gauche.'], ['Le panneau « La chapelle de l’hôpital » se repère facilement', 'La statue est bien à droite de la grande porte', 'Un enfant la trouve sans la photo'], ['Le panneau et la porte ensemble, de loin', 'La statue, avec la porte sur la même photo']],
  ['La fontaine', 'fontaine', ['Continue tout droit jusqu’à la place.'], ['Quels sont les six animaux ? Note leurs noms', 'Les cloches de Noël cachent-elles encore la tête ?'], ['Les quatre côtés, en haut', 'Les quatre côtés, en bas']],
  ['L’église au clocher rond', 'eglise', ['Dos à la grande rue, prends la rue à droite.', 'Avance 70 mètres, jusqu’à la façade claire.'], ['On compte bien trois grandes arches bouchées'], ['La façade entière']],
  ['La poudrière', 'poudriere', ['Reviens à la fontaine.', 'Reprends la grande rue sur 20 mètres, puis la première à gauche.', 'Avance 70 mètres, jusqu’aux volets rouges.'], ['Les volets rouges se voient en arrivant', 'Les gargouilles se voient depuis le côté', 'Y a-t-il un raccourci entre l’église et ici ?'], ['Le bâtiment, en arrivant', 'Une gargouille, de près']],
  ['Le Fer à Cheval', 'fer', ['Traverse le jardin vers la mer, 100 mètres.'], ['La grosse tour ronde se reconnaît', 'L’accès est ouvert, et sans danger pour un enfant'], ['La tour, vue des barrières']],
  ['La porte au Vin', 'vin', ['Fais demi-tour, repasse devant les volets rouges.', 'Va jusqu’à la place et traverse-la.', 'La porte est en face, dans le mur.'], ['La porte est ouverte ou fermée ?', 'Les trois boulets : les vois-tu ? Le guide les place côté tour Neuve, donc sans doute dehors, sur le quai, à gauche en sortant', 'Si la porte est fermée, sont-ils visibles d’ailleurs ?'], ['Le mur entier, avec quelqu’un devant', 'Les boulets, si tu les trouves']],
  ['La cale', 'cale', ['Dos à la porte, prends la rue à gauche.', 'Va jusqu’au bout, 120 mètres. Reste en haut de la pente.'], ['Ça glisse ? On peut rester en haut ?', 'La pente en pavés se voit d’en haut'], ['La pente, vue d’en haut']],
  ['Le Carré des Larrons', 'larrons', ['Remonte de quelques pas, puis tourne à droite, 40 mètres.'], ['Le panneau est là', 'La petite porte est tout près'], ['Le panneau et la petite porte ensemble']],
  ['Le puits', 'puits', ['Reviens à la fontaine.', 'Descends la grande rue jusqu’au bout, 240 mètres.', 'Juste avant la sortie, entre dans la petite cour à gauche.'], ['C’est bien la même cour que la maison du Gouverneur', 'Les colonnes roses se distinguent', 'Les trous des presses à sardines sont à côté'], ['Le puits entier', 'Les trous dans le mur']],
  ['Retour à la porte', 'retour', ['Sors de la cour, à gauche.', 'Passe les deux portes, puis retourne-toi.'], ['Note l’heure d’arrivée et la batterie restante'], []],
];
const total = P.reduce((s, x) => s + TRAJETS[x[1]][0], 0), fin = n => TRAJETS[n][1].slice(1).split(' ').map(Number).slice(-2), nb = i => i + 1;
const pts = P.slice(0, 12).map((x, i) => { let [a, b] = fin(x[1]); if (i === 1) { a -= 4; } if (i === 11) { a += 14; b += 12; } if (i === 2) { a -= 2; b -= 4; } return `<g transform="translate(${a} ${b})"><circle r="9.5" fill="#c4281a" stroke="#fff" stroke-width="2"/><text y="4.2" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${nb(i)}</text></g>`; }).join('');
const plan = `<svg viewBox="-150 -140 450 265" role="img" aria-label="Plan de la Ville-Close avec les douze arrêts numérotés"><path d="M-300-300h900v700h-900z" fill="#dfd6c0"/><path d="${FOND.eau}" fill="#7fa9bd"/><path d="${FOND.rues}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="${FOND.bati}" fill="#a89d86"/><path d="${FOND.remparts}" fill="none" stroke="#5e5646" stroke-width="3.5"/>${pts}</svg>`;
let c = 0; const coche = t => `<li><label><input type="checkbox" data-c="${c++}"><span>${t}</span></label></li>`;
fs.writeFileSync(process.argv[2], `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Repérage Concarneau : feuille de route</title>
<meta name="claude:search" content="Feuille de route pour vérifier à pied un parcours dans la Ville-Close de Concarneau. Un plan numéroté, puis 13 étapes avec une petite carte, les directions, les points à vérifier et les photos à refaire, en cases à cocher.">
<style>
:root{--fond:#f6f2e8;--encre:#1d2529;--doux:#5b666b;--trait:#d5ccb8;--rouge:#b3261e;--carte:#fffdf7}
@media(prefers-color-scheme:dark){:root{--fond:#0f161a;--encre:#f1ece0;--doux:#a9b3b7;--trait:#344047;--rouge:#ff8a78;--carte:#182126}}
*{box-sizing:border-box}body{margin:0;background:var(--fond);color:var(--encre);font:18px/1.5 system-ui,sans-serif}main{max-width:680px;margin:auto;padding:28px 18px 60px;display:grid;gap:36px}
h1{font-size:32px;line-height:1.1;margin:0 0 8px}h2{font-size:24px;line-height:1.2;margin:0}h3{font-size:16px;margin:18px 0 6px;color:var(--doux)}p{margin:0}
section{border-top:2px solid var(--trait);padding-top:20px}section header{display:flex;gap:12px;align-items:center;margin-bottom:14px}section header b{flex:none;width:38px;height:38px;border-radius:50%;background:#c4281a;color:#fff;display:grid;place-items:center;font-size:18px}
svg{display:block;width:100%;height:auto;border-radius:8px}.carte{margin:0}.carte figcaption{font-size:16px;margin-top:6px}.carte small,.note{display:block;color:var(--doux);font-size:14px}
ol{margin:14px 0 0;padding-left:24px;font-size:19px}ol li{margin:4px 0;font-weight:600}ul{list-style:none;margin:0;padding:0}label{display:grid;grid-template-columns:26px 1fr;gap:12px;padding:9px 0;min-height:44px;align-items:start}input{width:24px;height:24px;margin:2px 0 0;accent-color:#c4281a}input:checked+span{color:var(--doux);text-decoration:line-through}
</style></head><body><main>
<div><h1>Repérage de la Ville-Close</h1><p>13 étapes, ${(total / 1000).toFixed(1).replace('.', ',')} km de marche. Compte environ 2 heures avec les photos.</p></div>
<div>${plan}<p class="note" style="margin-top:6px">Le nord est en haut. © OpenStreetMap. Distances calculées sur la carte, à vérifier en marchant.</p></div>
<div><h2>Avant de partir</h2><ul>${['Téléphone à 100 %, et une batterie externe', 'Partir de jour, tôt : moins de monde sur les photos', 'Regarder l’heure de la marée basse, pour la cale', 'Ouvrir le jeu et cette page chez toi, avec du réseau', 'Essuyer l’objectif', 'Noter l’heure de départ'].map(coche).join('')}</ul></div>
${P.map(([nom, t, dir, ver, ph], i) => `<section><header><b>${nb(i)}</b><h2>${nom}</h2></header>${carte(t)}<ol>${dir.map(x => `<li>${x}</li>`).join('')}</ol><h3>À vérifier</h3><ul>${ver.map(coche).join('')}</ul>${ph.length ? `<h3>Photos à refaire</h3><ul>${ph.map(coche).join('')}</ul>` : ''}</section>`).join('')}
</main><script>
const K='reperage-concarneau';let e={};try{e=JSON.parse(localStorage[K]||'{}')}catch(x){}
document.querySelectorAll('input').forEach(i=>{i.checked=!!e[i.dataset.c];i.onchange=()=>{e[i.dataset.c]=i.checked;try{localStorage[K]=JSON.stringify(e)}catch(x){}}});
</script></body></html>`);
console.log(P.length + ' étapes, ' + total + ' m');
