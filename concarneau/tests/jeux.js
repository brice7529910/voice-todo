// Les jeux de l'enquête, joués pour de vrai : clefs au bras du chef, garde de nuit, rue à la lanterne, meurtrière, indice gratuit.
const { chromium } = require('playwright');
const path = require('path'), assert = require('assert'), cap = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' }), err = [];
  p.setDefaultTimeout(8000); p.on('pageerror', e => err.push(e.message));
  const act = a => p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
  const S = () => p.evaluate(() => JSON.parse(localStorage.getItem('porte1576-v1'))), photo = n => cap && p.screenshot({ path: path.join(cap, n + '.png') });
  const tient = () => p.evaluate(() => { const e = document.querySelector('.jeu'); return e.scrollHeight <= e.clientHeight; });
  await p.goto('file://' + path.join(__dirname, '../www/index.html')); await p.waitForSelector('.acc');
  await act('debut:1'); await act('paye'); for (let i = 0; i < 3; i++) { await act('lieu:' + i); await act('sol'); }
  // La rue : on voit les cinq maisons, la réponse compte
  await act('lieu:3'); await act('arrive'); await act('enigme'); await p.locator('[data-a="rue"]').click(); await photo('rue-a');
  await p.touchscreen.tap(330, 420); const x = () => p.evaluate(() => document.querySelector('.rue svg').getBoundingClientRect());
  const a = await x(); assert.ok(Math.abs(a.right - 360) < 2, 'bout de la rue : ' + a.right); await p.touchscreen.tap(20, 420); assert.ok(Math.abs((await x()).left) < 2);
  await p.touchscreen.tap(250, 450); await photo('rue-b'); await act('zx'); await act('ch:3'); await act('ok'); assert.ok((await S()).ok[3]);
  console.log('  ok  rue à la lanterne');
  await act('lieu:4'); await act('sol');
  // La garde : erreur, puis victoire
  await act('lieu:5'); await act('arrive'); await act('enigme'); await photo('garde-0'); await p.locator('[data-a="jeu:garde"]').click();
  await p.evaluate(() => { window.__f = []; new MutationObserver(l => l.forEach(m => { if (m.target.classList.contains('on') && !/\bon\b/.test(m.oldValue || '')) __f.push(+m.target.dataset.f); })).observe(document.querySelector('.feu'), { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true }); });
  await p.locator('[data-a="gx"]').click();
  for (let n = 3; n <= 5; n++) {
    await p.waitForFunction(() => /À toi/.test(document.getElementById('ji').textContent)); const q = await p.evaluate(() => __f.splice(0)); assert.equal(q.length, n);
    if (n === 3) { await p.locator(`[data-f="${(q[0] + 1) % 4}"]`).click(); await p.waitForFunction(() => /Regarde/.test(document.getElementById('ji').textContent)); await p.evaluate(() => { __f.length = 0; }); await p.waitForFunction(() => /À toi/.test(document.getElementById('ji').textContent)); await p.evaluate(() => { __f.length = 0; }); }
    for (const f of q) await p.locator(`[data-f="${f}"]`).click(); await p.evaluate(() => { __f.length = 0; });
  }
  await p.locator('#z [data-a="jf"]').click(); assert.ok((await S()).ok[5]); await photo('garde-1');
  // La meurtrière vient juste après
  while (!await p.locator('.fentes').count()) await act('et'); await photo('fente-a'); await p.locator('[data-a="mr:2"]').click(); assert.match(await p.locator('#app').innerText(), /Eh oui, l'entrée/);
  if (cap) await p.screenshot({ path: path.join(cap, 'fente.png'), fullPage: true });
  console.log('  ok  garde de nuit, puis meurtrière');
  for (let i = 6; i < 8; i++) { await act('lieu:' + i); await act('sol'); }
  // Le chef : tenir pendant qu'il écoute fait perdre le nœud, puis on gagne en lâchant à temps
  await act('lieu:8'); await act('arrive'); await act('enigme'); await photo('bras-0'); await p.locator('[data-a="jeu:bras"]').click(); assert.ok(await tient(), 'le jeu dépasse de l\'écran'); await photo('bras-a');
  const m = await p.locator('.br-m').boundingBox(), etat = e => p.waitForFunction(e => document.querySelector('.br').dataset.e === e, e, { polling: 20 }), large = () => p.evaluate(() => parseFloat(document.querySelector('.br-p i').style.width));
  await p.mouse.move(m.x + 60, m.y + 30); await p.mouse.down(); await etat('oeil'); await p.waitForTimeout(90); assert.ok([0, 34].includes(await large()), "on revient au dernier nœud"); assert.match(await p.locator('.se-t').innerText(), /ouvert un œil/); await photo('bras-b'); await p.mouse.up();
  for (let k = 0; k < 14 && !await p.locator('#z [data-a="jf"]').count(); k++) {
    await etat('ronfle'); await p.mouse.down(); await p.waitForFunction(() => document.querySelector('.br').dataset.e !== 'ronfle' || document.querySelector('#z [data-a="jf"]'), null, { polling: 20 }); await p.mouse.up();
  }
  await photo('bras-c'); await p.locator('#z [data-a="jf"]').click(); assert.ok((await S()).ok[8]); assert.ok(!(await S()).ai[8]);
  console.log('  ok  clefs prises au bras du chef');
  // Indice gratuit : il s'utilise sans perdre de sceau, et « le guetteur le fait » débloque toujours
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('porte1576-v1')); s.bo = 1; s.c = 2; s.gr = {}; localStorage.setItem('porte1576-v1', JSON.stringify(s)); }); await p.reload(); await p.waitForSelector('#app *');
  await act('lieu:9'); await act('arrive'); await act('enigme'); await act('aide'); await p.locator('[data-a="grat"]').click(); assert.equal((await S()).bo, 0); assert.ok(!(await S()).ai[9]); assert.equal(await p.locator('.aide p').count(), 1);
  await act('ch:6'); await act('ok'); await p.locator('[data-a="passe"]').click(); assert.ok((await S()).ok[9]);
  assert.deepEqual(err, []); console.log('  ok  indice gratuit, serrure passée'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
