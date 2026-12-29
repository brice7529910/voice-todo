// Sans réseau. 1) Page ouverte et chargée, sans service worker (lien d'essai) : on coupe tout et chaque écran garde ses images et ses sons.
// 2) Avec le service worker (vrai site) : on coupe, on ferme, on rouvre, et le jeu repart au même endroit. node tests/v2-reseau.js
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const W = path.join(__dirname, '../www-v2'), T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
(async () => {
  const b = await chromium.launch(), srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[path.extname(f)] || ''); r.setHeader('Cache-Control', 'no-store'); r.end(fs.readFileSync(f)); }).listen(0), url = `http://localhost:${srv.address().port}/`;
  const essai = async () => {
    const c = await b.newContext({ serviceWorkers: 'block', viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' }), p = await c.newPage(), rate = []; await p.goto(url); await p.getByText('Tout est chargé').waitFor({ timeout: 20000 });
    p.on('requestfailed', q => rate.push(q.url())); await c.setOffline(true);
    // On parcourt chaque image du jeu telle que les écrans l'affichent : balise img, et fond de page.
    const casse = await p.evaluate(async () => { const l = (await fetch('data:application/json,[]').then(r => r.json())), m = await import('./lieux.js'), u = new Set(JSON.stringify([m.LIEUX, m.CANDIDATS]).match(/[\w/-]+\.jpg/g).map(x => 'images/' + x.replace(/^images\//, ''))); Object.keys(m.CANDIDATS).forEach(x => u.add(`images/portraits/${x}.jpg`)); u.add('images/portraits/guetteur.jpg');
      for (const x of u) { const d = document.createElement('div'); d.innerHTML = `<img src="${x}">`; document.body.append(d); try { await d.firstChild.decode(); } catch (e) { l.push(x); } d.remove(); } return { l, n: u.size }; });
    assert.ok(casse.n > 25); assert.deepEqual(casse.l, []);
    const clic = t => p.getByRole('button', { name: t, exact: true }).click(); await clic('Retrouve-le'); await p.locator('[data-a="niveau:"]').click(); await clic('Raconte'); for (let i = 0; i < 5; i++) await clic('Continuer'); await clic('Je t’aide'); await clic('J’y suis'); await clic('J’ai trouvé'); await p.locator('[data-a="choix:2"]').click(); assert.ok(await p.locator('.photo img').evaluate(i => i.complete && i.naturalWidth > 0)); await p.waitForTimeout(200);
    assert.deepEqual(rate.filter(x => /\.(jpg|mp3)/.test(x)), []); return casse.n;
  };
  // Les cloches doivent sonner : on compte les sons vraiment lancés après la coupure.
  const cloches = async () => {
    const c = await b.newContext({ serviceWorkers: 'block' }), p = await c.newPage(); await p.addInitScript(() => { window.coups = 0; const d = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { window.coups++; return d.apply(this, a); }; }); await p.goto(url);
    await p.evaluate(async () => { const pas = (await import('./lieux.js')).LIEUX[4].etapes.findIndex(e => e.type === 'cloches'); localStorage.setItem('kertizi-concarneau-v2', JSON.stringify({ ecran: 'jeu', lieu: 4, pas })); }); await p.reload({ waitUntil: 'networkidle' }); await p.getByRole('button', { name: /^Reprendre/ }).click(); await c.setOffline(true);
    await p.getByRole('button', { name: 'Écouter' }).click(); await p.waitForFunction(() => window.coups > 0, null, { timeout: 9000 });
  };
  const site = async () => {
    const c = await b.newContext({ viewport: { width: 360, height: 740 } }), p = await c.newPage(); await p.goto(url); await p.getByText('Tout est chargé').waitFor({ timeout: 20000 }); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller);
    await p.getByRole('button', { name: 'Retrouve-le' }).click(); await p.locator('[data-a="niveau:"]').click(); await p.getByRole('button', { name: 'Raconte' }).click(); await c.setOffline(true); await p.close(); const r = await c.newPage(); await r.goto(url); await r.getByRole('button', { name: 'Retrouve-le' }).click(); await r.locator('[data-a="niveau:"]').click(); await r.getByRole('button', { name: 'Raconte' }).click(); await r.getByText('janvier 1576').waitFor();
    assert.equal(await r.evaluate(async () => (await fetch('sons/cloche.mp3')).status), 200);
  };
  const [n] = await Promise.all([essai(), site(), cloches()]); await b.close(); srv.close(); console.log(`v2 : sans réseau OK (${n} images)`);
})().catch(e => { console.error(e); process.exit(1); });
