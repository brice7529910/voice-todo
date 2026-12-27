// jeu/index.html (export du chat, jamais modifié) -> www/ (généré).
// Le script du jeu est sorti dans jeu.js : src/natif.js le lance après avoir restauré la sauvegarde.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), W = path.join(R, 'www');
const html = fs.readFileSync(path.join(R, 'jeu/index.html'), 'utf8');

const a = html.indexOf('<script>'), b = html.lastIndexOf('</script>');
if (a < 0 || b < a || html.indexOf('<script', a + 1) !== -1)
  throw new Error('jeu/index.html : un seul bloc <script> attendu. Adapter scripts/build.js.');
let jeu = html.slice(a + 8, b);
const ratees = [];
for (const [avant, apres] of require('../src/textes.js')) {
  if (jeu.includes(avant)) jeu = jeu.split(avant).join(apres);
  else if (!jeu.includes(apres)) ratees.push(avant);
}
if (ratees.length) {
  console.warn(`\n/!\\ ${ratees.length} texte(s) du jeu ont changé, correction non appliquée. À revoir dans src/textes.js :`);
  ratees.forEach(t => console.warn('  - ' + t.slice(0, 110)));
  if (process.env.CI) process.exitCode = 1;
}
require('esbuild').transformSync(jeu); // arrête ici si une correction casse le script

if (!jeu.includes('const KEY="porte1576-v1"'))
  throw new Error('Clé de sauvegarde changée dans le jeu : la reporter dans src/natif.js et ici.');

fs.rmSync(W, { recursive: true, force: true });
fs.mkdirSync(W, { recursive: true });
fs.writeFileSync(path.join(W, 'jeu.js'), jeu);
fs.writeFileSync(path.join(W, 'index.html'), html.slice(0, a).replace('</head>', '<link rel="stylesheet" href="effets.css"></head>') + '<script src="natif.js"></script>' + html.slice(b + 9));
fs.copyFileSync(path.join(R, 'src/effets.css'), path.join(W, 'effets.css'));
// Sons : un fichier par nom, voir sons/LISEZMOI.md.
fs.mkdirSync(path.join(W, 'sons'));
const NOMS = ['mer', 'vent', 'porte', 'clef', 'erreur', 'mensonge', 'pas', 'fuite'], liste = {};
for (const f of fs.readdirSync(path.join(R, 'sons'))) {
  const m = f.match(/^(.+)\.(wav|mp3|ogg|m4a)$/i);
  if (!m) continue;
  const nom = m[1].toLowerCase();
  if (!NOMS.includes(nom)) { console.warn(`sons/${f} ignoré : nom inconnu (attendu : ${NOMS.join(', ')})`); continue; }
  if (liste[nom]) throw new Error(`Deux fichiers pour le son « ${nom} » : ${liste[nom]} et ${f}`);
  liste[nom] = f; fs.copyFileSync(path.join(R, 'sons', f), path.join(W, 'sons', f));
}
fs.writeFileSync(path.join(W, 'sons/liste.json'), JSON.stringify(liste));
// Photos (photos/01-entree-large.jpg…) et voix enregistrée (voix/01-scene.m4a…) : ce qui est là est livré.
for (const [d, ok] of [['photos', /^(00-accueil|ambiance-[a-z0-9]+|\d\d-[a-z0-9-]+-(large|detail))\.jpg$/], ['voix', /^\d\d-(marche|scene|enquete|promenade|question|question-promenade)\.(m4a|mp3|ogg|wav)$/]]) {
  const src = path.join(R, d), l = [];
  fs.mkdirSync(path.join(W, d));
  for (const f of fs.existsSync(src) ? fs.readdirSync(src) : []) {
    if (/\.md$/.test(f)) continue;
    if (!ok.test(f)) { console.warn(`${d}/${f} ignoré : nom inconnu`); continue; }
    l.push(f); fs.copyFileSync(path.join(src, f), path.join(W, d, f));
  }
  fs.writeFileSync(path.join(W, d, 'liste.json'), JSON.stringify(l));
  console.log(`${d} : ${l.length}`);
}
console.log('sons manquants :', NOMS.filter(n => !liste[n]).join(', ') || 'aucun');
require('esbuild').buildSync({
  entryPoints: [path.join(R, 'src/natif.js')], outfile: path.join(W, 'natif.js'),
  bundle: true, minify: true, format: 'iife', target: 'chrome107',
});
console.log('www/ prêt');
