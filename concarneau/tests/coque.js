// Teste la coque dans Chromium avec le vrai pont Capacitor et un faux Android derrière.
// node tests/coque.js [dossier de captures]   (Playwright requis)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http'), assert = require('assert');
const R = path.join(__dirname, '..'), W = path.join(R, 'www'), KEY = 'porte1576-v1';
const pont = fs.readFileSync(path.join(R, 'node_modules/@capacitor/android/capacitor/src/main/assets/native-bridge.js'), 'utf8');

const faux = `
{ const o = AudioBufferSourceNode.prototype.start; window.__sons = [];
AudioBufferSourceNode.prototype.start = function () { __sons.push([this.loop, +this.buffer.duration.toFixed(1)]); window.__ctx = this.context; return o.apply(this, arguments); };
const z = AudioBufferSourceNode.prototype.stop; window.__stops = 0; AudioBufferSourceNode.prototype.stop = function () { __stops++; return z.apply(this, arguments); }; }
window.__natif = JSON.parse(sessionStorage.getItem('natif') || '{}'); window.__appels = [];
window.androidBridge = { postMessage(m) {
  const c = JSON.parse(m); if (!c.pluginId) return;
  __appels.push(c.pluginId + '.' + c.methodName);
  if (c.pluginId === 'App' && c.methodName === 'addListener') { (window.__ev ||= {})[c.options.eventName] = c.callbackId; return; }
  let data = {};
  if (c.methodName === 'get') data = { value: __natif[c.options.key] ?? null };
  if (c.methodName === 'set') { __natif[c.options.key] = c.options.value; sessionStorage.setItem('natif', JSON.stringify(__natif)); }
  if (c.methodName === 'speak') window.__dit = c.options;
  setTimeout(() => Capacitor.fromNative({ callbackId: c.callbackId, pluginId: c.pluginId, methodName: c.methodName, success: true, data }), 5);
}};
window.Capacitor = { PluginHeaders: [
  { name: 'App', methods: [{ name: 'addListener' }, { name: 'removeListener' }, { name: 'minimizeApp', rtype: 'promise' }] },
  { name: 'Preferences', methods: ['get','set'].map(name => ({ name, rtype: 'promise' })) },
  { name: 'TextToSpeech', methods: ['speak','stop'].map(name => ({ name, rtype: 'promise' })) } ] };
${pont}
window.__retour = () => Capacitor.fromNative({ callbackId: __ev.backButton, pluginId: 'App', methodName: 'addListener', success: true, save: true, data: { canGoBack: false } });
`;

// WAV d'essai : chaque son a sa durée, pour savoir lequel est joué.
const DUREES = { mer: 8, vent: 7, porte: 2, clef: 1, erreur: 0.5, mensonge: 3, pas: 4, fuite: 2.5 };
const wav = d => {
  const n = Math.round(d * 44100) * 2, b = Buffer.alloc(44 + n);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22); b.writeUInt32LE(44100, 24); b.writeUInt32LE(88200, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(n, 40); return b;
};

(async () => {
  const srv = http.createServer((q, r) => {
    if (q.url === '/sons/liste.json') return r.end(JSON.stringify(Object.fromEntries(Object.keys(DUREES).map(k => [k, k + '.wav']))));
    if (q.url.startsWith('/sons/')) return r.end(wav(DUREES[path.basename(q.url, '.wav')]));
    const f = path.join(W, q.url === '/' ? 'index.html' : path.basename(q.url));
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.setHeader('Content-Type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : 'text/html'); r.end(fs.readFileSync(f));
  }).listen(0);
  const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(faux);
  const p = await ctx.newPage(), err = [], dehors = [];
  p.on('pageerror', e => err.push(e.message));
  p.on('request', q => { if (/^https?:/.test(q.url()) && !q.url().startsWith(url)) dehors.push(q.url()); });
  const vue = () => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}').v, KEY);
  const clic = a => p.locator(`[data-a="${a}"]`).first().click();
  const retour = async () => { await p.evaluate(() => __retour()); await p.waitForTimeout(80); };
  const n = m => p.evaluate(x => __appels.filter(y => y === x).length, m);
  const ok = t => console.log('  ok  ' + t);

  await p.goto(url); await p.waitForSelector('.acc h1');
  if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'accueil.png') });
  ok('le jeu démarre');

  assert.deepEqual(await p.evaluate(() => __sons), []);
  await clic('go:mission'); await clic('sl:' + 4); await p.locator('[data-a^="debut:"]').first().click();
  await p.waitForSelector('.ph'); assert.equal(await vue(), 'lieu');
  await p.waitForTimeout(50);
  assert.equal(await p.evaluate(k => __natif[k] === localStorage.getItem(k), KEY), true);
  ok('sauvegarde doublée côté natif');

  await p.waitForTimeout(400);
  const joues = await p.evaluate(() => __sons);
  assert.deepEqual(joues.filter(x => x[0]).sort(), [[true, 5.5], [true, 6.5]]); // fondu de 1,5 s déduit
  assert.deepEqual(joues.filter(x => !x[0]), [[false, 2]]);
  ok('sons : rien avant le premier toucher, puis ambiance en boucle et porte');

  // Effets : on triche sur l'état enregistré puis on force un redessin, comme le jeu le fait.
  const simule = (champ, val) => p.evaluate(([k, c, v]) => {
    window.__vib = []; navigator.vibrate = m => { __vib.push(m); return true; };
    const s = JSON.parse(localStorage.getItem(k)); s[c] = v; localStorage.setItem(k, JSON.stringify(s));
    document.getElementById('app').insertAdjacentHTML('beforeend', '<div class="gain"></div>');
    return new Promise(r => setTimeout(() => {
      const x = { vib: __vib.length, eclats: document.querySelectorAll('.eclat').length, rate: document.getElementById('app').classList.contains('rate') };
      document.querySelector('.gain').remove(); r(x);
    }, 60));
  }, [KEY, champ, val]);
  assert.deepEqual(await simule('er', { 0: 1 }), { vib: 1, eclats: 0, rate: true });
  assert.deepEqual(await simule('ok', { 0: 1 }), { vib: 1, eclats: 18, rate: true });
  await p.evaluate(() => document.documentElement.classList.add('calme'));
  assert.equal((await simule('ok', { 0: 1, 1: 1 })).eclats, 0);
  await simule('ok', {});
  await simule('me', { x: 1 });
  assert.deepEqual((await p.evaluate(() => __sons)).slice(3), [[false, 0.5], [false, 1], [false, 1], [false, 3]]);
  await p.evaluate(() => { const e = document.createElement('button'); e.dataset.a = 'conf'; document.body.append(e); e.click(); e.remove(); });
  await p.locator('.son').click(); await p.waitForTimeout(150);
  assert.equal(await p.evaluate(() => __ctx.state), 'suspended');
  if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'confort.png') });
  const avant = await p.evaluate(() => __sons.length);
  await simule('er', { 0: 2 }); assert.equal(await p.evaluate(() => __sons.length), avant);
  await p.locator('.son').click(); await p.waitForTimeout(150);
  assert.equal(await p.evaluate(() => __ctx.state), 'running');
  await p.evaluate(() => document.getElementById('d').close());
  ok('sons : clef, erreur, mensonge, et bouton pour couper');
  ok('effets : clef gagnée, erreur, et rien en mode calme');

  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForSelector('.ph');
  assert.equal(await vue(), 'lieu'); ok('localStorage vidé : partie restaurée au bon écran');

  await clic('dire'); await p.waitForTimeout(80);
  assert.match((await p.evaluate(() => __dit)).text, /Halte|cavalier|occupants|capitaine/); ok('voix du téléphone appelée');

  const capture = async a => {
    const att = p.waitForEvent('filechooser');
    await p.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
    await att; return p.evaluate(() => document.getElementById('file').getAttribute('capture'));
  };
  assert.equal(await capture('pose:equipe'), 'environment');
  assert.equal(await capture('pose:01-entree-large.jpg'), null); ok('appareil photo / galerie selon le bouton');

  await p.evaluate(() => document.getElementById('d').showModal()); await retour();
  assert.equal(await p.evaluate(() => document.getElementById('d').open), false); assert.equal(await vue(), 'lieu');
  await retour(); assert.equal(await vue(), 'carte'); assert.equal(await n('App.minimizeApp'), 0);
  if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'carte.png') });
  await retour(); assert.equal(await n('App.minimizeApp'), 1); ok('bouton Retour : fenêtre, carte, sortie');

  // En marche vers le lieu suivant : des pas, une seule fois, coupés à l'arrivée.
  const q = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage(); q.on('pageerror', e => err.push(e.message));
  await q.addInitScript(faux); await q.goto(url); await q.waitForSelector('.acc h1'); await q.locator('[data-a="go:mission"]').first().click();
  const act = a => q.evaluate(x => { const e = document.createElement('button'); e.dataset.a = x; document.body.append(e); e.click(); e.remove(); }, a);
  await act('debut:1'); await act('sol'); await q.waitForTimeout(400); await act('suite'); await q.waitForSelector('.marche'); await q.waitForTimeout(80);
  const pas = () => q.evaluate(() => __sons.filter(x => x[1] === 4).length);
  assert.equal(await pas(), 1); await act('arrive'); await q.waitForTimeout(80); assert.equal(await pas(), 1); assert.equal(await q.evaluate(() => __stops), 1);
  await act('go:carte'); await act('lieu:1'); await q.waitForSelector('.marche'); await q.waitForTimeout(80); assert.equal(await pas(), 2);
  await q.evaluate(() => sonFuite()); assert.deepEqual((await q.evaluate(() => __sons)).at(-1), [false, 2.5]);
  ok('sons : des pas en marchant, plus rapides pour la fuite');

  assert.deepEqual(err, []); assert.deepEqual(dehors, []); ok('aucune erreur, aucun appel réseau');
  await b.close(); srv.close(); console.log('Coque : tout est bon');
})().catch(e => { console.error(e); process.exit(1); });
