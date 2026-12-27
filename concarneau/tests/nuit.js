// Le grand dessin de la nuit : s'éclaire lieu après lieu, ne dit jamais le nom avant la fin, puis le chemin se refait.
// Usage : node tests/nuit.js [dossier de captures]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const www = 'file://' + fileURLToPath(new URL('../www/index.html', import.meta.url)), cap = process.argv[2];
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 390, height: 844 } }), err = [];
p.on('pageerror', e => err.push(e.message)); p.setDefaultTimeout(8000);
const act = a => p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
const photo = n => cap && p.waitForTimeout(700).then(() => p.screenshot({ path: `${cap}/n-${n}.png` }));
const n = s => p.locator(s).count(), dit = () => p.locator('.nu [role=status]').innerText();
const ouvre = async () => { await act('go:carte'); await p.locator('[data-a=nuit]').click(); }, ferme = () => p.locator('.nu [data-a=zx]').click();
const touche = k => p.locator(`.nu [data-q=${k}]`).evaluate(e => e.dispatchEvent(new MouseEvent('click', { bubbles: true })));
try {
  await p.goto(www); await p.waitForSelector('.acc'); await act('debut:1'); await act('paye');
  await ouvre(); assert.equal(await n('.nu .q'), 0, 'tout est noir au début'); assert.match(await dit(), /tout noir/); await photo('0'); await ferme();
  let avant = 0;
  for (let i = 0; i < 10; i++) {
    await act('lieu:' + i); await act('sol'); await ouvre();
    const q = await n('.nu .q'); assert.ok(q > avant, 'le lieu ' + (i + 1) + ' éclaire quelque chose'); avant = q;
    assert.doesNotMatch(await p.locator('.nu').innerHTML(), /Le Bris/, 'pas de nom avant la fin');
    if (i === 4) { await photo('5'); assert.match(await p.locator('.nu-k').innerText(), /5 lieux éclairés sur 10/); }
    await ferme();
  }
  await ouvre(); await touche('c2'); assert.match(await dit(), /ombre/); await touche('chat'); assert.match(await dit(), /chat/i); assert.match(await p.locator('.nu-k').innerText(), /^1 sur /);
  // Un vrai toucher sur l'écran atteint bien chaque personnage, dans les deux tailles
  for (const grand of [0, 1]) {
    if (grand) await p.locator('.nu-z').click();
    const rates = await p.evaluate(() => [...document.querySelectorAll('.nu .q')].filter(g => { const V = document.querySelector('.nu-v'), c = g.lastElementChild, r = () => c.getBoundingClientRect(), v = V.getBoundingClientRect();
      V.scrollLeft += r().left + r().width / 2 - v.left - v.width / 2; V.scrollTop += r().top + r().height / 2 - v.top - v.height / 2; const z = r(); return document.elementFromPoint(z.left + z.width / 2, z.top + z.height / 2)?.closest('.q') !== g || z.width < 26; }).map(g => g.dataset.q));
    assert.deepEqual(rates, []);
  }
  await photo('grand'); await ferme();
  // L'accusation elle-même est testée dans tests/partie.js : ici, on saute à la fin.
  await p.evaluate(() => { const k = Object.keys(localStorage).find(k => /porte1576/.test(k)), s = JSON.parse(localStorage[k]); s.fin = 'gagne'; s.sus = 'marchand'; s.av = 'd'; s.v = 'fin'; localStorage[k] = JSON.stringify(s); });
  await p.reload(); await p.waitForSelector('.acc'); await act('go:fin'); await photo('fin');
  await p.locator('[data-a=nuit]').click(); assert.match(await dit(), /Refais son chemin/); await photo('chemin0');
  await touche('c4'); assert.match(await dit(), /plus tard/); await touche('chat'); assert.match(await dit(), /pas lui/);
  for (let j = 0; j < 6; j++) { await p.locator('.nu-k button').click(); await p.waitForTimeout(500); await touche('c' + j); if (j === 3) await photo('chemin4'); }
  assert.match(await dit(), /toi aussi/); await photo('chemin6');
  assert.ok(await p.locator('.nu-t').getAttribute('d'));
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await p.locator('.nu-k button').click(); assert.match(await dit(), /chambre/); await ferme();
  await ouvre(); await ferme(); assert.deepEqual(err, []);
  console.log('  ok  nuit du 22 janvier : lumière, secret gardé, chemin refait');
} finally { await b.close(); }
