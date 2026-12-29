// Personne ne reste coincé : chaque jeu peut se passer après 150 secondes, et les cases à cocher donnent la réponse après trois erreurs.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const W = path.join(__dirname, '../www-v2'), T = { js: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json', jpg: 'image/jpeg' };
const JEUX = ['mot', 'coche', 'pile', 'lanterne', 'voisins', 'garde', 'lettres', 'noeuds', 'loupe', 'bateau', 'cloches', 'serrure', 'face', 'tri'];
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[f.split('.').pop()] || 'x/x'); r.end(fs.readFileSync(f)); }).listen(0);
  const { LIEUX } = await import('file://' + path.join(__dirname, '../v2/lieux.js')), b = await chromium.launch();
  const L = LIEUX.flatMap((l, lieu) => l.etapes.map((e, pas) => ({ lieu, pas, type: e.type }))).filter(x => JEUX.includes(x.type)); let n = 0;
  const ouvre = async x => {
    const c = await b.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(8000); p.err = []; p.on('pageerror', e => p.err.push(e.message));
    await p.clock.install(); await p.addInitScript(e => { if (!localStorage.length) localStorage.setItem('kertizi-concarneau-v2', JSON.stringify(e)); }, { ecran: 'jeu', trouvailles: [], temps: [], lieu: x.lieu, pas: x.pas });
    await p.goto(`http://localhost:${srv.address().port}/`); await p.getByRole('button', { name: /^Reprendre/ }).click(); return p;
  };
  const passe = async () => { while (n < L.length) {
    const x = L[n++], p = await ouvre(x), s = p.locator('[data-a=saute]'); await p.clock.runFor(5000); assert.equal(await s.count(), 0, x.type);
    await p.clock.fastForward(150000); await p.clock.runFor(2500); assert.equal(await s.count(), 1, 'pas de sortie : ' + JSON.stringify(x)); await s.click();
    assert.equal(await p.evaluate(() => JSON.parse(localStorage['kertizi-concarneau-v2']).pas), x.pas + 1); await p.clock.runFor(2500); assert.deepEqual(p.err, []); await p.context().close();
  } };
  const donne = async (type, a, v) => { for (const x of L.filter(x => x.type === type)) {
    const p = await ouvre(x), va = p.locator(`[data-a=${v}]`), r = p.getByRole('button', { name: 'Montre-moi la réponse' });
    await p.locator(`[data-a^="${a}:"]`).last().click(); for (let i = 0; i < 3; i++) { assert.equal(await r.count(), 0); await va.click(); }
    await r.click(); await va.click(); if (type === 'coche') assert.equal(await p.evaluate(() => JSON.parse(localStorage['kertizi-concarneau-v2']).pas), x.pas + 1); else assert.match(await p.locator('#app').innerText(), /tous les trois/); assert.deepEqual(p.err, []); await p.context().close();
  } };
  await Promise.all([passe(), passe(), passe(), donne('coche', 'coche', 'valide'), donne('tri', 'pointe', 'verifie')]);
  console.log(`v2 : ${L.length} jeux, toujours une sortie`); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
