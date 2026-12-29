// Affiche A4 de l'accueil camping : docs/affiche/affiche.html -> PDF + PNG.
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const D = path.join(__dirname, '../docs/affiche'), b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(D, 'affiche.html')); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(D, 'affiche-camping.png') });
  await p.pdf({ path: path.join(D, 'affiche-camping.pdf'), preferCSSPageSize: true, printBackground: true });
  await b.close();
})();
