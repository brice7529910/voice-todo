// Version 2, dixième lieu et fin, joué au clic à partir d'une sauvegarde. node tests/v2-fin.js [dossier de captures]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const W = path.join(__dirname, '../www-v2'), cap = process.argv[2];
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[path.extname(f)] || ''); r.end(fs.readFileSync(f)); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' }), err = [];
  p.setDefaultTimeout(5000); p.on('pageerror', e => err.push(e.message)); p.on('response', r => r.status() >= 400 && !/favicon/.test(r.url()) && err.push(r.url()));
  await p.clock.install(); await p.addInitScript(() => { if (!localStorage.length) localStorage.setItem('kertizi-concarneau-v2', JSON.stringify({ ecran: 'jeu', lieu: 9, pas: 0 })); }); await p.goto(`http://localhost:${srv.address().port}/`); await p.getByRole('button', { name: /^Reprendre/ }).click();
  let n = 0; const vu = async () => { await p.waitForTimeout(80); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'déborde'); assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#app button, summary')].map(b => [b.textContent.slice(0, 20) || b.getAttribute('aria-label'), b.getBoundingClientRect()]).filter(([, r]) => r.width && (r.height < 36 || r.width < 36)).map(([t, r]) => `${t} ${Math.round(r.width)}x${Math.round(r.height)}`)), [], 'bouton trop petit'); if (cap) await p.screenshot({ path: path.join(cap, 'fin-' + String(++n).padStart(2, '0') + '.png'), fullPage: true }); };
  const clic = async t => { await vu(); await p.getByRole('button', { name: t, exact: true }).click(); }, texte = () => p.locator('#app').innerText(), a = s => p.locator(`[data-a="${s}"]`);
  await clic('J’y suis'); await clic('J’ai une idée'); await a('choix:0').click(); assert.match(await texte(), /très étroit/); await vu(); await a('choix:2').click(); assert.match(await texte(), /pont-levis/); await clic('Continuer'); await clic('Prendre les clefs'); await vu();
  // La serrure : le soldat rattrape celui qui traîne, puis les trois ressorts cèdent.
  const ouvre = async () => { for (let i = 0; i < 100; i++) { if (/Ne bouge plus/.test(await texte())) { for (let j = 0; j < 16; j++) await p.clock.runFor(50); return; } await p.keyboard.press('ArrowRight'); await p.clock.runFor(50); } throw new Error('position introuvable'); };
  await p.locator('.cadran').focus(); const ok = () => p.locator('#serrure .ok').count();
  await ouvre(); assert.equal(await ok(), 1); assert.match(await texte(), /Encore deux/); await p.locator('.cadran').blur(); await vu();
  await p.clock.runFor(46000); assert.match(await texte(), /rattrapé/); assert.equal(await ok(), 0); await vu();
  await p.locator('.cadran').focus(); await ouvre(); await ouvre(); assert.equal(await ok(), 2); await ouvre(); assert.match(await texte(), /première clef/); await clic('Continuer');
  // Le tableau : trois questions, une à la fois, corrigées. Le rappel des indices est là tout de suite, et s'ouvre après une erreur.
  const coche = async l => { for (const c of l) await a('pointe:' + c).click(); await vu(); await clic('Vérifier'); };
  assert.ok(await p.getByRole('button', { name: 'Vérifier' }).isDisabled()); await clic('Rappelle-moi les indices'); assert.match(await texte(), /portait du pain/); await coche(['servante', 'marchand', 'soldat']); assert.match(await texte(), /tous les trois/);
  await coche(['servante', 'soldat']); assert.match(await texte(), /Pas tout à fait/); assert.match(await texte(), /chez Le Bris/); await coche(['soldat', 'marchand']); assert.match(await texte(), /vivait ailleurs/);
  await coche(['marchand']); assert.match(await texte(), /Une seule personne/); assert.equal(await p.locator('.tamis [aria-pressed=true]').count(), 6); await clic('J’ai un nom');
  for (const [c, r] of [['servante', /de l’autre côté/], ['soldat', /pour l’arrêter/]]) { await a('vise:' + c).click(); await p.getByRole('button', { name: 'C’est mon héros' }).click(); assert.match(await texte(), r); await vu(); }
  await a('vise:marchand').click(); await clic('C’est mon héros'); assert.match(await texte(), /C’était moi/); await clic('Continuer');
  for (let i = 0; i < 6; i++) await clic('Continuer');
  assert.match(await texte(), /Dis-lui merci/i); await clic('C’est fait');
  await p.locator('#equipe').fill('Les <b>Crabes</b> malins'); assert.equal(await p.locator('#nom').innerText(), 'Les <b>Crabes</b> malins'); await p.reload(); await p.getByRole('button', { name: /^Reprendre/ }).click(); assert.equal(await p.locator('#nom').innerText(), 'Les <b>Crabes</b> malins'); await vu();
  assert.match(await texte(), /trouvailles? sur 5/); await p.getByText('Notre temps, lieu par lieu').click(); assert.match(await texte(), /Retour à la porte\s: \d+ min/); await p.getByText('Ce qui est vrai').click(); await vu(); await p.getByRole('button', { name: 'Recommencer' }).click(); assert.match(await texte(), /Retrouve-le/i);
  assert.deepEqual(err, []); await b.close(); srv.close(); console.log('v2 : la fin OK');
})().catch(e => { console.error(e); process.exit(1); });
