// Tous les écrans, sur un petit téléphone : aucune erreur, toutes les images chargées, rien qui déborde en largeur, et le bouton jaune ne cache aucun texte.
// GRAND=1 : la même chose avec le texte agrandi.
// Avec un dossier en argument, garde une capture de chaque écran.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const W = path.join(__dirname, '../www-v2'), T = { js: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json', jpg: 'image/jpeg' }, D = process.argv[2], GRAND = process.env.GRAND ? '1' : '0';
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[f.split('.').pop()] || 'x/x'); r.end(fs.readFileSync(f)); }).listen(0);
  const { LIEUX, OUVERTURE } = await import('file://' + path.join(__dirname, '../v2/lieux.js')), { PETITS, DUO, OUVERTURE_PETITS } = await import('file://' + path.join(__dirname, '../v2/petits.js'));
  const ecrans = (film, l, niveau) => [...film.map((_, pas) => ({ niveau, ecran: 'film', pas })), ...l.flatMap((x, lieu) => x.etapes.map((e, pas) => ({ niveau, ecran: 'jeu', lieu, pas, duo: e.duo })))];
  const L = [{ ecran: 'accueil' }, { ecran: 'niveau' }, ...ecrans(OUVERTURE, LIEUX, ''), ...ecrans(OUVERTURE_PETITS, PETITS, 'petit'), ...ecrans([], DUO, 'duo').filter(x => x.duo)];
  const b = await chromium.launch(), rates = []; let n = 0;
  if (D) fs.mkdirSync(D, { recursive: true });
  await Promise.all([0, 1, 2, 3].map(async () => {
    const c = await b.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, reducedMotion: 'reduce' });
    while (n < L.length) {
      const i = n++, x = L[i], p = await c.newPage(), ou = JSON.stringify(x); p.on('pageerror', e => rates.push(ou + ' ' + e.message));
      await p.addInitScript(g => localStorage.setItem('kertizi-grand', g), GRAND); await p.addInitScript(e => localStorage.setItem('kertizi-concarneau-v2', JSON.stringify(e)), { lieu: 0, pas: 0, trouvailles: [], temps: [], ...x });
      await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForLoadState('load'); if (x.ecran === 'jeu') await p.getByRole('button', { name: /^Reprendre/ }).click(); if (x.ecran === 'niveau') await p.locator('.k').click(); if (x.ecran === 'film') { await p.locator('.k').click(); await p.locator(`[data-a="niveau:${x.niveau}"]`).click(); for (let j = 0; j < x.pas; j++) await p.locator('.k').click(); } await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
      rates.push(...(await p.evaluate(() => {
        const r = [], k = document.querySelector('.corps>.bas>.k'), h = k?.getBoundingClientRect().top;
        for (const i of document.querySelectorAll('#app img')) if (!i.naturalWidth) r.push('image absente : ' + i.src);
        if (document.documentElement.scrollWidth > innerWidth) r.push('déborde en largeur');
        if (k && getComputedStyle(k.parentNode).position === 'sticky') for (const t of document.querySelectorAll('.corps p, .corps h1, .corps h2, .corps span, .corps b')) { const q = t.getBoundingClientRect(); if (!k.parentNode.contains(t) && !t.closest('details') && q.height && q.bottom > h + 1) r.push('caché par le bouton : ' + t.textContent.slice(0, 40)); }
        return r;
      })).map(m => ou + ' ' + m));
      if (D) await p.screenshot({ path: path.join(D, String(i).padStart(3, '0') + '.png') }); 
      // La carte : chaque trajet s'affiche, sans rien casser, et on revient à la photo.
      const v = p.locator('[data-a=plan]'); if (await v.count()) { await v.click(); if (await p.locator('.carte svg').count() !== 1) rates.push(ou + ' pas de carte'); if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) rates.push(ou + ' carte trop large'); }
      await p.close();
    }
  }));
  await b.close(); srv.close(); if (rates.length) { console.error(rates.join('\n')); process.exit(1); } console.log(`v2 : ${L.length} écrans OK${GRAND === '1' ? ', texte agrandi' : ''}`);
})().catch(e => { console.error(e); process.exit(1); });
