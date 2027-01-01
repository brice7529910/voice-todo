// icone/icone.svg -> toutes les tailles de l'icône Android, et icone-512.png pour le Play Store.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), RES = path.join(R, 'android/app/src/main/res'), FOND = '#1b3ecb';
const dessin = fs.readFileSync(path.join(R, 'icone/icone.svg'), 'utf8').replace(/<svg[^>]*>|<\/svg>/g, '');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const rend = async (fichier, t, vue, fond, rayon = 0) => {
    await p.setViewportSize({ width: t, height: t });
    await p.setContent(`<style>*{margin:0}svg{display:block;border-radius:${rayon}}</style><svg width="${t}" height="${t}" viewBox="${vue}">${fond ? `<rect width="108" height="108" fill="${FOND}"/>` : ''}${dessin}</svg>`);
    await p.screenshot({ path: fichier, omitBackground: true });
  };
  for (const [d, k] of [['mdpi', 1], ['hdpi', 1.5], ['xhdpi', 2], ['xxhdpi', 3], ['xxxhdpi', 4]]) {
    const f = n => path.join(RES, 'mipmap-' + d, n + '.png');
    await rend(f('ic_launcher_foreground'), 108 * k, '0 0 108 108', false);
    await rend(f('ic_launcher'), 48 * k, '18 18 72 72', true, '22%');
    await rend(f('ic_launcher_round'), 48 * k, '18 18 72 72', true, '50%');
  }
  await rend(path.join(R, 'icone/icone-512.png'), 512, '14 14 80 80', true);
  await b.close(); console.log('icônes prêtes');
})();
