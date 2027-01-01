// Version 2 : v2/ (contenu et moteur) + polices et sons partagés -> www-v2/ (généré).
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), W = path.join(R, 'www-v2');
fs.rmSync(W, { recursive: true, force: true });
fs.cpSync(path.join(R, 'v2'), W, { recursive: true });
for (const d of ['portraits', 'scenes']) fs.rmSync(path.join(W, 'images', d, 'LISEZMOI.md'));
const polices = fs.readFileSync(path.join(R, 'jeu/index.html'), 'utf8').match(/@font-face\{[^}]+\}/g);
if (!polices) throw new Error('Polices introuvables dans jeu/index.html');
fs.writeFileSync(path.join(W, 'polices.css'), polices.join('\n'));
fs.mkdirSync(path.join(W, 'sons'), { recursive: true });
// Hors réseau : la liste à charger au démarrage, et le cache du téléphone, renommé dès qu'un fichier change.
const liste = d => fs.readdirSync(path.join(W, d), { withFileTypes: true }).flatMap(f => f.isDirectory() ? liste(d + f.name + '/') : d + f.name).sort();
fs.writeFileSync(path.join(W, 'fichiers.json'), JSON.stringify(liste('').filter(f => /\.(jpg|mp3)$/.test(f))));
const tous = liste('').filter(f => f !== 'sw.js'), h = require('crypto').createHash('sha1'); tous.forEach(f => h.update(f).update(fs.readFileSync(path.join(W, f))));
const version = h.digest('hex').slice(0, 10), moteur = path.join(W, 'jeu.js'); fs.writeFileSync(moteur, fs.readFileSync(moteur, 'utf8').replace("VERSION = 'essai'", `VERSION = '${version}'`));
const sw = path.join(W, 'sw.js'); fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace("-VERSION'", '-' + version + "'").replace('FICHIERS = []', 'FICHIERS = ' + JSON.stringify(['./', ...tous])));
console.log('www-v2/ prêt');
