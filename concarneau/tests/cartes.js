// Cartes de suspects : dos avant la rencontre, face ensuite, lanterne éteinte quand on écarte. node tests/cartes.js [captures]
const { chromium } = require('playwright');
const path = require('path'), assert = require('assert'), cap = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), err = [];
  for (const m of [1, 0]) for (const [w, h] of [[360, 740], [320, 568]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce', deviceScaleFactor: 2 }); p.on('pageerror', e => err.push(e.message));
    const act = a => p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
    const n = s => p.locator(s).count(), photo = x => cap && w === 360 && p.screenshot({ path: path.join(cap, `c${m}${x}.png`), fullPage: true });
    const tient = async x => assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.cs b,.cs small')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent)), [], `texte coupé : ${x} ${w}`);
    await p.goto('file://' + path.join(__dirname, '../www/index.html')); await p.waitForSelector('.acc'); await act('debut:' + m);
    await act('go:carnet'); assert.equal(await n('.dos'), 6); assert.match(await p.locator('#app').innerText(), /encore rencontré personne/);
    await act('paye'); await act('lieu:0'); await act('sol'); await act('et'); assert.equal(await n('.grande'), 1); await photo('rencontre'); await tient('rencontre');
    if (!m) { await act('et'); assert.match(await p.locator('#app').innerText(), /Il reste 5 suspects/); assert.equal(await n('.nuit'), 1); await photo('ecarte'); }
    for (let i = 1; i < 9; i++) { await act('lieu:' + i); await act('sol'); }
    await act('go:carnet'); assert.equal(await n('.dos'), 1); assert.equal(await n('.nuit'), m ? 0 : 2);
    if (m) { await p.locator('[data-a="ec:capitaine"]').click(); assert.equal(await n('.nuit'), 1); await p.locator('[data-a="ec:capitaine"]').click(); assert.equal(await n('.nuit'), 0); await p.locator('[data-a="ec:portier"]').click(); await p.locator('[data-a="ec:capitaine"]').click(); }
    await photo('carnet'); await tient('carnet');
    // Tout voir : se coche dans le carnet comme sur place
    const vus = async () => +(await p.locator('details:has(.voir) summary').textContent()).match(/\d+/)[0], v0 = await vus();
    await p.locator('details:has(.voir) summary').click(); await p.locator('.voir button').first().click(); assert.equal(await vus(), v0 + 1); assert.ok(await p.locator('details:has(.voir)').evaluate(d => d.open)); await photo('voir');
    await act('lieu:6'); for (let k = 0; k < 8 && !await n('.voir'); k++) await act('et'); assert.match(await p.locator('.voir').innerText(), /façade de l'église/i); await p.locator('.voir button').click(); assert.equal(await n('.voir [aria-pressed=true]'), 1); await photo('voir6'); await act('go:carnet'); assert.equal(await vus(), v0 + 2); await act('go:carte'); assert.equal(await n('.dos'), 1); await photo('carte'); await tient('carte');
    await act('lieu:9'); await act('sol');
    if (!m) { for (let k = 0; k < 8 && !await n('.cartes'); k++) await act('et'); await photo('ecartes'); assert.equal(await n('.nuit'), 3); assert.match(await p.locator('#app').innerText(), /ne reste qu'un suspect/); }
    await act('go:accuse'); assert.equal(await n('.csb'), 6); await photo('accuse'); await tient('accuse'); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'déborde');
    await p.locator('[data-a="sus:marchand"]').click(); assert.match(await p.locator('#app').innerText(), /Choisis trois preuves/); await p.close();
  }
  assert.deepEqual(err, []); console.log('  ok  cartes de suspects : dos, rencontre, lanterne éteinte, accusation'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
