// Joue la partie entière, dans les deux modes, avec les bonnes réponses.
// node tests/partie.js [dossier de captures]
const { chromium } = require('playwright');
const path = require('path'), assert = require('assert');
const W = path.join(__dirname, '../www/index.html'), KEY = 'porte1576-v1', cap = process.argv[2];
// nombre = compteur, 'c:x' = choix, 'r:1234' = roues, sinon mot écrit
const REP = {
  1: ['ruse', 'r:2056', 'c:1', 'c:3', 'tocsin', 3, 5, 'cases', 'bras', 'c:6', 'r:1787', 17, 'r:1885', null, 'r:1859', 'chapelle', 'ciment'],
  0: [5, 'c:1', 'c:1', 'r:1868', 4, 'c:0', 3, 'c:1', 'c:0', 'c:6', 'r:1787', 'c:1', 'r:1885', null, 'r:1859', 'c:2', 'c:1'],
};
(async () => {
  const b = await chromium.launch();
  await Promise.all([1, 0].map(async m => {
    const p = await b.newPage({ viewport: { width: 412, height: 900 }, reducedMotion: 'reduce' }), err = [];
    p.on('pageerror', e => err.push(e.message));
    const act = a => p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
    const S = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
    const photo = async n => { if (cap && m) { await p.waitForTimeout(60); await p.screenshot({ path: path.join(cap, `j${n}.png`), fullPage: true }); } };
    await p.goto('file://' + W); await p.waitForSelector('.acc');
    await act('go:mission'); await photo('m'); for (let k = 1; k < 5; k++) { await act('sl:' + k); await photo('m' + k); } await act('debut:' + m); await act('paye');
    for (let i = 0; i < 17; i++) {
      if (i === 10) {
        await act('go:accuse'); await act('sus:marchand');
        for (const j of [3, 5, 8].map((x, k) => m ? x : [1, 3, 5][k])) await act('pr:' + j);
        await photo('preuves'); await act('juge'); assert.equal((await S()).fin, 'gagne', 'accusation'); await photo('fin'); await act('av2:d');
      }
      await act('lieu:' + i); const r = REP[m][i];
      if (i) { assert.match(await p.locator('#app').innerText(), /En marche vers/); await photo(i + 'm'); await act('arrive'); } await photo(i + 's'); if (r !== null) { await act('enigme'); await photo(i); }
      if (r === null) await act('rien');
      else {
        if (typeof r === 'number') await act('nb:' + r);
        else if (r.startsWith('c:')) await act('ch:' + r.slice(2));
        else if (r.startsWith('r:')) { for (let w = 0; w < 4; w++) await p.evaluate(([w, d]) => { document.querySelector(`[data-w="${w}"]`).scrollTop = 64 * d; }, [w, +r[2 + w]]); await p.waitForTimeout(120); }
        else if (r === 'cases') for (const c of [29, 16, 24, 4, 19, 41, 38]) await act('cel:' + c); // N T A I L L E
        else await p.fill('#code', r);
        await act('ok');
      }
      assert.ok((await S()).ok[i], `mode ${m}, lieu ${i + 1} : réponse refusée`);
      assert.ok(!(await S()).er[i], `mode ${m}, lieu ${i + 1} : compté comme erreur`);
      for (let k = 0; r !== null && await p.locator('[data-a="et"]').count(); k++) { await photo(i + 'g' + k); await act('et'); assert.ok(k < 5); }
      if (r !== null) { await photo(i + 'gz'); assert.equal(await p.locator('[data-a="suite"]').count(), 1);
        // Repartir mène à pied au lieu suivant, et on ne voit que les gens déjà croisés.
        await act('go:carte'); if (i < 9) assert.equal(await p.locator('.sus h3').count(), [0, 2, 3, 4, 7].filter(x => x <= i).length); if (i === 3) await photo('carte');
        await act('suite'); if (i !== 9 && i !== 16) assert.match(await p.locator('#app').innerText(), /En marche vers/); }
    }
    for (const i of [15, 11, 10, 14, 12, 16]) await act('ord:' + i);
    assert.equal((await S()).onze, 1); assert.deepEqual(err, []);
    console.log(`  ok  partie complète, mode ${m ? 'Enquête' : 'Promenade'} : 17 lieux, coupable, onzième clef`);
  }));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
