// GPS, voix enregistrée, dessins et portraits. node tests/guide.js [dossier de captures]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const W = path.join(__dirname, '../www'), cap = process.argv[2];
(async () => {
  const srv = http.createServer((q, r) => {
    if (q.url === '/voix/liste.json') return r.end('["02-marche.m4a","02-scene.m4a"]');
    const f = path.join(W, q.url === '/' ? 'index.html' : q.url);
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.setHeader('Content-Type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : f.endsWith('.json') ? 'application/json' : 'text/html'); r.end(fs.readFileSync(f));
  }).listen(0);
  const url = `http://localhost:${srv.address().port}/`, b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  ctx.setDefaultTimeout(5000); const p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(() => {
    // GPS simulé : __gps(lat, lon, précision) envoie une position, __gps(null) un refus.
    let suivis = {}, n = 0, pos = [47.87, -3.915, 8];
    const envoi = ([ok, ko]) => pos ? ok({ coords: { latitude: pos[0], longitude: pos[1], accuracy: pos[2] } }) : ko({ code: 1 });
    Object.defineProperty(navigator, 'geolocation', { value: { watchPosition(ok, ko) { suivis[++n] = [ok, ko]; const k = n; setTimeout(() => suivis[k] && envoi(suivis[k]), 20); return n; }, clearWatch(k) { delete suivis[k]; } } });
    window.__gps = (...x) => { pos = x[0] === null ? null : x; Object.values(suivis).forEach(envoi); }; window.__suivis = () => Object.keys(suivis).length;
    if (sessionStorage.refus) pos = null;
    window.__gpsDuree = 300; window.__lus = [];
    window.Audio = class { constructor(s) { this.s = s; } play() { __lus.push(this.s); setTimeout(() => this.onended?.(), 30); return Promise.resolve(); } pause() {} };
    window.speechSynthesis.speak = u => __lus.push('TTS:' + u.text);
  });
  const act = a => p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
  const texte = () => p.locator('#app').innerText(), photo = n => cap && p.screenshot({ path: path.join(cap, n + '.png'), fullPage: true });
  await p.goto(url); await p.waitForSelector('.acc');
  await act('debut:1'); assert.ok(!/Photo à venir/.test(await texte())); assert.equal(await p.locator('.dessin').count(), 0);
  // Photos livrées : de nuit d'abord, puis de jour, et la deuxième vue.
  const vuePh = () => p.locator('.ph img').getAttribute('src'), nuit = () => p.locator('.ph img.av').count();
  assert.match(await vuePh(), /01-entree-large/); assert.ok(await p.locator('.ph img').evaluate(async x => { await x.decode(); return x.naturalWidth > 600; }));
  assert.equal(await nuit(), 1); await act('av:0'); assert.equal(await nuit(), 0); await act('ph:1'); assert.match(await vuePh(), /01-entree-detail/); await act('av:1');
  await act('ph:0');
  await act('sol'); await act('et'); assert.equal(await p.locator('.gain .portrait').count(), 1);
  // Le portier est mort : c'est le guetteur qu'on interroge.
  assert.match(await texte(), /Demander au guetteur/i); assert.ok(!/Lui parler/i.test(await texte()));
  await act('dep:portier'); assert.match(await p.locator('#d').innerText(), /Il est mort. Le guetteur répond/i); assert.equal(await p.locator('#d .portrait').count(), 1); if (cap) await p.screenshot({ path: path.join(cap, 'portier.png') }); await act('dx');
  // Repérage : on se place au lieu 2 et on enregistre
  await act('go:photos'); await p.getByText('Repérage GPS').click();
  await p.locator('[data-gps="ici:1"]').click(); await p.waitForFunction(() => /Enregistré, à/.test(document.getElementById('rep1').textContent));
  assert.deepEqual(JSON.parse(await p.locator('#rept').inputValue()), { 1: [47.87, -3.915] }); await photo('reperage');
  console.log('  ok  dessins, portraits, repérage GPS');
  // On marche : 100 m, puis signal faible, puis arrivée
  await p.evaluate(() => __gps(47.8709, -3.915, 8));
  await act('lieu:1'); assert.match(await texte(), /En marche vers/);
  await act('dire'); await p.waitForTimeout(80);
  await p.locator('[data-gps="oui:1"]').click(); await p.waitForFunction(() => /Encore 100 mètres/.test(document.getElementById('gps').textContent)); await photo('gps');
  await p.evaluate(() => __gps(47.87, -3.915, 90)); await p.waitForFunction(() => /Signal faible/.test(document.getElementById('gps').textContent));
  await p.evaluate(() => __gps(47.8701, -3.915, 9)); await p.waitForSelector('[data-a="enigme"]'); assert.equal(await p.evaluate(() => __suivis()), 0);
  console.log('  ok  GPS : distance, signal faible ignoré, lieu ouvert à l\'arrivée');
  await act('dire'); await p.waitForTimeout(80);
  assert.deepEqual(await p.evaluate(() => __lus), ['voix/02-marche.m4a', 'voix/02-scene.m4a']);
  await act('sol'); await act('go:carte'); await act('paye'); assert.match(await texte(), /En marche vers/); assert.equal(await p.locator('#gps').count(), 0);
  await act('dire'); assert.match((await p.evaluate(() => __lus)).at(-1), /^TTS:Tu te demandes/);
  console.log('  ok  voix enregistrée si elle existe, sinon celle du téléphone');
  // Position refusée : le jeu continue
  await p.evaluate(() => { sessionStorage.refus = 1; }); await p.evaluate(() => localStorage.setItem('porte1576-points', '{"2":[47,-3]}')); await p.reload(); await p.waitForSelector('#gps');
  await p.waitForFunction(() => /GPS refusé|Pas de signal/.test(document.getElementById('gps').textContent)); await act('arrive'); assert.equal(await p.locator('[data-a="enigme"]').count(), 1);
  console.log('  ok  GPS refusé : « J\'y suis » suffit');
  assert.deepEqual(err, []); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
