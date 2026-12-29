// Le niveau « Petit guetteur » joué en entier au doigt, puis les dix missions du duo.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const W = path.join(__dirname, '../www-v2'), T = { js: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json', jpg: 'image/jpeg' };
(async () => {
  const manque = [], srv = http.createServer((q, r) => { const f = path.join(W, q.url === '/' ? 'index.html' : q.url); if (!fs.existsSync(f)) { if (!/favicon/.test(q.url)) manque.push(q.url); r.writeHead(404); return r.end(); } r.setHeader('Content-Type', T[f.split('.').pop()] || 'audio/mpeg'); r.end(fs.readFileSync(f)); }).listen(0);
  const { PETITS, DUO, OUVERTURE_PETITS } = await import('file://' + path.join(__dirname, '../v2/petits.js')), b = await chromium.launch(), u = `http://localhost:${srv.address().port}/`;
  const ouvre = async etat => { const c = await b.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(8000); p.err = []; p.on('pageerror', e => p.err.push(e.message)); if (etat) await p.addInitScript(e => { if (!localStorage.length) localStorage.setItem('kertizi-concarneau-v2', JSON.stringify(e)); }, etat); await p.goto(u); return p; };
  const lit = p => p.evaluate(() => JSON.parse(localStorage['kertizi-concarneau-v2']));
  const joue = async (p, e) => {
    const Z = p.locator('#jouet'), d = p.locator('#dit'), pret = p.locator('.bas [data-a=suite].k');
    assert.equal(await p.getByText('On passe').count(), 1);
    if (e.jeu === 'frappe') for (let i = 0; i < 5; i++) await Z.locator('.toc').tap();
    if (e.jeu === 'rencontre') for (const x of await Z.locator('[data-c]').all()) await x.tap();
    if (e.jeu === 'heures') for (let i = 0; i < 3; i++) await Z.locator('.s').tap();
    if (e.jeu === 'pose' || e.jeu === 'soleil') await Z.locator('.k').tap();
    if (e.jeu === 'attrape') {
      await Z.locator('[data-p="0"]').first().dispatchEvent('pointerdown'); assert.match(await d.innerText(), /botte/);
      for (let i = 0; i < 6; i++) { await Z.locator('[data-p="1"]:not(.pris)').first().dispatchEvent('pointerdown'); }
    }
    if (e.jeu === 'clefs') for (let n = 0; n < 3; n++) for (const x of await Z.locator('[data-f]').all()) { const avant = await Z.locator('.alertes .ok').count(); if (await x.isEnabled()) await x.tap(); if (await Z.locator('.alertes .ok').count() > avant) break; }
    await pret.waitFor({ timeout: e.jeu === 'soleil' ? 40000 : 13000 }); assert.ok((await d.innerText()).endsWith(e.bravo), e.jeu); await pret.tap();
  };
  const petit = async () => {
    const p = await ouvre(); await p.getByRole('button', { name: 'Retrouve-le' }).tap(); assert.match(await p.locator('#app').innerText(), /Qui joue/i); await p.locator('[data-a="niveau:petit"]').tap();
    for (let i = 0; i < OUVERTURE_PETITS.length; i++) await p.locator('.k').tap();
    for (const [lieu, l] of PETITS.entries()) for (const [pas, e] of l.etapes.entries()) {
      const s = await lit(p); assert.deepEqual([s.lieu, s.pas, s.niveau], [lieu, pas, 'petit']);
      if (lieu === 2 && pas === 1) { await p.reload(); await p.getByRole('button', { name: /^Reprendre au lieu 3/ }).tap(); await p.locator('[data-a=maison]').tap(); assert.equal(await p.locator('.photo img').count(), 1); }
      if (e.type === 'jouet') await joue(p, e);
      else if (e.type === 'prouve') { await p.locator(`[data-a="choix:${(e.bon + 1) % 3}"]`).tap(); assert.equal(await p.locator('.faux').count(), 1); await p.locator(`[data-a="choix:${e.bon}"]`).tap(); }
      else if (e.type === 'fin') { await p.locator('#equipe').fill('Lou'); assert.match(await p.locator('.diplome').innerText(), /Lou[\s\S]*Charles Le Bris/); assert.equal(await p.locator('.diplome .ok').count(), 5); }
      else { if (e.type === 'tampon') assert.equal(await p.locator('.tampons .ok').count(), lieu + 1); await p.locator('.bas .k').tap(); }
    }
    assert.deepEqual(p.err, []);
  };
  const duo = DUO.flatMap((l, lieu) => l.etapes.map((e, pas) => ({ lieu, pas, e }))).filter(x => x.e.duo); assert.equal(duo.length, 10); let n = 0;
  const missions = async () => { while (n < duo.length) { const x = duo[n++], p = await ouvre({ ecran: 'jeu', niveau: 'duo', trouvailles: [], temps: [], lieu: x.lieu, pas: x.pas }); await p.getByRole('button', { name: /^Reprendre/ }).tap(); assert.match(await p.locator('#app').innerText(), /Mission du petit/i); await joue(p, x.e); assert.equal((await lit(p)).pas, x.pas + 1); assert.deepEqual(p.err, []); await p.context().close(); } };
  await Promise.all([petit(), missions(), missions(), missions()]);
  assert.deepEqual([...new Set(manque)], []); console.log('v2 : petit guetteur et missions OK'); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
