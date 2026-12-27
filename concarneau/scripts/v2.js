// Version 2 : v2/ (contenu et moteur) + polices et sons partagés -> www-v2/ (généré).
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), W = path.join(R, 'www-v2');
fs.rmSync(W, { recursive: true, force: true });
fs.cpSync(path.join(R, 'v2'), W, { recursive: true });
fs.rmSync(path.join(W, 'images/portraits/LISEZMOI.md'));
const polices = fs.readFileSync(path.join(R, 'jeu/index.html'), 'utf8').match(/@font-face\{[^}]+\}/g);
if (!polices) throw new Error('Polices introuvables dans jeu/index.html');
fs.writeFileSync(path.join(W, 'polices.css'), polices.join('\n'));
fs.mkdirSync(path.join(W, 'sons'), { recursive: true });
for (const s of ['fuite', 'porte', 'vent', 'clef', 'erreur']) fs.copyFileSync(path.join(R, 'sons', s + '.wav'), path.join(W, 'sons', s + '.wav'));
console.log('www-v2/ prêt');
