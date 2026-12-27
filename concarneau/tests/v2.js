// Version 2, premier lieu, joué au clic. node tests/v2.js [dossier de captures]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const W = path.join(__dirname, '../www-v2'), cap = process.argv[2];
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.jpg': 'image/jpeg', '.wav': 'audio/wav' };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[path.extname(f)] || ''); r.end(fs.readFileSync(f)); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' }), err = [];
  p.setDefaultTimeout(5000); p.on('pageerror', e => err.push(e.message)); p.on('response', r => r.status() >= 400 && !/favicon/.test(r.url()) && err.push(r.url()));
  await p.clock.install(); await p.goto(`http://localhost:${srv.address().port}/`);
  let n = 0; const vu = async () => { await p.waitForTimeout(80); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'déborde'); if (cap) await p.screenshot({ path: path.join(cap, String(++n).padStart(2, '0') + '.png'), fullPage: true }); };
  const clic = async t => { await vu(); await p.getByRole('button', { name: t, exact: true }).click(); }, texte = () => p.locator('#app').innerText();
  await clic('Retrouve-le'); for (let i = 0; i < 3; i++) await clic('Continuer');
  await clic('Je t’aide'); await clic('J’y suis');
  // Pas d'aide avant une minute, puis une deuxième plus tard.
  assert.ok(await p.locator('[data-a=aide]').isDisabled()); await p.clock.runFor(61000); await clic('Un coup de pouce'); assert.match(await texte(), /presque blanc/); assert.ok(await p.locator('[data-a=aide]').isDisabled());
  await clic('J’ai trouvé'); await p.locator('[data-a="choix:0"]').click(); assert.match(await texte(), /Lève encore la tête/); await vu();
  await p.locator('[data-a=maison]').click(); await vu(); await p.locator('[data-a="choix:2"]').click(); assert.match(await texte(), /EFFACÉ/i);
  await clic('Continuer'); await clic('Ramasser une lettre');
  // La lettre ne montre pas la réponse : aucune initiale mise en avant.
  assert.equal(await p.locator('.papier b, .papier strong, .papier span').count(), 0); await vu();
  const tape = async m => { for (const l of m) await p.locator('.lettres button:not(:disabled)', { hasText: l }).first().click(); };
  await tape('MOTS'); assert.match(await texte(), /Relis la dernière phrase/); await vu(); await tape('RUSE'); assert.match(await texte(), /piège/);
  await p.reload(); assert.match(await texte(), /mot de passe/); await tape('RUSE'); await clic('Continuer');
  const o = p.locator('.ombres button'); assert.equal(await o.count(), 6); await vu(); for (let i = 0; i < 6; i++) await o.nth(i).click(); assert.equal(await p.locator('.ombres [aria-pressed=true]').count(), 6); await p.waitForTimeout(50); await p.clock.runFor(1500); await p.waitForTimeout(900); await clic('Lieu suivant'); await p.getByText('Ce qui est vrai').click(); await vu();
  await p.getByRole('button', { name: 'Recommencer' }).click(); assert.match(await texte(), /Retrouve-le/i);
  assert.deepEqual(err, []); await b.close(); srv.close(); console.log('v2 : premier lieu OK');
})().catch(e => { console.error(e); process.exit(1); });
