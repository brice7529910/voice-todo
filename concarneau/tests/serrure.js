// Défi « crocheter la serrure », joué au doigt : on tourne en suivant la lueur, puis on tient.
const { chromium } = require('playwright');
const path = require('path'), assert = require('assert');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 360, height: 640 } }), err = [];
  p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(() => { window.__v = []; navigator.vibrate = m => { __v.push(m); return true; }; });
  await p.goto('file://' + path.join(__dirname, '../www/index.html')); await p.waitForSelector('.acc');
  const act = a => p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
  await act('debut:1');
  await act('sol'); for (let k = 0; k < 3; k++) await act('et'); assert.match(await p.locator('#app').innerText(), /pointes en pierre/i);
  await act('tri:0'); assert.match(await p.locator('#app').innerText(), /On les appelle des « dames »/);
  await act('paye'); for (let i = 1; i < 9; i++) { await act('lieu:' + i); await act('sol'); }
  await act('lieu:9'); await act('arrive'); await act('enigme'); await act('ch:6'); await act('ok');
  await p.locator('[data-a="jeu:serrure"]').click(); await p.waitForSelector('.se-c');
  const r = await p.locator('.se-c').boundingBox(), cx = r.x + r.width / 2, cy = r.y + r.height / 2, R = r.width * 0.36;
  const h = await p.evaluate(() => { const e = document.querySelector('.jeu'); return [e.scrollHeight, e.clientHeight]; }); assert.ok(h[0] <= h[1], 'dépasse : ' + h);
  let a = 0; const aller = () => p.mouse.move(cx + R * Math.cos(a), cy + R * Math.sin(a));
  const ok = () => p.locator('.se-r .ok').count(), la = () => p.evaluate(() => document.querySelector('.se-c').classList.contains('la'));
  await aller(); await p.mouse.down();
  for (let n = 1; n <= 3; n++) {
    let k = 0; while (!(await la())) { assert.ok(++k < 200, 'introuvable'); a += 0.07; await aller(); await p.waitForTimeout(55); }
    if (n === 1) { // passer dessus sans tenir ne suffit pas
      a += 1; await aller(); await p.waitForTimeout(120); assert.equal(await ok(), 0); a -= 1; await aller(); await p.waitForTimeout(150);
    }
    if (n === 2 && process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'serrure-a.png') });
    await p.waitForTimeout(850); assert.equal(await ok(), n);
  }
  await p.mouse.up();
  if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'serrure-b.png') });
  assert.match(await p.locator('#ji').innerText(), /La porte s.ouvre/); assert.ok(await p.evaluate(() => __v.length) > 6);
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('porte1576-v1')).jx.serrure), 1);
  assert.deepEqual(err, []); console.log('  ok  serrure ouverte au doigt, trois ressorts, vibrations ; texte des dames'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
