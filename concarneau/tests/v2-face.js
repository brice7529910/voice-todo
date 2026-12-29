// Interrogatoires au vrai doigt et en vrai temps : la chaîne du domestique, puis le silence du garde. node tests/v2-face.js [dossier de captures]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
(async () => {
  const W = path.join(__dirname, '../www-v2'), T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };
  const srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[path.extname(f)] || ''); r.end(fs.readFileSync(f)); }).listen(0), b = await chromium.launch(), err = [];
  const joue = async (lieu, q) => {
    const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(); p.setDefaultTimeout(9000); p.on('pageerror', e => err.push(e.message)); await p.goto(`http://localhost:${srv.address().port}/`);
    await p.evaluate(async lieu => { const pas = (await import('./lieux.js')).LIEUX[lieu].etapes.findIndex(e => e.type === 'face'); localStorage.setItem('kertizi-concarneau-v2', JSON.stringify({ ecran: 'jeu', lieu, pas })); }, lieu); await p.reload(); await p.getByRole('button', { name: /^Reprendre/ }).click();
    for (const t of q) { await p.getByRole('button', { name: t, exact: true }).tap(); await p.waitForTimeout(60); } await p.waitForTimeout(700); return p;
  }, photo = (p, n) => process.argv[2] && p.screenshot({ path: path.join(process.argv[2], n + '.png') });
  const chaine = async () => {
    const p = await joue(7, ['Et la nuit du 22 ?', 'Il paraît que tu as sauvé la ville ?', 'Les bateaux arrivent quand ?', 'Le vent les repousse.', 'Montre-moi ta récompense.']), r = await p.locator('.itr-lampe').boundingBox();
    await p.touchscreen.tap(r.x + .6 * r.width, r.y + .8 * r.height); await p.getByText('Elle est vieille').waitFor(); await photo(p, 'chaine'); // On glisse : la lumière est 70 px au-dessus du doigt, et c'est elle qui compte.
    const c = await p.context().newCDPSession(p), d = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }), X = r.x + .39 * r.width, Y = r.y + .62 * r.height + 70; await d('touchStart', X + 60, Y - 60); await d('touchMove', X + 30, Y - 20); await d('touchMove', X, Y); await photo(p, 'chaine-doigt'); await d('touchEnd'); await p.getByText('Cette chaîne en or').waitFor();
  };
  const silence = async () => {
    const p = await joue(5, ['Et la nuit du 22 ?', 'Pourquoi étais-tu ici ?', 'Tu étais fatigué ?', 'Après cinq nuits sans dormir ?', 'Qui passait devant toi, la nuit ?', 'Les miettes']), d = await p.locator('.itr-tais').boundingBox(), c = await p.context().newCDPSession(p);
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: d.x + 90, y: d.y + 50 }] }); await p.getByText('avec un panier').waitFor({ timeout: 20000 }); await p.waitForTimeout(300);
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(900); assert.ok(await p.getByText('avec un panier').isVisible(), 'lever le doigt ne doit pas faire sauter l’aveu'); await photo(p, 'silence');
    await p.getByRole('button', { name: 'Continuer' }).tap(); await p.getByText('Et les échelles').waitFor();
  };
  await Promise.all([chaine(), silence()]); assert.deepEqual(err, []); await b.close(); srv.close(); console.log('v2 : interrogatoires au doigt OK');
})().catch(e => { console.error(e); process.exit(1); });
