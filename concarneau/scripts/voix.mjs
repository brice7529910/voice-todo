// Le texte du guetteur à enregistrer, tiré du jeu : node scripts/voix.mjs > docs/voix.md
import fs from 'fs';
const m = await import('data:text/javascript;base64,' + fs.readFileSync(new URL('../v2/lieux.js', import.meta.url)).toString('base64'));
let mots = 0; const l = [], dit = (n, t) => { const x = [].concat(t).join(' '); mots += x.split(/\s+/).length; l.push(`**${n}** — ${x}\n`); };
l.push('## Ouverture\n'); m.OUVERTURE.forEach((e, i) => dit(`00-${i + 1}`, (e.titre ? [e.titre] : []).concat(e.t)));
m.LIEUX.forEach((x, i) => { l.push(`## ${i + 1}. ${x.nom}\n`); let n = 0; for (const e of x.etapes) { const t = e.type === 'raconte' ? e.texte : e.guetteur; if (t) dit(`${String(i + 1).padStart(2, '0')}-${++n}`, t); } });
console.log(`# La voix du guetteur\n\n${l.filter(x => x.startsWith('**')).length} phrases à lire, ${mots} mots, environ ${Math.round(mots / 130)} minutes de voix.\n\n- Un enregistrement par lieu suffit : dis le numéro, puis le texte. Je découperai.\n- Pièce calme, fenêtres fermées, téléphone à une main de la bouche.\n- Parle lentement, comme à un enfant, le soir. Laisse deux secondes entre deux numéros.\n- Tu bafouilles ? Redis le numéro et recommence, sans arrêter l'enregistrement.\n\n${l.join('\n')}`);
