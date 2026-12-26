// Écrit voix/A-LIRE.md : les textes du guetteur à enregistrer, avec le nom de chaque fichier.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const js = require('esbuild').buildSync({ entryPoints: [path.join(R, 'src/recit.js')], bundle: true, format: 'cjs', write: false }).outputFiles[0].text;
const m = { exports: {} }; new Function('module', 'exports', js)(m, m.exports);
let t = `# Textes du guetteur à enregistrer

Un enregistrement par titre. Donne-lui le nom indiqué, avec l'application Dictaphone de ton téléphone (m4a ou mp3).
Lis comme si tu parlais à quelqu'un, dans une pièce calme, le téléphone à 20 cm. Tu peux changer un mot qui te gêne : dis-le-moi, je corrige le texte.
Un écran utilise ta voix dès que tous ses morceaux sont là. Sinon, c'est la voix du téléphone.

**Commence par le lieu 1 et la marche du lieu 2 : on écoute, puis tu fais le reste.**
`;
m.exports.LIEUX.forEach((l, i) => {
  const n = String(i + 1).padStart(2, '0');
  t += `\n## Lieu ${i + 1}\n`;
  for (const [k, c] of [['w', 'marche'], ['s', 'scene'], ['sx', 'enquete'], ['sp', 'promenade'], ['y', 'question'], ['yp', 'question-promenade']]) if (l[k]) t += `\n### ${n}-${c}\n\n${l[k].join('\n\n')}\n`;
});
fs.writeFileSync(path.join(R, 'voix/A-LIRE.md'), t);
console.log('voix/A-LIRE.md :', (t.match(/^###/gm) || []).length, 'enregistrements,', t.split(/\s+/).length, 'mots');
