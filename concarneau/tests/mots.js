// Défi « lettres mêlées » : grilles toujours jouables, puis partie au doigt.
const { chromium } = require('playwright');
const path = require('path'), assert = require('assert');
(async () => {
  const { grille, chemins, LISTES } = await import('../src/mots.js');
  let pire = 0;
  for (const [k, l] of Object.entries(LISTES)) {
    assert.equal(l.join('').length, 20, k + ' : il faut 20 lettres');
    for (let i = 0; i < 60; i++) {
      const t = performance.now(), g = grille(l); pire = Math.max(pire, performance.now() - t);
      assert.equal(g.filter(Boolean).length, 20); for (const m of l) assert.equal(chemins(g, m), 1);
    }
  }
  assert.ok(pire < 1500, 'grille trop lente : ' + pire); console.log(`  ok  180 grilles, un seul chemin par mot, pire cas ${Math.round(pire)} ms`);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 360, height: 740 }, hasTouch: true }), err = [];
  p.on('pageerror', e => err.push(e.message));
  await p.goto('file://' + path.join(__dirname, '../www/index.html')); await p.waitForSelector('.acc');
  const act = a => p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
  await act('debut:1'); await act('sol'); await act('lieu:1'); await act('sol'); while (await p.locator('[data-a="et"]').count()) await act('et');
  await p.locator('[data-a="jeu:mots1"]').click(); await p.waitForSelector('.mo-g');
  const chemin = mot => p.evaluate(m => {
    const g = [...document.querySelectorAll('.mo-g b')].map(e => e.classList.contains('parti') ? '' : e.textContent);
    const va = (c, i, v) => { if (g[c] !== m[i] || v.includes(c)) return null; const w = [...v, c]; if (i === m.length - 1) return w;
      for (let d = 0; d < 20; d++) if (d !== c && Math.abs(d % 4 - c % 4) < 2 && Math.abs((d / 4 | 0) - (c / 4 | 0)) < 2) { const r = va(d, i + 1, w); if (r) return r; } return null; };
    for (let c = 0; c < 20; c++) { const r = va(c, 0, []); if (r) return r.map(x => { const q = document.querySelectorAll('.mo-g b')[x].getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }); }
  }, mot);
  const tracer = async c => { await p.mouse.move(...c[0]); await p.mouse.down(); for (const x of c.slice(1)) await p.mouse.move(...x, { steps: 6 }); };
  const n = () => p.locator('.mo-l .ok').count();
  const c0 = await chemin('TRENTE'); await tracer(c0.slice(0, 3)); await p.mouse.up(); assert.equal(await n(), 0); assert.equal(await p.locator('.mo-g .on').count(), 0);
  await tracer(await chemin('TRENTE')); if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'mots-a.png') }); await p.mouse.up(); assert.equal(await n(), 1);
  for (const x of await chemin('GARDE')) await p.mouse.click(...x); assert.equal(await n(), 2);
  await p.getByText('Un indice').click(); assert.equal(await p.locator('.mo-g .indice').count(), 1);
  await p.getByText('Un indice').click(); await p.getByText('Un indice').click(); assert.equal(await p.locator('.mo-g .indice').count(), 3);
  assert.equal((await p.locator('[data-m="1"]').innerText()).replace(/\s/g, ''), 'CHE'); assert.match(await p.locator('#ji').innerText(), /diagonale/);
  if (process.argv[2]) { await p.waitForTimeout(350); await p.screenshot({ path: path.join(process.argv[2], 'mots-b.png') }); }
  for (const m of ['CHEF', 'CLEFS']) { await tracer(await chemin(m)); await p.mouse.up(); }
  assert.equal(await n(), 4); assert.match(await p.locator('#ji').innerText(), /prochain indice est gratuit/);
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('porte1576-v1')).jx.mots1), 1);
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('porte1576-v1')).bo), 1);
  const h = await p.evaluate(() => { const e = document.querySelector('.jeu'); return [e.scrollHeight, e.clientHeight]; });
  assert.ok(h[0] <= h[1], 'la grille dépasse de l\'écran');
  if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'mots-c.png') });
  assert.deepEqual(err, []); console.log('  ok  défi joué au doigt : mot faux, glissé, lettre par lettre, indice, victoire', h);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
